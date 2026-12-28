// Tests for the course packs, the learning engine and the MCP server over stdio and HTTP. Run: node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { listCourses, buildPack, packMarkdown, LANGS, hash } from '../mcp/content.mjs';
import * as T from '../mcp/tutor.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SERVER = join(ROOT, 'mcp', 'server.mjs');
const courses = listCourses();

test('every course builds in every language with valid questions', () => {
  assert.ok(Object.keys(courses).length >= 2);
  for (const c of Object.keys(courses)) for (const l of LANGS) {
    const p = buildPack(c, l, { courses });
    assert.equal(p.course.language, l);
    assert.ok(p.questions.length > 50, `${c}/${l} has questions`);
    const topics = new Set(p.domains.flatMap(d => d.topics.map(t => t.id)));
    const ids = new Set();
    for (const q of p.questions) {
      assert.ok(!ids.has(q.id), 'unique id ' + q.id); ids.add(q.id);
      assert.ok(topics.has(q.topic), `topic ${q.topic} in syllabus`);
      assert.match(q.answer, /^[A-D]$/);
      assert.ok(q.explanation.length > 10);
      assert.doesNotMatch(q.question + q.explanation, /<\/?(b|i|span)\b/, 'no HTML left');
    }
    // The answer letter is spread out, not always A.
    const counts = {}; p.questions.forEach(q => { counts[q.answer] = (counts[q.answer] || 0) + 1; });
    Object.values(counts).forEach(n => assert.ok(n < p.questions.length * 0.4));
    assert.ok(p.tutor.method.length >= 6);
  }
});

test('question ids are the app ids and stay the same in every language', () => {
  const en = buildPack('aiio', 'en', { courses }), ru = buildPack('aiio', 'ru', { courses }), es = buildPack('aiio', 'es', { courses }), vi = buildPack('aiio', 'vi', { courses }), pt = buildPack('aiio', 'pt', { courses });
  assert.deepEqual(en.questions.map(q => q.id), ru.questions.map(q => q.id));
  assert.deepEqual(en.questions.map(q => q.id + q.answer), es.questions.map(q => q.id + q.answer));
  assert.deepEqual(en.questions.map(q => q.id + q.answer), vi.questions.map(q => q.id + q.answer));
  assert.deepEqual(en.questions.map(q => q.id + q.answer), pt.questions.map(q => q.id + q.answer));
  assert.ok(es.questions.some(q => q.questionEn), 'Spanish keeps the English original');
  assert.ok(vi.questions.some(q => q.questionEn), 'Vietnamese keeps the English original');
  assert.equal('q' + hash('Which NVIDIA component is the parallel computing platform and programming model that lets developers use GPUs for general-purpose processing?'), en.questions[0].id);
});

