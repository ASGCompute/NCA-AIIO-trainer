// Runs the real HTTP handler against an in-memory fake of the Stripe API surface it uses.
// Webhook signatures use the real Stripe SDK, so signature checks are exercised for real.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import Stripe from 'stripe';
import { createApp } from '../src/app.mjs';
import { issueToken, readToken } from '../src/token.mjs';

const SECRET = 'x'.repeat(40);
const WHSEC = 'whsec_test_secret';
const APP = 'https://asgcompute.github.io/NCA-AIIO-trainer/';
const real = new Stripe('sk_test_dummy');

function fakeStripe() {
  const db = { customers: { cus_life: { id: 'cus_life', metadata: {} }, cus_sub: { id: 'cus_sub', metadata: {} }, cus_pass: { id: 'cus_pass', metadata: {} }, cus_gone: { id: 'cus_gone', deleted: true }, cus_team: { id: 'cus_team', metadata: {} } },
    subs: { cus_sub: [{ status: 'active', current_period_end: 2e9, cancel_at_period_end: false }], cus_team: [{ status: 'active', cancel_at_period_end: false, items: { data: [{ quantity: 2, current_period_end: 2e9 }] } }] }, sessions: {}, created: [], calls: 0 };
  const prices = { aiio_pro_monthly: { id: 'price_m', unit_amount: 999, currency: 'usd', recurring: { interval: 'month' } }, aiio_pro_pass90: { id: 'price_p', unit_amount: 2499, currency: 'usd', recurring: null }, aiio_pro_lifetime: { id: 'price_l', unit_amount: 7900, currency: 'usd', recurring: null }, aiio_team_yearly: { id: 'price_t', unit_amount: 14900, currency: 'usd', recurring: { interval: 'year' } } };
  return { db,
    prices: { list: async ({ lookup_keys }) => ({ data: prices[lookup_keys[0]] ? [prices[lookup_keys[0]]] : [] }) },
    customers: { retrieve: async id => { db.calls++; return db.customers[id] || { id, deleted: true }; }, update: async (id, { metadata }) => { Object.assign(db.customers[id].metadata, metadata); return db.customers[id]; } },
    subscriptions: { list: async ({ customer }) => ({ data: db.subs[customer] || [] }) },
    charges: { retrieve: async id => ({ id, customer: 'cus_life' }) },
    checkout: { sessions: {
      create: async p => { db.created.push(p); return { id: 'cs_test_abcdefghijkl', url: 'https://checkout.stripe.com/c/pay/cs_test_abcdefghijkl' }; },
      retrieve: async id => { if (!db.sessions[id]) { const e = new Error('No such session'); e.type = 'StripeInvalidRequestError'; throw e; } return db.sessions[id]; },
    } },
    billingPortal: { sessions: { create: async ({ customer }) => ({ url: 'https://billing.stripe.com/p/session/' + customer }) } },
    webhooks: real.webhooks,
  };
}

async function boot(opts = {}) {
  const stripe = fakeStripe();
  let t = opts.now || Date.now();
  const handle = createApp({ stripe, secret: SECRET, webhookSecret: WHSEC, appUrl: APP, now: () => t, log: {}, trialDays: opts.trialDays });
  const srv = createServer(handle);
  await new Promise(r => srv.listen(0, r));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const call = async (method, path, body, headers = {}) => {
    const r = await fetch(base + path, { method, headers: { origin: 'https://asgcompute.github.io', ...(body && typeof body !== 'string' ? { 'content-type': 'application/json' } : {}), ...headers }, body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body) });
    return { status: r.status, json: await r.json().catch(() => null), headers: r.headers };
  };
  return { stripe, call, close: () => { srv.closeAllConnections(); srv.close(); }, tick: ms => { t += ms; } };
}

