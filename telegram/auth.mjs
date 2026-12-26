// Telegram Mini App initData check: HMAC-SHA256 with the bot token, as Telegram documents it.
import { createHmac, timingSafeEqual } from 'node:crypto';

const MAX_AGE_SEC = 86400;

export function verifyInitData(initData, botToken, { now = Date.now(), maxAgeSec = MAX_AGE_SEC } = {}) {
  if (!initData || !botToken) return { ok: false, error: 'missing' };
  const params = new URLSearchParams(String(initData));
  const hash = params.get('hash') || '';
  if (!/^[0-9a-f]{64}$/i.test(hash)) return { ok: false, error: 'bad_hash' };
  params.delete('hash');
  const pairs = [...params.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => k + '=' + v);
  const secret = createHmac('sha256', 'WebAppData').update(botToken).digest();
  const calc = createHmac('sha256', secret).update(pairs.join('\n')).digest('hex');
  const a = Buffer.from(calc, 'hex'), b = Buffer.from(hash, 'hex');
  if (a.length !== b.length || !timingSafeEqual(a, b)) return { ok: false, error: 'bad_hash' };
  const authDate = Number(params.get('auth_date') || 0);
  if (!authDate || Math.abs(now / 1000 - authDate) > maxAgeSec) return { ok: false, error: 'expired' };
  let user = null;
  try { user = JSON.parse(params.get('user') || 'null'); } catch (e) { user = null; }
  if (!user || typeof user.id !== 'number') return { ok: false, error: 'no_user' };
  return { ok: true, user, authDate, queryId: params.get('query_id') || '', startParam: params.get('start_param') || '' };
}

export function signInitData(fields, botToken) {
  const params = new URLSearchParams(fields);
  params.delete('hash');
  const pairs = [...params.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => k + '=' + v);
  const secret = createHmac('sha256', 'WebAppData').update(botToken).digest();
  const hash = createHmac('sha256', secret).update(pairs.join('\n')).digest('hex');
  params.set('hash', hash);
  return params.toString();
}
