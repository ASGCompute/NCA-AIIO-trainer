// ROCM-CA 2.4 · Matrix Cores and data types: three matrix tiles A, B and C as grids of cubes with a Matrix Core between them doing D = A×B + C
// in one MFMA; on the right, one number in four formats as rows of byte blocks (FP32 = 4, BF16 = 2, FP8 = 1, MXFP4 = half) and the same
// model's weights as memory tanks shrinking with each format.
FIG3D.def('r2-4', (K) => {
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
  const tile = (x, z, col, n = 4) => { const l = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) l.push([x - 0.06 + i * 0.04, P + 0.015, z - 0.06 + j * 0.04]); K.inst('mfma', 0.032, 0.02, 0.032, { color: col, roughness: 0.4, emissive: col, emissiveIntensity: 0.2 }, l); };
  tile(-0.95, -0.25, 0x5fb3ff); tile(-0.65, -0.25, 0x7bd389); tile(-0.35, -0.25, 0x8a929c);
  K.rbox('mfma', 0.16, 0.06, 0.16, 0.012, { color: A, roughness: 0.35, emissive: A, emissiveIntensity: 0.3 }, -0.65, P + 0.03, 0.1);
  tile(-0.65, 0.4, 0xffd23a);
  T('mfma', 'A', '#ffffff', 0.06, 0.05, -0.95, P + 0.1, -0.25); T('mfma', 'B', '#ffffff', 0.06, 0.05, -0.65, P + 0.1, -0.25); T('mfma', 'C', '#ffffff', 0.06, 0.05, -0.35, P + 0.1, -0.25); T('mfma', 'D = A×B + C', '#ffe07a', 0.2, 0.05, -0.65, P + 0.1, 0.48);
  K.flow('mul', 0xffb07a, [arc([-0.95, P + 0.05, -0.15], [-0.7, P + 0.07, 0.05], 0.08), arc([-0.65, P + 0.05, -0.15], [-0.65, P + 0.07, 0.03], 0.06), arc([-0.35, P + 0.05, -0.15], [-0.6, P + 0.07, 0.05], 0.08), [[-0.65, P + 0.06, 0.18], [-0.65, P + 0.06, 0.32]]], { size: 0.01, gap: 0.03, speed: 0.35 });
  const fm = [['fp32', 4, 0x8a929c, '#c7cdd6'], ['bf16', 2, 0x5fb3ff, '#8fc0ff'], ['fp8', 1, 0xff8a3d, '#ffb07a'], ['fp8', 0.5, A, '#ff8a8a']];
  fm.forEach(([p, n, c], r) => { const z = -0.42 + r * 0.14; const w = 0.08; for (let i = 0; i < Math.ceil(n); i++) K.rbox(p, n < 1 ? w / 2 : w, 0.05, 0.09, 0.008, { color: c, roughness: 0.4 }, -0.05 + i * 0.09 - (n < 1 ? w / 4 : 0), P + 0.025, z); });
  [['FP32 · 4 B', '#c7cdd6', 'fp32'], ['BF16 · 2 B', '#8fc0ff', 'bf16'], ['FP8 · 1 B', '#ffb07a', 'fp8'], ['MXFP4 · ½ B', '#ff8a8a', 'fp8']].forEach(([t, c, p], r) => T(p, t, c, 0.15, 0.04, -0.2, P + 0.03, -0.42 + r * 0.14 + 0.047));
  [[1, 0x8a929c, 'fp32'], [0.5, 0x5fb3ff, 'bf16'], [0.25, 0xff8a3d, 'fp8'], [0.125, A, 'fp8']].forEach(([f, c, p], i) => { const x = 0.55 + i * 0.17, H = 0.4; K.cyl(p, 0.06, H, { color: 0x9fd4ff, transparent: true, opacity: 0.16, roughness: 0.05 }, x, P + H / 2, 0.35, null, null, null, 32); K.cyl(p, 0.056, H * f, { color: c, roughness: 0.4, emissive: c, emissiveIntensity: 0.15 }, x, P + H * f / 2, 0.35, null, null, null, 32); });
  K.flow('mem', 0xffb07a, [[[0.55, P + 0.42, 0.35], [1.06, P + 0.1, 0.35]]], { size: 0.01, gap: 0.04, speed: 0.3 });
  C('mfma', 'Matrix Core · one MFMA instruction', '#ffb07a', -0.65, P + 0.2, 0.1);
  C('fp8', 'FP8 / MXFP4 · less memory, less precision', '#ffb07a', 0.8, P + 0.5, 0.35);
  K.pin('mfma', [-0.9, P + 0.06, 0.15]); K.pin('fp32', [0.4, P + 0.06, -0.45]); K.pin('bf16', [0.5, P + 0.06, -0.25]); K.pin('fp8', [1.1, P + 0.06, 0.5]);
  K.cam('home', [0.0, 1.3, 2.1], [0, 0.1, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.1], [0, 0.02, 0.0], { k: 1.1 });
  cams(['mfma'], 1.2); cams(['fp32'], 1.3); cams(['bf16'], 1.5); cams(['fp8'], 1.3);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
