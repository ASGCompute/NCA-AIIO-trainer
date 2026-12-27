// Telegram funnel analytics: attribution, event log, admin stats auth and JSON.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { signInitData } from '../telegram/auth.mjs';
import { createStore, sanitizeSource } from '../telegram/store.mjs';
import { createApp } from '../telegram/app.mjs';
import { computeStats } from '../telegram/analytics.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TOKEN = '123456:TEST-TOKEN-STATS';

function fakeTelegram() {
  const sent = [];
  return {
    sent,
    send: async (chatId, text, extra = {}) => { sent.push({ chatId, text, extra }); return { ok: true }; },
    answer: async () => ({ ok: true }),
  };
}

async function start({ adminStatsSecret = '', cronSecret = 'cronsec', now } = {}) {
  const store = createStore();
  const telegram = fakeTelegram();
  const app = createApp({ store, botToken: TOKEN, webhookSecret: 'whsec', cronSecret, adminStatsSecret, telegram, now });
  const server = createServer((req, res) => app.handle(req, res));
  await new Promise(ok => server.listen(0, ok));
  const port = server.address().port;
  const j = async (path, opts = {}) => {
    const r = await fetch('http://127.0.0.1:' + port + path, { ...opts, headers: { 'content-type': 'application/json', ...(opts.headers || {}) } });
    const text = await r.text();
    let body; try { body = JSON.parse(text); } catch (e) { body = text; }
    return { status: r.status, body, headers: r.headers };
  };
  const hook = payload => j('/telegram/webhook', {
    method: 'POST',
    headers: { 'x-telegram-bot-api-secret-token': 'whsec' },
    body: JSON.stringify(payload),
  });
  return { store, telegram, app, j, hook, stop: () => server.close() };
}

async function signIn(s, id, extra = {}) {
  const initData = signInitData({
    auth_date: String(Math.floor(Date.now() / 1000)),
    user: JSON.stringify({ id, first_name: 'Ada', language_code: 'en' }),
    ...extra,
  }, TOKEN);
  return s.j('/api/telegram/auth', { method: 'POST', body: JSON.stringify({ initData, startParam: extra.startParam }) });
}

test('sanitizeSource keeps marketing payloads and drops unsafe values', () => {
  assert.equal(sanitizeSource('src_twitter'), 'src_twitter');
  assert.equal(sanitizeSource('post_42'), 'post_42');
  assert.equal(sanitizeSource('ref_ada'), 'ref_ada');
  assert.equal(sanitizeSource('bad payload'), '');
  assert.equal(sanitizeSource('x'.repeat(80)).length, 64);
});

test('/start payload is stored as first-touch source and logs bot_start', async () => {
  const s = await start();
  try {
    await s.hook({ message: { text: '/start src_twitter', from: { id: 21, first_name: 'Ada', language_code: 'en' }, chat: { id: 21 } } });
    const u = s.store.userByTelegram(21);
    assert.equal(u.id, 'tg_21');
    assert.equal(u.source, 'src_twitter');
    const events = s.store.events();
    assert.equal(events.length, 1);
    assert.equal(events[0].name, 'bot_start');
    assert.equal(events[0].uid, 'tg_21');
    assert.equal(events[0].source, 'src_twitter');
    assert.ok(events[0].t > 0);
    await s.hook({ message: { text: '/start post_later', from: { id: 21, first_name: 'Ada', language_code: 'en' }, chat: { id: 21 } } });
    assert.equal(s.store.userByTelegram(21).source, 'src_twitter');
    assert.equal(s.store.events().filter(e => e.name === 'bot_start').length, 2);
  } finally { s.stop(); }
});

test('Mini App start_param from signed initData is first-touch source', async () => {
  const s = await start();
  try {
    const auth = await signIn(s, 22, { start_param: 'ref_friend', startParam: 'src_ignored' });
    assert.equal(auth.body.ok, true);
    assert.equal(auth.body.user.source, 'ref_friend');
    assert.equal(s.store.userByTelegram(22).source, 'ref_friend');
  } finally { s.stop(); }
});

