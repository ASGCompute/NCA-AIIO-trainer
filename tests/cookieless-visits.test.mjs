import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import http from 'node:http';
import net from 'node:net';
import vm from 'node:vm';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createVisitCounter } from '../mcp/visits.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1';

function freePort() {
  return new Promise(resolve => {
    const s = net.createServer();
    s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); });
  });
}

async function start(dir) {
  const port = await freePort();
  const p = spawn(process.execPath, [join(ROOT, 'mcp/server.mjs'), '--http', '--port', String(port)], {
    env: { ...process.env, ACCOUNT_DIR: dir, NCA_STATE_DIR: dir, PUBLIC_URL: 'http://localhost:' + port, STATS_ADMIN_KEY: 'test-admin' },
    stdio: ['ignore', 'ignore', 'pipe']
  });
  for (let i = 0; i < 100; i++) {
    try { await fetch('http://127.0.0.1:' + port + '/health'); break; }
    catch { await new Promise(r => setTimeout(r, 50)); }
  }
  const request = (path, { method = 'POST', body, ua = UA, origin = 'https://learn.asgcompute.com', auth = false } = {}) =>
    new Promise((resolve, reject) => {
      const headers = { host: 'learn.asgcompute.com', 'user-agent': ua, 'fly-client-ip': '203.0.113.77' };
      if (origin) headers.origin = origin;
      if (auth) headers.authorization = 'Bearer test-admin';
      const data = body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body);
      const req = http.request({ host: '127.0.0.1', port, path, method, headers }, res => {
        let text = '';
        res.on('data', c => text += c);
        res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, text }));
      });
      req.on('error', reject);
      req.end(data);
    });
  const stop = () => new Promise(resolve => {
    if (p.exitCode !== null) return resolve();
    p.once('exit', resolve);
    p.kill('SIGTERM');
  });
  const stats = async () => JSON.parse((await request('/admin/stats', { method: 'GET', auth: true })).text);
  return { request, stop, stats };
}

// Run the shared client script with consent declined and forbid all storage access.
function browser(path, send, overrides = {}) {
  const listeners = {};
  const url = new URL(path, 'https://learn.asgcompute.com');
  const forbidden = () => { throw new Error('storage access'); };
  const win = {
    location: url,
    navigator: { userAgent: UA, webdriver: false },
    history: {},
    scrollTo() {},
    ASG_LANDING: { shouldOpenApp: () => false },
    addEventListener(name, fn) { (listeners[name] ||= []).push(fn); },
    setTimeout,
    fetch(target, options) { return send(target, options); },
    ...overrides
  };
  win.window = win;
  win.top = win;
  Object.defineProperty(win, 'localStorage', { get: forbidden, configurable: true });
  Object.defineProperty(win, 'sessionStorage', { get: forbidden });
  Object.defineProperty(win, 'indexedDB', { get: forbidden });
  win.document = {
    readyState: 'complete',
    visibilityState: 'visible',
    prereendering: false,
    addEventListener() {},
    getElementById() { return null; },
    get cookie() { return forbidden(); },
    set cookie(v) { forbidden(); }
  };
  vm.createContext(win);
  vm.runInContext(readFileSync(join(ROOT, 'scroll-top.js'), 'utf8'), win);
  return win;
}

