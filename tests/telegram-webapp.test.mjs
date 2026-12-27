// Telegram Mini App shell: detection, chrome, BackButton, and that the web entry stays wired.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(ROOT, 'telegram-webapp.js'), 'utf8');
const html = readFileSync(join(ROOT, 'app/index.html'), 'utf8');
const sw = readFileSync(join(ROOT, 'sw.js'), 'utf8');
const css = readFileSync(join(ROOT, 'style.css'), 'utf8');

function el(tag = 'div') {
  const node = {
    tagName: tag.toUpperCase(),
    classList: {
      _s: new Set(),
      add(c) { this._s.add(c); },
      contains(c) { return this._s.has(c); },
    },
    children: [],
    attrs: {},
    style: {},
    parent: null,
    click() { this._clicked = (this._clicked || 0) + 1; if (this.onclick) this.onclick(); },
    getAttribute(n) { return this.attrs[n] ?? null; },
    setAttribute(n, v) { this.attrs[n] = String(v); },
    closest(sel) {
      let n = this;
      while (n) {
        if (matches(n, sel)) return n;
        n = n.parent;
      }
      return null;
    },
    querySelector(sel) { return queryAll(this, sel)[0] || null; },
    querySelectorAll(sel) { return queryAll(this, sel); },
  };
  return node;
}

function matches(node, sel) {
  if (!node || !node.tagName) return false;
  if (sel === '[role="dialog"]') return node.attrs.role === 'dialog';
  if (sel.startsWith('.')) return node.classList.contains(sel.slice(1));
  if (sel.startsWith('[') && sel.endsWith(']')) {
    const name = sel.slice(1, -1);
    return name in node.attrs || (node.dataset && name.replace(/^data-/, '') in node.dataset);
  }
  if (sel.includes(' ')) {
    const parts = sel.split(/\s+/);
    return matches(node, parts[parts.length - 1]);
  }
  if (sel.includes(',')) return sel.split(',').some(s => matches(node, s.trim()));
  return node.tagName === sel.toUpperCase();
}

function walk(node, out = []) {
  out.push(node);
  (node.children || []).forEach(c => walk(c, out));
  return out;
}

function queryAll(root, sel) {
  const list = walk(root).slice(1);
  if (sel.includes(',')) return list.filter(n => sel.split(',').some(s => matchesSel(n, s.trim(), root)));
  return list.filter(n => matchesSel(n, sel, root));
}

function matchesSel(node, sel, root) {
  if (sel.startsWith('#app ')) return node.parent && (node.parent.id === 'app' || walk(root).some(x => x.id === 'app' && walk(x).includes(node))) && matches(node, sel.slice(5));
  return matches(node, sel);
}

function makeDom() {
  const htmlEl = el('html');
  const body = el('body');
  const app = el('div');
  app.id = 'app';
  htmlEl.children.push(body);
  body.parent = htmlEl;
  body.children.push(app);
  app.parent = body;
  const listeners = [];
  const document = {
    documentElement: htmlEl,
    body,
    head: el('head'),
    getElementById(id) { return walk(htmlEl).find(n => n.id === id) || null; },
    querySelector(sel) { return queryAll(htmlEl, sel)[0] || htmlEl.querySelector(sel); },
    querySelectorAll(sel) { return queryAll(htmlEl, sel); },
    addEventListener(type, fn, opts) { listeners.push({ type, fn, opts }); },
    createElement: el,
  };
  htmlEl.querySelector = sel => queryAll(htmlEl, sel)[0] || null;
  body.querySelector = sel => queryAll(body, sel)[0] || null;
  return { document, htmlEl, body, app, listeners };
}

