// Creates the products and prices (by lookup_key) and the webhook endpoint. Safe to run again.
// STRIPE_SECRET_KEY=sk_test_... BILLING_URL=https://aiio-billing.fly.dev node scripts/setup-stripe.mjs
import Stripe from 'stripe';
import { PLANS } from '../src/plans.mjs';

const key = process.env.STRIPE_SECRET_KEY;
if (!key) { console.error('Set STRIPE_SECRET_KEY'); process.exit(1); }
const stripe = new Stripe(key);
console.log(key.startsWith('sk_live') ? 'LIVE mode' : 'test mode');

for (const [id, p] of Object.entries(PLANS)) {
  const have = await stripe.prices.list({ lookup_keys: [p.lookupKey], active: true, limit: 1 });
  if (have.data[0]) { console.log(`${id}: price ${have.data[0].id} exists`); continue; }
  const product = await stripe.products.create({ name: p.name, metadata: { app: 'aiio-path', plan: id } });
  const price = await stripe.prices.create({
    product: product.id, currency: p.currency, unit_amount: p.amount, lookup_key: p.lookupKey,
    ...(p.interval ? { recurring: { interval: p.interval } } : {}),
    metadata: { app: 'aiio-path', plan: id },
  });
  console.log(`${id}: created ${price.id}`);
}

const base = process.env.BILLING_URL;
if (base) {
  const url = base.replace(/\/$/, '') + '/webhook';
  const all = await stripe.webhookEndpoints.list({ limit: 100 });
  if (all.data.some(w => w.url === url)) console.log('webhook exists:', url);
  else {
    const w = await stripe.webhookEndpoints.create({ url, enabled_events: ['checkout.session.completed', 'charge.refunded', 'charge.dispute.created', 'customer.subscription.updated', 'customer.subscription.deleted'] });
    console.log('webhook created:', url, '\nSTRIPE_WEBHOOK_SECRET =', w.secret);
  }
}
