// Wave 1, Wave 2, and Wave 3 article hub and language editions: static HTML, SEO, and chrome.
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

function wavePrefix(wave) {
  if (wave === 3) return 'articles/wave-3';
  if (wave === 2) return 'articles/wave-2';
  return 'articles';
}

function articleRel(lang, wave) {
  return `${wavePrefix(wave)}/${lang.slug}/index.html`;
}

function articleSrc(lang, wave) {
  return wave === 1 ? `articles/src/${lang.slug}.md` : `articles/src/wave-${wave}/${lang.slug}.md`;
}

function articleUrl(lang, wave) {
  return `https://learn.asgcompute.com/${wavePrefix(wave)}/${lang.slug}/`;
}

test('articles hub lists Wave 1, Wave 2, and Wave 3 language editions with pills', () => {
  const hub = read('articles/index.html');
  assert.equal(existsSync(join(ROOT, 'articles/index.html')), true);
  assert.match(hub, /class="lang-pills"/);
  assert.match(hub, /<link rel="canonical" href="https:\/\/learn\.asgcompute\.com\/articles\/"/);
  assert.match(hub, /GPU systems and operations/);
  assert.match(hub, /Team training/);
  assert.match(hub, /NVIDIA Academy/);
  for (const lang of LANGS) {
    assert.match(hub, new RegExp(`href="/articles/${lang.slug}/"`));
    assert.match(hub, new RegExp(`href="/articles/wave-2/${lang.slug}/"`));
    assert.match(hub, new RegExp(`href="/articles/wave-3/${lang.slug}/"`));
    assert.equal(existsSync(join(ROOT, `articles/${lang.slug}/index.html`)), true);
    assert.equal(existsSync(join(ROOT, `articles/wave-2/${lang.slug}/index.html`)), true);
    assert.equal(existsSync(join(ROOT, `articles/wave-3/${lang.slug}/index.html`)), true);
    assert.equal(existsSync(join(ROOT, `articles/src/${lang.slug}.md`)), true);
    assert.equal(existsSync(join(ROOT, `articles/src/wave-2/${lang.slug}.md`)), true);
    assert.equal(existsSync(join(ROOT, `articles/src/wave-3/${lang.slug}.md`)), true);
  }
  assert.doesNotMatch(hub, /—/);
  assert.doesNotMatch(hub, /NVIDIA partner/i);
});

