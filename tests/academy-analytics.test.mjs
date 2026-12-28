// Admin stats endpoint (mcp/stats.mjs) and the analytics module wiring.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { computeAccountStats, keyMatches } from '../mcp/stats.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SERVER = join(ROOT, 'mcp', 'server.mjs');
const DAY = 864e5;

async function start(env = {}, seed = null) {
  const port = 9100 + Math.floor(Math.random() * 300), dir = mkdtempSync(join(tmpdir(), 'stats-'));
  if (seed) writeFileSync(join(dir, 'accounts.json'), JSON.stringify(seed));
  const p = spawn(process.execPath, [SERVER, '--http', '--port', String(port)], { env: { ...process.env, ACCOUNT_DIR: dir, NCA_DEV_CODES: '1', PUBLIC_URL: `http://localhost:${port}`, STATS_ADMIN_KEY: '', ...env }, stdio: ['ignore', 'ignore', 'pipe'] });
  const B = `http://localhost:${port}`;
  for (let i = 0; i < 100; i++) { try { await fetch(B + '/health'); break; } catch (e) { await new Promise(r => setTimeout(r, 100)); } }
  return { B, stop: () => p.kill() };
}

test('computeAccountStats returns aggregate counts only', () => {
  const now = Date.now();
  const users = {
    a: { id: 'a', email: 'a@example.com', created: now - 2 * DAY, seen: now - DAY, via: ['google'], st: { courses: { aiio: { exams: [{ at: 1 }, { at: 2 }] }, dc: { exams: [], app: { exams: [{ at: 3 }] } } } } },
    b: { id: 'b', email: 'b@example.com', created: now - 20 * DAY, via: ['email'], st: { courses: {} } },
    c: { id: 'c', email: 'c@example.com', created: now - 90 * DAY, seen: now - 60 * DAY, via: ['email', 'google'], st: { courses: { aiio: { exams: [] } } } },
  };
  const s = computeAccountStats(users, now);
  assert.equal(s.total_users, 3);
  assert.equal(s.active_7d, 1);
  assert.equal(s.active_30d, 2);
  assert.deepEqual(s.signups_by_via, { google: 2, email: 2 });
  assert.equal(s.courses_started, 3);
  assert.equal(s.users_with_course, 2);
  assert.equal(s.mock_exams_taken, 3);
  assert.equal(s.users_with_mock_exam, 1);
  assert.ok(!JSON.stringify(s).includes('@'), 'no emails');
  assert.ok(keyMatches('abc', 'abc'));
  assert.ok(!keyMatches('abd', 'abc'));
  assert.ok(!keyMatches('', 'abc'));
});

test('GET /admin/stats: 503 unconfigured, 401 wrong key, 200 with key, works on learn host', async () => {
  const off = await start();
  try { assert.equal((await fetch(off.B + '/admin/stats')).status, 503); } finally { off.stop(); }

  const now = Date.now();
  const seed = { v: 1, users: { u1: { id: 'u1', email: 'secret@example.com', created: now, seen: now, via: ['email'], st: { courses: {} } } }, emails: { 'secret@example.com': 'u1' }, clients: {}, tokens: {}, codes: {}, pending: {}, logins: {} };
  const on = await start({ STATS_ADMIN_KEY: 'k-test-123' }, seed);
  try {
    assert.equal((await fetch(on.B + '/admin/stats')).status, 401);
    assert.equal((await fetch(on.B + '/admin/stats?key=wrong')).status, 401);
    assert.equal((await fetch(on.B + '/admin/stats', { headers: { authorization: 'Bearer nope' } })).status, 401);
    const r = await fetch(on.B + '/admin/stats', { headers: { authorization: 'Bearer k-test-123' } });
    assert.equal(r.status, 200);
    const j = await r.json();
    assert.equal(j.total_users, 1);
    assert.equal(j.signups_by_via.email, 1);
    assert.ok(!JSON.stringify(j).includes('secret@example.com'));
    assert.ok(!JSON.stringify(j).includes('u1"'));
    const q = await fetch(on.B + '/admin/stats?key=k-test-123', { headers: { host: 'learn.asgcompute.com' } });
    assert.equal(q.status, 200);
    assert.equal((await q.json()).total_users, 1);
    assert.equal((await fetch(on.B + '/admin/stats', { method: 'POST', headers: { authorization: 'Bearer k-test-123' } })).status, 405);
  } finally { on.stop(); }
});

