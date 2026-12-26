// ASG-CF 6.1 · CapEx, OpEx and the GPU-hour: a CapEx plinth (server, rack, building under a price tag), an OpEx plinth (meter, people, monthly bill),
// an open 8-GPU node with a clock (8 GPU-hours), coin stacks for amortization (~$1.4) vs electricity (~$0.23), and market price bars. Approximate numbers.
FIG3D.def('asgf-6-1', (K) => {
  const L = K.L, THREE = K.THREE, rr = L.rr;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;

  // ---------- CapEx ----------
  const CX = -1.6, CZ = -0.35;
  L.plinth(CX, CZ, 0.55, P, 0xff6a13);
  { const g = K.group(CX - 0.25, P, CZ - 0.05); g.scale.setScalar(0.3); L.rack('capex', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, g); }
  L.building('capex', CX + 0.15, CZ - 0.12, 0.34, 0.26, 0.18, { roof: false });
  L.gpuServer('capex', CX + 0.12, P, CZ + 0.25, { w: 0.28, d: 0.34, u: 6 });
  L.card('capex', [['CapEx', 80, '#ff8a3d'], ['once · years', 46, '#9aa4b2']], 0.36, 0.16, CX, P + 0.85, CZ);

  // ---------- OpEx ----------
  const OX = -1.7, OZ = 1.0;
  L.plinth(OX, OZ, 0.5, P, 0x5fb3ff);
  { const G = K.group(OX - 0.25, P, OZ - 0.05); K.rbox('opex', 0.04, 0.34, 0.04, 0.008, 'steel', 0, 0.17, 0, G); K.rbox('opex', 0.18, 0.2, 0.07, 0.015, { color: 0xe6e8e6, metalness: 0.3, roughness: 0.45 }, 0, 0.42, 0, G);
    const d = K.tex((c, W, H) => { c.fillStyle = '#10161b'; c.fillRect(0, 0, W, H); c.fillStyle = '#ffc233'; c.font = '800 54px monospace'; c.textAlign = 'center'; c.fillText('kWh', W / 2, 70); }, 256, 100);
    K.box('opex', 0.13, 0.05, 0.005, K.mat({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.4, emissiveMap: d }, 'opex', { map: d }), 0, 0.45, 0.037, G); }
  const skin = [0xe0b48f, 0xb07a52, 0xf0cfae], shirt = [0x2f6fbf, 0x3a3f46, 0xff6a13];
  for (let i = 0; i < 3; i++) { const G = K.group(OX + 0.02 + i * 0.13, P, OZ + 0.12 - (i % 2) * 0.1); K.cyl('opex', 0.035, 0.16, { color: shirt[i], roughness: 0.6 }, 0, 0.08, 0, G, null, 0.045, 18); const h = new THREE.Mesh(new THREE.SphereGeometry(0.03, 18, 14), K.mat({ color: skin[i], roughness: 0.6 }, 'opex')); h.position.set(0, 0.2, 0); h.userData.part = 'opex'; G.add(h); }
  { const bill = K.tex((c, W, H) => { c.fillStyle = '#f5f3ec'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a2d31'; c.font = '800 30px Inter, Arial'; c.fillText('MONTHLY', 20, 46); c.fillStyle = '#9aa0a7'; for (let i = 0; i < 4; i++) c.fillRect(20, 76 + i * 30, W - 60 - (i % 2) * 40, 10); c.fillStyle = '#2f6fbf'; c.font = '800 34px Inter'; c.fillText('$ / mo', 20, H - 26); }, 256, 280);
    const b = K.box('opex', 0.16, 0.003, 0.18, K.mat({ color: 0xffffff, roughness: 0.7 }, 'opex', { map: bill }), OX + 0.3, P + 0.003, OZ + 0.22); b.rotation.y = -0.3; }
  L.card('opex', [['OpEx', 80, '#5fb3ff'], ['every month', 46, '#9aa4b2']], 0.36, 0.16, OX, P + 0.7, OZ);

  // ---------- GPU-hour: open node and a clock ----------
  const NX = 0.0, NZ = 0.15;
  L.plinth(NX, NZ, 0.62, P, 0xffc233);
  const node = K.group(NX, P, NZ); node.scale.setScalar(0.9); L.gpuServerOpen('gpuh', 0, 0, 0, { d: 0.8 }, node);
  { const G = K.group(NX, P + 0.72, NZ - 0.15);
    K.cyl('gpuh', 0.2, 0.04, K.mat({ color: 0x2a2d31, metalness: 0.7, roughness: 0.35 }, 'gpuh'), 0, 0, 0, G, 'z', null, 48);
    const face = K.tex((c, W, H) => { c.fillStyle = '#f5f3ec'; c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 4, 0, 7); c.fill(); c.fillStyle = '#2a2d31'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.fillRect(W / 2 + Math.sin(a) * 200 - 5, H / 2 - Math.cos(a) * 200 - 14, 10, 28); } c.font = '800 54px Inter'; c.textAlign = 'center'; c.fillText('1 h', W / 2, H / 2 + 110); }, 512, 512);
    const f = new THREE.Mesh(new THREE.CircleGeometry(0.19, 48), K.mat({ color: 0xffffff, roughness: 0.5 }, 'gpuh', { map: face })); f.position.z = 0.021; f.userData.part = 'gpuh'; G.add(f);
    const hand = K.group(0, 0, 0.026, G); hand.userData.keep = true;
    K.box('gpuh', 0.012, 0.15, 0.004, { color: 0xff6a13 }, 0, 0.065, 0, hand);
    if (K.anim) K.anim((t) => { hand.rotation.z = -t * 1.2; }); }
  L.card('gpuh', [['8 GPU × 1 h = 8 GPU-h', 50, '#ffc233']], 0.5, 0.09, NX, P + 0.42, NZ + 0.5, null, { rx: -0.3 });
  K.flow('hour', 0xffc233, (() => { const p = []; for (let i = 0; i < 8; i++) { const x = (i % 4 - 1.5) * 0.12, z = i < 4 ? -0.12 : 0.08; p.push([[NX + x * 0.9, P + 0.2, NZ + z * 0.9], [NX + x * 0.5, P + 0.5, NZ], [NX, P + 0.55, NZ - 0.15]]); } return p; })(), { size: 0.014, gap: 0.08, speed: 0.4 });

  // ---------- price of a GPU-hour: coins ----------
  const AX = 1.45, AZ = -0.45;
  L.plinth(AX, AZ, 0.5, P, 0xd9a520);
  L.coins('amort', 28, AX - 0.15, P, AZ);
  L.coins('power', 5, AX + 0.18, P, AZ, null, 0xc0c6cc);
  L.card('amort', [['$1.4', 80, '#ffc233'], ['hardware', 40, '#9aa4b2']], 0.22, 0.13, AX - 0.15, P + 0.56, AZ + 0.02);
  L.card('power', [['$0.23', 70, '#cfd6dc'], ['power', 40, '#9aa4b2']], 0.22, 0.13, AX + 0.18, P + 0.2, AZ + 0.1);
  L.card('amort', [['per GPU-hour', 44, '#e8edf2']], 0.34, 0.07, AX, P + 0.08, AZ + 0.4, null, { rx: -0.6 });

  // ---------- market medians ----------
  const MX = 1.6, MZ = 1.0;
  L.plinth(MX, MZ, 0.48, P, 0x7bd389);
  [['H100', 4.0, 0x6b737b], ['H200', 4.5, 0x8a939c], ['B200', 8.5, 0x2f9e4f]].forEach(([lab, v, col], i) => {
    const x = MX - 0.22 + i * 0.22, h = v * 0.04; K.rbox('market', 0.12, h, 0.12, 0.015, { color: col, roughness: 0.45, metalness: 0.15 }, x, P + h / 2, MZ);
    L.card('market', [[`$${v}`, 80, '#e8edf2'], [lab, 52, '#9aa4b2']], 0.16, 0.12, x, P + h + 0.1, MZ + 0.02);
  });

  K.pin('capex', [CX, P + 1.0, CZ]); K.pin('opex', [OX, P + 0.86, OZ]); K.pin('gpuh', [NX, P + 1.02, NZ - 0.15]);
  K.pin('amort', [AX - 0.15, P + 0.72, AZ]); K.pin('power', [AX + 0.18, P + 0.36, AZ]); K.pin('market', [MX, P + 0.62, MZ]);
  K.cam('home', [0.0, 3.0, 4.4], [0.0, 0.3, 0.25], { k: 1.05 });
  K.cam('poster', [0.3, 2.9, 4.3], [0.0, 0.3, 0.25], { k: 1.1 });
  K.cam('capex', [-1.0, 1.5, 1.3], [CX, 0.35, CZ], { k: 1.3 });
  K.cam('opex', [-1.0, 1.2, 2.4], [OX, 0.3, OZ], { k: 1.4 });
  K.cam('gpuh', [0.4, 1.5, 1.9], [NX, 0.4, NZ], { k: 1.2 });
  K.cam('amort', [1.0, 1.4, 1.0], [AX, 0.3, AZ], { k: 1.6 });
  K.cam('power', [1.0, 1.4, 1.0], [AX, 0.3, AZ], { k: 2.6 });
  K.cam('market', [1.6, 1.2, 2.4], [MX, 0.35, MZ], { k: 1.4 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, { cam: 'home' }] };
});
