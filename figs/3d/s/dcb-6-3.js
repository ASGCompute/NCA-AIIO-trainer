// DC-BUILD 6.3 · Physical security as nested layers: a fenced site with anti-ram bollards and a gatehouse, the building (cutaway roof)
// with badge entry, a glass mantrap into the hall, a mesh cage around customer racks with a lock, and cameras on poles.
FIG3D.def('dcb-6-3', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  L.ground('ground', 3.0, 2.0, 0, 0, 'grass');
  K.rbox('road', 0.3, 0.01, 0.6, 0.004, { color: 0x3a3c3f, roughness: 0.9 }, 0.0, 0.005, 0.75);
  // fence
  const fm = { color: 0x9aa4b2, metalness: 0.7, roughness: 0.35 }, W = 1.35, D = 0.85;
  const post = (x, z) => K.cyl('perim', 0.006, 0.14, fm, x, 0.07, z, null, null, null, 8);
  for (let i = 0; i <= 18; i++) { const x = -W + i * (2 * W / 18); post(x, -D); if (Math.abs(x) > 0.2) post(x, D); }
  for (let i = 1; i < 12; i++) { const z = -D + i * (2 * D / 12); post(-W, z); post(W, z); }
  for (const y of [0.05, 0.13]) { K.cyl('perim', 0.003, 2 * W, fm, 0, y, -D, null, 'x', null, 6); for (const s of [-1, 1]) { K.cyl('perim', 0.003, W - 0.2, fm, s * (W + 0.2) / 2, y, D, null, 'x', null, 6); K.cyl('perim', 0.003, 2 * D, fm, s * W, y, 0, null, 'z', null, 6); } }
  for (const x of [-0.12, -0.04, 0.04, 0.12]) K.cyl('perim', 0.012, 0.06, { color: 0xf2c400 }, x, 0.03, D + 0.08, null, null, null, 14);
  // gatehouse
  K.rbox('gate', 0.14, 0.1, 0.12, 0.01, { color: 0xe4e6e3 }, 0.28, 0.05, D - 0.05); K.rbox('gate', 0.16, 0.012, 0.14, 0.004, { color: 0x3a3d41 }, 0.28, 0.105, D - 0.05);
  K.rbox('gate', 0.25, 0.008, 0.008, 0.002, { color: 0xe0453a }, 0.06, 0.06, D);
  // building cutaway (walls only)
  const wm = { color: 0xe4e6e3, roughness: 0.6 }, BX = 0.0, BZ = -0.1, BW = 1.4, BD = 0.9, BH = 0.2;
  K.rbox('bld', BW, BH, 0.02, 0.004, wm, BX, BH / 2, BZ - BD / 2); K.rbox('bld', 0.02, BH, BD, 0.004, wm, BX - BW / 2, BH / 2, BZ); K.rbox('bld', 0.02, BH, BD, 0.004, wm, BX + BW / 2, BH / 2, BZ);
  K.rbox('bld', BW / 2 - 0.1, BH, 0.02, 0.004, wm, BX - BW / 4 - 0.05, BH / 2, BZ + BD / 2); K.rbox('bld', BW / 2 - 0.1, BH, 0.02, 0.004, wm, BX + BW / 4 + 0.05, BH / 2, BZ + BD / 2);
  K.rbox('floor', BW, 0.01, BD, 0.003, { color: 0x50555c, roughness: 0.8 }, BX, 0.005, BZ);
  K.rbox('badge', 0.03, 0.05, 0.01, 0.004, { color: 0x1b1d20, emissive: 0x113311 }, 0.12, 0.12, BZ + BD / 2 + 0.015);
  // hall wall with mantrap
  K.rbox('bld', BW, BH, 0.02, 0.004, wm, BX, BH / 2, BZ + 0.05);
  const gl = { color: 0xbfe0ff, transparent: true, opacity: 0.35, roughness: 0.05 };
  K.box('mantrap', 0.12, BH, 0.004, gl, 0, BH / 2, BZ + 0.2); K.box('mantrap', 0.12, BH, 0.004, gl, 0, BH / 2, BZ + 0.07);
  K.box('mantrap', 0.004, BH, 0.13, gl, -0.06, BH / 2, BZ + 0.135); K.box('mantrap', 0.004, BH, 0.13, gl, 0.06, BH / 2, BZ + 0.135);
  K.rbox('mantrap', 0.02, 0.03, 0.01, 0.003, { color: 0x1b1d20, emissive: 0x112244 }, 0.08, 0.12, BZ + 0.21);
  L.person('mantrap', 0, 0.01, BZ + 0.135, 0, 0x2f6fbf, 0xe0b48f, null, 0.55);
  // hall: racks + cage
  for (let i = 0; i < 8; i++) { const g = K.group(-0.5 + i * 0.075 + (i > 3 ? 0.3 : 0), 0.01, BZ - 0.22); g.scale.setScalar(0.09); L.rack(i > 3 ? 'cage' : 'hallr', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, g); }
  const cx = 0.15 + 0.11, cw = 0.42; const mesh = { color: 0x8a9099, metalness: 0.6, roughness: 0.4 };
  for (let i = 0; i <= 14; i++) { const x = cx - cw / 2 + i * cw / 14; K.cyl('cage', 0.0018, 0.22, mesh, x, 0.11, BZ - 0.1, null, null, null, 4); K.cyl('cage', 0.0018, 0.22, mesh, x, 0.11, BZ - 0.36, null, null, null, 4); }
  for (const y of [0.02, 0.11, 0.22]) { K.cyl('cage', 0.002, cw, mesh, cx, y, BZ - 0.1, null, 'x', null, 4); K.cyl('cage', 0.002, cw, mesh, cx, y, BZ - 0.36, null, 'x', null, 4); }
  K.rbox('cage', 0.02, 0.025, 0.01, 0.003, { color: 0xf2c400, metalness: 0.6 }, cx, 0.12, BZ - 0.095);
  // cameras
  const cam = (x, z, ry) => { K.cyl('cctv', 0.005, 0.28, fm, x, 0.14, z, null, null, null, 8); const g = K.group(x, 0.28, z); g.rotation.y = ry; K.rbox('cctv', 0.05, 0.022, 0.022, 0.005, { color: 0xf2f2f2 }, 0.02, 0, 0, g); K.cyl('cctv', 0.008, 0.004, { color: 0x111111 }, 0.046, 0, 0, g, 'x', null, 10); };
  cam(-W + 0.05, -D + 0.05, -0.6); cam(W - 0.05, -D + 0.05, -2.5); cam(-W + 0.05, D - 0.05, 0.6); cam(W - 0.05, D - 0.05, 2.5); cam(0.5, BZ + BD / 2 + 0.05, 2.0);
  K.flow('in', 0x7bd389, [[[0.0, 0.03, 1.1], [0.0, 0.03, BZ + BD / 2 + 0.05], [0.0, 0.03, BZ + 0.135], [0.0, 0.03, BZ - 0.05], [cx, 0.03, BZ - 0.05]]], { size: 0.016, gap: 0.06, speed: 0.35 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('perim', 'fence · anti-ram · light', '#f2c400', -0.8, 0.26, D); C('gate', 'gatehouse · guards', '#e8edf2', 0.55, 0.22, D - 0.05);
  C('mantrap', 'mantrap · one person', '#8fc0ff', -0.35, 0.32, BZ + 0.14); C('cage', 'cage · rack lock', '#ffc233', cx, 0.36, BZ - 0.22); C('cctv', 'video + access logs', '#7bd389', W - 0.3, 0.4, -D + 0.05);
  K.pin('perim', [-1.15, 0.3, D]); K.pin('gate', [0.85, 0.26, D - 0.05]); K.pin('mantrap', [-0.6, 0.36, BZ + 0.14]); K.pin('cage', [cx + 0.25, 0.4, BZ - 0.22]); K.pin('cctv', [W - 0.6, 0.44, -D + 0.05]);
  K.cam('home', [0.3, 2.0, 2.2], [0.0, 0.05, 0.0], { k: 1.0 });
  K.cam('poster', [0.6, 1.9, 2.1], [0.0, 0.05, 0.0], { k: 1.0 });
  K.cam('perim', [0.3, 1.8, 2.4], [0, 0, 0], { k: 1.0 }); K.cam('gate', [0.6, 0.8, 1.6], [0, 0, 0], { k: 2.2 });
  K.cam('mantrap', [0.3, 0.9, 1.2], [0, 0, 0], { k: 1.8 }); K.cam('cage', [0.3, 0.9, 1.0], [0, 0, 0], { k: 1.5 }); K.cam('cctv', [0.3, 2.0, 2.2], [0, 0, 0], { k: 1.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
