// NCA-AIIO 1.6 · NIM, NeMo and AI Enterprise: a certified GPU server at the base, a green AI Enterprise slab on it; on the left a NeMo workbench
// (data pile, training block, fine-tuned model); on the right a row of NIM containers, one answering an app screen over an API.
FIG3D.def('t1-6', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  L.plinth(0, 0, 0.5, 0.05, 0x76b900);
  { const g = K.group(0, 0.05, 0); g.scale.setScalar(0.9); L.gpuServer('server', 0, 0, 0, { u: 4, w: 0.7, d: 0.5 }, g); }
  K.rbox('aie', 0.74, 0.03, 0.54, 0.01, { color: 0x4a8a1a, metalness: 0.3, roughness: 0.4, transparent: true, opacity: 0.85 }, 0, 0.23, 0);
  // NeMo bench
  L.plinth(-0.85, 0.1, 0.3, 0.05, 0xff8a3d);
  for (let i = 0; i < 4; i++) K.rbox('nemo', 0.1, 0.008, 0.13, 0.002, { color: 0xf5f3ec }, -1.0, 0.06 + i * 0.012, 0.1);
  K.rbox('nemo', 0.12, 0.09, 0.12, 0.01, { color: 0xc8622a, metalness: 0.3 }, -0.85, 0.1, 0.1); K.rbox('nemo', 0.07, 0.07, 0.07, 0.01, { color: 0x8f7bff, emissive: 0x201a40 }, -0.7, 0.09, 0.1);
  // NIM containers on the slab
  for (let i = 0; i < 3; i++) { K.rbox('nim', 0.16, 0.1, 0.12, 0.008, { color: 0x3a3f46, metalness: 0.6 }, -0.2 + i * 0.2, 0.3, 0.05); K.box('nim', 0.165, 0.008, 0.125, { color: 0x76b900, emissive: 0x1a3000 }, -0.2 + i * 0.2, 0.33, 0.05); }
  // app screen
  L.plinth(0.9, 0.1, 0.26, 0.05, 0x3fc1c9);
  L.screen('api', (c, W, H) => { c.fillStyle = '#1b2230'; c.fillRect(20, 20, W - 40, 60); c.fillStyle = '#e8edf2'; c.font = F(700, 30); c.fillText('POST /v1/chat/completions', 34, 60); c.fillStyle = '#76b900'; c.fillRect(20, 110, W * 0.6, 26); c.fillRect(20, 150, W * 0.4, 26); }, 0.3, 0.2, 0.9, 0.05, 0.1, null, { stand: 0.12, ry: -0.3 });
  K.flow('api', 0x3fc1c9, [[[0.2, 0.32, 0.05], [0.5, 0.3, 0.08], [0.82, 0.25, 0.1]], [[0.82, 0.2, 0.12], [0.5, 0.25, 0.12], [0.2, 0.28, 0.1]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  C('server', 'certified GPU server', '#c0c5cc', 0, 0.12, 0.3); C('aie', 'AI Enterprise · per GPU', '#a6e05a', 0, 0.45, -0.25); C('nemo', 'NeMo · data → train → tune', '#ffb07a', -0.85, 0.3, 0.1);
  C('nim', 'NIM · ready containers', '#a6e05a', 0, 0.48, 0.1); C('api', 'OpenAI-compatible API', '#7ee0e6', 0.9, 0.48, 0.1);
  K.pin('server', [-0.5, 0.12, 0.3]); K.pin('aie', [-0.5, 0.25, 0.0]); K.pin('nemo', [-1.15, 0.06, 0.35]); K.pin('nim', [-0.35, 0.36, 0.1]); K.pin('api', [0.65, 0.06, 0.35]);
  K.cam('home', [0.0, 1.2, 2.2], [0.0, 0.2, 0.05], { k: 1.0 });
  K.cam('poster', [0.0, 1.1, 2.1], [0.0, 0.2, 0.05], { k: 0.95 });
  for (const k of ['server', 'aie', 'nim']) K.cam(k, [0.3, 0.8, 1.3], [0, 0, 0], { k: 1.4 }); K.cam('nemo', [0.3, 0.6, 1.2], [0, 0, 0], { k: 1.8 }); K.cam('api', [0.0, 0.6, 1.3], [0, 0, 0], { k: 1.6 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
