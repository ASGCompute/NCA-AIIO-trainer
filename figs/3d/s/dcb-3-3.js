// DC-BUILD 3.3 · Generators and fuel: a gravel yard with four gensets paralleled onto a common bus (paralleling switchgear), two fuel
// tanks, a load bank trailer, and a fuel truck arriving.
FIG3D.def('dcb-3-3', (K) => {
  const L = K.L, S = 0.13;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  L.ground('yard', 3.2, 2.0, 0, 0, 'gravel');
  const G = (x, z, ry = 0) => { const g = K.group(x, 0, z); g.scale.setScalar(S); g.rotation.y = ry; return g; };
  for (let i = 0; i < 4; i++) L.genset(i === 3 ? 'rating' : 'bus', 0, 0, 0, 1.5, G(-1.1 + i * 0.5, -0.45, Math.PI / 2));
  L.cabinets('bus', 0, 0, 0, 4, 'swg', { w: 0.6, h: 2.0, d: 0.7 }, G(0.0, 0.12));
  K.rbox('bus', 1.7, 0.02, 0.03, 0.006, { color: 0xc9783a, metalness: 0.8, roughness: 0.3 }, -0.35, 0.33, -0.2);
  for (let i = 0; i < 4; i++) K.cyl('bus', 0.006, 0.12, { color: 0xc9783a, metalness: 0.8, roughness: 0.3 }, -1.1 + i * 0.5, 0.27, -0.2, null, null, null, 8);
  L.tank('fuel', 0, 0, 0, 2.6, 0.45, G(1.15, -0.35)); L.tank('fuel', 0, 0, 0, 2.6, 0.45, G(1.15, 0.05));
  { const g = G(-0.9, 0.55); K.rbox('loadbank', 2.0, 1.2, 1.0, 0.05, { color: 0x3a3f46, metalness: 0.5, roughness: 0.4 }, 0, 0.9, 0, g); for (let i = 0; i < 3; i++) L.fan('loadbank', 0.32, -0.6 + i * 0.6, 1.52, 0, g); K.cyl('loadbank', 0.18, 0.12, { color: 0x111111 }, -0.6, 0.18, 0.5, g, 'z', null, 16); K.cyl('loadbank', 0.18, 0.12, { color: 0x111111 }, 0.6, 0.18, 0.5, g, 'z', null, 16); }
  { const g = G(0.9, 0.62); K.rbox('delivery', 1.0, 1.0, 1.0, 0.06, { color: 0xe8e8e8, metalness: 0.3, roughness: 0.4 }, -1.6, 0.8, 0, g); K.cyl('delivery', 0.55, 2.6, { color: 0xc0c5cc, metalness: 0.8, roughness: 0.25 }, 0.4, 0.95, 0, g, 'x', null, 28);
    for (const x of [-1.6, -0.2, 1.2]) for (const z of [-0.5, 0.5]) K.cyl('delivery', 0.22, 0.15, { color: 0x111111 }, x, 0.22, z, g, 'z', null, 16); }
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('rating', 'Continuous / DCC rating', '#ffc233', 0.4, 0.42, -0.45); C('bus', 'common bus · N+1', '#e8edf2', -0.35, 0.45, -0.2);
  C('fuel', '≥ 12 h fuel on site', '#7bd389', 1.15, 0.3, -0.15); C('loadbank', 'load bank test', '#ff8a3d', -0.9, 0.36, 0.55); C('delivery', 'priority delivery', '#8fc0ff', 0.9, 0.36, 0.62);
  K.flow('bus', 0xffc233, [[-1.1, -0.6, -0.1, 0.4].map((x) => [x, 0.3, -0.2]), [[-0.35, 0.3, -0.2], [0, 0.3, 0.05]]], { size: 0.012, gap: 0.05, speed: 0.4 });
  K.flow('fuel', 0x7bd389, [[[1.0, 0.08, -0.2], [0.55, 0.08, -0.4]]], { size: 0.012, gap: 0.05, speed: 0.35 });
  K.flow('lb', 0xff8a3d, [[[-0.6, 0.15, -0.3], [-0.85, 0.15, 0.4]]], { size: 0.012, gap: 0.05, speed: 0.4 });
  K.flow('truck', 0x8fc0ff, [[[0.9, 0.08, 0.5], [1.1, 0.08, 0.15]]], { size: 0.012, gap: 0.05, speed: 0.35 });
  K.pin('rating', [0.7, 0.5, -0.45]); K.pin('bus', [-1.0, 0.5, -0.2]); K.pin('fuel', [1.45, 0.35, -0.15]); K.pin('loadbank', [-1.25, 0.4, 0.55]); K.pin('delivery', [1.25, 0.4, 0.62]);
  K.cam('home', [0.2, 1.8, 2.4], [0.0, 0.1, 0.0], { k: 1.0 });
  K.cam('poster', [0.5, 1.7, 2.3], [0.0, 0.1, 0.0], { k: 1.0 });
  for (const k of ['rating', 'bus', 'fuel', 'loadbank', 'delivery']) K.cam(k, [0.3, 0.9, 1.4], [0, 0, 0], { k: k === 'bus' ? 1.1 : 1.8 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
