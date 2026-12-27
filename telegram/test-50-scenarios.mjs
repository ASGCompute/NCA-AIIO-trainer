// 50 end-to-end / integration scenarios for the Telegram Mini App, bot, auth, sync, language, and reminders.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { verifyInitData, signInitData } from './auth.mjs';
import { createStore } from './store.mjs';
import { createApp } from './app.mjs';
import { reminderDue, reminderText, langOf } from './bot.mjs';
import { finishedCourseState } from './courses.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TOKEN = '123456:TEST-TOKEN-50';
const ROLES = {
  partner: { role: 'partner', courses: { asgf: 30, agentic: 20, dcai: 10, aiio: 15 }, career: 2, campus: 1 },
  infra: { role: 'infra', courses: { asgf: 25, aiio: 80, rocm: 40, rocmp: 5 }, career: 4, campus: 0 },
  dev: { role: 'dev', courses: { asgf: 20, amad: 70, rocm: 15, rocmp: 8 }, career: 1, campus: 0 },
  dc: { role: 'dc', courses: { asgf: 18, dcb: 55, dcai: 45, aiio: 12 }, career: 6, campus: 0 },
};

function fakeTelegram() {
  const sent = [];
  const answered = [];
  const edits = [];
  return {
    sent, answered, edits,
    send: async (chatId, text, extra = {}) => { sent.push({ chatId, text, extra }); return { ok: true }; },
    sendPhoto: async (chatId, photo, extra = {}) => { sent.push({ chatId, photo, text: extra.caption, extra, kind: 'photo' }); return { ok: true }; },
    editMarkup: async (chatId, messageId, reply_markup) => { edits.push({ chatId, messageId, reply_markup }); return { ok: true }; },
    answer: async (id, text) => { answered.push({ id, text }); return { ok: true }; },
  };
}

function msgText(m) {
  return (m && (m.text || (m.extra && m.extra.caption))) || '';
}

async function boot({ dir = null, now } = {}) {
  const store = createStore({ dir });
  const telegram = fakeTelegram();
  const app = createApp({ store, botToken: TOKEN, webhookSecret: 'whsec', cronSecret: 'cronsec', telegram, now });
  const server = createServer((req, res) => app.handle(req, res));
  await new Promise(ok => server.listen(0, ok));
  const port = server.address().port;
  const j = async (path, opts = {}) => {
    const r = await fetch('http://127.0.0.1:' + port + path, { ...opts, headers: { 'content-type': 'application/json', ...(opts.headers || {}) } });
    const text = await r.text();
    let body; try { body = JSON.parse(text); } catch (e) { body = text; }
    return { status: r.status, body };
  };
  const hook = (payload, secret = 'whsec') => j('/telegram/webhook', { method: 'POST', headers: secret ? { 'x-telegram-bot-api-secret-token': secret } : {}, body: typeof payload === 'string' ? payload : JSON.stringify(payload) });
  const signed = (user, extra = {}) => signInitData({ auth_date: String(Math.floor((now ? now() : Date.now()) / 1000)), user: JSON.stringify(user), ...extra }, TOKEN);
  return { store, telegram, app, j, hook, signed, stop: () => server.close() };
}

function courseState(xp, extra = {}) {
  return { v: 2, onboarded: true, xp, cards: extra.cards || {}, nodes: extra.nodes || { '1.1': 1 }, stats: { lessons: extra.lessons || 1, answered: extra.answered || 4, correct: extra.correct || 3 }, streak: extra.streak || { day: '2026-12-26', count: extra.streakCount || 2, best: extra.streakCount || 2 }, activeDays: extra.activeDays || { '2026-12-26': 20 }, _t: Date.now() };
}

async function authUser(s, id, lang = 'en', name = 'User') {
  const initData = s.signed({ id, first_name: name, language_code: lang });
  const r = await s.j('/api/telegram/auth', { method: 'POST', body: JSON.stringify({ initData, tz: 'UTC' }) });
  assert.equal(r.body.ok, true);
  return r.body;
}

async function syncRole(s, token, spec) {
  const states = {};
  for (const [c, xp] of Object.entries(spec.courses)) states[c] = courseState(xp);
  return s.j('/api/telegram/sync', {
    method: 'POST',
    headers: { authorization: 'Bearer ' + token },
    body: JSON.stringify({ role: spec.role, states, career: { b: spec.career }, campus: { b: spec.campus }, prefs: { remindAt: '20:00', tz: 'UTC' } }),
  });
}

