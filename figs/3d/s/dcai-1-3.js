// DC-AI 1.3 · Sizing cluster power: 14 AI racks in two rows (1,000 GPUs ≈ 1.8 MW), network and storage racks beside them, a transformer
// fed from a pylon with the × PUE total, and two lead-time bars: GPUs in months, grid and substation in years.
FIG3D.def('dcai-1-3', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 3.0, 0.04, 1.6, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const R = (p, x, z, o, ry = 0) => { const g = K.group(x, 0.04, z); g.scale.setScalar(0.13); g.rotation.y = ry; L.rack(p, 0, 0, 0, o, g); };
  for (let i = 0; i < 7; i++) { R('racks', -1.0 + i * 0.085, -0.25, { fill: 'gpu', n: 5, frame: 'black' }); R('racks', -1.0 + i * 0.085, 0.05, { fill: 'gpu', n: 5, frame: 'black' }, Math.PI); }
  for (let i = 0; i < 2; i++) R('extra', -0.3 + i * 0.085, -0.25, { fill: 'servers', door: true }); R('extra', -0.3, 0.05, { fill: 'servers', door: true }, Math.PI);
  K.rbox('extra', 0.2, 0.004, 0.42, 0.002, { color: 0x5fb3ff, emissive: 0x112244 }, -0.26, 0.043, -0.1);
  // transformer + pylon
  { const g = K.group(0.45, 0.04, -0.15); g.scale.setScalar(0.12); L.transformer('pue', 0, 0, 0, 1, g); }
  { const g = K.group(1.05, 0, -0.45); g.scale.setScalar(0.25); L.pylon('pue', 0, 0, 2.4, g); }
  // lead time bars
  const ZT = 0.5;
  K.rbox('time', 0.18, 0.04, 0.06, 0.01, { color: 0x7bd389, metalness: 0.3 }, -0.6, 0.06, ZT);
  K.rbox('time', 1.2, 0.04, 0.06, 0.01, { color: 0xff8a3d, metalness: 0.3 }, 0.0, 0.06, ZT + 0.14);
  for (let i = 0; i <= 5; i++) K.box('time', 0.003, 0.002, 0.3, { color: 0x4a4f57 }, -0.69 + i * 0.25, 0.042, ZT + 0.07);
  K.flow('grid', 0xffc233, [[[1.05, 0.55, -0.45], [0.5, 0.25, -0.15]], [[0.4, 0.2, -0.15], [-0.4, 0.38, -0.1]]], { size: 0.014, gap: 0.05, speed: 0.45 });
  const C = (p, lines, x, y, z, w = 0.5, h = 0.1) => L.card(p, lines, w, h, x, y, z);
  C('racks', [['1,000 GPU ÷ 72 ≈ 14 racks', 34, '#e8edf2'], ['14 × 130 kW ≈ 1.8 MW', 34, '#ff8a3d']], -0.75, 0.45, -0.1);
  C('extra', [['+ network · storage', 36, '#8fc0ff'], ['~5–10 %', 36, '#9aa4b2']], -0.25, 0.36, 0.28, 0.4);
  C('pue', [['× PUE 1.2', 44, '#ffc233'], ['≈ 2.2–2.4 MW from grid', 32, '#e8edf2']], 0.55, 0.42, -0.15, 0.46);
  L.card('time', [['GPUs · months', 36, '#7bd389']], 0.26, 0.05, -0.6, 0.13, ZT); L.card('time', [['grid · substation · years', 36, '#ff8a3d']], 0.46, 0.05, 0.0, 0.13, ZT + 0.14);
  K.pin('racks', [-1.05, 0.52, -0.1]); K.pin('extra', [-0.48, 0.42, 0.28]); K.pin('pue', [0.82, 0.48, -0.15]); K.pin('time', [0.65, 0.18, ZT + 0.14]);
  K.cam('home', [0.1, 1.5, 2.4], [-0.1, 0.15, 0.05], { k: 1.0 });
  K.cam('poster', [0.4, 1.4, 2.3], [-0.1, 0.15, 0.05], { k: 1.0 });
  for (const k of ['racks', 'extra', 'pue', 'time']) K.cam(k, [0.2, 0.9, 1.5], [0, 0, 0], { k: k === 'extra' ? 1.6 : 1.2 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
