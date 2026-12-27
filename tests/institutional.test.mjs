// Institutional pages, full catalog on the landing, shared chrome, and trademark fine print.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const landing = readFileSync(join(ROOT, 'index.html'), 'utf8');
const about = readFileSync(join(ROOT, 'about/index.html'), 'utf8');
const teams = readFileSync(join(ROOT, 'teams/index.html'), 'utf8');
const guides = readFileSync(join(ROOT, 'guides/index.html'), 'utf8');
const calcPage = readFileSync(join(ROOT, 'reference/rack-power-calculator/index.html'), 'utf8');
const css = readFileSync(join(ROOT, 'landing.css'), 'utf8');
const refCss = readFileSync(join(ROOT, 'reference.css'), 'utf8');

const COURSES = [
  'ASG Compute Foundations',
  'ASG Agentic Foundations',
  'Data Center Design and Construction',
  'AI Factory Design and Build',
  'AI Infrastructure and Operations',
  'AI Model and Application Development',
  'ROCm Certified Associate',
  'ROCm Certified Professional',
];

function walkHtml(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walkHtml(p, out);
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

test('about and teams pages exist with founder, methodology, and inquiry form', () => {
  assert.equal(existsSync(join(ROOT, 'about/index.html')), true);
  assert.equal(existsSync(join(ROOT, 'teams/index.html')), true);
  assert.match(about, /Aidar Sabirov/);
  assert.match(about, /Founder and CEO/);
  assert.match(about, /Delaware C-Corp/);
  assert.match(about, /Editorial and curriculum methodology/);
  assert.doesNotMatch(about, /—/);
  assert.match(teams, /data-team-form/);
  assert.match(teams, /name="organization"/);
  assert.match(teams, /name="role"/);
  assert.match(teams, /name="teamSize"/);
  assert.match(teams, /name="email"/);
  assert.match(teams, /aidar@asgcompute.com/);
  assert.doesNotMatch(landing, /mailto:academy@asgcompute.com/);
  assert.match(landing, /href="\/teams\/"/);
});

test('landing lists all eight product tracks and a roadmap', () => {
  for (const name of COURSES) assert.match(landing, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.match(landing, /id="roadmap"/);
  assert.match(landing, /NCP-AII/);
  assert.match(landing, /ROCm Certified Professional and Expert/);
  assert.doesNotMatch(landing, /Two flagship paths/);
});

test('shared header and footer cover marketing, reference, and legal pages', () => {
  const pages = [
    landing, about, teams, guides, calcPage,
    readFileSync(join(ROOT, 'legal/privacy.html'), 'utf8'),
    readFileSync(join(ROOT, 'legal/terms.html'), 'utf8'),
    readFileSync(join(ROOT, 'legal/refunds.html'), 'utf8'),
    readFileSync(join(ROOT, 'reference/index.html'), 'utf8'),
  ];
  for (const html of pages) {
    assert.match(html, /class="wordmark"/);
    assert.match(html, /href="\/about\/"/);
    assert.match(html, /href="\/teams\/"/);
    assert.match(html, /href="\/legal\/terms.html"/);
    assert.match(html, /href="\/legal\/refunds.html"/);
    assert.match(html, /href="\/legal\/privacy.html"/);
    assert.match(html, /data-theme-toggle/);
    assert.match(html, /data-ios-open/);
    assert.doesNotMatch(html, /aria-disabled="true"/);
    assert.match(html, /NVIDIA, AMD, and related trademarks are the property of their respective owners\. Independent educational platform\./);
    assert.doesNotMatch(html, /Unofficial study/);
  }
});

test('guides is a curated index, not an empty stub', () => {
  assert.match(guides, /id="nvl72"/);
  assert.match(guides, /href="\/reference\/cdu\/"/);
  assert.match(guides, /href="\/reference\/pue-wue\/"/);
  assert.match(guides, /href="\/reference\/rack-power-calculator\/"/);
  assert.match(guides, /class="wordmark"/);
});

test('calculator CTA keeps dark text on the orange button', () => {
  assert.match(calcPage, /Practice power and cooling in the trainer/);
  assert.match(refCss, /\.ref-body a\.btn-primary/);
  assert.match(css, /\.btn-primary[\s\S]*color: #08090C/);
  assert.match(calcPage, /data-copy-summary/);
  assert.match(calcPage, /data-export-csv/);
  assert.match(calcPage, /name="nPlusOne"/);
  assert.match(calcPage, /415 V/);
});

test('public marketing pages do not call the platform unofficial', () => {
  const files = [
    'index.html', 'about/index.html', 'teams/index.html', 'guides/index.html',
    'legal/privacy.html', 'legal/terms.html', 'legal/refunds.html',
    ...walkHtml(join(ROOT, 'reference')).map((p) => p.slice(ROOT.length + 1)),
  ];
  for (const rel of files) {
    const html = readFileSync(join(ROOT, rel), 'utf8');
    assert.doesNotMatch(html, /unofficial/i, rel);
  }
});

test('pages reset scroll to the top unless a hash anchor is present', () => {
  const js = readFileSync(join(ROOT, 'scroll-top.js'), 'utf8');
  assert.match(js, /history\.scrollRestoration = 'manual'/);
  assert.match(js, /window\.scrollTo\(0, 0\)/);
  assert.match(js, /location\.hash/);
  assert.match(js, /scrollIntoView/);
  assert.match(readFileSync(join(ROOT, 'landing.css'), 'utf8'), /\.guide \{[\s\S]*scroll-margin-top: 84px/);
  for (const rel of ['index.html', 'about/index.html', 'teams/index.html', 'guides/index.html', 'legal/privacy.html', 'reference/index.html', 'app/index.html', 'ai/index.html']) {
    assert.match(readFileSync(join(ROOT, rel), 'utf8'), /scroll-top\.js/, rel);
  }
});

test('internal header and footer targets exist on disk', () => {
  const targets = [
    'index.html', 'about/index.html', 'teams/index.html', 'guides/index.html',
    'reference/index.html', 'reference/rack-power-calculator/index.html',
    'legal/privacy.html', 'legal/terms.html', 'legal/refunds.html', 'app/index.html', 'ai/index.html',
  ];
  for (const rel of targets) assert.equal(existsSync(join(ROOT, rel)), true, rel);
});
