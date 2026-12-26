// DC-AI 3.3 · Coolant, filters, leaks: a cold plate cut open to show its micro-channel fins; a CDU filter housing with a differential pressure
// dial; a drum of PG25; a manifold with dripless quick disconnects over a drip tray, a yellow rope leak sensor and a red isolation valve.
FIG3D.def('dcai-3-3', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = [[-1.15, 0.0], [-0.4, -0.15], [0.35, 0.0], [1.1, -0.15]], col = [0xc9783a, 0x5fb3ff, 0x7bd389, 0xf2c400];
  P.forEach(([x, z], i) => L.plinth(x, z, 0.32, 0.05, col[i]));
  const cu = { color: 0xc9783a, metalness: 0.85, roughness: 0.3 };
  // cold plate cutaway
  { const [x, z] = P[0]; K.rbox('chan', 0.36, 0.02, 0.26, 0.006, cu, x, 0.07, z); for (let i = 0; i < 22; i++) K.box('chan', 0.004, 0.05, 0.2, cu, x - 0.13 + i * 0.0125, 0.105, z); K.rbox('chan', 0.36, 0.012, 0.13, 0.004, { color: 0xd99a5a, metalness: 0.8, roughness: 0.3, transparent: true, opacity: 0.5 }, x, 0.135, z - 0.065);
    for (const [dx, c] of [[-0.2, 0x3a8fd6], [0.2, 0xd6453a]]) K.cyl('chan', 0.016, 0.06, { color: c, metalness: 0.4 }, x + dx, 0.1, z, null, 'x', null, 14); }
  // filter
  { const [x, z] = P[1]; K.cyl('filter', 0.06, 0.24, { color: 0xc0c5cc, metalness: 0.85, roughness: 0.3 }, x, 0.18, z, null, null, null, 28); K.cyl('filter', 0.07, 0.03, { color: 0x6a7580, metalness: 0.7 }, x, 0.31, z, null, null, null, 28);
    for (const dx of [-0.13, 0.13]) K.cyl('filter', 0.018, 0.1, { color: 0x3a8fd6, metalness: 0.4 }, x + dx * 0.7, 0.22, z, null, 'x', null, 14);
    L.screen('filter', (c, W, H) => { c.fillStyle = '#f2f2f2'; c.beginPath(); c.arc(W / 2, H / 2, H * 0.45, 0, 7); c.fill(); c.strokeStyle = '#7bd389'; c.lineWidth = 14; c.beginPath(); c.arc(W / 2, H / 2, H * 0.36, Math.PI * 0.8, Math.PI * 1.5); c.stroke(); c.strokeStyle = '#e0453a'; c.beginPath(); c.arc(W / 2, H / 2, H * 0.36, Math.PI * 1.9, Math.PI * 2.2); c.stroke(); c.strokeStyle = '#111'; c.lineWidth = 6; c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W / 2 - 50, H / 2 - 40); c.stroke(); c.fillStyle = '#111'; c.font = F(800, 22); c.fillText('ΔP', W / 2 - 16, H * 0.8); }, 0.1, 0.1, x + 0.15, 0.05, z + 0.1, null, { stand: 0.12, ry: -0.3, bg: '#222' }); }
  // PG25 drum
  { const [x, z] = P[2]; K.cyl('pg25', 0.1, 0.26, { color: 0x2f6fbf, metalness: 0.3, roughness: 0.45 }, x, 0.18, z, null, null, null, 32); for (const y of [0.1, 0.26]) K.cyl('pg25', 0.103, 0.012, { color: 0x24548f }, x, y, z, null, null, null, 32);
    L.card('pg25', [['PG25', 60, '#ffffff'], ['25 % glycol + inhibitors', 26, '#cfe0ef']], 0.16, 0.08, x, 0.2, z + 0.102, null, { bg: '#1f4a80', edge: '#1f4a80' }); }
  // leak protection
  { const [x, z] = P[3]; K.rbox('leak', 0.4, 0.015, 0.2, 0.004, { color: 0x9aa4b2, metalness: 0.7 }, x, 0.06, z); K.rbox('leak', 0.4, 0.02, 0.004, 0.002, { color: 0x9aa4b2, metalness: 0.7 }, x, 0.075, z + 0.1); K.rbox('leak', 0.4, 0.02, 0.004, 0.002, { color: 0x9aa4b2, metalness: 0.7 }, x, 0.075, z - 0.1);
    K.cyl('leak', 0.016, 0.38, { color: 0x3a8fd6, metalness: 0.4 }, x, 0.24, z - 0.03, null, 'x', null, 16); K.cyl('leak', 0.016, 0.38, { color: 0xd6453a, metalness: 0.4 }, x, 0.24, z + 0.03, null, 'x', null, 16);
    for (let i = 0; i < 4; i++) for (const dz of [-0.03, 0.03]) { K.cyl('leak', 0.01, 0.04, { color: 0xc0c5cc, metalness: 0.85 }, x - 0.13 + i * 0.085, 0.21, z + dz, null, null, null, 14); K.cyl('leak', 0.006, 0.1, { color: 0x111111 }, x - 0.13 + i * 0.085, 0.14, z + dz, null, null, null, 10); }
    K.tube('leak', [[x - 0.2, 0.072, z + 0.06], [x + 0.2, 0.072, z + 0.06]], 0.004, { color: 0xf2c400, emissive: 0x332a00 }, null, { straight: true });
    K.cyl('leak', 0.02, 0.03, { color: 0xc0c5cc, metalness: 0.8 }, x + 0.17, 0.24, z - 0.03, null, null, null, 14); K.rbox('leak', 0.06, 0.008, 0.012, 0.003, { color: 0xe0453a }, x + 0.2, 0.26, z - 0.03); }
  K.flow('flow', 0x5fb3ff, [[[P[0][0] - 0.2, 0.12, P[0][1] + 0.03], [P[0][0] + 0.2, 0.12, P[0][1] + 0.03]]], { size: 0.01, gap: 0.03, speed: 0.3 });
  K.flow('loop', 0x5fb3ff, [[[P[1][0] - 0.18, 0.22, P[1][1]], [P[1][0], 0.22, P[1][1]], [P[1][0] + 0.18, 0.22, P[1][1]]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  K.flow('leak', 0xf2c400, [[[P[3][0] - 0.2, 0.09, P[3][1] + 0.06], [P[3][0] + 0.2, 0.09, P[3][1] + 0.06]]], { size: 0.01, gap: 0.04, speed: 0.4 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('chan', 'channels < 1 mm', '#ffb07a', P[0][0], 0.3, P[0][1]); C('filter', 'filter 25–50 µm · ΔP', '#8fc0ff', P[1][0], 0.45, P[1][1]);
  C('pg25', 'chemistry per vendor', '#7bd389', P[2][0], 0.42, P[2][1]); C('leak', 'UQD · sensors · tray · valve', '#f2c400', P[3][0], 0.42, P[3][1]);
  P.forEach(([x, z], i) => K.pin(['chan', 'filter', 'pg25', 'leak'][i], [x - 0.26, i % 2 ? 0.5 : 0.3, z]));
  K.cam('home', [0.0, 1.3, 2.5], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('poster', [0.0, 1.2, 2.4], [0.0, 0.2, 0.0], { k: 0.96 });
  for (const k of ['chan', 'filter', 'pg25', 'leak']) K.cam(k, [0.2, 0.7, 1.2], [0, 0, 0], { k: 1.4 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