function miniApp(tg, extras = {}) {
  const src = readFileSync(join(ROOT, 'telegram-webapp.js'), 'utf8');
  const calls = { backShow: 0, backHide: 0, openLink: [], nativeOpen: 0 };
  let backHandler = null;
  const htmlEl = { classList: { _s: new Set(), add(c) { this._s.add(c); }, contains(c) { return this._s.has(c); } } };
  const body = { classList: { _s: new Set(), add(c) { this._s.add(c); }, contains(c) { return this._s.has(c); } }, children: [] };
  const listeners = [];
  const document = {
    documentElement: htmlEl,
    body,
    getElementById: () => ({ }),
    querySelector: extras.querySelector || (() => null),
    querySelectorAll: () => [],
    addEventListener: (type, fn, opts) => listeners.push({ type, fn, opts }),
  };
  const WebApp = Object.assign({
    initData: 'query_id=1',
    platform: 'ios',
    ready() {}, expand() {}, disableVerticalSwipes() {},
    setHeaderColor() {}, setBackgroundColor() {},
    BackButton: { show() { calls.backShow++; }, hide() { calls.backHide++; }, onClick(fn) { backHandler = fn; } },
    openLink(u) { calls.openLink.push(u); },
    openTelegramLink(u) { calls.openLink.push(u); },
    onEvent() {},
  }, tg || {});
  const store = extras.store || {};
  const window = {
    Telegram: { WebApp },
    APP: extras.APP || { view: extras.view || 'learn', home() { calls.home = (calls.home || 0) + 1; } },
    open() { calls.nativeOpen++; return {}; },
    FIGV: extras.FIGV || null, FIG3D: null, NVL3D: null,
    NOTIFY: extras.NOTIFY,
  };
  const context = {
    window, document,
    location: extras.location || { href: 'https://learn.asgcompute.com/', origin: 'https://learn.asgcompute.com', hostname: 'learn.asgcompute.com', reload() { calls.reload = (calls.reload || 0) + 1; } },
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    sessionStorage: { getItem: () => null, setItem() {} },
    getComputedStyle: () => ({ getPropertyValue: () => '#080808' }),
    MutationObserver: class { observe() {} },
    URL, console, LANG: extras.LANG || 'en', COURSES: extras.COURSES,
    fetch: extras.fetch,
    setLang: extras.setLang,
    setInterval() { return 1; },
  };
  context.window.document = document;
  vm.runInNewContext(src, context);
  return { calls, window, document, listeners, back: () => backHandler && backHandler(), store, htmlEl, body };
}

// ── 1-8 roles, lessons, quizzes, XP, streaks, factory, campus ──
test('01 partner/intern onboarding sync keeps ASG-CF track, XP, career and campus', async () => {
  const s = await boot();
  try {
    const a = await authUser(s, 101, 'en', 'Pat');
    const r = await syncRole(s, a.token, ROLES.partner);
    assert.equal(r.body.role, 'partner');
    assert.equal(r.body.states.asgf.xp, 30);
    assert.equal(r.body.career.b, 2);
    assert.equal(r.body.campus.b, 1);
  } finally { s.stop(); }
});

test('02 AI infra engineer sync keeps NVIDIA and AMD course progress', async () => {
  const s = await boot();
  try {
    const a = await authUser(s, 102);
    const r = await syncRole(s, a.token, ROLES.infra);
    assert.equal(r.body.role, 'infra');
    assert.equal(r.body.states.aiio.xp, 80);
    assert.equal(r.body.states.rocm.xp, 40);
  } finally { s.stop(); }
});

test('03 AI app developer sync keeps AMAD quiz and lesson stats', async () => {
  const s = await boot();
  try {
    const a = await authUser(s, 103);
    const r = await syncRole(s, a.token, ROLES.dev);
    assert.equal(r.body.role, 'dev');
    assert.equal(r.body.states.amad.stats.answered, 4);
    assert.equal(r.body.states.amad.nodes['1.1'], 1);
  } finally { s.stop(); }
});

test('04 DC builder sync keeps DC-BUILD, DC-AI and factory stage', async () => {
  const s = await boot();
  try {
    const a = await authUser(s, 104);
    const r = await syncRole(s, a.token, ROLES.dc);
    assert.equal(r.body.role, 'dc');
    assert.equal(r.body.states.dcb.xp, 55);
    assert.equal(r.body.states.dcai.xp, 45);
    assert.equal(r.body.career.b, 6);
  } finally { s.stop(); }
});

test('05 lesson completion merge keeps the higher XP and onboarded flag', async () => {
  const s = await boot();
  try {
    const a = await authUser(s, 105);
    await s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ states: { asgf: courseState(10) } }) });
    const r = await s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ states: { asgf: courseState(35, { lessons: 3 }) } }) });
    assert.equal(r.body.states.asgf.xp, 35);
    assert.equal(r.body.states.asgf.stats.lessons, 3);
    assert.equal(r.body.states.asgf.onboarded, true);
  } finally { s.stop(); }
});

test('06 quiz card merge keeps the copy with more reviews', async () => {
  const s = await boot();
  try {
    const a = await authUser(s, 106);
    await s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ states: { aiio: courseState(12, { cards: { q1: { c: 1, w: 0, l: 10 } } }) } }) });
    const r = await s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ states: { aiio: courseState(12, { cards: { q1: { c: 3, w: 1, l: 20 } } }) } }) });
    assert.equal(r.body.states.aiio.cards.q1.c, 3);
  } finally { s.stop(); }
});

