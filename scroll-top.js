(function () {
  'use strict';
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  function hashId() {
    var hash = location.hash || '';
    if (hash.length <= 1) return '';
    try { return decodeURIComponent(hash.slice(1)); } catch (e) { return hash.slice(1); }
  }

  function applyScroll() {
    var id = hashId();
    if (id) {
      var el = document.getElementById(id);
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }

  applyScroll();
  document.addEventListener('DOMContentLoaded', applyScroll);
  window.addEventListener('load', applyScroll);
  window.addEventListener('pageshow', applyScroll);
  window.addEventListener('hashchange', applyScroll);
})();

// Cookieless aggregate page views. Works with cached pages; no identifiers are read or stored.
(function () {
  'use strict';
  try {
    if (location.hostname !== 'learn.asgcompute.com') return;
    if (navigator.webdriver) return;
    if (window.top !== window) return;

    function send(page) {
      try {
        fetch('/api/visit', {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify({ page: page }),
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
          cache: 'no-store',
          keepalive: true
        }).catch(function () {});
      } catch (e) {}
    }

    window.ASGCountLesson = function () { send('lessons'); };

    function group(path) {
      if (path === '/' || path === '/index.html') return 'landing';
      if (path === '/app' || path === '/app/' || path === '/app/index.html') return 'app';
      if (path.indexOf('/articles/') === 0) return 'articles';
      if (path.indexOf('/reference/') === 0) return 'reference';
      if (path.indexOf('/guides/') === 0) return 'guides';
      if (/^\/(about|ai|teams|legal|qru)(\/|$)/.test(path)) return 'other';
      return null;
    }

    var sent = false;
    function initial() {
      if (sent) return;
      sent = true;
      try {
        if (document.visibilityState === 'prerender' || document.prerendering) {
          document.addEventListener('visibilitychange', function active() {
            if (document.prerendering) return;
            document.removeEventListener('visibilitychange', active);
            sent = false; initial();
          });
          return;
        }
        var page = group(location.pathname);
        if (!page) return;
        if (page === 'landing' && window.ASG_LANDING && ASG_LANDING.shouldOpenApp({
          pathname: location.pathname, search: location.search, hash: location.hash, window: window
        })) return;
        send(page);
      } catch (e) {}
    }

    function schedule() {
      if (window.Telegram && (location.pathname === '/' || location.pathname === '/index.html')) setTimeout(initial, 1000);
      else initial();
    }
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
  } catch (e) {}
})();