test('token round trip and tamper detection', () => {
  const tok = issueToken(SECRET, { customer: 'cus_1', plan: 'lifetime', session: 'cs_test_1' });
  assert.equal(readToken(SECRET, tok).c, 'cus_1');
  const [a, b, c] = tok.split('.');
  const forged = Buffer.from(JSON.stringify({ c: 'cus_2', p: 'lifetime' })).toString('base64url');
  assert.equal(readToken(SECRET, `${a}.${forged}.${c}`), null);
  assert.equal(readToken('y'.repeat(40), tok), null);
  assert.equal(readToken(SECRET, 'garbage'), null);
  assert.throws(() => issueToken('short', { customer: 'c', plan: 'p' }));
});

test('plans and CORS', async () => {
  const s = await boot();
  const r = await s.call('GET', '/plans');
  assert.equal(r.status, 200);
  assert.deepEqual(r.json.plans.map(p => [p.id, p.amount]), [['monthly', 999], ['pass90', 2499], ['lifetime', 7900], ['team', 14900]]);
  assert.equal(r.headers.get('access-control-allow-origin'), 'https://asgcompute.github.io');
  const evil = await s.call('GET', '/plans', undefined, { origin: 'https://evil.example' });
  assert.equal(evil.headers.get('access-control-allow-origin'), null);
  s.close();
});

