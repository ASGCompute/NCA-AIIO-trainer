// A/B test counters and report. The app (ab.js) sends anonymous "+1" counters [experiment, variant, goal];
// each device sends each counter at most once, so a count is a number of people. No ids, no IPs are stored.
//
//   POST /ab                 body {"e": [["onb_goal","g10","lesson3"], ...]}  (text/plain, so no CORS preflight)
//   GET  /ab/report?key=...  HTML report (add &format=json for JSON). Needs env AB_ADMIN_KEY.
// Counts live in memory and are written to AB_FILE (a Fly volume, e.g. /data/ab.json) every 30 s.
import { readFileSync, writeFileSync, renameSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const NAME = /^[a-z0-9_]{1,24}$/;
const MAX_KEYS = 5000;           // distinct experiment.variant.goal triples; stops junk from filling memory
const PER_MIN = 120;             // counters per IP per minute (IPs are only held in memory for this)

export function createAb({ file = '', now = () => Date.now(), adminKey = '', log = console } = {}) {
  let data = { since: new Date(now()).toISOString(), c: {} };
  if (file) {
    try { const j = JSON.parse(readFileSync(file, 'utf8')); if (j && typeof j.c === 'object') data = j; }
    catch (e) { if (e.code !== 'ENOENT') log.error && log.error('ab load', e.message); }
  }
  let dirty = false, keys = Object.keys(data.c).length;
  const flush = () => {
    if (!file || !dirty) return;
    try { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file + '.tmp', JSON.stringify(data)); renameSync(file + '.tmp', file); dirty = false; }
    catch (e) { log.error && log.error('ab save', e.message); }
  };
  const timer = file ? setInterval(flush, 30e3) : null;
  if (timer && timer.unref) timer.unref();
  if (file) for (const sig of ['SIGTERM', 'SIGINT']) process.once(sig, () => { flush(); process.exit(0); });

  const rate = new Map();
  function allow(ip, n) {
    const m = Math.floor(now() / 60e3), r = rate.get(ip);
    if (!r || r.m !== m) { if (rate.size > 1e4) rate.clear(); rate.set(ip, { m, n }); return n <= PER_MIN; }
    r.n += n; return r.n <= PER_MIN;
  }

  function add(list, ip) {
    if (!Array.isArray(list)) return { added: 0 };
    list = list.slice(0, 50).filter(x => Array.isArray(x) && x.length === 3 && x.every(s => typeof s === 'string' && NAME.test(s)));
    if (!allow(ip || '?', list.length)) return { added: 0, limited: true };
    let added = 0;
    for (const [e, v, g] of list) {
      const k = `${e}.${v}.${g}`;
      if (!(k in data.c)) { if (keys >= MAX_KEYS) continue; keys++; data.c[k] = 0; }
      data.c[k]++; added++;
    }
    if (added) dirty = true;
    return { added };
  }

  // { exp: { variant: { goal: n } } }
  function table() {
    const t = {};
    for (const [k, n] of Object.entries(data.c)) {
      const [e, v, g] = k.split('.');
      ((t[e] ||= {})[v] ||= {})[g] = n;
    }
    return t;
  }

  function report() {
    const t = table(), out = [];
    for (const [e, vs] of Object.entries(t)) {
      // The overall funnel has no "in" counter: its denominator is the number of people who started.
      const base = e === '_' ? 'start' : 'in';
      const variants = Object.keys(vs).sort();
      const control = e === '_' ? null : (variants.includes(CONTROL[e]) ? CONTROL[e] : variants[0]);
      const goals = [...new Set(variants.flatMap(v => Object.keys(vs[v])))].filter(g => g !== base && g !== 'in');
      const rows = variants.map(v => {
        const n = vs[v][base] || 0;
        const g = {};
        for (const goal of goals) {
          const x = vs[v][goal] || 0, r = { x, rate: n ? x / n : 0 };
          if (control && v !== control) Object.assign(r, compare(vs[control][goal] || 0, vs[control][base] || 0, x, n));
          g[goal] = r;
        }
        return { variant: v, control: v === control, n, goals: g };
      });
      out.push({ experiment: e, metric: METRIC[e] || null, rows });
    }
    return { since: data.since, at: new Date(now()).toISOString(), experiments: out };
  }

  const routes = {
    'POST /ab': async ({ body, headers }) => {
      const ip = String(headers['fly-client-ip'] || headers['x-forwarded-for'] || '').split(',')[0].trim();
      return add(body && body.e, ip);
    },
    'GET /ab/report': async ({ query, headers }) => {
      const key = query.get('key') || (/^Bearer\s+(\S+)$/i.exec(headers.authorization || '') || [])[1];
      if (!adminKey || key !== adminKey) throw Object.assign(new Error('Need ?key='), { status: 401, code: 'unauthorized' });
      const r = report();
      if (query.get('format') === 'json') return r;
      return { __html: html(r) };
    },
  };
  return { routes, add, report, flush, close: () => { if (timer) clearInterval(timer); flush(); } };
}