test('07 streak merge keeps the later day and the best count', async () => {
  const s = await boot();
  try {
    const a = await authUser(s, 107);
    await s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ states: { aiio: courseState(20, { streak: { day: '2026-12-20', count: 4, best: 9 } }) } }) });
    const r = await s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ states: { aiio: courseState(22, { streak: { day: '2026-12-26', count: 2, best: 4 } }) } }) });
    assert.equal(r.body.states.aiio.streak.day, '2026-12-26');
    assert.equal(r.body.states.aiio.streak.best, 9);
  } finally { s.stop(); }
});

test('08 AI Factory and campus stages never go backwards on sync', async () => {
  const s = await boot();
  try {
    const a = await authUser(s, 108);
    await s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ career: { b: 7 }, campus: { b: 3 } }) });
    const r = await s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ career: { b: 2 }, campus: { b: 1 } }) });
    assert.equal(r.body.career.b, 7);
    assert.equal(r.body.campus.b, 3);
  } finally { s.stop(); }
});

// ── 9-14 concurrency ──
test('09 sixteen users /start sequentially and each gets a tg_<id> record', async () => {
  const s = await boot();
  try {
    for (let i = 0; i < 16; i++) {
      const r = await s.hook({ message: { text: '/start', from: { id: 200 + i, first_name: 'U' + i, language_code: 'en' }, chat: { id: 200 + i } } });
      assert.equal(r.status, 200);
      assert.equal(s.store.userByTelegram(200 + i).id, 'tg_' + (200 + i));
    }
    assert.equal(s.store.users().length, 16);
  } finally { s.stop(); }
});

test('10 sixteen users /start in parallel without losing records', async () => {
  const s = await boot();
  try {
    const rs = await Promise.all(Array.from({ length: 16 }, (_, i) => s.hook({ message: { text: '/start', from: { id: 300 + i, first_name: 'P' + i, language_code: i % 2 ? 'ru' : 'es' }, chat: { id: 300 + i } } })));
    assert.ok(rs.every(r => r.status === 200));
    assert.equal(s.store.users().length, 16);
    assert.equal(s.telegram.sent.length, 16);
  } finally { s.stop(); }
});

test('11 twenty users auth and sync in parallel with no cross-user leakage', async () => {
  const s = await boot();
  try {
    const users = await Promise.all(Array.from({ length: 20 }, (_, i) => authUser(s, 400 + i, 'en', 'C' + i)));
    await Promise.all(users.map((u, i) => s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + u.token }, body: JSON.stringify({ role: 'infra', states: { aiio: courseState(100 + i) } }) })));
    for (let i = 0; i < 20; i++) {
      const me = s.store.userByTelegram(400 + i);
      assert.equal(me.progress.courses.aiio.xp, 100 + i);
      assert.equal(me.firstName, 'C' + i);
    }
  } finally { s.stop(); }
});

test('12 parallel syncs for one user keep the maximum XP', async () => {
  const s = await boot();
  try {
    const a = await authUser(s, 501);
    await Promise.all([10, 40, 25, 55, 15].map(xp => s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ states: { asgf: courseState(xp) } }) })));
    assert.equal(s.store.userByTelegram(501).progress.courses.asgf.xp, 55);
  } finally { s.stop(); }
});

test('13 file store survives concurrent writes and reloads intact', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'tg50-'));
  const s = await boot({ dir });
  try {
    await Promise.all(Array.from({ length: 12 }, (_, i) => s.hook({ message: { text: '/start', from: { id: 600 + i, first_name: 'F' + i, language_code: 'en' }, chat: { id: 600 + i } } })));
    s.store.flush();
    const raw = JSON.parse(readFileSync(join(dir, 'telegram.json'), 'utf8'));
    assert.equal(Object.keys(raw.users).length, 12);
    const again = createStore({ dir });
    assert.equal(again.userByTelegram(605).firstName, 'F5');
  } finally { s.stop(); }
});

test('14 a token from user A cannot read or overwrite user B progress', async () => {
  const s = await boot();
  try {
    const a = await authUser(s, 701);
    const b = await authUser(s, 702);
    await s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + b.token }, body: JSON.stringify({ states: { aiio: courseState(90) } }) });
    const stolen = await s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ states: { aiio: courseState(1) } }) });
    assert.equal(stolen.body.states.aiio.xp, 1);
    assert.equal(s.store.userByTelegram(702).progress.courses.aiio.xp, 90);
    const me = await s.j('/api/telegram/me', { headers: { authorization: 'Bearer ' + a.token } });
    assert.equal(me.body.user.telegramId, 701);
  } finally { s.stop(); }
});

// ── 15-22 auth and security ──
test('15 valid HMAC-SHA256 initData authenticates the Telegram user', async () => {
  const s = await boot();
  try {
    const initData = s.signed({ id: 801, first_name: 'Ada', language_code: 'en' });
    assert.equal(verifyInitData(initData, TOKEN).ok, true);
    const r = await s.j('/api/telegram/auth', { method: 'POST', body: JSON.stringify({ initData }) });
    assert.equal(r.status, 200);
    assert.equal(r.body.user.id, 'tg_801');
  } finally { s.stop(); }
});

