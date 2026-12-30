# App Store listing (draft)

Category: Education (secondary: Reference). Age rating: 4+. Price: Free. Devices: iPhone.
Privacy policy URL: https://asgcompute.github.io/NCA-AIIO-trainer/legal/privacy.html (shared web + iOS page, PR 10).
Privacy label: v1 with no purchases and no Teams key = Data Not Collected. Once the app checks a Teams key against the billing service (key carries customer id, plan, expiry): declare Identifiers > User ID and Purchases > Purchase History, linked to the user, used for App Functionality, not for tracking. If ASG Academy accounts (PR 25, email code only in iOS) ship: add Contact Info > Email Address, Identifiers > User ID, User Content > Other (synced progress), linked to the user, App Functionality, no tracking; account deletion is in Settings (5.1.1(v)); give Apple a demo account in review notes. If the anonymous usage counters (PR 14) are on: add Usage Data > Product Interaction, Analytics, Not Linked to You, not used for tracking (no ATT prompt). Recheck against Apple's definitions before submitting.
Copyright: 2026 ASG Compute. Seller: ASG Compute (organization account).

Do not put NVIDIA or AMD in the name, subtitle, icon or screenshots' captions (guideline 5.2.1). The exam code may appear in the description and keywords as a description of what the app teaches.

## English (primary)
Name (30): ASG Academy: AI Data Center
Subtitle (30): GPU and AI infrastructure prep
Keywords (100): NCA-AIIO,AI infrastructure,GPU,data center,certification,exam prep,MLOps,InfiniBand,quiz,flashcards
Promotional text (170): Prepare for the AI Infrastructure and Operations Associate exam in five minutes a day. Works offline, in English, Russian and Spanish.
Description:
ASG Academy is a free, independent trainer for the NCA-AIIO (AI Infrastructure and Operations Associate) certification and the NCA-AMAD (AI Model and Application Development) exam.

• A guided path of short lessons that follows the official exam outline, with weights per unit
• 450+ practice questions with explanations, flashcards, matching and true/false
• Interactive diagrams of GPUs, servers, networking and a 3D rack you can open and explore
• Spaced repetition and a "fix your mistakes" mode, so you review exactly what you forget
• Full mock exams with a timer and a score per domain
• Streaks, daily goals and a daily reminder notification
• Works fully offline. No account, no ads, no tracking
• English, Русский, Español

ASG Academy is unofficial and is not affiliated with, endorsed or sponsored by NVIDIA Corporation or AMD. Product and certification names are trademarks of their owners and are used only to describe the exams.

## Русский
Name: ASG Academy: AI Data Center (имя в магазине одинаковое на всех языках)
Subtitle: Подготовка по GPU и AI-инфре
Description: тот же текст, перевод. Последний абзац: «Неофициальное приложение, не связано с NVIDIA или AMD и не одобрено ими».

## Español
Name: ASG Academy: AI Data Center
Subtitle: Prepárate en GPU e IA infra

## Review notes (for Apple)
ASG Academy is an original study app with its own lessons, questions, diagrams and a 3D model, bundled offline in the app. Native features: daily study reminder via local notifications (Profile → reminder time → "Add to calendar"), haptic feedback on answers, full offline use. No login is needed; all features are available without an account. No purchases in this version. NVIDIA/AMD names appear only to describe the exams the app prepares for; the app is unofficial and says so on the first screen of the store page and in the app.

## Screenshots
6.9" iPhone, 1320×2868, five per language: path, factory map, training, mock exam, profile/streak. Generated with Playwright from native/www; retake after the shell rework lands.

Brand: https://claude.ai/artifact/AVECFabknh983Qw98Mr7GB

## Release checklist (before submitting)
- Build with `npm run ios:store` (sync-web --store sets window.ASG_STORE_BUILD = true): no NVIDIA or AMD logos. Test builds (`npm run ios`) keep the logos. Check the archive and the store screenshots for logos. Since PR 141 (2026-12-29) app.js has `const VENDOR_LOGOS = true;` because the app is private for now: change it back to `!window.ASG_STORE_BUILD` before any App Store build, otherwise the flag does nothing.
- No prices or web checkout in native (pro.js NATIVE path).
- Google sign-in hidden in native (email code only).
- Privacy label matches what ships (accounts, counters).
- Build number bumped (CURRENT_PROJECT_VERSION), demo account in review notes if accounts are on.
