#!/usr/bin/env node
// Registers the bot webhook and command list. Reads TELEGRAM_BOT_TOKEN, PUBLIC_URL, TELEGRAM_WEBHOOK_SECRET.
import { createTelegram } from './bot.mjs';

const token = process.env.TELEGRAM_BOT_TOKEN || '';
const base = (process.env.PUBLIC_URL || '').replace(/\/$/, '');
if (!token || !base) {
  console.error('Set TELEGRAM_BOT_TOKEN and PUBLIC_URL, e.g. PUBLIC_URL=https://asg-academy-telegram.fly.dev');
  process.exit(1);
}
const tg = createTelegram({ token, log: (...a) => console.error(...a) });
const hook = await tg.setWebhook(base + '/telegram/webhook', process.env.TELEGRAM_WEBHOOK_SECRET || '');
const cmds = await tg.setCommands();
console.log(JSON.stringify({ webhook: hook, commands: cmds }, null, 2));
if (!hook.ok) process.exit(1);
