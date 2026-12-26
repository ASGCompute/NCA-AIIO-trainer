// ASG-AF 6.4 · x402 vs MPP: a shared base slab "HTTP 402 · agent pays per request" carrying two towers: x402 (Coinbase, stablecoin,
// facilitator, exact/upto) and MPP (Stripe+Tempo, session, cards + stablecoins, IETF draft); a signpost with the rule of thumb in front.
FIG3D.def('agentic-6-4', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  K.rbox('common', 2.2, 0.08, 0.7, 0.03, { color: 0x2a3440, metalness: 0.4, roughness: 0.45 }, 0, 0.04, -0.2);
  L.card('common', [['HTTP 402 · pay per request · no account', 22, '#e8edf2']], 1.3, 0.07, 0, 0.081, 0.12, null, { rx: -1.4 });
  const tower = (part, x, col, title, rows) => { const H = 0.08;
    rows.forEach((r, i) => { K.rbox(part, 0.7, 0.09, 0.4, 0.015, { color: i === 0 ? col : 0x3a3f46, metalness: 0.4, roughness: 0.4 }, x, H + 0.05 + i * 0.1, -0.25); L.card(part, [[r, 28, i === 0 ? '#ffffff' : '#c9d1da']], 0.66, 0.07, x, H + 0.05 + i * 0.1, -0.049, null, { bg: i === 0 ? '#' + col.toString(16).padStart(6, '0') : '#262b31', edge: '#000000' }); });
    L.card(part, [[title, 48, '#e8edf2']], 0.3, 0.07, x, H + 0.1 + rows.length * 0.1, -0.25); };
  tower('x402', -0.55, 0x2f6fbf, 'x402', ['Coinbase · Cloudflare', 'stablecoins first', 'facilitator verifies', 'exact · upto']);
  tower('mpp', 0.55, 0x635bff, 'MPP', ['Stripe · Tempo', 'session streams', 'cards + stablecoins', 'IETF draft']);
  // signpost
  const RX = 1.3, RZ = 0.45; L.plinth(RX, RZ, 0.3, P, 0xffc233);
  K.cyl('rule', 0.01, 0.4, 'steel', RX, P + 0.2, RZ, null, null, null, 8);
  L.card('rule', [['simple pay-per-call → x402', 26, '#8fc8ff']], 0.42, 0.06, RX - 0.12, P + 0.38, RZ, null, { ry: 0.2 });
  L.card('rule', [['sessions / cards → MPP', 26, '#b9b4ff']], 0.42, 0.06, RX + 0.12, P + 0.3, RZ, null, { ry: -0.2 });
  K.pin('common', [-1.0, 0.15, 0.1]); K.pin('x402', [-0.55, 0.65, -0.25]); K.pin('mpp', [0.55, 0.65, -0.25]); K.pin('rule', [RX + 0.3, P + 0.45, RZ]);
  K.cam('home', [0.2, 1.5, 2.7], [0.2, 0.25, 0.0], { k: 1.0 });
  K.cam('poster', [0.45, 1.4, 2.6], [0.2, 0.25, 0.0], { k: 1.0 });
  K.cam('common', [0.0, 1.2, 1.9], [0, 0.1, -0.05], { k: 1.0 }); K.cam('x402', [-0.5, 0.6, 1.4], [-0.55, 0.28, -0.25], { k: 1.15 }); K.cam('mpp', [0.5, 0.6, 1.4], [0.55, 0.28, -0.25], { k: 1.15 });
  K.cam('rule', [0, 0.7, 1.6], [RX, 0.3, RZ], { k: 1.4 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
