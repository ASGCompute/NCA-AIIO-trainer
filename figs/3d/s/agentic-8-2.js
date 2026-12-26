// ASG-AF 8.2 · ASG Card: left an "x402 / stablecoins" API service, right a card-only shop with a card terminal; the agent in the middle
// pays x402 to issue/top up a virtual card (floating in front of it), then taps the card at the shop.
FIG3D.def('agentic-8-2', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const AX = 0.0, AZ = 0.2; L.plinth(AX, AZ, 0.45, P, 0xb48cff); L.agent('issue', AX - 0.15, P, AZ, null, 0x6a35e8, 0.08);
  { const g = K.group(AX + 0.18, P + 0.22, AZ + 0.05); g.rotation.set(1.15, -0.25, 0); K.rbox('card', 0.2, 0.012, 0.13, 0.012, { color: 0x111418, metalness: 0.7, roughness: 0.25 }, 0, 0, 0, g);
    K.box('card', 0.035, 0.013, 0.028, { color: 0xd9b26a, metalness: 0.9, roughness: 0.3 }, -0.055, 0.001, -0.025, g); L.card('card', [['ASG Card', 34, '#ff6a13']], 0.1, 0.03, 0.03, 0.007, 0.04, g, { rx: -Math.PI / 2, bg: '#111418', edge: '#111418' }); }
  L.card('issue', [['issue + top up via x402', 26, '#b48cff']], 0.36, 0.05, AX, P + 0.48, AZ);
  const SX = -1.25, SZ = -0.2; L.plinth(SX, SZ, 0.42, P, 0x2775ca);
  L.service('both', 'x402 API', 0x2775ca, SX, P, SZ, null, { w: 0.28, h: 0.2, d: 0.24 }); L.coins('both', 3, SX + 0.25, P, SZ + 0.15, null, 0x2775ca);
  L.card('both', [['stablecoins accepted', 26, '#8fc0ff']], 0.32, 0.05, SX, P + 0.45, SZ);
  const MX = 1.25, MZ = -0.2; L.plinth(MX, MZ, 0.45, P, 0xe0453a);
  { const g = K.group(MX, P, MZ - 0.05); K.rbox('cardonly', 0.36, 0.02, 0.2, 0.006, { color: 0xe8e2d6, roughness: 0.6 }, 0, 0.12, 0, g); for (const dx of [-0.16, 0.16]) K.cyl('cardonly', 0.008, 0.12, 'steel', dx, 0.06, 0.08, g, null, null, 8);
    for (let i = 0; i < 3; i++) K.rbox('cardonly', 0.08, 0.1, 0.06, 0.01, { color: [0xe0453a, 0xffc233, 0x5fb3ff][i], roughness: 0.5 }, -0.11 + i * 0.11, 0.18, -0.03, g);
    K.rbox('cardonly', 0.07, 0.11, 0.03, 0.01, { color: 0x2a2d31, roughness: 0.4 }, 0.12, 0.185, 0.08, g); }
  L.card('cardonly', [['cards only', 34, '#ff7a6a']], 0.22, 0.05, MX, P + 0.45, MZ);
  K.flow('x', 0x2775ca, [[[SX + 0.2, P + 0.25, SZ + 0.05], [AX - 0.1, P + 0.25, AZ]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.flow('c', 0xff6a13, [[[AX + 0.25, P + 0.25, AZ], [MX - 0.1, P + 0.25, MZ + 0.05]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.flow('d', 0x7bd389, [[[AX - 0.1, P + 0.12, AZ + 0.1], [SX + 0.15, P + 0.12, SZ + 0.2]]], { size: 0.012, gap: 0.06, speed: 0.4 });
  L.card('both', [['terms & fees: see official materials', 22, '#9aa4b2']], 0.5, 0.05, AX, P + 0.05, AZ + 0.55, null, { rx: -1.0 });
  K.pin('cardonly', [MX + 0.3, P + 0.4, MZ]); K.pin('issue', [AX - 0.35, P + 0.35, AZ]); K.pin('card', [AX + 0.35, P + 0.3, AZ + 0.05]); K.pin('both', [SX - 0.3, P + 0.4, SZ]);
  K.cam('home', [0.0, 1.9, 2.9], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 1.8, 2.8], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('cardonly', [MX - 0.1, 0.9, 1.3], [MX, 0.2, MZ], { k: 1.8 }); K.cam('issue', [AX - 0.3, 1.0, 1.6], [AX - 0.4, 0.22, AZ], { k: 1.0 });
  K.cam('card', [AX + 0.4, 0.9, 1.6], [AX + 0.2, 0.25, AZ], { k: 2.4 }); K.cam('both', [0, 1.6, 2.6], [0, 0.2, 0], { k: 1.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
