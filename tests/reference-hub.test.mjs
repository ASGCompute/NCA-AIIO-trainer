// Programmatic SEO hub: generated /reference pages, sitemap, robots, and landing links.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { pages, comparisons, glossary } from '../tools/reference/catalog.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const calc = require(join(ROOT, 'rack-calculator.js'));

function htmlFor(urlPath) {
  const rel = urlPath.replace(/^\//, '').replace(/\/$/, '') + '/index.html';
  return readFileSync(join(ROOT, rel), 'utf8');
}

function walkHtml(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walkHtml(p, out);
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

test('reference catalog has 50+ pages including comparisons, glossary, and calculator', () => {
  assert.ok(pages.length >= 50, 'page count ' + pages.length);
  assert.ok(comparisons.length >= 9);
  assert.ok(glossary.length >= 30);
  assert.ok(pages.some((p) => p.slug === 'rack-power-calculator'));
  assert.ok(pages.some((p) => p.slug === 'h100-vs-h200'));
  assert.ok(pages.some((p) => p.slug === 'nvlink-5'));
});

test('every catalog URL is a generated HTML file with SEO tags and JSON-LD', () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const page of pages) {
    const file = htmlFor(page.path);
    assert.match(file, /<title>[^<]+<\/title>/);
    assert.match(file, /<meta name="description" content="[^"]+"/);
    assert.match(file, new RegExp(`<link rel="canonical" href="https://learn\\.asgcompute\\.com${page.path.replace(/\//g, '\\/')}"`));
    assert.match(file, /property="og:title"/);
    assert.match(file, /property="og:url"/);
    assert.match(file, /"@type":"TechArticle"/);
    assert.match(file, /"@type":"FAQPage"/);
    assert.match(file, /"@type":"BreadcrumbList"/);
    assert.match(file, /href="\/app\/"/);
    assert.doesNotMatch(file, /—/);
    const title = (file.match(/<title>([^<]+)<\/title>/) || [])[1];
    const desc = (file.match(/<meta name="description" content="([^"]+)"/) || [])[1];
    assert.ok(title && !titles.has(title), 'duplicate title ' + title);
    assert.ok(desc && !descriptions.has(desc), 'duplicate description ' + desc);
    titles.add(title);
    descriptions.add(desc);
  }
});

test('sitemap and robots list every reference page', () => {
  const sitemap = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8');
  const robots = readFileSync(join(ROOT, 'robots.txt'), 'utf8');
  assert.match(robots, /Sitemap: https:\/\/learn\.asgcompute\.com\/sitemap\.xml/);
  for (const page of pages) {
    assert.match(sitemap, new RegExp(`<loc>https://learn\\.asgcompute\\.com${page.path.replace(/\//g, '\\/')}</loc>`));
  }
  assert.match(sitemap, /https:\/\/learn\.asgcompute\.com\/app\//);
  assert.match(sitemap, /https:\/\/learn\.asgcompute\.com\/guides\//);
  assert.match(sitemap, /https:\/\/learn\.asgcompute\.com\/about\//);
  assert.match(sitemap, /https:\/\/learn\.asgcompute\.com\/teams\//);
});

test('landing and guides link the hub without sending visitors into the app shell', () => {
  const landing = readFileSync(join(ROOT, 'index.html'), 'utf8');
  const guides = readFileSync(join(ROOT, 'guides/index.html'), 'utf8');
  const app = readFileSync(join(ROOT, 'app/index.html'), 'utf8');
  assert.match(landing, /href="\/reference\/"/);
  assert.match(landing, /href="\/reference\/rack-power-120kw-cdu\/"/);
  assert.match(landing, /href="\/app\/"/);
  assert.match(landing, /landing-route\.js/);
  assert.doesNotMatch(landing, /src="app\.js"/);
  assert.match(guides, /href="\/reference\/"/);
  assert.match(guides, /id="nvl72"/);
  assert.match(app, /src="app\.js"/);
  assert.match(app, /<base href="\/">/);
});

test('rack calculator returns stable planning numbers', () => {
  const r = calc.calculate({
    racks: 8,
    kwPerRack: 120,
    pue: 1.25,
    cooling: 'liquid',
    liquidShare: 0.8,
    deltaT: 10,
    cduKw: 300,
    airDeltaC: 12,
  });
  assert.equal(r.itKw, 960);
  assert.equal(r.facilityKw, 1200);
  assert.equal(r.liquidKw, 768);
  assert.ok(r.flowLpm > 1000);
  assert.equal(r.cduCount, 3);
  assert.equal(r.cduInstalled, 3);
  const n1 = calc.calculate({
    racks: 8, kwPerRack: 120, pue: 1.25, cooling: 'liquid', liquidShare: 0.8,
    deltaT: 10, cduKw: 300, airDeltaC: 12, nPlusOne: true, voltage: 415,
  });
  assert.equal(n1.cduInstalled, 4);
  assert.ok(n1.designFacilityKw > n1.facilityKw);
  assert.ok(n1.feedAmps > 0);
  assert.ok(n1.breakerAmps >= n1.feedAmps);
  const air = calc.calculate({ racks: 2, kwPerRack: 40, cooling: 'air', pue: 1.4 });
  assert.equal(air.liquidKw, 0);
  assert.equal(air.cduCount, 0);
  assert.equal(air.airLimit, false);
});

test('generated hub files exist on disk', () => {
  const files = walkHtml(join(ROOT, 'reference'));
  assert.ok(files.length >= 50, 'html files ' + files.length);
  assert.equal(existsSync(join(ROOT, 'reference/rack-power-calculator/index.html')), true);
});
