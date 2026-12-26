// HTTP app for the Telegram bot: webhook, Mini App auth/sync, reminder cron, funnel events.
import { verifyInitData } from './auth.mjs';
import { academyButton, copy, createTelegram, langOf, reminderButtons, reminderDue, reminderText } from './bot.mjs';
import { clampTime, CLIENT_EVENTS } from './store.mjs';
import { computeStats, statsToCsv } from './analytics.mjs';

const APP_ORIGINS = new Set(['https://learn.asgcompute.com', 'http://localhost:8080', 'http://127.0.0.1:8080']);

export function createApp({ store, botToken, webhookSecret = '', cronSecret = '', adminStatsSecret = '', telegram, now = () => Date.now(), log = () => {}, extraOrigins = [] }) {
  const statsSecret = adminStatsSecret || cronSecret;
  extraOrigins.forEach(o => APP_ORIGINS.add(o));
  const tg = telegram || createTelegram({ token: botToken, log });

  async function sendReminders() {
    let sent = 0, skipped = 0;
    for (const u of store.users()) {
      const due = reminderDue(u, now());
      if (!due) continue;
      u.reminders.lastSentDay = due.day;
      store.dirty();
      if (due.skip) { skipped++; continue; }
      const lang = langOf(u.language);
      await tg.send(u.chatId, reminderText(due, lang), { reply_markup: reminderButtons(lang) });
      sent++;
    }
    store.flush();
    return { ok: true, sent, skipped };
  }

  async function handleUpdate(update) {
    if (update.callback_query) {
      const q = update.callback_query;
      const from = q.from || {};
      const u = store.upsertFromTelegram(from, q.message && q.message.chat);
      const lang = langOf(u && u.language || from.language_code);
      const c = copy(lang);
      if (q.data === 'reminders_off' && u) {
        store.setReminders(u, { on: false });
        await tg.answer(q.id, c.remOff);
        await tg.send(u.chatId, c.remOff, { reply_markup: academyButton(lang) });
      } else if (q.data === 'reminders_on' && u) {
        store.setReminders(u, { on: true });
        await tg.answer(q.id, c.remOn(u.reminders.at));
        await tg.send(u.chatId, c.remOn(u.reminders.at), { reply_markup: reminderButtons(lang) });
      } else {
        await tg.answer(q.id);
      }
      return;
    }
    const msg = update.message;
    if (!msg || !msg.text || !msg.from) return;
    const u = store.upsertFromTelegram(msg.from, msg.chat);
    if (!u) return;
    const lang = langOf(u.language);
    const c = copy(lang);
    const text = msg.text.trim();
    const cmd = text.split(/\s+/)[0].replace(/@\w+$/, '').toLowerCase();
    const payload = text.split(/\s+/).slice(1).join(' ').trim();
    const arg = payload.toLowerCase();
    if (cmd === '/start') {
      if (payload) store.setSource(u, payload);
      store.logEvent(u.id, 'bot_start', { source: u.source || '' });
      await tg.send(u.chatId, c.welcome(u.firstName) + '\n\n' + c.help, { reply_markup: academyButton(lang) });
      return;
    }
    if (cmd === '/open') {
      await tg.send(u.chatId, c.open, { reply_markup: academyButton(lang) });
      return;
    }
    if (cmd === '/help') {
      await tg.send(u.chatId, c.help, { reply_markup: academyButton(lang) });
      return;
    }
    if (cmd === '/reminders') {
      if (arg === 'on') { store.setReminders(u, { on: true }); await tg.send(u.chatId, c.remOn(u.reminders.at), { reply_markup: reminderButtons(lang) }); return; }
      if (arg === 'off') { store.setReminders(u, { on: false }); await tg.send(u.chatId, c.remOff, { reply_markup: academyButton(lang) }); return; }
      if (/^\d\d:\d\d$/.test(arg)) { store.setReminders(u, { at: clampTime(arg), on: true }); await tg.send(u.chatId, c.remTime(u.reminders.at), { reply_markup: reminderButtons(lang) }); return; }
      await tg.send(u.chatId, c.remStatus(u.reminders.on, u.reminders.at), { reply_markup: u.reminders.on ? reminderButtons(lang) : academyButton(lang) });
    }
  }

  function cors(req) {
    const origin = req.headers.origin;
    if (origin && (APP_ORIGINS.has(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))) {
      return { 'Access-Control-Allow-Origin': origin, Vary: 'Origin', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' };
    }
    return { 'Access-Control-Allow-Origin': 'https://learn.asgcompute.com', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' };
  }

  async function readBody(req, limit = 8e6) {
    const chunks = []; let n = 0;
    for await (const c of req) { n += c.length; if (n > limit) { const e = new Error('too large'); e.status = 413; throw e; } chunks.push(c); }
    return Buffer.concat(chunks).toString('utf8');
  }

  return {
    sendReminders,
    handleUpdate,
    async handle(req, res) {
      const url = new URL(req.url, 'http://x');
      const headers = { 'Cache-Control': 'no-store', ...cors(req) };
      const send = (code, body) => { res.writeHead(code, { ...headers, 'Content-Type': 'application/json' }); res.end(JSON.stringify(body)); };
      if (req.method === 'OPTIONS') { res.writeHead(204, headers); return res.end(); }
      try {
        if ((url.pathname === '/' || url.pathname === '/health') && req.method === 'GET') {
          return send(200, { name: 'asg-academy-telegram', ok: true });
        }
        if (url.pathname === '/telegram/webhook' && req.method === 'POST') {
          if (webhookSecret && req.headers['x-telegram-bot-api-secret-token'] !== webhookSecret) return send(401, { ok: false });
          let body;
          try { body = JSON.parse(await readBody(req, 1e6) || '{}'); }
          catch (e) { return send(400, { ok: false, error: 'bad_json' }); }
          await handleUpdate(body);
          return send(200, { ok: true });
        }
        if (url.pathname === '/cron/reminders' && (req.method === 'POST' || req.method === 'GET')) {
          const got = (req.headers.authorization || '').replace(/^Bearer\s+/i, '') || url.searchParams.get('secret') || '';
          if (!cronSecret || got !== cronSecret) return send(401, { ok: false, error: 'cron_secret' });
          return send(200, await sendReminders());
        }
        if (url.pathname === '/api/admin/stats' && req.method === 'GET') {
          const got = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
          if (!statsSecret || got !== statsSecret) return send(401, { ok: false, error: 'admin_secret' });
          const stats = computeStats(store, now());
          if (url.searchParams.get('format') === 'csv') {
            res.writeHead(200, { ...headers, 'Content-Type': 'text/csv; charset=utf-8' });
            return res.end(statsToCsv(stats));
          }
          return send(200, stats);
        }
        if (url.pathname === '/api/telegram/auth' && req.method === 'POST') {
          let body;
          try { body = JSON.parse(await readBody(req, 2e4) || '{}'); }
          catch (e) { return send(400, { ok: false, error: 'bad_json' }); }
          const v = verifyInitData(body.initData, botToken, { now: now() });
          if (!v.ok) return send(401, { ok: false, error: v.error });
          const u = store.upsertFromTelegram(v.user, { id: v.user.id });
          store.setSource(u, v.startParam || body.startParam || '');
          if (body.tz) store.setReminders(u, { tz: body.tz });
          const token = store.issueToken(u.id);
          return send(200, { ok: true, token, user: store.publicUser(u) });
        }
        const bearer = /^Bearer\s+(.+)$/i.exec(req.headers.authorization || '');
        const user = bearer ? store.userByToken(bearer[1].trim()) : null;
        if (url.pathname === '/api/telegram/sync' && req.method === 'POST') {
          if (!user) return send(401, { ok: false, error: 'signed_out' });
          const body = JSON.parse(await readBody(req) || '{}');
          return send(200, store.syncProgress(user, body));
        }
        if (url.pathname === '/api/telegram/reminders' && req.method === 'POST') {
          if (!user) return send(401, { ok: false, error: 'signed_out' });
          const body = JSON.parse(await readBody(req, 4e3) || '{}');
          return send(200, { ok: true, reminders: store.setReminders(user, body) });
        }
        if (url.pathname === '/api/telegram/me' && req.method === 'GET') {
          if (!user) return send(401, { ok: false, error: 'signed_out' });
          return send(200, { ok: true, user: store.publicUser(user) });
        }
        if (url.pathname === '/api/events' && req.method === 'POST') {
          if (!user) return send(401, { ok: false, error: 'signed_out' });
          let body;
          try { body = JSON.parse(await readBody(req, 4e3) || '{}'); }
          catch (e) { return send(400, { ok: false, error: 'bad_json' }); }
          const name = String(body.name || '');
          if (!CLIENT_EVENTS.has(name)) return send(400, { ok: false, error: 'bad_event' });
          if (body.source) store.setSource(user, body.source);
          store.logEvent(user.id, name, { source: user.source || body.source || '' });
          return send(200, { ok: true });
        }
        return send(404, { error: 'not_found' });
      } catch (e) {
        if (e.status === 413) return send(413, { error: 'too_large' });
        log(e.stack || e.message);
        if (!res.headersSent) send(500, { error: 'server_error' });
      }
    },
  };
}
