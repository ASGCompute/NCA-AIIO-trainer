// Telegram bot: initData auth, /start, language, progress sync, reminders.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { verifyInitData, signInitData } from '../telegram/auth.mjs';
import { createStore } from '../telegram/store.mjs';
import { createApp } from '../telegram/app.mjs';
import { reminderDue, reminderText, langOf } from '../telegram/bot.mjs';
import { finishedCourseState } from '../telegram/courses.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TOKEN = '123456:TEST-TOKEN';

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

function lastText(s) {
  const m = s.telegram.sent.at(-1);
  return (m && (m.text || (m.extra && m.extra.caption))) || '';
}

function keyboardOf(msg) {
  return msg && msg.extra && msg.extra.reply_markup && msg.extra.reply_markup.inline_keyboard;
}

async function start({ now } = {}) {
  const store = createStore();
  const telegram = fakeTelegram();
  const app = createApp({ store, botToken: TOKEN, webhookSecret: 'whsec', cronSecret: 'cronsec', telegram, now });
  const server = createServer((req, res) => app.handle(req, res));
  await new Promise(ok => server.listen(0, ok));
  const port = server.address().port;
  const j = async (path, opts = {}) => {
    const r = await fetch('http://127.0.0.1:' + port + path, { ...opts, headers: { 'content-type': 'application/json', ...(opts.headers || {}) } });
    return { status: r.status, body: await r.json() };
  };
  return { store, telegram, app, j, stop: () => server.close() };
}

test('initData HMAC accepts a signed payload and rejects a tampered one', () => {
  const initData = signInitData({
    auth_date: String(Math.floor(Date.now() / 1000)),
    user: JSON.stringify({ id: 42, first_name: 'Ada', language_code: 'ru' }),
  }, TOKEN);
  const ok = verifyInitData(initData, TOKEN);
  assert.equal(ok.ok, true);
  assert.equal(ok.user.id, 42);
  const bad = verifyInitData(initData.replace(/.$/, c => c === 'a' ? 'b' : 'a'), TOKEN);
  assert.equal(bad.ok, false);
});

test('/start upserts the Telegram user and replies with a localized welcome and Open Academy button', async () => {
  const s = await start();
  try {
    const r = await s.j('/telegram/webhook', {
      method: 'POST',
      headers: { 'x-telegram-bot-api-secret-token': 'whsec' },
      body: JSON.stringify({ message: { text: '/start', from: { id: 77, first_name: 'Ivan', username: 'ivan', language_code: 'ru' }, chat: { id: 77 } } }),
    });
    assert.equal(r.status, 200);
    const u = s.store.userByTelegram(77);
    assert.equal(u.id, 'tg_77');
    assert.equal(u.username, 'ivan');
    assert.equal(u.language, 'ru');
    assert.equal(s.telegram.sent.length, 1);
    assert.match(s.telegram.sent[0].text, /Привет, Ivan/);
    assert.equal(s.telegram.sent[0].extra.parse_mode, 'HTML');
    assert.doesNotMatch(s.telegram.sent[0].text, /\/reminders on/);
    assert.equal(s.telegram.sent[0].extra.reply_markup.inline_keyboard[0][0].web_app.url, 'https://learn.asgcompute.com');
    assert.equal(s.telegram.sent[0].extra.reply_markup.inline_keyboard[0][0].text, '🚀 Открыть Академию');
    assert.equal(s.telegram.sent[0].extra.reply_markup.inline_keyboard[1][0].callback_data, 'toggle_reminders');
  } finally { s.stop(); }
});

