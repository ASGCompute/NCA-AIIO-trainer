// NCA-AIIO 2.5+ · The ladder of scale on six rising plinths: one Blackwell package (two dies, HBM), a superchip board (one CPU, two GPUs),
// a 1U liquid-cooled tray with two superchips, an NVL72 rack, a SuperPOD row of eight racks with a network bar, and an AI factory campus
// fed by a substation. Own drawing, not to scale.
FIG3D.def('t2-5b', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  const ids = ['chip', 'superchip', 'tray', 'rack', 'pod', 'factory'], P = {};
  ids.forEach((id, i) => { const x = -1.5 + i * 0.6, h = 0.05 + i * 0.04, z = 0.3 - i * 0.12; P[id] = [x, h, z]; K.cyl(null, 0.27, h, { color: 0x14202d, roughness: 0.8 }, x, h / 2, z, null, null, 0.25, 48); K.cyl(null, 0.272, 0.008, { color: 0x76b900, emissive: 0x76b900, emissiveIntensity: 0.6 }, x, h - 0.006, z, null, null, null, 48); });
  const sub = { color: 0x1b3a2a, roughness: 0.6 }, die = { color: 0x2a3340, metalness: 0.85, roughness: 0.22 }, hb = { color: 0x3a3f46, metalness: 0.6, roughness: 0.35 };
  const pkg = (p, x, y, z, s) => { K.rbox(p, 0.2 * s, 0.01 * s, 0.16 * s, 0.003, sub, x, y + 0.005 * s, z); for (const dx of [-0.026, 0.026]) K.rbox(p, 0.048 * s, 0.01 * s, 0.1 * s, 0.002, die, x + dx * s, y + 0.014 * s, z); for (let k = 0; k < 8; k++) K.rbox(p, 0.022 * s, 0.014 * s, 0.03 * s, 0.002, hb, x + (k % 2 ? 1 : -1) * 0.075 * s, y + 0.016 * s, z - 0.05 * s + Math.floor(k / 2) * 0.033 * s); };
  { const [x, y, z] = P.chip; pkg('chip', x, y, z, 1.6); }
  { const [x, y, z] = P.superchip; K.rbox('superchip', 0.4, 0.012, 0.26, 0.004, sub, x, y + 0.006, z); pkg('superchip', x - 0.1, y + 0.012, z, 0.8); pkg('superchip', x + 0.1, y + 0.012, z, 0.8); K.rbox('superchip', 0.07, 0.012, 0.07, 0.003, { color: 0x5fb3ff, metalness: 0.6 }, x, y + 0.02, z + 0.09); }
  { const [x, y, z] = P.tray; K.rbox('tray', 0.42, 0.04, 0.34, 0.005, { color: 0x2a2e34, metalness: 0.6 }, x, y + 0.02, z); for (const dz of [-0.08, 0.08]) { K.rbox('tray', 0.3, 0.012, 0.12, 0.004, { color: 0xc9783a, metalness: 0.8, roughness: 0.3 }, x, y + 0.046, z + dz); } K.cyl('tray', 0.006, 0.36, { color: 0x3a8fd6 }, x - 0.17, y + 0.05, z, null, 'z', null, 8); K.cyl('tray', 0.006, 0.36, { color: 0xd6453a }, x + 0.17, y + 0.05, z, null, 'z', null, 8); }
  { const [x, y, z] = P.rack; const g = K.group(x, y, z); g.scale.setScalar(0.24); L.rack('rack', 0, 0, 0, { fill: 'gpu', n: 6, frame: 'black' }, g); }
  { const [x, y, z] = P.pod; for (let i = 0; i < 8; i++) { const g = K.group(x - 0.21 + i * 0.06, y, z); g.scale.setScalar(0.1); L.rack('pod', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black' }, g); } K.rbox('pod', 0.5, 0.008, 0.03, 0.003, { color: 0x3fc1c9, emissive: 0x0a3030 }, x, y + 0.25, z); }
  { const [x, y, z] = P.factory; for (let i = 0; i < 2; i++) { const g = K.group(x - 0.08 + i * 0.16, y, z - 0.05); g.scale.setScalar(0.05); L.building('factory', 0, 0, 2.6, 3.4, 1.6, { roof: false }, g); } const t = K.group(x + 0.18, y, z + 0.14); t.scale.setScalar(0.05); L.transformer('factory', 0, 0, 0, 1, t); }
  K.flow('pod', 0x3fc1c9, [[[P.pod[0] - 0.25, P.pod[1] + 0.26, P.pod[2]], [P.pod[0] + 0.25, P.pod[1] + 0.26, P.pod[2]]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('factory', 0xffb627, [[[P.factory[0] + 0.25, P.factory[1] + 0.03, P.factory[2] + 0.2], [P.factory[0] + 0.18, P.factory[1] + 0.03, P.factory[2] + 0.14], [P.factory[0], P.factory[1] + 0.03, P.factory[2] + 0.05]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  const lab = { chip: '1 GPU · ~1 kW', superchip: '1 CPU + 2 GPUs', tray: '4 GPUs · 1U', rack: '72 GPUs · ~120 kW', pod: '576 GPUs · ~1 MW', factory: '100,000 GPUs · ~200 MW' };
  ids.forEach((id) => { C(id, lab[id], '#a6e05a', P[id][0], P[id][1] + (id === 'rack' ? 0.56 : 0.34), P[id][2]); K.pin(id, [P[id][0] - 0.22, P[id][1] + 0.02, P[id][2] + 0.24]); });
  K.cam('home', [0.0, 1.3, 2.4], [0.0, 0.25, 0.0], { k: 1.0 });
  K.cam('poster', [0.0, 1.2, 2.3], [0.0, 0.25, 0.0], { k: 0.95 });
  for (const id of ids) K.cam(id, [0.15, 0.6, 1.0], [0, 0, 0], { k: id === 'rack' ? 1.4 : 2.2 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, { cam: 'home' }, { cam: 'home' }] };
});