function assertEdition(lang, wave) {
  const html = read(articleRel(lang, wave));
  const md = read(articleSrc(lang, wave));
  const prefix = wavePrefix(wave);
  assert.match(html, new RegExp(`<html lang="${lang.htmlLang}"`));
  if (lang.slug === 'ar') {
    assert.match(html, /dir="rtl"/);
    assert.match(html, /data-page-dir="rtl"/);
  } else {
    assert.match(html, /dir="ltr"/);
  }
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]+"/);
  assert.match(html, new RegExp(`<link rel="canonical" href="${articleUrl(lang, wave).replace(/\//g, '\\/')}"`));
  assert.doesNotMatch(html, /<link rel="canonical" href="https:\/\/learn\.asgcompute\.com"/);
  for (const other of LANGS) {
    const href = `https://learn\\.asgcompute\\.com/${prefix.replace(/\//g, '\\/')}\\/${other.slug}\\/`;
    assert.match(html, new RegExp(`hreflang="${other.hreflang}" href="${href}"`));
  }
  const xDefault = `https://learn.asgcompute.com/${prefix}/en/`;
  assert.match(html, new RegExp(`hreflang="x-default" href="${xDefault.replace(/\//g, '\\/')}"`));
  assert.match(html, /property="og:title"/);
  assert.match(html, /property="og:url"/);
  assert.match(html, /"@type":"Article"/);
  assert.match(html, /"name":"Aidar Sabirov"/);
  assert.match(html, /"name":"ASG Compute"/);
  assert.match(html, /article-quote/);
  assert.match(html, /Aidar Sabirov, Founder &amp; CEO of ASG Compute/);
  assert.match(html, /academy@asgcompute\.com/);
  assert.match(html, /https:\/\/learn\.asgcompute\.com/);
  assert.match(html, /https:\/\/t\.me\/asg_academy_bot/);
  assert.match(html, /data-theme-toggle/);
  assert.match(html, /site-lang\.js/);
  assert.match(html, /href="\/articles\/"/);
  assert.doesNotMatch(html, /—/);
  assert.doesNotMatch(md, /—/);
  assert.doesNotMatch(html, /NVIDIA partner/i);
  assert.doesNotMatch(md, /NVIDIA partner/i);
  assert.doesNotMatch(html, /&lt;div dir=/);
  assert.doesNotMatch(html, /Suggested slug:/);
  assert.doesNotMatch(html, /Canonical URL:/);
  const quotes = [...md.matchAll(/^> (.+)$/gm)].map((m) => m[1].trim()).filter((line) => line && !line.startsWith('Aidar Sabirov'));
  for (const quote of quotes) {
    const plain = quote.replace(/^["«]|["»]$/g, '');
    assert.ok(html.includes(plain.replace(/&/g, '&amp;')) || html.includes(quote.replace(/&/g, '&amp;')), `${prefix}/${lang.slug} quote`);
  }
  const h1 = (md.match(/^# (.+)$/m) || [])[1];
  assert.ok(h1 && html.includes(h1.replace(/&/g, '&amp;')), lang.slug + ' h1');
}

test('each Wave 1 article edition keeps source copy, SEO tags, and founder quote', () => {
  for (const lang of LANGS) assertEdition(lang, 1);
});

test('each Wave 2 article edition keeps source copy, SEO tags, RTL, and founder quotes', () => {
  for (const lang of LANGS) assertEdition(lang, 2);
});

test('each Wave 3 article edition keeps source copy, SEO tags, RTL, FAQ, and no paid promo', () => {
  for (const lang of LANGS) {
    assertEdition(lang, 3);
    const html = read(articleRel(lang, 3));
    const md = read(articleSrc(lang, 3));
    assert.match(html, /"@type":"FAQPage"/);
    assert.match(html, /article-table-wrap/);
    assert.match(html, /<table>/);
    assert.doesNotMatch(html, /mock exam/i);
    assert.doesNotMatch(html, /ASG Academy Pro/i);
    assert.match(html, /href="https:\/\/www\.nvidia\.com\/en-us\/learn\/certification\/ai-infrastructure-operations-associate\/"/);
    const faqQs = [...md.matchAll(/^\*\*(.+)\*\*$/gm)].map((m) => m[1]);
    assert.ok(faqQs.length >= 6, lang.slug + ' faq questions');
    for (const q of faqQs) {
      assert.ok(html.includes(`<strong>${q.replace(/&/g, '&amp;')}</strong>`), `${lang.slug} faq ${q}`);
    }
    if (lang.slug === 'ar') {
      assert.match(html, /<html lang="ar" dir="rtl"/);
    }
  }
});

test('sitemap, service worker, and marketing chrome include the articles URLs', () => {
  const sitemap = read('sitemap.xml');
  const sw = read('sw.js');
  const landing = read('index.html');
  assert.match(sitemap, /https:\/\/learn\.asgcompute\.com\/articles\//);
  for (const lang of LANGS) {
    assert.match(sitemap, new RegExp(`https://learn\\.asgcompute\\.com/articles/${lang.slug}/`));
    assert.match(sitemap, new RegExp(`https://learn\\.asgcompute\\.com/articles/wave-2/${lang.slug}/`));
    assert.match(sitemap, new RegExp(`https://learn\\.asgcompute\\.com/articles/wave-3/${lang.slug}/`));
    assert.match(sw, new RegExp(`\\./articles/${lang.slug}/`));
    assert.match(sw, new RegExp(`\\./articles/wave-2/${lang.slug}/`));
    assert.match(sw, new RegExp(`\\./articles/wave-3/${lang.slug}/`));
  }
  assert.ok(Number(sw.match(/aiio-path-v(\d+)/)[1]) >= 137);
  assert.match(landing, /href="\/articles\/"/);
  assert.match(read('about/index.html'), /href="\/articles\/"/);
  assert.match(read('site-lang.js'), /data-page-lang/);
  assert.match(read('site-lang.js'), /wave-\[23\]/);
  assert.match(read('tools/agent-pack.mjs'), /articles\/en\//);
  assert.match(read('tools/agent-pack.mjs'), /articles\/wave-2\/en\//);
  assert.match(read('tools/agent-pack.mjs'), /articles\/wave-3\/en\//);
});
