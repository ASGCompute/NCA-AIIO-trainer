// ASG-AF 4.4 · Run, Step, budget, microusd: a translucent Run tray with a budget bar and TTL tag, holding three Step blocks each with a
// small receipt; a fourth step bouncing off as BUDGET_EXCEEDED; a microusd ruler card; a receipt + chain-link verification.
FIG3D.def('agentic-4-4', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const RX = -0.5, RZ = -0.15; L.plinth(RX, RZ, 0.85, P, 0x5fb3ff);
  K.rbox('run', 1.2, 0.04, 0.5, 0.02, { color: 0xbfe3ff, transparent: true, opacity: 0.25, roughness: 0.1 }, RX, P + 0.02, RZ);
  const em = K.mat({ color: 0x5fb3ff, emissive: 0x5fb3ff, emissiveIntensity: 0.45 }, 'run'); em.userData.keep = true;
  K.box('run', 1.2, 0.006, 0.006, em, RX, P + 0.045, RZ + 0.25); K.box('run', 1.2, 0.006, 0.006, em, RX, P + 0.045, RZ - 0.25);
  L.card('run', [['RUN', 50, '#5fb3ff'], ['budget $1.00 · TTL 15 min', 30, '#9aa4b2']], 0.44, 0.11, RX - 0.25, P + 0.5, RZ - 0.2);
  // budget bar along the back
  K.rbox('run', 1.0, 0.03, 0.03, 0.01, { color: 0x2a2f36 }, RX, P + 0.08, RZ - 0.32); K.rbox('run', 0.86, 0.032, 0.032, 0.01, { color: 0xffc233 }, RX - 0.07, P + 0.08, RZ - 0.32);
  // steps
  ['search', 'infer', 'sandbox'].forEach((t, i) => { const x = RX - 0.4 + i * 0.3;
    K.rbox('step', 0.22, 0.14, 0.2, 0.015, { color: 0x2a2d31, metalness: 0.5, roughness: 0.4 }, x, P + 0.11, RZ);
    L.card('step', [['STEP ' + (i + 1), 34, '#e8edf2'], [t, 30, '#5fb3ff']], 0.18, 0.08, x, P + 0.12, RZ + 0.105);
    K.box('step', 0.07, 0.002, 0.09, { color: 0xf5f3ec, roughness: 0.7 }, x + 0.06, P + 0.185, RZ - 0.03); });
  K.flow('steps', 0x5fb3ff, [[[RX - 0.55, P + 0.26, RZ], [RX + 0.25, P + 0.26, RZ]]], { size: 0.014, gap: 0.06, speed: 0.4 });
  // 4th step refused
  const EX = RX + 0.65; K.rbox('exceeded', 0.2, 0.13, 0.18, 0.015, { color: 0xe0453a, roughness: 0.45, transparent: true, opacity: 0.75 }, EX, P + 0.1, RZ + 0.15);
  L.card('exceeded', [['BUDGET_EXCEEDED', 34, '#ff7a6a']], 0.3, 0.05, EX, P + 0.25, RZ + 0.15);
  // microusd card
  const MX = 1.35, MZ = -0.3; L.plinth(MX, MZ, 0.38, P, 0xffc233);
  L.card('micro', [['$1 = 1 000 000 µUSD', 36, '#ffc233'], ['1¢ = 10 000 µUSD', 34, '#e8edf2']], 0.4, 0.13, MX, P + 0.2, MZ, null, { rx: -0.3 });
  // verify: receipt + chain
  const VX = 0.9, VZ = 0.65; L.plinth(VX, VZ, 0.4, P, 0x7bd389);
  L.doc('verify', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = F(800, 22); c.fillText('RECEIPT', 14, 32); c.font = F(600, 17); ['step 2 · infer', '31 000 µUSD', 'gas: platform', 'tx 0x9f…3a'].forEach((l, i) => c.fillText(l, 14, 64 + i * 26)); }, 0.15, 0.19, VX - 0.12, P, VZ, null, { ry: 0.2 });
  const lm = K.mat({ color: 0x9aa4b2, metalness: 0.9, roughness: 0.25 }, 'verify');
  for (let i = 0; i < 4; i++) { const t = new K.THREE.Mesh(new K.THREE.TorusGeometry(0.035, 0.01, 10, 24), lm); t.position.set(VX + 0.08 + i * 0.05, P + 0.05, VZ); t.rotation.y = i % 2 ? Math.PI / 2 : 0; t.userData.part = 'verify'; K.scene.add(t); }
  L.card('verify', [['gasless · verify on chain', 30, '#7bd389']], 0.36, 0.05, VX + 0.05, P + 0.3, VZ);
  K.flow('chk', 0x7bd389, [[[VX - 0.05, P + 0.1, VZ], [VX + 0.08, P + 0.1, VZ]]], { size: 0.012, gap: 0.04, speed: 0.3 });
  K.pin('run', [RX - 0.6, P + 0.4, RZ]); K.pin('step', [RX - 0.1, P + 0.35, RZ]); K.pin('exceeded', [EX + 0.2, P + 0.35, RZ + 0.15]); K.pin('micro', [MX + 0.25, P + 0.35, MZ]); K.pin('verify', [VX - 0.3, P + 0.35, VZ]);
  K.cam('home', [0.0, 2.2, 3.2], [0.1, 0.2, 0.1], { k: 1.0 });
  K.cam('poster', [0.3, 2.1, 3.1], [0.1, 0.2, 0.1], { k: 1.0 });
  K.cam('run', [RX, 1.1, 1.6], [RX, 0.2, RZ], { k: 1.2 }); K.cam('step', [RX, 0.8, 1.3], [RX - 0.1, 0.15, RZ], { k: 1.4 }); K.cam('exceeded', [EX - 0.2, 0.8, 1.3], [EX - 0.15, 0.15, RZ + 0.1], { k: 2.6 });
  K.cam('micro', [MX - 0.2, 0.9, 1.4], [MX, 0.2, MZ], { k: 2.0 }); K.cam('verify', [VX, 0.9, 2.0], [VX, 0.15, VZ], { k: 1.8 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
