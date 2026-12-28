// ASG Academy first-party analytics: UTM capture and funnel events.
//
// Privacy: the Academy privacy policy (legal/privacy.html) says "no third-party analytics".
// asgcompute.com loads GA4 G-5HT4D6222P and PostHog (us.i.posthog.com) only after cookie consent.
// This module therefore loads no third-party script and sends nothing to Google or PostHog.
// Events stay on the device in a small ring buffer (localStorage "asg-an"), and each event is
// also pushed to window.dataLayer and dispatched as a window "asg:analytics" CustomEvent, so a
// consented GA4/PostHog bridge can be added later without touching the funnel hooks.
// Every call is wrapped in try/catch: analytics must never break the app or offline/PWA mode.
(function () {
  'use strict';
  if (window.ASGAnalytics) return;
  var UTM_KEY = 'asg-utm', EV_KEY = 'asg-an', MAX = 200;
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
      return ev;
    } catch (e) { return null; }
  }

  window.ASGAnalytics = {
    track: track,
    utm: function () { return utmProps(); },
    events: function () { return queue.slice(); },
    // Public IDs found on asgcompute.com, recorded for reference only; not loaded here (see header).
    mainSite: { ga4: 'G-5HT4D6222P', posthogHost: 'https://us.i.posthog.com' }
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
})();