test('unsupported Telegram language falls back to English bot copy', async () => {
  const s = await start();
  try {
    await s.j('/telegram/webhook', {
      method: 'POST',
      headers: { 'x-telegram-bot-api-secret-token': 'whsec' },
      body: JSON.stringify({ message: { text: '/start', from: { id: 8, first_name: 'Hans', language_code: 'de' }, chat: { id: 8 } } }),
    });
    assert.equal(s.store.userByTelegram(8).language, 'en');
    assert.match(s.telegram.sent[0].text, /Welcome to ASG Academy/);
    assert.equal(s.telegram.sent[0].extra.reply_markup.inline_keyboard[0][0].text, '🚀 Open Academy');
  } finally { s.stop(); }
});

test('manual Mini App language is stored on the Telegram profile and used for later bot messages', async () => {
  const s = await start();
  try {
    const initData = signInitData({
      auth_date: String(Math.floor(Date.now() / 1000)),
      user: JSON.stringify({ id: 9, first_name: 'Ada', language_code: 'ru' }),
    }, TOKEN);
    const auth = await s.j('/api/telegram/auth', { method: 'POST', body: JSON.stringify({ initData }) });
    assert.equal(auth.body.ok, true);
    assert.equal(auth.body.user.id, 'tg_9');
    const sync = await s.j('/api/telegram/sync', {
      method: 'POST',
      headers: { authorization: 'Bearer ' + auth.body.token },
      body: JSON.stringify({ prefs: { lang: 'es', langManual: true }, states: { aiio: { v: 2, onboarded: true, xp: 40, streak: { count: 3, day: '2026-12-26' } } } }),
    });
    assert.equal(sync.body.ok, true);
    assert.equal(sync.body.states.aiio.xp, 40);
    assert.equal(s.store.userByTelegram(9).language, 'es');
    assert.equal(s.store.userByTelegram(9).languageManual, true);
    await s.j('/telegram/webhook', {
      method: 'POST',
      headers: { 'x-telegram-bot-api-secret-token': 'whsec' },
      body: JSON.stringify({ message: { text: '/help', from: { id: 9, first_name: 'Ada', language_code: 'ru' }, chat: { id: 9 } } }),
    });
    assert.match(s.telegram.sent.at(-1).text, /Ayuda de ASG Academy/);
    assert.equal(s.telegram.sent.at(-1).extra.parse_mode, 'HTML');
  } finally { s.stop(); }
});

test('reminders on/off and cron send one localized study message with the Mini App button', async () => {
  const s = await start({ now: () => Date.parse('2026-12-26T12:00:00Z') });
  try {
    await s.j('/telegram/webhook', {
      method: 'POST',
      headers: { 'x-telegram-bot-api-secret-token': 'whsec' },
      body: JSON.stringify({ message: { text: '/reminders on', from: { id: 5, first_name: 'Ada', language_code: 'en' }, chat: { id: 5 } } }),
    });
    const u = s.store.userByTelegram(5);
    assert.equal(u.reminders.on, true);
    u.reminders.at = '00:00';
    u.reminders.tz = 'UTC';
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    u.progress.snapshot = { day: today, done: false, lastDay: yesterday, streak: 4, due: 0, topic: 'Tokens', code: 'ASG-CF' };
    const noon = Date.parse(today + 'T12:00:00Z');
    const due = reminderDue(u, noon);
    assert.equal(due.skip, false);
    assert.match(reminderText(due, 'en'), /Streak: 4 days/);
    const cron = await s.j('/cron/reminders', { method: 'POST', headers: { authorization: 'Bearer cronsec' } });
    assert.equal(cron.body.ok, true);
    assert.equal(cron.body.sent, 1);
    const last = s.telegram.sent.at(-1);
    assert.match(last.text, /Streak: 4 days/);
    assert.equal(last.extra.reply_markup.inline_keyboard[0][0].web_app.url, 'https://learn.asgcompute.com');
    const again = await s.j('/cron/reminders', { method: 'POST', headers: { authorization: 'Bearer cronsec' } });
    assert.equal(again.body.sent, 0);
    await s.j('/telegram/webhook', {
      method: 'POST',
      headers: { 'x-telegram-bot-api-secret-token': 'whsec' },
      body: JSON.stringify({ message: { text: '/reminders off', from: { id: 5, language_code: 'en' }, chat: { id: 5 } } }),
    });
    assert.equal(s.store.userByTelegram(5).reminders.on, false);
  } finally { s.stop(); }
});

