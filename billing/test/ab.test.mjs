// A/B counters: validation, rate limit, persistence, statistics and the HTTP routes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:http';
import { createAb, compare, sampleSize } from '../src/ab.mjs';
import { createApp } from '../src/app.mjs';

test('counts valid triples, drops junk', () => {
  const ab = createAb({ log: {} });
  const r = ab.add([['onb_goal', 'g10', 'in'], ['onb_goal', 'g10', 'in'], ['Bad Name', 'x', 'y'], ['a', 'b'], ['a', 'b', 1], ['_', 'new', 'start']], '1.1.1.1');
  assert.equal(r.added, 3);
  const rep = ab.report();
  const e = rep.experiments.find(x => x.experiment === 'onb_goal');
  assert.equal(e.rows[0].n, 2);
});

test('rate limit per IP per minute', () => {
  let t = 0; const ab = createAb({ now: () => t, log: {} });
  const batch = Array.from({ length: 50 }, () => ['_', 'new', 'start']);
  assert.equal(ab.add(batch, 'ip').added, 50);
  assert.equal(ab.add(batch, 'ip').added, 50);
  assert.equal(ab.add(batch, 'ip').limited, true);
  assert.equal(ab.add(batch, 'other').added, 50);
  t = 61e3; assert.equal(ab.add(batch, 'ip').added, 50);
});

test('persists to file and reloads', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'ab-')), 'sub', 'ab.json');
  const a = createAb({ file, log: {} });
  a.add([['first_step', 'quiz', 'in']], 'x'); a.close();
  assert.match(readFileSync(file, 'utf8'), /first_step\.quiz\.in/);
  const b = createAb({ file, log: {} }); b.close();
  assert.equal(b.report().experiments[0].rows[0].n, 1);
});

test('statistics: z-test and sample size', () => {
  // 25% vs 30% retention needs about 1,250 people per variant
  const n = sampleSize(0.25, 0.2); assert.ok(n > 1100 && n < 1400, String(n));
  // 2% vs 2.4% purchase rate needs about 21,000 per variant
  const m = sampleSize(0.02, 0.2); assert.ok(m > 19000 && m < 23000, String(m));
  const big = compare(250, 1000, 320, 1000); assert.ok(big.p < 0.01); assert.equal(big.verdict, 'collecting'); // below planned n
  const done = compare(375, 1500, 465, 1500); assert.equal(done.verdict, 'better');
  const flat = compare(375, 1500, 380, 1500); assert.equal(flat.verdict, 'no_difference');
});

test('HTTP: POST /ab from the app, report needs the key', async () => {
  const ab = createAb({ adminKey: 'k'.repeat(24), log: {} });
  const handle = createApp({ stripe: {}, secret: 'x'.repeat(40), webhookSecret: 'w', appUrl: 'https://asgcompute.github.io/NCA-AIIO-trainer/', log: {}, ab });
  const srv = createServer(handle); await new Promise(r => srv.listen(0, r));
  const base = `http://127.0.0.1:${srv.address().port}`;
  try {
    const r = await fetch(base + '/ab', { method: 'POST', headers: { 'content-type': 'text/plain', origin: 'https://asgcompute.github.io' }, body: JSON.stringify({ e: [['onb_goal', 'g30', 'in'], ['onb_goal', 'g30', 'ret7']] }) });
    assert.equal(r.status, 200); assert.equal(r.headers.get('access-control-allow-origin'), 'https://asgcompute.github.io');
    assert.deepEqual(await r.json(), { added: 2 });
    assert.equal((await fetch(base + '/ab/report')).status, 401);
    const h = await fetch(base + '/ab/report?key=' + 'k'.repeat(24));
    assert.match(h.headers.get('content-type'), /text\/html/); assert.match(await h.text(), /Preselected daily goal/);
    const j = await (await fetch(base + '/ab/report?format=json&key=' + 'k'.repeat(24))).json();
    assert.equal(j.experiments[0].rows[0].goals.ret7.rate, 1);
  } finally { srv.close(); }
});
