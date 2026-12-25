// Accounts: email-code sign-in, the OAuth 2.1 flow MCP clients use (Claude, ChatGPT), progress shared between the MCP
// connector and the app, account deletion. Runs the real HTTP server with NCA_DEV_CODES=1 (codes come back in the response).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { listCourses, buildPack } from '../mcp/content.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SERVER = join(ROOT, 'mcp', 'server.mjs');

async function start(env = {}) {
  const port = 8790 + Math.floor(Math.random() * 200), dir = mkdtempSync(join(tmpdir(), 'acct-'));
  const p = spawn(process.execPath, [SERVER, '--http', '--port', String(port)], { env: { ...process.env, ACCOUNT_DIR: dir, NCA_DEV_CODES: '1', PUBLIC_URL: `http://localhost:${port}`, ...env }, stdio: ['ignore', 'ignore', 'pipe'] });
  await new Promise((ok, bad) => { p.stderr.on('data', d => /HTTP ready/.test(d) && ok()); p.on('exit', bad); setTimeout(() => bad(new Error('no start')), 5000); });
  const B = `http://localhost:${port}`;
  const j = async (path, opts = {}) => { const r = await fetch(B + path, { redirect: 'manual', ...opts, headers: { 'content-type': 'application/json', ...(opts.headers || {}) } }); const t = await r.text(); let body; try { body = JSON.parse(t); } catch (e) { body = t; } return { status: r.status, body, headers: r.headers }; };
  return { B, j, dir, stop: () => p.kill() };
}
const b64url = b => b.toString('base64url');

