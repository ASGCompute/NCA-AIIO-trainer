// ASG-AF 7.2 · SPV: the organizer's company building on the left, a glass fence; inside the fence the SPV box owning a GPU rack;
// in front two token stacks: equity (pie share, income flow) and debt (bond certificate with % and a date); a checklist card.
FIG3D.def('agentic-7-2', (K) => {
  const L = K.L, THREE = K.THREE;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const OX = -1.35, OZ = -0.35; L.plinth(OX, OZ, 0.4, P, 0x9aa4b2);
  { const g = K.group(OX, P, OZ); K.rbox('organizer', 0.3, 0.3, 0.24, 0.01, { color: 0x8a94a0, metalness: 0.3, roughness: 0.45 }, 0, 0.15, 0, g);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) K.box('organizer', 0.045, 0.04, 0.004, { color: 0x2a4a6a, metalness: 0.6, roughness: 0.15 }, -0.1 + c * 0.066, 0.06 + r * 0.08, 0.121, g); }
  L.card('organizer', [['organizer · other business', 28, '#e8edf2']], 0.44, 0.05, OX, P + 0.42, OZ);
  // SPV ring-fence
  const SX = 0.0, SZ = -0.35; L.plinth(SX, SZ, 0.6, P, 0xb48cff);
  const fm = K.mat({ color: 0xb48cff, metalness: 0.1, roughness: 0.1, transparent: true, opacity: 0.25 }, 'spv');
  const fence = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.18, 48, 1, true), fm); fence.position.set(SX, P + 0.09, SZ); fence.userData.part = 'spv'; K.scene.add(fence);
  L.service('spv', 'SPV', 0xb48cff, SX - 0.18, P, SZ, null, { w: 0.24, h: 0.16, d: 0.2 });
  { const g = K.group(SX + 0.2, P, SZ - 0.05); g.scale.setScalar(0.16); L.rack('spv', 0, 0, 0, { fill: 'gpu', n: 4, door: false }, g); }
  L.card('spv', [['SPV owns the asset', 32, '#b48cff']], 0.34, 0.05, SX, P + 0.48, SZ);
  K.flow('own', 0xb48cff, [[[SX - 0.05, P + 0.12, SZ], [SX + 0.12, P + 0.15, SZ]]], { size: 0.012, gap: 0.04, speed: 0.3 });
  // equity token
  const EX = -0.7, EZ = 0.6; L.plinth(EX, EZ, 0.4, P, 0x7bd389);
  { const m = K.mat({ color: 0x7bd389, metalness: 0.5, roughness: 0.3 }, 'equity'); const pie = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.04, 40, 1, false, 0, Math.PI * 1.6), m); pie.position.set(EX - 0.08, P + 0.02, EZ); pie.userData.part = 'equity'; K.scene.add(pie);
    const sl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.04, 16, 1, false, Math.PI * 1.6, Math.PI * 0.4), K.mat({ color: 0xffc233, metalness: 0.6, roughness: 0.3 }, 'equity')); sl.position.set(EX - 0.02, P + 0.05, EZ + 0.04); sl.userData.part = 'equity'; K.scene.add(sl); }
  L.coins('equity', 3, EX + 0.2, P, EZ, null, 0x2775ca);
  L.card('equity', [['equity · like stock', 30, '#7bd389'], ['income · info · vote', 24, '#9aa4b2']], 0.34, 0.1, EX, P + 0.3, EZ);
  // debt token
  const DX = 0.55, DZ = 0.6; L.plinth(DX, DZ, 0.4, P, 0x5fb3ff);
  L.doc('debt', (c, W, H) => { c.fillStyle = '#f3efe2'; c.fillRect(0, 0, W, H); c.strokeStyle = '#2f6fbf'; c.lineWidth = 6; c.strokeRect(8, 8, W - 16, H - 16); c.fillStyle = '#2a2d31'; c.font = L.F(800, 30); c.fillText('BOND', 24, 50); c.font = L.F(700, 40); c.fillStyle = '#2f6fbf'; c.fillText('8%', 24, 110); c.font = L.F(600, 20); c.fillStyle = '#2a2d31'; c.fillText('repay 2029', 24, 150); }, 0.18, 0.22, DX - 0.08, P, DZ, null, { ry: -0.2 });
  L.card('debt', [['debt · like a bond', 30, '#8fc0ff'], ['fixed % · set date', 24, '#9aa4b2']], 0.34, 0.1, DX + 0.12, P + 0.33, DZ);
  K.flow('inc', 0x7bd389, [[[SX - 0.15, P + 0.2, SZ + 0.3], [EX + 0.1, P + 0.2, EZ - 0.15]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('int', 0x5fb3ff, [[[SX + 0.15, P + 0.2, SZ + 0.3], [DX - 0.1, P + 0.2, DZ - 0.15]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  // checklist
  const CX = 1.45, CZ = 0.1; L.plinth(CX, CZ, 0.32, P, 0xff8a3d);
  L.doc('check', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = L.F(800, 22); c.fillText('Before buying', 12, 32); c.font = L.F(600, 17); ['what right?', 'who runs SPV?', 'if no income?'].forEach((l, i) => { c.strokeStyle = '#ff8a3d'; c.lineWidth = 3; c.strokeRect(12, 54 + i * 32, 16, 16); c.fillStyle = '#2a2d31'; c.fillText(l, 36, 68 + i * 32); }); }, 0.17, 0.21, CX, P, CZ, null, { ry: -0.4 });
  K.pin('organizer', [OX - 0.3, P + 0.35, OZ]); K.pin('spv', [SX + 0.5, P + 0.4, SZ]); K.pin('equity', [EX - 0.35, P + 0.3, EZ]); K.pin('debt', [DX + 0.4, P + 0.3, DZ]); K.pin('check', [CX + 0.2, P + 0.35, CZ]);
  K.cam('home', [0.0, 2.2, 3.2], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('poster', [0.3, 2.1, 3.1], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('organizer', [OX + 0.2, 0.9, 1.4], [OX, 0.2, OZ], { k: 1.6 }); K.cam('spv', [SX, 1.2, 1.4], [SX, 0.15, SZ], { k: 1.3 });
  K.cam('equity', [EX, 0.9, 1.9], [EX, 0.15, EZ], { k: 1.6 }); K.cam('debt', [DX, 0.9, 1.9], [DX, 0.15, DZ], { k: 1.6 }); K.cam('check', [CX - 0.2, 0.8, 1.6], [CX, 0.18, CZ], { k: 2.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
