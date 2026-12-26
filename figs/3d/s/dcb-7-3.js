// DC-BUILD 7.3 · Commissioning levels L1–L5 on five plinths: L1 a switchboard on a factory test bay, L2 a delivered crate with a checklist,
// L3 the installed board cabled up and started, L4 a chiller tested alone with a laptop, L5 a hall of racks full of load banks with the utility cut.
FIG3D.def('dcb-7-3', (K) => {
  const L = K.L, F = L.F, S = 0.11;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = [[-1.3, 0.1], [-0.65, -0.15], [0, 0.1], [0.65, -0.15], [1.3, 0.1]], col = [0x5fb3ff, 0x8fc0ff, 0xffc233, 0xff8a3d, 0x7bd389];
  P.forEach(([x, z], i) => L.plinth(x, z, 0.3, 0.05, col[i]));
  const G = (x, z, s = S, ry = 0) => { const g = K.group(x, 0.05, z); g.scale.setScalar(s); g.rotation.y = ry; return g; };
  // L1 factory bay
  L.cabinets('l1', 0, 0, 0, 2, 'swg', { w: 0.6, h: 2.0, d: 0.7 }, G(P[0][0], P[0][1] - 0.05));
  L.screen('l1', (c, W, H) => { c.fillStyle = '#7bd389'; c.font = F(900, 44); c.fillText('FAT ✓', 20, 60); }, 0.14, 0.07, P[0][0] + 0.17, 0.05, P[0][1] + 0.1, null, { stand: 0.1, ry: -0.3 });
  // L2 crate + checklist
  { const [x, z] = P[1]; K.rbox('l2', 0.2, 0.18, 0.14, 0.01, { color: 0xc8a06a, roughness: 0.8 }, x - 0.04, 0.14, z); for (const dy of [0.07, 0.21]) K.box('l2', 0.205, 0.015, 0.145, { color: 0xa07a48 }, x - 0.04, 0.05 + dy, z);
    L.doc('l2', (c, W, H) => { c.fillStyle = '#111'; c.font = F(800, 26); c.fillText('Receipt', 14, 36); c.font = F(600, 20); ['☑ complete', '☑ no damage', '☑ docs'].forEach((l, i) => c.fillText(l, 14, 76 + i * 30)); }, 0.11, 0.14, x + 0.15, 0.05, z + 0.08, null, { ry: -0.3 }); }
  // L3 installed + cabled
  { const [x, z] = P[2]; L.cabinets('l3', 0, 0, 0, 2, 'swg', { w: 0.6, h: 2.0, d: 0.7 }, G(x, z - 0.05)); for (let i = 0; i < 4; i++) K.tube('l3', [[x - 0.05 + i * 0.03, 0.27, z - 0.08], [x - 0.05 + i * 0.03, 0.34, z - 0.08], [x - 0.05 + i * 0.03, 0.34, z - 0.25]], 0.006, { color: 0x111111 }); K.cyl('l3', 0.015, 0.01, { color: 0x7bd389, emissive: 0x224422 }, x + 0.09, 0.2, z + 0.03, null, 'z', null, 14); }
  // L4 chiller + laptop
  { const [x, z] = P[3]; const g = G(x - 0.02, z - 0.03, 0.09); K.rbox('l4', 3.0, 1.2, 1.2, 0.06, { color: 0xc8ccd0, metalness: 0.4, roughness: 0.4 }, 0, 0.6, 0, g); K.cyl('l4', 0.3, 2.6, { color: 0x6a7580, metalness: 0.6 }, 0, 1.45, 0, g, 'x', null, 20);
    L.screen('l4', (c, W, H) => { c.fillStyle = '#e8edf2'; c.font = F(800, 24); c.fillText('FPT: modes', 14, 34); c.font = F(600, 20); ['start ✓', 'stop ✓', 'failover ✓'].forEach((l, i) => { c.fillStyle = '#7bd389'; c.fillText(l, 14, 70 + i * 28); }); }, 0.13, 0.09, x + 0.12, 0.05, z + 0.15, null, { stand: 0.04, ry: -0.4 }); }
  // L5 hall with load banks
  { const [x, z] = P[4]; for (let i = 0; i < 4; i++) { const g = G(x - 0.13 + i * 0.066, z - 0.05, 0.1); L.rack('l5', 0, 0, 0, { fill: 'servers' }, g); K.rbox('l5', 0.05, 0.07, 0.07, 0.006, { color: 0xff6a13, emissive: 0x441100 }, x - 0.13 + i * 0.066, 0.12, z + 0.02); }
    K.cyl('l5', 0.004, 0.2, { color: 0x888888 }, x + 0.2, 0.15, z + 0.12, null, null, null, 8); K.rbox('l5', 0.08, 0.008, 0.008, 0.002, { color: 0xe0453a }, x + 0.17, 0.25, z + 0.12); }
  K.flow('l1', 0x5fb3ff, [[[P[0][0] - 0.2, 0.3, P[0][1]], [P[0][0] + 0.2, 0.3, P[0][1]]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('l2', 0x8fc0ff, [[[P[1][0] - 0.3, 0.08, P[1][1] + 0.2], [P[1][0] - 0.05, 0.08, P[1][1] + 0.05]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('l3', 0xffc233, [[[P[2][0], 0.36, P[2][1] - 0.3], [P[2][0], 0.36, P[2][1] - 0.08], [P[2][0], 0.28, P[2][1] - 0.08]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('l4', 0x5fb3ff, [[[P[3][0] - 0.15, 0.22, P[3][1]], [P[3][0] + 0.15, 0.22, P[3][1]]]], { size: 0.012, gap: 0.04, speed: 0.45 });
  K.flow('l5', 0xff6a3d, [[[P[4][0] - 0.1, 0.3, P[4][1]], [P[4][0] - 0.1, 0.5, P[4][1]]], [[P[4][0] + 0.06, 0.3, P[4][1]], [P[4][0] + 0.06, 0.5, P[4][1]]]], { size: 0.014, gap: 0.04, speed: 0.4 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  const T = ['L1 · factory', 'L2 · delivery', 'L3 · start-up', 'L4 · each system', 'L5 · IST'];
  T.forEach((t, i) => C('l' + (i + 1), t, '#' + col[i].toString(16).padStart(6, '0'), P[i][0], 0.44, P[i][1]));
  P.forEach(([x, z], i) => K.pin('l' + (i + 1), [x, 0.53, z]));
  K.cam('home', [0.0, 1.5, 2.6], [0.0, 0.15, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 1.4, 2.5], [0.0, 0.15, 0.0], { k: 1.0 });
  for (let i = 1; i <= 5; i++) K.cam('l' + i, [0.2, 0.8, 1.4], [0, 0, 0], { k: 1.5 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
