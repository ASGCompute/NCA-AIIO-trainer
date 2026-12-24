// License tokens: "aiio1.<payload>.<sig>", payload = base64url JSON, sig = HMAC-SHA256 with LICENSE_SECRET.
// The token only says who paid for what; whether a subscription is still active is asked from Stripe.
import { createHmac, timingSafeEqual } from 'node:crypto';

const b64 = buf => Buffer.from(buf).toString('base64url');
const sign = (secret, data) => createHmac('sha256', secret).update(data).digest('base64url');

export function issueToken(secret, { customer, plan, session, until, role, seat, label }) {
  if (!secret || secret.length < 32) throw new Error('LICENSE_SECRET must be at least 32 characters');
  const payload = { c: customer, p: plan, s: session, iat: Math.floor(Date.now() / 1000) };
  if (until) payload.u = until; // unix seconds, for time-limited passes
  if (role) payload.r = role;    // 'admin' for the buyer of a team plan
  if (seat) payload.n = seat;    // team member seat number
  if (label) payload.l = label;  // team member name, as the admin typed it
  const body = b64(JSON.stringify(payload));
  return `aiio1.${body}.${sign(secret, 'aiio1.' + body)}`;
}

export function readToken(secret, token) {
  if (typeof token !== 'string' || token.length > 1024) return null;
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'aiio1') return null;
  const want = Buffer.from(sign(secret, parts[0] + '.' + parts[1]));
  const got = Buffer.from(parts[2]);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  try {
    const p = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    if (typeof p.c !== 'string' || typeof p.p !== 'string') return null;
    return p;
  } catch { return null; }
}
