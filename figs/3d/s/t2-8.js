// NCA-AIIO 2.8 · Lossless InfiniBand and RoCE. Left, an InfiniBand fabric: a Subnet Manager server programming two leaf switches and a spine,
// credit tokens flowing back from a buffer, and a SHARP engine summing data inside the spine. Right, RoCE v2 over Ethernet: two servers through
// a switch, a congestion-marked packet (ECN) and a pause sign on the upstream port (PFC). Own drawing.
FIG3D.def('t2-8', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.022), 0.06, x, y, z);
  L.plinth(-0.75, 0, 0.62, 0.05, 0x76b900); L.plinth(0.8, 0, 0.55, 0.05, 0x5fb3ff);
  const sw = (p, x, y, z, col) => { K.rbox(p, 0.24, 0.035, 0.16, 0.004, { color: 0x23262a, metalness: 0.6 }, x, y, z); for (let i = 0; i < 8; i++) K.box(p, 0.02, 0.012, 0.004, { color: 0x111 }, x - 0.09 + i * 0.026, y, z + 0.081); K.box(p, 0.22, 0.004, 0.004, { color: col, emissive: col, emissiveIntensity: 0.5 }, x, y + 0.014, z + 0.081); };
  const srv = (p, x, z) => { const g = K.group(x, 0.05, z); g.scale.setScalar(0.4); L.gpuServer(p, 0, 0, 0, { u: 2, w: 0.44, d: 0.5 }, g); };
  // IB
  sw('fab', -0.95, 0.25, 0.1, 0x76b900); sw('fab', -0.55, 0.25, 0.1, 0x76b900); sw('sharp', -0.75, 0.55, -0.1, 0x76b900);
  for (const x of [-0.95, -0.55]) K.tube('fab', [[x, 0.27, 0.05], [x, 0.4, 0], [-0.75 + (x + 0.75) * 0.4, 0.53, -0.08]], 0.004, { color: 0x9be12a, emissive: 0x1a3000 });
  srv('sm', -1.2, -0.25); K.rbox('sm', 0.06, 0.03, 0.01, 0.003, { color: 0xffc233, emissive: 0x403000 }, -1.2, 0.1, -0.14);
  for (let i = 0; i < 5; i++) K.rbox('credit', 0.03, 0.012, 0.04, 0.002, { color: i < 3 ? 0x76b900 : 0x3a3f46, emissive: i < 3 ? 0x1a3000 : 0 }, -0.62, 0.47 + i * 0.014, -0.02);
  K.rbox('sharp', 0.07, 0.012, 0.07, 0.003, { color: 0xffc233, emissive: 0x605000 }, -0.75, 0.575, -0.1);
  // RoCE
  srv('roce', 0.5, 0.15); srv('roce', 1.1, 0.15); sw('roce', 0.8, 0.35, -0.15, 0x5fb3ff);
  K.tube('roce', [[0.5, 0.1, 0.05], [0.5, 0.3, -0.05], [0.7, 0.35, -0.1]], 0.004, { color: 0x6fc3ff }); K.tube('roce', [[0.9, 0.35, -0.1], [1.1, 0.3, -0.05], [1.1, 0.1, 0.05]], 0.004, { color: 0x6fc3ff });
  K.rbox('ecn', 0.05, 0.03, 0.03, 0.004, { color: 0xe8edf2 }, 0.95, 0.45, -0.1); K.box('ecn', 0.052, 0.008, 0.032, { color: 0xe0453a, emissive: 0x500000 }, 0.95, 0.46, -0.1);
  { const g = K.group(0.62, 0.48, -0.1); K.cyl('pfc', 0.04, 0.008, { color: 0xe0453a, emissive: 0x400000 }, 0, 0, 0, g, 'z', null, 8); K.box('pfc', 0.012, 0.03, 0.01, { color: 0xffffff }, -0.01, 0, 0.004, g); K.box('pfc', 0.012, 0.03, 0.01, { color: 0xffffff }, 0.01, 0, 0.004, g); K.cyl('pfc', 0.003, 0.14, 'steel', 0, -0.08, -0.006, g, null, null, 6); }
  K.flow('sm', 0xffc233, [[[-1.2, 0.12, -0.2], [-0.95, 0.26, 0.05]], [[-1.2, 0.12, -0.2], [-0.75, 0.56, -0.12]], [[-1.2, 0.12, -0.2], [-0.55, 0.26, 0.05]]], { size: 0.01, gap: 0.04, speed: 0.4 });
  K.flow('credit', 0x9be12a, [[[-0.66, 0.5, -0.04], [-0.6, 0.38, 0.0], [-0.55, 0.28, 0.05]]], { size: 0.012, gap: 0.05, speed: 0.3 });
  K.flow('roce', 0x6fc3ff, [[[0.5, 0.11, 0.05], [0.5, 0.31, -0.05], [0.7, 0.36, -0.1], [0.9, 0.36, -0.1], [1.1, 0.31, -0.05], [1.1, 0.11, 0.05]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  C('sm', 'Subnet Manager · routes', '#ffd35a', -1.2, 0.3, -0.25); C('credit', 'credits · send only into free buffer', '#a6e05a', -0.75, 0.15, 0.45); C('sharp', 'SHARP · all-reduce in switch', '#ffd35a', -0.75, 0.7, -0.1);
  C('roce', 'RoCE v2 · RDMA over UDP/IP', '#8fc0ff', 0.8, 0.1, 0.5); C('ecn', 'ECN mark → CNP → slow down', '#ff8a7a', 1.05, 0.6, -0.1); C('pfc', 'PFC pause', '#ff8a7a', 0.55, 0.65, -0.1);
  K.pin('sm', [-1.4, 0.15, -0.1]); K.pin('credit', [-0.5, 0.5, 0.0]); K.pin('sharp', [-0.95, 0.6, -0.1]); K.pin('roce', [0.35, 0.1, 0.35]); K.pin('ecn', [1.0, 0.5, 0.0]); K.pin('pfc', [0.5, 0.5, 0.0]);
  K.cam('home', [0.0, 1.1, 2.3], [0.0, 0.3, 0.0], { k: 1.0 });
  K.cam('poster', [0.0, 1.0, 2.2], [0.0, 0.3, 0.0], { k: 0.95 });
  K.cam('sm', [0.1, 0.8, 1.4], [0, 0, 0], { k: 2.6 }); K.cam('credit', [0.3, 0.6, 1.2], [0, 0, 0], { k: 1.8 }); K.cam('sharp', [0.1, 0.8, 1.3], [0, 0, 0], { k: 2.2 });
  K.cam('roce', [0, 0.8, 1.4], [0, 0, 0], { k: 1.3 }); K.cam('ecn', [0.1, 0.6, 1.2], [0, 0, 0], { k: 2.4 }); K.cam('pfc', [-0.1, 0.6, 1.2], [0, 0, 0], { k: 2.4 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, { cam: 'home' }] };
});
