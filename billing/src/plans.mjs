// Plans sold in the app (ASG Academy). Prices live in Stripe and are found by lookup_key, so changing a price
// is a Stripe dashboard change (new price with the same lookup_key + "transfer lookup key"), not a deploy.
// Amounts here are only the defaults that scripts/setup-stripe.mjs creates.
export const PLANS = {
  monthly: {
    lookupKey: 'aiio_pro_monthly',
    mode: 'subscription',
    amount: 999, currency: 'usd', interval: 'month',
    // Free trial before the first charge (card required, Stripe emails a reminder before it ends).
    // TRIAL_DAYS on the server overrides it; 0 turns the trial off.
    trialDays: 7,
    name: 'ASG Academy Pro',
  },
  pass90: {
    lookupKey: 'aiio_pro_pass90',
    mode: 'payment',
    amount: 2499, currency: 'usd', days: 90,
    name: 'ASG Academy Exam Pass (90 days)',
  },
  lifetime: {
    lookupKey: 'aiio_pro_lifetime',
    mode: 'payment',
    amount: 7900, currency: 'usd',
    name: 'ASG Academy Pro Lifetime',
  },
  // Companies: one subscription, quantity = seats. The buyer gets an admin key and hands out member keys.
  team: {
    lookupKey: 'aiio_team_yearly',
    mode: 'subscription',
    amount: 14900, currency: 'usd', interval: 'year',
    seats: { min: 2, max: 500 },
    name: 'ASG Academy Teams',
  },
};

// What a free user may do. Everything else needs Pro. The same rule serves the app, the MCP server and sync.
// "content" and "quiz" stay free: the question banks are public in the repository anyway.
export const FREE_FEATURES = new Set(['content', 'quiz', 'lesson']);
export const FEATURES = ['content', 'quiz', 'lesson', 'mock_exam', 'unlimited_hearts', 'progress_sync', 'agent_pack', 'all_courses'];

export const isPlan = p => Object.prototype.hasOwnProperty.call(PLANS, p);
