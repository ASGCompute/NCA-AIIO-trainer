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

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TOKEN = '123456:TEST-TOKEN';

function fakeTelegram() {
  const sent = [];
  return {
    sent,
    send: async (chatId, text, extra = {}) => { sent.push({ chatId, text, extra }); return { ok: true }; },
    answer: async () => ({ ok: true }),
  };
}

async function start() {
  const store = createStore();
  const telegram = fakeTelegram();
  const app = createApp({ store, botToken: TOKEN, webhookSecret: 'whsec', cronSecret: 'cronsec', telegram });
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
    assert.match(s.telegram.sent[0].text, /\/reminders/);
    assert.equal(s.telegram.sent[0].extra.reply_markup.inline_keyboard[0][0].web_app.url, 'https://learn.asgcompute.com');
    assert.equal(s.telegram.sent[0].extra.reply_markup.inline_keyboard[0][0].text, 'Открыть Академию');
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
    assert.match(s.telegram.sent[0].text, /ASG Academy is ready/);
    assert.equal(s.telegram.sent[0].extra.reply_markup.inline_keyboard[0][0].text, 'Open Academy');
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
    assert.match(s.telegram.sent.at(-1).text, /Comandos/);
  } finally { s.stop(); }
});

test('reminders on/off and cron send one localized study message with the Mini App button', async () => {
  const s = await start();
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
  assert.equal(run('', 'de'), 'en');
  assert.equal(run('es', 'ru'), 'es');
  assert.equal(run('vi', 'ru'), 'vi');
  assert.equal(langOf('ru-RU'), 'ru');
  assert.equal(langOf('vi-VN'), 'vi');
});
