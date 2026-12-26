// NCA-AMAD 2.1 · Data types, EDA and features: three sources (a table, JSON logs, free text and images), an EDA screen with a
// histogram, an encoding block (one-hot strip, scaled bars), an embedding cloud, and a feature store serving training and inference.
FIG3D.def('a2-1', (K) => {
  const L = K.L, F = L.F, P = 0.05;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z, null, o);
  const disc = (p, x, z, r, n, col, y0 = P) => { for (let i = 0; i < n; i++) K.cyl(p, r, 0.05, { color: i === n - 1 ? col : 0x3a3f46, metalness: 0.55, roughness: 0.35 }, x, y0 + 0.027 + i * 0.056, z, null, null, null, 40); };
  const arc = (a, b, h, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (b[2] - a[2]) * t]); } return o; };
  const wire = (p, pts, col = 0x9aa4b2) => K.tube(p, pts, 0.004, { color: col, roughness: 0.4 });
  const chip = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s);
  const sheet = (p, x, z, col, ry = 0, y0 = P) => { const G = K.group(x, y0, z); G.rotation.y = ry; for (let i = 0; i < 3; i++) K.rbox(p, 0.16, 0.006, 0.2, 0.002, { color: i === 2 ? col : 0xe8edf2, roughness: 0.7 }, i * 0.008, 0.004 + i * 0.008, -i * 0.006, G); return G; };
  const cams = (ids, k = 2.2, d = [0.1, 0.8, 1.2]) => ids.forEach((id) => K.cam(id, d, [0, 0, 0], { k }));
  L.plinth(0, 0, 1.3, P, 0x76b900);
  // sources
  L.doc('types', (c, W, H) => { c.strokeStyle = '#9aa4b2'; c.lineWidth = 2; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(10, 20 + i * 40); c.lineTo(W - 10, 20 + i * 40); c.stroke(); } for (let j = 1; j < 3; j++) { c.beginPath(); c.moveTo(j * W / 3, 20); c.lineTo(j * W / 3, 220); c.stroke(); } }, 0.15, 0.17, -1.05, P, -0.35, null, { ry: 0.4 });
  L.doc('types', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = '600 18px monospace'; ['{"user": 7,', ' "event": "buy",', ' "ts": ...}'].forEach((t, i) => c.fillText(t, 10, 40 + i * 30)); }, 0.15, 0.17, -1.05, P, 0.0, null, { ry: 0.4 });
  L.doc('types', (c, W, H) => { c.fillStyle = '#5fb3ff'; c.fillRect(10, 10, W - 20, 100); c.fillStyle = '#2a2d31'; c.font = '600 16px sans-serif'; ['Customer wrote', 'that the order', 'arrived late...'].forEach((t, i) => c.fillText(t, 10, 140 + i * 26)); }, 0.15, 0.17, -1.05, P, 0.35, null, { ry: 0.4 });
  const inp = [-0.35, 0, 0.35].map((z) => arc([-0.95, P + 0.1, z], [-0.62, P + 0.12, z * 0.3], 0.06)); K.flow('in', 0xe8edf2, inp, { size: 0.01, gap: 0.05, speed: 0.3 });
  L.screen('eda', (c, W, H) => { c.font = F(700, 22); c.fillStyle = '#9aa4b2'; c.fillText('EDA', 18, 30); [0.2, 0.45, 0.8, 1, 0.7, 0.4, 0.2, 0.08, 0.05, 0.3].forEach((v, i) => { c.fillStyle = i === 9 ? '#ff7a6a' : '#5fb3ff'; c.fillRect(30 + i * 44, 220 - v * 160, 34, v * 160); }); c.fillStyle = '#ff7a6a'; c.font = F(600, 18); c.fillText('outliers?', 360, 48); }, 0.36, 0.22, -0.45, P, -0.1, null, { stand: 0.1, ry: 0.25 });
  // encoding block
  K.rbox('encode', 0.3, 0.02, 0.22, 0.006, { color: 0x2a2f36, metalness: 0.5 }, 0.08, P + 0.01, 0.35);
  for (let i = 0; i < 5; i++) K.rbox('encode', 0.035, 0.035, 0.035, 0.005, { color: i === 2 ? 0xffd23a : 0x3a3f46, roughness: 0.5 }, -0.02 + i * 0.045, P + 0.04, 0.3);
  [0.6, 0.35, 0.8].forEach((v, i) => K.rbox('encode', 0.05, 0.12 * v, 0.03, 0.004, { color: 0x7bd389 }, 0.0 + i * 0.07, P + 0.02 + 0.06 * v, 0.42));
  // embedding cloud
  for (let i = 0; i < 26; i++) { const a = i * 2.39, r = 0.03 + (i % 7) * 0.016; K.sphere('emb', 0.012, { color: [0x5fb3ff, 0xc3a6ff, 0x7bd389][i % 3], emissive: 0x111111 }, 0.25 + Math.cos(a) * r, P + 0.2 + (i % 5) * 0.03, -0.35 + Math.sin(a) * r); }
  const em = arc([-0.3, P + 0.2, -0.1], [0.2, P + 0.25, -0.33], 0.08); K.flow('emb', 0xc3a6ff, [em], { size: 0.01, gap: 0.05, speed: 0.3 });
  // feature store → training + inference
  disc('fstore', 0.62, 0.1, 0.12, 3, 0x76b900);
  L.service('fstore', 'training', 0x5fb3ff, 1.0, P, -0.25, null, { w: 0.2, h: 0.12, d: 0.16, ry: -0.5 }); L.service('fstore', 'inference', 0xffb36b, 1.0, P, 0.45, null, { w: 0.2, h: 0.12, d: 0.16, ry: -0.9 });
  const sv = [arc([0.72, P + 0.12, 0.05], [0.95, P + 0.1, -0.2], 0.06), arc([0.72, P + 0.12, 0.15], [0.95, P + 0.1, 0.4], 0.06)]; K.flow('serve', 0xa6e05a, sv, { size: 0.011, gap: 0.05, speed: 0.3 });
  C('types', 'table · JSON · text & images', '#e8edf2', -1.05, P + 0.32, 0.0);
  C('eda', 'EDA · understand first', '#8fc0ff', -0.45, P + 0.46, -0.1);
  C('encode', 'one-hot · scaling', '#ffe07a', 0.08, P + 0.2, 0.36);
  C('emb', 'embeddings · dense vectors', '#d6c4ff', 0.25, P + 0.4, -0.35);
  C('fstore', 'feature store', '#a6e05a', 0.62, P + 0.28, 0.1);
  K.pin('types', [-1.2, P + 0.06, 0.25]); K.pin('eda', [-0.6, P + 0.06, 0.1]); K.pin('encode', [0.08, P + 0.06, 0.55]); K.pin('emb', [0.45, P + 0.06, -0.3]); K.pin('fstore', [0.62, P + 0.06, 0.3]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.15, 0.0], { k: 0.95 }); K.cam('poster', [0.1, 1.3, 2.15], [0, 0.15, 0.0], { k: 0.95 });
  cams(['types'], 1.4); cams(['eda'], 1.8); cams(['encode'], 2.4); cams(['emb'], 1.8); cams(['fstore'], 1.3);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
