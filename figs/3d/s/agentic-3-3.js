// ASG-AF 3.3 · Budgets, idempotency, observability: a budget gauge column with a ceiling, a TTL hourglass, a retry arrow pair with the
// same key reaching a service that returns the same receipt, and a log screen with receipts.
FIG3D.def('agentic-3-3', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const BX = -1.45, BZ = -0.15, TX = -0.75, TZ = 0.6, RX = 0.15, RZ = -0.2, OX = 1.45, OZ = 0.1;
  L.plinth(BX, BZ, 0.38, P, 0xffc233); L.plinth(TX, TZ, 0.3, P, 0xff8a3d); L.plinth(RX, RZ, 0.62, P, 0x5fb3ff); L.plinth(OX, OZ, 0.42, P, 0x7bd389);
  // budget column
  K.cyl('budget', 0.08, 0.42, { color: 0xbfe3ff, transparent: true, opacity: 0.18, roughness: 0.05 }, BX, P + 0.21, BZ, null, null, null, 32);
  K.cyl('budget', 0.07, 0.3, { color: 0xffc233, roughness: 0.4 }, BX, P + 0.15, BZ, null, null, null, 32);
  const cm = K.mat({ color: 0xe0453a, emissive: 0xe0453a, emissiveIntensity: 0.5 }, 'budget'); cm.userData.keep = true; K.cyl('budget', 0.1, 0.01, cm, BX, P + 0.36, BZ, null, null, null, 32);
  L.card('budget', [['ceiling $5 / task', 36, '#ff7a6a'], ['$0.50 / step', 32, '#9aa4b2']], 0.3, 0.1, BX, P + 0.55, BZ);
  // TTL hourglass
  { const g = K.group(TX, P, TZ); const gl = { color: 0xbfe3ff, transparent: true, opacity: 0.3, roughness: 0.05 };
    K.cyl('ttl', 0.07, 0.03, { color: 0x3a3f46 }, 0, 0.015, 0, g, null, null, 24); K.cyl('ttl', 0.07, 0.03, { color: 0x3a3f46 }, 0, 0.3, 0, g, null, null, 24);
    K.cyl('ttl', 0.06, 0.13, gl, 0, 0.09, 0, g, null, 0.01, 24); K.cyl('ttl', 0.01, 0.13, gl, 0, 0.22, 0, g, null, 0.06, 24);
    K.cyl('ttl', 0.05, 0.05, { color: 0xffc233, roughness: 0.7 }, 0, 0.055, 0, g, null, 0.02, 24);
    L.card('ttl', [['TTL 10 min', 40, '#ff8a3d']], 0.2, 0.05, 0, 0.42, 0, g); }
  // retry with the same key
  L.agent('retry', RX - 0.4, P, RZ, null, 0x6a35e8, 0.06);
  L.service('idem', 'service', 0x5fb3ff, RX + 0.35, P, RZ, null, { w: 0.24, h: 0.16, d: 0.2 });
  L.card('retry', [['network ✗', 34, '#ff7a6a']], 0.18, 0.05, RX - 0.02, P + 0.38, RZ - 0.05);
  L.card('idem', [['key: a1b2', 40, '#ffc233']], 0.2, 0.05, RX - 0.05, P + 0.08, RZ + 0.22);
  L.card('idem', [['same receipt · no 2nd charge', 30, '#7bd389']], 0.4, 0.05, RX + 0.25, P + 0.4, RZ + 0.05);
  K.flow('try', 0x5fb3ff, [[[RX - 0.3, P + 0.26, RZ - 0.04], [RX + 0.22, P + 0.26, RZ - 0.04]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('same', 0xffc233, [[[RX - 0.3, P + 0.16, RZ + 0.06], [RX + 0.22, P + 0.16, RZ + 0.06]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  // observability log screen
  L.screen('observe', (c, W, H) => { c.font = F(600, 22); [['12:01 step 1 search  $0.002', '#e8edf2'], ['12:01 step 2 infer   $0.031', '#e8edf2'], ['12:02 step 3 retry   key a1b2', '#ffc233'], ['12:02 receipt #5521  ✓', '#7bd389'], ['total $0.033 / $5.00', '#5fb3ff']].forEach(([l, col], i) => { c.fillStyle = col; c.fillText(l, 16, 44 + i * 42); }); }, 0.42, 0.26, OX, P, OZ - 0.05, null, { ry: -0.35, stand: 0.08 });
  K.pin('budget', [BX - 0.25, P + 0.45, BZ]); K.pin('ttl', [TX - 0.22, P + 0.35, TZ]); K.pin('retry', [RX - 0.55, P + 0.35, RZ]); K.pin('idem', [RX + 0.55, P + 0.3, RZ]); K.pin('observe', [OX + 0.3, P + 0.45, OZ]);
  K.cam('home', [0.0, 2.2, 3.3], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('poster', [0.3, 2.1, 3.2], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('budget', [BX + 0.2, 1.0, 1.4], [BX, 0.25, BZ], { k: 1.8 }); K.cam('ttl', [TX, 0.9, 1.9], [TX, 0.2, TZ], { k: 2.2 });
  K.cam('retry', [RX - 0.2, 1.0, 1.4], [RX - 0.1, 0.2, RZ], { k: 1.9 }); K.cam('idem', [RX, 1.0, 1.4], [RX, 0.2, RZ], { k: 1.6 }); K.cam('observe', [OX - 0.3, 0.9, 1.5], [OX, 0.25, OZ], { k: 1.7 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
