// ASG-AF 7.3 · GPU tokenization: a realistic GPU package on a plinth with a 10×10 grid of share tiles beside it; renters' money flows in,
// a costs station takes power / space / operator, the remainder flows as USDC coins to owner figures; a utilization gauge.
FIG3D.def('agentic-7-3', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const GX = -0.9, GZ = -0.35; L.plinth(GX, GZ, 0.5, P, 0x7bd389);
  L.gpuPkg('gpu', GX - 0.15, P + 0.02, GZ, 3.2, { dies: 2, hbm: 4 });
  L.card('gpu', [['1 GPU in a data center', 30, '#e8edf2']], 0.38, 0.05, GX - 0.15, P + 0.3, GZ);
  for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) K.box('shares', 0.022, 0.012, 0.022, { color: (r + c) % 9 === 0 ? 0xffc233 : 0x2775ca, metalness: 0.6, roughness: 0.3 }, GX + 0.12 + c * 0.027, P + 0.006, GZ - 0.12 + r * 0.027);
  L.card('shares', [['100 shares', 34, '#ffc233']], 0.22, 0.05, GX + 0.24, P + 0.15, GZ + 0.2, null, { rx: -0.6 });
  // renters
  const RX = -1.35, RZ = 0.55; L.plinth(RX, RZ, 0.35, P, 0x5fb3ff);
  L.agent('rent', RX - 0.1, P, RZ, null, 0x6a35e8, 0.05); L.person('rent', RX + 0.12, P, RZ, 0.3, 0x2f6fbf, 0xe0b48f, null, 0.7);
  L.card('rent', [['renters · $/GPU-hour', 28, '#5fb3ff']], 0.34, 0.05, RX, P + 0.3, RZ);
  // costs
  const CX = -0.1, CZ = 0.55; L.plinth(CX, CZ, 0.4, P, 0xe0453a);
  [['power', 0xffc233], ['space', 0x9aa4b2], ['operator', 0x5fb3ff]].forEach(([t, col], i) => { K.rbox('costs', 0.08, 0.06 + i * 0.03, 0.08, 0.01, { color: col, metalness: 0.4, roughness: 0.4 }, CX - 0.13 + i * 0.13, P + 0.03 + i * 0.015, CZ); L.card('costs', [[t, 30, '#e8edf2']], 0.12, 0.04, CX - 0.13 + i * 0.13, P + 0.17, CZ + 0.05); });
  L.card('costs', [['− costs', 36, '#ff7a6a']], 0.18, 0.05, CX, P + 0.32, CZ);
  // owners
  const OX = 1.0, OZ = 0.35; L.plinth(OX, OZ, 0.45, P, 0xffc233);
  for (let i = 0; i < 4; i++) L.person('payout', OX - 0.24 + i * 0.16, P, OZ + (i % 2) * 0.08, -0.3, [0x2f6fbf, 0xe0453a, 0x7bd389, 0xb48cff][i], 0xe0b48f, null, 0.6);
  L.coins('payout', 4, OX, P, OZ - 0.25, null, 0x2775ca);
  L.card('payout', [['owners · USDC', 32, '#8fc0ff']], 0.26, 0.05, OX, P + 0.35, OZ);
  // utilization gauge
  { const g = K.group(OX + 0.1, P, OZ - 0.75); K.rbox('payout', 0.36, 0.05, 0.05, 0.01, { color: 0x2a3440 }, 0, 0.12, 0, g); K.rbox('payout', 0.26, 0.04, 0.052, 0.01, { color: 0x7bd389, emissive: 0x1a3a1a }, -0.05, 0.12, 0, g); K.cyl('payout', 0.006, 0.12, 'steel', 0, 0.05, 0, g, null, null, 8);
    L.card('payout', [['utilization 72%', 26, '#7bd389']], 0.26, 0.04, 0, 0.19, 0.01, g); }
  K.flow('rev', 0x5fb3ff, [[[RX + 0.15, P + 0.15, RZ], [GX - 0.1, P + 0.15, GZ + 0.25], [CX - 0.2, P + 0.15, CZ - 0.05]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.flow('cost', 0xe0453a, [[[CX, P + 0.12, CZ + 0.1], [CX, P + 0.05, CZ + 0.45]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('pay', 0xffc233, [[[CX + 0.2, P + 0.15, CZ - 0.05], [OX - 0.3, P + 0.15, OZ]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.pin('gpu', [GX - 0.45, P + 0.3, GZ]); K.pin('shares', [GX + 0.45, P + 0.2, GZ]); K.pin('rent', [RX - 0.3, P + 0.3, RZ]); K.pin('costs', [CX + 0.3, P + 0.35, CZ]); K.pin('payout', [OX + 0.4, P + 0.35, OZ]);
  K.cam('home', [0.0, 2.2, 3.2], [0.0, 0.15, 0.1], { k: 1.0 });
  K.cam('poster', [0.3, 2.1, 3.1], [0.0, 0.15, 0.1], { k: 1.0 });
  K.cam('gpu', [GX - 0.1, 0.9, 0.8], [GX - 0.15, 0.1, GZ], { k: 1.6 }); K.cam('shares', [GX + 0.25, 0.9, 0.6], [GX + 0.25, 0.05, GZ + 0.02], { k: 2.0 });
  K.cam('rent', [RX + 0.3, 1.0, 1.9], [RX + 0.2, 0.15, RZ], { k: 1.8 }); K.cam('costs', [CX, 0.9, 1.7], [CX, 0.15, CZ], { k: 1.5 }); K.cam('payout', [OX, 1.0, 1.7], [OX, 0.15, OZ - 0.2], { k: 1.2 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
