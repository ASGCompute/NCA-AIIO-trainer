// DC-BUILD 7.1 · Phases and contracts as a timeline on a slab: OPR and BoD documents at the start; a Design-Bid-Build lane (design, tender,
// build in a row) and a Design-Build lane (overlapping, finishes earlier); long-lead equipment ordered early with its 12+ month bar; a steel frame rising early (fast-track).
FIG3D.def('dcb-7-1', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 3.0, 0.04, 1.7, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  for (let i = 0; i <= 8; i++) { K.box('axis', 0.004, 0.003, 1.5, { color: 0x3e434a }, -0.8 + i * 0.25, 0.042, 0.05); }
  K.rbox('axis', 2.1, 0.01, 0.01, 0.003, { color: 0x9aa4b2 }, 0.25, 0.045, 0.82);
  const bar = (p, x0, x1, z, col, y = 0.07, h = 0.05) => K.rbox(p, x1 - x0, h, 0.1, 0.012, { color: col, metalness: 0.2, roughness: 0.45 }, (x0 + x1) / 2, y, z);
  // OPR / BoD docs
  const doc = (t, sub, x, z) => L.doc('opr', (c, W, H) => { c.fillStyle = '#111'; c.font = F(900, 40); c.fillText(t, 16, 52); c.font = F(600, 17); sub.forEach((l, i) => { c.fillStyle = '#444'; c.fillText(l, 16, 92 + i * 26); }); }, 0.16, 0.2, x, 0.04, z, null, { ry: 0.25 });
  doc('OPR', ['capacity · MW', 'resilience · 2N', 'density · kW/rack', 'PUE · schedule', 'budget'], -1.2, -0.3); doc('BoD', ['topology', 'equipment', 'assumptions'], -1.0, -0.1);
  // DBB lane
  const ZB = -0.35; bar('dbb', -0.8, -0.1, ZB, 0x5fb3ff); bar('dbb', -0.1, 0.15, ZB, 0xffc233); bar('dbb', 0.15, 1.1, ZB, 0xff8a3d);
  // DB lane
  const ZD = 0.05; bar('db', -0.8, -0.2, ZD, 0x5fb3ff); bar('db', -0.45, 0.75, ZD, 0xff8a3d, 0.12, 0.04);
  K.cyl('db', 0.006, 0.18, { color: 0x7bd389 }, 0.75, 0.13, ZD, null, null, null, 10); K.box('db', 0.08, 0.05, 0.004, { color: 0x7bd389, emissive: 0x113311 }, 0.79, 0.2, ZD);
  // long lead
  const ZL = 0.42; { const g = K.group(-0.62, 0.04, ZL); g.scale.setScalar(0.11); L.transformer('lead', 0, 0, 0, 1, g); }
  { const g = K.group(0.55, 0.04, ZL); g.scale.setScalar(0.1); L.genset('lead', 0, 0, 0, 1.3, g); }
  K.rbox('lead', 1.0, 0.012, 0.03, 0.004, { color: 0xe0453a, emissive: 0x330000 }, -0.05, 0.2, ZL);
  // fast-track frame
  { const fm = { color: 0x8a9099, metalness: 0.7, roughness: 0.35 }, X = 0.95, Z = 0.62; for (const dx of [-0.12, 0.12]) for (const dz of [-0.07, 0.07]) K.cyl('fast', 0.006, 0.22, fm, X + dx, 0.15, Z + dz, null, null, null, 8);
    for (const y of [0.15, 0.26]) { K.cyl('fast', 0.005, 0.24, fm, X, y, Z - 0.07, null, 'x', null, 6); K.cyl('fast', 0.005, 0.24, fm, X, y, Z + 0.07, null, 'x', null, 6); }
    K.rbox('fast', 0.26, 0.015, 0.16, 0.003, { color: 0xb9b7b1 }, X, 0.045, Z); }
  K.flow('dbb', 0xe8edf2, [[[-0.8, 0.11, ZB], [1.1, 0.11, ZB]]], { size: 0.014, gap: 0.06, speed: 0.4 });
  K.flow('db', 0x7bd389, [[[-0.8, 0.16, ZD], [0.75, 0.16, ZD]]], { size: 0.014, gap: 0.06, speed: 0.5 });
  K.flow('lead', 0xff7a6a, [[[-0.55, 0.22, ZL], [0.45, 0.22, ZL]]], { size: 0.012, gap: 0.05, speed: 0.35 });
  K.flow('fast', 0xffc233, [[[0.95, 0.05, 0.62], [0.95, 0.3, 0.62]]], { size: 0.014, gap: 0.04, speed: 0.4 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('opr', 'OPR → BoD', '#e8edf2', -1.1, 0.34, -0.2); C('dbb', 'Design → Bid → Build', '#5fb3ff', 0.15, 0.2, ZB); C('db', 'Design-Build · overlap', '#7bd389', 0.1, 0.27, ZD);
  C('lead', 'order early · 12+ months', '#ff7a6a', -0.05, 0.33, ZL); C('fast', 'fast-track', '#ffc233', 0.95, 0.4, 0.62); C('axis', 'time →', '#9aa4b2', 1.15, 0.1, 0.82);
  K.pin('opr', [-1.35, 0.38, -0.2]); K.pin('dbb', [-0.35, 0.24, ZB]); K.pin('db', [-0.38, 0.31, ZD]); K.pin('lead', [-0.6, 0.37, ZL]); K.pin('fast', [1.15, 0.44, 0.62]);
  K.cam('home', [0.2, 1.6, 2.4], [0.0, 0.1, 0.1], { k: 1.0 });
  K.cam('poster', [0.5, 1.5, 2.3], [0.0, 0.1, 0.1], { k: 1.0 });
  for (const k of ['opr', 'dbb', 'db', 'lead', 'fast']) K.cam(k, [0.2, 0.9, 1.4], [0, 0, 0], { k: k === 'fast' ? 2.2 : 1.2 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
