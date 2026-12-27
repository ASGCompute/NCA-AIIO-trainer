(() => {
  'use strict';

  const route = window.ASG_LANDING;
  const root = document.documentElement;
  const THEME_KEY = 'asg-academy-theme';

  function currentTheme() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    root.style.colorScheme = next;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'light' ? '#F4F6F8' : '#0A0B0E');
    const toggle = document.querySelector('[data-theme-toggle]');
    if (toggle) {
      toggle.setAttribute('aria-label', next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }

  applyTheme(currentTheme());

  function enterApp() {
    const href = route.appHref(location);
    location.replace(href);
  }

  function decide() {
    if (route && route.shouldOpenApp({
      pathname: location.pathname,
      search: location.search,
      hash: location.hash,
      window: window,
    })) {
      enterApp();
      return true;
    }
    return false;
  }

  // Hide the storefront until routing finishes, so Mini App users never see marketing chrome.
  if (route && decide()) return;

  const tgScript = document.querySelector('script[data-telegram]');
  const reveal = () => {
    if (decide()) return;
    root.classList.remove('asg-boot');
    root.classList.add('asg-ready');
  };
  const maybeTelegram = /tgWebApp/i.test(location.hash) || /Telegram/i.test(navigator.userAgent || '');

  // Regular browsers paint immediately. Only a suspected Mini App waits for telegram-web-app.js.
  if (tgScript) tgScript.addEventListener('load', () => { decide(); }, { once: true });
  if (maybeTelegram && tgScript && !window.Telegram) {
    tgScript.addEventListener('load', reveal, { once: true });
    tgScript.addEventListener('error', reveal, { once: true });
    setTimeout(reveal, 800);
  } else {
    reveal();
  }

  const themeToggle = document.querySelector('[data-theme-toggle]');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      applyTheme(next);
    });
  }

  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');
  function setMenu(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      setMenu(!nav.classList.contains('open'));
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  const tabs = [...document.querySelectorAll('[data-preview-tab]')];
  const panels = [...document.querySelectorAll('[data-preview-panel]')];
  function showPreview(id) {
    tabs.forEach(tab => {
      const on = tab.dataset.previewTab === id;
      tab.classList.toggle('on', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    panels.forEach(panel => {
      const on = panel.dataset.previewPanel === id;
      panel.hidden = !on;
    });
  }
  tabs.forEach(tab => tab.addEventListener('click', () => showPreview(tab.dataset.previewTab)));
})();
