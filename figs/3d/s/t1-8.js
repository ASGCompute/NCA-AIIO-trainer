// NCA-AIIO 1.8 · CPU and GPU under the lid, magnified: a CPU die with a few big cores and a large cache block; a GPU die tiled with 132 small SMs
// (one SM lifted to show 4 Tensor Cores and CUDA-core rows); five HBM stacks hugging the GPU die on the package.
FIG3D.def('t1-8', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  const sub = { color: 0x1b3a2a, roughness: 0.6 }, si = { color: 0x2a3340, metalness: 0.8, roughness: 0.25 };
  // CPU
  L.plinth(-0.7, 0, 0.42, 0.05, 0x5fb3ff); K.rbox('core', 0.6, 0.02, 0.6, 0.006, sub, -0.7, 0.07, 0); K.rbox('core', 0.46, 0.012, 0.46, 0.004, si, -0.7, 0.086, 0);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) K.rbox('core', 0.09, 0.012, 0.09, 0.004, { color: 0x5fb3ff, metalness: 0.5, roughness: 0.3 }, -0.85 + i * 0.1, 0.096, -0.16 + j * 0.1);
  K.rbox('cache', 0.4, 0.012, 0.16, 0.004, { color: 0x8a93a0, metalness: 0.8, roughness: 0.3 }, -0.7, 0.096, 0.12);
  // GPU
  L.plinth(0.6, 0, 0.52, 0.05, 0x76b900); K.rbox('sm', 0.84, 0.02, 0.6, 0.006, sub, 0.6, 0.07, 0); K.rbox('sm', 0.44, 0.012, 0.44, 0.004, si, 0.6, 0.086, 0);
  for (let i = 0; i < 12; i++) for (let j = 0; j < 11; j++) if (!(i === 5 && j === 5)) K.box('sm', 0.03, 0.008, 0.033, { color: 0x4a8a1a, metalness: 0.4, roughness: 0.4 }, 0.6 - 0.198 + i * 0.036, 0.096, -0.2 + j * 0.04);
  // lifted SM
  const LX = 0.6 - 0.198 + 5 * 0.036, LZ = -0.2 + 5 * 0.04;
  K.rbox('tc', 0.2, 0.012, 0.22, 0.004, { color: 0x4a8a1a, metalness: 0.4 }, LX, 0.34, LZ);
  for (let i = 0; i < 4; i++) K.rbox('tc', 0.04, 0.018, 0.04, 0.004, { color: 0xffc233, emissive: 0x403000 }, LX - 0.06 + (i % 2) * 0.12, 0.355, LZ - 0.05 + Math.floor(i / 2) * 0.1);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 8; k++) K.box('tc', 0.008, 0.006, 0.008, { color: 0xa6e05a }, LX - 0.035 + k * 0.01, 0.35, LZ - 0.075 + r * 0.05);
  K.tube('tc', [[LX, 0.1, LZ], [LX, 0.33, LZ]], 0.002, { color: 0xa6e05a, emissive: 0x1a3000 }, null, { straight: true });
  for (const [dx, dz] of [[-0.31, -0.15], [-0.31, 0.15], [0.31, -0.15], [0.31, 0.15], [-0.31, 0], [0.31, 0]]) K.rbox('hbm', 0.1, 0.05, 0.12, 0.006, { color: 0x3a3f46, metalness: 0.6, roughness: 0.35 }, 0.6 + dx, 0.105, dz);
  C('core', 'few big cores', '#8fc0ff', -0.7, 0.3, -0.1); C('cache', 'big cache', '#c0c5cc', -0.7, 0.2, 0.25); C('sm', '132 SMs · thousands of threads', '#a6e05a', 0.6, 0.2, 0.33);
  C('tc', '4 Tensor Cores per SM', '#ffd35a', LX, 0.45, LZ); C('hbm', 'HBM beside the die', '#c0c5cc', 1.05, 0.25, 0.05);
  K.pin('core', [-1.05, 0.1, -0.1]); K.pin('cache', [-1.05, 0.1, 0.2]); K.pin('sm', [0.15, 0.1, 0.3]); K.pin('tc', [LX - 0.2, 0.36, LZ]); K.pin('hbm', [0.95, 0.13, 0.2]);
  K.cam('home', [0.0, 1.3, 1.7], [0.0, 0.1, 0.0], { k: 1.0 });
  K.cam('poster', [0.0, 1.2, 1.6], [0.0, 0.1, 0.0], { k: 1.1 });
  for (const k of ['core', 'cache', 'sm', 'tc', 'hbm']) K.cam(k, [0.1, 1.0, 1.0], [0, 0, 0], { k: 1.5 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
