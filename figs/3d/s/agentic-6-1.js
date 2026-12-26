// ASG-AF 6.1 · HTTP 402: a dusty "402 · 1997" plaque on the left (reserved for decades), then a client agent and a server facing each
// other with three message lanes going front to back: GET → 402 with terms → retry with proof → 200 + resource.
FIG3D.def('agentic-6-1', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const HX = -1.3, HZ = 0.1; L.plinth(HX, HZ, 0.36, P, 0x9aa4b2);
  K.rbox('history', 0.3, 0.2, 0.03, 0.01, { color: 0x6b5a3a, metalness: 0.6, roughness: 0.6 }, HX, P + 0.2, HZ);
  L.card('history', [['402', 70, '#c9a46a'], ['Payment Required', 26, '#9aa4b2'], ['reserved · 1990s', 24, '#9aa4b2']], 0.26, 0.17, HX, P + 0.2, HZ + 0.017, null, { bg: '#2a2418', edge: '#6b5a3a' });
  K.cyl('history', 0.008, 0.1, 'steel', HX, P + 0.05, HZ, null, null, null, 8);
  const CX = -0.45, SX = 0.85, Z0 = -0.45;
  L.plinth(CX, 0, 0.42, P, 0xb48cff); L.plinth(SX, 0, 0.42, P, 0x7bd389);
  L.agent('request', CX, P, 0, null, 0x6a35e8, 0.08); L.service('resource', 'server', 0x7bd389, SX, P, 0, null, { w: 0.28, h: 0.2, d: 0.24 });
  const lane = (id, z, col, txt, tcol, dir) => { const a = [CX + 0.15, P + 0.3, z], b = [SX - 0.18, P + 0.3, z]; K.flow(id, col, [dir > 0 ? [a, b] : [b, a]], { size: 0.016, gap: 0.06, speed: 0.4 }); };
  lane('r1', -0.3, 0xb48cff, 0, 0, 1); lane('t', -0.12, 0xff8a3d, 0, 0, -1); lane('p', 0.08, 0x2775ca, 0, 0, 1); lane('ok', 0.26, 0x7bd389, 0, 0, -1);
  const mx = (CX + SX) / 2;
  L.card('request', [['GET /data', 36, '#b48cff']], 0.22, 0.05, mx, P + 0.38, -0.3);
  L.card('terms', [['402 · $0.01 USDC → 0x…', 30, '#ff8a3d']], 0.4, 0.05, mx, P + 0.38, -0.12);
  L.card('retry', [['GET + proof of payment', 30, '#8fc0ff']], 0.4, 0.05, mx, P + 0.38, 0.08);
  L.card('resource', [['200 OK + data', 34, '#7bd389']], 0.28, 0.05, mx, P + 0.38, 0.26);
  L.card('resource', [['no sign-up · no card · no monthly bill', 28, '#9aa4b2']], 0.56, 0.05, mx, P + 0.06, 0.55, null, { rx: -0.5 });
  K.pin('history', [HX, P + 0.42, HZ]); K.pin('request', [CX - 0.3, P + 0.35, 0]); K.pin('terms', [mx - 0.32, P + 0.48, -0.12]); K.pin('retry', [mx + 0.32, P + 0.48, 0.08]); K.pin('resource', [SX + 0.3, P + 0.35, 0]);
  K.cam('home', [-0.1, 1.9, 2.9], [-0.1, 0.25, 0.0], { k: 1.0 });
  K.cam('poster', [0.1, 1.8, 2.8], [-0.1, 0.25, 0.0], { k: 1.0 });
  K.cam('history', [HX + 0.2, 0.8, 1.3], [HX, 0.22, HZ], { k: 2.0 });
  K.cam('request', [CX + 0.2, 1.1, 1.6], [CX + 0.2, 0.3, -0.1], { k: 1.5 }); K.cam('terms', [mx, 1.1, 1.6], [mx, 0.35, -0.12], { k: 1.7 });
  K.cam('retry', [mx, 1.1, 1.6], [mx, 0.35, 0.08], { k: 1.7 }); K.cam('resource', [mx + 0.3, 1.1, 1.7], [mx + 0.3, 0.25, 0.2], { k: 1.1 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
