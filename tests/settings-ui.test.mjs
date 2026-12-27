// Settings header language control, date picker copy, and Profile install block.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const app = readFileSync(join(ROOT, 'app.js'), 'utf8');
const css = readFileSync(join(ROOT, 'style.css'), 'utf8');
const en = readFileSync(join(ROOT, 'lang/en.js'), 'utf8');
const es = readFileSync(join(ROOT, 'lang/es.js'), 'utf8');
const vi = readFileSync(join(ROOT, 'lang/vi.js'), 'utf8');
const pt = readFileSync(join(ROOT, 'lang/pt.js'), 'utf8');
const ar = readFileSync(join(ROOT, 'lang/ar.js'), 'utf8');
const id = readFileSync(join(ROOT, 'lang/id.js'), 'utf8');

test('Settings puts the compact language menu in the header and drops the Language card', () => {
  assert.match(app, /class="lesson-top set-top"/);
  assert.match(app, /\$\{langMenu\(\)\}<\/div>/);
  assert.doesNotMatch(app, /set-h">\$\{tr\('Язык'\)\}/);
  assert.doesNotMatch(app, /langPick\(/);
  assert.match(css, /\.lesson-top\.set-top/);
});

test('Final test date card uses one helper sentence and a visible empty-date placeholder', () => {
  assert.match(app, /class="date-field/);
  assert.match(app, /tr\('Выбрать дату'\)/);
  assert.match(app, /id="examDateHint"/);
  assert.doesNotMatch(app, /Выбери дату, и план покажет/);
  assert.match(en, /"Выбрать дату": "Select date"/);
  assert.match(es, /"Выбрать дату": "Elegir fecha"/);
  assert.match(vi, /"Выбрать дату": "Chọn ngày"/);
  assert.match(pt, /"Выбрать дату": "Selecione a data"/);
  assert.match(ar, /"Выбрать дату": "اختر التاريخ"/);
  assert.match(id, /"Выбрать дату": "Pilih tanggal"/);
  assert.match(css, /\.date-field\.is-empty \.date-ph/);
});

test('Profile no longer shows the Install on your phone block', () => {
  assert.doesNotMatch(app, /Установить на телефон/);
  assert.doesNotMatch(app, /data-install/);
  assert.match(app, /<h2 style="margin:24px 0 12px">\$\{tr\('Курс'\)\}<\/h2>/);
});

test('Settings cards keep even padding and reminder controls share a 44px row', () => {
  assert.match(css, /\.set-card \{[^}]*padding: 16px 18px/);
  assert.match(css, /\.remind-ctl input\[type="time"\][^}]*height: 44px/);
  assert.match(app, /class="row remind-ctl"/);
  assert.match(css, /\.set-card \{[^}]*min-width: 0/);
  assert.match(css, /@media \(max-width: 430px\) \{\s*\.remind-ctl \{ flex-wrap: wrap; \}/);
});

test('Header Settings gear appears only on the Profile tab', () => {
  assert.match(app, /tab === 'profile' \? `<button class="icon-btn" data-settings/);
  const status = app.slice(app.indexOf('function statusBar()'), app.indexOf('function tabBar()'));
  assert.match(status, /tab === 'profile'/);
  assert.match(status, /data-settings/);
});