test('analytics.js is loaded on the landing and the app, and cached by the service worker', () => {
  assert.match(readFileSync(join(ROOT, 'index.html'), 'utf8'), /<script src="analytics\.js"><\/script>/);
  assert.match(readFileSync(join(ROOT, 'app/index.html'), 'utf8'), /<script src="analytics\.js"><\/script>/);
  const sw = readFileSync(join(ROOT, 'sw.js'), 'utf8');
  assert.match(sw, /'\.\/analytics\.js'/);
  assert.ok(Number(sw.match(/aiio-path-v(\d+)/)[1]) >= 140);
  const a = readFileSync(join(ROOT, 'analytics.js'), 'utf8');
  assert.match(a, /G-5HT4D6222P/);
  assert.match(a, /phc_bJc9qHjtLfq2Fk8w421fsWPk57ZL7a9AXtfeigYUr4R/);
  assert.match(a, /https:\/\/us\.i\.posthog\.com/);
  const privacy = readFileSync(join(ROOT, 'legal/privacy.html'), 'utf8');
  assert.doesNotMatch(privacy, /no third-party analytics/);
  assert.match(privacy, /<script src="\.\.\/analytics\.js"><\/script>/);
  assert.equal((privacy.match(/PostHog/g) || []).length >= 14, true);
});

test('analytics.js captures UTMs and records page_view without throwing when storage is blocked', () => {
  const code = readFileSync(join(ROOT, 'analytics.js'), 'utf8');
  const store = {};
  const listeners = {};
  const win = {
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = v; } },
    location: { search: '?utm_source=li&utm_medium=social&utm_campaign=dec', pathname: '/', origin: 'https://learn.asgcompute.com' },
    document: { referrer: 'https://www.linkedin.com/', readyState: 'complete', addEventListener: (n, f) => { listeners[n] = f; } },
    addEventListener: (n, f) => { listeners['w:' + n] = f; },
    dispatchEvent: () => true,
    CustomEvent: class { constructor(n, o) { this.detail = o && o.detail; } },
    URLSearchParams, URL,
  };
  win.window = win;
  vm.createContext(win);
  vm.runInContext(code, win);
  const utm = JSON.parse(store['asg-utm']);
  assert.equal(utm.first.utm_source, 'li');
  assert.equal(utm.first.utm_campaign, 'dec');
  assert.equal(utm.referrer, 'https://www.linkedin.com/');
  const ev = win.ASGAnalytics.events();
  assert.equal(ev[0].event, 'page_view');
  assert.equal(ev[0].utm_source, 'li');
  win.ASGAnalytics.track('quiz_answer', { course: 'aiio', correct: true });
  assert.equal(win.ASGAnalytics.events().at(-1).utm_medium, 'social');

  const blocked = { ...win, localStorage: { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } } };
  blocked.window = blocked;
  vm.createContext(blocked);
  vm.runInContext(code, blocked);
  assert.equal(blocked.ASGAnalytics.events()[0].event, 'page_view');
});

function vmEnv(consentValue, extra = {}) {
  const store = {};
  if (consentValue) store['asg-analytics-consent'] = consentValue;
  const scripts = [];
  const mk = () => ({ setAttribute() {}, appendChild() {}, style: {}, parentNode: null });
  const doc = {
    referrer: '', readyState: 'complete', documentElement: { getAttribute: () => 'en' },
    addEventListener() {}, createElement: mk, getElementById: () => null, querySelector: () => null,
    getElementsByTagName: () => [{ parentNode: { insertBefore: (n) => scripts.push(n.src) } }],
    head: { appendChild: (n) => { if (n.src) scripts.push(n.src); } }, body: { appendChild() {} },
  };
  const win = {
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    location: { search: '?utm_source=li', pathname: '/app/', origin: 'https://learn.asgcompute.com' },
    document: doc, navigator: {}, addEventListener() {}, dispatchEvent: () => true,
    CustomEvent: class { constructor(n, o) { this.detail = o && o.detail; } },
    URLSearchParams, URL, ...extra,
  };
  win.window = win;
  vm.createContext(win);
  vm.runInContext(readFileSync(join(ROOT, 'analytics.js'), 'utf8'), win);
  return { win, store, scripts };
}

test('GA4 and PostHog load only after consent, and Decline disables both', () => {
  const none = vmEnv(null);
  assert.deepEqual(none.scripts, []);
  none.win.ASGAnalytics.setConsent('granted');
  assert.ok(none.scripts.some(s => s.includes('googletagmanager.com/gtag/js?id=G-5HT4D6222P')));
  assert.ok(none.scripts.some(s => s.includes('us.i.posthog.com/static/array.js')));
  const names = none.win.dataLayer.map(a => a && a[1]);
  assert.ok(names.includes('page_view'), 'early page_view replayed to GA4');

  const denied = vmEnv('denied');
  assert.deepEqual(denied.scripts, []);
  assert.equal(denied.win['ga-disable-G-5HT4D6222P'], true);

  const granted = vmEnv('granted');
  granted.win.ASGAnalytics.track('quiz_answer', { correct: true });
  assert.ok(granted.win.dataLayer.some(a => a[0] === 'event' && a[1] === 'quiz_answer'));
  granted.win.ASGAnalytics.setConsent('denied');
  assert.equal(granted.win['ga-disable-G-5HT4D6222P'], true);
  assert.equal(granted.store['asg-analytics-consent'], 'denied');
});
