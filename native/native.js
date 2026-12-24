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

  if (SB) { SB.setStyle({ style: 'DARK' }).catch(() => {}); }

  const REMINDER_ID = 4201;
  const lang = () => (document.documentElement.lang || 'en').slice(0, 2);
  const TEXT = {
    en: ['Time for your 5 minutes', 'Keep your streak: one short lesson today.'],
    ru: ['Пора на 5 минут', 'Сохраните серию: один короткий урок сегодня.'],
    es: ['Tus 5 minutos de hoy', 'Mantén tu racha: una lección corta hoy.']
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
  async function plan(ask) {
    if (!LN) return;
    try {
      let perm = await LN.checkPermissions();
      if (perm.display === 'prompt' && ask) perm = await LN.requestPermissions();
      if (perm.display !== 'granted') return;
      const t = remindAt(), l = lang(), key = t + l;
      if (key === lastPlanned) return;
      const [h, m] = t.split(':').map(Number);
      const [title, body] = TEXT[l] || TEXT.en;
      await LN.cancel({ notifications: [{ id: REMINDER_ID }] }).catch(() => {});
      await LN.schedule({ notifications: [{ id: REMINDER_ID, title, body, schedule: { on: { hour: h, minute: m }, allowWhileIdle: true } }] });
      lastPlanned = key;
    } catch (e) { console.warn('reminder', e); }
  }

  // Ask for permission only after the person has used the app (after onboarding), never on the first screen.
  let asked = false;
  function maybeAsk() {
    if (asked) return;
    const onboarded = Object.keys(localStorage).some(k => { try { return k.indexOf('aiio-path') === 0 && JSON.parse(localStorage.getItem(k)).onboarded; } catch (e) { return false; } });
    if (onboarded) { asked = true; plan(true); }
  }
  document.addEventListener('change', e => { if (e.target && e.target.id === 'remind') { lastPlanned = ''; asked = true; plan(true); } });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') plan(false); });
  setTimeout(() => plan(false), 1500);
  setInterval(maybeAsk, 5000);

  // "Add to calendar" downloads an .ics file in the browser; in the app a real notification replaces it.
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-ics]');
    if (b) { e.preventDefault(); e.stopImmediatePropagation(); lastPlanned = ''; asked = true; plan(true); }
    if (HP && e.target.closest && e.target.closest('.opt, .choice, .answer, button.btn')) HP.impact({ style: 'LIGHT' }).catch(() => {});
  }, true);
})();