test('POST /api/events requires a Mini App token and stores client funnel events', async () => {
  const s = await start();
  try {
    const denied = await s.j('/api/events', { method: 'POST', body: JSON.stringify({ name: 'webapp_open' }) });
    assert.equal(denied.status, 401);
    const auth = await signIn(s, 23);
    assert.equal(auth.body.ok, true);
    const bad = await s.j('/api/events', {
      method: 'POST',
      headers: { authorization: 'Bearer ' + auth.body.token },
      body: JSON.stringify({ name: 'bot_start' }),
    });
    assert.equal(bad.status, 400);
    for (const name of ['webapp_open', 'lesson_complete', 'quiz_answer', 'mock_exam_complete', 'share_click']) {
      const r = await s.j('/api/events', {
        method: 'POST',
        headers: { authorization: 'Bearer ' + auth.body.token },
        body: JSON.stringify({ name, source: 'post_launch' }),
      });
      assert.equal(r.status, 200);
      assert.equal(r.body.ok, true);
    }
    const names = s.store.events().map(e => e.name);
    assert.deepEqual(names, ['webapp_open', 'lesson_complete', 'quiz_answer', 'mock_exam_complete', 'share_click']);
    assert.ok(s.store.events().every(e => e.uid === 'tg_23' && e.t > 0));
    assert.equal(s.store.userByTelegram(23).source, 'post_launch');
    assert.equal(s.store.userByTelegram(23).funnel.lessons, 1);
    assert.equal(s.store.userByTelegram(23).funnel.quizzes, 1);
  } finally { s.stop(); }
});

test('GET /api/admin/stats rejects missing or wrong secrets', async () => {
  const s = await start({ adminStatsSecret: 'statssec' });
  try {
    const none = await s.j('/api/admin/stats');
    assert.equal(none.status, 401);
    const wrong = await s.j('/api/admin/stats', { headers: { authorization: 'Bearer nope' } });
    assert.equal(wrong.status, 401);
    const cron = await s.j('/api/admin/stats', { headers: { authorization: 'Bearer cronsec' } });
    assert.equal(cron.status, 401);
  } finally { s.stop(); }
});

test('GET /api/admin/stats accepts ADMIN_STATS_SECRET or CRON_SECRET and returns JSON funnel stats', async () => {
  const now = Date.parse('2026-12-26T15:00:00Z');
  const s = await start({ adminStatsSecret: 'statssec', now: () => now });
  try {
    await s.hook({ message: { text: '/start src_twitter', from: { id: 31, first_name: 'Ada', language_code: 'en' }, chat: { id: 31 } } });
    await s.hook({ message: { text: '/start', from: { id: 32, first_name: 'Bob', language_code: 'en' }, chat: { id: 32 } } });
    const auth = await signIn(s, 31, { auth_date: String(Math.floor(now / 1000)) });
    await s.j('/api/events', { method: 'POST', headers: { authorization: 'Bearer ' + auth.body.token }, body: JSON.stringify({ name: 'webapp_open' }) });
    await s.j('/api/events', { method: 'POST', headers: { authorization: 'Bearer ' + auth.body.token }, body: JSON.stringify({ name: 'lesson_complete' }) });
    for (let i = 0; i < 5; i++) {
      await s.j('/api/events', { method: 'POST', headers: { authorization: 'Bearer ' + auth.body.token }, body: JSON.stringify({ name: 'quiz_answer' }) });
    }
    await s.j('/api/events', { method: 'POST', headers: { authorization: 'Bearer ' + auth.body.token }, body: JSON.stringify({ name: 'mock_exam_complete' }) });
    await s.j('/api/events', { method: 'POST', headers: { authorization: 'Bearer ' + auth.body.token }, body: JSON.stringify({ name: 'share_click' }) });

    const u1 = s.store.userByTelegram(31);
    const u2 = s.store.userByTelegram(32);
    u1.created = Date.parse('2026-12-18T12:00:00Z');
    u2.created = Date.parse('2026-12-25T12:00:00Z');
    u1.activeDays = { '2026-12-18': 1, '2026-12-19': 1, '2026-12-25': 1 };
    u2.activeDays = { '2026-12-25': 1, '2026-12-26': 1 };

    const json = await s.j('/api/admin/stats', { headers: { authorization: 'Bearer statssec' } });
    assert.equal(json.status, 200);
    assert.equal(json.body.ok, true);
    assert.equal(json.body.users.total, 2);
    assert.equal(json.body.users.newToday, 0);
    assert.equal(json.body.users.new7d, 1);
    assert.equal(json.body.sources.src_twitter, 1);
    assert.equal(json.body.sources.direct, 1);
    assert.equal(json.body.funnel.bot_start.users, 2);
    assert.equal(json.body.funnel.webapp_open.users, 1);
    assert.equal(json.body.funnel.activated.users, 1);
    assert.equal(json.body.funnel.mock_exam_complete.users, 1);
    assert.equal(json.body.funnel.share_click.users, 1);
    assert.equal(json.body.funnel.webapp_open.rate, 0.5);
    assert.equal(json.body.retention.d1.eligible, 2);
    assert.equal(json.body.retention.d1.retained, 2);
    assert.equal(json.body.retention.d7.eligible, 1);
    assert.equal(json.body.retention.d7.retained, 1);

    const viaCron = await s.j('/api/admin/stats', { headers: { authorization: 'Bearer cronsec' } });
    assert.equal(viaCron.status, 401);

    const fallback = await start({ adminStatsSecret: '', cronSecret: 'cronsec', now: () => now });
    try {
      await fallback.hook({ message: { text: '/start src_ads', from: { id: 41, first_name: 'Ada', language_code: 'en' }, chat: { id: 41 } } });
      const ok = await fallback.j('/api/admin/stats', { headers: { authorization: 'Bearer cronsec' } });
      assert.equal(ok.status, 200);
      assert.equal(ok.body.users.total, 1);
      assert.equal(ok.body.sources.src_ads, 1);
    } finally { fallback.stop(); }

    const csv = await s.j('/api/admin/stats?format=csv', { headers: { authorization: 'Bearer statssec' } });
    assert.equal(csv.status, 200);
    assert.match(String(csv.headers.get('content-type') || ''), /text\/csv/);
    assert.match(csv.body, /users,total,2/);
    assert.match(csv.body, /source,src_twitter,1/);
    assert.match(csv.body, /funnel,activated_users,1/);
  } finally { s.stop(); }
});

