// NCA-AMAD 8.1 · Sizing GPU memory: a GPU with its HBM tank; FP16 weights fill most of it (2 bytes per parameter); tensor parallelism splits
// the same weights over two GPUs; FP8 halves the weights; the KV cache grows with context length × concurrent users on top.
FIG3D.def('a8-1', (K) => {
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
  const X = [-0.75, -0.25, 0.25, 0.75];
  const tank = (p, x, fill, col, kv = 0) => { K.cyl(p, 0.09, 0.36, { color: 0x9fd4ff, transparent: true, opacity: 0.18, roughness: 0.05 }, x, P + 0.18, 0, null, null, null, 40); K.cyl(p, 0.085, 0.36 * fill, { color: col, roughness: 0.4, emissive: col, emissiveIntensity: 0.15 }, x, P + 0.18 * fill, 0, null, null, null, 40); if (kv) K.cyl(p, 0.085, 0.36 * kv, { color: 0xffd23a, roughness: 0.4, emissive: 0xffd23a, emissiveIntensity: 0.2 }, x, P + 0.36 * fill + 0.18 * kv, 0, null, null, null, 40); K.cyl(p, 0.095, 0.012, 'steel', x, P + 0.366, 0, null, null, null, 40); };
  X.forEach((x) => L.plinth(x, 0, 0.24, P, 0x76b900));
  tank('fp16', X[0], 0.8, 0x5fb3ff); chip('fp16', X[0], 0.2, 1.6);
  tank('tp', X[1] - 0.1, 0.4, 0x5fb3ff); tank('tp', X[1] + 0.1, 0.4, 0x5fb3ff);
  K.flow('tp', 0x7bd389, [[[X[1] - 0.08, P + 0.3, 0], [X[1] + 0.08, P + 0.3, 0]], [[X[1] + 0.08, P + 0.25, 0], [X[1] - 0.08, P + 0.25, 0]]], { size: 0.009, gap: 0.03, speed: 0.4 });
  tank('fp8', X[2], 0.4, 0xc3a6ff);
  tank('kv', X[3], 0.4, 0xc3a6ff, 0.4);
  K.flow('fp16', 0x8fc0ff, [[[X[0], P + 0.02, 0.2], [X[0], P + 0.2, 0.05]]], { size: 0.009, gap: 0.04, speed: 0.3 });
  K.flow('fp8', 0xd6c4ff, [[[X[2], P + 0.4, 0], [X[2], P + 0.16, 0]]], { size: 0.009, gap: 0.04, speed: 0.3 });
  K.flow('kv', 0xffe07a, [[[X[3], P + 0.15, 0.1], [X[3], P + 0.3, 0.1]]], { size: 0.009, gap: 0.03, speed: 0.4 });
  C('fp16', 'FP16 · 2 bytes / parameter', '#8fc0ff', X[0], P + 0.47, 0);
  C('tp', 'tensor parallel · split over GPUs', '#7bd389', X[1], P + 0.47, 0);
  C('fp8', 'FP8 · half the weights', '#d6c4ff', X[2], P + 0.47, 0);
  C('kv', 'KV cache · context × users', '#ffe07a', X[3], P + 0.47, 0);
  X.forEach((x, i) => K.pin(['fp16', 'tp', 'fp8', 'kv'][i], [x, P + 0.06, 0.22]));
  K.cam('home', [0.0, 1.0, 2.0], [0, 0.22, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.0, 1.95], [0, 0.12, 0.0], { k: 1.25 });
  cams(['fp16', 'tp', 'fp8', 'kv'], 1.8, [0.1, 0.6, 1.3]);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
