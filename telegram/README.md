# ASG Academy Telegram bot

Webhook, Mini App sign-in and daily study reminders for `@asg_academy_bot`.
The Mini App itself stays the static site at https://learn.asgcompute.com (GitHub Pages).
This service is a small Node server, same pattern as `mcp/` and `billing/`, and belongs on Fly.io.

The bot token is never stored in the repo. Set it as `TELEGRAM_BOT_TOKEN`.

## What it does

- `POST /telegram/webhook` — `/start`, `/open`, `/reminders`, `/help`, `/test_award`, inline buttons (`toggle_reminders`, `my_progress`, `show_help`)
- `POST /api/telegram/auth` — verifies `Telegram.WebApp.initData` and signs the learner in as `tg_<id>`
- `POST /api/telegram/sync` — saves course progress, career / AI Factory state, campus, preferences; sends one shareable award when a course is newly completed
- `POST /api/progress` — same handler as `/api/telegram/sync`
- `POST /api/telegram/reminders` — Mini App reminder toggle
- `POST /api/events` — Mini App funnel events (`webapp_open`, `lesson_complete`, `quiz_answer`, `mock_exam_complete`, `share_click`)
- `GET /api/admin/stats` — read-only marketing funnel (`Authorization: Bearer $ADMIN_STATS_SECRET` or `$CRON_SECRET`; `?format=csv` optional)
- `GET|POST /cron/reminders` — send due reminders (`Authorization: Bearer $CRON_SECRET`)
- In-process ticker every minute while the machine is running

`/start <payload>` and Mini App `start_param` (`src_*`, `post_*`, `ref_*`, …) are stored as first-touch `source` on the `tg_<id>` profile. Funnel events live in the same persistent JSON store as user records.

Reminder rules match the iOS / PWA app: at most one message a day, between 08:00 and 21:30, none if today's lesson is already done, quieter after missed days.

Language: `/start` uses Telegram `from.language_code` (`ru` / `es` / `vi` / `pt` / `ar` / `id`, otherwise English). The Mini App does the same from `initDataUnsafe.user.language_code` until the learner picks a language. A manual choice is saved on the Telegram profile and used for later bot messages.

`/start` and `/open` send HTML with inline buttons: Open Academy (Mini App, plus `startapp` / `tgWebAppStartParam` when `/start` had a payload), Reminders ON/OFF, Channel, My Progress, Help. Course awards use the OG image and a Telegram share URL. `/test_award` sends a sample award for checking the Share button.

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
  CRON_SECRET=$(openssl rand -hex 24) \
  ADMIN_STATS_SECRET=$(openssl rand -hex 24)
fly deploy --config telegram/fly.toml --dockerfile telegram/Dockerfile
```

Register the webhook after the app is up:

```bash
TELEGRAM_BOT_TOKEN=... \
TELEGRAM_WEBHOOK_SECRET=... \
PUBLIC_URL=https://asg-academy-telegram.fly.dev \
node telegram/setup-webhook.mjs
```

Marketing stats:

```bash
curl https://asg-academy-telegram.fly.dev/api/admin/stats \
  -H "Authorization: Bearer $ADMIN_STATS_SECRET"
```

Optional external cron (the in-process ticker already runs while the machine is up):

```bash
curl -X POST https://asg-academy-telegram.fly.dev/cron/reminders \
  -H "Authorization: Bearer $CRON_SECRET"
```

In BotFather, set the Mini App URL to `https://learn.asgcompute.com`.
