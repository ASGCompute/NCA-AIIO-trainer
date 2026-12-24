# aiio-billing

Сервис оплаты AIIO Path: Stripe Checkout, ключ лицензии и единая проверка доступа для приложения, MCP-сервера и синхронизации. Базы данных нет: состояние хранит Stripe (метаданные клиента), а приложение хранит подписанный ключ.

## Тарифы

`src/plans.mjs`: `monthly` (подписка), `pass90` (разовый платёж, 90 дней), `lifetime` (разовый платёж), `team` (подписка на год, количество = места, от 2 до 500). Цены ищутся в Stripe по `lookup_key`, поэтому цену меняют в Stripe без нового деплоя. Бесплатные функции: `content`, `quiz`, `lesson`. Остальные (`mock_exam`, `unlimited_hearts`, `progress_sync`, `agent_pack`, `all_courses`) требуют Pro.

## API

| Метод | Путь | Что делает |
|---|---|---|
| GET | `/plans` | тарифы и цены из Stripe |
| POST | `/checkout` `{plan, lang, course}` | создаёт Checkout Session, отдаёт `url` |
| GET | `/claim?session_id=cs_...` | после оплаты отдаёт ключ лицензии |
| GET | `/entitlement?feature=&course=` + `Authorization: Bearer <ключ>` (или `?token=`) | `{ ok, plan, until, reason, upgradeUrl }` |
| POST | `/portal` `{token}` | ссылка на портал Stripe для управления подпиской |
| POST | `/team` `{token}` | администратор команды: мест всего, занято, отозвано |
| POST | `/team/seat` `{token, label}` | выдать ключ сотруднику (если есть свободное место) |
| POST | `/team/revoke` `{token, seat}` | отозвать ключ сотрудника, место освобождается |
| POST | `/webhook` | события Stripe: оплата, возврат и спор отключают Pro |

MCP-сервер подключается так: `NCA_ENTITLEMENT_URL=https://<billing-host>/entitlement`.

## Запуск

```bash
npm ci
npm test                       # 8 тестов на подделке Stripe, подписи вебхуков настоящие
STRIPE_SECRET_KEY=sk_test_... BILLING_URL=https://aiio-billing.fly.dev npm run setup-stripe   # продукты, цены, вебхук
fly launch --no-deploy --copy-config --name aiio-billing
fly secrets set STRIPE_SECRET_KEY=sk_test_... STRIPE_WEBHOOK_SECRET=whsec_... LICENSE_SECRET=$(openssl rand -hex 32)
fly deploy
```

Сейчас сервис работает на https://asg-aiio-billing.fly.dev (Stripe в тестовом режиме). В `pro.js`: `SERVER` — адрес сервиса, `LIVE = false` — экран Pro виден только на устройстве, открытом один раз с `?pro_test=1` (`?pro_test=0` скрывает). Для запуска: живые ключи Stripe, `LIVE = true`, `ENFORCE = true`.

Сборка, если Docker внутри не видит npm (как в облачной среде Claude): `npm ci --omit=dev && fly deploy --local-only --dockerfile Dockerfile.prebuilt`.

Переменные: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `LICENSE_SECRET` (не короче 32 символов, менять нельзя: старые ключи перестанут работать), `APP_URL` (по умолчанию https://asgcompute.github.io/NCA-AIIO-trainer/), `EXTRA_ORIGINS`, `PORT`.

Потерянный ключ: найти клиента по почте в Stripe, в метаданных `aiio_session` есть сессия; ключ выдаётся заново через `/claim?session_id=...`.

Команды: покупатель тарифа `team` получает ключ администратора. Им он выдаёт ключи сотрудникам в приложении (Профиль → Pro). Счётчик выданных ключей и номера отозванных хранятся в метаданных клиента Stripe (`aiio_team_issued`, `aiio_team_revoked`), имена сотрудников только на устройстве администратора. Места добавляются в портале Stripe («Управлять подпиской»).

## A/B tests (`src/ab.mjs`)
The app (`ab.js`) sends anonymous counters `[experiment, variant, goal]`, each at most once per device, so counts are people. No ids or IPs are stored.
- `POST /ab` takes counters; `GET /ab/report?key=$AB_ADMIN_KEY` shows the report (p-value, people needed per variant, verdict).
- Deploy once: `fly volumes create ab_data -a asg-aiio-billing -r fra -s 1`, `fly secrets set -a asg-aiio-billing AB_ADMIN_KEY=$(openssl rand -hex 16)`, then deploy. After that set `SEND = true` in `ab.js`.
- New experiment: add it to `EXPS` in `ab.js` and to `CONTROL`/`METRIC` in `src/ab.mjs`.