// Mirrors EXPS in ab.js (first variant = control, metric = what the test is judged by).
export const CONTROL = { onb_goal: 'g30', first_step: 'theory', pw_default: 'pass90', pw_nudge: 'off' };
export const METRIC = { onb_goal: 'ret7', first_step: 'lesson3', pw_default: 'pro', pw_nudge: 'pro', _: null };

// Two-proportion z-test (control a/n vs variant b/m), plus how many people per variant a reliable answer needs.
export function compare(a, n, b, m) {
  const p1 = n ? a / n : 0, p2 = m ? b / m : 0, diff = p2 - p1;
  const p = (a + b) / Math.max(1, n + m), se = Math.sqrt(p * (1 - p) * (1 / Math.max(1, n) + 1 / Math.max(1, m)));
  const z = se ? diff / se : 0, pval = se ? 2 * (1 - phi(Math.abs(z))) : 1;
  const need = sampleSize(p1 || 0.1, 0.2);
  const lift = p1 ? diff / p1 : null;
  const enough = n >= need && m >= need;
  const verdict = !enough ? 'collecting' : pval < 0.05 ? (diff > 0 ? 'better' : 'worse') : 'no_difference';
  return { diff, lift, p: pval, need, enough, verdict };
}
// People per variant to detect a relative change `rel` from baseline p1 (two-sided alpha 0.05, power 80%).
export function sampleSize(p1, rel = 0.2) {
  const p2 = Math.min(0.999, p1 * (1 + rel)), za = 1.959964, zb = 0.841621;
  const pb = (p1 + p2) / 2;
  const n = Math.pow(za * Math.sqrt(2 * pb * (1 - pb)) + zb * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2)), 2) / Math.pow(p2 - p1, 2);
  return Math.ceil(n);
}
function phi(x) { // standard normal CDF (Abramowitz-Stegun 7.1.26)
  const t = 1 / (1 + 0.3275911 * x / Math.SQRT2);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x / 2);
  return 0.5 * (1 + y);
}

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const pct = x => (x * 100).toFixed(1) + '%';
const NAMES = { _: 'Overall funnel', onb_goal: 'Preselected daily goal (30 vs 10 XP)', first_step: 'First topic: theory first vs questions first', pw_default: 'Paywall: Exam Pass preselected vs monthly with free trial', pw_nudge: 'Gentle Pro offers after milestones: off vs on' };
const VERDICT = { collecting: ['Collecting', '#9a9a9a'], better: ['Better', '#76b900'], worse: ['Worse', '#ff5a4f'], no_difference: ['No difference', '#ffc800'] };
function html(r) {
  const sec = r.experiments.map(x => {
    const goals = [...new Set(x.rows.flatMap(row => Object.keys(row.goals)))];
    goals.sort((a, b) => (a === x.metric ? -1 : b === x.metric ? 1 : 0));
    const head = `<tr><th>Variant</th><th>People</th>${goals.map(g => `<th${g === x.metric ? ' class="m"' : ''}>${esc(g)}</th>`).join('')}</tr>`;
    const body = x.rows.map(row => `<tr><td><b>${esc(row.variant)}</b>${row.control ? ' <small>control</small>' : ''}</td><td>${row.n}</td>${goals.map(g => {
      const c = row.goals[g]; if (!c) return '<td>–</td>';
      const v = c.verdict ? VERDICT[c.verdict] : null;
      return `<td${g === x.metric ? ' class="m"' : ''}>${pct(c.rate)} <small>(${c.x})</small>${v ? `<br><small style="color:${v[1]}">${v[0]}${c.lift !== null ? ` ${c.lift >= 0 ? '+' : ''}${(c.lift * 100).toFixed(0)}%` : ''}, p=${c.p.toFixed(3)}${c.enough ? '' : `, ${row.n}/${c.need}`}</small>` : ''}</td>`;
    }).join('')}</tr>`).join('');
    return `<h2>${esc(NAMES[x.experiment] || x.experiment)}</h2>${x.metric ? `<p>Judged by <b>${esc(x.metric)}</b>. Decide only when it says Better, Worse or No difference: looking early and stopping on a lucky day gives false winners.</p>` : ''}<div class="w"><table>${head}${body}</table></div>`;
  }).join('') || '<p>No data yet.</p>';
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>ASG Academy experiments</title>
<style>body{font:15px system-ui,sans-serif;background:#0b0b0b;color:#eee;margin:0;padding:20px;max-width:1100px}h1{margin:0 0 4px}h2{margin:28px 0 6px;color:#ff7a1a}p{color:#aaa;margin:4px 0 10px}.w{overflow:auto}table{border-collapse:collapse;width:100%}th,td{border-bottom:1px solid #262626;padding:8px 10px;text-align:left;vertical-align:top;white-space:nowrap}th{color:#9a9a9a;font-weight:600}.m{background:#1a1208}small{color:#9a9a9a}</style></head>
<body><h1>ASG Academy experiments</h1><p>Counting since ${esc(r.since.slice(0, 10))}. People = devices that entered. Each cell: share of people who reached the goal (count). p &lt; 0.05 and the planned number of people reached = a result you can trust.</p>${sec}</body></html>`;
}