function run(tg) {
  const dom = makeDom();
  const calls = { ready: 0, expand: 0, swipes: 0, header: [], bg: [], backShow: 0, backHide: 0, openLink: [], openTg: [] };
  let backHandler = null;
  const WebApp = tg === null ? undefined : Object.assign({
    initData: '',
    platform: 'unknown',
    ready() { calls.ready++; },
    expand() { calls.expand++; },
    disableVerticalSwipes() { calls.swipes++; },
    setHeaderColor(c) { calls.header.push(c); },
    setBackgroundColor(c) { calls.bg.push(c); },
    BackButton: {
      show() { calls.backShow++; },
      hide() { calls.backHide++; },
      onClick(fn) { backHandler = fn; },
    },
    openLink(u) { calls.openLink.push(u); },
    openTelegramLink(u) { calls.openTg.push(u); },
    onEvent() {},
  }, tg || {});
  const window = {
    Telegram: WebApp ? { WebApp } : undefined,
    APP: { view: 'learn', home() { calls.home = (calls.home || 0) + 1; } },
    open() { calls.nativeOpen = (calls.nativeOpen || 0) + 1; return {}; },
    FIGV: null, FIG3D: null, NVL3D: null,
  };
  const context = {
    window,
    document: dom.document,
    location: { href: 'https://learn.asgcompute.com/', origin: 'https://learn.asgcompute.com' },
    getComputedStyle: () => ({ getPropertyValue: () => '#080808' }),
    MutationObserver: class { constructor(fn) { this.fn = fn; } observe() {} },
    URL,
    console,
  };
  context.window.document = dom.document;
  context.globalThis = context;
  vm.runInNewContext(src, context);
  return { calls, window, dom, back: () => backHandler && backHandler(), WebApp };
}

test('app/index.html loads the Telegram script and the Mini App module', () => {
  assert.match(html, /https:\/\/telegram\.org\/js\/telegram-web-app\.js/);
  assert.match(html, /telegram-webapp\.js/);
  assert.match(html, /<base href="\/">/);
});

test('service worker caches the Mini App module and bumps the shell version', () => {
  // Any later shell version is fine: every release bumps it, so pinning one number breaks the next deploy.
  const v = Number((sw.match(/aiio-path-v(\d+)/) || [])[1]);
  assert.ok(v >= 116, 'shell version ' + v);
  assert.match(sw, /\.\/telegram-webapp\.js/);
});

test('Telegram safe-area rules apply only under .tg-webapp', () => {
  assert.match(css, /html\.tg-webapp/);
  assert.match(css, /--tg-safe-area-inset-top/);
  assert.match(css, /--tg-content-safe-area-inset-top/);
  assert.match(css, /--tg-viewport-stable-height/);
});

test('a normal browser with the Telegram stub leaves the page unchanged', () => {
  const { calls, dom, window } = run({ initData: '', platform: 'unknown' });
  assert.equal(dom.htmlEl.classList.contains('tg-webapp'), false);
  assert.equal(dom.body.classList.contains('tg-webapp'), false);
  assert.equal(calls.ready, 0);
  assert.equal(calls.expand, 0);
  assert.equal(window.ASG_TG, undefined);
});

test('inside Telegram the Mini App expands, paints chrome, and disables closing swipes', () => {
  const { calls, dom, window } = run({ initData: 'query_id=1', platform: 'ios' });
  assert.equal(dom.htmlEl.classList.contains('tg-webapp'), true);
  assert.equal(dom.body.classList.contains('tg-webapp'), true);
  assert.equal(calls.ready, 1);
  assert.equal(calls.expand, 1);
  assert.equal(calls.swipes, 1);
  assert.ok(calls.header.length >= 1 && calls.header.every(c => c === '#080808'));
  assert.ok(calls.bg.length >= 1 && calls.bg.every(c => c === '#080808'));
  assert.equal(window.ASG_TG.inside, true);
  assert.ok(calls.backHide >= 1);
});

test('platform alone is enough to treat the session as a Mini App', () => {
  const { dom, calls } = run({ initData: '', platform: 'tdesktop' });
  assert.equal(dom.htmlEl.classList.contains('tg-webapp'), true);
  assert.equal(calls.ready, 1);
});

test('BackButton appears in a lesson and runs the lesson quit control', () => {
  const env = run({ initData: 'x', platform: 'android' });
  env.window.APP.view = 'lesson';
  const quit = el('button');
  quit.attrs['data-quit'] = '';
  quit.dataset = { quit: '' };
  quit.parent = env.dom.app;
  env.dom.app.children.push(quit);
  env.window.ASG_TG.sync();
  assert.ok(env.calls.backShow >= 1);
  env.back();
  assert.equal(quit._clicked, 1);
});
