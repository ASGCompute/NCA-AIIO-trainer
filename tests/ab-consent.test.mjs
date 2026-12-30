
// Anonymous usage counters (ab.js) follow the analytics choice (analytics.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = f => readFileSync(join(ROOT, f), 'utf8');

function env(store = {}, { dnt = false } = {}) {
  const listeners = {};
  const win = {
    localStorage: {
      getItem: k => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: k => { delete store[k]; },
    },
    navigator: dnt ? { doNotTrack: '1' } : {},
    location: { search: '', pathname: '/app/', href: 'http://localhost/app/' },
    document: { readyState: 'complete', documentElement: { getAttribute: () => 'en' }, addEventListener() {}, getElementById: () => null, createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: null, addEventListener() {} },
    addEventListener(type, fn) { (listeners[type] ||= []).push(fn); },
    dispatchEvent(e) { (listeners[e.type] || []).forEach(fn => fn(e)); return true; },
    setTimeout, clearTimeout,
    CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init && init.detail; } },
  };
  win.window = win;
  vm.createContext(win);
  vm.runInContext(src('analytics.js'), win);
  vm.runInContext(src('ab.js'), win);
  return { win, store, AB: vm.runInContext('AB', win) };
}
const state = store => JSON.parse(store['asg-ab']);

test('counters stay off until analytics is accepted', () => {
  const { AB, store } = env();
  assert.equal(AB.on, false);
  AB.enroll();
  assert.equal(state(store).q.length, 0, 'nothing is queued while off');
});

test('Accept turns the counters on, Decline turns them off and clears the queue', () => {
  const { win, AB, store } = env();
  win.ASGAnalytics.setConsent('granted');
  assert.equal(AB.on, true);
  AB.enroll();
  assert.ok(state(store).q.length > 0);
  win.ASGAnalytics.setConsent('denied');
  assert.equal(AB.on, false);
  assert.equal(state(store).q.length, 0);
  win.ASGAnalytics.setConsent('granted');
  assert.equal(AB.on, true);
});

test('a device saved by an older version with counters on is switched off until analytics is accepted', () => {
  const old = JSON.stringify({ on: true, who: 'new', v: {}, sent: {}, q: [['onb_goal', 'g10', 'in']], first: Date.now(), qa: false });
  assert.equal(env({ 'asg-ab': old }).AB.on, false);
  assert.equal(state(env({ 'asg-ab': old }).store).q.length, 0);
  assert.equal(env({ 'asg-ab': old, 'asg-analytics-consent': 'denied' }).AB.on, false);
  assert.equal(env({ 'asg-ab': old, 'asg-analytics-consent': 'granted' }).AB.on, true);
});

test('an explicit choice in Settings is kept across reloads until the next Accept or Decline', () => {
  const { win, AB, store } = env();
  assert.equal(AB.toggle(), true, 'user turns counters on in Settings before choosing analytics');
  const again = env(store);
  assert.equal(again.AB.on, true, 'kept after reload');
  again.win.ASGAnalytics.setConsent('denied');
  assert.equal(again.AB.on, false, 'Decline overrides');
  again.AB.toggle();
  assert.equal(again.AB.on, true);
  const third = env(store);
  assert.equal(third.AB.on, true, 'Settings choice after Decline is kept');
  third.AB.toggle();
  assert.equal(third.AB.on, false);
  const fourth = env(store);
  assert.equal(fourth.AB.on, false, 'explicit off kept after reload');
  fourth.win.ASGAnalytics.setConsent('granted');
  assert.equal(fourth.AB.on, true, 'a later Accept turns them on');
});

test('Do Not Track keeps the counters off even after analytics is accepted', () => {
  const { win, AB } = env({}, { dnt: true });
  win.ASGAnalytics.setConsent('granted');
  assert.equal(AB.on, false);
});

test('sending stays disabled', () => {
  assert.match(src('ab.js'), /const SEND = false;/);
});

test('privacy page describes the consent behaviour in every language', () => {
  const html = src('legal/privacy.html');
  for (const s of ['They stay off until you accept analytics', 'Счётчики выключены, пока вы не примете аналитику', 'Permanecen desactivados hasta que aceptas', 'Chúng tắt cho đến khi bạn chấp nhận', 'Eles ficam desligados até você aceitar', 'تبقى متوقفة حتى تقبل', 'tetap mati sampai Anda menerima']) assert.ok(html.includes(s), s);
});
