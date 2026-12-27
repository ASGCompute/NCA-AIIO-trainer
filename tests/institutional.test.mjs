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
  assert.match(teams, /academy@asgcompute.com/);
  assert.match(landing, /mailto:academy@asgcompute.com/);
  assert.match(landing, /href="\/teams\/"/);
});

test('B2B conversion blocks use exact institutional copy and academy mailto CTAs', () => {
  assert.match(landing, /FOR DATA CENTER &amp; AI INFRASTRUCTURE TEAMS/);
  assert.match(landing, /Train your engineering team on real AI infrastructure/);
  assert.match(landing, /Team licenses for 10 to 100\+ engineers/);
  assert.match(landing, /Request team training/);
  assert.match(landing, /Explore team programs/);
  assert.match(landing, /mailto:academy@asgcompute.com\?subject=Team%20Training%20Inquiry%20-%20ASG%20Academy/);
  assert.match(landing, /PARTNERSHIPS &amp; ECOSYSTEM/);
  assert.match(landing, /Partner with ASG Academy/);
  assert.match(landing, /Discuss a partnership/);
  assert.match(landing, /mailto:academy@asgcompute.com\?subject=Partnership%20Inquiry%20-%20ASG%20Academy/);
  assert.match(landing, /Team training, university pilots, and vendor partnerships:/);
  const teamBlock = landing.slice(landing.indexOf('id="team-training"'), landing.indexOf('id="roadmap"'));
  const partnerBlock = landing.slice(landing.indexOf('id="partnerships"'), landing.indexOf('</main>'));
  assert.doesNotMatch(teamBlock, /—/);
  assert.doesNotMatch(partnerBlock, /—/);
  assert.doesNotMatch(teams, /—/);
  assert.match(teams, /FOR DATA CENTER &amp; AI INFRASTRUCTURE TEAMS/);
  assert.match(teams, /LOW-FRICTION EVALUATION/);
  assert.match(teams, /Start with a 30-day team readiness pilot/);
  assert.match(teams, /Request a 30-day pilot/);
  assert.match(teams, /mailto:academy@asgcompute.com\?subject=30-Day%20Team%20Pilot%20-%20ASG%20Academy/);
  assert.match(teams, /PARTNERSHIPS &amp; ECOSYSTEM/);
  assert.match(about, /Team training, university pilots, and vendor partnerships:/);
  assert.match(about, /mailto:academy@asgcompute.com/);
  assert.match(css, /\.b2b-banner/);
  assert.match(css, /\.inst-contact/);
});

