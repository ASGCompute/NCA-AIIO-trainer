// NCA-AIIO 1.1 · The NVIDIA software stack as a tower of glass floors: hardware (GPU packages, a DPU and a NIC) at the bottom, a thin driver
// sheet, a CUDA grid, five CUDA-X library blocks, three framework blocks, inference blocks (TensorRT and NIM boxes); an NGC crate hovers beside.
FIG3D.def('t1-1', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  L.plinth(0, 0, 0.62, 0.05, 0x76b900);
  const glass = (c) => ({ color: c, metalness: 0.1, roughness: 0.15, transparent: true, opacity: 0.55 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  const Y = { hw: 0.1, driver: 0.24, cuda: 0.34, cudax: 0.46, fw: 0.6, infer: 0.74 }, W = 0.8, D = 0.46;
  const col = { hw: 0x76b900, driver: 0x9aa4b2, cuda: 0x76b900, cudax: 0x3fc1c9, fw: 0xff8a3d, infer: 0x8f7bff };
  for (const [k, y] of Object.entries(Y)) K.rbox(k, W, 0.02, D, 0.008, glass(col[k]), 0, y, 0);
  // hw
  for (let i = 0; i < 4; i++) L.gpuPkg('hw', -0.27 + i * 0.13, Y.hw + 0.01, -0.06, 0.6, {});
  K.rbox('hw', 0.18, 0.025, 0.1, 0.004, { color: 0x1b3a2a }, -0.15, Y.hw + 0.025, 0.14); K.rbox('hw', 0.05, 0.012, 0.05, 0.003, { color: 0x9aa4b2, metalness: 0.9 }, -0.15, Y.hw + 0.044, 0.14);
  K.rbox('hw', 0.18, 0.025, 0.1, 0.004, { color: 0x1b3a2a }, 0.15, Y.hw + 0.025, 0.14); for (const dx of [-0.05, 0.05]) K.rbox('hw', 0.035, 0.02, 0.02, 0.003, { color: 0xc0c5cc, metalness: 0.9 }, 0.15 + dx, Y.hw + 0.04, 0.19);
  // driver
  K.rbox('driver', 0.6, 0.012, 0.3, 0.004, { color: 0xc0c5cc, metalness: 0.8, roughness: 0.3 }, 0, Y.driver + 0.016, 0);
  // cuda grid
  for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) K.rbox('cuda', 0.07, 0.04, 0.07, 0.005, { color: 0x4a8a1a, metalness: 0.4, roughness: 0.4 }, -0.3 + i * 0.086, Y.cuda + 0.03, -0.13 + j * 0.086);
  // cuda-x blocks
  ['cuDNN', 'cuBLAS', 'NCCL', 'DALI', 'RAPIDS'].forEach((t, i) => { K.rbox('cudax', 0.13, 0.05 + i * 0.008, 0.26, 0.008, { color: 0x2a8f96, metalness: 0.3, roughness: 0.4 }, -0.3 + i * 0.15, Y.cudax + 0.035 + i * 0.004, 0); L.card('cudax', [[t, 44, '#bff4f6']], 0.12, 0.04, -0.3 + i * 0.15, Y.cudax + 0.035, 0.135); });
  // frameworks
  ['PyTorch', 'TensorFlow', 'NeMo'].forEach((t, i) => { K.rbox('fw', 0.22, 0.06, 0.28, 0.01, { color: 0xc8622a, metalness: 0.3, roughness: 0.4 }, -0.25 + i * 0.25, Y.fw + 0.04, 0); L.card('fw', [[t, 44, '#ffd9bf']], 0.2, 0.045, -0.25 + i * 0.25, Y.fw + 0.04, 0.145); });
  // inference
  K.rbox('infer', 0.24, 0.07, 0.26, 0.01, { color: 0x5a4ab0, metalness: 0.4 }, -0.22, Y.infer + 0.045, 0); L.card('infer', [['TensorRT', 44, '#e0dbff']], 0.2, 0.045, -0.22, Y.infer + 0.045, 0.135);
  for (let i = 0; i < 3; i++) { K.rbox('infer', 0.1, 0.06, 0.1, 0.008, { color: 0x8f7bff, metalness: 0.3 }, 0.08 + i * 0.12, Y.infer + 0.04, 0.02); }
  L.card('infer', [['Triton · NIM', 40, '#e0dbff']], 0.3, 0.045, 0.2, Y.infer + 0.04, 0.1);
  // NGC crate
  const g = K.group(0.62, 0.62, -0.05); K.rbox('ngc', 0.2, 0.14, 0.16, 0.01, { color: 0x3a3f46, metalness: 0.6, roughness: 0.4 }, 0, 0, 0, g); for (let i = 0; i < 4; i++) K.box('ngc', 0.205, 0.006, 0.165, { color: 0x76b900, emissive: 0x1a3000 }, 0, -0.05 + i * 0.033, 0, g);
  K.tube('ngc', [[0.52, 0.6, -0.05], [0.3, 0.68, -0.05], [0.1, 0.7, 0]], 0.004, { color: 0x76b900, emissive: 0x1a3000 });
  C('ngc', 'NGC · containers', '#a6e05a', 0.62, 0.78, -0.05);
  const pins = { hw: 'Hardware', driver: 'Driver', cuda: 'CUDA', cudax: 'CUDA-X', fw: 'Frameworks', infer: 'Inference' };
  Object.keys(pins).forEach((k) => K.pin(k, [-0.47, Y[k] + 0.02, 0.2]));
  K.pin('ngc', [0.62, 0.85, -0.05]);
  K.cam('home', [0.6, 1.0, 1.9], [0.05, 0.42, 0], { k: 1.0 });
  K.cam('poster', [0.5, 0.95, 1.8], [0.12, 0.42, 0], { k: 1.15 });
  for (const k of [...Object.keys(pins), 'ngc']) K.cam(k, [0.4, 0.7, 1.2], [0, 0, 0], { k: 1.5 });
  K.light({ r: 3, c: [0, 0.5, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, {}] };
});
