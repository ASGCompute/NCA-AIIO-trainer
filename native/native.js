// Native features of the iOS app. Loaded only in the Capacitor build (see sync-web.mjs).
// 1) Study reminders as local notifications, planned by notify.js (no server, no account).
// 2) Light haptic tap on answer buttons.
// 3) Dark status bar over the app.
(function () {
  const C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  const P = C.Plugins || {};
  const LN = P.LocalNotifications, HP = P.Haptics, SB = P.StatusBar;
  document.documentElement.classList.add('native', 'native-' + C.getPlatform());
  // Feel like an app, not a web page: no text selection/callout on long press, no double-tap zoom. Fields stay editable.
  const st = document.createElement('style');
  st.textContent = 'html.native body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}html.native input,html.native textarea{-webkit-user-select:text;user-select:text}html.native *{touch-action:manipulation}';
  document.head.appendChild(st);

  if (SB) {
    SB.setStyle({ style: 'DARK' }).catch(() => {});
    // The 3D rack viewer (.n3) is a light sheet: switch to dark status bar text while it is open.
    let light = false;
    new MutationObserver(() => {
      const on = !!document.querySelector('.n3');
      if (on !== light) { light = on; SB.setStyle({ style: on ? 'LIGHT' : 'DARK' }).catch(() => {}); }
    }).observe(document.body, { childList: true });
  }

  // Reminders: notify.js builds the plan (quiet hours, studied days, back-off after missed days, texts in the current
  // language) and hands it over after every save through window.NOTIFY_NATIVE. Each entry becomes one local notification.
  const OLD_ID = 4201, BASE = 4300, MAX = 32;
  const lang = () => (document.documentElement.lang || 'en').slice(0, 2);
  const TEXT = {
    en: ['I\'ll remind you at', 'Notifications are off. Turn them on in iOS Settings → ASG Academy.'],
    ru: ['Напомню в', 'Уведомления выключены. Включи их в Настройках iOS → ASG Academy.'],
    es: ['Te lo recordaré a las', 'Las notificaciones están desactivadas. Actívalas en Ajustes de iOS → ASG Academy.']
  };
  let entries = null, lastKey = '', timer = 0;
  window.NOTIFY_NATIVE = list => {
    entries = (list || []).slice(0, MAX);
    clearTimeout(timer); timer = setTimeout(() => plan(false), 2000); // saves come often: schedule once they settle
  };
  function remindAt() {
    const el = document.getElementById('remind');
    if (el && /^\d\d:\d\d$/.test(el.value)) return el.value;
    const A = window.APP; return (A && A.S && A.S.remindAt) || '20:00';
  }
  // The app's own toast (app.js exposes it on window.APP).
  const say = (msg) => { const A = window.APP; if (A && typeof A.toast === 'function') A.toast(msg); };
  // Save the chosen time in the current course and in every other course's saved state; the save re-plans the reminders.
  function keepTime() {
    const el = document.getElementById('remind');
    const v = el && el.value;
    if (!v || !/^\d\d:\d\d$/.test(v)) return;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k.indexOf('aiio-path') !== 0) continue;
      try { const o = JSON.parse(localStorage.getItem(k)); if (o && typeof o === 'object' && 'remindAt' in o && o.remindAt !== v) { o.remindAt = v; localStorage.setItem(k, JSON.stringify(o)); } } catch (e) {}
    }
    const A = window.APP;
    if (A && A.S) { A.S.remindAt = v; if (typeof A.save === 'function') A.save(); }
  }
  async function plan(ask, confirm) {
    if (!LN) return;
    try {
      let perm = await LN.checkPermissions();
      if (perm.display === 'prompt' && ask) perm = await LN.requestPermissions();
      const words = TEXT[lang()] || TEXT.en;
      if (perm.display !== 'granted') { if (confirm) say(words[1]); return; }
      if (confirm) say(words[0] + ' ' + remindAt());
      if (!entries) return; // notify.js hasn't handed over a plan yet; the next save will
      const key = JSON.stringify(entries.map(e => [e.at, e.title, e.body, e.go]));
      if (key === lastKey) return;
      const ids = [{ id: OLD_ID }]; for (let i = 0; i < MAX; i++) ids.push({ id: BASE + i });
      await LN.cancel({ notifications: ids }).catch(() => {});
      const now = Date.now();
      const list = entries.filter(e => e.at > now).map((e, i) => ({ id: BASE + i, title: e.title, body: e.body, schedule: { at: new Date(e.at), allowWhileIdle: true }, extra: { go: e.go || '' } }));
      if (list.length) await LN.schedule({ notifications: list });
      lastKey = key;
    } catch (e) { console.warn('reminder', e); }
  }
  // A tap on a reminder opens the review or the next lesson (app.js listens for aiio-go).
  if (LN && LN.addListener) LN.addListener('localNotificationActionPerformed', a => {
    const go = a && a.notification && a.notification.extra && a.notification.extra.go;
    window.dispatchEvent(new CustomEvent('aiio-go', { detail: go || '' }));
  });

  // Ask for permission only after the person has used the app (after onboarding), never on the first screen.
  let asked = false;
  function maybeAsk() {
    if (asked) return;
    // Wait until a first lesson is finished and the person is back on a main tab, so the iOS dialog never interrupts a lesson.
    if (!document.querySelector('.tab') || document.querySelector('.lesson-top, .lesson-body')) return;
    const done = Object.keys(localStorage).some(k => { try { const o = JSON.parse(localStorage.getItem(k)); return k.indexOf('aiio-path') === 0 && o.onboarded && o.stats && o.stats.lessons >= 1; } catch (e) { return false; } });
    if (done) { asked = true; plan(true); }
  }
  document.addEventListener('change', e => { if (e.target && e.target.id === 'remind') { keepTime(); asked = true; plan(true); } });
  setInterval(maybeAsk, 5000);

  // "Add to calendar" downloads an .ics file in the browser; in the app a real notification replaces it.
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-ics]');
    if (b) { e.preventDefault(); e.stopImmediatePropagation(); keepTime(); asked = true; plan(true, true); }
    if (HP && e.target.closest && e.target.closest('.opt, .choice, .answer, button.btn')) HP.impact({ style: 'LIGHT' }).catch(() => {});
  }, true);
})();