test('16 tampered initData hash is rejected', async () => {
  const s = await boot();
  try {
    const initData = s.signed({ id: 802, first_name: 'Ada' }).replace(/[0-9a-f]$/, c => c === 'a' ? 'b' : 'a');
    const r = await s.j('/api/telegram/auth', { method: 'POST', body: JSON.stringify({ initData }) });
    assert.equal(r.status, 401);
    assert.equal(r.body.error, 'bad_hash');
  } finally { s.stop(); }
});

test('17 expired auth_date is rejected', async () => {
  const s = await boot();
  try {
    const initData = signInitData({ auth_date: String(Math.floor(Date.now() / 1000) - 90000), user: JSON.stringify({ id: 803, first_name: 'Ada' }) }, TOKEN);
    const r = await s.j('/api/telegram/auth', { method: 'POST', body: JSON.stringify({ initData }) });
    assert.equal(r.status, 401);
    assert.equal(r.body.error, 'expired');
  } finally { s.stop(); }
});

test('18 missing initData is rejected', async () => {
  const s = await boot();
  try {
    const r = await s.j('/api/telegram/auth', { method: 'POST', body: JSON.stringify({}) });
    assert.equal(r.status, 401);
    assert.equal(r.body.error, 'missing');
  } finally { s.stop(); }
});

test('19 wrong webhook secret header is rejected', async () => {
  const s = await boot();
  try {
    const r = await s.hook({ message: { text: '/start', from: { id: 804 }, chat: { id: 804 } } }, 'wrong');
    assert.equal(r.status, 401);
    assert.equal(s.store.userByTelegram(804), null);
  } finally { s.stop(); }
});

test('20 missing webhook secret header is rejected', async () => {
  const s = await boot();
  try {
    const r = await s.hook({ message: { text: '/start', from: { id: 805 }, chat: { id: 805 } } }, '');
    assert.equal(r.status, 401);
  } finally { s.stop(); }
});

test('21 malformed webhook JSON returns 400 and does not crash', async () => {
  const s = await boot();
  try {
    const r = await s.hook('{not json', 'whsec');
    assert.equal(r.status, 400);
    assert.equal(r.body.error, 'bad_json');
  } finally { s.stop(); }
});

test('22 sync without a bearer token is rejected', async () => {
  const s = await boot();
  try {
    const r = await s.j('/api/telegram/sync', { method: 'POST', body: JSON.stringify({ states: { aiio: courseState(9) } }) });
    assert.equal(r.status, 401);
  } finally { s.stop(); }
});

// ── 23-30 language ──
test('23 /start with language_code ru stores ru and sends Russian welcome', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/start', from: { id: 901, first_name: 'Ivan', language_code: 'ru' }, chat: { id: 901 } } });
    assert.equal(s.store.userByTelegram(901).language, 'ru');
    assert.match(s.telegram.sent[0].text, /Привет, Ivan/);
  } finally { s.stop(); }
});

test('24 /start with language_code es stores es and sends Spanish welcome', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/start', from: { id: 902, first_name: 'Luis', language_code: 'es' }, chat: { id: 902 } } });
    assert.equal(s.store.userByTelegram(902).language, 'es');
    assert.match(s.telegram.sent[0].text, /Hola Luis/);
  } finally { s.stop(); }
});

test('24b /start with language_code vi stores vi and sends Vietnamese welcome', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/start', from: { id: 912, first_name: 'Linh', language_code: 'vi' }, chat: { id: 912 } } });
    assert.equal(s.store.userByTelegram(912).language, 'vi');
    assert.match(s.telegram.sent[0].text, /Xin chào Linh/);
  } finally { s.stop(); }
});

test('25 /start with language_code en stores en and sends English welcome', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/start', from: { id: 903, first_name: 'Ada', language_code: 'en' }, chat: { id: 903 } } });
    assert.equal(s.store.userByTelegram(903).language, 'en');
    assert.match(s.telegram.sent[0].text, /Hi Ada/);
  } finally { s.stop(); }
});

test('26 ru-RU, es-MX and vi-VN map to supported Academy languages', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/start', from: { id: 904, first_name: 'Ira', language_code: 'ru-RU' }, chat: { id: 904 } } });
    await s.hook({ message: { text: '/start', from: { id: 905, first_name: 'Mia', language_code: 'es-MX' }, chat: { id: 905 } } });
    await s.hook({ message: { text: '/start', from: { id: 913, first_name: 'Minh', language_code: 'vi-VN' }, chat: { id: 913 } } });
    assert.equal(s.store.userByTelegram(904).language, 'ru');
    assert.equal(s.store.userByTelegram(905).language, 'es');
    assert.equal(s.store.userByTelegram(913).language, 'vi');
    assert.equal(langOf('ru-RU'), 'ru');
    assert.equal(langOf('vi-VN'), 'vi');
  } finally { s.stop(); }
});

