// ROCM-CA 4.4 · Porting from CUDA: a CUDA source sheet going through two machines into a HIP sheet: hipify-perl (a text-swap press) and
// hipify-clang (a parser that builds a syntax tree); a 32-lane warp ruler beside a 64-lane wavefront ruler with a 64-bit mask; and a signpost
// board mapping cuBLAS→hipBLAS, cuDNN→MIOpen, NCCL→RCCL, Thrust→rocThrust, CUB→hipCUB.
FIG3D.def('r4-4', (K) => {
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
  L.doc('perl', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = '600 15px monospace'; ['cudaMalloc(&d, n);', 'cudaMemcpy(d, h, n,', '  cudaMemcpyH2D);', 'k<<<g, b>>>(d);'].forEach((t, i) => c.fillText(t, 8, 30 + i * 30)); }, 0.18, 0.16, -1.0, P, -0.25, null, { ry: 0.3 });
  L.service('perl', null, 0xffb07a, -0.6, P, -0.35, null, { w: 0.24, h: 0.14, d: 0.18 }); T('perl', 'hipify-perl', '#ffb07a', 0.2, 0.04, -0.6, P + 0.2, -0.35);
  L.service('clang', null, 0x8fc0ff, -0.6, P, -0.05, null, { w: 0.24, h: 0.14, d: 0.18 }); T('clang', 'hipify-clang', '#8fc0ff', 0.2, 0.04, -0.6, P + 0.2, -0.05);
  const tn = [[-0.6, 0.32], [-0.66, 0.27], [-0.54, 0.27], [-0.7, 0.22], [-0.62, 0.22]]; tn.forEach(([x, y]) => K.sphere('clang', 0.012, { color: 0x8fc0ff }, x, P + y, -0.05)); [[0, 1], [0, 2], [1, 3], [1, 4]].forEach(([a, b]) => wire('clang', [[tn[a][0], P + tn[a][1], -0.05], [tn[b][0], P + tn[b][1], -0.05]], 0x8fc0ff));
  L.doc('clang', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = '600 15px monospace'; ['hipMalloc(&d, n);', 'hipMemcpy(d, h, n,', '  hipMemcpyH2D);', 'k<<<g, b>>>(d);'].forEach((t, i) => c.fillText(t, 8, 30 + i * 30)); }, 0.18, 0.16, -0.2, P, -0.2, null, { ry: -0.2 });
  K.flow('txt', 0xffb07a, [arc([-0.92, P + 0.1, -0.27], [-0.72, P + 0.1, -0.35], 0.06), arc([-0.48, P + 0.1, -0.35], [-0.26, P + 0.1, -0.22], 0.06)], { size: 0.01, gap: 0.04, speed: 0.3 });
  K.flow('ast', 0x8fc0ff, [arc([-0.92, P + 0.1, -0.22], [-0.72, P + 0.1, -0.05], 0.06), arc([-0.48, P + 0.1, -0.05], [-0.26, P + 0.1, -0.18], 0.06)], { size: 0.01, gap: 0.04, speed: 0.3 });
  const ruler = (n, z, col) => { const l = []; for (let i = 0; i < n; i++) l.push([-0.85 + i * 0.019, P + 0.01, z]); K.inst('warp', 0.015, 0.015, 0.04, { color: col, roughness: 0.4, emissive: col, emissiveIntensity: 0.25 }, l); };
  ruler(32, 0.3, 0x7bd389); ruler(64, 0.42, 0xffd23a);
  T('warp', 'warp 32', '#7bd389', 0.12, 0.035, -0.97, P + 0.03, 0.33); T('warp', 'wavefront 64 · 64-bit mask', '#ffe07a', 0.3, 0.035, 0.6, P + 0.03, 0.42);
  L.screen('libs', (c, W, H) => { c.font = F(700, 22); [['cuBLAS', 'hipBLAS'], ['cuDNN', 'MIOpen'], ['NCCL', 'RCCL'], ['Thrust', 'rocThrust'], ['CUB', 'hipCUB']].forEach(([a, b], i) => { const y = 36 + i * 38; c.fillStyle = '#a6e05a'; c.fillText(a, 22, y); c.fillStyle = '#9aa4b2'; c.fillText('→', 190, y); c.fillStyle = '#ff8a8a'; c.fillText(b, 250, y); }); }, 0.34, 0.24, 0.6, P, -0.25, null, { stand: 0.06, ry: -0.35 });
  K.flow('map', 0xff8a8a, [[[0.47, P + 0.2, -0.17], [0.75, P + 0.2, -0.3]]], { size: 0.009, gap: 0.04, speed: 0.3 });
  C('perl', 'text swap · no CUDA needed', '#ffb07a', -0.6, P + 0.03, -0.55);
  C('clang', 'parses code · needs CUDA headers', '#8fc0ff', -0.3, P + 0.36, -0.05);
  C('warp', 'warpSize, not 32', '#ffe07a', -0.3, P + 0.03, 0.55);
  C('libs', 'library map', '#ff8a8a', 0.6, P + 0.42, -0.25);
  K.pin('perl', [-0.85, P + 0.06, -0.5]); K.pin('clang', [-0.85, P + 0.06, 0.05]); K.pin('warp', [0.45, P + 0.06, 0.3]); K.pin('libs', [0.9, P + 0.06, -0.1]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.1, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.02, 0.0], { k: 1.12 });
  cams(['perl'], 1.6); cams(['clang'], 1.6); cams(['warp'], 1.0); cams(['libs'], 1.6);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
