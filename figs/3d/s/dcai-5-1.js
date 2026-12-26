// DC-AI 5.1 · Building and pipes: an NVL72 rack on a thick concrete slab with load arrows and a ramp for delivery; two racks with coolant
// pipes overhead on a drip tray, busway on its own level; and an old raised floor on thin pedestals with a perforated tile and a CRAC unit.
FIG3D.def('dcai-5-1', (K) => {
  const L = K.L, S = 0.2;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = [[-0.95, 0.0], [0.0, -0.1], [0.95, 0.0]];
  L.plinth(P[0][0], P[0][1], 0.38, 0.05, 0xffc233); L.plinth(P[1][0], P[1][1], 0.38, 0.05, 0x5fb3ff); L.plinth(P[2][0], P[2][1], 0.38, 0.05, 0xe0453a);
  const conc = { color: 0xa9a59d, roughness: 0.9 };
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.022), 0.06, x, y, z);
  // floor: slab + rack + ramp
  { const [x, z] = P[0]; K.rbox('floor', 0.5, 0.08, 0.4, 0.006, conc, x, 0.09, z); for (let i = 0; i < 6; i++) K.cyl('floor', 0.003, 0.4, 'steel', x - 0.2 + i * 0.08, 0.1, z, null, 'z', null, 6);
    const g = K.group(x - 0.05, 0.13, z); g.scale.setScalar(S); L.rack('floor', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black' }, g);
    const r = K.rbox('floor', 0.16, 0.012, 0.12, 0.003, { color: 0x6a7580, metalness: 0.6 }, x + 0.25, 0.09, z + 0.1); r.rotation.z = -0.45; }
  // pipes: two racks, drip tray + pipes, busway above on the other side
  { const [x, z] = P[1]; for (const dx of [-0.07, 0.07]) { const g = K.group(x + dx, 0.05, z); g.scale.setScalar(S); L.rack('pipes', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black' }, g); }
    for (const dx of [-0.25, 0.25]) K.cyl('pipes', 0.006, 0.6, 'steel', x + dx, 0.35, z - 0.12, null, null, null, 8);
    K.rbox('pipes', 0.5, 0.01, 0.1, 0.003, { color: 0x9aa4b2, metalness: 0.7 }, x, 0.5, z - 0.1);
    K.cyl('pipes', 0.012, 0.5, { color: 0x3a8fd6, metalness: 0.4 }, x, 0.52, z - 0.12, null, 'x', null, 14); K.cyl('pipes', 0.012, 0.5, { color: 0xd6453a, metalness: 0.4 }, x, 0.52, z - 0.08, null, 'x', null, 14);
    K.tube('pipes', [[x - 0.22, 0.505, z - 0.05], [x + 0.22, 0.505, z - 0.05]], 0.003, { color: 0xf2c400, emissive: 0x332a00 }, null, { straight: true });
    K.rbox('pipes', 0.5, 0.035, 0.05, 0.004, { color: 0xc9783a, metalness: 0.7 }, x, 0.62, z + 0.05); }
  // retro: raised floor
  { const [x, z] = P[2]; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) K.cyl('retro', 0.006, 0.1, 'steel', x - 0.18 + i * 0.12, 0.1, z - 0.12 + j * 0.12, null, null, null, 6);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const perf = i === 2 && j === 2; K.rbox('retro', 0.115, 0.012, 0.115, 0.002, { color: perf ? 0x8a9099 : 0xd9dcd9, metalness: perf ? 0.7 : 0.1, roughness: 0.6 }, x - 0.18 + i * 0.12, 0.156, z - 0.12 + j * 0.12); }
    const g = K.group(x - 0.12, 0.162, z - 0.06); g.scale.setScalar(S); L.rack('retro', 0, 0, 0, { fill: 'servers', door: true }, g);
    L.cabinets('retro', 0, 0, 0, 1, 'ups', { w: 0.9, h: 1.9, d: 0.8, base: '#d7e4ee' }, (() => { const q = K.group(x + 0.15, 0.162, z - 0.06); q.scale.setScalar(S); return q; })()); }
  K.flow('load', 0xffc233, [[[P[0][0] - 0.05, 0.6, P[0][1] + 0.12], [P[0][0] - 0.05, 0.14, P[0][1] + 0.12]], [[P[0][0] + 0.08, 0.6, P[0][1] + 0.12], [P[0][0] + 0.08, 0.14, P[0][1] + 0.12]]], { size: 0.014, gap: 0.04, speed: 0.35 });
  K.flow('pipe', 0x5fb3ff, [[[P[1][0] - 0.25, 0.54, P[1][1] - 0.12], [P[1][0] + 0.25, 0.54, P[1][1] - 0.12]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  C('floor', '~1.4 t · ~2 t/m²', '#ffc233', P[0][0], 0.72, P[0][1]); C('pipes', 'pipes over drip tray · busway apart', '#8fc0ff', P[1][0], 0.76, P[1][1]); C('retro', 'old raised floor · no water', '#ff8a7a', P[2][0], 0.62, P[2][1]);
  K.pin('floor', [P[0][0] - 0.3, 0.3, P[0][1]]); K.pin('pipes', [P[1][0] - 0.33, 0.3, P[1][1]]); K.pin('retro', [P[2][0] - 0.3, 0.3, P[2][1]]);
  K.cam('home', [0.0, 1.3, 2.5], [0.0, 0.3, 0.0], { k: 1.0 });
  K.cam('poster', [0.0, 1.2, 2.4], [0.0, 0.3, 0.0], { k: 0.96 });
  for (const k of ['floor', 'pipes', 'retro']) K.cam(k, [0.25, 0.8, 1.3], [0, 0, 0], { k: 1.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}] };
});
