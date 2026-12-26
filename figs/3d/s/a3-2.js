// NCA-AMAD 3.2 · Inference optimization stations: a weight block shrinking FP16 → FP8 → INT4, a paged KV-cache grid, a shared system-prompt bar
// feeding three requests (prefix cache), a batch conveyor swapping finished requests, a small draft chip proposing tokens to a big chip, and
// TensorRT-LLM in the centre.
FIG3D.def('a3-2', (K) => {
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
  [[0.2, 0x8a929c, 'FP16'], [0.15, 0x5fb3ff, 'FP8'], [0.11, 0x76b900, 'INT4']].forEach(([s, c, t], i) => { K.rbox('quant', s, s, s, 0.01, { color: c, metalness: 0.3, roughness: 0.4 }, -1.0 + i * 0.22, P + s / 2, -0.35); L.card('quant', [[t, 54, '#e8edf2']], 0.08, 0.035, -1.0 + i * 0.22, P + s + 0.03, -0.35); });
  K.flow('quant', 0x8fc0ff, [[[-0.88, P + 0.08, -0.35], [-0.6, P + 0.06, -0.35]]], { size: 0.01, gap: 0.04, speed: 0.3 });
  const cols = [0xff8a3d, 0x5fb3ff, 0xc3a6ff, 0xff8a3d, 0x7bd389, 0x5fb3ff, 0xc3a6ff, 0x7bd389, 0xff8a3d, 0x5fb3ff, 0x7bd389, 0xc3a6ff];
  cols.forEach((c, i) => K.rbox('kv', 0.07, 0.03, 0.07, 0.006, { color: c, roughness: 0.5 }, -0.4 + (i % 4) * 0.08, P + 0.015, -0.48 + Math.floor(i / 4) * 0.08));
  K.flow('kv', 0xffd23a, [[[-0.4, P + 0.06, -0.48], [-0.16, P + 0.06, -0.48], [-0.16, P + 0.06, -0.32]]], { size: 0.009, gap: 0.04, speed: 0.3 });
  // prefix: a long shared bar with three short branches
  K.rbox('prefix', 0.4, 0.04, 0.06, 0.008, { color: 0xffd23a, roughness: 0.5 }, 0.35, P + 0.02, -0.4);
  [-0.06, 0.04, 0.14].forEach((dz, i) => K.rbox('prefix', 0.1, 0.04, 0.05, 0.008, { color: [0xff8a3d, 0x5fb3ff, 0x7bd389][i], roughness: 0.5 }, 0.62, P + 0.02, -0.4 + dz * 1.2 + 0.0));
  K.flow('prefix', 0xffe07a, [-0.07, 0.05, 0.17].map((dz) => [[0.2, P + 0.07, -0.4], [0.55, P + 0.07, -0.4], [0.62, P + 0.07, -0.4 + dz]]), { size: 0.009, gap: 0.04, speed: 0.3 });
  // TensorRT-LLM in the middle
  L.service('trt', null, 0x76b900, 0, P, 0.0, null, { w: 0.34, h: 0.16, d: 0.24 });
  // batch conveyor (front left)
  K.rbox('batch', 0.6, 0.02, 0.12, 0.006, { color: 0x2a2f36, metalness: 0.5 }, -0.6, P + 0.01, 0.4);
  [0x5fb3ff, 0xff8a3d, 0x8a929c, 0xc3a6ff, 0x7bd389].forEach((c, i) => K.rbox('batch', 0.08, 0.05, 0.08, 0.008, { color: c, roughness: 0.5, transparent: i === 2, opacity: i === 2 ? 0.35 : 1 }, -0.84 + i * 0.12, P + 0.045, 0.4));
  K.flow('batch', 0xe8edf2, [[[-0.95, P + 0.1, 0.4], [-0.25, P + 0.1, 0.4]]], { size: 0.01, gap: 0.05, speed: 0.4 });
  // speculative decoding (front right): small draft chip proposes, big chip verifies
  chip('spec', 0.45, 0.42, 1.6); chip('spec', 0.85, 0.42, 3.0);
  for (let i = 0; i < 4; i++) K.rbox('spec', 0.035, 0.035, 0.035, 0.006, { color: i < 3 ? 0x7bd389 : 0xff6a6a, roughness: 0.5 }, 0.55 + i * 0.05, P + 0.12, 0.42);
  K.flow('spec', 0xa6e05a, [arc([0.5, P + 0.04, 0.42], [0.75, P + 0.04, 0.42], 0.1)], { size: 0.01, gap: 0.04, speed: 0.35 });
  C('quant', 'quantize · FP16 → FP8 / INT4', '#8fc0ff', -0.78, P + 0.34, -0.35);
  C('kv', 'paged KV cache', '#ffe07a', -0.28, P + 0.18, -0.4);
  C('prefix', 'prefix cache · shared prompt once', '#ffe07a', 0.42, P + 0.18, -0.4);
  C('trt', 'TensorRT-LLM', '#a6e05a', 0, P + 0.26, 0.0);
  C('batch', 'in-flight batching', '#e8edf2', -0.6, P + 0.2, 0.4);
  C('spec', 'speculative · draft proposes, big verifies', '#a6e05a', 0.65, P + 0.26, 0.42);
  K.pin('quant', [-1.15, P + 0.06, -0.15]); K.pin('kv', [-0.45, P + 0.06, -0.15]); K.pin('prefix', [0.2, P + 0.06, -0.22]); K.pin('trt', [0.22, P + 0.06, 0.15]); K.pin('batch', [-0.95, P + 0.06, 0.55]); K.pin('spec', [0.35, P + 0.06, 0.6]);
  K.cam('home', [0.0, 1.4, 2.2], [0, 0.1, 0.0], { k: 0.95 }); K.cam('poster', [0.1, 1.4, 2.15], [0, 0.1, 0.0], { k: 0.9 });
  cams(['quant'], 1.6); cams(['kv'], 2.4); cams(['prefix'], 2.0); cams(['batch'], 1.6); cams(['spec'], 1.1); cams(['trt'], 2.4);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