test('MCP client signs in with OAuth (DCR + PKCE) and learner progress lands in the account shared with the app', async () => {
  const s = await start();
  try {
    const { j, B } = s;
    // Discovery, as Claude/ChatGPT do it after a 401.
    const pr = await j('/.well-known/oauth-protected-resource/mcp');
    assert.equal(pr.body.resource, B + '/mcp');
    const as = await j('/.well-known/oauth-authorization-server');
    assert.deepEqual(as.body.code_challenge_methods_supported, ['S256']);
    // Dynamic client registration.
    const reg = await j('/oauth/register', { method: 'POST', body: JSON.stringify({ client_name: 'Claude', redirect_uris: ['https://claude.ai/api/mcp/auth_callback'], token_endpoint_auth_method: 'none' }) });
    assert.equal(reg.status, 201);
    const cid = reg.body.client_id;
    // Authorize: sign-in page.
    const verifier = b64url(Buffer.from('v'.repeat(48))), challenge = b64url(createHash('sha256').update(verifier).digest());
    const auth = await fetch(`${B}/oauth/authorize?` + new URLSearchParams({ response_type: 'code', client_id: cid, redirect_uri: 'https://claude.ai/api/mcp/auth_callback', code_challenge: challenge, code_challenge_method: 'S256', state: 'xyz', scope: 'learn', lang: 'ru' }));
    const page = await auth.text();
    assert.equal(auth.status, 200);
    assert.match(page, /Claude хочет подключиться/);
    const pending = /const P="(p_[\w-]+)"/.exec(page)[1];
    // Email code.
    const sent = await j('/auth/email/start', { method: 'POST', body: JSON.stringify({ email: 'Learner@Example.com', lang: 'ru' }) });
    assert.match(sent.body.devCode, /^\d{6}$/);
    assert.equal((await j('/auth/email/verify', { method: 'POST', body: JSON.stringify({ email: 'learner@example.com', code: '000000' === sent.body.devCode ? '111111' : '000000', pending }) })).body.error, 'wrong_code');
    assert.equal((await j('/auth/email/verify', { method: 'POST', body: JSON.stringify({ email: 'learner@example.com', code: sent.body.devCode, pending }) })).status, 200);
    const consent = await fetch(`${B}/oauth/authorize/consent?p=${pending}&lang=ru`).then(r => r.text());
    assert.match(consent, /Разрешить Claude учить тебя/);
    const ap = await j('/oauth/approve', { method: 'POST', body: JSON.stringify({ pending, allow: true }) });
    const back = new URL(ap.body.redirect);
    assert.equal(back.origin + back.pathname, 'https://claude.ai/api/mcp/auth_callback');
    assert.equal(back.searchParams.get('state'), 'xyz');
    const code = back.searchParams.get('code');
    // Token exchange: wrong verifier fails, right one works; the code is single use.
    const form = v => new URLSearchParams({ grant_type: 'authorization_code', code, client_id: cid, redirect_uri: 'https://claude.ai/api/mcp/auth_callback', code_verifier: v }).toString();
    const ft = body => fetch(B + '/oauth/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body }).then(async r => ({ status: r.status, body: await r.json() }));
    const bad = await ft(form('wrong'));
    assert.equal(bad.status, 400);
    // A failed PKCE check burns the code (as the spec allows), so run the flow again quickly through the same account.
    const ok2 = await (async () => {
      const a2 = await fetch(`${B}/oauth/authorize?` + new URLSearchParams({ response_type: 'code', client_id: cid, redirect_uri: 'https://claude.ai/api/mcp/auth_callback', code_challenge: challenge, code_challenge_method: 'S256' })).then(r => r.text());
      const p2 = /const P="(p_[\w-]+)"/.exec(a2)[1];
      const c2 = (await j('/auth/email/start', { method: 'POST', body: JSON.stringify({ email: 'learner@example.com' }) })).body.devCode;
      await j('/auth/email/verify', { method: 'POST', body: JSON.stringify({ email: 'learner@example.com', code: c2, pending: p2 }) });
      const r2 = await j('/oauth/approve', { method: 'POST', body: JSON.stringify({ pending: p2, allow: true }) });
      const code2 = new URL(r2.body.redirect).searchParams.get('code');
      return ft(new URLSearchParams({ grant_type: 'authorization_code', code: code2, client_id: cid, code_verifier: verifier }).toString());
    })();
    assert.equal(ok2.status, 200);
    const { access_token, refresh_token } = ok2.body;
    // MCP with the token: progress goes to the account.
    const H = { authorization: 'Bearer ' + access_token, accept: 'application/json, text/event-stream' };
    const init = await j('/mcp', { method: 'POST', headers: H, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } } }) });
    const sid = init.headers.get('mcp-session-id');
    const call = (name, args, id = 2) => j('/mcp', { method: 'POST', headers: { ...H, 'mcp-session-id': sid }, body: JSON.stringify({ jsonrpc: '2.0', id, method: 'tools/call', params: { name, arguments: args } }) });
    const quiz = await call('get_quiz', { course: 'aiio', count: 1 });
    const qid = quiz.body.result.structuredContent.questions[0].id;
    const pack = buildPack('aiio', 'en', { courses: listCourses() }), right = pack.questions.find(q => q.id === qid).answer;
    const ans = await call('check_answer', { question_id: qid, answer: right, confidence: 3 }, 3);
    assert.equal(ans.body.result.structuredContent.correct, true);
    // Stale token → 401 with the resource metadata pointer; refresh gives a new pair.
    const stale = await j('/mcp', { method: 'POST', headers: { authorization: 'Bearer ' + 'x'.repeat(43) }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }) });
    assert.equal(stale.status, 401);
    assert.match(stale.headers.get('www-authenticate'), /resource_metadata=/);
    const rf = await ft(new URLSearchParams({ grant_type: 'refresh_token', refresh_token, client_id: cid }).toString());
    assert.equal(rf.status, 200);
    assert.notEqual(rf.body.refresh_token, refresh_token);
    // Same person signs in to the app: the MCP answer is in their app state, and app cards merge in.
    const c3 = (await j('/auth/email/start', { method: 'POST', body: JSON.stringify({ email: 'learner@example.com' }) })).body.devCode;
    const app = await j('/auth/email/verify', { method: 'POST', body: JSON.stringify({ email: 'learner@example.com', code: c3 }) });
    assert.ok(app.body.token);
    const A = { authorization: 'Bearer ' + app.body.token };
    const me = await j('/api/me', { headers: A });
    assert.deepEqual(me.body.user.connections, ['Claude']);
    const appCard = { b: 2, due: Date.now() + 864e5, c: 2, w: 0, s: 3, d: 5, l: Date.now(), h: 0 };
    const sy = await j('/api/sync', { method: 'POST', headers: A, body: JSON.stringify({ states: { aiio: { v: 2, onboarded: true, xp: 120, cards: { qAPP1: appCard } } }, license: 'lic.abc.def' }) });
    assert.ok(sy.body.states.aiio.cards[qid], 'MCP review is in the app state');
    assert.ok(sy.body.states.aiio.cards.qAPP1, 'app card kept');
    assert.equal(sy.body.license, 'lic.abc.def');
    // The connector sees the app's cards too.
    const prog = await call('get_progress', { course: 'aiio' }, 4);
    assert.ok(prog.body.result.structuredContent);
    // Persisted to disk (tokens hashed, no plain code or token in the file).
    await new Promise(r => setTimeout(r, 500));
    const file = readFileSync(join(s.dir, 'accounts.json'), 'utf8');
    assert.ok(file.includes('learner@example.com'));
    assert.ok(!file.includes(access_token) && !file.includes(app.body.token));
    // Delete the account: app token and MCP token stop working.
    assert.equal((await j('/api/me', { method: 'DELETE', headers: A })).status, 200);
    assert.equal((await j('/api/me', { headers: A })).status, 401);
    const gone = await j('/mcp', { method: 'POST', headers: { authorization: 'Bearer ' + rf.body.access_token }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }) });
    assert.equal(gone.status, 401);
  } finally { s.stop(); }
});