test('27 unsupported fr/de/ja fall back to English in bot and Mini App', async () => {
  const s = await boot();
  try {
    for (const [id, code] of [[906, 'fr'], [907, 'de'], [908, 'ja']]) {
      await s.hook({ message: { text: '/start', from: { id, first_name: 'X', language_code: code }, chat: { id } } });
      assert.equal(s.store.userByTelegram(id).language, 'en');
    }
    const src = readFileSync(join(ROOT, 'i18n.js'), 'utf8');
    const lang = code => {
      const ctx = { window: { Telegram: { WebApp: { initData: 'x', platform: 'ios', initDataUnsafe: { user: { language_code: code } } } } }, localStorage: { getItem: () => null }, navigator: { language: 'de' }, document: { documentElement: {}, write() {} }, location: { reload() {} } };
      vm.runInNewContext(src + '\nthis.LANG = LANG;', ctx);
      return ctx.LANG;
    };
    assert.equal(lang('fr'), 'en');
    assert.equal(lang('de'), 'en');
    assert.equal(lang('ja'), 'en');
  } finally { s.stop(); }
});

test('28 Mini App defaults to Telegram language until a manual choice exists', () => {
  const src = readFileSync(join(ROOT, 'i18n.js'), 'utf8');
  const run = (saved, code) => {
    const store = saved ? { 'aiio-lang': saved } : {};
    const ctx = { window: { Telegram: { WebApp: { initData: 'x', platform: 'android', initDataUnsafe: { user: { language_code: code } } } } }, localStorage: { getItem: k => store[k] || null }, navigator: { language: 'en' }, document: { documentElement: {}, write() {} }, location: { reload() {} } };
    vm.runInNewContext(src + '\nthis.LANG = LANG;', ctx);
    return ctx.LANG;
  };
  assert.equal(run('', 'ru'), 'ru');
  assert.equal(run('', 'es-MX'), 'es');
  assert.equal(run('', 'vi-VN'), 'vi');
  assert.equal(run('es', 'ru'), 'es');
  assert.equal(run('vi', 'ru'), 'vi');
});

test('29 manual in-app language is persisted on the Telegram profile', async () => {
  const s = await boot();
  try {
    const a = await authUser(s, 909, 'ru', 'Ada');
    await s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ prefs: { lang: 'es', langManual: true } }) });
    const u = s.store.userByTelegram(909);
    assert.equal(u.language, 'es');
    assert.equal(u.languageManual, true);
  } finally { s.stop(); }
});

test('30 later /start and reminder messages keep the manual language', async () => {
  const s = await boot({ now: () => Date.parse('2026-12-26T21:00:00Z') });
  try {
    const a = await authUser(s, 910, 'ru', 'Ada');
    await s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ prefs: { lang: 'es', langManual: true } }) });
    await s.hook({ message: { text: '/start', from: { id: 910, first_name: 'Ada', language_code: 'ru' }, chat: { id: 910 } } });
    assert.match(s.telegram.sent.at(-1).text, /Hola Ada/);
    const u = s.store.userByTelegram(910);
    u.reminders.on = true; u.reminders.at = '08:00'; u.reminders.tz = 'UTC';
    u.progress.snapshot = { day: '2026-12-26', done: false, lastDay: '2026-12-25', streak: 3, due: 0, topic: '', code: '' };
    await s.j('/cron/reminders', { method: 'POST', headers: { authorization: 'Bearer cronsec' } });
    assert.match(s.telegram.sent.at(-1).text, /Racha: 3/);
  } finally { s.stop(); }
});

// ── 31-41 bot commands and reminders ──
test('31 /start replies with HTML welcome and Open Academy button', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/start', from: { id: 1001, first_name: 'Ada', language_code: 'en' }, chat: { id: 1001 } } });
    const m = s.telegram.sent[0];
    assert.match(m.text, /Welcome to ASG Academy/);
    assert.equal(m.extra.parse_mode, 'HTML');
    assert.doesNotMatch(m.text, /\/reminders on/);
    assert.equal(m.extra.reply_markup.inline_keyboard[0][0].web_app.url, 'https://learn.asgcompute.com');
    assert.equal(m.extra.reply_markup.inline_keyboard[0][0].text, '🚀 Open Academy');
    assert.equal(m.extra.reply_markup.inline_keyboard[1][0].callback_data, 'toggle_reminders');
  } finally { s.stop(); }
});

test('32 /open replies with the Mini App button', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/open', from: { id: 1002, language_code: 'en' }, chat: { id: 1002 } } });
    assert.match(s.telegram.sent[0].text, /ASG Academy/);
    assert.equal(s.telegram.sent[0].extra.parse_mode, 'HTML');
    assert.equal(s.telegram.sent[0].extra.reply_markup.inline_keyboard[0][0].text, '🚀 Open Academy');
    assert.equal(s.telegram.sent[0].extra.reply_markup.inline_keyboard[2][0].callback_data, 'my_progress');
  } finally { s.stop(); }
});

test('33 /reminders reports the current off status', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/reminders', from: { id: 1003, language_code: 'en' }, chat: { id: 1003 } } });
    assert.match(s.telegram.sent[0].text, /Reminders are off/);
  } finally { s.stop(); }
});

test('34 /reminders on enables daily reminders', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/reminders on', from: { id: 1004, language_code: 'en' }, chat: { id: 1004 } } });
    assert.equal(s.store.userByTelegram(1004).reminders.on, true);
    assert.match(s.telegram.sent[0].text, /Reminders are on/);
  } finally { s.stop(); }
});

