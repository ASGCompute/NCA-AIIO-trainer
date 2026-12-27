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
  try { bindCloud(tg); } catch (e) {}
}

const TG_API = (() => {
  try { if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && localStorage.getItem('asg-tg-api')) return localStorage.getItem('asg-tg-api'); } catch (e) {}
  return 'https://asg-academy-telegram.fly.dev';
})();
const TG_KEY = 'asg-tg-account';

function savedLang() {
  try { const l = localStorage.getItem('aiio-lang'); return l === 'en' || l === 'ru' || l === 'es' || l === 'vi' || l === 'pt' || l === 'ar' || l === 'id' ? l : ''; } catch (e) { return ''; }
}

function courseEntries() {
  if (typeof COURSES === 'object') return Object.keys(COURSES).map(c => [c, 'aiio-path-v2' + ((COURSES[c] && COURSES[c].ls) || '')]);
  return [['aiio', 'aiio-path-v2']];
}

function readJson(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
}

function bindCloud(tg) {
  if (typeof fetch !== 'function' || !tg.initData) return;
  let acc = readJson(TG_KEY) || {};
  const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { return 'UTC'; } })();
  const api = (path, opts = {}) => fetch(TG_API + path, {
    ...opts,
    headers: { 'Content-Type': 'application/json', ...(acc.token ? { Authorization: 'Bearer ' + acc.token } : {}), ...(opts.headers || {}) },
  }).then(r => r.json().catch(() => ({}))).catch(() => ({ ok: false }));

  const collect = () => {
    const states = {};
    courseEntries().forEach(([c, k]) => { const o = readJson(k); if (o && typeof o === 'object') { o._t = Date.now(); states[c] = o; } });
    return {
      states,
      career: readJson('asg-career-v1'),
      campus: readJson('asg-campus-v1'),
      role: (() => { try { return localStorage.getItem('aiio-role') || ''; } catch (e) { return ''; } })(),
      prefs: {
        lang: typeof LANG === 'string' ? LANG : 'en',
        langManual: !!savedLang(),
        remindAt: (window.APP && APP.S && APP.S.remindAt) || '20:00',
        tz,
      },
    };
  };

  const applyRemote = (r) => {
    if (!r || !r.ok) return false;
    let changed = false;
    courseEntries().forEach(([c, k]) => {
      const s = r.states && r.states[c];
      if (!s) return;
      const now = localStorage.getItem(k);
      const raw = JSON.stringify(s);
      const local = readJson(k);
      if (!local || ((s.xp || 0) > (local.xp || 0)) || (!local.onboarded && s.onboarded)) {
        try { localStorage.setItem(k, raw); changed = true; } catch (e) {}
      } else if (now && raw !== now && (s._t || 0) >= Date.now() - 5000) {
        try { localStorage.setItem(k, raw); changed = changed || raw !== now; } catch (e) {}
      }
    });
    if (r.career && typeof r.career.b === 'number') {
      const local = readJson('asg-career-v1');
      if (!local || (r.career.b || 0) > (local.b || 0)) { try { localStorage.setItem('asg-career-v1', JSON.stringify(r.career)); changed = true; } catch (e) {} }
    }
    if (r.campus && typeof r.campus.b === 'number') {
      const local = readJson('asg-campus-v1');
      if (!local || (r.campus.b || 0) > (local.b || 0)) { try { localStorage.setItem('asg-campus-v1', JSON.stringify(r.campus)); changed = true; } catch (e) {} }
    }
    if (r.role && /^(partner|infra|dev|dc)$/.test(r.role)) {
      try { if (!localStorage.getItem('aiio-role')) { localStorage.setItem('aiio-role', r.role); changed = true; } } catch (e) {}
    }
    return changed;
  };

  let busy = false;
  const syncProgress = async () => {
    if (!acc.token || busy) return;
    busy = true;
    try {
      const r = await api('/api/telegram/sync', { method: 'POST', body: JSON.stringify(collect()) });
      if (applyRemote(r)) {
        try {
          if (!sessionStorage.getItem('asg-tg-reload')) { sessionStorage.setItem('asg-tg-reload', '1'); location.reload(); }
        } catch (e) {}
      }
    } finally { busy = false; }
  };

  const setReminders = async (on, at) => {
    if (!acc.token) return;
    const r = await api('/api/telegram/reminders', { method: 'POST', body: JSON.stringify({ on: !!on, at: at || undefined, tz }) });
    if (r && r.ok && r.reminders) { acc.reminders = r.reminders; try { localStorage.setItem(TG_KEY, JSON.stringify(acc)); } catch (e) {} }
  };

  const wrapNotify = () => {
    const N = window.NOTIFY;
    if (!N || N.__tgWrapped) return;
    N.__tgWrapped = true;
    N.status = () => (acc.reminders && acc.reminders.on ? 'on' : 'off');
    N.enable = async () => { await setReminders(true, window.APP && APP.S && APP.S.remindAt); return 'on'; };
    N.disable = () => { setReminders(false); };
    const sync0 = N.sync.bind(N);
    N.sync = info => {
      sync0(info);
      if (!acc.token || !info) return;
      api('/api/telegram/sync', { method: 'POST', body: JSON.stringify(Object.assign(collect(), { snapshot: { day: info.day, done: info.done, lastDay: info.lastDay, streak: info.streak, due: (info.dues || []).filter(t => t <= Date.now()).length, topic: info.topic, code: info.code } })) });
    };
  };

  if (typeof setLang === 'function') {
    const set0 = setLang;
    setLang = l => {
      try { localStorage.setItem('aiio-lang', l); } catch (e) {}
      if (acc.token) api('/api/telegram/sync', { method: 'POST', body: JSON.stringify({ prefs: { lang: l, langManual: true, tz } }) });
      set0(l);
    };
  }

  const startParam = (() => {
    try {
      const fromTg = tg.initDataUnsafe && tg.initDataUnsafe.start_param;
      if (fromTg) return String(fromTg);
      return new URLSearchParams(location.search).get('tgWebAppStartParam') || '';
    } catch (e) { return ''; }
  })();

  const pendingEvents = [];
  const track = (name, extra) => {
    const payload = Object.assign({ name }, extra || {});
    if (startParam && !payload.source) payload.source = startParam;
    if (!acc.token) { pendingEvents.push(payload); return; }
    try {
      fetch(TG_API + '/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + acc.token },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(() => {});
    } catch (e) {}
  };
  const flushEvents = () => {
    const queued = pendingEvents.splice(0, pendingEvents.length);
    queued.forEach(p => track(p.name, p));
  };

  let snap = null;
  const readSnap = () => {
    const app = window.APP;
    const S = app && app.S;
    if (!S || !S.stats) return null;
    return {
      lessons: S.stats.lessons || 0,
      answered: S.stats.answered || 0,
      exams: (S.exams && S.exams.length) || 0,
    };
  };
  const detectProgress = () => {
    const now = readSnap();
    if (!now) return;
    if (!snap) { snap = now; return; }
    const cap = (from, to, name) => { for (let i = from, n = 0; i < to && n < 80; i++, n++) track(name); };
    cap(snap.lessons, now.lessons, 'lesson_complete');
    cap(snap.answered, now.answered, 'quiz_answer');
    cap(snap.exams, now.exams, 'mock_exam_complete');
    snap = now;
  };
  const watchProgress = () => {
    try { snap = readSnap(); } catch (e) { snap = null; }
    const app = window.APP;
    if (app && typeof app.save === 'function' && !app.__tgTracked) {
      app.__tgTracked = true;
      const save0 = app.save;
      app.save = function () {
        const r = save0.apply(this, arguments);
        try { detectProgress(); } catch (e) {}
        return r;
      };
    }
    const share = window.SHARE;
    if (share && typeof share.open === 'function' && !share.__tgTracked) {
      share.__tgTracked = true;
      const open0 = share.open;
      share.open = function () {
        try { track('share_click'); } catch (e) {}
        return open0.apply(this, arguments);
      };
    }
  };

  document.addEventListener('click', e => {
    if (window.SHARE && window.SHARE.__tgTracked) return;
    const b = e.target && e.target.closest && e.target.closest('[data-share]');
    if (b) track('share_click');
  }, true);

  api('/api/telegram/auth', { method: 'POST', body: JSON.stringify({ initData: tg.initData, tz, startParam }) }).then(r => {
    if (!r || !r.ok || !r.token) return;
    acc = { token: r.token, user: r.user, reminders: r.user && r.user.reminders };
    try { localStorage.setItem(TG_KEY, JSON.stringify(acc)); } catch (e) {}
    wrapNotify();
    watchProgress();
    track('webapp_open');
    flushEvents();
    syncProgress();
  });

  wrapNotify();
  watchProgress();
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') syncProgress(); });
  setInterval(() => { if (document.visibilityState === 'visible') { syncProgress(); detectProgress(); } }, 5 * 60e3);
  setInterval(() => { if (document.visibilityState === 'visible') detectProgress(); }, 4000);
}

start();
})();
