// ASG-AF 6.3 · MPP: client agent and server with three header lanes (WWW-Authenticate: Payment → Authorization: Payment →
// Payment-Receipt); in front an "intent" tray (charge / session / subscription) and a "method" rack (stablecoins, card, Lightning).
FIG3D.def('agentic-6-3', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const CX = -0.85, SX = 0.85, Z = -0.35;
  L.plinth(CX, Z, 0.4, P, 0xb48cff); L.plinth(SX, Z, 0.4, P, 0x635bff);
  L.agent('agt', CX, P, Z, null, 0x6a35e8, 0.08); L.service('srv', 'server', 0x635bff, SX, P, Z, null, { w: 0.28, h: 0.2, d: 0.24 });
  const lane = (id, z, col, dir) => { const a = [CX + 0.15, P + 0.3, z], b = [SX - 0.18, P + 0.3, z]; K.flow(id, col, [dir > 0 ? [a, b] : [b, a]], { size: 0.016, gap: 0.06, speed: 0.4 }); };
  lane('c', Z - 0.18, 0xff8a3d, -1); lane('a', Z, 0x2775ca, 1); lane('rc', Z + 0.18, 0x7bd389, -1);
  L.card('challenge', [['402 · WWW-Authenticate: Payment', 28, '#ff8a3d']], 0.56, 0.05, 0, P + 0.4, Z - 0.18);
  L.card('credential', [['Authorization: Payment', 30, '#8fc0ff']], 0.44, 0.05, 0, P + 0.4, Z);
  L.card('receipt', [['200 · Payment-Receipt', 30, '#7bd389']], 0.42, 0.05, 0, P + 0.4, Z + 0.18);
  // intents
  const IX = -0.65, IZ = 0.6; L.plinth(IX, IZ, 0.55, P, 0xffc233);
  [['charge', 'one-off', -0.32], ['session', 'stream ≤ cap', 0], ['subscription', 'monthly', 0.32]].forEach(([a, b, dx]) => {
    K.rbox('intent', 0.26, 0.04, 0.16, 0.012, { color: 0x2a3440, metalness: 0.4, roughness: 0.4 }, IX + dx, P + 0.02, IZ);
    L.card('intent', [[a, 34, '#ffc233'], [b, 26, '#9aa4b2']], 0.24, 0.09, IX + dx, P + 0.12, IZ); });
  L.coins('intent', 4, IX, P + 0.04, IZ + 0.05, null, 0x2775ca);
  L.card('intent', [['intent = what', 34, '#e8edf2']], 0.24, 0.05, IX, P + 0.28, IZ);
  // methods
  const MX = 0.85, MZ = 0.6; L.plinth(MX, MZ, 0.5, P, 0x7bd389);
  L.coins('methods', 3, MX - 0.25, P, MZ, null, 0x2775ca);
  { const g = K.group(MX, P + 0.08, MZ); g.rotation.x = -0.5; K.rbox('methods', 0.16, 0.01, 0.1, 0.01, { color: 0x635bff, metalness: 0.5, roughness: 0.3 }, 0, 0, 0, g); K.box('methods', 0.03, 0.012, 0.025, { color: 0xd9b26a, metalness: 0.9, roughness: 0.3 }, -0.04, 0.001, -0.015, g); }
  { const g = K.group(MX + 0.25, P + 0.1, MZ); const m = K.mat({ color: 0xffc233, metalness: 0.6, roughness: 0.3, emissive: 0x553300 }, 'methods'); m.userData.keep = 1;
    K.box('methods', 0.03, 0.1, 0.02, m, 0.01, 0.03, 0, g).rotation.z = 0.35; K.box('methods', 0.03, 0.1, 0.02, m, -0.01, -0.05, 0, g).rotation.z = 0.35; }
  L.card('methods', [['stablecoins · card · Lightning', 26, '#9aa4b2']], 0.46, 0.05, MX, P + 0.12, MZ + 0.2, null, { rx: -0.5 });
  L.card('methods', [['method = how', 34, '#e8edf2']], 0.24, 0.05, MX, P + 0.3, MZ);
  K.pin('challenge', [-0.42, P + 0.47, Z - 0.18]); K.pin('credential', [0.36, P + 0.47, Z]); K.pin('receipt', [0.4, P + 0.5, Z + 0.18]); K.pin('intent', [IX - 0.45, P + 0.25, IZ]); K.pin('methods', [MX + 0.4, P + 0.3, MZ]);
  K.cam('home', [0.0, 2.0, 3.0], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('poster', [0.2, 1.9, 2.9], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('challenge', [0, 1.1, 1.4], [0, 0.4, Z - 0.18], { k: 1.5 }); K.cam('credential', [0, 1.1, 1.4], [0, 0.4, Z], { k: 1.7 }); K.cam('receipt', [0, 1.1, 1.4], [0, 0.4, Z + 0.18], { k: 1.8 });
  K.cam('intent', [IX, 0.9, 1.6], [IX, 0.12, IZ], { k: 1.0 }); K.cam('methods', [MX, 0.9, 1.6], [MX, 0.12, MZ], { k: 1.4 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
