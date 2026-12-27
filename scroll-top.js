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
