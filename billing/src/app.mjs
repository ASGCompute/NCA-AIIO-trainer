// HTTP handler for ASG Academy billing. No database: Stripe customers carry the license state
// (metadata aiio_plan / aiio_until / aiio_revoked) and the app keeps a signed license token.
import { PLANS, FREE_FEATURES, FEATURES, isPlan } from './plans.mjs';
import { issueToken, readToken } from './token.mjs';

const LANGS = new Set(['en', 'ru', 'es', 'vi', 'pt', 'ar', 'id']);
const COURSES = /^[a-z0-9-]{2,24}$/;
const CACHE_MS = 5 * 60 * 1000;

export function createApp({ stripe, secret, webhookSecret, appUrl, origins = [], now = () => Date.now(), log = console, ab = null, trialDays }) {
  if (!stripe) throw new Error('stripe client required');
  if (!secret || secret.length < 32) throw new Error('LICENSE_SECRET must be at least 32 characters');
  // Both public Academy origins are always allowed, whatever APP_URL is set to on Fly.
  const allowed = new Set([new URL(appUrl).origin, 'https://learn.asgcompute.com', 'https://asgcompute.github.io', ...origins]);
  const cache = new Map(); // customer id -> Map(plan:until -> { at, pro, plan, until, reason })
  const priceCache = new Map(); // lookup key -> price
  const upgradeUrl = appUrl.replace(/#.*$/, '') + '#pro';
  const TRIAL = Math.max(0, Math.min(30, Math.floor(trialDays ?? PLANS.monthly.trialDays ?? 0) || 0));
  const trialOf = id => (id === 'monthly' ? TRIAL : 0);

  async function price(plan) {
    const key = PLANS[plan].lookupKey;
    const hit = priceCache.get(key);
    if (hit && now() - hit.at < CACHE_MS) return hit.price;
    const list = await stripe.prices.list({ lookup_keys: [key], active: true, limit: 1 });
    const p = list.data[0];
    if (!p) throw httpError(503, 'price_missing', `No active Stripe price with lookup_key ${key}. Run npm run setup-stripe.`);
    priceCache.set(key, { at: now(), price: p });
    return p;
  }

  async function liveSub(customer) {
    const subs = await stripe.subscriptions.list({ customer, status: 'all', limit: 10 });
    return subs.data.find(s => ['active', 'trialing', 'past_due'].includes(s.status)) || null;
  }
  async function teamAdmin(token) {
    const lic = readToken(secret, token);
    if (!lic || lic.p !== 'team' || lic.r !== 'admin') throw httpError(401, 'invalid_token', 'Not a team admin key');
    const [cust, sub] = await Promise.all([stripe.customers.retrieve(lic.c), liveSub(lic.c)]);
    if (!cust || cust.deleted || !sub) throw httpError(402, 'subscription_ended', 'The team subscription is not active');
    const issued = Number(cust.metadata && cust.metadata.aiio_team_issued) || 0;
    const revoked = revokedSeats(cust);
    return { lic, cust, sub, issued, revoked, seats: seatCount(sub), used: issued - revoked.length };
  }
  const teamView = t => ({ seats: t.seats, used: t.used, issued: t.issued, revoked: t.revoked, until: periodEnd(t.sub), renews: !t.sub.cancel_at_period_end });

  // Is this customer Pro right now? Cached for 5 minutes per customer.
  async function status(lic) {
    // Keyed by customer, then by plan + pass end, so two tokens of one customer never share an answer.
    const key = `${lic.p}:${lic.u || ''}:${lic.r || ''}:${lic.n || ''}`;
    const per = cache.get(lic.c) || new Map();
    const hit = per.get(key);
    if (hit && now() - hit.at < CACHE_MS) return hit;
    let out;
    const cust = await stripe.customers.retrieve(lic.c);
    if (!cust || cust.deleted) out = { pro: false, reason: 'customer_deleted' };
    else if (cust.metadata && cust.metadata.aiio_revoked === '1') out = { pro: false, reason: 'refunded' };
    else if (lic.p === 'monthly') {
      const live = await liveSub(lic.c);
      out = live ? { pro: true, until: live.status === 'trialing' && live.trial_end ? live.trial_end : periodEnd(live), renews: !live.cancel_at_period_end, trial: live.status === 'trialing' || undefined }
        : { pro: false, reason: 'subscription_ended' };
    } else if (lic.p === 'team') {
      const sub = await liveSub(lic.c);
      const revoked = revokedSeats(cust);
      if (!sub) out = { pro: false, reason: 'subscription_ended' };
      else if (lic.r !== 'admin' && (!lic.n || revoked.includes(lic.n))) out = { pro: false, reason: 'seat_revoked' };
      else out = { pro: true, until: periodEnd(sub), renews: !sub.cancel_at_period_end, seats: seatCount(sub), role: lic.r === 'admin' ? 'admin' : 'member' };
    } else if (lic.p === 'pass90') {
      out = lic.u * 1000 > now() ? { pro: true, until: lic.u } : { pro: false, reason: 'pass_expired', until: lic.u };
    } else if (lic.p === 'lifetime') out = { pro: true, until: null };
    else out = { pro: false, reason: 'unknown_plan' };
    out.plan = lic.p; out.at = now();
    per.set(key, out); cache.set(lic.c, per);
    return out;
  }

  const routes = {
    'GET /health': async () => ({ ok: true }),

    'GET /plans': async () => {
      const plans = [];
      for (const id of Object.keys(PLANS)) {
        try {
          const p = await price(id);
          plans.push({ id, amount: p.unit_amount, currency: p.currency, interval: p.recurring ? p.recurring.interval : null, days: PLANS[id].days || null, trial: trialOf(id) || null });
        } catch (e) { if (e.status !== 503) throw e; }
      }
      return { plans, free: [...FREE_FEATURES], features: FEATURES };
    },

    'POST /checkout': async ({ body }) => {
      const plan = body.plan;
      if (!isPlan(plan)) throw httpError(400, 'bad_plan', 'Unknown plan');
      const lang = LANGS.has(body.lang) ? body.lang : 'en';
      const course = COURSES.test(body.course || '') ? body.course : 'aiio';
      const p = await price(plan);
      const base = appUrl.replace(/[#?].*$/, '');
      const sp = PLANS[plan].seats;
      const qty = sp ? Math.min(sp.max, Math.max(sp.min, Math.floor(Number(body.seats) || sp.min))) : 1;
      const params = {
        mode: PLANS[plan].mode,
        line_items: [{ price: p.id, quantity: qty, ...(sp ? { adjustable_quantity: { enabled: true, minimum: sp.min, maximum: sp.max } } : {}) }],
        success_url: `${base}?pro_session={CHECKOUT_SESSION_ID}#pro`,
        cancel_url: `${base}#pro`,
        locale: lang === 'en' ? 'auto' : lang,
        allow_promotion_codes: true,
        client_reference_id: course,
        metadata: { plan, course, app: 'aiio-path' },
      };
      if (PLANS[plan].mode === 'payment') {
        params.customer_creation = 'always';
        params.invoice_creation = { enabled: true };
        params.payment_intent_data = { metadata: { plan, app: 'aiio-path' } };
      } else {
        params.subscription_data = { metadata: { plan, app: 'aiio-path' } };
        // Free trial: the card is taken now and charged when the trial ends, unless the learner cancels first.
        // Without a saved card the subscription is cancelled, never left unpaid.
        const trial = body.trial === false ? 0 : trialOf(plan);
        if (trial) {
          params.subscription_data.trial_period_days = trial;
          params.subscription_data.trial_settings = { end_behavior: { missing_payment_method: 'cancel' } };
          params.payment_method_collection = 'always';
          params.metadata.trial = String(trial);
        }
      }
      const s = await stripe.checkout.sessions.create(params);
      return { url: s.url, id: s.id };
    },

    // After Stripe redirects back: turn a paid Checkout Session into a license token.
    'GET /claim': async ({ query }) => {
      const id = query.get('session_id') || '';
      if (!/^cs_(test|live)_[A-Za-z0-9]{10,}$/.test(id)) throw httpError(400, 'bad_session', 'Bad session id');
      const s = await stripe.checkout.sessions.retrieve(id);
      if (!s || s.status !== 'complete' || !['paid', 'no_payment_required'].includes(s.payment_status)) throw httpError(402, 'not_paid', 'Payment is not complete yet');
      const plan = s.metadata && s.metadata.plan;
      const customer = typeof s.customer === 'string' ? s.customer : s.customer && s.customer.id;
      if (!isPlan(plan) || !customer) throw httpError(409, 'bad_session', 'This checkout was not made by ASG Academy');
      const until = PLANS[plan].days ? s.created + PLANS[plan].days * 86400 : undefined;
      const role = plan === 'team' ? 'admin' : undefined;
      const token = issueToken(secret, { customer, plan, session: s.id, until, role });
      cache.delete(customer);
      const st = await status({ c: customer, p: plan, u: until, r: role });
      return { token, plan, role: role || null, pro: st.pro, until: st.until || null, trial: !!st.trial, renews: st.renews ?? null, seats: st.seats || null, email: s.customer_details ? s.customer_details.email : null };
    },

    // The single access rule, shared by the app, the MCP server (NCA_ENTITLEMENT_URL) and progress sync.
    'GET /entitlement': async ({ query, headers }) => {
      const token = query.get('token') || bearer(headers);
      const feature = query.get('feature') || 'content';
      const course = query.get('course') || 'aiio';
      if (FREE_FEATURES.has(feature)) {
        const lic = token ? readToken(secret, token) : null;
        const st = lic ? await status(lic).catch(() => null) : null;
        return { ok: true, plan: st && st.pro ? st.plan : 'free', feature, course };
      }
      if (!token) return { ok: false, plan: 'free', reason: 'no_token', feature, course, upgradeUrl };
      const lic = readToken(secret, token);
      if (!lic) return { ok: false, plan: 'free', reason: 'invalid_token', feature, course, upgradeUrl };
      const st = await status(lic);
      return st.pro ? { ok: true, plan: st.plan, role: st.role, until: st.until || null, renews: st.renews, trial: !!st.trial, feature, course }
        : { ok: false, plan: 'free', reason: st.reason, until: st.until || null, feature, course, upgradeUrl };
    },

    // Manage or cancel a subscription, download invoices.
    'POST /portal': async ({ body }) => {
      const lic = readToken(secret, body.token);
      if (!lic) throw httpError(401, 'invalid_token', 'Bad license key');
      const s = await stripe.billingPortal.sessions.create({ customer: lic.c, return_url: appUrl.replace(/#.*$/, '') + '#pro' });
      return { url: s.url };
    },

    // Team admin: see seats, hand out a key to an employee, take one back.
    'POST /team': async ({ body }) => teamView(await teamAdmin(body.token)),

    'POST /team/seat': async ({ body }) => {
      const t = await teamAdmin(body.token);
      if (t.used >= t.seats) throw httpError(409, 'seats_full', 'All seats are in use. Add seats in the billing portal or revoke a key.');
      const label = String(body.label || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 40);
      const seat = t.issued + 1;
      await stripe.customers.update(t.lic.c, { metadata: { aiio_team_issued: String(seat) } });
      cache.delete(t.lic.c);
      const token = issueToken(secret, { customer: t.lic.c, plan: 'team', session: t.lic.s, seat, label: label || undefined });
      return { token, seat, label, ...teamView({ ...t, issued: seat, used: t.used + 1 }) };
    },

    'POST /team/revoke': async ({ body }) => {
      const t = await teamAdmin(body.token);
      const seat = Math.floor(Number(body.seat));
      if (!(seat >= 1 && seat <= t.issued)) throw httpError(400, 'bad_seat', 'Unknown seat');
      if (!t.revoked.includes(seat)) {
        const revoked = [...t.revoked, seat].sort((a, b) => a - b);
        const str = revoked.join(',');
        if (str.length > 500) throw httpError(409, 'too_many_revoked', 'Too many revoked keys; contact support');
        await stripe.customers.update(t.lic.c, { metadata: { aiio_team_revoked: str } });
        cache.delete(t.lic.c);
        return teamView({ ...t, revoked, used: t.used - 1 });
      }
      return teamView(t);
    },

    'POST /webhook': async ({ raw, headers }) => {
      let ev;
      try { ev = stripe.webhooks.constructEvent(raw, headers['stripe-signature'], webhookSecret); }
      catch { throw httpError(400, 'bad_signature', 'Bad signature'); }
      const o = ev.data.object;
      if (ev.type === 'checkout.session.completed' && o.metadata && isPlan(o.metadata.plan) && o.customer) {
        const plan = o.metadata.plan;
        const until = PLANS[plan].days ? String(o.created + PLANS[plan].days * 86400) : '';
        await stripe.customers.update(o.customer, { metadata: { aiio_plan: plan, aiio_until: until, aiio_session: o.id, aiio_revoked: '' } });
        cache.delete(o.customer);
      } else if ((ev.type === 'charge.refunded' && o.refunded) || ev.type === 'charge.dispute.created') {
        const customer = o.customer || (o.charge && typeof o.charge === 'object' ? o.charge.customer : null);
        const cid = customer || (ev.type === 'charge.dispute.created' && typeof o.charge === 'string' ? (await stripe.charges.retrieve(o.charge)).customer : null);
        if (cid) { await stripe.customers.update(cid, { metadata: { aiio_revoked: '1' } }); cache.delete(cid); }
      } else if (ev.type.startsWith('customer.subscription.') && o.customer) {
        cache.delete(o.customer);
      }
      log.info && log.info(`webhook ${ev.type}`);
      return { received: true };
    },
  };

  return async function handle(req, res) {
    const url = new URL(req.url, 'http://x');
    const origin = req.headers.origin;
    const cors = origin && allowed.has(origin) ? { 'access-control-allow-origin': origin, vary: 'Origin' } : {};
    if (req.method === 'OPTIONS') {
      res.writeHead(204, { ...cors, 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'content-type, authorization', 'access-control-max-age': '86400' });
      return res.end();
    }
    const path = `${req.method} ${url.pathname.replace(/\/+$/, '') || '/'}`;
    const route = routes[path] || (ab && ab.routes[path]);
    const send = (code, obj) => { res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...cors }); res.end(JSON.stringify(obj)); };
    if (!route) return send(404, { error: 'not_found' });
    try {
      const raw = req.method === 'POST' ? await readBody(req) : Buffer.alloc(0);
      let body = {};
      if (raw.length && url.pathname !== '/webhook') {
        try { body = JSON.parse(raw.toString('utf8')) || {}; } catch { return send(400, { error: 'bad_json' }); }
      }
      const out = await route({ query: url.searchParams, headers: req.headers, body, raw });
      if (out && out.__html) { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' }); return res.end(out.__html); }
      send(200, out);
    } catch (e) {
      if (e.status && e.code) return send(e.status, { error: e.code, message: e.message });
      if (e.type && String(e.type).startsWith('Stripe')) { log.error && log.error('stripe', e.message); return send(502, { error: 'stripe_error' }); }
      log.error && log.error(e); send(500, { error: 'server_error' });
    }
  };
}

function periodEnd(sub) { return sub.current_period_end || (sub.items && sub.items.data[0] && sub.items.data[0].current_period_end) || null; }
function seatCount(sub) { return (sub.items && sub.items.data[0] && sub.items.data[0].quantity) || sub.quantity || 1; }
function revokedSeats(cust) { return String((cust.metadata && cust.metadata.aiio_team_revoked) || '').split(',').map(Number).filter(n => n > 0); }
function bearer(h) { const m = /^Bearer\s+(\S+)$/i.exec(h.authorization || ''); return m ? m[1] : ''; }
function httpError(status, code, message) { return Object.assign(new Error(message), { status, code }); }
function readBody(req, limit = 64 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = []; let n = 0;
    req.on('data', c => { n += c.length; if (n > limit) { reject(httpError(413, 'too_large', 'Body too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
