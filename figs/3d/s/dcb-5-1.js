// DC-BUILD 5.1 · TIA-942 topology on a hall slab: carrier ducts into the ER, two MDA racks (core), a yellow fiber backbone overhead to an
// HDA rack at the end of each row, and five EDA server racks per row fed by horizontal cabling.
FIG3D.def('dcb-5-1', (K) => {
  const L = K.L, S = 0.12;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 2.6, 0.04, 1.5, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const R = (p, x, z, o = {}) => { const g = K.group(x, 0.04, z); g.scale.setScalar(S); L.rack(p, 0, 0, 0, Object.assign({ door: false }, o), g); };
  // ER room walls
  const wm = { color: 0xd9dcd8, roughness: 0.7 };
  K.rbox('er', 0.02, 0.16, 0.5, 0.004, wm, -0.82, 0.12, -0.35); K.rbox('er', 0.4, 0.16, 0.02, 0.004, wm, -1.02, 0.12, -0.1);
  R('er', -1.05, -0.4, { fill: 'servers' }); R('er', -0.96, -0.4, { fill: 'servers' });
  for (const z of [-0.5, -0.3]) K.cyl('er', 0.018, 0.4, { color: 0x2b2f35, roughness: 0.6 }, -1.45, 0.05, z, null, 'x', null, 14);
  R('mda', -0.55, -0.4, { fill: 'servers', door: true }); R('mda', -0.46, -0.4, { fill: 'servers', door: true });
  const rows = [0.0, 0.45];
  rows.forEach((z) => { R('hda', -0.1, z, { fill: 'servers', door: true }); for (let i = 0; i < 5; i++) R('eda', 0.0 + i * 0.09 + 0.02, z, { fill: 'gpu', n: 4 }); });
  // overhead trays
  const tray = { color: 0xe8c33a, metalness: 0.4, roughness: 0.4 };
  K.rbox('bb', 0.04, 0.012, 0.9, 0.003, tray, -0.3, 0.36, 0.05); K.rbox('bb', 0.5, 0.012, 0.04, 0.003, tray, -0.5, 0.36, -0.4);
  for (const z of rows) K.rbox('hda', 0.62, 0.01, 0.035, 0.003, { color: 0x9aa4b2, metalness: 0.6, roughness: 0.35 }, 0.17, 0.33, z + 0.08);
  K.flow('er', 0x8fc0ff, [[[-1.6, 0.05, -0.5], [-1.1, 0.05, -0.5], [-1.05, 0.2, -0.45]], [[-1.6, 0.05, -0.3], [-1.1, 0.05, -0.3], [-0.98, 0.2, -0.35]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('mda', 0xffc233, [[[-1.0, 0.3, -0.42], [-1.0, 0.36, -0.42], [-0.5, 0.36, -0.42], [-0.5, 0.3, -0.42]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('bb', 0xffc233, rows.map((z) => [[-0.5, 0.37, -0.4], [-0.3, 0.37, -0.4], [-0.3, 0.37, z + 0.05], [-0.1, 0.37, z + 0.05], [-0.1, 0.3, z + 0.05]]), { size: 0.016, gap: 0.05, speed: 0.45 });
  K.flow('hda', 0x9fd8ff, rows.map((z) => [[-0.1, 0.34, z + 0.08], [0.4, 0.34, z + 0.08]]), { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('eda', 0x7bd389, rows.flatMap((z) => [0, 2, 4].map((i) => [[0.02 + i * 0.09, 0.34, z + 0.08], [0.02 + i * 0.09, 0.26, z + 0.06]])), { size: 0.011, gap: 0.03, speed: 0.35 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('er', 'ER · carriers', '#8fc0ff', -1.0, 0.34, -0.25); C('mda', 'MDA · core', '#ffc233', -0.5, 0.45, -0.4); C('bb', 'fiber backbone', '#ffc233', -0.3, 0.46, 0.25);
  C('hda', 'HDA · row', '#9fd8ff', -0.1, 0.42, 0.62); C('eda', 'EDA · servers', '#7bd389', 0.22, 0.42, 0.7);
  K.pin('er', [-1.3, 0.38, -0.25]); K.pin('mda', [-0.75, 0.48, -0.4]); K.pin('bb', [-0.6, 0.5, 0.25]); K.pin('hda', [-0.35, 0.46, 0.62]); K.pin('eda', [0.55, 0.46, 0.7]);
  K.cam('home', [0.2, 1.6, 2.4], [-0.2, 0.15, 0.05], { k: 1.0 });
  K.cam('poster', [0.5, 1.5, 2.3], [-0.2, 0.15, 0.05], { k: 1.0 });
  for (const k of ['er', 'mda', 'bb', 'hda', 'eda']) K.cam(k, [0.3, 0.9, 1.4], [0, 0, 0], { k: k === 'mda' ? 2.4 : 1.4 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
