// ASG Academy accounts: one sign-in for the app, the MCP connector (Claude, ChatGPT, ...), Pro and progress on every device.
// Zero dependencies. Sign-in by a 6-digit email code (Resend) or Google. The MCP side is a small OAuth 2.1 authorization
// server (RFC 8414 metadata, RFC 7591 dynamic client registration, PKCE S256, RFC 9728 protected resource metadata),
// which is what Claude and ChatGPT use to connect a remote MCP server with one click.
//
// Storage: one JSON file (ACCOUNT_DIR/accounts.json, on a Fly volume), written atomically. Tokens are stored as SHA-256 hashes.
// Env: PUBLIC_URL, ACCOUNT_DIR, RESEND_API_KEY, MAIL_FROM, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, NCA_DEV_CODES=1 (tests only).
import { readFileSync, writeFileSync, mkdirSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { randomBytes, randomInt, createHash, timingSafeEqual } from 'node:crypto';

const DAY = 864e5;
const TTL = { code: 10 * 60e3, pending: 30 * 60e3, authCode: 5 * 60e3, access: 30 * DAY, refresh: 180 * DAY, app: 365 * DAY, appTicket: 5 * 60e3 };
const sha = s => createHash('sha256').update(String(s)).digest('base64url');
const rnd = (n = 32) => randomBytes(n).toString('base64url');
const now = () => Date.now();
const EMAIL_RE = /^[^\s@<>()",;:]{1,64}@[^\s@<>()",;:]{1,190}\.[a-z]{2,}$/i;
export const normEmail = e => String(e || '').trim().toLowerCase();

export function createAccounts(opts = {}) {
  const base = (opts.publicUrl || process.env.PUBLIC_URL || 'http://localhost:8787').replace(/\/$/, '');
  const appUrl = opts.appUrl || 'https://learn.asgcompute.com/';
  const dir = opts.dir ?? process.env.ACCOUNT_DIR ?? null;
  const file = dir ? join(dir, 'accounts.json') : null;
  const resendKey = opts.resendKey ?? process.env.RESEND_API_KEY ?? '';
  const mailFrom = opts.mailFrom || process.env.MAIL_FROM || 'ASG Academy <login@asgcompute.com>';
  const google = { id: opts.googleId ?? process.env.GOOGLE_CLIENT_ID ?? '', secret: opts.googleSecret ?? process.env.GOOGLE_CLIENT_SECRET ?? '' };
  const devCodes = opts.devCodes ?? process.env.NCA_DEV_CODES === '1';
  const fetchFn = opts.fetch || globalThis.fetch;
  const log = opts.log || (() => {});
  const freshState = opts.freshState || (() => ({ courses: {} }));

  // ── store ──
  let db = { v: 1, users: {}, emails: {}, clients: {}, tokens: {}, codes: {}, pending: {}, logins: {} };
  if (file) try { db = { ...db, ...JSON.parse(readFileSync(file, 'utf8')) }; } catch (e) {}
  let timer = null;
  const flush = () => { timer = null; if (!file) return; try { mkdirSync(dir, { recursive: true }); writeFileSync(file + '.tmp', JSON.stringify(db)); renameSync(file + '.tmp', file); } catch (e) { log('save failed: ' + e.message); } };
  const dirty = () => { if (!timer) timer = setTimeout(flush, 300); };
  const sweep = () => {
    const t = now();
    for (const m of ['tokens', 'codes', 'pending', 'logins']) for (const [k, v] of Object.entries(db[m])) if (v.exp && v.exp < t) delete db[m][k];
    dirty();
  };
  setInterval(sweep, 3600e3).unref();

  const userByEmail = email => db.users[db.emails[normEmail(email)]] || null;
  function ensureUser(email, via) {
    email = normEmail(email);
    let u = userByEmail(email);
    if (!u) { const id = 'u_' + rnd(12); u = db.users[id] = { id, email, created: now(), via: [via], st: freshState() }; db.emails[email] = id; log('new account via ' + via); }
    else if (!u.via.includes(via)) u.via.push(via);
    u.seen = now(); dirty(); return u;
  }
  const issue = (kind, uid, ttl, extra = {}) => { const t = rnd(); db.tokens[sha(t)] = { kind, uid, exp: now() + ttl, ...extra }; dirty(); return t; };
  const tokenInfo = (t, kind) => { const r = t && db.tokens[sha(t)]; return r && r.kind === kind && r.exp > now() && db.users[r.uid] ? r : null; };

  // ── email codes ──
  async function sendCode(emailRaw, lang = 'en') {
    const email = normEmail(emailRaw);
    if (!EMAIL_RE.test(email)) return { ok: false, error: 'bad_email' };
    const L = db.logins[email] || (db.logins[email] = { sent: [] });
    L.sent = (L.sent || []).filter(t => t > now() - 3600e3);
    if (L.sent.length >= 5) return { ok: false, error: 'too_many' };
    const code = String(randomInt(0, 1e6)).padStart(6, '0');
    Object.assign(L, { hash: sha(email + ':' + code), exp: now() + TTL.code, tries: 0 }); L.sent.push(now()); dirty();
    if (resendKey) {
      const m = MAIL[lang] || MAIL.en;
      try {
        const r = await fetchFn('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: 'Bearer ' + resendKey, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: mailFrom, to: [email], subject: m.subject.replace('{code}', code), text: m.text.replace('{code}', code), html: mailHtml(m, code) }) });
        if (!r.ok) { log('resend ' + r.status + ' ' + (await r.text()).slice(0, 200)); return { ok: false, error: 'mail_failed' }; }
      } catch (e) { log('resend error ' + e.message); return { ok: false, error: 'mail_failed' }; }
    } else if (!devCodes) { log('no RESEND_API_KEY: email sign-in is off'); return { ok: false, error: 'mail_off' }; }
    return devCodes ? { ok: true, devCode: code } : { ok: true };
  }
  function checkCode(emailRaw, code) {
    const email = normEmail(emailRaw), L = db.logins[email];
    if (!L || !L.hash || L.exp < now()) return { ok: false, error: 'expired' };
    if (++L.tries > 5) { delete db.logins[email]; dirty(); return { ok: false, error: 'too_many' }; }
    const a = Buffer.from(sha(email + ':' + String(code || '').replace(/\D/g, ''))), b = Buffer.from(L.hash);
    if (a.length !== b.length || !timingSafeEqual(a, b)) { dirty(); return { ok: false, error: 'wrong_code' }; }
    delete db.logins[email]; return { ok: true, user: ensureUser(email, 'email') };
  }

  // ── Google ──
  const googleOn = () => !!(google.id && google.secret);
  const googleRedirect = base + '/auth/google/callback';
  function googleStart(stateId) {
    return 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: google.id, redirect_uri: googleRedirect, response_type: 'code', scope: 'openid email', state: stateId, prompt: 'select_account' });
  }
  async function googleFinish(code) {
    const r = await fetchFn('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ code, client_id: google.id, client_secret: google.secret, redirect_uri: googleRedirect, grant_type: 'authorization_code' }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.id_token) throw new Error('google token ' + r.status);
    // The id_token comes straight from Google over TLS in exchange for our client secret, so its payload can be read directly.
    const p = JSON.parse(Buffer.from(j.id_token.split('.')[1], 'base64url').toString('utf8'));
    if (p.aud !== google.id || !/accounts\.google\.com$/.test(p.iss) || !p.email || p.email_verified === false) throw new Error('google id_token rejected');
    return ensureUser(p.email, 'google');
  }

  // ── OAuth 2.1 for MCP clients ──
  const metaAS = () => ({
    issuer: base, authorization_endpoint: base + '/oauth/authorize', token_endpoint: base + '/oauth/token', registration_endpoint: base + '/oauth/register',
    revocation_endpoint: base + '/oauth/revoke', response_types_supported: ['code'], grant_types_supported: ['authorization_code', 'refresh_token'],
    code_challenge_methods_supported: ['S256'], token_endpoint_auth_methods_supported: ['none', 'client_secret_post', 'client_secret_basic'],
    scopes_supported: ['learn'], service_documentation: appUrl + 'ai/',
  });
  const metaPR = () => ({ resource: base + '/mcp', authorization_servers: [base], scopes_supported: ['learn'], bearer_methods_supported: ['header'], resource_name: 'ASG Academy', resource_documentation: appUrl + 'ai/' });
  function register(body) {
    // https anywhere, http only on loopback, or an app's own scheme (cursor://, vscode://); never javascript:/data:.
    const okUri = u => { try { const x = new URL(u); if (x.hash) return false; if (x.protocol === 'https:') return true; if (x.protocol === 'http:') return /^(localhost|127\.0\.0\.1|\[::1\])$/.test(x.hostname); return /^[a-z][\w+.-]*:$/i.test(x.protocol) && !/^(javascript|data|file|vbscript|blob):$/i.test(x.protocol); } catch (e) { return false; } };
    const uris = Array.isArray(body.redirect_uris) ? body.redirect_uris.filter(u => typeof u === 'string' && u.length < 500 && okUri(u)).slice(0, 10) : [];
    if (!uris.length) return { status: 400, body: { error: 'invalid_redirect_uri' } };
    const id = 'c_' + rnd(16), method = ['client_secret_post', 'client_secret_basic'].includes(body.token_endpoint_auth_method) ? body.token_endpoint_auth_method : 'none';
    const c = { id, name: String(body.client_name || 'AI assistant').slice(0, 80), uris, method, created: now() };
    let secret; if (method !== 'none') { secret = rnd(); c.secret = sha(secret); }
    db.clients[id] = c; dirty();
    return { status: 201, body: { client_id: id, ...(secret ? { client_secret: secret, client_secret_expires_at: 0 } : {}), client_id_issued_at: Math.floor(c.created / 1000), client_name: c.name, redirect_uris: uris, grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'], token_endpoint_auth_method: method } };
  }
  function startAuthorize(q) {
    const c = db.clients[q.get('client_id')];
    if (!c) return { error: 'Unknown app. Remove the connector and add it again.' };
    const redirect = q.get('redirect_uri') || c.uris[0];
    if (!c.uris.includes(redirect)) return { error: 'This app sent an unexpected return address.' };
    const back = (params) => redirect + (redirect.includes('?') ? '&' : '?') + new URLSearchParams({ ...params, ...(q.get('state') ? { state: q.get('state') } : {}) });
    if (q.get('response_type') !== 'code') return { redirect: back({ error: 'unsupported_response_type' }) };
    if (!q.get('code_challenge') || (q.get('code_challenge_method') || 'plain') !== 'S256') return { redirect: back({ error: 'invalid_request', error_description: 'PKCE S256 required' }) };
    const id = 'p_' + rnd(18);
    db.pending[id] = { kind: 'oauth', client: c.id, redirect, state: q.get('state') || '', challenge: q.get('code_challenge'), scope: q.get('scope') || 'learn', resource: q.get('resource') || '', exp: now() + TTL.pending };
    dirty(); return { pending: id, client: c.name };
  }
  function approve(pendingId, uid, allow) {
    const p = db.pending[pendingId];
    if (!p || p.kind !== 'oauth' || p.exp < now() || !db.users[uid]) return null;
    delete db.pending[pendingId];
    const qs = p.state ? { state: p.state } : {};
    const to = params => p.redirect + (p.redirect.includes('?') ? '&' : '?') + new URLSearchParams({ ...params, ...qs });
    if (!allow) return to({ error: 'access_denied' });
    const code = rnd(); db.codes[sha(code)] = { client: p.client, uid, redirect: p.redirect, challenge: p.challenge, scope: p.scope, exp: now() + TTL.authCode }; dirty();
    return to({ code });
  }
  function clientAuth(form, headers) {
    let id = form.get('client_id'), secret = form.get('client_secret');
    const basic = /^Basic\s+(.+)$/i.exec(headers.authorization || '');
    if (basic) { const [a, b] = Buffer.from(basic[1], 'base64').toString('utf8').split(':'); id = decodeURIComponent(a || ''); secret = decodeURIComponent(b || ''); }
    const c = db.clients[id];
    if (!c) return null;
    if (c.method !== 'none' && (!secret || sha(secret) !== c.secret)) return null;
    return c;
  }
  function token(form, headers) {
    const c = clientAuth(form, headers);
    if (!c) return { status: 401, body: { error: 'invalid_client' } };
    const pair = (uid, scope) => ({ access_token: issue('access', uid, TTL.access, { client: c.id, scope }), token_type: 'Bearer', expires_in: TTL.access / 1000, refresh_token: issue('refresh', uid, TTL.refresh, { client: c.id, scope }), scope });
    if (form.get('grant_type') === 'authorization_code') {
      const k = sha(form.get('code') || ''), r = db.codes[k];
      if (!r || r.exp < now() || r.client !== c.id) return { status: 400, body: { error: 'invalid_grant' } };
      delete db.codes[k]; dirty();
      if (form.get('redirect_uri') && form.get('redirect_uri') !== r.redirect) return { status: 400, body: { error: 'invalid_grant', error_description: 'redirect_uri mismatch' } };
      if (sha(form.get('code_verifier') || '') !== r.challenge) return { status: 400, body: { error: 'invalid_grant', error_description: 'PKCE check failed' } };
      return { status: 200, body: pair(r.uid, r.scope) };
    }
    if (form.get('grant_type') === 'refresh_token') {
      const k = sha(form.get('refresh_token') || ''), r = db.tokens[k];
      if (!r || r.kind !== 'refresh' || r.exp < now() || r.client !== c.id || !db.users[r.uid]) return { status: 400, body: { error: 'invalid_grant' } };
      delete db.tokens[k]; dirty();
      return { status: 200, body: pair(r.uid, r.scope) };
    }
    return { status: 400, body: { error: 'unsupported_grant_type' } };
  }

  // ── app sessions and sync ──
  const appUser = t => { const r = tokenInfo(t, 'app'); return r ? db.users[r.uid] : null; };
  const mcpUser = t => { const r = tokenInfo(t, 'access'); if (!r) return null; const u = db.users[r.uid]; u.seen = now(); return u; };
  function appTicket(uid) { const t = rnd(); db.pending[sha(t)] = { kind: 'ticket', uid, exp: now() + TTL.appTicket }; dirty(); return t; }
  function redeemTicket(t) { const k = sha(t || ''), p = db.pending[k]; if (!p || p.kind !== 'ticket' || p.exp < now()) return null; delete db.pending[k]; dirty(); return db.users[p.uid] || null; }
  function deleteUser(uid) {
    const u = db.users[uid]; if (!u) return false;
    delete db.emails[u.email]; delete db.users[uid];
    for (const [k, v] of Object.entries(db.tokens)) if (v.uid === uid) delete db.tokens[k];
    for (const [k, v] of Object.entries(db.codes)) if (v.uid === uid) delete db.codes[k];
    dirty(); log('account deleted'); return true;
  }
  const publicUser = u => ({ id: u.id, email: u.email, created: u.created, via: u.via, courses: Object.keys(u.st.courses || {}), plan: u.plan || 'free' });
  const connections = uid => [...new Set(Object.values(db.tokens).filter(t => t.uid === uid && t.kind === 'access' && t.exp > now()).map(t => (db.clients[t.client] || {}).name).filter(Boolean))];

  return {
    base, db, flush, sweep, googleOn, mailOn: () => !!resendKey || devCodes,
    metaAS, metaPR, register, startAuthorize, approve, token,
    sendCode, checkCode, googleStart, googleFinish, ensureUser,
    issueApp: uid => issue('app', uid, TTL.app), appUser, mcpUser, appTicket, redeemTicket, deleteUser, publicUser, connections,
    disconnect: uid => { for (const [k, v] of Object.entries(db.tokens)) if (v.uid === uid && (v.kind === 'access' || v.kind === 'refresh')) delete db.tokens[k]; dirty(); },
    revoke: t => { const k = sha(t || ''); if (db.tokens[k]) { delete db.tokens[k]; dirty(); } },
    newPending: (data) => { const id = 'p_' + rnd(18); db.pending[id] = { ...data, exp: now() + TTL.pending }; dirty(); return id; },
    pending: id => { const p = db.pending[id]; return p && p.exp > now() ? p : null; },
    setPendingUser: (id, uid) => { const p = db.pending[id]; if (p) { p.uid = uid; dirty(); } },
    touch: dirty,
  };
}

const MAIL = {
  en: { subject: '{code} is your ASG Academy code', text: 'Your sign-in code: {code}\n\nIt works for 10 minutes. If you did not ask for it, ignore this email.\n\nASG Academy', h: 'Your sign-in code', p: 'It works for 10 minutes. If you did not ask for it, just ignore this email.' },
  ru: { subject: '{code} — код входа в ASG Academy', text: 'Код для входа: {code}\n\nОн действует 10 минут. Если вы его не запрашивали, просто проигнорируйте письмо.\n\nASG Academy', h: 'Код для входа', p: 'Он действует 10 минут. Если вы его не запрашивали, просто проигнорируйте письмо.' },
  es: { subject: '{code} es tu código de ASG Academy', text: 'Tu código de acceso: {code}\n\nFunciona durante 10 minutos. Si no lo pediste, ignora este correo.\n\nASG Academy', h: 'Tu código de acceso', p: 'Funciona durante 10 minutos. Si no lo pediste, ignora este correo.' },
  vi: { subject: '{code} là mã ASG Academy của bạn', text: 'Mã đăng nhập của bạn: {code}\n\nMã có hiệu lực trong 10 phút. Nếu bạn không yêu cầu, hãy bỏ qua email này.\n\nASG Academy', h: 'Mã đăng nhập của bạn', p: 'Mã có hiệu lực trong 10 phút. Nếu bạn không yêu cầu, hãy bỏ qua email này.' },
  pt: { subject: '{code} é o seu código da ASG Academy', text: 'Seu código de acesso: {code}\n\nEle vale por 10 minutos. Se você não pediu, ignore este e-mail.\n\nASG Academy', h: 'Seu código de acesso', p: 'Ele vale por 10 minutos. Se você não pediu, ignore este e-mail.' },
  ar: { subject: '{code} هو رمز ASG Academy الخاص بك', text: 'رمز تسجيل الدخول: {code}\n\nيعمل لمدة 10 دقائق. إذا لم تطلبه فتجاهل هذه الرسالة.\n\nASG Academy', h: 'رمز تسجيل الدخول', p: 'يعمل لمدة 10 دقائق. إذا لم تطلبه فتجاهل هذه الرسالة.' },
  id: { subject: '{code} adalah kode ASG Academy Anda', text: 'Kode masuk Anda: {code}\n\nBerlaku 10 menit. Jika Anda tidak memintanya, abaikan email ini.\n\nASG Academy', h: 'Kode masuk Anda', p: 'Berlaku 10 menit. Jika Anda tidak memintanya, abaikan email ini.' },
};
const mailHtml = (m, code) => `<div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;max-width:420px;margin:0 auto;padding:28px;background:#0b0f0c;color:#e8f0ea;border-radius:16px"><div style="font-weight:800;font-size:18px;color:#76b900">ASG Academy</div><p style="margin:22px 0 6px;color:#9fb0a4">${m.h}</p><div style="font:700 34px/1.2 ui-monospace,Menlo,monospace;letter-spacing:6px">${code}</div><p style="margin-top:18px;font-size:13px;color:#9fb0a4">${m.p}</p></div>`;