test('35 /reminders off opts the user out', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/reminders on', from: { id: 1005, language_code: 'en' }, chat: { id: 1005 } } });
    await s.hook({ message: { text: '/reminders off', from: { id: 1005, language_code: 'en' }, chat: { id: 1005 } } });
    assert.equal(s.store.userByTelegram(1005).reminders.on, false);
  } finally { s.stop(); }
});

test('36 /help sends HTML help with Open Academy, Reminders and Channel buttons', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/help', from: { id: 1006, language_code: 'en' }, chat: { id: 1006 } } });
    assert.match(s.telegram.sent[0].text, /ASG Academy help/);
    assert.equal(s.telegram.sent[0].extra.parse_mode, 'HTML');
    assert.equal(s.telegram.sent[0].extra.reply_markup.inline_keyboard[0][0].text, '🚀 Open Academy');
    assert.equal(s.telegram.sent[0].extra.reply_markup.inline_keyboard[1][0].callback_data, 'toggle_reminders');
    assert.equal(s.telegram.sent[0].extra.reply_markup.inline_keyboard[1][1].url, 'https://t.me/asg_academy');
  } finally { s.stop(); }
});

test('37 daily study reminder is eligible when the lesson is still open', async () => {
  const s = await boot({ now: () => Date.parse('2026-12-26T21:00:00Z') });
  try {
    await s.hook({ message: { text: '/reminders on', from: { id: 1007, language_code: 'en' }, chat: { id: 1007 } } });
    const u = s.store.userByTelegram(1007);
    u.reminders.at = '08:00'; u.reminders.tz = 'UTC';
    u.progress.snapshot = { day: '2026-12-26', done: false, lastDay: '2026-12-25', streak: 1, due: 0, topic: 'Tokens', code: 'ASG-CF' };
    const due = reminderDue(u, Date.parse('2026-12-26T21:00:00Z'));
    assert.equal(due.skip, false);
    const cron = await s.j('/cron/reminders', { method: 'POST', headers: { authorization: 'Bearer cronsec' } });
    assert.equal(cron.body.sent, 1);
    assert.match(s.telegram.sent.at(-1).text, /Tokens/);
  } finally { s.stop(); }
});

test('38 streak-at-risk reminder uses the streak text and Mini App button', async () => {
  const s = await boot({ now: () => Date.parse('2026-12-26T21:00:00Z') });
  try {
    await s.hook({ message: { text: '/reminders on', from: { id: 1008, language_code: 'en' }, chat: { id: 1008 } } });
    const u = s.store.userByTelegram(1008);
    u.reminders.at = '08:00';
    u.progress.courses.aiio = courseState(40, { streakCount: 5 });
    u.progress.snapshot = { day: '2026-12-26', done: false, lastDay: '2026-12-25', streak: 5, due: 0, topic: '', code: '' };
    assert.match(reminderText(reminderDue(u, Date.parse('2026-12-26T21:00:00Z')), 'en'), /Streak: 5 days/);
    await s.j('/cron/reminders', { method: 'POST', headers: { authorization: 'Bearer cronsec' } });
    assert.equal(s.telegram.sent.at(-1).extra.reply_markup.inline_keyboard[0][0].web_app.url, 'https://learn.asgcompute.com');
  } finally { s.stop(); }
});

test('39 already-studied-today skip sends no reminder', async () => {
  const s = await boot({ now: () => Date.parse('2026-12-26T21:00:00Z') });
  try {
    await s.hook({ message: { text: '/reminders on', from: { id: 1009, language_code: 'en' }, chat: { id: 1009 } } });
    const u = s.store.userByTelegram(1009);
    u.reminders.at = '08:00';
    u.progress.snapshot = { day: '2026-12-26', done: true, lastDay: '2026-12-26', streak: 3, due: 0, topic: '', code: '' };
    const before = s.telegram.sent.length;
    const cron = await s.j('/cron/reminders', { method: 'POST', headers: { authorization: 'Bearer cronsec' } });
    assert.equal(cron.body.sent, 0);
    assert.equal(cron.body.skipped, 1);
    assert.equal(s.telegram.sent.length, before);
  } finally { s.stop(); }
});

test('40 opted-out users are skipped by the reminder cron', async () => {
  const s = await boot({ now: () => Date.parse('2026-12-26T21:00:00Z') });
  try {
    await s.hook({ message: { text: '/start', from: { id: 1010, language_code: 'en' }, chat: { id: 1010 } } });
    const cron = await s.j('/cron/reminders', { method: 'POST', headers: { authorization: 'Bearer cronsec' } });
    assert.equal(cron.body.sent, 0);
  } finally { s.stop(); }
});

test('41 unauthorized cron call is rejected', async () => {
  const s = await boot();
  try {
    const r = await s.j('/cron/reminders', { method: 'POST', headers: { authorization: 'Bearer nope' } });
    assert.equal(r.status, 401);
  } finally { s.stop(); }
});

// ── 42-50 Mini App UX and web regression ──
test('42 BackButton stays hidden on home tabs', () => {
  const env = miniApp({ initData: 'x', platform: 'ios' }, { view: 'learn' });
  env.window.ASG_TG.sync();
  assert.ok(env.calls.backHide >= 1);
});

