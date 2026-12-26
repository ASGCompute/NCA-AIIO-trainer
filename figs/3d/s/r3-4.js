// ROCM-CA 3.4 · Inference and other frameworks: a GPU server running two serving containers (vLLM and SGLang), phones and laptops sending
// OpenAI-compatible chat requests and receiving token streams, and a shelf of other frameworks (TensorFlow, JAX, ONNX Runtime) on ROCm.
FIG3D.def('r3-4', (K) => {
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
  L.gpuServer('vllm', 0.0, P, -0.2, { u: 4, w: 0.6, d: 0.42 });
  K.rbox('vllm', 0.26, 0.1, 0.18, 0.01, { color: 0x5fb3ff, roughness: 0.4 }, -0.15, P + 0.23, -0.2); T('vllm', 'vLLM', '#101418', 0.12, 0.04, -0.15, P + 0.23, -0.108, '#5fb3ff');
  K.rbox('sglang', 0.26, 0.1, 0.18, 0.01, { color: 0xffb07a, roughness: 0.4 }, 0.15, P + 0.23, -0.2); T('sglang', 'SGLang', '#101418', 0.14, 0.04, 0.15, P + 0.23, -0.108, '#ffb07a');
  const dev = [[-0.85, 0.3], [-0.55, 0.45], [0.55, 0.45], [0.85, 0.3]];
  dev.forEach(([x, z], i) => { if (i % 2) { K.rbox('api', 0.07, 0.14, 0.01, 0.01, { color: 0x1b1d20, metalness: 0.6 }, x, P + 0.07, z); K.box('api', 0.06, 0.12, 0.002, { color: 0x2f6fbf, emissive: 0x2f6fbf, emissiveIntensity: 0.4 }, x, P + 0.07, z + 0.006); } else { K.rbox('api', 0.2, 0.01, 0.14, 0.004, { color: 0xb8bcc2, metalness: 0.8 }, x, P + 0.005, z); K.rbox('api', 0.2, 0.13, 0.008, 0.004, { color: 0xb8bcc2, metalness: 0.8 }, x, P + 0.07, z - 0.07); K.box('api', 0.18, 0.11, 0.002, { color: 0x2f6fbf, emissive: 0x2f6fbf, emissiveIntensity: 0.4 }, x, P + 0.07, z - 0.065); } });
  K.flow('req', 0xe8edf2, dev.map(([x, z]) => arc([x, P + 0.15, z], [x > 0 ? 0.15 : -0.15, P + 0.3, -0.12], 0.15)), { size: 0.009, gap: 0.05, speed: 0.3 });
  K.flow('tok', 0xa6e05a, dev.slice(0, 2).map(([x, z]) => arc([-0.15, P + 0.28, -0.1], [x, P + 0.17, z], 0.12)), { size: 0.011, gap: 0.03, speed: 0.4 });
  [['TensorFlow', 0xff9a3d], ['JAX', 0x7bd389], ['ONNX Runtime', 0xc3a6ff]].forEach(([t, c], i) => { const x = -0.95 + i * 0.25; K.rbox('other', 0.22, 0.14, 0.04, 0.008, { color: c, roughness: 0.5 }, x, P + 0.07, -0.45); T('other', t, '#101418', 0.2, 0.04, x, P + 0.07, -0.428, '#' + c.toString(16).padStart(6, '0')); });
  C('vllm', 'vLLM · rocm/vllm image', '#8fc0ff', -0.25, P + 0.4, -0.2);
  C('sglang', 'SGLang', '#ffb07a', 0.25, P + 0.4, -0.2);
  C('api', 'OpenAI-compatible API', '#e8edf2', 0.0, P + 0.03, 0.55);
  C('other', 'TensorFlow · JAX · ONNX Runtime', '#d6c4ff', -0.7, P + 0.24, -0.45);
  K.pin('vllm', [-0.35, P + 0.06, 0.05]); K.pin('sglang', [0.35, P + 0.06, 0.05]); K.pin('api', [0.95, P + 0.06, 0.5]); K.pin('other', [-1.1, P + 0.06, -0.3]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.15, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.05, 0.0], { k: 1.12 });
  cams(['vllm'], 2.8); cams(['sglang'], 2.8); cams(['api'], 1.1); cams(['other'], 1.4);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
