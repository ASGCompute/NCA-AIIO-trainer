// Native features of the iOS app. Loaded only in the Capacitor build (see sync-web.mjs).
// 1) Daily study reminder as a local notification at the time set in Profile (no server, no account).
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

  const REMINDER_ID = 4201;
  const lang = () => (document.documentElement.lang || 'en').slice(0, 2);
  const TEXT = {
    en: ['Time for your 5 minutes', 'Keep your streak: one short lesson today.', 'Daily reminder set for', 'Notifications are off. Turn them on in iOS Settings → ASG Academy.'],
    ru: ['Пора на 5 минут', 'Сохраните серию: один короткий урок сегодня.', 'Ежедневное напоминание в', 'Уведомления выключены. Включите их в Настройках iOS → ASG Academy.'],
    es: ['Tus 5 minutos de hoy', 'Mantén tu racha: una lección corta hoy.', 'Recordatorio diario a las', 'Las notificaciones están desactivadas. Actívalas en Ajustes de iOS → ASG Academy.']
  };

  // The app keeps one state object per course in localStorage; take the reminder time from any of them.
  function remindAt() {
    const el = document.getElementById('remind');
    if (el && /^\d\d:\d\d$/.test(el.value)) return el.value;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k.indexOf('aiio-path') !== 0) continue;
      try { const o = JSON.parse(localStorage.getItem(k)); if (o && /^\d\d:\d\d$/.test(o.remindAt)) return o.remindAt; } catch (e) {}
    }
    return '20:00';
  }

  let lastPlanned = '';
  // The app's own toast (app.js); the button is labelled "Add to calendar", so say what happened instead.
  // app.js keeps toast and state inside its closure; window.APP is the bridge it exposes.
  const say = (msg) => { const A = window.APP; if (A && typeof A.toast === 'function') A.toast(msg); };
  // The web app saves the reminder time only in its .ics handler, which the app replaces below, so save it here:
  // in the current course state and in every other course's saved state (remindAt() reads any of them).
  function keepTime() {
    const el = document.getElementById('remind');
    const v = el && el.value;
    if (!v || !/^\d\d:\d\d$/.test(v)) return;
    const A = window.APP;
    if (A && A.S) { A.S.remindAt = v; if (typeof A.save === 'function') A.save(); }
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || k.indexOf('aiio-path') !== 0) continue;
      try { const o = JSON.parse(localStorage.getItem(k)); if (o && typeof o === 'object' && 'remindAt' in o && o.remindAt !== v) { o.remindAt = v; localStorage.setItem(k, JSON.stringify(o)); } } catch (e) {}
    }
  }
  async function plan(ask, confirm) {
    if (!LN) return;
    try {
      let perm = await LN.checkPermissions();
      if (perm.display === 'prompt' && ask) perm = await LN.requestPermissions();
      const words = TEXT[lang()] || TEXT.en;
      if (perm.display !== 'granted') { if (confirm) say(words[3]); return; }
      const t = remindAt(), l = lang(), key = t + l;
      if (key === lastPlanned) { if (confirm) say(words[2] + ' ' + t); return; }
      const [h, m] = t.split(':').map(Number);
      const [title, body] = TEXT[l] || TEXT.en;
      await LN.cancel({ notifications: [{ id: REMINDER_ID }] }).catch(() => {});
      await LN.schedule({ notifications: [{ id: REMINDER_ID, title, body, schedule: { on: { hour: h, minute: m }, allowWhileIdle: true } }] });
      lastPlanned = key;
      if (confirm) say(words[2] + ' ' + t);
    } catch (e) { console.warn('reminder', e); }
  }

  // Ask for permission only after the person has used the app (after onboarding), never on the first screen.
  let asked = false;
  function maybeAsk() {
    if (asked) return;
    // Wait until a first lesson is finished and the person is back on a main tab, so the iOS dialog never interrupts a lesson.
    if (!document.querySelector('.tab') || document.querySelector('.lesson-top, .lesson-body')) return;
    const done = Object.keys(localStorage).some(k => { try { const o = JSON.parse(localStorage.getItem(k)); return k.indexOf('aiio-path') === 0 && o.onboarded && o.stats && o.stats.lessons >= 1; } catch (e) { return false; } });
    if (done) { asked = true; plan(true); }
  }
  document.addEventListener('change', e => { if (e.target && e.target.id === 'remind') { keepTime(); lastPlanned = ''; asked = true; plan(true); } });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') plan(false); });
  setTimeout(() => plan(false), 1500);
  setInterval(maybeAsk, 5000);

  // "Add to calendar" downloads an .ics file in the browser; in the app a real notification replaces it.
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-ics]');
    if (b) { e.preventDefault(); e.stopImmediatePropagation(); keepTime(); lastPlanned = ''; asked = true; plan(true, true); }
    if (HP && e.target.closest && e.target.closest('.opt, .choice, .answer, button.btn')) HP.impact({ style: 'LIGHT' }).catch(() => {});
  }, true);
})();