test('markdown pack folds answers and carries the tutor section', () => {
  const md = packMarkdown(buildPack('amad', 'ru', { courses }));
  assert.match(md, /## Как учить по этому пакету/);
  assert.match(md, /<details><summary>Ответ<\/summary>/);
});

test('spaced repetition uses the app FSRS model', () => {
  const st = T.freshState(), cs = T.courseState(st, 'aiio'), now = 1e12, DAY = 864e5;
  T.grade(cs, 'q1', true, now, 3);
  assert.ok(Math.abs(cs.cards.q1.s - 3.173) < 1e-9); assert.equal(cs.cards.q1.due, now + 3 * DAY); assert.equal(cs.cards.q1.b, 3);
  T.grade(cs, 'q1', false, now + 3 * DAY, 1);
  assert.equal(cs.cards.q1.due, now + 3 * DAY + T.INTERVAL[1]); assert.equal(cs.cards.q1.w, 1); assert.ok(cs.cards.q1.s < 3.173);
  assert.equal(T.ratingOf(true, 45), 2); assert.equal(T.ratingOf(true, 8), 3); assert.equal(T.ratingOf(true), 3); assert.equal(T.ratingOf(false, 8), 1);
  const old = T.migrateCard({ b: 3, due: now, c: 2, w: 1 });
  assert.equal(old.s, 3); assert.equal(old.l, now - T.INTERVAL[3]);
});

test('quiz puts due reviews first and never leaks answers', () => {
  const p = buildPack('aiio', 'en', { courses }), st = T.freshState(), cs = T.courseState(st, 'aiio');
  const target = p.questions[150];
  cs.cards[target.id] = { b: 1, due: Date.now() - 1000, c: 0, w: 1 };
  const qs = T.pickQuiz(p, cs, { count: 5 });
  assert.equal(qs.length, 5);
  assert.equal(qs[0].id, target.id);
  qs.forEach(q => { assert.equal(q.answer, undefined); assert.equal(q.explanation, undefined); });
});

test('app progress code round-trips through the server engine', () => {
  const S = { v: 2, onboarded: true, xp: 120, stats: { answered: 3, correct: 2 }, cards: { qabc: { b: 2, due: 5, c: 1, w: 0, s: 1.2, d: 5, l: 4, h: 0 } }, exams: [] };
  const json = JSON.stringify(S), k = hash('aiio-path-amad:' + json + ':' + json.length);
  const code = Buffer.from(JSON.stringify({ s: S, k })).toString('base64');
  const d = T.decodeAppCode(code, courses);
  assert.equal(d.course, 'amad');
  const st = T.freshState(), cs = T.courseState(st, 'amad');
  assert.deepEqual(T.mergeApp(cs, d.state), { added: 1, updated: 0, exams: 0 });
  const back = T.decodeAppCode(T.encodeAppCode(courses.amad, cs), courses);
  assert.equal(back.course, 'amad'); assert.equal(back.state.xp, 120); assert.ok(back.state.cards.qabc);
  assert.ok(T.decodeAppCode('bm90IGEgY29kZQ==', courses).error);
  const tampered = Buffer.from(JSON.stringify({ s: { ...S, xp: 99999 }, k })).toString('base64');
  assert.ok(T.decodeAppCode(tampered, courses).error);
});

function stdioClient() {
  const dir = mkdtempSync(join(tmpdir(), 'aiio-'));
  const p = spawn(process.execPath, [SERVER], { env: { ...process.env, NCA_STATE: join(dir, 'state.json'), PORT: '' }, stdio: ['pipe', 'pipe', 'ignore'] });
  let buf = '', id = 0; const waiting = {};
  p.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const m = JSON.parse(buf.slice(0, i)); buf = buf.slice(i + 1); if (waiting[m.id]) waiting[m.id](m); } });
  const call = (method, params) => new Promise(r => { const i = ++id; waiting[i] = r; p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: i, method, params }) + '\n'); });
  return { call, tool: async (name, args) => (await call('tools/call', { name, arguments: args })).result, close: () => p.kill() };
}

