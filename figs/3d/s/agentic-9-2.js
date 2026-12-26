// ASG-AF 9.2 · Control in layers: the agent at the centre inside four concentric rings, each a layer with its own object: money (small
// coin stack + budget gauge), actions (a person with an approve button, allow-list), records (receipt roll + log), keys (a vault apart).
// Outside the rings a KYC/AML gate with an ID card.
FIG3D.def('agentic-9-2', (K) => {
  const L = K.L, F = L.F, THREE = K.THREE;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  L.plinth(0, 0, 0.9, P, 0x3a3f46);
  L.agent('agent', 0, P, 0, null, 0x6a35e8, 0.08);
  const cols = [0x2775ca, 0x7bd389, 0xffc233, 0xb48cff];
  [0.3, 0.48, 0.66, 0.84].forEach((r, i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 6, 80), K.mat({ color: cols[i], emissive: cols[i], emissiveIntensity: 0.4 }, 'rings')); m.material.userData.keep = true; m.rotation.x = Math.PI / 2; m.position.set(0, P + 0.01, 0); m.userData.part = 'rings'; K.scene.add(m); });
  // money (front-left)
  { const a = 2.3, r = 0.3, x = Math.cos(a) * r, z = Math.sin(a) * r; L.coins('money', 2, x, P, z, null, 0x2775ca);
    L.card('money', [['small wallet · budgets', 24, '#8fc0ff']], 0.3, 0.05, x - 0.05, P + 0.15, z + 0.05); }
  // actions
  { const a = 0.6, r = 0.48, x = Math.cos(a) * r, z = Math.sin(a) * r; L.person('actions', x, P, z, -0.6, 0x2f6fbf, 0xe0b48f, null, 0.7);
    K.cyl('actions', 0.03, 0.02, { color: 0x7bd389, emissive: 0x1a4a1a }, x + 0.1, P + 0.12, z, null, null, null, 20);
    L.card('actions', [['approve · allow-list', 24, '#7bd389']], 0.28, 0.05, x, P + 0.32, z); }
  // records
  { const a = -1.9, r = 0.66, x = Math.cos(a) * r, z = Math.sin(a) * r;
    L.doc('records', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = F(800, 22); c.fillText('LOG', 12, 30); c.font = F(600, 15); ['step 1 · $0.002', 'step 2 · $0.002', 'step 3 · $0.010', 'receipt ✓'].forEach((l, i) => c.fillText(l, 12, 60 + i * 26)); }, 0.15, 0.19, x, P, z, null, { ry: 0.2 });
    L.card('records', [['receipts + step log', 24, '#ffc233']], 0.28, 0.05, x, P + 0.32, z); }
  // keys vault
  { const a = -0.3, r = 0.84, x = Math.cos(a) * r, z = Math.sin(a) * r; K.rbox('keys', 0.16, 0.14, 0.14, 0.015, { color: 0x3a3f46, metalness: 0.7, roughness: 0.35 }, x, P + 0.07, z); K.cyl('keys', 0.03, 0.015, { color: 0xc0c5cc, metalness: 0.9, roughness: 0.2 }, x, P + 0.07, z + 0.075, null, 'z', null, 20);
    L.card('keys', [['keys apart from prompts', 22, '#b48cff']], 0.3, 0.05, x, P + 0.25, z); }
  // KYC gate outside
  const GX = -1.35, GZ = -0.2; L.plinth(GX, GZ, 0.32, P, 0xff8a3d);
  { const g = K.group(GX, P, GZ); for (const dx of [-0.12, 0.12]) K.rbox('kyc', 0.03, 0.24, 0.03, 0.006, { color: 0xff8a3d, metalness: 0.4, roughness: 0.4 }, dx, 0.12, 0, g); K.rbox('kyc', 0.28, 0.03, 0.03, 0.006, { color: 0xff8a3d }, 0, 0.25, 0, g);
    L.card('kyc', [['ID', 40, '#2a2d31'], ['verified', 22, '#2f9e5b']], 0.12, 0.08, 0, 0.12, 0.02, g, { bg: '#f3efe2', edge: '#c9c2b0' }); }
  L.card('kyc', [['KYC · AML · sanctions', 26, '#ff8a3d']], 0.32, 0.05, GX, P + 0.42, GZ);
  K.flow('ok', 0x7bd389, [[[0.3, P + 0.15, 0.25], [0.05, P + 0.15, 0.05]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  K.flow('log', 0xffc233, [[[0, P + 0.12, -0.1], [-0.18, P + 0.12, -0.5]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  K.pin('money', [-0.45, P + 0.25, 0.3]); K.pin('actions', [0.65, P + 0.35, 0.3]); K.pin('records', [-0.45, P + 0.35, -0.6]); K.pin('keys', [1.0, P + 0.3, -0.25]); K.pin('kyc', [GX - 0.3, P + 0.35, GZ]);
  K.cam('home', [0.0, 2.0, 2.6], [-0.15, 0.1, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 1.9, 2.5], [-0.15, 0.1, 0.0], { k: 1.0 });
  for (const id of ['money', 'actions', 'records', 'keys']) K.cam(id, [0, 1.1, 1.5], [0, 0.12, 0], { k: 2.2 });
  K.cam('kyc', [GX + 0.2, 0.8, 1.3], [GX, 0.18, GZ], { k: 1.8 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
