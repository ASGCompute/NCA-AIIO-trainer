# ASG Academy Telegram bot

Webhook, Mini App sign-in and daily study reminders for `@asg_academy_bot`.
The Mini App itself stays the static site at https://learn.asgcompute.com (GitHub Pages).
This service is a small Node server, same pattern as `mcp/` and `billing/`, and belongs on Fly.io.

The bot token is never stored in the repo. Set it as `TELEGRAM_BOT_TOKEN`.

## What it does

- `POST /telegram/webhook` — `/start`, `/open`, `/reminders`, `/help`, callback buttons
- `POST /api/telegram/auth` — verifies `Telegram.WebApp.initData` and signs the learner in as `tg_<id>`
- `POST /api/telegram/sync` — saves course progress, career / AI Factory state, campus, preferences
- `POST /api/telegram/reminders` — Mini App reminder toggle
- `GET|POST /cron/reminders` — send due reminders (`Authorization: Bearer $CRON_SECRET`)
- In-process ticker every minute while the machine is running

Reminder rules match the iOS / PWA app: at most one message a day, between 08:00 and 21:30, none if today's lesson is already done, quieter after missed days.

Language: `/start` uses Telegram `from.language_code` (`ru` / `es`, otherwise English). The Mini App does the same from `initDataUnsafe.user.language_code` until the learner picks a language. A manual choice is saved on the Telegram profile and used for later bot messages.

## Local run

```bash
TELEGRAM_BOT_TOKEN=... TELEGRAM_DATA_DIR=./telegram-data PORT=8788 node telegram/server.mjs
```

## Deploy on Fly.io

```bash
fly launch --no-deploy --copy-config --config telegram/fly.toml --name asg-academy-telegram
fly volumes create telegram_data -a asg-academy-telegram -r fra -s 1
fly secrets set -a asg-academy-telegram \
  TELEGRAM_BOT_TOKEN=... \
  TELEGRAM_WEBHOOK_SECRET=$(openssl rand -hex 24) \
  CRON_SECRET=$(openssl rand -hex 24)
fly deploy --config telegram/fly.toml --dockerfile telegram/Dockerfile
```

Register the webhook after the app is up:

```bash
TELEGRAM_BOT_TOKEN=... \
TELEGRAM_WEBHOOK_SECRET=... \
PUBLIC_URL=https://asg-academy-telegram.fly.dev \
node telegram/setup-webhook.mjs
```

Optional external cron (the in-process ticker already runs while the machine is up):

```bash
curl -X POST https://asg-academy-telegram.fly.dev/cron/reminders \
  -H "Authorization: Bearer $CRON_SECRET"
```

In BotFather, set the Mini App URL to `https://learn.asgcompute.com`.
