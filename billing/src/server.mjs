// Entry point. Env: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, LICENSE_SECRET (>= 32 chars),
// AB_FILE (counters file, e.g. /data/ab.json on a Fly volume), AB_ADMIN_KEY (opens /ab/report),
// APP_URL (default https://asgcompute.github.io/NCA-AIIO-trainer/), EXTRA_ORIGINS (comma list), PORT,
// TRIAL_DAYS (free trial of the monthly plan, default from plans.mjs, 0 = no trial).
import { createServer } from 'node:http';
import Stripe from 'stripe';
import { createApp } from './app.mjs';
import { createAb } from './ab.mjs';

const need = k => { const v = process.env[k]; if (!v) { console.error(`Missing env ${k}`); process.exit(1); } return v; };
const stripe = new Stripe(need('STRIPE_SECRET_KEY'), { maxNetworkRetries: 2, appInfo: { name: 'aiio-billing' } });
const handle = createApp({
  stripe,
  secret: need('LICENSE_SECRET'),
  webhookSecret: need('STRIPE_WEBHOOK_SECRET'),
  appUrl: process.env.APP_URL || 'https://asgcompute.github.io/NCA-AIIO-trainer/',
  ab: createAb({ file: process.env.AB_FILE || '', adminKey: process.env.AB_ADMIN_KEY || '' }),
  trialDays: process.env.TRIAL_DAYS === undefined || process.env.TRIAL_DAYS === '' ? undefined : Number(process.env.TRIAL_DAYS),
  origins: (process.env.EXTRA_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean),
});
const port = Number(process.env.PORT || 8080);
createServer(handle).listen(port, () => console.log(`aiio-billing on :${port} (${process.env.STRIPE_SECRET_KEY.startsWith('sk_live') ? 'LIVE' : 'test'} mode)`));
