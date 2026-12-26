// NCA-AMAD 2.5 · Metrics and evaluation data: a dataset block split into train / validation / a locked held-out test, a 2×2
// confusion matrix of tiles, a reference text overlaid on a model text with matching n-grams lit (ROUGE), a RAG answer with each claim
// pinned to a source doc (faithfulness), and a custom eval set of product tasks.
FIG3D.def('a2-5', (K) => {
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
  [[0.6, 0x5fb3ff, 'train'], [0.2, 0xffd23a, 'val'], [0.2, 0xff6a13, 'test']].reduce((x0, [w, c], i) => { K.rbox('split', w * 0.5 - 0.01, 0.12, 0.22, 0.008, { color: c, roughness: 0.5 }, x0 + w * 0.25, P + 0.06, -0.3); return x0 + w * 0.5; }, -1.15);
  K.rbox('split', 0.04, 0.05, 0.02, 0.006, { color: 0xd9a520, metalness: 0.9 }, -0.7, P + 0.14, -0.18); K.cyl('split', 0.015, 0.004, { color: 0xd9a520, metalness: 0.9 }, -0.7, P + 0.17, -0.18, null, 'x', null, 16);
  K.flow('split', 0xe8edf2, [[[-1.1, P + 0.15, -0.3], [-0.85, P + 0.15, -0.3]]], { size: 0.01, gap: 0.04, speed: 0.3 });
  // confusion matrix
  [[0x7bd389, 'TP'], [0xff9a4d, 'FP'], [0xff6a6a, 'FN'], [0x5fb3ff, 'TN']].forEach(([c, t], i) => { const x = -0.3 + (i % 2) * 0.14, z = -0.38 + Math.floor(i / 2) * 0.14; K.rbox('cm', 0.12, [0.08, 0.03, 0.02, 0.12][i], 0.12, 0.008, { color: c, roughness: 0.5 }, x, P + [0.08, 0.03, 0.02, 0.12][i] / 2, z); L.card('cm', [[t, 54, '#e8edf2']], 0.07, 0.035, x, P + [0.08, 0.03, 0.02, 0.12][i] + 0.04, z); });
  // ROUGE: two sheets with matching highlights
  L.doc('rouge', (c, W, H) => { c.fillStyle = '#2a2d31'; for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#2a2d31' : '#7bd389'; c.fillRect(14, 22 + i * 32, 80 + (i * 37) % 120, 14); c.fillStyle = '#2a2d31'; c.fillRect(110 + (i * 37) % 120, 22 + i * 32, 60, 14); } }, 0.15, 0.17, 0.25, P, -0.3, null, { ry: -0.15 });
  L.doc('rouge', (c, W, H) => { for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#2a2d31' : '#7bd389'; c.fillRect(14, 22 + i * 32, 80 + (i * 37) % 120, 14); c.fillStyle = '#9aa4b2'; c.fillRect(120, 22 + i * 32, 80, 14); } }, 0.15, 0.17, 0.45, P, -0.25, null, { ry: -0.35 });
  // faithfulness: answer card with claims tied to source docs; one claim red (no source)
  L.screen('faith', (c, W, H) => { c.font = F(700, 22); c.fillStyle = '#9aa4b2'; c.fillText('RAG answer', 18, 32); [['claim 1 [doc A]', '#7bd389'], ['claim 2 [doc B]', '#7bd389'], ['claim 3 — no source', '#ff6a6a']].forEach(([t, col], i) => { L.rr(c, 18, 52 + i * 48, 470, 38, 10, '#161b22'); c.fillStyle = col; c.font = F(600, 22); c.fillText(t, 32, 78 + i * 48); }); }, 0.36, 0.22, -0.45, P, 0.35, null, { stand: 0.08, ry: 0.3 });
  sheet('faith', -0.95, 0.3, 0x7bd389, 0.4); sheet('faith', -0.95, 0.5, 0x7bd389, 0.4);
  const fa = [arc([-0.88, P + 0.05, 0.3], [-0.6, P + 0.2, 0.3], 0.06), arc([-0.88, P + 0.05, 0.5], [-0.6, P + 0.17, 0.38], 0.06)]; K.flow('faith', 0xa6e05a, fa, { size: 0.01, gap: 0.04, speed: 0.3 });
  // custom eval set: a box of task cards with the product's colour
  K.rbox('custom', 0.3, 0.1, 0.2, 0.01, { color: 0x2a2f36, metalness: 0.5 }, 0.62, P + 0.05, 0.35);
  for (let i = 0; i < 6; i++) K.rbox('custom', 0.008, 0.1, 0.16, 0.002, { color: i % 2 ? 0xffd23a : 0xe8edf2 }, 0.5 + i * 0.045, P + 0.13, 0.35);
  C('split', 'train · validation · held-out test', '#e8edf2', -0.9, P + 0.28, -0.3);
  C('cm', 'recall = TP/(TP+FN) · precision = TP/(TP+FP)', '#e8edf2', -0.23, P + 0.3, -0.31);
  C('rouge', 'ROUGE / BLEU · n-gram overlap', '#a6e05a', 0.35, P + 0.3, -0.28);
  C('faith', 'faithfulness · claims backed by sources', '#a6e05a', -0.45, P + 0.03, 0.62);
  C('custom', 'your own eval set', '#ffe07a', 0.62, P + 0.3, 0.35);
  K.pin('split', [-1.15, P + 0.06, -0.12]); K.pin('cm', [-0.4, P + 0.06, -0.15]); K.pin('rouge', [0.55, P + 0.06, -0.15]); K.pin('faith', [-0.95, P + 0.06, 0.62]); K.pin('custom', [0.85, P + 0.06, 0.5]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.15, 0.0], { k: 0.95 }); K.cam('poster', [0.1, 1.3, 2.15], [0, 0.15, 0.0], { k: 0.95 });
  cams(['split'], 1.6); cams(['cm'], 2.0); cams(['rouge'], 2.0); cams(['faith'], 1.4); cams(['custom'], 2.0);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
