// DC-BUILD 5.3 · Pathways and labeling: a rack row with two tiers above it: a silver busway (power) high, a yellow data tray lower
// with cable bundles at about half fill; TIA-606 grid labels on rack tops and tags on both cable ends; a tablet with the records.
FIG3D.def('dcb-5-3', (K) => {
  const L = K.L, F = L.F, S = 0.2;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 2.6, 0.04, 1.4, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  // floor grid lines
  for (let i = -5; i <= 5; i++) K.box('grid', 0.004, 0.002, 1.3, { color: 0x4a4f57 }, i * 0.24, 0.041, 0);
  const names = ['AB10', 'AB11', 'AB12', 'AB13', 'AB14'];
  for (let i = 0; i < 5; i++) { const x = -0.48 + i * 0.12, g = K.group(x, 0.04, 0); g.scale.setScalar(S); L.rack('rk', 0, 0, 0, { fill: 'servers', door: true }, g);
    L.card('label', [[names[i], 54, '#ffffff']], 0.1, 0.04, x, 0.47, 0.11, null, { bg: '#2f6fbf' }); }
  // busway (power), high tier
  K.rbox('sep', 0.9, 0.05, 0.06, 0.008, { color: 0xc0c5cc, metalness: 0.8, roughness: 0.3 }, -0.24, 0.72, -0.05);
  for (let i = 0; i < 5; i++) { const x = -0.48 + i * 0.12; K.rbox('busway', 0.05, 0.05, 0.04, 0.006, { color: 0xe8c33a, metalness: 0.3 }, x, 0.67, -0.05); K.tube('busway', [[x, 0.645, -0.05], [x, 0.42, -0.05]], 0.006, { color: 0x111111 }, null, { straight: true }); }
  // data tray, lower tier, ~half fill
  const tm = { color: 0xe8c33a, metalness: 0.35, roughness: 0.45 };
  K.rbox('sep', 0.9, 0.006, 0.14, 0.002, tm, -0.24, 0.52, 0.05); for (const z of [-0.02, 0.12]) K.rbox('tray', 0.9, 0.04, 0.006, 0.002, tm, -0.24, 0.54, z);
  const cc = [0x2f6fbf, 0x2fc6c9, 0x2f6fbf, 0xf2c400, 0x2f6fbf, 0x2fc6c9];
  cc.forEach((c, i) => K.cyl('tray', 0.009, 0.9, { color: c, roughness: 0.5 }, -0.24, 0.533 + (i % 2) * 0.012, 0.0 + Math.floor(i / 2) * 0.018, null, 'x', null, 10));
  // fill gauge on the tray end
  K.rbox('fill', 0.012, 0.04, 0.14, 0.002, { color: 0x2a2d31 }, 0.215, 0.54, 0.05); K.rbox('fill', 0.013, 0.04, 0.065, 0.002, { color: 0x7bd389, emissive: 0x113311 }, 0.216, 0.54, 0.018);
  // cable end tags
  for (const x of [-0.48, 0.0]) { K.tube('tag', [[x, 0.53, 0.06], [x, 0.44, 0.12]], 0.005, { color: 0x2f6fbf }); L.card('tag', [['AB1' + (x < 0 ? '0' : '4') + '-P1-24', 30, '#111111']], 0.09, 0.025, x + 0.02, 0.43, 0.14, null, { bg: '#ffffff', edge: '#cccccc' }); }
  // records tablet
  L.screen('records', (c, W, H) => { c.fillStyle = '#e8edf2'; c.font = F(800, 30); c.fillText('Cable records', 20, 44); c.font = F(600, 22); ['AB10-P1-24 → AB14-P1-24', 'AB11-P1-03 → MDA-02-17', 'AB12-PDU-A → BW-1-07'].forEach((l, i) => { c.fillStyle = i % 2 ? '#9aa4b2' : '#cfd6de'; c.fillText(l, 20, 90 + i * 38); }); }, 0.36, 0.22, 0.55, 0.04, 0.3, null, { stand: 0.15, ry: -0.35 });
  K.flow('pw', 0xffc233, [[[-0.7, 0.75, -0.05], [0.22, 0.75, -0.05]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('data', 0x8fc0ff, [[[-0.7, 0.58, 0.05], [0.22, 0.58, 0.05]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('sep', 'power high · data low', '#ffc233', -0.95, 0.65, 0.0); C('fill', '40–50 % fill', '#7bd389', 0.4, 0.56, 0.05); C('label', 'TIA-606 · grid IDs', '#8fc0ff', -0.24, 0.85, 0.0); C('records', 'records', '#e8edf2', 0.55, 0.5, 0.33);
  K.pin('sep', [-0.95, 0.75, 0.0]); K.pin('fill', [0.55, 0.62, 0.05]); K.pin('label', [-0.24, 0.95, 0.0]); K.pin('records', [0.8, 0.5, 0.33]);
  K.cam('home', [0.3, 1.2, 2.2], [-0.1, 0.4, 0.0], { k: 1.0 });
  K.cam('poster', [0.6, 1.1, 2.1], [-0.1, 0.4, 0.0], { k: 1.0 });
  K.cam('sep', [0.5, 0.6, 1.4], [0, 0, 0], { k: 1.3 }); K.cam('fill', [0.9, 0.6, 0.8], [0, 0, 0], { k: 3.0 });
  K.cam('label', [0.2, 0.5, 1.4], [0, 0, 0], { k: 1.3 }); K.cam('records', [0.6, 0.8, 1.6], [0, 0, 0], { k: 2.4 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
