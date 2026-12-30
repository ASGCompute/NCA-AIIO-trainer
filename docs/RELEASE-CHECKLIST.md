# Release checklist

## Before any App Store or other public store submission of the mobile app

- [ ] Turn the NVIDIA and AMD logos off in the store build, unless written permission from NVIDIA and AMD is on file.
  Apple App Review Guideline 5.2.1: "Don't use protected third-party material such as trademarks, copyrighted works, or patented ideas in your app without permission."
  How: in `app.js`, set `const VENDOR_LOGOS = !window.ASG_STORE_BUILD;` and make sure the store build sets `window.ASG_STORE_BUILD = true`.
  Since 2026-12-29 the logos are on in every build because the mobile app is private (Aidar's decision).
- [ ] Also check `AG_LOGOS` in `agent.js` (third-party AI assistant logos), which is still empty in the store build.
