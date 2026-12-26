// NCA-AIIO 2.6 · A site for an AI rack: a heavy rack on a reinforced floor with a ramp, two independent power paths A (blue) and B (orange)
// from two UPS cabinets with batteries, a diesel generator outside the wall, and a yellow cable tray carrying fibre between racks.
FIG3D.def('t2-6', (K) => {
  const L = K.L, S = 0.2;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.022), 0.06, x, y, z);
  K.rbox('floor', 2.4, 0.04, 1.4, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  K.rbox('rack', 0.36, 0.03, 0.36, 0.006, { color: 0xa9a59d, roughness: 0.9 }, 0, 0.055, 0);
  for (const dx of [0, 0.15]) { const g = K.group(-0.06 + dx, 0.07, 0); g.scale.setScalar(S); L.rack('rack', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black' }, g); }
  const r = K.rbox('rack', 0.16, 0.01, 0.12, 0.003, { color: 0x6a7580, metalness: 0.6 }, 0.28, 0.06, 0.2); r.rotation.z = -0.3;
  const U = (x, col) => { L.cabinets('ups', 0, 0, 0, 2, 'ups', { w: 0.6, h: 1.9, d: 0.8, base: col }, (() => { const g = K.group(x, 0.04, -0.45); g.scale.setScalar(S); return g; })()); };
  U(-0.75, '#dfe8f2'); U(-0.4, '#f2e6dc');
  K.tube('feed', [[-0.75, 0.42, -0.45], [-0.75, 0.55, -0.3], [-0.06, 0.55, -0.1], [-0.06, 0.5, -0.05]], 0.01, { color: 0x3a8fd6, metalness: 0.4 });
  K.tube('feed', [[-0.4, 0.42, -0.45], [-0.4, 0.5, -0.3], [0.0, 0.5, -0.12], [0.0, 0.5, -0.05]], 0.01, { color: 0xff8a3d, metalness: 0.4 });
  K.rbox('gen', 0.04, 0.3, 1.2, 0.005, { color: 0x6a6762, roughness: 0.9 }, 0.75, 0.19, 0);
  { const g = K.group(1.0, 0.04, -0.2); g.scale.setScalar(0.12); L.genset('gen', 0, 0, 0, 1, g, Math.PI / 2); }
  K.tube('gen', [[0.95, 0.15, -0.2], [0.75, 0.38, -0.3], [-0.4, 0.62, -0.45], [-0.4, 0.43, -0.45]], 0.008, { color: 0x9aa4b2, metalness: 0.5 });
  K.rbox('tray', 1.0, 0.012, 0.06, 0.003, { color: 0xf2c400, roughness: 0.5 }, 0.1, 0.68, 0.06); for (const x of [-0.3, 0.5]) K.cyl('tray', 0.004, 0.2, 'steel', x, 0.78, 0.06, null, null, null, 6);
  K.tube('tray', [[-0.06, 0.52, 0.06], [-0.06, 0.69, 0.06], [0.5, 0.69, 0.06]], 0.004, { color: 0x3fc1c9, emissive: 0x0a3030 });
  K.flow('feed', 0x5fb3ff, [[[-0.75, 0.43, -0.45], [-0.75, 0.56, -0.3], [-0.06, 0.56, -0.1], [-0.06, 0.5, -0.05]], [[-0.4, 0.43, -0.45], [-0.4, 0.51, -0.3], [0.0, 0.51, -0.12], [0.0, 0.5, -0.05]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('gen', 0xffb627, [[[0.95, 0.16, -0.2], [0.75, 0.39, -0.3], [-0.4, 0.63, -0.45], [-0.4, 0.44, -0.45]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('tray', 0x3fc1c9, [[[-0.06, 0.7, 0.06], [0.55, 0.7, 0.06]]], { size: 0.01, gap: 0.04, speed: 0.4 });
  C('rack', 'DGX ~130 kg · NVL72 ~1.4 t', '#ffd35a', 0.05, 0.55, 0.25); C('feed', 'paths A + B (2N)', '#8fc0ff', -0.4, 0.72, -0.3); C('ups', 'UPS N+1 · minutes', '#e8edf2', -0.58, 0.12, -0.25);
  C('gen', 'generator · long outage', '#ffb07a', 1.0, 0.4, -0.2); C('tray', 'fibre between racks', '#7ee0e6', 0.45, 0.8, 0.06);
  K.pin('rack', [-0.25, 0.3, 0.25]); K.pin('feed', [-0.75, 0.62, -0.3]); K.pin('ups', [-0.95, 0.12, -0.25]); K.pin('gen', [0.85, 0.3, 0.1]); K.pin('tray', [-0.4, 0.7, 0.06]);
  K.cam('home', [0.0, 1.1, 2.1], [0.0, 0.3, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 1.2, 2.0], [0.0, 0.3, 0.0], { k: 0.95 });
  K.cam('rack', [0.4, 0.7, 1.3], [0, 0, 0], { k: 1.8 }); K.cam('feed', [0.2, 0.9, 1.3], [0, 0, 0], { k: 1.3 }); K.cam('ups', [0.2, 0.7, 1.3], [0, 0, 0], { k: 1.6 }); K.cam('gen', [0.4, 0.8, 1.3], [0, 0, 0], { k: 1.3 }); K.cam('tray', [0.2, 0.9, 1.3], [0, 0, 0], { k: 1.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
