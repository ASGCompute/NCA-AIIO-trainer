// ROCM-CP 3.2 · Choosing parallelism for serving: four GPUs each holding a whole small model with requests spread across them (DP);
// one 8-GPU node with a bigger model split by TP over Infinity Fabric; two nodes with pipeline stages; and a tall HBM stack that fits more.
FIG3D.def('p3-2', (K) => {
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
  const A = 0xed1c24;
  const amd = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s, { dies: 1, hbm: 4 });
  const cube = (p, x, y, z, s, col, em = 0) => K.rbox(p, s, s, s, s * 0.15, { color: col, roughness: 0.4, emissive: em ? col : 0x000000, emissiveIntensity: em }, x, y, z);
  L.plinth(0, 0, 1.3, P, A);
  for (let i = 0; i < 4; i++) { const x = -0.85 + i * 0.15; amd('dp', x, -0.35, 2.4); K.rbox('dp', 0.08, 0.05, 0.08, 0.01, { color: 0x7bd389, roughness: 0.4 }, x, P + 0.06, -0.35); }
  K.rbox('dp', 0.1, 0.06, 0.1, 0.012, { color: 0x9aa4b2, roughness: 0.4 }, -0.62, P + 0.03, -0.1);
  K.flow('req', 0xa6e05a, [0, 1, 2, 3].map((i) => arc([-0.62, P + 0.07, -0.1], [-0.85 + i * 0.15, P + 0.1, -0.33], 0.08)), { size: 0.008, gap: 0.04, speed: 0.4 });
  T('dp', 'router', '#e8edf2', 0.1, 0.03, -0.62, P + 0.03, -0.04);
  K.rbox('tp', 0.62, 0.012, 0.26, 0.006, { color: 0x1f5130, roughness: 0.6 }, 0.35, P + 0.006, -0.35);
  for (let i = 0; i < 8; i++) { const x = 0.1 + (i % 4) * 0.16, z = -0.42 + Math.floor(i / 4) * 0.14; amd('tp', x, z, 2.2, P + 0.012); K.rbox('tp', 0.06, 0.03, 0.06, 0.008, { color: [0xff8a8a, 0xffb07a, 0xffd23a, 0x7bd389, 0x8fc0ff, 0xc3a6ff, 0xff8ad8, 0x5fb3ff][i], roughness: 0.4 }, x, P + 0.06, z); }
  K.flow('tp', 0xff8a3d, [[[0.1, P + 0.09, -0.42], [0.58, P + 0.09, -0.42], [0.58, P + 0.09, -0.28], [0.1, P + 0.09, -0.28], [0.1, P + 0.09, -0.42]]], { size: 0.008, gap: 0.03, speed: 0.5 });
  for (let n = 0; n < 2; n++) { const x = -0.55 + n * 0.45; L.gpuServer('pp', x, P, 0.25, { u: 2, w: 0.32, d: 0.24 }); T('pp', 'stage ' + (n + 1), '#e8edf2', 0.13, 0.035, x, P + 0.13, 0.25); }
  K.flow('pp', 0xffe07a, [arc([-0.39, P + 0.08, 0.25], [-0.26, P + 0.08, 0.25], 0.05)], { size: 0.01, gap: 0.03, speed: 0.4 });
  const hx = 0.65; amd('hbm', hx, 0.3, 3.2); for (let i = 0; i < 8; i++) K.rbox('hbm', 0.05, 0.018, 0.05, 0.004, { color: i % 2 ? 0x8fc0ff : 0x5fb3ff, metalness: 0.4, roughness: 0.4 }, hx + 0.18, P + 0.012 + i * 0.022, 0.3);
  C('dp', 'fits one GPU → replicas', '#a6e05a', -0.65, P + 0.15, -0.38);
  C('tp', 'TP inside a node · up to 8', '#ffb07a', 0.35, P + 0.15, -0.38);
  C('pp', 'PP across nodes', '#ffe07a', -0.33, P + 0.24, 0.25);
  C('hbm', '192–288 GB → fewer GPUs', '#8fc0ff', 0.7, P + 0.26, 0.3);
  K.pin('dp', [-1.0, P + 0.06, -0.25]); K.pin('tp', [0.72, P + 0.06, -0.45]); K.pin('pp', [-0.85, P + 0.06, 0.4]); K.pin('hbm', [0.95, P + 0.06, 0.45]);
  K.cam('home', [0.0, 1.3, 2.0], [0, 0.05, -0.05], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.0], [0, 0.02, -0.05], { k: 1.1 });
  cams(['dp'], 1.4); cams(['tp'], 1.4); cams(['pp'], 1.4); cams(['hbm'], 1.8);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
