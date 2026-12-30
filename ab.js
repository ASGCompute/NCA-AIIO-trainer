// ASG Academy experiments (A/B tests) and anonymous usage counters.
//
// Consent: the counters follow the analytics choice. They stay off until analytics is accepted in the notice
// or on the privacy page; declining there turns them off and clears their queue. A choice made with the switch
// in Settings is kept until the next Accept or Decline.
//
// Privacy by design: nothing that identifies a person or a device leaves the phone. The app only sends
// "+1" counters such as ["onb_goal", "g10", "lesson3"]; every counter is sent at most once per device,
// so the server can count people per variant without ever seeing an id. The variant is drawn at random
// on this device and kept in localStorage. Users can switch it off in Settings; Do Not Track and
// Global Privacy Control switch it off by default.
//
//   AB.v(exp)      -> this device's variant of an experiment ('x' = not in the experiment)
//   AB.enroll()    -> call once for a brand-new learner (onboarding); draws variants for new-user experiments
//   AB.goal(name)  -> record that this device reached a goal (counted once per device and experiment)
//   AB.panel()     -> HTML for Settings; AB.toggle() flips the switch
// QA: ?ab=onb_goal:g10 forces a variant on this device and stops sending from it (?ab=off undoes).
// The report with the statistics is on the server: GET /ab/report (billing/src/ab.mjs).
const AB = (() => {
  const SERVER = typeof PRO !== 'undefined' && PRO.server ? PRO.server : 'https://asg-aiio-billing.fly.dev';
  // Sending starts only when the /ab endpoint is deployed and the privacy policy mentions it.
  const SEND = false;
  // Each experiment: variants (first = control), who enters, and the metric it is judged by.
  // Keep names [a-z0-9_] and at most 24 characters; the server rejects anything else.
  const EXPS = {
    // Does a smaller preselected daily goal keep more beginners coming back? (judged by ret7)
    onb_goal: { v: ['g30', 'g10'], who: 'new', metric: 'ret7' },
    // Pretesting: start the very first topic with questions instead of the theory cards. (judged by lesson3)
    first_step: { v: ['theory', 'quiz'], who: 'new', metric: 'lesson3' },
    // Paywall: preselect the one-off Exam Pass (control) or the monthly plan with its free trial. (judged by pro)
    pw_default: { v: ['pass90', 'trial'], who: 'all', metric: 'pro' },
    // Gentle Pro offers after milestones (5, 15, 30 lessons; a finished mock exam). Off = control. (judged by pro; watch ret7)
    pw_nudge: { v: ['off', 'on'], who: 'all', metric: 'pro' },
  };
  // Goals a device can reach. Retention goals are worked out here from the days the app was opened.
  const GOALS = ['start', 'onb_done', 'lesson1', 'lesson3', 'lesson10', 'exam1', 'exam_pass', 'ret1', 'ret7', 'ret30', 'paywall', 'nudge', 'checkout', 'trial', 'pro'];
  const KEY = 'asg-ab';
  const CONSENT_KEY = 'asg-analytics-consent';
  const DAY = 864e5;
  const L = typeof LANG === 'string' ? LANG : 'en';
  const T = {
    title: { en: 'Help improve the app', pt: "Ajude a melhorar o aplicativo", ar: "ساعد في تحسين التطبيق", id: "Bantu meningkatkan aplikasi", ru: 'Помогать улучшать приложение', es: 'Ayudar a mejorar la app', vi: 'Giúp cải thiện ứng dụng' },
    sub: { en: 'Sends anonymous counters such as “a lesson was finished”. No name, email, device id or answers.', pt: "Envia contadores anônimos como \"uma lição foi concluída\". Sem nome, e-mail, ID do dispositivo ou respostas.", ar: "يرسل عدّادات استخدام مجهولة مثل \"اكتمل درس\". بلا اسم أو بريد إلكتروني أو معرّف جهاز أو إجابات.", id: "Mengirim penghitung anonim seperti \"pelajaran selesai\". Tanpa nama, email, id perangkat, atau jawaban.", ru: 'Отправляет анонимные счётчики вроде «урок пройден». Без имени, почты, номера устройства и ответов.', es: 'Envía contadores anónimos como «lección terminada». Sin nombre, correo, id del dispositivo ni respuestas.', vi: 'Gửi bộ đếm ẩn danh như “đã xong một bài”. Không có tên, email, ID thiết bị hay câu trả lời.' },
    qa: { en: 'Test mode: variants forced on this device, nothing is sent.', pt: "Modo de teste: variantes impostas neste dispositivo, nada é enviado.", ar: "وضع الاختبار: يتم فرض النسخ على هذا الجهاز، ولا يتم إرسال أي شيء.", id: "Mode uji: varian yang dipaksakan pada perangkat ini, tidak ada yang dikirim.", ru: 'Режим проверки: варианты заданы вручную, ничего не отправляется.', es: 'Modo prueba: variantes forzadas, no se envía nada.', vi: 'Chế độ thử: biến thể bị ép trên thiết bị này, không gửi gì.' },
  };
  const t = k => (T[k] && (T[k][L] || T[k].en)) || k;
  const dk = (ms = Date.now()) => { const d = new Date(ms); return d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate(); };
  const dayNo = ms => Math.floor((ms - new Date(ms).getTimezoneOffset() * 6e4) / DAY);
  const ok = s => /^[a-z0-9_]{1,24}$/.test(s);

  let st;
  try { st = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { st = null; }
  const firstRun = !st || typeof st !== 'object';
  if (firstRun) {
    const privacy = navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true;
    // A device that already has progress from before this file existed is an "old" user: never put into new-user tests.
    let old = false; try { old = Object.keys(localStorage).some(k => k.startsWith('aiio-path')); } catch (e) {}
    st = { on: false, who: old ? 'old' : 'new', v: {}, sent: {}, q: [], first: Date.now(), qa: false, privacy };
  }
  st.v = st.v && typeof st.v === 'object' ? st.v : {}; st.sent = st.sent && typeof st.sent === 'object' ? st.sent : {}; st.q = Array.isArray(st.q) ? st.q.slice(-300) : [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const consent = () => { try { const v = localStorage.getItem(CONSENT_KEY); return v === 'granted' || v === 'denied' ? v : null; } catch (e) { return null; } };
  // Bring the counters in line with the analytics choice. Runs at load (also for devices saved by older versions,
  // where the counters were on by default) and whenever Accept or Decline is pressed.
  function followConsent(choice, decided) {
    // A Decline turns the counters off, even if they were switched on in Settings.
    // On a later load the saved Settings choice is kept, also when analytics stays declined.
    if (choice === 'denied' && (decided || !(st.pick === 'on' || st.pick === 'off'))) { st.on = false; st.q = []; delete st.pick; }
    else if (choice === 'granted' && decided) { delete st.pick; st.on = !st.privacy; }
    else if (st.pick === 'on' || st.pick === 'off') st.on = st.pick === 'on' && !st.privacy;
    else st.on = choice === 'granted' && !st.privacy;
    if (!st.on) st.q = [];
  }
  followConsent(consent());
  window.addEventListener('asg-analytics-consent', e => { followConsent(e.detail === 'granted' ? 'granted' : 'denied', true); save(); });
  // Another tab (the privacy page) changed the choice.
  window.addEventListener('storage', e => { if (e.key === CONSENT_KEY && (e.newValue === 'granted' || e.newValue === 'denied')) { followConsent(e.newValue, true); save(); } });

  // QA overrides from the address bar.
  try {
    const q = new URLSearchParams(location.search).get('ab');
    if (q === 'off') { st.qa = false; st.v = {}; }
    else if (q) q.split(',').forEach(p => { const [e, v] = p.split(':'); if (EXPS[e] && EXPS[e].v.includes(v)) { st.v[e] = v; st.qa = true; } });
  } catch (e) {}

  const push = (e, v, g) => {
    const k = e + '.' + v + '.' + g;
    if (st.sent[k]) return;
    st.sent[k] = 1;
    if (st.on && !st.qa) st.q.push([e, v, g]);
  };
  // Every goal also counts in the overall funnel ("_"), split into new and old users.
  function goal(g) {
    if (!GOALS.includes(g)) return;
    push('_', st.who, g);
    Object.keys(st.v).forEach(e => { if (EXPS[e] && st.v[e] !== 'x') push(e, st.v[e], g); });
    save(); later();
  }
  function enroll() {
    if (st.enrolled) return;
    st.enrolled = 1;
    Object.entries(EXPS).forEach(([e, x]) => {
      if (st.v[e]) return;
      st.v[e] = x.who === 'new' && st.who !== 'new' ? 'x' : x.v[Math.floor(Math.random() * x.v.length)];
      if (st.v[e] !== 'x') push(e, st.v[e], 'in');
    });
    goal('start');
  }
  // Experiments for everyone (who: 'all') are drawn the first time the app asks for them.
  function v(e) {
    const x = EXPS[e]; if (!x) return 'x';
    if (!st.v[e]) {
      if (x.who !== 'all') return x.v[0];
      st.v[e] = x.v[Math.floor(Math.random() * x.v.length)]; push(e, st.v[e], 'in'); save(); later();
    }
    return st.v[e] === 'x' ? x.v[0] : st.v[e];
  }

  // Retention: came back on a later day within the first week (ret1), in week 2 (ret7), after a month (ret30).
  (function retention() {
    const d = dayNo(Date.now()) - dayNo(st.first);
    if (d >= 1 && d <= 6) goal('ret1');
    if (d >= 7 && d <= 13) goal('ret7');
    if (d >= 30) goal('ret30');
  })();

  let timer = 0, busy = false;
  function later() { if (!SEND || !st.q.length) return; clearTimeout(timer); timer = setTimeout(flush, 4000); }
  async function flush(beacon) {
    if (!SEND || busy || !st.q.length || !st.on || st.qa) return;
    const batch = st.q.slice(0, 50), body = JSON.stringify({ e: batch, d: dk() });
    if (beacon && navigator.sendBeacon) {
      if (navigator.sendBeacon(SERVER + '/ab', new Blob([body], { type: 'text/plain' }))) { st.q = st.q.slice(batch.length); save(); }
      return;
    }
    busy = true;
    try {
      const r = await fetch(SERVER + '/ab', { method: 'POST', headers: { 'content-type': 'text/plain' }, body, keepalive: true });
      if (r.ok) { st.q = st.q.slice(batch.length); save(); if (st.q.length) later(); }
    } catch (e) {} finally { busy = false; }
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(true); });
  save(); later();

  function toggle() { st.on = !st.on; st.pick = st.on ? 'on' : 'off'; if (!st.on) st.q = []; save(); return st.on; }
  const panel = () => `<div class="card"><button class="set-row" data-ab-toggle role="switch" aria-checked="${st.on}"><span>${t('title')}<small class="muted">${st.qa ? t('qa') : t('sub')}</small></span><i class="sw"></i></button></div>`;

  return { v, enroll, goal, toggle, panel, flush, EXPS, GOALS, get on() { return st.on; }, get state() { return JSON.parse(JSON.stringify(st)); } };
})();
