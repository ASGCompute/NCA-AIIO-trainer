// Plans sold in the app. Prices live in Stripe and are found by lookup_key, so changing a price
// is a Stripe dashboard change (new price with the same lookup_key + "transfer lookup key"), not a deploy.
// Amounts here are only the defaults that scripts/setup-stripe.mjs creates.
export const PLANS = {
  monthly: {
    lookupKey: 'aiio_pro_monthly',
    mode: 'subscription',
    amount: 999, currency: 'usd', interval: 'month',
    name: 'AIIO Path Pro (monthly)',
  },
  pass90: {
    lookupKey: 'aiio_pro_pass90',
    mode: 'payment',
    amount: 2499, currency: 'usd', days: 90,
    name: 'AIIO Path Exam Pass (90 days)',
  },
  lifetime: {
    lookupKey: 'aiio_pro_lifetime',
    mode: 'payment',
    amount: 7900, currency: 'usd',
    name: 'AIIO Path Pro (lifetime)',
  },
};

// What a free user may do. Everything else needs Pro. The same rule serves the app, the MCP server and sync.
// "content" and "quiz" stay free: the question banks are public in the repository anyway.
export const FREE_FEATURES = new Set(['content', 'quiz', 'lesson']);
export const FEATURES = ['content', 'quiz', 'lesson', 'mock_exam', 'unlimited_hearts', 'progress_sync', 'agent_pack', 'all_courses'];

export const isPlan = p => Object.prototype.hasOwnProperty.call(PLANS, p);