test('computeStats counts activation from synced lesson progress', () => {
  const store = createStore();
  const u = store.upsertFromTelegram({ id: 55, first_name: 'Ada' }, { id: 55 });
  u.progress.courses.aiio = { stats: { lessons: 1, answered: 2 } };
  const stats = computeStats(store, Date.now());
  assert.equal(stats.funnel.activated.users, 1);
});

test('telegram-webapp.js reads start_param and posts funnel events without blocking', () => {
  const src = readFileSync(join(ROOT, 'telegram-webapp.js'), 'utf8');
  assert.match(src, /initDataUnsafe\.start_param/);
  assert.match(src, /\/api\/events/);
  assert.match(src, /webapp_open/);
  assert.match(src, /lesson_complete/);
  assert.match(src, /quiz_answer/);
  assert.match(src, /mock_exam_complete/);
  assert.match(src, /share_click/);
  assert.match(src, /keepalive:\s*true/);
  assert.match(src, /\.catch\(\(\) => \{\}\)/);

  const fetches = [];
  const store = {};
  const htmlEl = { classList: { add() {}, contains() { return false; } } };
  const body = { classList: { add() {}, contains() { return false; } } };
  const document = {
    documentElement: htmlEl,
    body,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener() {},
  };
  const window = {
    Telegram: { WebApp: {
      initData: 'signed',
      platform: 'ios',
      initDataUnsafe: { start_param: 'src_webapp' },
      ready() {}, expand() {}, disableVerticalSwipes() {},
      setHeaderColor() {}, setBackgroundColor() {},
      BackButton: { show() {}, hide() {}, onClick() {} },
      onEvent() {},
    } },
    APP: { view: 'learn', home() {}, S: { stats: { lessons: 0, answered: 0 }, exams: [] }, save() { return true; } },
    SHARE: { open() {} },
  };
  const context = {
    window, document, APP: window.APP, SHARE: window.SHARE,
    location: { href: 'https://learn.asgcompute.com/', origin: 'https://learn.asgcompute.com', hostname: 'learn.asgcompute.com', search: '' },
    localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = String(v); } },
    sessionStorage: { getItem: () => null, setItem() {} },
    getComputedStyle: () => ({ getPropertyValue: () => '#080808' }),
    MutationObserver: class { observe() {} },
    URL, URLSearchParams, console,
    fetch: async (url, opts = {}) => {
      fetches.push({ url, opts });
      if (String(url).includes('/api/telegram/auth')) {
        return { json: async () => ({ ok: true, token: 'tok', user: { reminders: { on: false } } }) };
      }
      return { json: async () => ({ ok: true }) };
    },
    setInterval() { return 1; },
  };
  context.window.document = document;
  vm.runInNewContext(src, context);
  return new Promise(resolve => setTimeout(resolve, 30)).then(() => {
    const auth = fetches.find(f => String(f.url).includes('/api/telegram/auth'));
    assert.ok(auth);
    assert.match(auth.opts.body, /src_webapp/);
    const ev = fetches.find(f => String(f.url).includes('/api/events'));
    assert.ok(ev);
    assert.match(ev.opts.body, /webapp_open/);
    assert.equal(ev.opts.keepalive, true);
    window.APP.S.stats.lessons = 1;
    window.APP.save();
    window.SHARE.open({});
    const lesson = fetches.filter(f => String(f.url).includes('/api/events') && String(f.opts.body).includes('lesson_complete'));
    assert.equal(lesson.length, 1);
    const share = fetches.filter(f => String(f.url).includes('/api/events') && String(f.opts.body).includes('share_click'));
    assert.equal(share.length, 1);
  });
});
