// NCA-AMAD 4.5 · Choosing and shipping customization: a signpost at a fork, left to a document shelf + vector store (RAG for changing facts),
// right to an adapter cartridge (LoRA for style and format); one base chip serving requests with adapters picked per request; an adapter fused
// into the weights (merge); and a traffic splitter sending a small share of live users to the new model (A/B test).
FIG3D.def('a4-5', (K) => {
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
  K.cyl('rag', 0.01, 0.34, 'steel', -0.95, P + 0.17, 0.0, null, null, null, 8);
  const sg = (p, t, col, ry, y) => { const G = K.group(-0.95, P + y, 0.0); G.rotation.y = ry; K.rbox(p, 0.2, 0.05, 0.012, 0.005, { color: col, roughness: 0.5 }, 0.1, 0, 0, G); L.card(p, [[t, 54, '#101418']], 0.16, 0.035, 0.1, 0, 0.008, G, { bg: '#' + col.toString(16).padStart(6, '0'), edge: '#' + col.toString(16).padStart(6, '0') }); };
  sg('rag', 'RAG', 0x5fb3ff, 0.9, 0.3); sg('lora', 'LoRA', 0xff8a3d, -0.9, 0.24);
  for (let i = 0; i < 5; i++) K.rbox('rag', 0.035, 0.15, 0.11, 0.004, { color: [0xe8edf2, 0x5fb3ff, 0xe8edf2, 0xffd23a, 0xe8edf2][i], roughness: 0.6 }, -0.95 + i * 0.04, P + 0.075, -0.45);
  disc('rag', -0.62, -0.45, 0.07, 2, 0x5fb3ff);
  K.flow('docs', 0x8fc0ff, [[[-0.95, P + 0.18, -0.4], [-0.62, P + 0.15, -0.45]]], { size: 0.01, gap: 0.04, speed: 0.3 });
  K.rbox('lora', 0.06, 0.1, 0.03, 0.006, { color: 0xff8a3d, roughness: 0.4 }, -0.8, P + 0.05, 0.45); K.rbox('lora', 0.04, 0.02, 0.02, 0.004, { color: 0xd9a520, metalness: 0.9 }, -0.8, P + 0.005, 0.45);
  // base + adapters per request
  chip('multi', -0.15, 0.0, 3.0);
  [0xff8a3d, 0x5fb3ff, 0xc3a6ff].forEach((c, i) => K.rbox('multi', 0.05, 0.08, 0.025, 0.006, { color: c, roughness: 0.4 }, -0.27 + i * 0.12, P + 0.05, 0.25));
  K.flow('req', 0xe8edf2, [-0.27, -0.15, -0.03].map((x) => [[x, P + 0.12, 0.6], [x, P + 0.1, 0.27], [-0.15, P + 0.05, 0.08]]), { size: 0.01, gap: 0.05, speed: 0.35 });
  // merged: chip with a fused orange stripe
  chip('merge', 0.4, -0.35, 2.4); K.rbox('merge', 0.2, 0.006, 0.02, 0.003, { color: 0xff8a3d, emissive: 0xff8a3d, emissiveIntensity: 0.6 }, 0.4, P + 0.022, -0.35);
  // A/B splitter: a disc with two exits to two servers
  K.cyl('ab', 0.06, 0.04, { color: 0x3a3f46, metalness: 0.7 }, 0.45, P + 0.02, 0.3, null, null, null, 24);
  L.service('ab', 'current', 0x8a929c, 0.9, P, 0.05, null, { w: 0.2, h: 0.12, d: 0.16, ry: -0.6 }); L.service('ab', 'new', 0x76b900, 0.9, P, 0.5, null, { w: 0.2, h: 0.12, d: 0.16, ry: -0.9 });
  K.flow('traffic', 0xe8edf2, [[[0.1, P + 0.08, 0.3], [0.45, P + 0.08, 0.3], [0.82, P + 0.08, 0.1]], [[0.1, P + 0.08, 0.3], [0.45, P + 0.08, 0.3], [0.82, P + 0.08, 0.1]], [[0.45, P + 0.08, 0.3], [0.82, P + 0.08, 0.45]]], { size: 0.011, gap: 0.05, speed: 0.4 });
  C('rag', 'changing facts → RAG', '#8fc0ff', -0.8, P + 0.28, -0.45);
  C('lora', 'style & format → LoRA', '#ffb07a', -0.8, P + 0.2, 0.45);
  C('multi', 'one base · adapter per request', '#e8edf2', -0.15, P + 0.2, 0.0);
  C('merge', 'one adapter → merge into weights', '#ffb07a', 0.4, P + 0.14, -0.35);
  C('ab', 'A/B test on live traffic', '#a6e05a', 0.55, P + 0.12, 0.3);
  K.pin('rag', [-1.15, P + 0.06, -0.3]); K.pin('lora', [-1.0, P + 0.06, 0.5]); K.pin('multi', [-0.4, P + 0.06, 0.05]); K.pin('merge', [0.62, P + 0.06, -0.3]); K.pin('ab', [0.3, P + 0.06, 0.48]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.1, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.1, 0.0], { k: 0.9 });
  cams(['rag'], 1.6); cams(['lora'], 1.8); cams(['multi'], 2.0); cams(['merge'], 1.6); cams(['ab'], 1.6);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
