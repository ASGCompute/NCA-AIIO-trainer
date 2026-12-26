// NCA-AMAD 5.1 · Classic ML and computer vision: a table feeding a decision-tree model (boosted trees), a camera feeding a neural network
// on a GPU, and three vision screens: detection boxes on a part, instance masks on a scan, and a TAO fine-tuning box.
FIG3D.def('a5-1', (K) => {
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
  L.doc('tree', (c, W, H) => { c.strokeStyle = '#9aa4b2'; c.lineWidth = 2; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(8, 20 + i * 32); c.lineTo(W - 8, 20 + i * 32); c.stroke(); } for (let j = 1; j < 4; j++) { c.beginPath(); c.moveTo(j * W / 4, 20); c.lineTo(j * W / 4, 212); c.stroke(); } }, 0.16, 0.18, -1.05, P, -0.35, null, { ry: 0.4 });
  const nodes = [[-0.6, 0.3], [-0.72, 0.2], [-0.48, 0.2], [-0.8, 0.1], [-0.66, 0.1], [-0.54, 0.1], [-0.42, 0.1]];
  nodes.forEach(([x, y], i) => K.sphere('tree', 0.022, { color: i < 3 ? 0x7bd389 : 0xffd23a, roughness: 0.4 }, x, P + y, -0.35));
  [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].forEach(([a, b]) => wire('tree', [[nodes[a][0], P + nodes[a][1], -0.35], [nodes[b][0], P + nodes[b][1], -0.35]], 0xc0c5cc));
  K.flow('tab', 0xe8edf2, [[[-0.95, P + 0.12, -0.33], [-0.62, P + 0.3, -0.35]]], { size: 0.01, gap: 0.04, speed: 0.3 });
  // camera + neural net on GPU
  K.rbox('dnn', 0.08, 0.06, 0.1, 0.01, { color: 0x2a2e34, metalness: 0.6 }, -1.0, P + 0.24, 0.3); K.cyl('dnn', 0.025, 0.04, { color: 0x111316, metalness: 0.5 }, -0.94, P + 0.24, 0.3, null, 'x', null, 20); K.cyl('dnn', 0.008, 0.21, 'steel', -1.0, P + 0.105, 0.3, null, null, null, 8);
  chip('dnn', -0.45, 0.3, 2.4);
  const lay = [3, 5, 5, 2]; lay.forEach((n, l) => { for (let i = 0; i < n; i++) K.sphere('dnn', 0.014, { color: 0x5fb3ff, emissive: 0x2f6fbf, emissiveIntensity: 0.3 }, -0.6 + l * 0.1, P + 0.15 + (i - (n - 1) / 2) * 0.04, 0.3); });
  K.flow('img', 0x8fc0ff, [[[-0.9, P + 0.24, 0.3], [-0.62, P + 0.15, 0.3]]], { size: 0.01, gap: 0.04, speed: 0.3 });
  L.screen('det', (c, W, H) => { c.fillStyle = '#3a3f46'; c.fillRect(30, 40, 450, 200); c.fillStyle = '#6b7178'; c.fillRect(60, 80, 380, 120); c.strokeStyle = '#ff6a6a'; c.lineWidth = 6; c.strokeRect(110, 100, 70, 50); c.strokeRect(300, 140, 90, 45); c.fillStyle = '#ff6a6a'; c.font = F(700, 22); c.fillText('scratch', 110, 92); c.fillText('dent', 300, 132); }, 0.3, 0.18, 0.15, P, -0.4, null, { stand: 0.08 });
  L.screen('seg', (c, W, H) => { c.fillStyle = '#1a1f26'; c.fillRect(0, 0, W, H); c.fillStyle = '#4a525c'; c.beginPath(); c.ellipse(W / 2, H / 2, 200, 120, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,106,19,0.75)'; c.beginPath(); c.ellipse(190, 150, 46, 30, 0.4, 0, 7); c.fill(); c.fillStyle = 'rgba(95,179,255,0.75)'; c.beginPath(); c.ellipse(330, 180, 36, 26, -0.3, 0, 7); c.fill(); }, 0.3, 0.18, 0.62, P, -0.25, null, { stand: 0.08, ry: -0.4 });
  L.service('tao', null, 0x76b900, 0.55, P, 0.35, null, { w: 0.24, h: 0.12, d: 0.18, ry: -0.4 });
  C('tree', 'boosted trees · tabular, explainable', '#a6e05a', -0.75, P + 0.42, -0.35);
  C('dnn', 'neural net on GPU · unstructured data', '#8fc0ff', -0.6, P + 0.32, 0.3);
  C('det', 'detection · boxes + labels', '#ff8a8a', 0.15, P + 0.34, -0.4);
  C('seg', 'instance segmentation · pixels', '#ffb07a', 0.62, P + 0.34, -0.25);
  C('tao', 'TAO · fine-tune vision models', '#a6e05a', 0.55, P + 0.22, 0.35);
  K.pin('tree', [-1.15, P + 0.06, -0.15]); K.pin('dnn', [-0.3, P + 0.06, 0.45]); K.pin('det', [-0.05, P + 0.06, -0.25]); K.pin('seg', [0.85, P + 0.06, -0.1]); K.pin('tao', [0.8, P + 0.06, 0.45]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.15, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.02, 0.0], { k: 1.12 });
  cams(['tree'], 1.4); cams(['dnn'], 1.4); cams(['det', 'seg'], 1.8); cams(['tao'], 2.2);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
