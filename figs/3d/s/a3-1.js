// NCA-AMAD 3.1 · One request on a GPU: prompt tokens arrive together, the compute die processes them in one pass (prefill), the KV cache
// stacks in HBM fill, then output tokens come out one by one (decode) while every step re-reads the weights and the KV cache.
FIG3D.def('a3-1', (K) => {
  const L = K.L, F = L.F, P = 0.05;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z, null, o);
  const disc = (p, x, z, r, n, col, y0 = P) => { for (let i = 0; i < n; i++) K.cyl(p, r, 0.05, { color: i === n - 1 ? col : 0x3a3f46, metalness: 0.55, roughness: 0.35 }, x, y0 + 0.027 + i * 0.056, z, null, null, null, 40); };
  const arc = (a, b, h, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (b[2] - a[2]) * t]); } return o; };
  const wire = (p, pts, col = 0x9aa4b2) => K.tube(p, pts, 0.004, { color: col, roughness: 0.4 });
  const chip = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s);
  const sheet = (p, x, z, col, ry = 0, y0 = P) => { const G = K.group(x, y0, z); G.rotation.y = ry; for (let i = 0; i < 3; i++) K.rbox(p, 0.16, 0.006, 0.2, 0.002, { color: i === 2 ? col : 0xe8edf2, roughness: 0.7 }, i * 0.008, 0.004 + i * 0.008, -i * 0.006, G); return G; };
  const cams = (ids, k = 2.2, d = [0.1, 0.8, 1.2]) => ids.forEach((id) => K.cam(id, d, [0, 0, 0], { k }));
  L.plinth(0, 0, 1.2, P, 0x76b900);
  K.rbox('gpu', 0.9, 0.016, 0.6, 0.006, { color: 0x173022, roughness: 0.5 }, 0, P + 0.008, 0);
  K.rbox('gpu', 0.62, 0.01, 0.42, 0.004, { color: 0x3a3c40, metalness: 0.6, roughness: 0.3 }, 0, P + 0.021, 0);
  const sm = K.tex((c, W, H) => { c.fillStyle = '#0a0b0e'; c.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.fillStyle = '#2f6fbf'; c.fillRect(6 + i * 31, 6 + j * 31, 25, 25); } }, 256, 256);
  const dm = K.mat({ color: 0xffffff, emissive: 0x2f6fbf, emissiveIntensity: 0.3, metalness: 0.3, roughness: 0.2 }, 'prefill', { map: sm }), dk = K.mat({ color: 0x0a0b0e }, 'prefill');
  K.rbox('prefill', 0.28, 0.014, 0.3, 0.002, [dk, dk, dm, dk, dk, dk], 0, P + 0.033, 0);
  // HBM: weights (left, 3 stacks) and KV cache (right, 3 stacks of growing height)
  for (let j = 0; j < 3; j++) { K.rbox('w', 0.08, 0.05, 0.1, 0.004, { color: 0x24262b, metalness: 0.4, roughness: 0.2 }, -0.23, P + 0.051, -0.13 + j * 0.13); for (let l = 0; l < 5; l++) K.box('w', 0.082, 0.002, 0.102, { color: 0x5fb3ff, metalness: 0.6 }, -0.23, P + 0.03 + l * 0.009, -0.13 + j * 0.13); }
  [0.04, 0.07, 0.1].forEach((h, j) => { K.rbox('kv', 0.08, h, 0.1, 0.004, { color: 0x24262b, metalness: 0.4, roughness: 0.2 }, 0.23, P + 0.026 + h / 2, -0.13 + j * 0.13); K.rbox('kv', 0.082, 0.006, 0.102, 0.002, { color: 0xffd23a, emissive: 0xffd23a, emissiveIntensity: 0.5 }, 0.23, P + 0.026 + h, -0.13 + j * 0.13); });
  // prompt tokens (left, arriving all at once) and output tokens (right, one by one)
  for (let i = 0; i < 8; i++) K.rbox('prompt', 0.045, 0.045, 0.045, 0.008, { color: 0xe8edf2, roughness: 0.5 }, -0.95 + (i % 4) * 0.055, P + 0.025 + Math.floor(i / 4) * 0.05, 0.25);
  for (let i = 0; i < 4; i++) K.rbox('dec', 0.045, 0.045, 0.045, 0.008, { color: i === 3 ? 0x76b900 : 0xa6e05a, roughness: 0.5, transparent: i === 3, opacity: i === 3 ? 0.6 : 1 }, 0.65 + i * 0.07, P + 0.025, 0.25);
  const pr = [-0.6, -0.4, -0.2].map((d, i) => [[-0.75, P + 0.06 + i * 0.02, 0.25], [-0.4, P + 0.1, 0.12], [-0.1, P + 0.05, 0.02 + d * 0.1]]);
  K.flow('prompt', 0xe8edf2, pr, { size: 0.012, gap: 0.03, speed: 0.6 });
  const kvp = [-0.13, 0, 0.13].map((z) => arc([0.12, P + 0.05, z * 0.6], [0.2, P + 0.1, z], 0.06)); K.flow('kv', 0xffd23a, kvp, { size: 0.01, gap: 0.04, speed: 0.4 });
  const wp = [-0.13, 0, 0.13].map((z) => arc([-0.2, P + 0.09, z], [-0.12, P + 0.05, z * 0.6], 0.06)); K.flow('w', 0x8fc0ff, wp, { size: 0.01, gap: 0.03, speed: 0.6 });
  K.flow('dec', 0xa6e05a, [arc([0.1, P + 0.05, 0.1], [0.63, P + 0.06, 0.25], 0.12)], { size: 0.014, gap: 0.12, speed: 0.25 });
  C('prompt', 'prompt · all tokens at once', '#e8edf2', -0.85, P + 0.2, 0.25);
  C('prefill', 'prefill · compute-bound', '#8fc0ff', 0, P + 0.2, -0.05);
  C('w', 'weights in HBM', '#8fc0ff', -0.3, P + 0.16, -0.3);
  C('kv', 'KV cache grows', '#ffe07a', 0.3, P + 0.22, -0.3);
  C('dec', 'decode · one token at a time', '#a6e05a', 0.78, P + 0.16, 0.25);
  K.pin('prompt', [-0.85, P + 0.06, 0.42]); K.pin('prefill', [0.0, P + 0.06, 0.22]); K.pin('w', [-0.38, P + 0.06, 0.1]); K.pin('kv', [0.38, P + 0.06, 0.1]); K.pin('dec', [0.78, P + 0.06, 0.42]);
  K.cam('home', [0.0, 1.2, 1.9], [0, 0.1, 0.05], { k: 1.0 }); K.cam('poster', [0.05, 1.2, 1.85], [0, 0.1, 0.05], { k: 0.9 });
  cams(['prompt'], 1.8); cams(['prefill'], 2.2); cams(['w', 'kv'], 2.0); cams(['dec'], 1.8);
  K.light({ r: 3, c: [0, 0.3, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, { cam: 'home' }] };
});