test('43 BackButton shows in a lesson and runs the quit control', () => {
  const quit = { click() { this.n = (this.n || 0) + 1; }, dataset: { quit: '' } };
  const env = miniApp({ initData: 'x', platform: 'ios' }, { APP: { view: 'lesson', home() {} }, querySelector: sel => String(sel).includes('data-quit') ? quit : null });
  env.window.APP.view = 'lesson';
  env.window.ASG_TG.sync();
  assert.ok(env.calls.backShow >= 1);
  env.back();
  assert.equal(quit.n, 1);
});

test('44 BackButton shows in a quiz or exam and runs the home control', () => {
  const home = { click() { this.n = (this.n || 0) + 1; } };
  const env = miniApp({ initData: 'x', platform: 'ios' }, { APP: { view: 'examrun', home() {} }, querySelector: sel => String(sel).includes('data-home') ? home : null });
  env.window.ASG_TG.sync();
  assert.ok(env.calls.backShow >= 1);
  env.back();
  assert.equal(home.n, 1);
});

test('45 BackButton shows for a modal and closes it first', () => {
  const close = { click() { this.n = (this.n || 0) + 1; } };
  const env = miniApp({ initData: 'x', platform: 'ios' }, { view: 'learn', querySelector: sel => String(sel).includes('data-spclose') || String(sel).includes('role="dialog"') || String(sel).includes('.shr') ? close : null });
  env.window.ASG_TG.sync();
  assert.ok(env.calls.backShow >= 1);
  env.back();
  assert.equal(close.n, 1);
});

test('46 external links open through tg.openLink inside Telegram', () => {
  const env = miniApp({ initData: 'x', platform: 'ios' });
  const click = env.listeners.find(l => l.type === 'click' && l.opts === true);
  assert.ok(click);
  const a = { getAttribute: () => 'https://www.nvidia.com/', href: 'https://www.nvidia.com/', target: '_blank' };
  click.fn({ target: { closest: () => a }, defaultPrevented: false, button: 0, preventDefault() { this.prevented = true; } });
  assert.deepEqual(env.calls.openLink, ['https://www.nvidia.com/']);
});

test('47 Mini App keeps localStorage when the Telegram backend is unreachable', async () => {
  const store = { 'aiio-path-v2': JSON.stringify({ xp: 17, onboarded: true }) };
  const env = miniApp({ initData: 'signed', platform: 'ios' }, { store, fetch: async () => { throw new Error('offline'); } });
  await new Promise(r => setTimeout(r, 20));
  assert.equal(JSON.parse(env.store['aiio-path-v2']).xp, 17);
  assert.equal(env.htmlEl.classList.contains('tg-webapp'), true);
});

test('48 normal web mode does not add tg-webapp or change BackButton', () => {
  const env = miniApp({ initData: '', platform: 'unknown' });
  assert.equal(env.htmlEl.classList.contains('tg-webapp'), false);
  assert.equal(env.window.ASG_TG, undefined);
});

test('49 normal web language still follows the browser, not Telegram', () => {
  const src = readFileSync(join(ROOT, 'i18n.js'), 'utf8');
  const ctx = { window: { Telegram: { WebApp: { initData: '', platform: 'unknown', initDataUnsafe: { user: { language_code: 'ru' } } } } }, localStorage: { getItem: () => null }, navigator: { language: 'es-ES', languages: ['es-ES'] }, document: { documentElement: {}, write() {} }, location: { reload() {} } };
  vm.runInNewContext(src + '\nthis.LANG = LANG;', ctx);
  assert.equal(ctx.LANG, 'es');
  const vi = { window: { Telegram: { WebApp: { initData: '', platform: 'unknown', initDataUnsafe: { user: { language_code: 'ru' } } } } }, localStorage: { getItem: () => null }, navigator: { language: 'vi-VN', languages: ['vi-VN'] }, document: { documentElement: {}, write() {} }, location: { reload() {} } };
  vm.runInNewContext(src + '\nthis.LANG = LANG;', vi);
  assert.equal(vi.LANG, 'vi');
});

test('50 /start@asg_academy_bot is treated as /start', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/start@asg_academy_bot', from: { id: 1100, first_name: 'Ada', language_code: 'en' }, chat: { id: 1100 } } });
    assert.equal(s.store.userByTelegram(1100).id, 'tg_1100');
    assert.match(s.telegram.sent[0].text, /Welcome to ASG Academy/);
    assert.equal(s.telegram.sent[0].extra.parse_mode, 'HTML');
  } finally { s.stop(); }
});

