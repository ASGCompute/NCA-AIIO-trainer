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
  assert.match(landing, /Go from GPU basics to a certification exam/);
  assert.match(landing, /Start free/);
  assert.match(landing, /Telegram Mini App/);
  assert.doesNotMatch(landing, /Public App Store listing is not linked yet/);
  assert.doesNotMatch(landing, /data-preview-tab/);
  assert.match(landing, /assets\/landing\/trainer-exam\.webp/);
  assert.match(landing, /id="start"/);
  assert.match(landing, /application\/ld\+json/);
  assert.doesNotMatch(landing, /src="app\.js"/);
  assert.match(app, /src="app\.js"/);
  assert.match(app, /telegram-webapp\.js/);
  assert.match(app, /<base href="\/">/);
});

test('landing header, hero, and mobile menu stay clean and accessible', () => {
  const css = readFileSync(join(ROOT, 'landing.css'), 'utf8');
  const js = readFileSync(join(ROOT, 'landing.js'), 'utf8');
  assert.match(landing, /class="wordmark"/);
  assert.match(landing, /class="wordmark-asg"/);
  assert.match(landing, /viewBox="0 0 1047\.84 265"/);
  assert.match(landing, /fill="#FF6A13"/);
  assert.match(landing, /M 205\.38 0\.00 L 0\.00 265\.00/);
  assert.doesNotMatch(landing, /wordmark-asg">ASG</);
  assert.match(landing, /wordmark-academy">Academy</);
  assert.doesNotMatch(landing, /class="lockup"/);
  assert.doesNotMatch(landing, /class="pill"/);
  assert.doesNotMatch(landing, /factory-hero-campus/);
  assert.doesNotMatch(landing, /role-cards\//);
  assert.doesNotMatch(landing, /assets\/factory\//);
  assert.doesNotMatch(landing, /product-preview/);
  assert.doesNotMatch(landing, /learn\.asgcompute\.com\/app<\/b>/);
  assert.doesNotMatch(landing, /GPU architecture/);
  assert.match(landing, /aria-label="Open menu"/);
  assert.match(landing, /nav-toggle-icon/);
  assert.match(landing, /data-theme-toggle/);
  assert.match(landing, /site-lang\.js/);
  assert.doesNotMatch(landing.slice(landing.indexOf('<header'), landing.indexOf('</header>')), /Start Learning/);
  assert.doesNotMatch(landing.slice(landing.indexOf('<header'), landing.indexOf('</header>')), /tg-link/);
  assert.match(landing, /assets\/hero\/campus-daylight\.webp/);
  assert.match(landing, /assets\/hero\/campus-night\.webp/);
  assert.match(landing, /width="3840" height="2160"/);
  const webpSize = (rel) => {
    const buf = readFileSync(join(ROOT, rel));
    const tag = buf.toString('ascii', 12, 16);
    if (tag === 'VP8 ') {
      const w = buf.readUInt16LE(26) & 0x3fff;
      const h = buf.readUInt16LE(28) & 0x3fff;
      return [w, h, buf.length];
    }
    throw new Error('unexpected webp chunk ' + tag + ' in ' + rel);
  };
  assert.deepEqual(webpSize('assets/hero/campus-daylight.webp').slice(0, 2), [3840, 2160]);
  assert.deepEqual(webpSize('assets/hero/campus-night.webp').slice(0, 2), [3840, 2160]);
  assert.match(landing, /instagram\.com\/asgcompute/);
  assert.match(landing, /x\.com\/asgcompute/);
  assert.match(landing, /linkedin\.com\/company\/asgcompute/);
  assert.match(landing, /github\.com\/ASGCompute/);
  assert.match(css, /\.nav-toggle \{[\s\S]*width: 44px/);
  assert.match(css, /\.wordmark-asg/);
  assert.match(css, /\.theme-toggle/);
  assert.match(css, /\.lsel/);
  assert.match(css, /\[data-theme="light"\]/);
  assert.match(css, /html\[data-theme="dark"\]/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /86svh/);
  assert.match(js, /asg-academy-theme/);
  assert.match(js, /startViewTransition/);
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
