// Flagship landing at /, interactive app at /app, and Mini App / deep-link bypass.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const route = require(join(ROOT, 'landing-route.js'));
const landing = readFileSync(join(ROOT, 'index.html'), 'utf8');
const app = readFileSync(join(ROOT, 'app/index.html'), 'utf8');
const sw = readFileSync(join(ROOT, 'sw.js'), 'utf8');
const manifest = JSON.parse(readFileSync(join(ROOT, 'manifest.webmanifest'), 'utf8'));

test('root is the marketing storefront and /app keeps the interactive shell', () => {
  assert.match(landing, /Master AI Infrastructure/);
  assert.match(landing, /Launch Web App/);
  assert.match(landing, /Open in Telegram/);
  assert.match(landing, /application\/ld\+json/);
  assert.doesNotMatch(landing, /src="app\.js"/);
  assert.match(app, /src="app\.js"/);
  assert.match(app, /telegram-webapp\.js/);
  assert.match(app, /<base href="\/">/);
});

test('regular web visits stay on the landing page', () => {
  assert.equal(route.shouldOpenApp({ pathname: '/', search: '', hash: '' }), false);
  assert.equal(route.appHref({ search: '', hash: '' }), '/app/');
});

test('Telegram, startapp, app=1, and #/app skip the landing page', () => {
  assert.equal(route.shouldOpenApp({ pathname: '/', search: '?startapp=src_ads', hash: '' }), true);
  assert.equal(route.shouldOpenApp({ pathname: '/', search: '?app=1', hash: '' }), true);
  assert.equal(route.shouldOpenApp({ pathname: '/', search: '', hash: '#/app' }), true);
  assert.equal(route.shouldOpenApp({ pathname: '/', search: '', hash: '#tgWebAppData=query_id%3D1' }), true);
  assert.equal(route.shouldOpenApp({
    pathname: '/', search: '', hash: '',
    window: { Telegram: { WebApp: { initData: 'query_id=1', platform: 'ios' } } },
  }), true);
  assert.equal(route.appHref({ search: '?startapp=src_ads', hash: '' }), '/app/?startapp=src_ads');
  assert.equal(route.appHref({ search: '', hash: '#/app' }), '/app/');
});

test('existing reminder, checkout, and account deep links still open the app', () => {
  assert.equal(route.shouldOpenApp({ pathname: '/', search: '?go=lesson', hash: '' }), true);
  assert.equal(route.shouldOpenApp({ pathname: '/', search: '?pro_session=cs_test', hash: '#pro' }), true);
  assert.equal(route.shouldOpenApp({ pathname: '/', search: '', hash: '#pro' }), true);
  assert.equal(route.shouldOpenApp({ pathname: '/', search: '', hash: '#acct=abc' }), true);
  assert.equal(route.appHref({ search: '?pro_session=cs_test', hash: '#pro' }), '/app/?pro_session=cs_test#pro');
});

test('service worker caches both shells and the PWA starts in the app', () => {
  const v = Number((sw.match(/aiio-path-v(\d+)/) || [])[1]);
  assert.ok(v >= 120, 'shell version ' + v);
  assert.match(sw, /\.\/app\/index\.html/);
  assert.match(sw, /\.\/landing-route\.js/);
  assert.equal(manifest.start_url, './app/');
});