test('marketing chrome uses the official ASG compact mark and current vendor icon paths', () => {
  const asg = readFileSync(join(ROOT, 'assets/brand/asg.svg'), 'utf8');
  const nvidia = readFileSync(join(ROOT, 'assets/brand/nvidia.svg'), 'utf8');
  const amd = readFileSync(join(ROOT, 'assets/brand/amd.svg'), 'utf8');
  const apple = readFileSync(join(ROOT, 'assets/brand/apple.svg'), 'utf8');
  const x = readFileSync(join(ROOT, 'assets/brand/x.svg'), 'utf8');
  assert.match(asg, /viewBox="0 0 1047\.84 265"/);
  assert.match(asg, /#FF6A13/);
  assert.match(asg, /M 205\.38 0\.00 L 0\.00 265\.00/);
  assert.match(landing, /M 205\.38 0\.00 L 0\.00 265\.00/);
  assert.match(about, /M 205\.38 0\.00 L 0\.00 265\.00/);
  assert.match(teams, /M 205\.38 0\.00 L 0\.00 265\.00/);
  assert.doesNotMatch(landing, /wordmark-asg">ASG/);
  assert.doesNotMatch(about, /wordmark-asg">ASG/);
  assert.doesNotMatch(teams, /wordmark-asg">ASG/);
  const nvidiaPath = nvidia.match(/ d="([^"]+)"/)[1];
  const amdPath = amd.match(/ d="([^"]+)"/)[1];
  const applePath = apple.match(/ d="([^"]+)"/)[1];
  const xPath = x.match(/ d="([^"]+)"/)[1];
  assert.match(landing, new RegExp(nvidiaPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.match(landing, new RegExp(amdPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.match(landing, new RegExp(applePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.match(landing, new RegExp(xPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.doesNotMatch(landing, /M18\.901 1\.153h3\.68/);
  const app = readFileSync(join(ROOT, 'app.js'), 'utf8');
  const appHtml = readFileSync(join(ROOT, 'app/index.html'), 'utf8');
  assert.match(app, /M 205\.38 0\.00 L 0\.00 265\.00/);
  assert.match(appHtml, /M 205\.38 0\.00 L 0\.00 265\.00/);
  assert.match(app, new RegExp(nvidiaPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.match(app, new RegExp(amdPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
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
    assert.match(html, /site-lang\.js/);
    assert.match(html, /data-ios-open/);
    assert.doesNotMatch(html, /aria-disabled="true"/);
    const header = html.slice(html.indexOf('<header'), html.indexOf('</header>'));
    assert.doesNotMatch(header, /tg-link/);
    assert.doesNotMatch(header, /Start Learning/);
    assert.doesNotMatch(header, /t\.me\/asg_academy_bot\/app/);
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

test('public pages use academy@ and never the founder mailbox', () => {
  const files = [
    'index.html', 'about/index.html', 'teams/index.html', 'guides/index.html',
    'legal/privacy.html', 'legal/terms.html', 'legal/refunds.html',
    'app.js', 'landing.js', 'tools/reference/render.mjs',
    ...walkHtml(join(ROOT, 'reference')).map((p) => p.slice(ROOT.length + 1)),
  ];
  for (const rel of files) {
    const html = readFileSync(join(ROOT, rel), 'utf8');
    assert.doesNotMatch(html, /aidar@asgcompute\.com/, rel);
  }
  assert.match(readFileSync(join(ROOT, 'index.html'), 'utf8'), /mailto:academy@asgcompute\.com/);
  assert.match(readFileSync(join(ROOT, 'tools/reference/render.mjs'), 'utf8'), /mailto:academy@asgcompute\.com/);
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

test('refunds policy is a complete institutional page with company contact', () => {
  const html = readFileSync(join(ROOT, 'legal/refunds.html'), 'utf8');
  assert.match(html, /Refund and cancellation policy/);
  assert.match(html, /ASG Compute Inc\./);
  assert.match(html, /8 The Green, Suite B, Dover, DE 19901, USA/);
  assert.match(html, /mailto:academy@asgcompute.com/);
  assert.match(html, /id="en"/);
  assert.match(html, /id="ru"/);
  assert.match(html, /id="es"/);
  assert.match(html, /id="vi"/);
  assert.match(html, /class="wordmark"/);
  assert.match(html, /site-lang\.js/);
  assert.doesNotMatch(html, /—/);
  assert.doesNotMatch(html, /support@asgcompute\.com/);
  assert.match(readFileSync(join(ROOT, 'site-lang.js'), 'utf8'), /data-lang-switch/);
  assert.match(readFileSync(join(ROOT, 'landing.css'), 'utf8'), /\.lsel/);
});

test('internal header and footer targets exist on disk', () => {
  const targets = [
    'index.html', 'about/index.html', 'teams/index.html', 'guides/index.html',
    'reference/index.html', 'reference/rack-power-calculator/index.html',
    'legal/privacy.html', 'legal/terms.html', 'legal/refunds.html', 'app/index.html', 'ai/index.html',
    'articles/index.html', 'articles/en/index.html', 'articles/ar/index.html',
  ];
  for (const rel of targets) assert.equal(existsSync(join(ROOT, rel)), true, rel);
});
