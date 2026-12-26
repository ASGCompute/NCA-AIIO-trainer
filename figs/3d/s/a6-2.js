// NCA-AMAD 6.2 · Blueprints and the AI factory: a three-layer factory stack (racks, a software-platform slab with Kubernetes/NIM/NeMo
// blocks, and an application layer) taking in data and putting out a stream of tokens; beside it two blueprints built from NIM bricks:
// RAG over PDFs and video search and summarization; and a workload-profile card.
FIG3D.def('a6-2', (K) => {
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
  for (let i = 0; i < 3; i++) L.rack('factory', -0.6 + i * 0.16, P, -0.15, { w: 0.14, h: 0.32, d: 0.22, n: 6 });
  K.rbox('platform', 0.56, 0.04, 0.3, 0.008, { color: 0x2a2f36, metalness: 0.5 }, -0.44, P + 0.35, -0.15);
  [['K8s', 0x326ce5], ['NIM', 0x76b900], ['NeMo', 0xffd23a]].forEach(([t, c], i) => { K.rbox('platform', 0.14, 0.04, 0.12, 0.008, { color: c, roughness: 0.4 }, -0.62 + i * 0.18, P + 0.39, -0.15); T('platform', t, '#101418', 0.12, 0.035, -0.62 + i * 0.18, P + 0.39, -0.083, '#' + c.toString(16).padStart(6, '0')); });
  K.rbox('factory', 0.56, 0.03, 0.3, 0.008, { color: 0xe8edf2, roughness: 0.5 }, -0.44, P + 0.44, -0.15);
  for (let i = 0; i < 4; i++) sheet('factory', -1.1 + i * 0.01, -0.15 + i * 0.01, 0xe8edf2, 0.3, P + i * 0.02);
  K.flow('tok', 0xa6e05a, [[[-1.0, P + 0.1, -0.15], [-0.75, P + 0.15, -0.15]], [[-0.16, P + 0.45, -0.15], [0.1, P + 0.5, -0.15], [0.35, P + 0.45, -0.3]]], { size: 0.012, gap: 0.03, speed: 0.5 });
  // blueprints: brick rows
  const brick = (p, x, z, cols) => cols.forEach((c, i) => K.rbox(p, 0.09, 0.06, 0.09, 0.01, { color: c, roughness: 0.4 }, x + i * 0.1, P + 0.03, z));
  brick('bp', 0.25, -0.05, [0x76b900, 0x76b900, 0x76b900]);
  brick('rag', 0.25, 0.25, [0xe8edf2, 0xc3a6ff, 0x76b900, 0xffd23a]); L.doc('rag', (c, W, H) => { c.fillStyle = '#2a2d31'; for (let i = 0; i < 6; i++) c.fillRect(14, 20 + i * 30, W - 40, 10); c.strokeStyle = '#5fb3ff'; c.lineWidth = 3; c.strokeRect(14, 150, W - 28, 60); }, 0.1, 0.12, 0.13, P, 0.25);
  brick('vss', 0.25, 0.5, [0x3a3f46, 0x5fb3ff, 0x76b900]); K.rbox('vss', 0.06, 0.05, 0.08, 0.01, { color: 0x1b1d20, metalness: 0.6 }, 0.13, P + 0.12, 0.5); K.cyl('vss', 0.02, 0.03, { color: 0x111316 }, 0.13, P + 0.12, 0.55, null, 'z', null, 16); K.cyl('vss', 0.006, 0.1, 'steel', 0.13, P + 0.05, 0.5, null, null, null, 8);
  K.flow('rag', 0xd6c4ff, [[[0.15, P + 0.08, 0.25], [0.6, P + 0.08, 0.25]]], { size: 0.01, gap: 0.04, speed: 0.3 }); K.flow('vid', 0x8fc0ff, [[[0.15, P + 0.1, 0.5], [0.5, P + 0.08, 0.5]]], { size: 0.01, gap: 0.04, speed: 0.3 });
  L.screen('prof', (c, W, H) => { c.font = F(700, 22); c.fillStyle = '#9aa4b2'; c.fillText('workload profile', 18, 32); [['training', 0.4, '#5fb3ff'], ['batch inference', 0.25, '#ffd23a'], ['real-time + SLA', 0.6, '#7bd389']].forEach(([t, v, col], i) => { const y = 54 + i * 44; c.fillStyle = '#c7cdd6'; c.font = F(600, 20); c.fillText(t, 18, y + 18); L.rr(c, 230, y, 260 * v, 22, 8, col); }); }, 0.3, 0.18, 0.9, P, -0.25, null, { stand: 0.08, ry: -0.5 });
  C('factory', 'AI factory · data in, tokens out', '#a6e05a', -0.44, P + 0.56, -0.15);
  C('platform', 'software platform', '#e8edf2', -0.44, P + 0.3, 0.05);
  C('bp', 'blueprint = NIM blocks', '#a6e05a', 0.35, P + 0.13, -0.05);
  C('rag', 'RAG over PDFs', '#d6c4ff', 0.45, P + 0.13, 0.25);
  C('vss', 'video search & summary', '#8fc0ff', 0.4, P + 0.13, 0.5);
  C('prof', 'workload profile', '#ffe07a', 0.9, P + 0.36, -0.25);
  K.pin('factory', [-0.85, P + 0.06, 0.05]); K.pin('platform', [-0.1, P + 0.36, -0.0]); K.pin('bp', [0.6, P + 0.06, -0.05]); K.pin('rag', [0.7, P + 0.06, 0.3]); K.pin('vss', [0.65, P + 0.06, 0.55]); K.pin('prof', [1.1, P + 0.06, -0.1]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.18, 0.05], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.02, 0.05], { k: 1.12 });
  cams(['factory'], 1.0); cams(['platform'], 1.8); cams(['bp', 'rag', 'vss'], 2.0); cams(['prof'], 1.8);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
