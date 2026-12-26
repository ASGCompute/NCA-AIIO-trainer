// DC-BUILD 8.1 · PUE as two stacks of a year's energy: IT at the bottom (100), then cooling (grey), power losses (copper) and lighting (gold).
// Left: a legacy site, 160 → PUE 1.6. Right: a modern site, 120 → PUE 1.2.
FIG3D.def('dcb-8-1', (K) => {
  const L = K.L, F = L.F, U = 0.0042;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  L.plinth(-0.45, 0, 0.36, 0.05, 0xff8a3d); L.plinth(0.45, 0, 0.36, 0.05, 0x7bd389);
  const mats = { it: { color: 0x1f3a5f, metalness: 0.3, roughness: 0.45 }, cool: { color: 0x9aa4b2, metalness: 0.5, roughness: 0.35 }, loss: { color: 0xc9783a, metalness: 0.8, roughness: 0.3 }, light: { color: 0xe2b33a, metalness: 0.7, roughness: 0.3 } };
  const stack = (x, v) => { let y = 0.05; ['it', 'cool', 'loss', 'light'].forEach((k) => { const h = v[k] * U; K.rbox(k, 0.3, h - 0.004, 0.3, 0.01, mats[k], x, y + h / 2, 0); y += h; }); return y; };
  const t1 = stack(-0.45, { it: 100, cool: 45, loss: 10, light: 5 }), t2 = stack(0.45, { it: 100, cool: 12, loss: 6, light: 2 });
  // server texture lines on IT blocks
  for (const x of [-0.45, 0.45]) for (let i = 0; i < 10; i++) K.box('it', 0.26, 0.003, 0.002, { color: 0x5fb3ff, emissive: 0x112244 }, x, 0.08 + i * 0.04, 0.151);
  const C = (p, lines, x, y, z) => L.card(p, lines, 0.36, 0.1, x, y, z);
  C('it', [['IT = 100', 46, '#8fc0ff']], 0, 0.28, 0.2);
  C('cool', [['cooling', 46, '#cfd6de'], ['45 vs 12', 36, '#9aa4b2']], -0.95, 0.58, 0);
  C('loss', [['power losses', 40, '#ffb07a'], ['10 vs 6', 36, '#9aa4b2']], 0.95, 0.5, 0);
  C('light', [['lighting · other', 36, '#ffd36a'], ['5 vs 2', 36, '#9aa4b2']], 0.95, 0.66, 0);
  C('pue', [['160 ÷ 100 = 1.6', 44, '#ff8a3d']], -0.45, t1 + 0.1, 0); L.card('pue', [['120 ÷ 100 = 1.2', 44, '#7bd389']], 0.36, 0.1, 0.45, t2 + 0.1, 0);
  K.flow('it', 0x5fb3ff, [[[-0.2, 0.08, 0.2], [-0.2, 0.45, 0.2]], [[0.2, 0.08, 0.2], [0.2, 0.45, 0.2]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('cool', 0xcfd6de, [[[-0.78, 0.55, 0], [-0.62, 0.55, 0]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('loss', 0xffb07a, [[[0.78, 0.5, 0], [0.62, 0.5, 0]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('light', 0xffd36a, [[[0.78, 0.66, 0], [0.62, 0.55, 0]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('pue', 0xffffff, [[[-0.45, t1 + 0.02, 0.17], [-0.45, t1 + 0.05, 0.17]], [[0.45, t2 + 0.02, 0.17], [0.45, t2 + 0.05, 0.17]]], { size: 0.01, gap: 0.02, speed: 0.2 });
  K.pin('it', [-0.25, 0.34, 0.2]); K.pin('cool', [-1.2, 0.64, 0]); K.pin('loss', [1.2, 0.56, 0]); K.pin('light', [1.2, 0.72, 0]); K.pin('pue', [-0.7, t1 + 0.16, 0]);
  K.cam('home', [0.0, 1.0, 2.4], [0.0, 0.35, 0.0], { k: 1.0 });
  K.cam('poster', [0.4, 1.0, 2.3], [0.0, 0.35, 0.0], { k: 1.0 });
  for (const k of ['it', 'cool', 'loss', 'light', 'pue']) K.cam(k, [0.2, 0.7, 1.6], [0, 0, 0], { k: 1.2 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