test('webhook secret is required when configured', async () => {
  const s = await start();
  try {
    const r = await s.j('/telegram/webhook', { method: 'POST', body: JSON.stringify({ message: { text: '/start', from: { id: 1 }, chat: { id: 1 } } }) });
    assert.equal(r.status, 401);
  } finally { s.stop(); }
});

test('/start HTML keyboard includes Channel, Progress and Help, and start payload is passed to the Mini App', async () => {
  const s = await start();
  try {
    await s.j('/telegram/webhook', {
      method: 'POST',
      headers: { 'x-telegram-bot-api-secret-token': 'whsec' },
      body: JSON.stringify({ message: { text: '/start src_twitter', from: { id: 31, first_name: 'Ada', language_code: 'en' }, chat: { id: 31 } } }),
    });
    const kb = keyboardOf(s.telegram.sent[0]);
    assert.match(s.telegram.sent[0].text, /<b>Hi Ada!<\/b>/);
    assert.equal(s.telegram.sent[0].extra.parse_mode, 'HTML');
    assert.match(kb[0][0].web_app.url, /tgWebAppStartParam=src_twitter/);
    assert.equal(kb[1][1].url, 'https://t.me/asg_academy');
    assert.equal(kb[2][0].callback_data, 'my_progress');
    assert.equal(kb[2][1].callback_data, 'show_help');
    assert.equal(s.store.userByTelegram(31).source, 'src_twitter');
  } finally { s.stop(); }
});

test('callback_query toggle_reminders, my_progress and show_help answer the tap and reply', async () => {
  const s = await start();
  try {
    await s.j('/telegram/webhook', {
      method: 'POST',
      headers: { 'x-telegram-bot-api-secret-token': 'whsec' },
      body: JSON.stringify({ message: { text: '/start', from: { id: 32, first_name: 'Ada', language_code: 'en' }, chat: { id: 32 } } }),
    });
    await s.j('/telegram/webhook', {
      method: 'POST',
      headers: { 'x-telegram-bot-api-secret-token': 'whsec' },
      body: JSON.stringify({ callback_query: { id: 'cq1', data: 'toggle_reminders', from: { id: 32, first_name: 'Ada', language_code: 'en' }, message: { message_id: 9, chat: { id: 32 } } } }),
    });
    assert.equal(s.store.userByTelegram(32).reminders.on, true);
    assert.equal(s.telegram.answered.at(-1).id, 'cq1');
    assert.equal(s.telegram.edits.at(-1).reply_markup.inline_keyboard[1][0].text, '🔔 Reminders: ON');
    await s.j('/telegram/webhook', {
      method: 'POST',
      headers: { 'x-telegram-bot-api-secret-token': 'whsec' },
      body: JSON.stringify({ callback_query: { id: 'cq2', data: 'my_progress', from: { id: 32, language_code: 'en' }, message: { message_id: 9, chat: { id: 32 } } } }),
    });
    assert.match(lastText(s), /No lessons yet/);
    await s.j('/telegram/webhook', {
      method: 'POST',
      headers: { 'x-telegram-bot-api-secret-token': 'whsec' },
      body: JSON.stringify({ callback_query: { id: 'cq3', data: 'show_help', from: { id: 32, language_code: 'en' }, message: { message_id: 9, chat: { id: 32 } } } }),
    });
    assert.match(lastText(s), /ASG Academy help/);
    assert.equal(s.telegram.answered.length, 3);
  } finally { s.stop(); }
});

