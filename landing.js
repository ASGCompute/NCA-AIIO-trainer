(() => {
  'use strict';

  const route = window.ASG_LANDING;
  const root = document.documentElement;

  function enterApp() {
    const href = route.appHref(location);
    location.replace(href);
  }

  function decide() {
    if (route.shouldOpenApp({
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
  if (decide()) return;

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

  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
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