test('51 callback_query always answers and toggle_reminders flips the stored flag', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/start', from: { id: 1201, first_name: 'Ada', language_code: 'en' }, chat: { id: 1201 } } });
    await s.hook({ callback_query: { id: 't1', data: 'toggle_reminders', from: { id: 1201, language_code: 'en' }, message: { message_id: 3, chat: { id: 1201 } } } });
    assert.equal(s.store.userByTelegram(1201).reminders.on, true);
    assert.equal(s.telegram.answered[0].id, 't1');
    assert.equal(s.telegram.edits[0].reply_markup.inline_keyboard[1][0].text, '🔔 Reminders: ON');
    await s.hook({ callback_query: { id: 't2', data: 'toggle_reminders', from: { id: 1201, language_code: 'en' }, message: { message_id: 3, chat: { id: 1201 } } } });
    assert.equal(s.store.userByTelegram(1201).reminders.on, false);
    assert.equal(s.telegram.answered.length, 2);
  } finally { s.stop(); }
});

test('52 my_progress shows synced XP and a start prompt when empty', async () => {
  const s = await boot();
  try {
    await s.hook({ callback_query: { id: 'p0', data: 'my_progress', from: { id: 1202, first_name: 'Ada', language_code: 'en' }, message: { message_id: 4, chat: { id: 1202 } } } });
    assert.match(msgText(s.telegram.sent.at(-1)), /No lessons yet/);
    const a = await authUser(s, 1202);
    await s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ states: { aiio: courseState(88, { lessons: 4, streakCount: 3 }) } }) });
    await s.hook({ callback_query: { id: 'p1', data: 'my_progress', from: { id: 1202, language_code: 'en' }, message: { message_id: 4, chat: { id: 1202 } } } });
    assert.match(msgText(s.telegram.sent.at(-1)), /XP: <b>88<\/b>/);
    assert.match(msgText(s.telegram.sent.at(-1)), /Streak: <b>3<\/b>/);
    assert.equal(s.telegram.sent.at(-1).extra.reply_markup.inline_keyboard[0][0].text, '🚀 Open Academy');
  } finally { s.stop(); }
});

test('53 show_help callback sends HTML help and answers the query', async () => {
  const s = await boot();
  try {
    await s.hook({ callback_query: { id: 'h1', data: 'show_help', from: { id: 1203, first_name: 'Ada', language_code: 'ru' }, message: { message_id: 5, chat: { id: 1203 } } } });
    assert.equal(s.telegram.answered[0].id, 'h1');
    assert.match(msgText(s.telegram.sent.at(-1)), /Помощь ASG Academy/);
    assert.equal(s.telegram.sent.at(-1).extra.reply_markup.inline_keyboard[1][1].url, 'https://t.me/asg_academy');
  } finally { s.stop(); }
});

test('54 newly completed course sends one shareable award and never repeats', async () => {
  const s = await boot();
  try {
    const a = await authUser(s, 1204, 'en', 'Ada');
    await s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ states: { dcai: courseState(12) } }) });
    assert.equal(s.telegram.sent.length, 0);
    await s.j('/api/progress', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ states: { dcai: finishedCourseState('dcai', { xp: 300, streakCount: 4 }) } }) });
    const award = s.telegram.sent.at(-1);
    assert.equal(award.kind, 'photo');
    assert.match(msgText(award), /DC-AI/);
    assert.match(award.extra.reply_markup.inline_keyboard[0][0].url, /share\/url/);
    await s.j('/api/telegram/sync', { method: 'POST', headers: { authorization: 'Bearer ' + a.token }, body: JSON.stringify({ states: { dcai: finishedCourseState('dcai', { xp: 310 }) } }) });
    assert.equal(s.telegram.sent.filter(m => m.kind === 'photo').length, 1);
  } finally { s.stop(); }
});

test('55 /test_award sends a sample course award with Share and Continue buttons', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/test_award', from: { id: 1205, first_name: 'Aidar', language_code: 'ru' }, chat: { id: 1205 } } });
    const award = s.telegram.sent[0];
    assert.equal(award.kind, 'photo');
    assert.match(msgText(award), /Курс пройден/);
    assert.equal(award.extra.reply_markup.inline_keyboard[0][0].text, '📤 Поделиться');
    assert.equal(award.extra.reply_markup.inline_keyboard[1][0].text, '🚀 Продолжить учёбу');
  } finally { s.stop(); }
});

test('55b /test_award in Vietnamese uses Vietnamese award copy and buttons', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/test_award', from: { id: 1215, first_name: 'Linh', language_code: 'vi' }, chat: { id: 1215 } } });
    const award = s.telegram.sent[0];
    assert.equal(award.kind, 'photo');
    assert.match(msgText(award), /Hoàn thành khóa học/);
    assert.equal(award.extra.reply_markup.inline_keyboard[0][0].text, '📤 Chia sẻ thành tích');
    assert.equal(award.extra.reply_markup.inline_keyboard[1][0].text, '🚀 Học tiếp');
  } finally { s.stop(); }
});

test('56 /start payload is forwarded as Mini App startapp without dropping source tracking', async () => {
  const s = await boot();
  try {
    await s.hook({ message: { text: '/start post_42', from: { id: 1206, first_name: 'Ada', language_code: 'en' }, chat: { id: 1206 } } });
    assert.equal(s.store.userByTelegram(1206).source, 'post_42');
    assert.match(s.telegram.sent[0].extra.reply_markup.inline_keyboard[0][0].web_app.url, /startapp=post_42/);
  } finally { s.stop(); }
});
