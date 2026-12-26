// NCA-AMAD 7.3 · Cosmos and GR00T: a Cosmos world-model chip at the centre; Transfer turns one source clip into variants (day, rain, night);
// Predict rolls a scene forward into future frames; Reason looks at a clip and answers in words; GR00T is a humanoid policy turning
// camera input and an instruction into joint actions.
FIG3D.def('a7-3', (K) => {
  const L = K.L, F = L.F, P = 0.05;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z, null, o);
  const disc = (p, x, z, r, n, col, y0 = P) => { for (let i = 0; i < n; i++) K.cyl(p, r, 0.05, { color: i === n - 1 ? col : 0x3a3f46, metalness: 0.55, roughness: 0.35 }, x, y0 + 0.027 + i * 0.056, z, null, null, null, 40); };
  const arc = (a, b, h, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (b[2] - a[2]) * t]); } return o; };
  const wire = (p, pts, col = 0x9aa4b2) => K.tube(p, pts, 0.004, { color: col, roughness: 0.4 });
  const chip = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s);
  const sheet = (p, x, z, col, ry = 0, y0 = P) => { const G = K.group(x, y0, z); G.rotation.y = ry; for (let i = 0; i < 3; i++) K.rbox(p, 0.16, 0.006, 0.2, 0.002, { color: i === 2 ? col : 0xe8edf2, roughness: 0.7 }, i * 0.008, 0.004 + i * 0.008, -i * 0.006, G); return G; };
  const cams = (ids, k = 2.2, d = [0.1, 0.8, 1.2]) => ids.forEach((id) => K.cam(id, d, [0, 0, 0], { k }));
  const arm = (p, x, z, s = 1, col = 0xff8a3d) => { const G = K.group(x, P, z); G.scale.setScalar(s); K.cyl(p, 0.07, 0.04, { color: 0x2a2e34, metalness: 0.7, roughness: 0.3 }, 0, 0.02, 0, G, null, null, 32); const a1 = K.group(0, 0.04, 0, G); a1.rotation.z = 0.35; K.rbox(p, 0.05, 0.26, 0.05, 0.012, { color: col, roughness: 0.4 }, 0, 0.13, 0, a1); const a2 = K.group(0, 0.26, 0, a1); a2.rotation.z = -1.4; K.sphere(p, 0.035, { color: 0x3a3f46, metalness: 0.7 }, 0, 0, 0, a2); K.rbox(p, 0.04, 0.2, 0.04, 0.01, { color: col, roughness: 0.4 }, 0, 0.1, 0, a2); const a3 = K.group(0, 0.2, 0, a2); a3.rotation.z = -0.6; for (const dz of [-0.015, 0.015]) K.rbox(p, 0.01, 0.05, 0.01, 0.003, { color: 0xc0c5cc, metalness: 0.85 }, 0, 0.03, dz, a3); return G; };
  const humanoid = (p, x, z, s = 1, ry = 0) => { const G = K.group(x, P, z); G.rotation.y = ry; G.scale.setScalar(s); const m = { color: 0xe8edf2, metalness: 0.4, roughness: 0.35 }, d = { color: 0x2a2e34, metalness: 0.6, roughness: 0.35 }; for (const sx of [-1, 1]) { K.rbox(p, 0.035, 0.18, 0.04, 0.01, d, sx * 0.035, 0.09, 0, G); K.rbox(p, 0.03, 0.16, 0.035, 0.01, m, sx * 0.085, 0.27, 0, G); } K.rbox(p, 0.13, 0.17, 0.07, 0.02, m, 0, 0.27, 0, G); K.rbox(p, 0.08, 0.08, 0.075, 0.025, d, 0, 0.41, 0, G); K.box(p, 0.06, 0.015, 0.002, { color: 0x5fb3ff, emissive: 0x5fb3ff, emissiveIntensity: 0.8 }, 0, 0.415, 0.038, G); return G; };
  const T = (p, t, col, w, h, x, y, z, bg) => L.card(p, [[t, Math.min(Math.round(512 * h / w * 0.62), Math.floor(900 / t.length)), col]], w, h, x, y, z, null, bg ? { bg, edge: bg } : {});
  L.plinth(0, 0, 1.3, P, 0x76b900);
  chip('cosmos', 0.0, 0.05, 3.0);
  const clip = (p, x, y, z, top, bot, ry = 0) => L.doc(p, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#2a2e34'; c.fillRect(0, H * 0.7, W, H * 0.3); c.fillStyle = '#ffd23a'; c.fillRect(W * 0.45, H * 0.72, W * 0.1, 6); c.fillStyle = '#c0392b'; c.fillRect(W * 0.3, H * 0.55, W * 0.18, H * 0.12); }, 0.16, 0.11, x, y, z, null, { ry });
  clip('transfer', -0.95, P, -0.3, '#7fb0ff', '#bcd6ff', 0.3);
  [['#7fb0ff', '#dfeaff'], ['#5a6b7d', '#8a9aa8'], ['#0b1020', '#1d2a44']].forEach(([a, b], i) => clip('transfer', -0.7 + i * 0.19, P, -0.5, a, b));
  K.flow('var', 0xa6e05a, [0, 1, 2].map((i) => arc([-0.9, P + 0.12, -0.3], [-0.7 + i * 0.19, P + 0.12, -0.5], 0.06)), { size: 0.009, gap: 0.04, speed: 0.3 });
  for (let i = 0; i < 4; i++) clip('predict', 0.3 + i * 0.17, P, -0.45, ['#7fb0ff', '#6f9ee8', '#5a7fc0', '#43609a'][i], '#bcd6ff');
  K.flow('fut', 0x8fc0ff, [[[0.22, P + 0.2, -0.42], [0.85, P + 0.2, -0.42]]], { size: 0.01, gap: 0.04, speed: 0.4 });
  L.screen('reason', (c, W, H) => { c.font = F(700, 22); c.fillStyle = '#9aa4b2'; c.fillText('Q: is it safe to cross?', 18, 40); c.fillStyle = '#a6e05a'; c.fillText('A: no, a car is turning', 18, 90); c.fillStyle = '#c7cdd6'; c.font = F(600, 18); c.fillText('physical common sense', 18, 140); }, 0.3, 0.16, -0.65, P, 0.4, null, { stand: 0.06, ry: 0.35 });
  humanoid('groot', 0.7, 0.3, 1.0, -0.4);
  K.rbox('groot', 0.05, 0.035, 0.02, 0.005, { color: 0x76b900, emissive: 0x76b900, emissiveIntensity: 0.5 }, 0.69, P + 0.28, 0.35);
  K.flow('act', 0xffb07a, [arc([0.12, P + 0.08, 0.1], [0.64, P + 0.3, 0.3], 0.12)], { size: 0.011, gap: 0.04, speed: 0.35 });
  C('cosmos', 'Cosmos · world foundation models', '#a6e05a', 0.0, P + 0.03, 0.3);
  C('transfer', 'Transfer · one clip, many conditions', '#a6e05a', -0.6, P + 0.28, -0.5);
  C('predict', 'Predict · future frames', '#8fc0ff', 0.55, P + 0.28, -0.45);
  C('reason', 'Reason · explains what it sees', '#ffe07a', -0.65, P + 0.34, 0.4);
  C('groot', 'GR00T · humanoid robot policy', '#ffb07a', 0.7, P + 0.03, 0.58);
  K.pin('cosmos', [-0.25, P + 0.06, 0.15]); K.pin('transfer', [-1.05, P + 0.06, -0.25]); K.pin('predict', [1.0, P + 0.06, -0.3]); K.pin('reason', [-0.95, P + 0.06, 0.5]); K.pin('groot', [0.95, P + 0.06, 0.4]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.15, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.02, 0.0], { k: 1.12 });
  cams(['cosmos'], 1.8); cams(['transfer'], 1.4); cams(['predict'], 1.6); cams(['reason'], 1.8); cams(['groot'], 2.0);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
