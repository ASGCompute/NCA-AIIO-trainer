// DC-BUILD 4.3 · Hot aisle containment: two rack rows back to back, the hot aisle between them closed by a glass roof and end doors,
// a ceiling plenum returning hot air to CRAH units; blanking panels in one rack (one missing, showing recirculation); cold room air.
FIG3D.def('dcb-4-3', (K) => {
  const L = K.L, S = 0.14;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 2.8, 0.04, 2.0, 0.02, { color: 0x3a4048, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const G = (x, z, ry) => { const g = K.group(x, 0.04, z); g.scale.setScalar(S); g.rotation.y = ry; return g; };
  for (let i = 0; i < 6; i++) { L.rack('racks', 0, 0, 0, { fill: 'gpu', n: 4, door: false, ry: 0 }, G(-0.6 + i * 0.09 * 1.0, -0.22, 0)); L.rack(i === 2 ? 'blank' : 'racks', 0, 0, 0, { fill: 'gpu', n: i === 2 ? 3 : 4, door: false }, G(-0.6 + i * 0.09, 0.22, Math.PI)); }
  const gl = { color: 0xbfe0ff, metalness: 0.1, roughness: 0.05, transparent: true, opacity: 0.25 };
  K.box('hot', 0.58, 0.006, 0.3, gl, -0.375, 0.33, 0); for (const x of [-0.68, -0.07]) K.box('hot', 0.006, 0.29, 0.3, gl, x, 0.185, 0);
  K.rbox('plenum', 1.5, 0.015, 0.7, 0.005, { color: 0xd9dcd8, roughness: 0.7, transparent: true, opacity: 0.22 }, 0.2, 0.62, 0);
  K.box('plenum', 0.3, 0.29, 0.3, { color: 0x9aa4b2, transparent: true, opacity: 0.12 }, -0.375, 0.475, 0);
  for (let i = 0; i < 2; i++) L.cabinets('crah', 0, 0, 0, 1, 'ups', { w: 0.9, h: 2.1, d: 0.9, base: '#d7e4ee' }, G(0.85, -0.3 + i * 0.6, -Math.PI / 2));
  K.flow('cold', 0x5fb3ff, [[[0.75, 0.1, -0.3], [-0.375, 0.12, -0.55], [-0.375, 0.15, -0.35]], [[0.75, 0.1, 0.3], [-0.375, 0.12, 0.55], [-0.375, 0.15, 0.35]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.flow('racks', 0x9fb8d8, [[[-0.375, 0.2, -0.32], [-0.375, 0.2, -0.12]], [[-0.375, 0.2, 0.32], [-0.375, 0.2, 0.12]]], { size: 0.014, gap: 0.04, speed: 0.4 });
  K.flow('hot', 0xff6a3d, [[[-0.375, 0.2, 0], [-0.375, 0.5, 0]]], { size: 0.016, gap: 0.05, speed: 0.4 });
  K.flow('plenum', 0xff6a3d, [[[-0.375, 0.66, 0], [0.85, 0.66, 0], [0.85, 0.35, 0]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.flow('blank', 0xff6a3d, [[[-0.42, 0.28, 0.15], [-0.42, 0.28, 0.36]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('crah', 0x5fb3ff, [[[0.85, 0.25, 0], [0.75, 0.1, 0]]], { size: 0.016, gap: 0.05, speed: 0.4 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('cold', 'cold room air', '#8fc0ff', -0.375, 0.08, 0.75); C('racks', 'front in · back out', '#e8edf2', -1.05, 0.12, 0.3); C('hot', 'hot aisle · closed', '#ff8a3d', -0.375, 0.4, 0.0);
  C('blank', 'missing blanking panel', '#ff7a6a', -0.42, 0.42, 0.4); C('plenum', 'ceiling plenum', '#e8edf2', 0.2, 0.7, 0); C('crah', 'CRAH', '#8fc0ff', 0.85, 0.4, 0.4);
  K.pin('cold', [-0.7, 0.12, 0.75]); K.pin('racks', [-1.25, 0.3, 0.25]); K.pin('hot', [-0.1, 0.45, 0]); K.pin('blank', [-0.42, 0.3, 0.3]); K.pin('plenum', [0.5, 0.75, 0]); K.pin('crah', [1.05, 0.45, 0.4]);
  K.cam('home', [0.6, 1.4, 2.2], [0.0, 0.25, 0.0], { k: 1.0 });
  K.cam('poster', [0.8, 1.3, 2.1], [0.0, 0.25, 0.0], { k: 1.0 });
  K.cam('cold', [0.4, 1.7, 2.5], [-0.3, 0.1, 0.1], { fit: false });
  for (const k of ['racks', 'hot', 'blank', 'plenum', 'crah']) K.cam(k, [0.4, 0.9, 1.4], [0, 0, 0], { k: k === 'blank' ? 2.4 : 1.4 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
