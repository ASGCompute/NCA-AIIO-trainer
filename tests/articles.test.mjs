// Wave 1 article hub and seven language editions: static HTML, SEO, and chrome.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const LANGS = [
  { slug: 'en', htmlLang: 'en', hreflang: 'en' },
  { slug: 'ru', htmlLang: 'ru', hreflang: 'ru' },
  { slug: 'es', htmlLang: 'es', hreflang: 'es' },
  { slug: 'vi', htmlLang: 'vi', hreflang: 'vi' },
  { slug: 'pt-br', htmlLang: 'pt-BR', hreflang: 'pt-BR' },
  { slug: 'ar', htmlLang: 'ar', hreflang: 'ar' },
  { slug: 'id', htmlLang: 'id', hreflang: 'id' },
];

function read(rel) {
  return readFileSync(join(ROOT, rel), 'utf8');
}

test('articles hub lists all seven language editions with pills', () => {
  const hub = read('articles/index.html');
  assert.equal(existsSync(join(ROOT, 'articles/index.html')), true);
  assert.match(hub, /class="lang-pills"/);
  assert.match(hub, /<link rel="canonical" href="https:\/\/learn\.asgcompute\.com\/articles\/"/);
  for (const lang of LANGS) {
    assert.match(hub, new RegExp(`href="/articles/${lang.slug}/"`));
    assert.equal(existsSync(join(ROOT, `articles/${lang.slug}/index.html`)), true);
    assert.equal(existsSync(join(ROOT, `articles/src/${lang.slug}.md`)), true);
  }
  assert.doesNotMatch(hub, /—/);
});

test('each article edition keeps source copy, SEO tags, and founder quote', () => {
  for (const lang of LANGS) {
    const html = read(`articles/${lang.slug}/index.html`);
    const md = read(`articles/src/${lang.slug}.md`);
    assert.match(html, new RegExp(`<html lang="${lang.htmlLang}"`));
    if (lang.slug === 'ar') {
      assert.match(html, /dir="rtl"/);
      assert.match(html, /data-page-dir="rtl"/);
    }
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://learn\\.asgcompute\\.com/articles/${lang.slug}/"`));
    for (const other of LANGS) {
      assert.match(html, new RegExp(`hreflang="${other.hreflang}" href="https://learn\\.asgcompute\\.com/articles/${other.slug}/"`));
    }
    assert.match(html, /hreflang="x-default" href="https:\/\/learn\.asgcompute\.com\/articles\/en\/"/);
    assert.match(html, /property="og:title"/);
    assert.match(html, /property="og:url"/);
    assert.match(html, /"@type":"Article"/);
    assert.match(html, /"name":"Aidar Sabirov"/);
    assert.match(html, /"name":"ASG Compute"/);
    assert.match(html, /article-quote/);
    assert.match(html, /Aidar Sabirov, Founder &amp; CEO of ASG Compute/);
    assert.match(html, /academy@asgcompute\.com/);
    assert.match(html, /https:\/\/learn\.asgcompute\.com/);
    assert.match(html, /data-theme-toggle/);
    assert.match(html, /site-lang\.js/);
    assert.match(html, /href="\/articles\/"/);
    assert.doesNotMatch(html, /—/);
    assert.doesNotMatch(md, /—/);
    const h1 = (md.match(/^# (.+)$/m) || [])[1];
    assert.ok(h1 && html.includes(h1.replace(/&/g, '&amp;')), lang.slug + ' h1');
  }
});

test('sitemap, service worker, and marketing chrome include the articles URLs', () => {
  const sitemap = read('sitemap.xml');
  const sw = read('sw.js');
  const landing = read('index.html');
  assert.match(sitemap, /https:\/\/learn\.asgcompute\.com\/articles\//);
  for (const lang of LANGS) {
    assert.match(sitemap, new RegExp(`https://learn\\.asgcompute\\.com/articles/${lang.slug}/`));
    assert.match(sw, new RegExp(`\\./articles/${lang.slug}/`));
  }
  assert.match(sw, /aiio-path-v134/);
  assert.match(landing, /href="\/articles\/"/);
  assert.match(read('about/index.html'), /href="\/articles\/"/);
  assert.match(read('site-lang.js'), /data-page-lang/);
  assert.match(read('tools/agent-pack.mjs'), /articles\/en\//);
});