test('cookieless visits: declined visitors, no cookies or storage, bots excluded, fixed page groups', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'visits-'));
  let s = await start(dir);
  try {
    const responses = [], requests = [], pending = [];
    const send = (target, options) => {
      requests.push({ target, options });
      const p = s.request(target, { body: options.body }).then(r => { responses.push(r); return r; });
      pending.push(p);
      return p;
    };

    const win = browser('/app/?course=aiio&token=private-value#private', send);
    win.ASGCountLesson();
    browser('/', send);
    browser('/articles/en/', send);
    browser('/reference/vera-rubin/', send);
    await Promise.all(pending);

    assert.equal(requests.length, 5);
    for (const { target, options } of requests) {
      assert.equal(target, '/api/visit');
      assert.equal(options.credentials, 'omit');
      assert.equal(options.referrerPolicy, 'no-referrer');
      assert.deepEqual(Object.keys(JSON.parse(options.body)), ['page']);
    }
    for (const r of responses) {
      assert.equal(r.status, 204);
      assert.equal(r.headers['set-cookie'], undefined);
    }
    let j = await s.stats();
    assert.equal(j.cookieless_visits.total_page_views, 5);
    assert.equal(j.cookieless_visits.pages.app, 1);
    assert.equal(j.cookieless_visits.pages.lessons, 1);
    assert.match(j.cookieless_visits.label, /without cookies.*declined/i);
    assert.equal(j.total_users, 0);
    assert.equal((await s.request('/admin/stats', { method: 'GET' })).status, 401);

    for (const ua of ['', 'Googlebot/2.1', 'curl/8.0', 'Mozilla/5.0 HeadlessChrome/120', 'facebookexternalhit/1.1']) {
      const r = await s.request('/api/visit', { body: { page: 'app' }, ua });
      assert.equal(r.status, 204);
      assert.equal(r.headers['set-cookie'], undefined);
    }
    let automated = 0;
    browser('/app/', () => { automated++; return Promise.resolve(); }, { navigator: { webdriver: true } });
    assert.equal(automated, 0);

    let native = 0;
    browser('/app/', () => { native++; return Promise.resolve(); }, { location: new URL('capacitor://localhost/app/') });
    assert.equal(native, 0);

    for (const body of [
      { page: '/random/123' }, { page: '__proto__' }, { page: 'constructor' },
      { page: ['app'] }, { page: 'app', id: 'visitor' }, [], 'not json'
    ]) {
      assert.equal((await s.request('/api/visit', { body })).status, 400);
    }
    assert.equal((await s.request('/api/visit', { body: { page: 'app' }, origin: 'https://example.org' })).status, 403);
    assert.equal((await s.request('/api/visit?id=1', { body: { page: 'app' } })).status, 400);
    assert.equal((await s.request('/api/visit', { method: 'GET' })).status, 405);
    assert.equal((await s.stats()).cookieless_visits.total_page_views, 5);

    await s.stop();
    const saved = readFileSync(join(dir, 'cookieless-visits.json'), 'utf8');
    const parsed = JSON.parse(saved);
    assert.deepEqual(Object.keys(parsed), ['days']);
    const days = Object.keys(parsed.days);
    assert.equal(days.length, 1);
    assert.match(days[0], /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/);
    assert.deepEqual(parsed.days[days[0]], { app: 1, lessons: 1, landing: 1, articles: 1, reference: 1 });
    for (const f of readdirSync(dir, { recursive: true, withFileTypes: true })) {
      if (!f.isFile()) continue;
      const text = readFileSync(join(f.parentPath || f.path, f.name), 'utf8');
      assert.ok(!text.includes('203.0.113.77'));
      assert.ok(!text.includes(UA));
      assert.ok(!text.includes('private-value'));
    }

    s = await start(dir);
    j = await s.stats();
    assert.equal(j.cookieless_visits.total_page_views, 5);
  } finally {
    await s.stop();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('cookieless counter keeps only the latest 90 days', () => {
  let now = Date.parse('2026-01-01T00:00:00Z');
  const c = createVisitCounter({ now: () => now });
  const req = {
    method: 'POST',
    headers: { host: 'learn.asgcompute.com', 'user-agent': UA },
    resume() {},
    async *[Symbol.asyncIterator]() { yield Buffer.from('{"page":"landing"}'); }
  };
  const res = { writeHead() {}, end() {} };
  return c.handle(req, res, new URL('https://learn.asgcompute.com/api/visit')).then(() => {
    assert.equal(c.report().total_page_views, 1);
    now += 90 * 864e5;
    assert.equal(c.report().total_page_views, 0);
  });
});

test('the existing analytics module remains declined while cookieless counting continues', async () => {
  const sent = [], stored = new Map([['asg-analytics-consent', 'denied']]);
  const external = [];
  let recordedStorage;
  const win = browser('/app/', (target, options) => { sent.push({ target, options }); return Promise.resolve(); });
  // The counter itself ran above with all storage access forbidden.
  const local = {
    getItem: k => stored.has(k) ? stored.get(k) : null,
    setItem: (k, v) => stored.set(k, String(v)),
    removeItem: k => stored.delete(k)
  };
  Object.defineProperty(win, 'localStorage', { value: local });
  win.document.documentElement = { getAttribute: () => 'en' };
  win.document.referrer = '';
  win.document.createElement = () => { const e = {}; external.push(e); return e; };
  win.document.addEventListener = () => {};
  win.document.getElementById = () => null;
  win.document.querySelector = () => null;
  win.URLSearchParams = URLSearchParams;
  win.URL = URL;
  win.CustomEvent = class { constructor(type, init) { this.type = type; this.detail = init && init.detail; } };
  win.dispatchEvent = () => {};
  vm.runInContext(readFileSync(join(ROOT, 'analytics.js'), 'utf8'), win);
  assert.equal(win.ASGAnalytics.consent(), 'denied');
  recordedStorage = JSON.stringify([...stored]);
  win.ASGCountLesson();
  assert.equal(JSON.stringify([...stored]), recordedStorage);
  assert.equal(sent.length, 2);
  assert.equal(external.length, 0);
  assert.equal(win.ASGAnalytics.consent(), 'denied');

  const sw = readFileSync(join(ROOT, 'sw.js'), 'utf8');
  assert.ok(sw.includes("'./scroll-top.js'"));
  assert.ok(sw.includes("if (req.method !== 'GET') return;"));
});
