(function () {
  'use strict';
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  function hasAnchor() {
    var hash = location.hash || '';
    return hash.length > 1;
  }
  function toTop() {
    if (hasAnchor()) return;
    window.scrollTo(0, 0);
  }
  toTop();
  window.addEventListener('load', toTop);
  window.addEventListener('pageshow', toTop);
})();
