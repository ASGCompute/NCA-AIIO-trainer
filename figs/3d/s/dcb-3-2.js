// DC-BUILD 3.2 · Inside a double-conversion UPS: an open UPS lineup — rectifier cabinet, DC bus bar with battery cabinets, inverter
// cabinet, a static bypass cabinet above the path, an external maintenance bypass panel, and the load racks.
FIG3D.def('dcb-3-2', (K) => {
  const L = K.L, S = 0.14;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 2.8, 0.04, 1.5, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const G = (x, z) => { const g = K.group(x, 0.04, z); g.scale.setScalar(S); return g; };
  L.cabinets('rect', 0, 0, 0, 1, 'ups', { w: 0.7, h: 1.9, d: 0.8, base: '#dfe6ee' }, G(-0.9, 0));
  L.cabinets('inv', 0, 0, 0, 1, 'ups', { w: 0.7, h: 1.9, d: 0.8, base: '#e6eedf' }, G(0.1, 0));
  L.cabinets('bat', 0, 0, 0, 3, 'batt', { w: 0.6, h: 1.9, d: 0.8 }, G(-0.4, 0.45));
  K.rbox('bat', 0.6, 0.025, 0.04, 0.008, { color: 0xc9783a, metalness: 0.8, roughness: 0.3 }, -0.4, 0.2, 0.08);
  L.cabinets('byp', 0, 0, 0, 1, 'swg', { w: 0.6, h: 1.9, d: 0.7, base: '#f0e2b8' }, G(-0.4, -0.45));
  L.cabinets('mbp', 0, 0, 0, 1, 'swg', { w: 0.6, h: 1.6, d: 0.5, base: '#e8c9c0' }, G(0.65, -0.55));
  for (let i = 0; i < 3; i++) L.rack('load', 0, 0, 0, { fill: 'gpu', n: 4, door: true, ry: -Math.PI / 2 }, G(1.0, -0.2 + i * 0.12));
  const y = 0.2;
  K.flow('rect', 0xffc233, [[[-1.35, y, 0], [-0.95, y, 0], [-0.5, y, 0.05]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('inv', 0x7bd389, [[[-0.3, y, 0.05], [0.1, y, 0], [0.9, y, 0]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('bat', 0x5fb3ff, [[[-0.4, 0.18, 0.4], [-0.4, 0.18, 0.1]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('byp', 0xff8a3d, [[[-1.35, 0.32, -0.1], [-0.4, 0.32, -0.45], [0.9, 0.32, -0.1]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('mbp', 0xe0453a, [[[-1.35, 0.12, -0.2], [0.65, 0.12, -0.7], [0.95, 0.12, -0.35]]], { size: 0.012, gap: 0.05, speed: 0.35 });
  const C = (p, t, c, x, yy, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, yy, z);
  C('rect', 'rectifier AC→DC', '#ffc233', -0.9, 0.36, 0.05); C('inv', 'inverter DC→AC', '#7bd389', 0.1, 0.36, 0.05); C('bat', 'batteries on DC bus', '#8fc0ff', -0.4, 0.36, 0.5);
  C('byp', 'static bypass', '#ff8a3d', -0.4, 0.36, -0.45); C('mbp', 'maintenance bypass', '#ff7a6a', 0.65, 0.31, -0.55); C('load', 'load', '#e8edf2', 1.0, 0.4, -0.08);
  K.pin('rect', [-1.1, 0.42, 0]); K.pin('inv', [0.3, 0.42, 0]); K.pin('bat', [-0.75, 0.42, 0.45]); K.pin('byp', [-0.7, 0.42, -0.45]); K.pin('mbp', [0.9, 0.38, -0.55]); K.pin('load', [1.2, 0.45, -0.08]);
  K.cam('home', [0.2, 1.6, 2.3], [0.0, 0.15, 0.0], { k: 1.0 });
  K.cam('poster', [0.5, 1.5, 2.2], [0.0, 0.15, 0.0], { k: 1.0 });
  for (const k of ['rect', 'inv', 'bat', 'byp', 'mbp', 'load']) K.cam(k, [0.3, 0.9, 1.4], [0, 0, 0], { k: 1.8 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