test('checkout builds the right Stripe session', async () => {
  const s = await boot();
  assert.equal((await s.call('POST', '/checkout', { plan: 'nope' })).status, 400);
  const sub = await s.call('POST', '/checkout', { plan: 'monthly', lang: 'ru', course: 'amad' });
  assert.equal(sub.status, 200);
  assert.match(sub.json.url, /^https:\/\/checkout\.stripe\.com\//);
  const p = s.stripe.db.created[0];
  assert.equal(p.mode, 'subscription'); assert.equal(p.locale, 'ru'); assert.equal(p.metadata.course, 'amad');
  assert.equal(p.success_url, 'https://asgcompute.github.io/NCA-AIIO-trainer/?pro_session={CHECKOUT_SESSION_ID}#pro');
  await s.call('POST', '/checkout', { plan: 'lifetime', lang: 'xx' });
  const q = s.stripe.db.created[1];
  assert.equal(q.mode, 'payment'); assert.equal(q.customer_creation, 'always'); assert.equal(q.locale, 'auto');
  s.close();
});

test('free trial: monthly checkout gets a card-required trial; entitlement reports it', async () => {
  const s = await boot();
  const plans = (await s.call('GET', '/plans')).json.plans;
  assert.equal(plans.find(p => p.id === 'monthly').trial, 7);
  assert.equal(plans.find(p => p.id === 'pass90').trial, null);
  await s.call('POST', '/checkout', { plan: 'monthly' });
  const p = s.stripe.db.created[0];
  assert.equal(p.subscription_data.trial_period_days, 7);
  assert.equal(p.subscription_data.trial_settings.end_behavior.missing_payment_method, 'cancel');
  assert.equal(p.payment_method_collection, 'always');
  await s.call('POST', '/checkout', { plan: 'monthly', trial: false });
  assert.equal(s.stripe.db.created[1].subscription_data.trial_period_days, undefined);
  await s.call('POST', '/checkout', { plan: 'team', seats: 3 });
  assert.equal(s.stripe.db.created[2].subscription_data.trial_period_days, undefined);
  s.stripe.db.customers.cus_trial = { id: 'cus_trial', metadata: {} };
  s.stripe.db.subs.cus_trial = [{ status: 'trialing', trial_end: 1.9e9, current_period_end: 1.9e9, cancel_at_period_end: false }];
  const tok = issueToken(SECRET, { customer: 'cus_trial', plan: 'monthly', session: 'cs_test_t' });
  const e = (await s.call('GET', '/entitlement?feature=mock_exam', undefined, { authorization: 'Bearer ' + tok })).json;
  assert.equal(e.ok, true); assert.equal(e.trial, true); assert.equal(e.until, 1.9e9);
  s.close();
  const off = await boot({ trialDays: 0 });
  assert.equal((await off.call('GET', '/plans')).json.plans.find(p => p.id === 'monthly').trial, null);
  await off.call('POST', '/checkout', { plan: 'monthly' });
  assert.equal(off.stripe.db.created[0].subscription_data.trial_period_days, undefined);
  off.close();
});

test('claim: unpaid refused, paid returns a working token', async () => {
  const s = await boot();
  s.stripe.db.sessions.cs_test_unpaid0001 = { id: 'cs_test_unpaid0001', status: 'open', payment_status: 'unpaid', metadata: { plan: 'lifetime' }, customer: 'cus_life' };
  s.stripe.db.sessions.cs_test_paid000001 = { id: 'cs_test_paid000001', status: 'complete', payment_status: 'paid', created: 1.7e9, metadata: { plan: 'lifetime' }, customer: 'cus_life', customer_details: { email: 'a@b.c' } };
  assert.equal((await s.call('GET', '/claim?session_id=bad')).status, 400);
  assert.equal((await s.call('GET', '/claim?session_id=cs_test_unpaid0001')).status, 402);
  assert.equal((await s.call('GET', '/claim?session_id=cs_test_missing001')).status, 502);
  const ok = await s.call('GET', '/claim?session_id=cs_test_paid000001');
  assert.equal(ok.status, 200); assert.equal(ok.json.pro, true); assert.equal(ok.json.plan, 'lifetime');
  const e = await s.call('GET', `/entitlement?feature=mock_exam&token=${ok.json.token}`);
  assert.equal(e.json.ok, true);
  s.close();
});

test('entitlement rules per plan', async () => {
  const now = 1.8e9 * 1000;
  const s = await boot({ now });
  const tok = (c, p, u) => issueToken(SECRET, { customer: c, plan: p, session: 'cs_test_x', until: u });
  const ent = async (token, feature = 'mock_exam') => (await s.call('GET', `/entitlement?feature=${feature}&course=aiio`, undefined, token ? { authorization: 'Bearer ' + token } : {})).json;

  assert.equal((await ent(null, 'content')).ok, true);
  const none = await ent(null);
  assert.equal(none.ok, false); assert.equal(none.reason, 'no_token'); assert.equal(none.upgradeUrl, APP + '#pro');
  assert.equal((await ent('aiio1.AAAA.BBBB')).reason, 'invalid_token');
  assert.equal((await ent(tok('cus_life', 'lifetime'))).ok, true);
  assert.equal((await ent(tok('cus_sub', 'monthly'))).ok, true);
  assert.equal((await ent(tok('cus_pass', 'pass90', now / 1000 + 3600))).ok, true);
  const exp = await ent(tok('cus_pass', 'pass90', now / 1000 - 1));
  assert.equal(exp.ok, false); assert.equal(exp.reason, 'pass_expired');
  assert.equal((await ent(tok('cus_gone', 'lifetime'))).reason, 'customer_deleted');

  // Subscription ends: cached for 5 minutes, then free.
  s.stripe.db.subs.cus_sub[0].status = 'canceled';
  assert.equal((await ent(tok('cus_sub', 'monthly'))).ok, true);
  s.tick(5 * 60 * 1000 + 1);
  const ended = await ent(tok('cus_sub', 'monthly'));
  assert.equal(ended.ok, false); assert.equal(ended.reason, 'subscription_ended');
  s.close();
});

test('webhooks: bad signature refused; refund revokes lifetime', async () => {
  const s = await boot();
  const send = async ev => {
    const payload = JSON.stringify(ev);
    const sig = real.webhooks.generateTestHeaderString({ payload, secret: WHSEC });
    return s.call('POST', '/webhook', payload, { 'stripe-signature': sig, 'content-type': 'application/json' });
  };
  assert.equal((await s.call('POST', '/webhook', '{"type":"x"}', { 'stripe-signature': 't=1,v1=bad' })).status, 400);

  const done = await send({ id: 'evt_1', type: 'checkout.session.completed', data: { object: { id: 'cs_test_1', customer: 'cus_life', created: 1.7e9, metadata: { plan: 'pass90' } } } });
  assert.equal(done.status, 200);
  assert.equal(s.stripe.db.customers.cus_life.metadata.aiio_plan, 'pass90');
  assert.equal(s.stripe.db.customers.cus_life.metadata.aiio_until, String(1.7e9 + 90 * 86400));

  const t = issueToken(SECRET, { customer: 'cus_life', plan: 'lifetime', session: 'cs_test_1' });
  assert.equal((await s.call('GET', `/entitlement?feature=mock_exam&token=${t}`)).json.ok, true);
  await send({ id: 'evt_2', type: 'charge.refunded', data: { object: { id: 'ch_1', customer: 'cus_life', refunded: true } } });
  const after = (await s.call('GET', `/entitlement?feature=mock_exam&token=${t}`)).json;
  assert.equal(after.ok, false); assert.equal(after.reason, 'refunded');
  s.close();
});

test('portal needs a valid token', async () => {
  const s = await boot();
  assert.equal((await s.call('POST', '/portal', { token: 'nope' })).status, 401);
  const t = issueToken(SECRET, { customer: 'cus_sub', plan: 'monthly', session: 'cs_test_1' });
  const r = await s.call('POST', '/portal', { token: t });
  assert.equal(r.status, 200); assert.match(r.json.url, /cus_sub$/);
  assert.equal((await s.call('POST', '/portal', '{bad json', { 'content-type': 'application/json' })).status, 400);
  s.close();
});

test('teams: checkout seats, admin key, issue and revoke member keys', async () => {
  const s = await boot();
  await s.call('POST', '/checkout', { plan: 'team', seats: 9999 });
  const p = s.stripe.db.created[0];
  assert.equal(p.mode, 'subscription'); assert.equal(p.line_items[0].quantity, 500);
  assert.deepEqual(p.line_items[0].adjustable_quantity, { enabled: true, minimum: 2, maximum: 500 });
  await s.call('POST', '/checkout', { plan: 'team' });
  assert.equal(s.stripe.db.created[1].line_items[0].quantity, 2);

  s.stripe.db.sessions.cs_test_team000001 = { id: 'cs_test_team000001', status: 'complete', payment_status: 'paid', created: 1.7e9, metadata: { plan: 'team' }, customer: 'cus_team' };
  const c = await s.call('GET', '/claim?session_id=cs_test_team000001');
  assert.equal(c.json.role, 'admin'); assert.equal(c.json.seats, 2);
  const admin = c.json.token;
  const ent = async tok => (await s.call('GET', '/entitlement?feature=mock_exam', undefined, { authorization: 'Bearer ' + tok })).json;
  assert.equal((await ent(admin)).role, 'admin');

  const lifetime = issueToken(SECRET, { customer: 'cus_life', plan: 'lifetime', session: 'cs_test_1' });
  assert.equal((await s.call('POST', '/team', { token: lifetime })).status, 401);

  const a = await s.call('POST', '/team/seat', { token: admin, label: 'Ivan <b>' });
  assert.equal(a.status, 200); assert.equal(a.json.seat, 1); assert.equal(a.json.label, 'Ivan b'); assert.equal(a.json.used, 1);
  const b = await s.call('POST', '/team/seat', { token: admin, label: 'Maria' });
  assert.equal(b.json.used, 2);
  assert.equal((await s.call('POST', '/team/seat', { token: admin })).status, 409);
  const m1 = await ent(a.json.token);
  assert.equal(m1.ok, true); assert.equal(m1.role, 'member');

  const r = await s.call('POST', '/team/revoke', { token: admin, seat: 1 });
  assert.equal(r.json.used, 1); assert.deepEqual(r.json.revoked, [1]);
  const gone = await ent(a.json.token);
  assert.equal(gone.ok, false); assert.equal(gone.reason, 'seat_revoked');
  assert.equal((await ent(b.json.token)).ok, true);
  const c3 = await s.call('POST', '/team/seat', { token: admin, label: 'Oleg' });
  assert.equal(c3.json.seat, 3);
  assert.equal((await s.call('POST', '/team/revoke', { token: admin, seat: 99 })).status, 400);
  const view = await s.call('POST', '/team', { token: admin });
  assert.deepEqual([view.json.seats, view.json.used, view.json.issued], [2, 2, 3]);

  s.stripe.db.subs.cus_team[0].status = 'canceled';
  assert.equal((await s.call('POST', '/team/seat', { token: admin })).status, 402);
  s.close();
});
