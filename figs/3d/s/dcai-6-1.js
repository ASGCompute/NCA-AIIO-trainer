// DC-AI 6.1 · Commissioning: a supply/return header with a temporary bypass hose instead of racks, a flushing cart with a pump and filter and a
// sample bottle; water load banks on the manifolds plus an air load bank; and real racks at peak with a power swing trace on a screen.
FIG3D.def('dcai-6-1', (K) => {
  const L = K.L, F = L.F, S = 0.2;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = [[-0.95, 0.0], [0.0, -0.1], [0.95, 0.0]];
  L.plinth(P[0][0], P[0][1], 0.38, 0.05, 0x5fb3ff); L.plinth(P[1][0], P[1][1], 0.38, 0.05, 0xff8a3d); L.plinth(P[2][0], P[2][1], 0.38, 0.05, 0xffc233);
  const blue = { color: 0x3a8fd6, metalness: 0.4, roughness: 0.4 }, red = { color: 0xd6453a, metalness: 0.4, roughness: 0.4 };
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.022), 0.06, x, y, z);
  // flush
  { const [x, z] = P[0]; K.cyl('flush', 0.014, 0.5, blue, x, 0.3, z - 0.15, null, 'x', null, 14); K.cyl('flush', 0.014, 0.5, red, x, 0.34, z - 0.15, null, 'x', null, 14);
    for (const dx of [-0.15, 0, 0.15]) K.tube('flush', [[x + dx - 0.02, 0.29, z - 0.14], [x + dx - 0.02, 0.2, z - 0.05], [x + dx + 0.02, 0.2, z - 0.05], [x + dx + 0.02, 0.33, z - 0.14]], 0.006, { color: 0x222222, roughness: 0.7 });
    K.rbox('flush', 0.2, 0.1, 0.12, 0.01, { color: 0x2f6fbf, metalness: 0.3 }, x, 0.12, z + 0.15); K.cyl('flush', 0.03, 0.12, { color: 0xc0c5cc, metalness: 0.8 }, x + 0.06, 0.23, z + 0.15, null, null, null, 18);
    for (const dx of [-0.08, 0.08]) K.cyl('flush', 0.02, 0.012, { color: 0x111 }, x + dx, 0.07, z + 0.2, null, 'x', null, 14);
    K.cyl('flush', 0.018, 0.05, { color: 0xe8f4ff, transparent: true, opacity: 0.6 }, x - 0.15, 0.08, z + 0.2, null, null, null, 14); }
  // load banks
  { const [x, z] = P[1]; K.cyl('bank', 0.014, 0.5, blue, x, 0.32, z - 0.15, null, 'x', null, 14); K.cyl('bank', 0.014, 0.5, red, x, 0.36, z - 0.15, null, 'x', null, 14);
    for (const dx of [-0.12, 0.05]) { K.rbox('bank', 0.13, 0.2, 0.12, 0.01, { color: 0xb8bec5, metalness: 0.5 }, x + dx, 0.15, z - 0.02); L.screen('bank', (c, W, H) => { c.fillStyle = '#ff8a3d'; c.font = F(800, 70); c.fillText('kW', W * 0.25, H * 0.7); }, 0.06, 0.03, x + dx, 0.2, z + 0.042, null, { stand: 0 });
      K.tube('bank', [[x + dx - 0.03, 0.25, z - 0.05], [x + dx - 0.03, 0.31, z - 0.14]], 0.005, blue); K.tube('bank', [[x + dx + 0.03, 0.25, z - 0.05], [x + dx + 0.03, 0.35, z - 0.14]], 0.005, red); }
    K.rbox('bank', 0.12, 0.12, 0.1, 0.01, { color: 0x3a3f46, metalness: 0.5 }, x + 0.22, 0.11, z + 0.12); L.fan('bank', 0.04, x + 0.22, 0.172, z + 0.12); }
  // burn-in
  { const [x, z] = P[2]; for (const dx of [-0.14, 0, 0.14]) { const g = K.group(x + dx, 0.05, z - 0.08); g.scale.setScalar(S); L.rack('burn', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black' }, g); }
    L.screen('burn', (c, W, H) => { c.strokeStyle = '#ffc233'; c.lineWidth = 6; c.beginPath(); for (let i = 0; i <= 40; i++) { const xx = 20 + i * (W - 40) / 40, yy = (i % 8 < 4) ? H * 0.3 : H * 0.72; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.fillStyle = '#9aa4b2'; c.font = F(700, 30); c.fillText('MW', 20, 40); }, 0.24, 0.12, x, 0.05, z + 0.22, null, { stand: 0.1 }); }
  K.flow('flush', 0x5fb3ff, [[[P[0][0] - 0.25, 0.3, P[0][1] - 0.15], [P[0][0] + 0.25, 0.3, P[0][1] - 0.15]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('heat', 0xff6a3d, [[[P[1][0] - 0.25, 0.36, P[1][1] - 0.15], [P[1][0] + 0.25, 0.36, P[1][1] - 0.15]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('air', 0xffa15a, [[[P[1][0] + 0.22, 0.2, P[1][1] + 0.12], [P[1][0] + 0.22, 0.4, P[1][1] + 0.12]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  K.flow('swing', 0xffc233, [[[P[2][0] - 0.2, 0.5, P[2][1] - 0.02], [P[2][0] + 0.2, 0.5, P[2][1] - 0.02]]], { size: 0.012, gap: 0.03, speed: 0.6 });
  C('flush', 'test · flush · fill · chemistry', '#8fc0ff', P[0][0], 0.5, P[0][1]); C('bank', 'load banks · IST', '#ff8a3d', P[1][0], 0.52, P[1][1]); C('burn', 'burn-in at peak', '#ffc233', P[2][0], 0.62, P[2][1]);
  K.pin('flush', [P[0][0] - 0.3, 0.3, P[0][1] + 0.1]); K.pin('bank', [P[1][0] - 0.33, 0.3, P[1][1] + 0.1]); K.pin('burn', [P[2][0] - 0.3, 0.3, P[2][1] + 0.1]);
  K.cam('home', [0.0, 1.3, 2.5], [0.0, 0.25, 0.0], { k: 1.0 });
  K.cam('poster', [0.0, 1.2, 2.4], [0.0, 0.25, 0.0], { k: 0.96 });
  for (const k of ['flush', 'bank', 'burn']) K.cam(k, [0.25, 0.8, 1.3], [0, 0, 0], { k: 1.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}] };
});
