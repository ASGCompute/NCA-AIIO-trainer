#!/usr/bin/env node
// Telegram bot for ASG Academy. Env: TELEGRAM_BOT_TOKEN (required), TELEGRAM_WEBHOOK_SECRET, CRON_SECRET,
// ADMIN_STATS_SECRET, TELEGRAM_DATA_DIR (default /data on Fly), PORT, PUBLIC_URL, EXTRA_ORIGINS.
import { createServer } from 'node:http';
import { createStore } from './store.mjs';
import { createApp } from './app.mjs';
import { createTelegram } from './bot.mjs';

const token = process.env.TELEGRAM_BOT_TOKEN || '';
if (!token) { console.error('Missing env TELEGRAM_BOT_TOKEN'); process.exit(1); }

const log = (...a) => console.error('[telegram]', ...a);
const store = createStore({ dir: process.env.TELEGRAM_DATA_DIR || process.env.ACCOUNT_DIR || null, log });
const telegram = createTelegram({ token, log });
const app = createApp({
  store, botToken: token, telegram,
  webhookSecret: process.env.TELEGRAM_WEBHOOK_SECRET || '',
  cronSecret: process.env.CRON_SECRET || '',
  adminStatsSecret: process.env.ADMIN_STATS_SECRET || process.env.CRON_SECRET || '',
  extraOrigins: (process.env.EXTRA_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean),
  webappUrl: process.env.WEBAPP_URL || undefined,
  log,
});

const port = Number(process.env.PORT || 8080);
createServer((req, res) => app.handle(req, res)).listen(port, () => log('ready on :' + port));

// In-process ticker so reminders still go out when the Fly machine stays running.
setInterval(() => { app.sendReminders().catch(e => log('reminders ' + e.message)); }, 60e3).unref();

const bye = () => { store.flush(); process.exit(0); };
process.on('SIGTERM', bye);
process.on('SIGINT', bye);