test('NCA_AUTH=required asks MCP clients to sign in; bad redirect URIs and missing PKCE are refused', async () => {
  const s = await start({ NCA_AUTH: 'required' });
  try {
    const r = await s.j('/mcp', { method: 'POST', body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }) });
    assert.equal(r.status, 401);
    assert.match(r.headers.get('www-authenticate'), /oauth-protected-resource\/mcp/);
    assert.equal((await s.j('/oauth/register', { method: 'POST', body: JSON.stringify({ redirect_uris: ['http://evil.example/cb'] }) })).status, 400);
    const reg = await s.j('/oauth/register', { method: 'POST', body: JSON.stringify({ redirect_uris: ['https://chatgpt.com/connector_platform_oauth_redirect'] }) });
    const noPkce = await fetch(`${s.B}/oauth/authorize?` + new URLSearchParams({ response_type: 'code', client_id: reg.body.client_id, redirect_uri: 'https://chatgpt.com/connector_platform_oauth_redirect' }), { redirect: 'manual' });
    assert.equal(noPkce.status, 302);
    assert.match(noPkce.headers.get('location'), /error=invalid_request/);
    const wrongUri = await fetch(`${s.B}/oauth/authorize?` + new URLSearchParams({ response_type: 'code', client_id: reg.body.client_id, redirect_uri: 'https://evil.example/cb', code_challenge: 'x', code_challenge_method: 'S256' }));
    assert.equal(wrongUri.status, 400);
    // Too many codes for one address.
    for (let i = 0; i < 5; i++) await s.j('/auth/email/start', { method: 'POST', body: JSON.stringify({ email: 'a@b.co' }) });
    assert.equal((await s.j('/auth/email/start', { method: 'POST', body: JSON.stringify({ email: 'a@b.co' }) })).body.error, 'too_many');
  } finally { s.stop(); }
});

test('merging two devices keeps everything earned and the latest settings', async () => {
  const { mergeAppState } = await import('../mcp/tutor.mjs');
  const a = { _t: 100, xp: 500, goal: 30, nodes: { t1: 2, t2: 1 }, stats: { answered: 40, correct: 30 }, badges: ['b1'], streak: { day: '2026-12-24', count: 5, best: 9 }, cards: { q1: { c: 3, w: 1, l: 5 } }, exams: [{ at: 1000, score: 70 }] };
  const b = { _t: 200, xp: 300, goal: 50, nodes: { t1: 1, t3: 3 }, stats: { answered: 10, correct: 9, lessons: 4 }, badges: ['b2'], streak: { day: '2026-12-25', count: 6, best: 6 }, cards: { q1: { c: 1, w: 0, l: 9 }, q2: { c: 1, w: 0, l: 9 } }, exams: [{ at: 1000, score: 70 }, { at: 5000, score: 80 }] };
  const m = mergeAppState(a, b);
  assert.equal(m.xp, 500);
  assert.equal(m.goal, 50, 'setting from the newer copy');
  assert.deepEqual(m.nodes, { t1: 2, t2: 1, t3: 3 });
  assert.deepEqual(m.stats, { answered: 40, correct: 30, lessons: 4 });
  assert.deepEqual(m.badges.sort(), ['b1', 'b2']);
  assert.deepEqual(m.streak, { day: '2026-12-25', count: 6, best: 9 });
  assert.equal(m.cards.q1.c, 3);
  assert.ok(m.cards.q2);
  assert.equal(m.exams.length, 2);
});
