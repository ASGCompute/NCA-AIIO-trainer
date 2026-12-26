// NCA-AIIO 3.4 · Sharing a GPU, four ways on four plinths in a 2×2 grid: MIG (one GPU walled into 7 slices, one raised: 1g.10gb),
// time-slicing (one GPU, a turn dial with three jobs), vGPU (GPU, hypervisor slab, three VMs) and passthrough (one whole GPU, one VM).
FIG3D.def('t3-4', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.022), 0.06, x, y, z);
  const X = [-0.38, 0.38, -0.38, 0.38], Z = [-0.32, -0.32, 0.4, 0.4], P = 0.05;
  X.forEach((x, i) => L.plinth(x, Z[i], 0.32, 0.05, 0x76b900));
  const gpu = (part, x, y, z) => { K.rbox(part, 0.34, 0.012, 0.24, 0.004, { color: 0x173022, roughness: 0.5 }, x, y + 0.006, z); L.finSink(part, 0.24, 0.05, 0.16, x, y + 0.012, z, null, { fins: 40 }); };
  // MIG: board with 7 coloured compute slices + memory blocks, walls between them
  { const x = X[0], zz = Z[0]; K.rbox('mig', 0.34, 0.012, 0.26, 0.004, { color: 0x173022, roughness: 0.5 }, x, P + 0.006, zz);
    for (let i = 0; i < 7; i++) { const z = -0.105 + i * 0.035, s = i === 3, part = s ? 'slice' : 'mig';
      K.rbox(part, 0.14, s ? 0.05 : 0.02, 0.028, 0.003, { color: s ? 0x76b900 : 0x52c77a, metalness: 0.1, roughness: 0.5 }, x - 0.06, P + 0.012 + (s ? 0.06 : 0.01), zz + z);
      K.rbox(part, 0.09, s ? 0.05 : 0.02, 0.028, 0.003, { color: s ? 0x9a7bff : 0x6f5ad6, metalness: 0.2, roughness: 0.45 }, x + 0.075, P + 0.012 + (s ? 0.06 : 0.01), zz + z);
      if (i) K.box('mig', 0.3, 0.03, 0.003, { color: 0xe8edf2, metalness: 0.8, roughness: 0.2 }, x, P + 0.027, zz + z - 0.0175); } }
  // time-slicing: GPU + dial with three coloured turns
  { const x = X[1], zz = Z[1]; gpu('ts', x, P, zz);
    [[0xff6a13, 0], [0x38a0ff, 1], [0xffd23a, 2]].forEach(([c, i]) => { const g = new K.THREE.CylinderGeometry(0.1, 0.1, 0.012, 32, 1, false, i * 2.094, 1.95); const m = new K.THREE.Mesh(g, K.mat({ color: c, roughness: 0.5 }, 'ts')); m.position.set(x, P + 0.085, zz); m.userData.part = 'ts'; K.scene.add(m); });
    K.cyl('ts', 0.008, 0.03, 'steel', x, P + 0.1, zz, null, null, null, 8); K.rbox('ts', 0.006, 0.006, 0.09, 0.002, { color: 0xe8edf2, metalness: 0.8 }, x, P + 0.112, zz - 0.045); }
  // vGPU: GPU, hypervisor slab, three VMs
  { const x = X[2], zz = Z[2]; gpu('vgpu', x, P, zz); K.rbox('vgpu', 0.34, 0.02, 0.26, 0.004, { color: 0x3a3f46, metalness: 0.5, roughness: 0.4 }, x, P + 0.08, zz);
    for (let i = 0; i < 3; i++) K.rbox('vgpu', 0.08, 0.07, 0.18, 0.008, { color: 0xe8edf2, metalness: 0.2, roughness: 0.45 }, x - 0.1 + i * 0.1, P + 0.126, zz); }
  // passthrough: GPU and one VM directly above, joined by a straight tube
  { const x = X[3], zz = Z[3]; gpu('pt', x, P, zz); K.cyl('pt', 0.012, 0.08, { color: 0x5fb3ff, metalness: 0.3, emissive: 0x5fb3ff, emissiveIntensity: 0.3 }, x, P + 0.11, zz, null, null, null, 12);
    K.rbox('pt', 0.28, 0.08, 0.2, 0.01, { color: 0xe8edf2, metalness: 0.2, roughness: 0.45 }, x, P + 0.19, zz); }
  C('mig', 'MIG · up to 7 isolated parts', '#a6e05a', X[0], P + 0.2, -0.05 + Z[0]);
  C('slice', '1g.10gb · 1/7 compute · 10 GB', '#c3b0ff', X[0], P + 0.3, -0.05 + Z[0]);
  C('ts', 'time-slicing · turns, no isolation', '#ffb07a', X[1], P + 0.25, -0.05 + Z[1]);
  C('vgpu', 'vGPU · VMs on a hypervisor', '#e8edf2', X[2], P + 0.03, 0.37 + Z[2]);
  C('pt', 'passthrough · 1 GPU → 1 VM', '#8fc0ff', X[3], P + 0.03, 0.37 + Z[3]);
  X.forEach((x, i) => K.pin(['mig', 'ts', 'vgpu', 'pt'][i], i < 2 ? [x, P + 0.02, Z[i] + 0.27] : [x + 0.3, P + 0.02, Z[i] + 0.16])); K.pin('slice', [X[0] + 0.2, P + 0.1, Z[0] + 0.05]);
  K.cam('home', [0.0, 1.3, 2.0], [0.0, 0.1, 0.05], { k: 1.0 });
  K.cam('poster', [0.05, 1.3, 2.0], [0.0, 0.1, 0.05], { k: 1.0 });
  for (const k of ['mig', 'ts', 'vgpu', 'pt']) K.cam(k, [0.0, 0.7, 1.0], [0, 0, 0], { k: 1.6 }); K.cam('slice', [0.1, 0.6, 0.8], [0, 0, 0], { k: 1.5 });
  K.light({ r: 3, c: [0, 0.3, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
