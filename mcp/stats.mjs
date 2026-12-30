// Read-only aggregate stats for ASG Academy accounts. No emails, ids or other personal data leave this function.
// GET /admin/stats, key via "Authorization: Bearer <STATS_ADMIN_KEY>" or "?key=<STATS_ADMIN_KEY>".
// Not configured (STATS_ADMIN_KEY empty) -> 503. Wrong or missing key -> 401.
import { createHash, timingSafeEqual } from 'node:crypto';

const DAY = 864e5;
const sha = s => createHash('sha256').update(String(s)).digest();

export function keyMatches(given, expected) {
  if (!given || !expected) return false;
  return timingSafeEqual(sha(given), sha(expected));
}

export function computeAccountStats(users, now = Date.now()) {
  const list = Object.values(users || {});
  const out = { total_users: list.length, active_7d: 0, active_30d: 0, signups_by_via: {}, courses_started: 0, users_with_course: 0, mock_exams_taken: 0, users_with_mock_exam: 0 };
  for (const u of list) {
    const last = Math.max(Number(u.seen) || 0, Number(u.synced) || 0, Number(u.created) || 0);
    if (last >= now - 7 * DAY) out.active_7d++;
    if (last >= now - 30 * DAY) out.active_30d++;
    for (const v of Array.isArray(u.via) ? u.via : []) { const k = String(v).slice(0, 20); out.signups_by_via[k] = (out.signups_by_via[k] || 0) + 1; }
    const courses = (u.st && u.st.courses) || {};
    const ids = Object.keys(courses);
    if (ids.length) out.users_with_course++;
    out.courses_started += ids.length;
    let exams = 0;
    for (const id of ids) {
      const cs = courses[id] || {};
      const a = Array.isArray(cs.exams) ? cs.exams.length : 0;
      const b = cs.app && Array.isArray(cs.app.exams) ? cs.app.exams.length : 0;
      exams += Math.max(a, b);
    }
    out.mock_exams_taken += exams;
    if (exams) out.users_with_mock_exam++;
  }
  for (const k of ['google', 'email']) if (!(k in out.signups_by_via)) out.signups_by_via[k] = 0;
  return out;
}

// Returns true when the request was handled.
export function adminStats(req, res, url, { users, adminKey = process.env.STATS_ADMIN_KEY || '', now = Date.now(), visits = null }) {
  if (url.pathname !== '/admin/stats') return false;
  const send = (code, body) => { res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' }); res.end(JSON.stringify(body)); };
  if (req.method !== 'GET' && req.method !== 'HEAD') { send(405, { error: 'method_not_allowed' }); return true; }
  if (!adminKey) { send(503, { error: 'stats_not_configured' }); return true; }
  const m = /^Bearer\s+(\S+)$/i.exec(req.headers.authorization || '');
  const given = m ? m[1] : (url.searchParams.get('key') || '');
  if (!keyMatches(given, adminKey)) { send(401, { error: 'unauthorized' }); return true; }
  send(200, { ok: true, generated_at: new Date(now).toISOString(), ...computeAccountStats(users, now), ...(visits ? { cookieless_visits: visits.report() } : {}) });
  return true;
}
