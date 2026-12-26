// notify.js: daily study reminders. No server and no account: this device shows them.
//  - Web, app open or in a background tab: a timer fires at the chosen time.
//  - Web, installed in Chrome (Android, desktop): Periodic Background Sync wakes sw.js about twice a day; sw.js
//    reads today's entry from the plan saved here in the Cache API.
//  - iOS Safari can't show reminders from a closed site: the app offers a calendar event (.ics) there.
//  - iOS app (Capacitor): native.js can schedule NOTIFY.plan() as local notifications (one per day, up to 32 days ahead)
//    by setting window.NOTIFY_NATIVE = entries => { ... }; it is called after every save.
//
// Rules (how good study apps do it, and what makes people turn reminders off):
//  - At most one reminder a day, at the person's time, never between 21:30 and 8:00.
//  - None on a day the lesson is already done.
//  - Missed days slow it down instead of nagging: daily for the first 3 days, then after 5, 8, 15 and 31 days, then silence.
//  - The text says what is waiting and how long it takes. No emoji, no guilt.
//    Tone follows Tensor: friendly and encouraging by default, firmer only after missed days.
//  - Short: title up to ~40 characters, body up to ~90, so nothing is cut on a lock screen.
//  - A tap opens the right place: reviews open a review session, everything else opens the path at the next lesson.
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

  const DAY = 864e5, SEND_ON_MISSED = [0, 1, 2, 4, 7, 14, 30];
  const pad = n => String(n).padStart(2, '0');
  const dayKey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parse = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const between = (a, b) => Math.round((parse(b) - parse(a)) / DAY);
  // Quiet hours: the person's time, kept between 8:00 and 21:30.
  function timeOf(at) {
    let [h, m] = String(at || '20:00').split(':').map(Number);
    if (!(h >= 0 && h < 24)) { h = 20; m = 0; }
    m = m || 0;
    if (h < 8) { h = 8; m = 0; }
    if (h > 21 || (h === 21 && m > 30)) { h = 21; m = 30; }
    return [h, m];
  }
  const qn = n => n + ' ' + plural(n, tr('вопрос'), tr('вопроса'), tr('вопросов'));

  // One reminder for one day. c: { missed, streak, due, examDays, topic, code, alt }
  function textFor(c) {
    if (c.missed >= 3) {
      if (c.missed >= 14) return [tr('Курс {0} ждёт тебя', c.code), tr('Начни с короткого повторения: 5 минут, и прежние темы вернутся.'), 'review'];
      return [tr('{0} без занятий', days(c.missed)), c.due ? tr('{0} уже на грани забывания. Одно повторение вернёт их.', qn(c.due)) : tr('Знания уходят быстрее всего в первые дни. Один урок вернёт ритм.'), c.due ? 'review' : 'lesson'];
    }
    if (c.missed === 2) return [tr('Короткий урок на сегодня'), tr('Пара дней перерыва — это нормально. Главное вернуться: 5 минут, и ритм снова твой.'), 'lesson'];
    if (c.missed >= 1) return [tr('Вернёмся к учёбе?'), c.topic ? tr('Следующая тема: «{0}». Займёт 5 минут.', c.topic) : tr('Тензор приготовил короткий урок на 5 минут.'), 'lesson'];
    if (c.streak >= 2) return [tr('Серия: {0}', days(c.streak)), c.alt ? tr('Один урок сегодня продлит её до {0}.', days(c.streak + 1)) : tr('5 минут сегодня, и серия продолжится.'), 'lesson'];
    if (c.due >= 5) return [tr('Пора повторить: {0}', qn(c.due)), tr('Память ещё держит их. Повтори сейчас, и они закрепятся надолго.'), 'review'];
    if (c.examDays !== null && c.examDays >= 0 && c.examDays <= 45) return c.examDays === 0 ? [tr('Экзамен сегодня'), tr('Пройди короткое повторение перед экзаменом. Удачи!'), 'review'] : [tr('До экзамена {0}', days(c.examDays)), tr('Урок по плану на сегодня займёт 5 минут.'), 'lesson'];
    if (c.topic) return [c.alt ? tr('Твои 5 минут') : tr('Следующий урок готов'), tr('Тема «{0}». Ещё шаг к {1}.', c.topic, c.code), 'lesson'];
    return [tr('Твои 5 минут'), tr('Один короткий урок сегодня, и ты на шаг ближе к {0}.', c.code), 'lesson'];
  }
  // The next n days of reminders: [{ day, at (ms), title, body, go }]. Days without a reminder are left out.
  // i: { at, day, done, lastDay, streak, dues: [due timestamps], examDays, topic, code }
  function plan(i, n = 32) {
    if (!i) return [];
    const [h, m] = timeOf(i.at), now = new Date(), out = [];
    const last = i.done ? i.day : i.lastDay;
    for (let k = 0; k < n; k++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + k, h, m), key = dayKey(d);
      if (d <= now || (k === 0 && i.done)) continue;
      const missed = last ? Math.max(0, between(last, key) - 1) : 0;
      if (last && !SEND_ON_MISSED.includes(missed)) continue;
      const due = (i.dues || []).filter(t => t <= +d).length;
      const ex = typeof i.examDays === 'number' ? i.examDays - k : null;
      const [title, body, go] = textFor({ missed, streak: missed === 0 ? i.streak || 0 : 0, due, examDays: ex, topic: i.topic, code: i.code || '', alt: d.getDate() % 2 });
      out.push({ day: key, at: +d, title, body, go });
    }
    return out;
  }
  const urlFor = go => './?go=' + go;

  async function show(entry) {
    if (!entry || status() !== 'on' || P.shownDay === entry.day) return;
    try {
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification(entry.title, { body: entry.body, icon: 'icons/icon-192.png?v=4', badge: 'icons/icon-192.png?v=4', tag: TAG, renotify: false, data: { url: urlFor(entry.go) } });
      if (entry.day !== 'test') { P.shownDay = entry.day; keep(); store(); }
    } catch (e) {}
  }
  function arm() {
    clearTimeout(timer);
    if (!info || status() !== 'on') return;
    const next = plan(info, 2)[0];
    if (!next) return;
    timer = setTimeout(() => { if (document.visibilityState === 'hidden' || !document.hasFocus()) show(next); arm(); }, Math.min(next.at - Date.now() + 500, 2147483000));
  }
  // What sw.js needs to decide alone: the plan for the next two weeks and the day it last showed one.
  async function store() {
    if (!info || !('caches' in window)) return;
    const meta = { v: 2, on: status() === 'on', plan: plan(info).map(e => ({ day: e.day, at: e.at, title: e.title, body: e.body, url: urlFor(e.go) })), icon: 'icons/icon-192.png?v=4', shownDay: P.shownDay || '' };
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
  function sync(i) {
    info = i; arm(); store();
    if (typeof window.NOTIFY_NATIVE === 'function') { try { window.NOTIFY_NATIVE(plan(i).map(e => Object.assign({ url: urlFor(e.go) }, e))); } catch (e) {} }
  }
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
  // "Check" in Settings: shows the next reminder's text right now.
  function test() {
    if (!info) return;
    const e = plan(Object.assign({}, info, { done: true }), 3)[0];
    if (e) show(Object.assign({}, e, { day: 'test' }));
  }
  window.NOTIFY = { init, status, enable, disable, sync, shouldAsk, later, never, plan, textFor, test, prefs: P };
})();
