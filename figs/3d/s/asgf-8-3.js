// ASG-CF 8.3 · Payment model: left a short experiment (16 GPU, 2-week calendar, hourly meter), right steady use (64 GPU, 3-year timeline,
// long-term contract with a lower rate), centre the 730-hour month calculation and a one-page summary confirmed by the team.
FIG3D.def('asgf-8-3', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05, F = (w, sz) => `${w} ${sz}px Inter, Arial, sans-serif`;
  // ---------- left: hourly ----------
  const HX = -1.4, HZ = -0.15;
  L.plinth(HX, HZ, 0.55, P, 0xffc233);
  [-0.12, 0.12].forEach((dx) => L.gpuServer('hourly', HX + dx, P, HZ + 0.05, { u: 3, w: 0.22, d: 0.3 }));
  { const cal = K.tex((c, W, H) => { c.fillStyle = '#f5f3ec'; c.fillRect(0, 0, W, H); c.fillStyle = '#e0453a'; c.fillRect(0, 0, W, 44); c.fillStyle = '#fff'; c.font = F(800, 28); c.fillText('2 weeks', 16, 32);
      for (let i = 0; i < 28; i++) { const x = 14 + (i % 7) * 34, y = 58 + Math.floor(i / 7) * 34; c.fillStyle = i < 14 ? '#ffc233' : '#dcd9d0'; c.fillRect(x, y, 28, 28); } }, 256, 200);
    const g = K.group(HX - 0.3, P, HZ - 0.2); g.rotation.y = 0.4; K.box('hourly', 0.26, 0.2, 0.01, K.mat({ color: 0xffffff, roughness: 0.7 }, 'hourly', { map: cal }), 0, 0.12, 0, g); K.box('hourly', 0.2, 0.02, 0.08, { color: 0x3a3f46 }, 0, 0.01, 0.02, g); }
  L.card('hourly', [['16 GPU · 2 weeks', 40, '#e8edf2'], ['hourly / short-term', 36, '#ffc233']], 0.44, 0.13, HX + 0.05, P + 0.42, HZ);
  // ---------- right: long-term ----------
  const TX = 1.4, TZ = -0.15;
  L.plinth(TX, TZ, 0.62, P, 0x5fb3ff);
  { const g = K.group(TX, P, TZ - 0.05); g.scale.setScalar(0.24); L.rack('longterm', -0.7, 0, 0, { fill: 'gpu', n: 4, door: false }, g); L.rack('longterm', 0, 0, 0, { fill: 'gpu', n: 4, door: false }, g); L.rack('longterm', 0.7, 0, 0, { fill: 'gpu', n: 4, door: false }, g); }
  // 3-year timeline bar in front
  [0, 1, 2].forEach((i) => { K.rbox('longterm', 0.24, 0.03, 0.06, 0.008, { color: [0x5fb3ff, 0x4a9de6, 0x3b8fd9][i], roughness: 0.4 }, TX - 0.26 + i * 0.26, P + 0.015, TZ + 0.4);
    L.card('longterm', [[`Y${i + 1}`, 50, '#e8edf2']], 0.08, 0.05, TX - 0.26 + i * 0.26, P + 0.07, TZ + 0.42); });
  L.card('longterm', [['64 GPU · 24/7 · 3 yrs', 40, '#e8edf2'], ['long-term / offtake', 36, '#5fb3ff'], ['lower rate · guaranteed', 32, '#7bd389']], 0.5, 0.19, TX, P + 0.72, TZ - 0.05);
  // ---------- centre: month calc + one-page summary ----------
  const CX = 0.0, CZ = 0.55;
  L.plinth(CX, CZ, 0.5, P, 0x7bd389);
  L.card('month', [['64 × $3 × 730 h', 46, '#e8edf2'], ['≈ $140,000 / month', 50, '#7bd389']], 0.56, 0.15, CX - 0.05, P + 0.45, CZ - 0.15);
  L.coins('month', 6, CX - 0.3, P, CZ + 0.1, null, 0xffc233); L.coins('month', 4, CX - 0.22, P, CZ + 0.2, null, 0xffc233);
  { const doc = K.tex((c, W, H) => { c.fillStyle = '#f5f3ec'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a2d31'; c.font = F(800, 26); c.fillText('SUMMARY', 18, 40);
      c.font = F(600, 19); ['workload', 'GPUs · nodes', 'kW · cooling', 'payment options', 'open questions'].forEach((l, i) => { c.fillStyle = '#7bd389'; c.fillRect(18, 62 + i * 36, 14, 14); c.fillStyle = '#2a2d31'; c.fillText(l, 42, 75 + i * 36); });
      c.fillStyle = '#ff6a13'; c.beginPath(); c.arc(W - 48, H - 44, 28, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = F(800, 26); c.textAlign = 'center'; c.fillText('✓', W - 48, H - 35); }, 256, 320);
    const g = K.group(CX + 0.22, P, CZ + 0.05); g.rotation.y = -0.35; const st = K.group(0, 0, 0, g); st.rotation.x = -0.3;
    K.box('summary', 0.22, 0.28, 0.006, K.mat({ color: 0xffffff, roughness: 0.7 }, 'summary', { map: doc }), 0, 0.17, 0, st);
    K.box('summary', 0.24, 0.012, 0.11, { color: 0x3a3f46, metalness: 0.5, roughness: 0.4 }, 0, 0.006, 0.02, g); }
  L.card('summary', [['team confirms', 36, '#ff8a3d']], 0.3, 0.06, CX + 0.25, P + 0.42, CZ + 0.15, null, { ry: -0.35 });
  K.flow('calc', 0x7bd389, [[[HX + 0.4, P + 0.3, HZ + 0.3], [CX - 0.4, P + 0.3, CZ]], [[TX - 0.45, P + 0.3, TZ + 0.3], [CX + 0.4, P + 0.3, CZ]]], { size: 0.016, gap: 0.07, speed: 0.35 });

  K.pin('hourly', [HX - 0.5, P + 0.2, HZ + 0.1]); K.pin('longterm', [TX + 0.6, P + 0.35, TZ]);
  K.pin('month', [CX - 0.5, P + 0.18, CZ + 0.15]); K.pin('summary', [CX + 0.55, P + 0.15, CZ + 0.1]);
  K.cam('home', [0.0, 2.4, 3.9], [0.0, 0.3, 0.15], { k: 1.0 });
  K.cam('poster', [0.3, 3.6, 3.0], [0.0, 0.3, 0.15], { k: 0.98 });
  K.cam('hourly', [HX + 0.3, 1.0, HZ + 1.5], [HX, 0.25, HZ], { k: 1.6 });
  K.cam('longterm', [TX - 0.3, 1.1, TZ + 1.6], [TX, 0.35, TZ], { k: 1.4 });
  K.cam('month', [CX - 0.2, 1.0, CZ + 1.4], [CX - 0.1, 0.3, CZ], { k: 1.6 });
  K.cam('summary', [CX + 0.4, 0.9, CZ + 1.3], [CX + 0.15, 0.25, CZ], { k: 1.8 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
