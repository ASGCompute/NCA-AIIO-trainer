// ROCM-CA 5.5 · Framework-level tuning: two timelines of one training step, before (long kernel blocks, many small launches, gaps) and after
// (BF16 halves the matrix blocks, compile and HIP graphs merge small launches, more DataLoader workers close the gaps); and a benchmark stand
// with warm-up runs, repeats and the median marked.
FIG3D.def('r5-5', (K) => {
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
  const lane = (p, z, segs) => { K.rbox(p, 1.6, 0.01, 0.1, 0.004, { color: 0x24272b, metalness: 0.5 }, 0, P + 0.005, z); segs.forEach(([x, w, c, h = 0.05]) => K.rbox(p, w, h, 0.08, 0.008, { color: c, roughness: 0.4 }, -0.8 + x + w / 2, P + 0.01 + h / 2, z)); };
  lane('bf16', -0.4, [[0.0, 0.4, 0xff8a8a], [0.45, 0.04, 0x8fc0ff], [0.5, 0.04, 0x8fc0ff], [0.55, 0.04, 0x8fc0ff], [0.6, 0.04, 0x8fc0ff], [0.85, 0.4, 0xff8a8a], [1.3, 0.04, 0x8fc0ff], [1.36, 0.04, 0x8fc0ff]]);
  lane('compile', -0.2, [[0.0, 0.2, 0xff8a8a], [0.22, 0.1, 0x8fc0ff], [0.34, 0.2, 0xff8a8a], [0.56, 0.1, 0x8fc0ff]]);
  T('bf16', 'before', '#c7cdd6', 0.12, 0.04, -0.9, P + 0.04, -0.4); T('compile', 'after', '#7bd389', 0.12, 0.04, -0.9, P + 0.04, -0.2);
  K.flow('shrink', 0xffb07a, [[[-0.6, P + 0.09, -0.4], [-0.7, P + 0.09, -0.2]], [[0.25, P + 0.09, -0.4], [-0.36, P + 0.09, -0.2]]], { size: 0.009, gap: 0.03, speed: 0.3 });
  for (let i = 0; i < 4; i++) { K.cyl('data', 0.03, 0.12, { color: 0x5fb3ff, roughness: 0.4 }, -0.75 + i * 0.1, P + 0.06, 0.25, null, null, null, 20); }
  amd('data', -0.15, 0.25, 3.6);
  K.flow('feed', 0x8fc0ff, [0, 1, 2, 3].map((i) => arc([-0.75 + i * 0.1, P + 0.13, 0.25], [-0.15, P + 0.04, 0.25], 0.08)), { size: 0.009, gap: 0.03, speed: 0.4 });
  const runs = [0.2, 0.15, 0.1, 0.1, 0.11, 0.1, 0.12, 0.1]; runs.forEach((h, i) => K.rbox('bench', 0.04, h, 0.06, 0.006, { color: i < 2 ? 0x5a6270 : i === 5 ? 0xffd23a : 0x7bd389, roughness: 0.4, emissive: i === 5 ? 0xffd23a : 0x000000, emissiveIntensity: 0.4 }, 0.4 + i * 0.06, P + h / 2, 0.25));
  T('bench', 'warm-up', '#c7cdd6', 0.12, 0.035, 0.43, P + 0.03, 0.33); T('bench', 'median', '#ffe07a', 0.12, 0.035, 0.7, P + 0.03, 0.33);
  C('bf16', 'BF16 autocast · smaller matrix blocks', '#ffb07a', -0.2, P + 0.13, -0.5);
  C('compile', 'torch.compile · TunableOp · HIP graphs', '#7bd389', 0.4, P + 0.12, -0.2);
  C('data', 'more DataLoader workers', '#8fc0ff', -0.45, P + 0.03, 0.45);
  C('bench', 'warm-up · repeats · median', '#ffe07a', 0.6, P + 0.3, 0.25);
  K.pin('bf16', [0.9, P + 0.06, -0.45]); K.pin('compile', [0.9, P + 0.06, -0.15]); K.pin('data', [-0.95, P + 0.06, 0.35]); K.pin('bench', [0.95, P + 0.06, 0.35]);
  K.cam('home', [0.0, 1.3, 2.1], [0, 0.08, -0.05], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.1], [0, 0.02, -0.05], { k: 1.1 });
  cams(['bf16'], 1.0); cams(['compile'], 1.1); cams(['data'], 1.6); cams(['bench'], 1.8);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
