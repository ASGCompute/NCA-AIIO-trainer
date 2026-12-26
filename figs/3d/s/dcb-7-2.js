// DC-BUILD 7.2 · Modules and the build: a factory hall with e-house modules and a power skid on the line; a truck carrying an e-house to the
// site; the site with phase 1 built and phase 2 as a glass outline with a tie-in from a spare switchgear section; an RFI / change order board.
FIG3D.def('dcb-7-2', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  L.ground('ground', 3.2, 1.8, 0, 0, 'grass');
  K.rbox('road', 2.0, 0.008, 0.16, 0.004, { color: 0x3a3c3f, roughness: 0.9 }, 0, 0.004, 0.45);
  // factory
  { const g = K.group(-1.1, 0, -0.25); g.scale.setScalar(0.14); L.building('fab', 0, 0, 3.4, 2.4, 1.4, { stripe: 'orange', roof: false }, g); }
  K.box('fab', 0.48, 0.2, 0.004, { color: 0x1b1d20 }, -1.1, 0.1, -0.08);
  const eh = (p, x, y, z, s = 1, ry = 0, parent) => { const g = K.group(x, y, z, parent); g.scale.setScalar(s); g.rotation.y = ry; K.rbox(p, 0.3, 0.1, 0.1, 0.01, { color: 0xe4e6e3, metalness: 0.3, roughness: 0.45 }, 0, 0.05, 0, g); for (let i = 0; i < 4; i++) K.box(p, 0.002, 0.07, 0.04, { color: 0x9aa4b2 }, -0.1 + i * 0.065, 0.05, 0.051, g); K.box(p, 0.3, 0.012, 0.1, { color: 0xff6a13 }, 0, 0.098, 0, g); return g; };
  eh('fab', -1.15, 0.0, 0.08, 0.9); { const g = K.group(-0.8, 0, 0.08); K.rbox('fab', 0.16, 0.02, 0.1, 0.004, { color: 0x3a3f46 }, 0, 0.01, 0, g); K.cyl('fab', 0.035, 0.1, { color: 0x2f6fbf, metalness: 0.5 }, -0.03, 0.06, 0, g, null, null, 18); K.rbox('fab', 0.06, 0.06, 0.06, 0.008, { color: 0xc8ccd0 }, 0.04, 0.05, 0, g); }
  // truck
  { const g = K.group(-0.05, 0.004, 0.45); K.rbox('truck', 0.1, 0.08, 0.1, 0.01, { color: 0xffffff }, -0.22, 0.06, 0, g); K.rbox('truck', 0.36, 0.02, 0.1, 0.004, { color: 0x3a3f46 }, 0.02, 0.035, 0, g); for (const x of [-0.22, -0.05, 0.12]) for (const z of [-0.05, 0.05]) K.cyl('truck', 0.022, 0.014, { color: 0x111111 }, x, 0.022, z, g, 'z', null, 14); eh('truck', 0.02, 0.045, 0, 1, 0, g); }
  // site
  const SX = 0.95; { const g = K.group(SX - 0.2, 0, -0.2); g.scale.setScalar(0.13); L.building('phase', 0, 0, 2.6, 2.4, 1.3, { roof: true }, g); }
  K.box('phase', 0.36, 0.17, 0.32, { color: 0xbfe0ff, transparent: true, opacity: 0.18, roughness: 0.05 }, SX + 0.33, 0.085, -0.2);
  for (const y of [0.0, 0.17]) for (const z of [-0.36, -0.04]) K.cyl('phase', 0.002, 0.36, { color: 0x8fc0ff }, SX + 0.33, y + 0.002, z, null, 'x', null, 4);
  L.cabinets('tie', 0, 0, 0, 3, 'swg', { w: 0.6, h: 2.0, d: 0.7 }, (() => { const g = K.group(SX - 0.12, 0, 0.12); g.scale.setScalar(0.1); return g; })());
  K.rbox('tie', 0.06, 0.2, 0.07, 0.004, { color: 0x7bd389, emissive: 0x113311 }, SX + 0.0, 0.1, 0.12);
  // RFI board
  L.screen('rfi', (c, W, H) => { c.fillStyle = '#e8edf2'; c.font = F(800, 30); c.fillText('Project health', 18, 42); c.font = F(700, 24); [['RFIs open', '38', '#ffc233'], ['avg answer', '4 days', '#7bd389'], ['change orders', '6', '#ff8a3d']].forEach(([a, b, col], i) => { c.fillStyle = '#9aa4b2'; c.fillText(a, 18, 92 + i * 40); c.fillStyle = col; c.fillText(b, W - 140, 92 + i * 40); }); }, 0.34, 0.22, 0.25, 0.0, -0.45, null, { stand: 0.12 });
  K.flow('fab', 0xffc233, [[[-1.25, 0.02, 0.08], [-0.65, 0.02, 0.08]]], { size: 0.014, gap: 0.05, speed: 0.35 });
  K.flow('truck', 0xe8edf2, [[[-0.6, 0.02, 0.45], [0.7, 0.02, 0.45]]], { size: 0.014, gap: 0.06, speed: 0.45 });
  K.flow('tie', 0x7bd389, [[[SX, 0.2, 0.12], [SX + 0.2, 0.2, 0.12], [SX + 0.2, 0.2, -0.05]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('prefab', 'factory: e-house · skid', '#ffc233', -1.0, 0.32, 0.12); C('truck', 'oversized transport', '#e8edf2', -0.05, 0.22, 0.6);
  C('phase', 'phase 2 · as demand grows', '#8fc0ff', SX + 0.2, 0.36, -0.2); C('rfi', 'RFIs · change orders', '#e8edf2', 0.25, 0.44, -0.45);
  // a card-less anchor for the prefab step camera
  K.box('prefab', 0.6, 0.002, 0.4, { color: 0x000000, transparent: true, opacity: 0 }, -1.0, 0.0, -0.05);
  K.pin('prefab', [-1.38, 0.36, 0.12]); K.pin('truck', [-0.35, 0.26, 0.6]); K.pin('phase', [SX + 0.55, 0.4, -0.2]); K.pin('rfi', [0.0, 0.48, -0.45]);
  K.cam('home', [0.1, 1.7, 2.3], [0.0, 0.05, 0.0], { k: 1.0 });
  K.cam('poster', [0.4, 1.6, 2.2], [0.0, 0.05, 0.0], { k: 1.0 });
  for (const k of ['prefab', 'truck', 'phase', 'rfi']) K.cam(k, [0.2, 0.9, 1.4], [0, 0, 0], { k: k === 'rfi' ? 2.0 : 1.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
