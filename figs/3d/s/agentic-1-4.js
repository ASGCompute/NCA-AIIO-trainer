// ASG-AF 1.4 · Autonomy and errors: a three-step staircase (advises / acts with confirmation / works alone inside a fence), and on the
// right four error tiles (hallucination, loop, overspend, injection) stopped by a wall of rule shields.
FIG3D.def('agentic-1-4', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const SX = -1.0, SZ = 0.0;
  L.plinth(SX, SZ, 0.95, P, 0xb48cff);
  const lv = [['advise', 0x9aa4b2, 'advises'], ['confirm', 0x5fb3ff, 'acts + OK'], ['auto', 0xb48cff, 'alone in limits']];
  lv.forEach(([id, col, txt], i) => { const x = SX - 0.5 + i * 0.5, h = 0.08 + i * 0.12;
    K.rbox(id, 0.44, h, 0.5, 0.012, { color: 0x2a2f36, roughness: 0.5 }, x, P + h / 2, SZ);
    const m = K.mat({ color: col, emissive: col, emissiveIntensity: 0.35 }, id); m.userData.keep = true; K.box(id, 0.44, 0.008, 0.008, m, x, P + h, SZ + 0.25);
    L.card(id, [[txt, 38, '#' + col.toString(16).padStart(6, '0')]], 0.36, 0.06, x, P + h + 0.05, SZ + 0.22); });
  // level 1: person acts; level 2: person with OK; level 3: agent in a fence
  L.person('advise', SX - 0.55, P + 0.08, SZ - 0.1, 0, 0x3a3f46, 0xb07a52, null, 0.8); L.agent('advise', SX - 0.4, P + 0.08, SZ - 0.1, null, 0x9aa4b2, 0.045);
  L.person('confirm', SX - 0.05, P + 0.2, SZ - 0.1, 0, 0x2f6fbf, 0xe0b48f, null, 0.8); L.agent('confirm', SX + 0.1, P + 0.2, SZ - 0.1, null, 0x5fb3ff, 0.05);
  L.card('confirm', [['OK?', 50, '#7bd389']], 0.1, 0.05, SX - 0.05, P + 0.5, SZ - 0.1);
  L.agent('auto', SX + 0.5, P + 0.32, SZ - 0.05, null, 0x6a35e8, 0.06);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; K.cyl('auto', 0.006, 0.12, 'steel', SX + 0.5 + Math.cos(a) * 0.17, P + 0.38, SZ - 0.05 + Math.sin(a) * 0.17, null, null, null, 6); }
  K.cyl('auto', 0.17, 0.004, { color: 0xb48cff, transparent: true, opacity: 0.5 }, SX + 0.5, P + 0.44, SZ - 0.05, null, null, null, 40);
  L.card('auto', [['$ · tools · time', 34, '#b48cff']], 0.3, 0.06, SX + 0.5, P + 0.62, SZ - 0.05);
  // errors and rules
  const EX = 1.05, EZ = 0.0;
  L.plinth(EX, EZ, 0.85, P, 0xe0453a);
  const errs = [['hallucination', '#ff7a6a'], ['loop', '#ffc233'], ['overspend', '#ff8a3d'], ['injection', '#ff7a6a']];
  errs.forEach(([t, col], i) => L.card('errors', [[t, 44, col]], 0.34, 0.08, EX - 0.2 + (i % 2) * 0.38, P + 0.2 + Math.floor(i / 2) * 0.13, EZ - 0.25));
  [[-0.2, 0.25], [0.18, 0.25]].forEach(([dx, dz]) => K.cyl('errors', 0.006, 0.18, 'steel', EX + dx, P + 0.09, EZ + dz - 0.5, null, null, null, 6));
  const sm = K.mat({ color: 0x2a6fbf, metalness: 0.5, roughness: 0.35 }, 'rules');
  [['limits', -0.38], ['checks', 0.0], ['human OK', 0.38]].forEach(([t, dx]) => { K.rbox('rules', 0.3, 0.16, 0.04, 0.02, sm, EX + dx, P + 0.08, EZ + 0.3); L.card('rules', [[t, 46, '#8fc8ff']], 0.26, 0.06, EX + dx, P + 0.08, EZ + 0.33); });
  K.flow('guard', 0xff7a6a, [[[EX - 0.2, P + 0.15, EZ - 0.2], [EX - 0.2, P + 0.1, EZ + 0.26]], [[EX + 0.18, P + 0.15, EZ - 0.2], [EX + 0.18, P + 0.1, EZ + 0.26]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.pin('advise', [SX - 0.5, P + 0.4, SZ + 0.2]); K.pin('confirm', [SX, P + 0.55, SZ + 0.25]); K.pin('auto', [SX + 0.5, P + 0.75, SZ + 0.1]);
  K.pin('errors', [EX - 0.55, P + 0.45, EZ - 0.25]); K.pin('rules', [EX + 0.62, P + 0.2, EZ + 0.3]);
  K.cam('home', [0.0, 2.2, 3.5], [0.0, 0.25, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 2.1, 3.4], [0.0, 0.25, 0.0], { k: 1.0 });
  K.cam('advise', [SX - 0.4, 0.9, 1.4], [SX - 0.5, 0.2, SZ], { k: 2.0 }); K.cam('confirm', [SX, 1.0, 1.4], [SX, 0.25, SZ], { k: 2.0 }); K.cam('auto', [SX + 0.4, 1.1, 1.4], [SX + 0.5, 0.35, SZ], { k: 2.0 });
  K.cam('errors', [EX, 0.9, 1.8], [EX, 0.25, EZ], { k: 2.3 }); K.cam('rules', [EX, 1.0, 1.8], [EX, 0.15, EZ + 0.2], { k: 1.4 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