test('course completion award is sent once with share buttons, and /test_award sends a sample', async () => {
  const s = await start();
  try {
    const initData = signInitData({
      auth_date: String(Math.floor(Date.now() / 1000)),
      user: JSON.stringify({ id: 33, first_name: 'Ada', language_code: 'en' }),
    }, TOKEN);
    const auth = await s.j('/api/telegram/auth', { method: 'POST', body: JSON.stringify({ initData }) });
    await s.j('/api/telegram/sync', {
      method: 'POST',
      headers: { authorization: 'Bearer ' + auth.body.token },
      body: JSON.stringify({ states: { asgf: { v: 2, onboarded: true, xp: 20, nodes: { '1.1': 1 }, units: {}, stats: { lessons: 1 } } } }),
    });
    assert.equal(s.telegram.sent.length, 0);
    const done = await s.j('/api/progress', {
      method: 'POST',
      headers: { authorization: 'Bearer ' + auth.body.token },
      body: JSON.stringify({ states: { asgf: finishedCourseState('asgf', { xp: 420, streakCount: 6 }) } }),
    });
    assert.equal(done.body.ok, true);
    const award = s.telegram.sent.at(-1);
    assert.equal(award.kind, 'photo');
    assert.equal(award.photo, 'https://learn.asgcompute.com/icons/og-v3.png');
    assert.match(award.text, /Course complete/);
    assert.match(award.text, /ASG-CF/);
    assert.match(award.extra.reply_markup.inline_keyboard[0][0].url, /t\.me\/share\/url/);
    assert.equal(award.extra.reply_markup.inline_keyboard[1][0].web_app.url, 'https://learn.asgcompute.com');
    await s.j('/api/telegram/sync', {
      method: 'POST',
      headers: { authorization: 'Bearer ' + auth.body.token },
      body: JSON.stringify({ states: { asgf: finishedCourseState('asgf', { xp: 430 }) } }),
    });
    assert.equal(s.telegram.sent.filter(m => m.kind === 'photo').length, 1);
    await s.j('/telegram/webhook', {
      method: 'POST',
      headers: { 'x-telegram-bot-api-secret-token': 'whsec' },
      body: JSON.stringify({ message: { text: '/test_award', from: { id: 33, first_name: 'Ada', language_code: 'en' }, chat: { id: 33 } } }),
    });
    assert.equal(s.telegram.sent.filter(m => m.kind === 'photo').length, 2);
    assert.match(lastText(s), /Share Award|Course complete/);
  } finally { s.stop(); }
});

test('Mini App language defaults to Telegram language_code until the learner chooses one', () => {
  const src = readFileSync(join(ROOT, 'i18n.js'), 'utf8');
  const run = (saved, language_code, platform = 'ios') => {
    const store = { 'aiio-lang': saved };
    const ctx = {
      window: { Telegram: { WebApp: { initData: 'x', platform, initDataUnsafe: { user: { language_code } } } } },
      localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; } },
      navigator: { language: 'de-DE', languages: ['de-DE'] },
      document: { documentElement: {}, write() {} },
      location: { reload() {} },
    };
    vm.runInNewContext(src + '\nthis.LANG = LANG;', ctx);
    return ctx.LANG;
  };
  assert.equal(run('', 'ru'), 'ru');
  assert.equal(run('', 'es-MX'), 'es');
  assert.equal(run('', 'vi'), 'vi');
  assert.equal(run('', 'vi-VN'), 'vi');
  assert.equal(run('', 'pt-BR'), 'pt');
  assert.equal(run('', 'ar'), 'ar');
  assert.equal(run('', 'id'), 'id');
  assert.equal(run('', 'de'), 'en');
  assert.equal(run('es', 'ru'), 'es');
  assert.equal(run('vi', 'ru'), 'vi');
  assert.equal(langOf('ru-RU'), 'ru');
  assert.equal(langOf('vi-VN'), 'vi');
  assert.equal(langOf('pt-BR'), 'pt');
  assert.equal(langOf('ar-SA'), 'ar');
  assert.equal(langOf('id-ID'), 'id');
});
