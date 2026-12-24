// notify.js: daily study reminders in the web app (the iOS app uses native local notifications in native.js).
// No server and no account: the reminder is shown by this device.
//  - While the app is open or in a background tab, a timer fires at the chosen time.
//  - Installed on Android/desktop Chrome, Periodic Background Sync wakes sw.js about twice a day, and it shows the
//    reminder if today's lesson is still not done (sw.js reads the text saved here in the Cache API).
//  - Where neither works (iOS Safari outside the App Store app), the app offers a calendar reminder (.ics) instead.
// The message is chosen for the person's situation: streak at risk, reviews due, exam close, or a plain nudge.
(function () {
  const LSK = 'aiio-notify', META = 'aiio-meta', KEY = './__remind.json', TAG = 'aiio-remind';
  const P = { on: false, asked: '', laterAt: 0 };
  try { Object.assign(P, JSON.parse(localStorage.getItem(LSK) || '{}')); } catch (e) {}
  const keep = () => { try { localStorage.setItem(LSK, JSON.stringify(P)); } catch (e) {} };
  const native = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const can = () => 'Notification' in window && 'serviceWorker' in navigator && window.isSecureContext;
  function status() {
    if (native()) return 'native';
    if (!can()) return 'unsupported';
    return Notification.permission === 'granted' ? (P.on ? 'on' : 'off') : Notification.permission; // default | denied
  }
  let info = null, timer = null;
  // app.js keeps its helpers in its own scope and hands over the two that the texts need.
  let days = n => n + ' d', plural = (n, a, b, c) => (n === 1 ? a : c);
  const init = f => { days = f.days || days; plural = f.plural || plural; };

  // The text depends on where the person stands today; it rotates daily so it never becomes wallpaper.
  function message(i) {
    const d = new Date().getDate();
    if (i.streak > 0) return [tr('Серия {0} под угрозой', days(i.streak)), d % 2 ? tr('Один короткий урок до полуночи сохранит огонь.') : tr('5 минут сегодня, и серия продолжится завтра.')];
    if (i.due > 0) return [tr('Пора повторить'), tr('{0} на грани забывания. Повтори сейчас, и они закрепятся надолго.', i.due + ' ' + plural(i.due, tr('вопрос'), tr('вопроса'), tr('вопросов')))];
    if (i.examDays !== null && i.examDays >= 0 && i.examDays <= 60) return [tr('До экзамена {0}', days(i.examDays)), tr('План на сегодня ждёт: один урок держит тебя в графике.')];
    return [d % 2 ? tr('Твои 5 минут') : tr('Продолжим?'), d % 2 ? tr('Один короткий урок сегодня, и ты на шаг ближе к сертификату.') : tr('Тензор приготовил новый урок. Займёт 5 минут.')];
  }
  const nextAt = at => { const [h, m] = at.split(':').map(Number), t = new Date(); t.setHours(h, m, 0, 0); if (t <= new Date()) t.setDate(t.getDate() + 1); return t; };
  async function show() {
    if (!info || info.done || status() !== 'on' || P.shownDay === info.day) return;
    const [title, body] = message(info);
    try {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification(title, { body, icon: 'icons/icon-192.png?v=3', badge: 'icons/icon-192.png?v=3', tag: TAG, renotify: false, data: { url: location.href.split('#')[0] } });
      P.shownDay = info.day; keep();
    } catch (e) {}
  }
  function arm() {
    clearTimeout(timer);
    if (!info || status() !== 'on') return;
    const ms = nextAt(info.at) - Date.now();
    timer = setTimeout(() => { if (document.visibilityState === 'hidden' || !document.hasFocus()) show(); arm(); }, Math.min(ms, 2147483000));
  }
  // What sw.js needs to decide alone: the time, the day the lesson was last done, and today's text.
  async function store() {
    if (!info || !('caches' in window)) return;
    const [title, body] = message(info);
    const meta = { on: status() === 'on', at: info.at, doneDay: info.done ? info.day : info.lastDay || '', title, body, icon: 'icons/icon-192.png?v=3', shownDay: P.shownDay || '' };
    try { const c = await caches.open(META); await c.put(KEY, new Response(JSON.stringify(meta), { headers: { 'content-type': 'application/json' } })); } catch (e) {}
  }
  async function periodic(on) {
    try {
      const reg = await navigator.serviceWorker.ready;
      if (!reg.periodicSync) return;
      if (on) {
        const st = await navigator.permissions.query({ name: 'periodic-background-sync' });
        if (st.state === 'granted') await reg.periodicSync.register(TAG, { minInterval: 12 * 3600e3 });
      } else await reg.periodicSync.unregister(TAG);
    } catch (e) {}
  }
  // Called by app.js after every save and when the app goes to the background.
  function sync(i) { info = i; arm(); store(); }
  async function enable() {
    if (!can()) return status();
    let p = Notification.permission;
    if (p === 'default') { try { p = await Notification.requestPermission(); } catch (e) { p = 'denied'; } }
    P.asked = 'yes'; P.on = p === 'granted'; keep();
    if (P.on) { periodic(true); arm(); store(); }
    return status();
  }
  function disable() { P.on = false; keep(); clearTimeout(timer); periodic(false); store(); }
  // The in-app ask comes before the browser's own dialog, and only once the person has finished a lesson.
  function shouldAsk(lessons) {
    if (native() || P.asked === 'yes' || P.asked === 'no' || lessons < 1) return false;
    const st = status(); if (st === 'denied' || st === 'on') return false;
    return P.asked !== 'later' || lessons >= P.laterAt + 3;
  }
  function later(lessons) { P.asked = 'later'; P.laterAt = lessons; keep(); }
  function never() { P.asked = 'no'; keep(); }
  function test() { if (!info) return; const keepDone = info.done; info.done = false; show().finally(() => { info.done = keepDone; }); }
  window.NOTIFY = { init, status, enable, disable, sync, shouldAsk, later, never, message, test, prefs: P };
})();
