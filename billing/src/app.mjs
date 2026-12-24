// HTTP handler for AIIO Path billing. No database: Stripe customers carry the license state
// (metadata aiio_plan / aiio_until / aiio_revoked) and the app keeps a signed license token.
import { PLANS, FREE_FEATURES, FEATURES, isPlan } from './plans.mjs';
import { issueToken, readToken } from './token.mjs';

const LANGS = new Set(['en', 'ru', 'es']);
const COURSES = /^[a-z0-9-]{2,24}$/;
const CACHE_MS = 5 * 60 * 1000;

export function createApp({ stripe, secret, webhookSecret, appUrl, origins = [], now = () => Date.now(), log = console }) {
  if (!stripe) throw new Error('stripe client required');
  if (!secret || secret.length < 32) throw new Error('LICENSE_SECRET must be at least 32 characters');
  const allowed = new Set([new URL(appUrl).origin, ...origins]);
  const cache = new Map(); // customer id -> Map(plan:until -> { at, pro, plan, until, reason })
  const priceCache = new Map(); // lookup key -> price
  const upgradeUrl = appUrl.replace(/#.*$/, '') + '#pro';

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

  // Is this customer Pro right now? Cached for 5 minutes per customer.
  async function status(lic) {
    // Keyed by customer, then by plan + pass end, so two tokens of one customer never share an answer.
    const key = `${lic.p}:${lic.u || ''}`;
    const per = cache.get(lic.c) || new Map();
    const hit = per.get(key);
    if (hit && now() - hit.at < CACHE_MS) return hit;
    let out;
    const cust = await stripe.customers.retrieve(lic.c);
    if (!cust || cust.deleted) out = { pro: false, reason: 'customer_deleted' };
    else if (cust.metadata && cust.metadata.aiio_revoked === '1') out = { pro: false, reason: 'refunded' };
    else if (lic.p === 'monthly') {
      const subs = await stripe.subscriptions.list({ customer: lic.c, status: 'all', limit: 10 });
      const live = subs.data.find(s => ['active', 'trialing', 'past_due'].includes(s.status));
      out = live ? { pro: true, until: live.current_period_end || (live.items && live.items.data[0] && live.items.data[0].current_period_end) || null, renews: !live.cancel_at_period_end }
        : { pro: false, reason: 'subscription_ended' };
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
          plans.push({ id, amount: p.unit_amount, currency: p.currency, interval: p.recurring ? p.recurring.interval : null, days: PLANS[id].days || null });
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
      const params = {
        mode: PLANS[plan].mode,
        line_items: [{ price: p.id, quantity: 1 }],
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
      if (!isPlan(plan) || !customer) throw httpError(409, 'bad_session', 'This checkout was not made by AIIO Path');
      const until = PLANS[plan].days ? s.created + PLANS[plan].days * 86400 : undefined;
      const token = issueToken(secret, { customer, plan, session: s.id, until });
      cache.delete(customer);
      const st = await status({ c: customer, p: plan, u: until });
      return { token, plan, pro: st.pro, until: st.until || null, email: s.customer_details ? s.customer_details.email : null };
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
      return st.pro ? { ok: true, plan: st.plan, until: st.until || null, renews: st.renews, feature, course }
        : { ok: false, plan: 'free', reason: st.reason, until: st.until || null, feature, course, upgradeUrl };
    },

    // Manage or cancel a subscription, download invoices.
    'POST /portal': async ({ body }) => {
      const lic = readToken(secret, body.token);
      if (!lic) throw httpError(401, 'invalid_token', 'Bad license key');
      const s = await stripe.billingPortal.sessions.create({ customer: lic.c, return_url: appUrl.replace(/#.*$/, '') + '#pro' });
      return { url: s.url };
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
    const route = routes[`${req.method} ${url.pathname.replace(/\/+$/, '') || '/'}`];
    const send = (code, obj) => { res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...cors }); res.end(JSON.stringify(obj)); };
    if (!route) return send(404, { error: 'not_found' });
    try {
      const raw = req.method === 'POST' ? await readBody(req) : Buffer.alloc(0);
      let body = {};
      if (raw.length && url.pathname !== '/webhook') {
        try { body = JSON.parse(raw.toString('utf8')) || {}; } catch { return send(400, { error: 'bad_json' }); }
      }
      send(200, await route({ query: url.searchParams, headers: req.headers, body, raw }));
    } catch (e) {
      if (e.status && e.code) return send(e.status, { error: e.code, message: e.message });
      if (e.type && String(e.type).startsWith('Stripe')) { log.error && log.error('stripe', e.message); return send(502, { error: 'stripe_error' }); }
      log.error && log.error(e); send(500, { error: 'server_error' });
    }
  };
}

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
