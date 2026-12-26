// ASG-CF 8.1 · Sizing: plinths for the chain workload → memory → GPUs → nodes → network → storage, plus a replicas plinth in front.
FIG3D.def('asgf-8-1', (K) => {
  const L = K.L, THREE = K.THREE;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05, F = (w, sz) => `${w} ${sz}px Inter, Arial, sans-serif`;
  const ids = ['workload', 'memory', 'gpus', 'nodes', 'network', 'storage'];
  const S = ids.map((id, i) => [-2.0 + i * 0.8, -0.2 + (i % 2 ? -0.25 : 0.1)]);
  S.forEach(([x, z], i) => L.plinth(x, z, 0.36, P, i < 3 ? 0xffc233 : 0x5fb3ff));
  // 1 · workload: a card with the questions
  { const [x, z] = S[0];
    L.card('workload', [['model?', 54, '#ffc233'], ['train / infer?', 40, '#e8edf2'], ['users · term', 40, '#9aa4b2']], 0.36, 0.22, x, P + 0.3, z);
    K.cyl('workload', 0.01, 0.19, 'steel', x, P + 0.095, z, null, null, null, 8); }
  // 2 · memory: a GPU package with a VRAM bar (weights + KV)
  { const [x, z] = S[1];
    L.gpuPkg('memory', x, P, z, 3.4, { hbm: 4 });
    const bx = x, by = P + 0.12;
    K.box('memory', 0.05, 0.24, 0.05, { color: 0x3a3f46, roughness: 0.5 }, bx + 0.22, by + 0.12 - 0.12, z, null);
    K.box('memory', 0.052, 0.17, 0.052, { color: 0xffc233, roughness: 0.4 }, bx + 0.22, P + 0.085, z);
    K.box('memory', 0.052, 0.04, 0.052, { color: 0xff8a3d, roughness: 0.4 }, bx + 0.22, P + 0.19, z);
    L.card('memory', [['70 GB + KV', 46, '#ffc233']], 0.32, 0.085, x, P + 0.36, z); }
  // 3 · GPU count: one 141 GB GPU or two 80 GB
  { const [x, z] = S[2], gm = { color: 0x2a2d31, metalness: 0.7, roughness: 0.35 }, top = { color: 0x7bd389, roughness: 0.5 };
    K.rbox('gpus', 0.16, 0.05, 0.22, 0.008, gm, x - 0.13, P + 0.025, z); K.box('gpus', 0.12, 0.004, 0.16, top, x - 0.13, P + 0.052, z);
    for (const dx of [0.08, 0.2]) { K.rbox('gpus', 0.1, 0.05, 0.16, 0.006, gm, x + dx, P + 0.025, z); K.box('gpus', 0.07, 0.004, 0.11, { color: 0x5fb3ff, roughness: 0.5 }, x + dx, P + 0.052, z); }
    L.card('gpus', [['1 × 141 GB', 40, '#7bd389'], ['or 2 × 80 GB', 40, '#5fb3ff']], 0.36, 0.15, x, P + 0.3, z); }
  // 4 · nodes: a stack of HGX nodes
  { const [x, z] = S[3];
    for (let i = 0; i < 4; i++) L.gpuServer('nodes', x, P + i * 0.135, z, { u: 3, w: 0.36, d: 0.42 });
    L.card('nodes', [['256 GPU = 32 × 8', 40, '#e8edf2']], 0.46, 0.09, x, P + 0.68, z); }
  // 5 · network: a leaf switch with cables down to the node stack
  { const [x, z] = S[4];
    const sw = K.tex((c, W, H) => { c.fillStyle = '#1d2024'; c.fillRect(0, 0, W, H); for (let r = 0; r < 2; r++) for (let i = 0; i < 16; i++) { c.fillStyle = '#0b0c0e'; c.fillRect(14 + i * 30, 10 + r * 26, 22, 18); c.fillStyle = i % 3 ? '#7bd389' : '#ffc233'; c.fillRect(30 + i * 30, 12 + r * 26, 4, 3); } }, 512, 64);
    K.rbox('network', 0.42, 0.05, 0.3, 0.004, [K.mat({ color: 0x2a2d31, metalness: 0.6, roughness: 0.4 }, 'network'), K.mat({ color: 0x2a2d31, metalness: 0.6, roughness: 0.4 }, 'network'), K.mat({ color: 0x2a2d31 }, 'network'), K.mat({ color: 0x2a2d31 }, 'network'), K.mat({ color: 0xffffff, roughness: 0.5 }, 'network', { map: sw }), K.mat({ color: 0x2a2d31 }, 'network')], x, P + 0.3, z);
    K.cyl('network', 0.012, 0.28, 'steel', x, P + 0.14, z, null, null, null, 8);
    L.card('network', [['InfiniBand / RoCE', 38, '#5fb3ff'], ['non-blocking', 34, '#9aa4b2']], 0.42, 0.14, x, P + 0.48, z); }
  // 6 · storage: an array of drive shelves
  { const [x, z] = S[5];
    const dr = K.tex((c, W, H) => { c.fillStyle = '#25282c'; c.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) { c.fillStyle = '#3a3e44'; c.fillRect(6 + i * 21, 6, 17, H - 12); c.fillStyle = '#5fb3ff'; c.fillRect(12 + i * 21, H - 14, 5, 3); } }, 256, 48);
    for (let i = 0; i < 5; i++) K.rbox('storage', 0.32, 0.07, 0.34, 0.004, [K.mat({ color: 0x2a2d31 }, 'storage'), K.mat({ color: 0x2a2d31 }, 'storage'), K.mat({ color: 0x2a2d31 }, 'storage'), K.mat({ color: 0x2a2d31 }, 'storage'), K.mat({ color: 0xffffff, roughness: 0.5 }, 'storage', { map: dr }), K.mat({ color: 0x2a2d31 }, 'storage')], x, P + 0.037 + i * 0.075, z);
    L.card('storage', [['fast storage', 40, '#e8edf2'], ['+ MW site', 40, '#ff8a3d']], 0.36, 0.15, x, P + 0.58, z); }
  K.flow('chain', 0xff8a3d, [S.map(([x, z]) => [x, P + 0.02, z + 0.36])], { size: 0.016, gap: 0.07, speed: 0.35 });

  // replicas: three nodes, each with the same model cube
  const RX = 0.0, RZ = 1.0;
  L.plinth(RX, RZ, 0.6, P, 0x7bd389);
  [-0.36, 0, 0.36].forEach((dx, i) => { L.gpuServer('replicas', RX + dx, P, RZ, { u: 3, w: 0.28, d: 0.32 });
    K.rbox('replicas', 0.07, 0.07, 0.07, 0.01, { color: 0x7bd389, roughness: 0.4, emissive: 0x7bd389, emissiveIntensity: 0.25 }, RX + dx, P + 0.19, RZ); });
  L.card('replicas', [['traffic ↑ → + replica', 40, '#7bd389']], 0.52, 0.09, RX + 0.45, P + 0.42, RZ - 0.15);
  K.flow('rep', 0x7bd389, [[[RX - 0.7, P + 0.25, RZ + 0.25], [RX - 0.36, P + 0.25, RZ + 0.15]], [[RX - 0.7, P + 0.25, RZ + 0.25], [RX, P + 0.25, RZ + 0.15]], [[RX - 0.7, P + 0.25, RZ + 0.25], [RX + 0.36, P + 0.25, RZ + 0.15]]], { size: 0.014, gap: 0.06, speed: 0.4 });

  const pinY = [0.48, 0.42, 0.4, 0.75, 0.58, 0.66];
  S.forEach(([x, z], i) => K.pin(ids[i], [x, P + pinY[i], z]));
  K.pin('replicas', [RX - 0.3, P + 0.4, RZ]);
  K.cam('home', [0.0, 2.6, 4.2], [0.0, 0.25, 0.25], { k: 1.0 });
  K.cam('poster', [0.3, 3.6, 3.0], [0.0, 0.25, 0.25], { k: 0.98 });
  S.forEach(([x, z], i) => K.cam(ids[i], [x * 0.6, 1.0, z + 1.5], [x, 0.25, z], { k: 2.0 }));
  K.cam('replicas', [0.3, 1.1, 2.4], [RX, 0.2, RZ], { k: 1.5 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, {}] };
});
