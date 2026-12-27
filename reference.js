(() => {
  'use strict';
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
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  const iosModal = document.querySelector('[data-ios-modal]');
  function setIosModal(open) {
    if (!iosModal) return;
    iosModal.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  }
  document.querySelectorAll('[data-ios-open]').forEach((btn) => {
    btn.addEventListener('click', () => setIosModal(true));
  });
  if (iosModal) {
    iosModal.addEventListener('click', (e) => {
      if (e.target === iosModal || e.target.closest('[data-ios-close]')) setIosModal(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !iosModal.hidden) setIosModal(false);
    });
  }
})();
