// Aggregate page views for learn.asgcompute.com. Independent of analytics consent.
// Stores only counts per UTC day and a fixed page group. No visitor identifiers.
import { readFileSync, writeFileSync, mkdirSync, renameSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';

export const GROUPS = ['landing', 'app', 'lessons', 'articles', 'reference', 'guides', 'other'];
const BOT = /bot|crawler|crawling|spider|slurp|facebookexternalhit|preview|headless|lighthouse|phantomjs|selenium|puppeteer|playwright|curl|wget|python|scrapy|httpclient|axios|node-fetch|undici|go-http|java\/|monitor|uptime/i;
const DAY = 864e5;
const RETAIN = 90;

export function isBot(ua) {
  if (!ua || typeof ua !== 'string') return true;
  // CUBOT is a brand of Android phones.
  return BOT.test(ua.replace(/CUBOT/gi, ''));
}

export function createVisitCounter({ file = null, now = () => Date.now(), log = () => {} } = {}) {
  let days = Object.create(null);
  let timer = null, dirty = false, writable = true;
  if (file && existsSync(file)) {
    try {
      const saved = JSON.parse(readFileSync(file, 'utf8'));
      for (const [day, groups] of Object.entries(saved.days || {})) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !groups || typeof groups !== 'object') continue;
        for (const g of GROUPS) {
          const n = groups[g];
          if (Number.isSafeInteger(n) && n > 0) (days[day] ||= Object.create(null))[g] = n;
        }
      }
    } catch {
      writable = false;
      log('visit counter: could not read saved counts; keeping new counts in memory');
    }
  }

  function prune() {
    const cutoff = new Date(now() - (RETAIN - 1) * DAY).toISOString().slice(0, 10);
    for (const day of Object.keys(days)) if (day < cutoff) { delete days[day]; }
  }

  function flush() {
    if (timer) { clearTimeout(timer); timer = null; }
    if (!dirty || !file || !writable) return;
    try {
      prune();
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file + '.tmp', JSON.stringify({ days }), { mode: 0o600 });
      renameSync(file + '.tmp', file);
      dirty = false;
    } catch {
      log('visit counter: could not save counts');
    }
  }

  function record(group) {
    const day = new Date(now()).toISOString().slice(0, 10);
    const d = days[day] ||= Object.create(null);
    d[group] = (d[group] || 0) + 1;
    dirty = true;
    if (file && !timer) {
      timer = setTimeout(flush, 1000);
      timer.unref();
    }
  }

  function report() {
    prune();
    const totals = Object.fromEntries(GROUPS.map(g => [g, 0]));
    const out = {};
    let total = 0;
    for (const day of Object.keys(days).sort().reverse()) {
      out[day] = { ...days[day] };
      for (const g of GROUPS) { const n = days[day][g] || 0; totals[g] += n; total += n; }
    }
    return {
      label: 'Counted without cookies, including visitors who declined analytics',
      bots: 'excluded',
      timezone: 'UTC',
      retention_days: RETAIN,
      total_page_views: total,
      pages: totals,
      days: out
    };
  }

  async function handle(req, res, url) {
    if (url.pathname !== '/api/visit') return false;
    const end = code => { res.writeHead(code, { 'Cache-Control': 'no-store' }); res.end(); return true; };
    const host = String(req.headers.host || '').split(':')[0];
    if (!['learn.asgcompute.com', 'localhost', '127.0.0.1'].includes(host)) { req.resume(); return end(404); }
    if (req.method !== 'POST') { req.resume(); return end(405); }
    const origin = req.headers.origin;
    if (origin) {
      let same = false;
      try { same = new URL(origin).host === String(req.headers.host || ''); } catch {}
      if (!same) { req.resume(); return end(403); }
    }
    if (url.search) { req.resume(); return end(400); }
    if (isBot(req.headers['user-agent'])) { req.resume(); return end(204); }

    let raw = '', size = 0;
    try {
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 256) return end(413);
        raw += chunk;
      }
    } catch { return end(400); }
    let body;
    try { body = JSON.parse(raw); } catch { return end(400); }
    if (!body || typeof body !== 'object' || Array.isArray(body) ||
        Object.keys(body).length !== 1 || !GROUPS.includes(body.page)) return end(400);
    record(body.page);
    return end(204);
  }

  return { handle, report, flush };
}
