// Telegram Mini App shell for ASG Academy. Loaded after telegram-web-app.js.
// Outside Telegram this file does nothing: no class, no listeners, no chrome changes.
(() => {
'use strict';

const ROOT_VIEWS = ['learn', 'map', 'practice', 'exam', 'profile'];
const APP_BG = '#080808';

function webApp() {
  return window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
}

// telegram-web-app.js also loads in a normal browser, where platform is "unknown" and initData is empty.
function insideTelegram(tg) {
  if (!tg) return false;
  if (typeof tg.initData === 'string' && tg.initData.length > 0) return true;
  return !!(tg.platform && tg.platform !== 'unknown');
}

function appBackground() {
  try {
    const raw = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    if (/^#[0-9a-fA-F]{6}$/.test(raw)) return raw;
  } catch (e) {}
  return APP_BG;
}

function applyChrome(tg) {
  const color = appBackground();
  try { if (typeof tg.setHeaderColor === 'function') tg.setHeaderColor(color); } catch (e) {}
  try { if (typeof tg.setBackgroundColor === 'function') tg.setBackgroundColor(color); } catch (e) {}
}

function overlayOpen() {
  if (window.FIGV && FIGV.isOpen && FIGV.isOpen()) return true;
  if (window.FIG3D && FIG3D.isOpen && FIG3D.isOpen()) return true;
  if (window.NVL3D && NVL3D.isOpen && NVL3D.isOpen()) return true;
  return !!document.querySelector('.shr, .figv, .streakpop, .backdrop, [data-fclose], [data-spclose], [data-ennote], [role="dialog"]');
}

function currentView() {
  return window.APP && window.APP.view ? window.APP.view : '';
}

function needsBack() {
  if (overlayOpen()) return true;
  const view = currentView();
  if (!view) return false;
  if (view === 'onb') {
    return !!document.querySelector('[data-onbback]');
  }
  return ROOT_VIEWS.indexOf(view) === -1;
}

function clickFirst(sel) {
  const el = document.querySelector(sel);
  if (!el) return false;
  el.click();
  return true;
}

function goBack() {
  if (window.FIGV && FIGV.isOpen && FIGV.isOpen() && typeof FIGV.close === 'function') { FIGV.close(); return; }
  if (window.FIG3D && FIG3D.isOpen && FIG3D.isOpen() && typeof FIG3D.close === 'function') { FIG3D.close(); return; }
  if (window.NVL3D && NVL3D.isOpen && NVL3D.isOpen() && typeof NVL3D.close === 'function') { NVL3D.close(); return; }
  if (clickFirst('.shr .shr-x')) return;
  if (clickFirst('[data-spclose]')) return;
  if (clickFirst('[data-ennote]')) return;
  if (clickFirst('[data-fclose]')) return;
  if (clickFirst('#app [data-quit], #app [data-back], #app [data-home], #app [data-onbback], #app [data-after], #app [data-stagedone]')) return;
  if (window.APP && typeof window.APP.home === 'function') window.APP.home();
}

function syncBackButton(tg) {
  try {
    if (!tg.BackButton) return;
    if (needsBack()) tg.BackButton.show();
    else tg.BackButton.hide();
  } catch (e) {}
}

function isHttpUrl(url) {
  return /^https?:\/\//i.test(url);
}

function sameOrigin(url) {
  try { return new URL(url, location.href).origin === location.origin; } catch (e) { return false; }
}

function telegramLink(url) {
  try {
    const u = new URL(url, location.href);
    return /(^|\.)t\.me$/i.test(u.hostname) || u.protocol === 'tg:';
  } catch (e) { return false; }
}

function openExternal(tg, url) {
  try {
    if (telegramLink(url) && typeof tg.openTelegramLink === 'function') { tg.openTelegramLink(url); return; }
    if (typeof tg.openLink === 'function') { tg.openLink(url); return; }
  } catch (e) {}
  try { window.open(url, '_blank', 'noopener'); } catch (e) {}
}

function bindLinks(tg) {
  document.addEventListener('click', e => {
    const a = e.target && e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || href.indexOf('javascript:') === 0) return;
    let abs;
    try { abs = new URL(a.href, location.href).href; } catch (err) { return; }
    if (!isHttpUrl(abs) && abs.indexOf('tg:') !== 0) return;
    if (sameOrigin(abs)) {
      if (a.target === '_blank') { e.preventDefault(); location.href = abs; }
      return;
    }
    e.preventDefault();
    openExternal(tg, abs);
  }, true);

  const origOpen = window.open;
  window.open = function (url, target, features) {
    if (url && (isHttpUrl(String(url)) || String(url).indexOf('tg:') === 0) && !sameOrigin(String(url))) {
      openExternal(tg, String(url));
      return null;
    }
    return origOpen.apply(this, arguments);
  };
}

function start() {
  const tg = webApp();
  if (!insideTelegram(tg)) return;

  document.documentElement.classList.add('tg-webapp');
  if (document.body) document.body.classList.add('tg-webapp');

  try { tg.ready(); } catch (e) {}
  try { tg.expand(); } catch (e) {}
  try { if (typeof tg.disableVerticalSwipes === 'function') tg.disableVerticalSwipes(); } catch (e) {}
  applyChrome(tg);

  try {
    if (tg.BackButton && typeof tg.BackButton.onClick === 'function') {
      tg.BackButton.onClick(() => { goBack(); syncBackButton(tg); });
    }
  } catch (e) {}

  try { bindLinks(tg); } catch (e) {}

  const refresh = () => { applyChrome(tg); syncBackButton(tg); };
  const watch = () => {
    refresh();
    if (typeof MutationObserver === 'undefined' || !document.body) return;
    const obs = new MutationObserver(() => syncBackButton(tg));
    obs.observe(document.body, { childList: true, subtree: true });
  };

  if (document.body) watch();
  else document.addEventListener('DOMContentLoaded', watch);

  try { tg.onEvent && tg.onEvent('themeChanged', () => applyChrome(tg)); } catch (e) {}
  try { tg.onEvent && tg.onEvent('viewportChanged', () => applyChrome(tg)); } catch (e) {}
  try { tg.onEvent && tg.onEvent('safeAreaChanged', refresh); } catch (e) {}
  try { tg.onEvent && tg.onEvent('contentSafeAreaChanged', refresh); } catch (e) {}

  window.ASG_TG = { inside: true, sync: () => syncBackButton(tg), back: goBack };
}

start();
})();