test('MCP over stdio: handshake, tools, a full quiz turn, exam, UI resource', async () => {
  const c = stdioClient();
  try {
    const init = await c.call('initialize', { protocolVersion: '2025-06-18', capabilities: { extensions: { 'io.modelcontextprotocol/ui': { mimeTypes: ['text/html;profile=mcp-app'] } } }, clientInfo: { name: 'test', version: '1' } });
    assert.equal(init.result.protocolVersion, '2025-06-18');
    assert.ok(init.result.instructions.includes('check_answer'));
    const odd = await c.call('initialize', { protocolVersion: '1999-01-01', capabilities: {}, clientInfo: { name: 't' } });
    assert.equal(odd.result.protocolVersion, '2025-11-25');
    const tools = (await c.call('tools/list', {})).result.tools;
    assert.equal(tools.length, 16);
    assert.equal(tools[0].name, 'start_learning');
    const first = await c.tool('start_learning', { lang: 'ru' });
    assert.equal(first.structuredContent.kind, 'courses', 'no course yet: let the learner choose');
    const go = await c.tool('start_learning', { course: 'NCA-AIIO', lang: 'ru' });
    assert.equal(go.structuredContent.code, 'NCA-AIIO');
    assert.match(go.content[0].text, /playbook/);
    assert.equal((await c.tool('start_learning', { course: 'rocm certified' })).structuredContent.code.startsWith('ROCM'), true);
    const dg = await c.tool('get_diagram', { course: 'aiio', topic: '1.1', lang: 'en' });
    assert.equal(dg.structuredContent.kind, 'diagram');
    assert.match(dg.structuredContent.svg, /^<svg/);
    assert.ok(dg.structuredContent.parts.length > 2);
    assert.match((await c.tool('get_diagram', { course: 'dcb' })).content[0].text, /diagrams in DC-BUILD/);
    tools.forEach(t => { assert.equal(t.inputSchema.type, 'object'); assert.ok(t.description.length > 20); assert.ok(t.annotations); });
    assert.equal(tools.find(t => t.name === 'get_quiz')._meta.ui.resourceUri, 'ui://asg-academy/tutor-v2.html');

    const quiz = await c.tool('get_quiz', { course: 'aiio', count: 3, lang: 'ru' });
    assert.equal(quiz.structuredContent.questions.length, 3);
    assert.doesNotMatch(quiz.content[0].text, /Explanation|Correct/);
    const q = quiz.structuredContent.questions[0];
    const r = await c.tool('check_answer', { question_id: q.id, answer: 'b', seconds: 8 });
    assert.equal(typeof r.structuredContent.correct, 'boolean');
    assert.match(r.structuredContent.answer, /^[A-D]$/);
    assert.match(r.content[0].text, /Explanation: /);

    const prog = await c.tool('get_progress', {});
    assert.equal(prog.structuredContent.answered, 1);
    assert.equal(prog.structuredContent.domains.length, 3);

    const ex = await c.tool('start_mock_exam', { course: 'amad' });
    assert.equal(ex.structuredContent.questions.length, 60);
    const answers = Object.fromEntries(ex.structuredContent.questions.map(x => [x.id, 'A']));
    const res = await c.tool('submit_mock_exam', { exam_id: ex.structuredContent.examId, answers });
    assert.equal(res.structuredContent.total, 60);
    assert.equal(res.structuredContent.byDomain.reduce((s, d) => s + d.total, 0), 60);
    const again = await c.tool('submit_mock_exam', { exam_id: ex.structuredContent.examId, answers });
    assert.equal(again.isError, true);

    const lesson = await c.tool('get_lesson', { course: 'aiio', topic: '2.3', lang: 'es' });
    assert.equal(lesson.structuredContent.kind, 'lesson');
    assert.ok(lesson.structuredContent.flashcards.length > 0);
    assert.equal((await c.tool('get_lesson', { topic: '9.9' })).isError, true);
    assert.equal((await c.tool('get_quiz', { course: 'nope' })).isError, true);

    const plan = await c.tool('get_study_plan', { course: 'aiio', exam_date: new Date(Date.now() + 10 * 864e5).toISOString().slice(0, 10) });
    assert.equal(plan.structuredContent.sessions.length, 10);
    const found = await c.tool('search_course', { query: 'NVLink' });
    assert.ok(found.structuredContent.results.length > 0);
    const exp = await c.tool('export_app_progress', { course: 'aiio' });
    const imp = await c.tool('import_app_progress', { code: exp.structuredContent.appCode });
    assert.equal(imp.structuredContent.course, 'aiio');

    const ui = (await c.call('resources/read', { uri: 'ui://asg-academy/tutor-v2.html' })).result.contents[0];
    assert.equal(ui.mimeType, 'text/html;profile=mcp-app');
    assert.match(ui.text, /ui\/initialize/);
    assert.doesNotMatch(ui.text, /<script[^>]+src=|<link[^>]+href="http/, 'UI is self-contained');
    const res2 = (await c.call('resources/list', {})).result.resources;
    assert.equal(res2.length, 1 + Object.keys(courses).length * LANGS.length);
    for (const lang of LANGS) {
      const uri = 'asg-academy://packs/aiio/' + lang + '.md';
      assert.ok(res2.some(r => r.uri === uri));
      assert.ok((await c.call('resources/read', { uri })).result.contents[0].text.length > 1000);
      const prompt = (await c.call('prompts/get', { name: 'tutor_session', arguments: { lang } })).result;
      assert.doesNotMatch(prompt.messages[0].content.text, /undefined/);
      const start = (await c.call('tools/call', { name: 'start_learning', arguments: { course: 'aiio', lang } })).result;
      assert.doesNotMatch(start.content[0].text, /undefined/);
      assert.equal(start.structuredContent.lang, lang);
    }
    const pr = (await c.call('prompts/get', { name: 'tutor_session', arguments: { course: 'amad', lang: 'es' } })).result;
    assert.match(pr.messages[0].content.text, /Habla en español/);
    assert.equal((await c.call('nope/method', {})).error.code, -32601);
  } finally { c.close(); }
});

test('MCP over Streamable HTTP: sessions, JSON responses, errors', async () => {
  const port = 18000 + Math.floor(Math.random() * 1000);
  const p = spawn(process.execPath, [SERVER, '--http', '--port', String(port)], { stdio: ['ignore', 'ignore', 'pipe'] });
  await new Promise(r => p.stderr.on('data', d => { if (String(d).includes('HTTP ready')) r(); }));
  const url = `http://127.0.0.1:${port}/mcp`;
  const post = (body, headers = {}) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', ...headers }, body: JSON.stringify(body) });
  try {
    const r1 = await post({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't' } } });
    assert.equal(r1.status, 200);
    const sid = r1.headers.get('mcp-session-id'); assert.ok(sid);
    assert.equal((await r1.json()).result.serverInfo.name, 'asg-academy');
    assert.equal((await post({ jsonrpc: '2.0', method: 'notifications/initialized' }, { 'Mcp-Session-Id': sid })).status, 202);
    const r2 = await post({ jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'get_quiz', arguments: { count: 2 } } }, { 'Mcp-Session-Id': sid });
    const j2 = await r2.json(); assert.equal(j2.result.structuredContent.questions.length, 2);
    const q = j2.result.structuredContent.questions[0];
    await post({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'check_answer', arguments: { question_id: q.id, answer: 'A' } } }, { 'Mcp-Session-Id': sid });
    const j4 = await (await post({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'get_progress', arguments: {} } }, { 'Mcp-Session-Id': sid })).json();
    assert.equal(j4.result.structuredContent.answered, 1, 'state kept per session');
    assert.equal((await post({ jsonrpc: '2.0', id: 5, method: 'ping' }, { 'Mcp-Session-Id': 'missing' })).status, 200, 'unknown session is rebuilt, not refused');
    assert.equal((await fetch(url)).status, 405);
    const batch = await (await post([{ jsonrpc: '2.0', id: 6, method: 'ping' }, { jsonrpc: '2.0', id: 7, method: 'tools/list' }], { 'Mcp-Session-Id': sid })).json();
    assert.equal(batch.length, 2);
    assert.equal((await fetch(`http://127.0.0.1:${port}/health`)).status, 200);
  } finally { p.kill(); }
});

