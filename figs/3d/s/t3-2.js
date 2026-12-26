// NCA-AIIO 3.2 · Slurm and Kubernetes: a user at a login node submits sbatch, jobs wait in a queue as blocks sized by their GPUs,
// the slurmctld controller places them on a "gpu" partition (one open 8-GPU node lights up) or a small "debug" partition,
// and on the right a Kubernetes node hands GPUs to pods. Own drawing, simplified.
FIG3D.def('t3-2', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.022), 0.06, x, y, z);
  L.plinth(0, 0, 1.3, 0.05, 0x76b900);
  const P = 0.05;
  // login node: a person at a terminal
  const LX = -0.95, LZ = 0.35;
  L.person('login', LX - 0.12, P, LZ + 0.12, 0.6, 0x2f6fbf);
  L.screen('login', (c) => { c.font = F(700, 26); c.fillStyle = '#7bd389'; c.fillText('$ sbatch --gres=gpu:8', 18, 50); c.fillText('    train.sh', 18, 86); c.fillStyle = '#9aa4b2'; c.fillText('Submitted batch job', 18, 136); c.fillStyle = '#e8edf2'; c.fillText('$ squeue', 18, 180); }, 0.3, 0.2, LX + 0.05, P, LZ - 0.05, null, { stand: 0.12, ry: 0.5 });
  // queue: a rail with job blocks of different heights (GPUs asked)
  const QX = -0.45, QZ = 0.3;
  K.rbox('queue', 0.5, 0.015, 0.1, 0.004, { color: 0x3a3f46, metalness: 0.7, roughness: 0.35 }, QX, P + 0.008, QZ);
  [[1, 0x8a929c], [4, 0x8a929c], [8, 0xff6a13], [2, 0x8a929c]].forEach(([g, col], i) => K.rbox(g === 8 ? 'gres' : 'queue', 0.08, 0.02 + g * 0.012, 0.08, 0.006, { color: col, metalness: 0.2, roughness: 0.5 }, QX - 0.18 + i * 0.12, P + 0.016 + (0.02 + g * 0.012) / 2, QZ));
  const lq = [[LX + 0.05, P + 0.2, LZ - 0.05], [LX + 0.25, P + 0.22, QZ], [QX - 0.25, P + 0.05, QZ]];
  K.flow('login', 0x7bd389, [lq], { size: 0.01, gap: 0.04, speed: 0.3 });
  // slurmctld controller (head node)
  const CX = -0.45, CZ = -0.3;
  L.gpuServer('ctl', CX, P, CZ, { u: 3, w: 0.36, d: 0.4 });
  const qc = [[QX, P + 0.1, QZ - 0.05], [QX, P + 0.2, 0.0], [CX, P + 0.16, CZ + 0.2]];
  K.flow('ctl', 0xffa860, [qc], { size: 0.01, gap: 0.04, speed: 0.3 });
  // partitions: "gpu" (open node + closed node) and "debug" (small node)
  const GX = 0.2;
  K.rbox('part', 0.62, 0.012, 0.95, 0.004, { color: 0x2b3038, metalness: 0.4, roughness: 0.5 }, GX, P + 0.006, 0.0);
  const o = L.gpuServerOpen('gres', GX, P + 0.012, 0.15, { d: 0.55, gpuTop: () => ({ color: 0xff6a13, metalness: 0, roughness: 0.55, emissive: 0x000000 }) });
  L.gpuServer('part', GX, P + 0.012, -0.32, { u: 3, w: 0.44, d: 0.28 });
  K.rbox('part', 0.3, 0.012, 0.3, 0.004, { color: 0x2b3038, metalness: 0.4, roughness: 0.5 }, 0.22, P + 0.006, 0.72);
  L.gpuServer('part', 0.22, P + 0.012, 0.72, { u: 2, w: 0.24, d: 0.24 });
  const cg = [[CX + 0.18, P + 0.1, CZ], [0.0, P + 0.25, -0.05], [GX, P + 0.12, 0.1]];
  K.flow('gres', 0xff6a13, [cg], { size: 0.011, gap: 0.04, speed: 0.35 });
  // Kubernetes node with pods asking for nvidia.com/gpu
  const KX = 0.95, KZ = 0.0;
  L.gpuServer('k8s', KX, P, KZ, { u: 4, w: 0.36, d: 0.5 });
  for (let i = 0; i < 3; i++) K.rbox('k8s', 0.09, 0.09, 0.09, 0.012, { color: 0x326ce5, metalness: 0.2, roughness: 0.4 }, KX - 0.11 + i * 0.11, P + 0.235, KZ + 0.05);
  C('login', 'login · sbatch / srun / squeue', '#a6e05a', LX + 0.05, P + 0.44, LZ - 0.05);
  C('queue', 'queue · priority, fair share, backfill', '#c7cdd6', QX, P + 0.25, QZ + 0.08);
  C('ctl', 'slurmctld', '#ffb07a', CX, P + 0.24, CZ);
  C('gres', '--gres=gpu:8', '#ff9a4d', GX, P + 0.24, 0.3);
  C('part', 'partitions · gpu / debug', '#8fc0ff', GX, P + 0.26, -0.32);
  C('k8s', 'pod → nvidia.com/gpu', '#7fb0ff', KX, P + 0.38, KZ + 0.05);
  K.pin('login', [LX - 0.2, P + 0.08, LZ + 0.25]); K.pin('queue', [QX - 0.25, P + 0.05, QZ + 0.12]); K.pin('ctl', [CX - 0.2, P + 0.06, CZ + 0.2]);
  K.pin('part', [GX + 0.28, P + 0.04, -0.15]); K.pin('gres', [GX + 0.22, P + 0.1, 0.4]); K.pin('k8s', [KX + 0.16, P + 0.08, KZ + 0.28]);
  K.cam('home', [0.0, 1.3, 2.4], [0.0, 0.15, 0.05], { k: 0.9 });
  K.cam('poster', [0.05, 1.25, 2.3], [0.0, 0.15, 0.05], { k: 0.92 });
  K.cam('login', [-0.2, 0.7, 1.4], [0, 0, 0], { k: 2.4 }); K.cam('queue', [0.0, 0.8, 1.3], [0, 0, 0], { k: 2.2 }); K.cam('ctl', [0.0, 0.9, 1.3], [0, 0, 0], { k: 3.4 });
  K.cam('part', [0.2, 1.1, 1.4], [0, 0, 0], { k: 1.3 }); K.cam('gres', [0.1, 1.0, 1.0], [0, 0, 0], { k: 1.8 }); K.cam('k8s', [0.4, 0.8, 1.3], [0, 0, 0], { k: 2.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
