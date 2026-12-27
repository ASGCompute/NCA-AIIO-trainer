// Decide whether a visit to the marketing root should open the interactive app.
// Telegram Mini Apps, startapp payloads, installed PWAs, and existing deep links skip the landing page.
(function (root) {
  'use strict';

  var APP_QUERY = ['startapp', 'app', 'go', 'pro_session', 'pro_test', 'tgWebAppStartParam', 'ab'];

  function params(search) {
    try { return new URLSearchParams(search || ''); } catch (e) { return new URLSearchParams(); }
  }

  function hashText(hash) {
    return String(hash || '');
  }

  function telegramPresent(win) {
    try {
      var tg = win && win.Telegram && win.Telegram.WebApp;
      if (!tg) return false;
      if (typeof tg.initData === 'string' && tg.initData.length > 0) return true;
      return !!(tg.platform && tg.platform !== 'unknown');
    } catch (e) { return false; }
  }

  function standalone(win) {
    try {
      if (win && win.navigator && win.navigator.standalone) return true;
      if (win && win.matchMedia && win.matchMedia('(display-mode: standalone)').matches) return true;
    } catch (e) {}
    return false;
  }

  function shouldOpenApp(input) {
    var loc = input || {};
    var search = loc.search || '';
    var hash = hashText(loc.hash);
    var path = String(loc.pathname || '/');
    var q = params(search);
    var win = loc.window;

    if (path === '/app' || path === '/app/' || path.indexOf('/app/') === 0) return true;
    if (q.get('app') === '1') return true;
    for (var i = 0; i < APP_QUERY.length; i++) {
      if (APP_QUERY[i] !== 'app' && q.has(APP_QUERY[i]) && q.get(APP_QUERY[i]) !== '') return true;
    }
    if (hash === '#/app' || hash.indexOf('#/app') === 0) return true;
    if (hash.indexOf('tgWebAppData') !== -1 || hash.indexOf('tgWebAppStartParam') !== -1) return true;
    if (hash === '#pro' || /[#&]acct=/.test(hash)) return true;
    if (telegramPresent(win) || loc.telegramInitData) return true;
    if (standalone(win) || loc.standalone) return true;
    return false;
  }

  function appHref(input) {
    var loc = input || {};
    var search = loc.search || '';
    var hash = hashText(loc.hash);
    if (hash === '#/app') hash = '';
    else if (hash.indexOf('#/app') === 0) hash = '#' + hash.slice(5).replace(/^#/, '');
    if (hash && hash.charAt(0) !== '#') hash = '#' + hash;
    return '/app/' + search + hash;
  }

  var api = { shouldOpenApp: shouldOpenApp, appHref: appHref, telegramPresent: telegramPresent };
  root.ASG_LANDING = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
