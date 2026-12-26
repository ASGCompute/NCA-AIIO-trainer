// DC-AI 6.2 · Operating a liquid hall: a CDU with gauges next to a DCIM screen listing supply/return temperature, ΔT, flow, pressure, filter ΔP and
// tank level; a PUE dial around 1.1–1.2 with 1.0 out of reach; and a manifold where a leak rope tripped, the section valve is closed and a technician checks.
FIG3D.def('dcai-6-2', (K) => {
  const L = K.L, F = L.F, S = 0.2;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = [[-0.95, 0.0], [0.0, -0.1], [0.95, 0.0]];
  L.plinth(P[0][0], P[0][1], 0.38, 0.05, 0x5fb3ff); L.plinth(P[1][0], P[1][1], 0.38, 0.05, 0x7bd389); L.plinth(P[2][0], P[2][1], 0.38, 0.05, 0xf2c400);
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.022), 0.06, x, y, z);
  // watch
  { const [x, z] = P[0]; L.cabinets('watch', 0, 0, 0, 1, 'ups', { w: 0.8, h: 2.0, d: 1.0, base: '#cfe0ef' }, (() => { const g = K.group(x - 0.17, 0.05, z - 0.05); g.scale.setScalar(S); return g; })());
    L.screen('watch', (c, W, H) => { const rows = [['T supply', 'OK', '#7bd389'], ['T return', 'OK', '#7bd389'], ['ΔT', 'OK', '#7bd389'], ['flow', 'OK', '#7bd389'], ['pressure', 'OK', '#7bd389'], ['filter ΔP', 'watch', '#ffc233'], ['tank level', 'OK', '#7bd389']];
      c.font = F(700, 34); rows.forEach(([a, b, col], i) => { c.fillStyle = '#9aa4b2'; c.fillText(a, 24, 52 + i * 50); c.fillStyle = col; c.fillText(b, W - 150, 52 + i * 50); }); }, 0.3, 0.22, x + 0.12, 0.05, z + 0.08, null, { stand: 0.1, ry: -0.12 }); }
  // PUE dial
  { const [x, z] = P[1]; L.screen('pue', (c, W, H) => { const cx = W / 2, cy = H * 0.78, r = H * 0.62; const arc = (a0, a1, col) => { c.strokeStyle = col; c.lineWidth = 34; c.beginPath(); c.arc(cx, cy, r, a0, a1); c.stroke(); };
      arc(Math.PI, Math.PI * 1.18, '#3a414b'); arc(Math.PI * 1.18, Math.PI * 1.45, '#7bd389'); arc(Math.PI * 1.45, Math.PI * 2, '#e0453a');
      c.strokeStyle = '#ffffff'; c.lineWidth = 8; c.beginPath(); c.moveTo(cx, cy); const a = Math.PI * 1.3; c.lineTo(cx + Math.cos(a) * r * 0.85, cy + Math.sin(a) * r * 0.85); c.stroke();
      c.fillStyle = '#e8edf2'; c.font = F(800, 40); c.fillText('1.0', cx - r - 30, cy + 48); c.fillText('1.15', cx - 40, cy + 60); c.fillText('1.5', cx + r - 30, cy + 48); c.fillStyle = '#7bd389'; c.font = F(800, 46); c.fillText('PUE', cx - 46, cy - r * 0.35); }, 0.3, 0.2, x, 0.05, z, null, { stand: 0.12 }); }
  // EOP
  { const [x, z] = P[2]; K.cyl('eop', 0.014, 0.5, { color: 0x3a8fd6, metalness: 0.4 }, x, 0.35, z - 0.12, null, 'x', null, 14); K.cyl('eop', 0.014, 0.5, { color: 0xd6453a, metalness: 0.4 }, x, 0.39, z - 0.08, null, 'x', null, 14);
    const g = K.group(x - 0.08, 0.05, z - 0.12); g.scale.setScalar(S); L.rack('eop', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black' }, g);
    K.cyl('eop', 0.02, 0.03, { color: 0xc0c5cc, metalness: 0.8 }, x + 0.12, 0.35, z - 0.12, null, null, null, 14); K.rbox('eop', 0.08, 0.01, 0.016, 0.003, { color: 0xe0453a }, x + 0.12, 0.375, z - 0.12);
    K.rbox('eop', 0.3, 0.012, 0.16, 0.003, { color: 0x9aa4b2, metalness: 0.7 }, x, 0.06, z + 0.06); K.tube('eop', [[x - 0.14, 0.07, z + 0.08], [x + 0.14, 0.07, z + 0.08]], 0.004, { color: 0xf2c400, emissive: 0x554400 }, null, { straight: true });
    L.person('eop', x + 0.22, 0.05, z + 0.16, -0.6, 0xe08a1a, undefined, null, 0.8); }
  K.flow('data', 0x8fc0ff, [[[P[0][0] - 0.1, 0.3, P[0][1]], [P[0][0] + 0.08, 0.25, P[0][1] + 0.05]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('leak', 0xf2c400, [[[P[2][0] - 0.14, 0.09, P[2][1] + 0.08], [P[2][0] + 0.14, 0.09, P[2][1] + 0.08]]], { size: 0.01, gap: 0.03, speed: 0.4 });
  C('watch', 'loop signals → DCIM', '#8fc0ff', P[0][0], 0.6, P[0][1]); C('pue', 'annual PUE 1.1–1.2', '#7bd389', P[1][0], 0.52, P[1][1]); C('eop', 'confirm · isolate · agree', '#f2c400', P[2][0], 0.62, P[2][1]);
  K.pin('watch', [P[0][0] - 0.3, 0.08, P[0][1] + 0.3]); K.pin('pue', [P[1][0] - 0.3, 0.12, P[1][1] + 0.18]); K.pin('eop', [P[2][0] - 0.3, 0.08, P[2][1] + 0.3]);
  K.cam('home', [0.0, 1.3, 2.5], [0.0, 0.25, 0.0], { k: 1.0 });
  K.cam('poster', [0.0, 1.2, 2.4], [0.0, 0.25, 0.0], { k: 0.96 });
  for (const k of ['watch', 'pue', 'eop']) K.cam(k, [0.25, 0.8, 1.3], [0, 0, 0], { k: 1.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}] };
});
