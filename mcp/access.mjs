// Paid-access hook. Everything is free by default.
// When NCA_ENTITLEMENT_URL is set (remote server only), each locked call asks that URL:
//   GET <url>?token=<bearer>&course=<id>&feature=<content|quiz|mock_exam|progress_sync>  ->  { "ok": true|false, "upgradeUrl"?: "..." }
// Answers are cached for 5 minutes per token, course and feature. The token comes from Authorization: Bearer,
// from ?key= on the connector URL (https://host/mcp?key=...), or from NCA_TOKEN for stdio.
const URL_ = process.env.NCA_ENTITLEMENT_URL || '';
const UPGRADE = process.env.NCA_UPGRADE_URL || 'https://asgcompute.github.io/NCA-AIIO-trainer/';
const cache = new Map();
// Features that never need an account (agreed with the billing service): learning content and quizzes stay free.
const FREE = new Set((process.env.NCA_FREE_FEATURES || 'content,quiz,lesson').split(',').map(x => x.trim()).filter(Boolean));

export async function checkAccess({ course, feature, token }) {
  if (!URL_ || FREE.has(feature)) return { ok: true };
  if (!token) return { ok: false, reason: 'sign_in', upgradeUrl: UPGRADE };
  const key = [token, course, feature].join('|'), hit = cache.get(key);
  if (hit && hit.until > Date.now()) return hit.value;
  let value;
  try {
    const u = new URL(URL_); u.searchParams.set('token', token); u.searchParams.set('course', course || ''); u.searchParams.set('feature', feature);
    const r = await fetch(u, { signal: AbortSignal.timeout(5000) });
    const j = r.ok ? await r.json() : {};
    value = j && j.ok ? { ok: true, plan: j.plan } : { ok: false, reason: (j && j.reason) || 'locked', upgradeUrl: (j && j.upgradeUrl) || UPGRADE };
  } catch (e) {
    // Fail open: a billing outage must not lock a learner out of studying.
    value = { ok: true, degraded: true };
  }
  cache.set(key, { value, until: Date.now() + 5 * 60e3 });
  return value;
}