test('anonymous progress survives restarts and follows the personal link', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'nca-anon-'));
  const start = async port => { const p = spawn(process.execPath, [SERVER, '--http', '--port', String(port)], { stdio: ['ignore', 'ignore', 'pipe'], env: { ...process.env, NCA_STATE_DIR: dir, ACCOUNT_DIR: dir } }); await new Promise(r => p.stderr.on('data', d => { if (String(d).includes('HTTP ready')) r(); })); return p; };
  const port = 19000 + Math.floor(Math.random() * 900);
  const call = async (name, args, headers = {}, qs = '') => (await (await fetch(`http://127.0.0.1:${port}/mcp${qs}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', ...headers }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } }) })).json()).result;
  let p = await start(port);
  const sid = { 'Mcp-Session-Id': 'chat-session-0123456789' };
  try {
    const q = (await call('get_quiz', { course: 'aiio', count: 1 }, sid)).structuredContent.questions[0];
    await call('check_answer', { question_id: q.id, answer: 'A', course: 'aiio' }, sid);
    p.kill(); await new Promise(r => setTimeout(r, 300)); p = await start(port);
    const pr = (await call('get_progress', { course: 'aiio' }, sid)).structuredContent;
    assert.equal(pr.answered, 1, 'same session id after a restart keeps progress');
    const again = (await call('check_answer', { question_id: q.id, answer: 'A', course: 'aiio' }, sid)).structuredContent;
    assert.ok(again.boxBefore > 0 || again.correct === false, 'second answer is not counted as the first');
    const sl = (await call('start_learning', { course: 'aiio', lang: 'ru' }, sid)).structuredContent;
    assert.match(sl.personalUrl, /\/mcp\?u=chat-session-0123456789$/);
    const u = '?u=my-personal-link-abcdef';
    const q2 = (await call('get_quiz', { course: 'dcb', count: 1 }, {}, u)).structuredContent.questions[0];
    await call('check_answer', { question_id: q2.id, answer: 'B', course: 'dcb' }, {}, u);
    assert.equal((await call('get_progress', { course: 'dcb' }, {}, u)).structuredContent.answered, 1, 'personal link keeps progress in a new chat');
    assert.equal((await call('get_progress', { course: 'dcb' }, {})).structuredContent.answered, 0, 'other learners start fresh');
    const sl2 = (await call('start_learning', { course: 'dcb', lang: 'en' }, {}, u)).structuredContent;
    const ex = (await call('export_app_progress', { course: 'dcb', lang: 'ru' }, {}, u)).structuredContent;
    assert.match(ex.link, /\/c\/[a-f0-9]{12}$/); assert.ok(!ex.appCode, 'long code stays out of the chat');
    const page = await (await fetch(`http://127.0.0.1:${port}` + new URL(ex.link).pathname)).text();
    assert.match(page, /Скопировать код/); assert.match(page, /<textarea[^>]*>[^<]{200,}<\/textarea>/);
    assert.equal((await fetch(`http://127.0.0.1:${port}/c/000000000000`)).status, 404);
    const u2 = '?u=language-check-123456';
    assert.equal((await call('start_learning', {}, {}, u2)).structuredContent.askLang, true, 'unknown language: ask first');
    const ru1 = (await call('start_learning', { course: 'NCA-AIIO', lang: 'ru' }, {}, u2)).structuredContent;
    assert.equal(ru1.examNotice, true, 'Russian learner on an NVIDIA course hears once that the exam is in English');
    assert.equal(ru1.lang, 'ru');
    assert.ok(!(await call('start_learning', { course: 'NCA-AIIO' }, {}, u2)).structuredContent.examNotice, 'only once');
    assert.ok(!(await call('get_progress', { course: 'dcb' }, {}, u2)).structuredContent.examNotice, 'not for courses taught in the learner language');
    assert.ok(!(await call('start_learning', { course: 'rocm', lang: 'en' }, {}, u2)).structuredContent.examNotice, 'not for English');
    assert.ok(!(await call('start_learning', { course: 'amad', lang: 'es' }, {}, u2)).structuredContent.examNotice, 'not for Spanish');
    assert.ok(!(await call('start_learning', { course: 'amad', lang: 'vi' }, {}, u2)).structuredContent.examNotice, 'not for Vietnamese');
    assert.equal(sl2.personal, true); assert.doesNotMatch(JSON.stringify(sl2), /sign in/i);
  } finally { p.kill(); }
});
