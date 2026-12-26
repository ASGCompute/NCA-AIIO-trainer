// ROCM-CA 3.3 · PyTorch on ROCm: a code screen with device="cuda" sending tensors through a HIP layer to an Instinct GPU; a version check
// panel (torch.version.hip set, cuda None); torch.compile turning a graph into fused Triton kernels; TunableOp trying GEMM variants and keeping
// the fastest.
FIG3D.def('r3-3', (K) => {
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
  L.screen('dev', (c, W, H) => { c.font = '600 22px monospace'; c.fillStyle = '#c3a6ff'; c.fillText('import torch', 16, 36); c.fillStyle = '#e8edf2'; c.fillText('x = x.to("cuda")', 16, 76); c.fillText('y = model(x)', 16, 116); c.fillStyle = '#7bd389'; c.fillText('# runs on AMD via HIP', 16, 156); }, 0.36, 0.2, -0.75, P, -0.3, null, { stand: 0.06, ry: 0.3 });
  K.rbox('dev', 0.3, 0.02, 0.2, 0.006, { color: A, roughness: 0.4, emissive: A, emissiveIntensity: 0.25 }, -0.2, P + 0.12, -0.3); T('dev', 'HIP', '#ffffff', 0.08, 0.035, -0.2, P + 0.12, -0.198, '#b5121b');
  amd('dev', -0.2, -0.3, 4.0);
  K.flow('run', 0xff8a8a, [arc([-0.58, P + 0.2, -0.28], [-0.2, P + 0.14, -0.3], 0.08), [[-0.2, P + 0.11, -0.3], [-0.2, P + 0.03, -0.3]]], { size: 0.01, gap: 0.03, speed: 0.35 });
  L.screen('ver', (c, W, H) => { c.font = '600 22px monospace'; c.fillStyle = '#e8edf2'; c.fillText('>>> torch.version.hip', 16, 40); c.fillStyle = '#7bd389'; c.fillText("'6.x'", 16, 76); c.fillStyle = '#e8edf2'; c.fillText('>>> torch.version.cuda', 16, 120); c.fillStyle = '#9aa4b2'; c.fillText('None', 16, 156); }, 0.32, 0.2, 0.35, P, -0.35, null, { stand: 0.06, ry: -0.25 });
  const nodes = [[-0.75, 0.25], [-0.62, 0.35], [-0.62, 0.15], [-0.5, 0.25]]; nodes.forEach(([x, z]) => K.sphere('comp', 0.025, { color: 0x5fb3ff, roughness: 0.4 }, x, P + 0.05, z)); [[0, 1], [0, 2], [1, 3], [2, 3]].forEach(([a, b]) => wire('comp', [[nodes[a][0], P + 0.05, nodes[a][1]], [nodes[b][0], P + 0.05, nodes[b][1]]], 0x8fc0ff));
  K.rbox('comp', 0.16, 0.06, 0.12, 0.01, { color: 0xff8a3d, roughness: 0.4, emissive: 0xff8a3d, emissiveIntensity: 0.2 }, -0.2, P + 0.03, 0.25); T('comp', 'Triton kernel', '#101418', 0.14, 0.035, -0.2, P + 0.035, 0.312, '#ffb07a');
  K.flow('gen', 0xffb07a, [[[-0.47, P + 0.05, 0.25], [-0.29, P + 0.04, 0.25]]], { size: 0.01, gap: 0.03, speed: 0.35 });
  [[0.06, 0x5a6270], [0.14, 0x7bd389], [0.09, 0x5a6270], [0.11, 0x5a6270]].forEach(([h, c], i) => K.rbox('tune', 0.06, h, 0.06, 0.008, { color: c, roughness: 0.4, emissive: c === 0x7bd389 ? c : 0x000000, emissiveIntensity: 0.3 }, 0.3 + i * 0.09, P + h / 2, 0.3));
  T('tune', 'GEMM variants · keep fastest', '#7bd389', 0.36, 0.045, 0.43, P + 0.03, 0.42);
  K.flow('pick', 0x7bd389, [arc([0.3, P + 0.1, 0.3], [0.39, P + 0.17, 0.3], 0.05)], { size: 0.01, gap: 0.03, speed: 0.3 });
  C('dev', 'device "cuda" → HIP → AMD GPU', '#ff8a8a', -0.5, P + 0.4, -0.3);
  C('ver', 'torch.version.hip', '#7bd389', 0.35, P + 0.36, -0.35);
  C('comp', 'torch.compile → Inductor → Triton', '#ffb07a', -0.45, P + 0.03, 0.48);
  C('tune', 'PYTORCH_TUNABLEOP_ENABLED=1', '#7bd389', 0.43, P + 0.24, 0.3);
  K.pin('dev', [-1.0, P + 0.06, -0.15]); K.pin('ver', [0.6, P + 0.06, -0.2]); K.pin('comp', [-0.85, P + 0.06, 0.4]); K.pin('tune', [0.75, P + 0.06, 0.4]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.12, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.02, 0.0], { k: 1.12 });
  cams(['dev'], 1.3); cams(['ver'], 1.6); cams(['comp'], 1.6); cams(['tune'], 1.8);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
