// NCA-AIIO 1.4 · Three pillars of AI growth: a column of stacked drives (data), a column of GPU trays (compute), a glass column with attention
// lines (algorithms), all carrying a glowing model slab whose parameter nodes grow with them.
FIG3D.def('t1-4', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  L.plinth(0, 0, 0.7, 0.05, 0x76b900);
  const X = { data: -0.42, compute: 0, algo: 0.42 }, H = 0.6;
  for (let i = 0; i < 12; i++) K.rbox('data', 0.18, 0.045, 0.2, 0.006, { color: i % 2 ? 0x2f6fbf : 0x24548f, metalness: 0.5, roughness: 0.4 }, X.data, 0.075 + i * 0.05, 0);
  for (let i = 0; i < 8; i++) { K.rbox('compute', 0.2, 0.065, 0.22, 0.006, { color: 0x2a2e34, metalness: 0.6 }, X.compute, 0.085 + i * 0.072, 0); K.box('compute', 0.16, 0.012, 0.005, { color: 0x76b900, emissive: 0x1a3000 }, X.compute, 0.085 + i * 0.072, 0.112); }
  K.cyl('algo', 0.1, H, { color: 0xbfe0ff, transparent: true, opacity: 0.3, roughness: 0.05 }, X.algo, 0.05 + H / 2, 0, null, null, null, 32);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if ((i + j) % 2) K.tube('algo', [[X.algo - 0.06, 0.12 + i * 0.09, -0.03], [X.algo + 0.06, 0.12 + j * 0.09, 0.03]], 0.0015, { color: 0xff8a3d, emissive: 0x401800 }, null, { straight: true });
  K.rbox('model', 1.1, 0.05, 0.4, 0.01, { color: 0x3a3f46, metalness: 0.6, roughness: 0.4 }, 0, 0.7, 0);
  for (let i = 0; i < 18; i++) for (let j = 0; j < 4; j++) K.sphere('model', 0.012, { color: 0x8f7bff, emissive: 0x6a5ae0, emissiveIntensity: 0.5 }, -0.5 + i * 0.059, 0.735, -0.15 + j * 0.1);
  C('data', 'data explosion', '#8fc0ff', X.data, 0.35, 0.16); C('compute', 'GPU compute', '#a6e05a', X.compute, 0.2, 0.16); C('algo', 'transformers', '#ffb07a', X.algo, 0.35, 0.16); C('model', 'scaling laws → quality', '#c8bfff', 0, 0.84, 0.0);
  K.pin('data', [X.data - 0.15, 0.55, 0.15]); K.pin('compute', [X.compute - 0.15, 0.55, 0.15]); K.pin('algo', [X.algo - 0.15, 0.55, 0.15]); K.pin('model', [-0.6, 0.74, 0.1]);
  K.cam('home', [0.4, 1.0, 1.9], [0.0, 0.38, 0], { k: 1.0 });
  K.cam('poster', [0.4, 0.95, 1.8], [0.0, 0.38, 0], { k: 0.95 });
  for (const k of ['data', 'compute', 'algo']) K.cam(k, [0.3, 0.5, 1.3], [0, 0, 0], { k: 1.6 }); K.cam('model', [0.3, 0.9, 1.3], [0, 0, 0], { k: 1.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
