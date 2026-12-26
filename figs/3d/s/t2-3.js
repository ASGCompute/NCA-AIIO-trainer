// NCA-AIIO 2.3 · Power and cooling: a row of dense AI racks on a contained cold aisle (blue air in, hot air out the back), a rack with a liquid
// rear-door coil on the hot side, a liquid-cooled rack piped to a CDU, and a PUE meter: total facility power over IT power.
FIG3D.def('t2-3', (K) => {
  const L = K.L, F = L.F, S = 0.16;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 2.6, 0.04, 1.5, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.12, t.length * 0.02), 0.055, x, y, z);
  // two rows facing a contained aisle
  for (let i = 0; i < 4; i++) { const a = K.group(-0.85 + i * 0.12, 0.04, -0.28); a.rotation.y = 0; a.scale.setScalar(S); L.rack('rack', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black' }, a);
    const b = K.group(-0.85 + i * 0.12, 0.04, 0.28); b.rotation.y = Math.PI; b.scale.setScalar(S); L.rack('rack', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black' }, b); }
  K.box('cold', 0.5, 0.005, 0.38, { color: 0xbfe0ff, transparent: true, opacity: 0.3, roughness: 0.05 }, -0.67, 0.4, 0);
  for (const x of [-0.93, -0.41]) K.box('cold', 0.005, 0.36, 0.38, { color: 0xbfe0ff, transparent: true, opacity: 0.25, roughness: 0.05 }, x, 0.22, 0);
  // RDHx rack (hot side door coil)
  { const g = K.group(0.05, 0.04, -0.15); g.scale.setScalar(S); L.rack('rdhx', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black' }, g);
    K.rbox('rdhx', 0.1, 0.33, 0.025, 0.005, { color: 0x6a7580, metalness: 0.6 }, 0.05, 0.21, -0.26); for (let i = 0; i < 12; i++) K.box('rdhx', 0.09, 0.003, 0.027, { color: 0x9aa4b2, metalness: 0.8 }, 0.05, 0.07 + i * 0.026, -0.26); }
  // DLC rack + CDU
  { const g = K.group(0.45, 0.04, -0.15); g.scale.setScalar(S); L.rack('cdu', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black' }, g);
    L.cabinets('cdu', 0, 0, 0, 1, 'ups', { w: 0.8, h: 2.0, d: 1.0, base: '#cfe0ef' }, (() => { const q = K.group(0.62, 0.04, -0.15); q.scale.setScalar(S); return q; })());
    K.tube('cdu', [[0.43, 0.3, -0.25], [0.43, 0.4, -0.27], [0.6, 0.4, -0.27], [0.6, 0.34, -0.25]], 0.008, { color: 0x3a8fd6, metalness: 0.4 }); K.tube('cdu', [[0.47, 0.3, -0.25], [0.47, 0.43, -0.29], [0.64, 0.43, -0.29], [0.64, 0.34, -0.25]], 0.008, { color: 0xd6453a, metalness: 0.4 }); }
  // PUE meter
  L.screen('pue', (c, W, H) => { c.fillStyle = '#9aa4b2'; c.font = F(700, 34); c.fillText('facility 1.5 MW', 24, 60); c.fillText('IT 1.0 MW', 24, 110); c.fillStyle = '#76b900'; c.font = F(800, 70); c.fillText('PUE 1.5', 24, H - 30); }, 0.28, 0.2, 1.0, 0.04, 0.2, null, { stand: 0.12, ry: -0.3 });
  K.flow('cold', 0x5fb3ff, [[[-0.67, 0.06, 0], [-0.67, 0.2, -0.15], [-0.67, 0.2, -0.45]], [[-0.79, 0.06, 0], [-0.79, 0.25, 0.15], [-0.79, 0.25, 0.45]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  K.flow('rdhx', 0xff6a3d, [[[0.05, 0.25, -0.05], [0.05, 0.25, -0.26]], [[0.05, 0.25, -0.27], [0.05, 0.25, -0.45]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  K.flow('cdu', 0x5fb3ff, [[[0.6, 0.41, -0.27], [0.43, 0.41, -0.27], [0.43, 0.3, -0.25]]], { size: 0.01, gap: 0.03, speed: 0.35 });
  C('rack', '40–130+ kW per rack', '#ff8a3d', -0.67, 0.5, 0.3); C('cold', 'contained cold aisle', '#8fc0ff', -0.67, 0.47, 0); C('rdhx', 'rear-door coil', '#ffb07a', 0.05, 0.47, -0.15);
  C('cdu', 'cold plates → CDU', '#8fc0ff', 0.54, 0.52, -0.15); C('pue', 'total ÷ IT', '#a6e05a', 1.0, 0.42, 0.2);
  K.pin('rack', [-1.0, 0.3, 0.35]); K.pin('cold', [-0.95, 0.42, 0]); K.pin('rdhx', [-0.08, 0.36, -0.05]); K.pin('cdu', [0.3, 0.36, -0.05]); K.pin('pue', [0.78, 0.36, 0.2]);
  K.cam('home', [0.2, 1.3, 2.0], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 1.2, 1.9], [0.0, 0.2, 0.0], { k: 0.95 });
  K.cam('rack', [0.4, 0.9, 1.4], [0, 0, 0], { k: 1.3 }); K.cam('cold', [0.1, 1.2, 1.2], [0, 0, 0], { k: 1.6 }); K.cam('rdhx', [0.5, 0.7, -1.2], [0, 0, 0], { k: 2.2 });
  K.cam('cdu', [0.6, 0.7, 1.2], [0, 0, 0], { k: 1.8 }); K.cam('pue', [-0.2, 0.5, 1.2], [0, 0, 0], { k: 1.6 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
