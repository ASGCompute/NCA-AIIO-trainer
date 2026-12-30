// ASG Academy first-party analytics: UTM capture and funnel events.
//
// GA4 + PostHog: the same public IDs as asgcompute.com (verified in its JS bundle):
//   GA4 G-5HT4D6222P, PostHog phc_bJc9qHjtLfq2Fk8w421fsWPk57ZL7a9AXtfeigYUr4R at https://us.i.posthog.com.
// Like asgcompute.com, they load only after the visitor accepts analytics in the notice.
// Decline sets window['ga-disable-G-5HT4D6222P'] and calls posthog.opt_out_capturing().
// First-party events stay on the device in a small ring buffer (localStorage "asg-an"), and each event is
// also pushed to window.dataLayer and dispatched as a window "asg:analytics" CustomEvent.
// Every call is wrapped in try/catch: analytics must never break the app or offline/PWA mode.
(function () {
  'use strict';
  if (window.ASGAnalytics) return;
  var UTM_KEY = 'asg-utm', EV_KEY = 'asg-an', MAX = 200, early = [];
  var UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

  function lsGet(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function clean(v) { return String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, '').slice(0, 120); }

  // Capture UTMs from the URL on every page; keep the first-touch set, and remember the latest touch separately.
  function capture() {
    var saved = lsGet(UTM_KEY) || {};
    try {
      var q = new URLSearchParams(location.search), found = {}, any = false;
      UTM.forEach(function (k) { var v = q.get(k); if (v) { found[k] = clean(v); any = true; } });
      var ref = '';
      try { if (document.referrer && new URL(document.referrer).origin !== location.origin) ref = clean(document.referrer); } catch (e) {}
      if (any) {
        if (!saved.first) { saved.first = found; saved.first_at = Date.now(); if (ref) saved.referrer = ref; }
        saved.last = found; saved.last_at = Date.now();
      }
      if (!saved.referrer && ref) saved.referrer = ref;
      if (!saved.landing) saved.landing = clean(location.pathname);
      lsSet(UTM_KEY, saved);
    } catch (e) {}
    return saved;
  }
  var attribution = capture();

  function utmProps() {
    var a = attribution || {}, f = a.first || a.last || {}, out = {};
    UTM.forEach(function (k) { if (f[k]) out[k] = f[k]; });
    if (a.referrer) out.referrer = a.referrer;
    return out;
  }

  var queue = lsGet(EV_KEY);
  if (!Array.isArray(queue)) queue = [];

  function track(name, props) {
    try {
      var ev = { event: String(name), ts: Date.now(), path: location.pathname };
      var u = utmProps(); for (var k in u) ev[k] = u[k];
      if (props && typeof props === 'object') for (var p in props) if (props[p] !== undefined && props[p] !== null) ev[p] = typeof props[p] === 'string' ? clean(props[p]) : props[p];
      queue.push(ev); if (queue.length > MAX) queue = queue.slice(-MAX); lsSet(EV_KEY, queue);
      try { (window.dataLayer = window.dataLayer || []).push(ev); } catch (e) {}
      try { window.dispatchEvent(new CustomEvent('asg:analytics', { detail: ev })); } catch (e) {}
      try { forward(ev); } catch (e) {}
      return ev;
    } catch (e) { return null; }
  }

  window.ASGAnalytics = {
    track: track,
    utm: function () { return utmProps(); },
    events: function () { return queue.slice(); },
    consent: function () { return consent(); },
    setConsent: setConsent,
    mainSite: { ga4: GA4, posthog: PH_KEY, posthogHost: PH_HOST }
  };

  var isApp = /^\/app(\/|$)/.test(location.pathname) || /\/app\/index\.html$/.test(location.pathname);
  track('page_view', { page: isApp ? 'app' : 'landing' });
  if (isApp) {
    // Arriving in the app from the landing page (or a direct link) counts as opening the app.
    var course = '';
    try { course = new URLSearchParams(location.search).get('course') || ''; } catch (e) {}
    track('open_app', course ? { course: course, via: 'link' } : { via: 'link' });
  }

  // Clicks: landing CTAs into the app, role selection, checkout button.
  document.addEventListener('click', function (e) {
    try {
      var t = e.target; if (!t || !t.closest) return;
      var a = t.closest('a[href]');
      if (a && !isApp) {
        var href = a.getAttribute('href') || '';
        if (/(^|\/)app\/?(\?|#|$)/.test(href) || /^\/app\//.test(href)) {
          var c = ''; try { c = new URL(a.href, location.href).searchParams.get('course') || ''; } catch (x) {}
          track('start_learning', c ? { course: c, cta: clean(a.textContent).trim().slice(0, 60) } : { cta: clean(a.textContent).trim().slice(0, 60) });
        }
      }
      var role = t.closest('[data-role]');
      if (role) track('start_learning', { role: role.getAttribute('data-role'), via: 'role' });
      var buy = t.closest('[data-pro-buy]');
      if (buy && !buy.disabled) {
        var sel = document.querySelector('#pro-sheet [data-plan][aria-checked="true"]');
        track('checkout_click', { plan: sel ? sel.getAttribute('data-plan') : '' });
      }
    } catch (x) {}
  }, true);

  // app.js and account.js are wrapped in IIFEs, so they call window.ASGAnalytics.track(...) directly
  // at the funnel points (quiz check, mock exam start/finish, sign-in). PRO is a global, so the
  // paywall (upgrade_click) is hooked here.
  function install() {
    try {
      if (typeof PRO !== 'undefined' && PRO && typeof PRO.open === 'function' && !PRO.open.__asgAn) {
        var po = PRO.open;
        var pw = function (feature) { try { track('upgrade_click', { feature: feature ? String(feature) : '', course: typeof COURSE === 'string' ? COURSE : '' }); } catch (e) {} return po.apply(this, arguments); };
        pw.__asgAn = true; PRO.open = pw;
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install); else install();

  // ── GA4 + PostHog (consent-gated) ──
  var GA4 = 'G-5HT4D6222P';
  var PH_KEY = 'phc_bJc9qHjtLfq2Fk8w421fsWPk57ZL7a9AXtfeigYUr4R';
  var PH_HOST = 'https://us.i.posthog.com';
  var CONSENT_KEY = 'asg-analytics-consent';
  var pending = [], loaded = false;

  function consent() { try { var v = localStorage.getItem(CONSENT_KEY); return v === 'granted' || v === 'denied' ? v : null; } catch (e) { return null; } }
  function gpc() { try { return navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1'; } catch (e) { return false; } }

  function loadScript(src) {
    try {
      var t = document.createElement('script'); t.async = true; t.src = src;
      t.onerror = function () {};
      (document.head || document.documentElement).appendChild(t);
    } catch (e) {}
  }

  function loadVendors() {
    if (loaded) return; loaded = true;
    try {
      window['ga-disable-' + GA4] = false;
      if (!window.gtag) {
        loadScript('https://www.googletagmanager.com/gtag/js?id=' + GA4);
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag('js', new Date());
        // page_view is sent by our own track('page_view'), so it carries the UTM parameters and is counted once.
        window.gtag('config', GA4, { send_page_view: false });
      }
    } catch (e) {}
    try {
      if (!window.posthog || !window.posthog.__loaded) {
        // Official PostHog snippet (stub queue), same configuration as asgcompute.com.
        (function (t, e) {
          var o, n, p, r;
          if (e.__SV) return;
          window.posthog = e; e._i = [];
          e.init = function (i, s, a) {
            function g(t, e) {
              var o = e.split('.');
              if (o.length === 2) { t = t[o[0]]; e = o[1]; }
              t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); };
            }
            p = t.createElement('script'); p.type = 'text/javascript'; p.async = true; p.onerror = function () {};
            p.src = s.api_host.replace(/\/$/, '') + '/static/array.js';
            r = t.getElementsByTagName('script')[0]; r.parentNode.insertBefore(p, r);
            var u = e;
            if (a !== undefined) u = e[a] = []; else a = 'posthog';
            u.people = u.people || [];
            u.toString = function (t) { var e = 'posthog'; if (a !== 'posthog') e += '.' + a; if (!t) e += ' (stub)'; return e; };
            u.people.toString = function () { return u.toString(1) + '.people (stub)'; };
            o = 'init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug getPageViewId'.split(' ');
            for (n = 0; n < o.length; n++) g(u, o[n]);
            e._i.push([i, s, a]);
          };
          e.__SV = 1;
        })(document, window.posthog || []);
        window.posthog.init(PH_KEY, { api_host: PH_HOST, person_profiles: 'identified_only', capture_pageview: false });
      }
      try { if (window.posthog.opt_in_capturing) window.posthog.opt_in_capturing({ captureEventName: false }); } catch (e) {}
    } catch (e) {}
    var q = pending; pending = [];
    q.forEach(function (ev) { send(ev); });
  }

  function send(ev) {
    var props = {}, k;
    for (k in ev) if (k !== 'event' && k !== 'ts') props[k] = ev[k];
    try { if (typeof window.gtag === 'function' && !window['ga-disable-' + GA4]) window.gtag('event', ev.event, props); } catch (e) {}
    try { if (window.posthog && typeof window.posthog.capture === 'function') window.posthog.capture(ev.event === 'page_view' ? '$pageview' : ev.event, props); } catch (e) {}
  }

  function forward(ev) {
    var c = consent();
    if (c === null) { early.push(ev); if (early.length > 50) early.shift(); return; }
    if (c !== 'granted') return;
    if (!loaded) { pending.push(ev); if (pending.length > 50) pending.shift(); return; }
    send(ev);
  }

  function disableVendors() {
    try { window['ga-disable-' + GA4] = true; } catch (e) {}
    try { if (window.posthog && typeof window.posthog.opt_out_capturing === 'function') window.posthog.opt_out_capturing(); } catch (e) {}
    pending = [];
  }

  function setConsent(v) {
    try { localStorage.setItem(CONSENT_KEY, v === 'granted' ? 'granted' : 'denied'); } catch (e) {}
    if (v === 'granted') { pending = early.concat(pending); early = []; loadVendors(); } else { early = []; disableVendors(); }
    hideNotice();
    // The app's anonymous counters (ab.js) follow this choice.
    try { window.dispatchEvent(new CustomEvent('asg-analytics-consent', { detail: v === 'granted' ? 'granted' : 'denied' })); } catch (e) {}
  }

  // ── notice ──
  var notice = null;
  var LANG2 = ((document.documentElement && document.documentElement.getAttribute('lang')) || 'en').slice(0, 2).toLowerCase();
  var TXT = {
    en: { t: 'We use analytics (Google Analytics and PostHog) to see how people learn and improve ASG Academy. You can decline.', a: 'Accept', d: 'Decline', p: 'Privacy' },
    ru: { t: 'Мы используем аналитику (Google Analytics и PostHog), чтобы понимать, как учатся люди, и улучшать ASG Academy. Можно отказаться.', a: 'Принять', d: 'Отказаться', p: 'Конфиденциальность' },
    es: { t: 'Usamos analítica (Google Analytics y PostHog) para ver cómo aprende la gente y mejorar ASG Academy. Puedes rechazarla.', a: 'Aceptar', d: 'Rechazar', p: 'Privacidad' },
    vi: { t: 'Chúng tôi dùng phân tích (Google Analytics và PostHog) để hiểu cách mọi người học và cải thiện ASG Academy. Bạn có thể từ chối.', a: 'Chấp nhận', d: 'Từ chối', p: 'Quyền riêng tư' },
    pt: { t: 'Usamos análises (Google Analytics e PostHog) para ver como as pessoas aprendem e melhorar a ASG Academy. Você pode recusar.', a: 'Aceitar', d: 'Recusar', p: 'Privacidade' },
    ar: { t: 'نستخدم التحليلات (Google Analytics وPostHog) لفهم طريقة التعلم وتحسين ASG Academy. يمكنك الرفض.', a: 'قبول', d: 'رفض', p: 'الخصوصية' },
    id: { t: 'Kami memakai analitik (Google Analytics dan PostHog) untuk memahami cara orang belajar dan meningkatkan ASG Academy. Anda dapat menolak.', a: 'Terima', d: 'Tolak', p: 'Privasi' }
  };
  function hideNotice() { try { if (notice && notice.parentNode) notice.parentNode.removeChild(notice); } catch (e) {} notice = null; }
  function showNotice() {
    try {
      if (notice || !document.body) return;
      var x = TXT[LANG2] || TXT.en;
      if (!document.getElementById('asg-an-css')) {
        var st = document.createElement('style'); st.id = 'asg-an-css';
        st.textContent = '#asg-an-note{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2147483000;max-width:560px;margin:0 auto;display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:12px 14px;border-radius:14px;background:#141414;color:#e8e8e8;border:1px solid #2a2a2a;box-shadow:0 8px 30px #000a;font:14px/1.4 Inter,system-ui,sans-serif}#asg-an-note p{margin:0;flex:1 1 260px;color:#bdbdbd}#asg-an-note a{color:#9be12a}#asg-an-note div{display:flex;gap:8px;margin-inline-start:auto}#asg-an-note button{border-radius:10px;padding:8px 14px;font:inherit;font-weight:700;cursor:pointer;border:1px solid #333}#asg-an-note .ok{background:#76b900;color:#050505;border-color:#76b900}#asg-an-note .no{background:transparent;color:#e8e8e8}';
        document.head.appendChild(st);
      }
      notice = document.createElement('div');
      notice.id = 'asg-an-note'; notice.setAttribute('role', 'dialog'); notice.setAttribute('aria-live', 'polite');
      var p = document.createElement('p'); p.textContent = x.t + ' ';
      var a = document.createElement('a'); a.href = '/legal/privacy.html'; a.textContent = x.p; p.appendChild(a);
      var box = document.createElement('div');
      var no = document.createElement('button'); no.type = 'button'; no.className = 'no'; no.textContent = x.d; no.onclick = function () { setConsent('denied'); };
      var ok = document.createElement('button'); ok.type = 'button'; ok.className = 'ok'; ok.textContent = x.a; ok.onclick = function () { setConsent('granted'); };
      box.appendChild(no); box.appendChild(ok);
      notice.appendChild(p); notice.appendChild(box);
      document.body.appendChild(notice);
    } catch (e) {}
  }

  function boot() {
    var c = consent();
    if (c === 'granted') loadVendors();
    else if (c === 'denied') disableVendors();
    else if (gpc()) { try { localStorage.setItem(CONSENT_KEY, 'denied'); } catch (e) {} disableVendors(); }
    else showNotice();
    privacyControl();
  }

  // On the privacy page, show the current choice and let the visitor change it.
  function privacyControl() {
    try {
      if (!/\/legal\/privacy\.html$/.test(location.pathname) || !document.body) return;
      var host = document.querySelector('main > section[id]:not([hidden])') || document.querySelector('section[id]:target') || document.querySelector('section#en');
      if (!host || document.getElementById('asg-an-choice')) return;
      var x = TXT[(host.getAttribute('lang') || LANG2).slice(0, 2)] || TXT.en;
      var c = consent();
      var d = document.createElement('div'); d.id = 'asg-an-choice';
      d.style.cssText = 'margin:16px 0;padding:12px 14px;border:1px solid #2a2a2a;border-radius:14px;background:#141414;display:flex;flex-wrap:wrap;gap:8px;align-items:center';
      var lab = document.createElement('span'); lab.style.flex = '1 1 220px';
      var state = { en: ['Analytics: accepted', 'Analytics: declined', 'Analytics: no choice yet'], ru: ['Аналитика: принята', 'Аналитика: отклонена', 'Аналитика: выбор не сделан'], es: ['Analítica: aceptada', 'Analítica: rechazada', 'Analítica: sin elección todavía'], vi: ['Phân tích: đã chấp nhận', 'Phân tích: đã từ chối', 'Phân tích: chưa chọn'], pt: ['Análises: aceitas', 'Análises: recusadas', 'Análises: ainda sem escolha'], ar: ['التحليلات: مقبولة', 'التحليلات: مرفوضة', 'التحليلات: لم يتم الاختيار بعد'], id: ['Analitik: diterima', 'Analitik: ditolak', 'Analitik: belum memilih'] };
      var st = state[host.getAttribute('lang')] || state.en;
      lab.textContent = c === 'granted' ? st[0] : c === 'denied' ? st[1] : st[2];
      var ok = document.createElement('button'); ok.type = 'button'; ok.textContent = x.a; ok.onclick = function () { setConsent('granted'); lab.textContent = st[0]; };
      var no = document.createElement('button'); no.type = 'button'; no.textContent = x.d; no.onclick = function () { setConsent('denied'); lab.textContent = st[1]; };
      d.appendChild(lab); d.appendChild(no); d.appendChild(ok);
      host.insertBefore(d, host.firstChild);
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
