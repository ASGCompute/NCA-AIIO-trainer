// DC-BUILD 4.2 · Chilled water plant: the data hall (CRAH units, left) → chilled water pipes with pumps → chillers → condenser loop to
// cooling towers / dry coolers on the roof deck; a free-cooling plate heat exchanger bypass; a thermal storage tank.
FIG3D.def('dcb-4-2', (K) => {
  const L = K.L, S = 0.13;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 3.2, 0.04, 1.6, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const G = (x, y, z, ry = 0) => { const g = K.group(x, y, z); g.scale.setScalar(S); g.rotation.y = ry; return g; };
  // hall with CRAHs
  for (let i = 0; i < 3; i++) L.rack('crah', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, G(-1.3 + i * 0.09, 0.04, 0.35));
  for (let i = 0; i < 2; i++) L.cabinets('crah', 0, 0, 0, 1, 'ups', { w: 0.9, h: 2.0, d: 0.9, base: '#d7e4ee' }, G(-1.3 + i * 0.15, 0.04, -0.1));
  // pumps
  for (let i = 0; i < 2; i++) { const x = -0.55 + i * 0.14; K.cyl('pump', 0.04, 0.08, { color: 0x2f6fbf, metalness: 0.6, roughness: 0.35 }, x, 0.1, 0.15, null, 'x', null, 18); K.rbox('pump', 0.08, 0.05, 0.06, 0.008, { color: 0x3a3f46 }, x + 0.07, 0.1, 0.15); }
  // chillers
  for (let i = 0; i < 2; i++) { const g = G(0.1, 0.04, -0.25 + i * 0.45); K.rbox('chiller', 3.0, 1.2, 1.2, 0.06, { color: 0xc8ccd0, metalness: 0.4, roughness: 0.4 }, 0, 0.6, 0, g); K.cyl('chiller', 0.3, 2.6, { color: 0x6a7580, metalness: 0.6, roughness: 0.35 }, 0, 1.45, 0, g, 'x', null, 20); }
  // towers / dry coolers on deck
  K.rbox('tower', 0.9, 0.04, 0.9, 0.01, { color: 0x6a6762, roughness: 0.8 }, 1.05, 0.36, -0.1);
  for (let i = 0; i < 3; i++) for (const c of [0, 1]) K.cyl('tower', 0.002, 0.32, 'steel', 0.7 + i * 0.35, 0.18, -0.45 + c * 0.7, null, null, null, 6);
  for (let i = 0; i < 2; i++) L.drycooler('tower', 0, 0, 0, 2.6, G(1.05, 0.38, -0.32 + i * 0.44));
  // free cooling HX + TES
  { const g = G(0.55, 0.04, 0.55); for (let i = 0; i < 10; i++) K.box('hx', 0.05, 1.4, 0.9, { color: i % 2 ? 0xc0c5cc : 0x9aa4b2, metalness: 0.8, roughness: 0.3 }, -0.25 + i * 0.055, 0.75, 0, g); }
  L.tank('tes', 0, 0, 0, 1.4, 0.55, G(-0.3, 0.04, 0.6));
  const ch = 0x5fb3ff, cw = 0xff8a3d;
  K.flow('crah', ch, [[[-1.15, 0.28, -0.1], [-0.6, 0.15, 0.1]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('pump', ch, [[[-0.6, 0.15, 0.15], [-0.1, 0.15, 0.0]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('chiller', cw, [[[0.3, 0.25, -0.25], [0.75, 0.3, -0.25]], [[0.3, 0.25, 0.2], [0.75, 0.3, 0.12]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('tower', 0xff6a3d, [[[1.05, 0.5, -0.3], [1.05, 0.75, -0.3]], [[1.05, 0.5, 0.12], [1.05, 0.75, 0.12]]], { size: 0.014, gap: 0.05, speed: 0.35 });
  K.flow('hx', 0x7bd389, [[[1.0, 0.3, 0.3], [0.6, 0.15, 0.55], [-0.55, 0.15, 0.2]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('tes', 0x5fb3ff, [[[-0.3, 0.15, 0.55], [-0.55, 0.15, 0.2]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('crah', 'CRAH · water coil', '#8fc0ff', -1.2, 0.4, 0.1); C('pump', 'pumps', '#8fc0ff', -0.48, 0.24, 0.15); C('chiller', 'chillers', '#e8edf2', 0.1, 0.34, 0.0);
  C('tower', 'towers / dry coolers', '#ff8a3d', 1.05, 0.9, -0.1); C('hx', 'free cooling HX', '#7bd389', 0.55, 0.3, 0.6); C('tes', 'chilled water storage', '#8fc0ff', -0.3, 0.26, 0.72);
  K.pin('crah', [-1.45, 0.45, 0.1]); K.pin('pump', [-0.7, 0.3, 0.15]); K.pin('chiller', [0.35, 0.4, 0.0]); K.pin('tower', [1.4, 0.9, -0.1]); K.pin('hx', [0.8, 0.35, 0.6]); K.pin('tes', [-0.65, 0.3, 0.72]);
  K.cam('home', [0.2, 1.6, 2.5], [0.0, 0.25, 0.0], { k: 1.0 });
  K.cam('poster', [0.5, 1.5, 2.4], [0.0, 0.25, 0.0], { k: 1.0 });
  for (const k of ['crah', 'pump', 'chiller', 'tower', 'hx', 'tes']) K.cam(k, [0.3, 0.9, 1.4], [0, 0, 0], { k: k === 'pump' ? 3.0 : 1.6 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
