// NCA-AIIO 1.2 · Training and inference: on the left a data store of drums feeds an 8-GPU training server that writes checkpoints to a drive;
// on the right a TensorRT press slims the model, a small inference server with one card answers a queue of requests.
FIG3D.def('t1-2', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  const P = { data: [-1.2, 0], train: [-0.55, 0], ckpt: [-0.55, 0.62], opt: [0.15, 0], infer: [0.75, 0], req: [1.3, 0.1] };
  L.plinth(P.data[0], P.data[1], 0.26, 0.05, 0x5fb3ff); L.plinth(P.train[0], P.train[1], 0.34, 0.05, 0x76b900); L.plinth(P.ckpt[0], P.ckpt[1], 0.2, 0.05, 0x9aa4b2);
  L.plinth(P.opt[0], P.opt[1], 0.26, 0.05, 0x8f7bff); L.plinth(P.infer[0], P.infer[1], 0.28, 0.05, 0xff8a3d); L.plinth(P.req[0], P.req[1], 0.22, 0.05, 0xffc233);
  for (let i = 0; i < 3; i++) K.cyl('data', 0.07, 0.2, { color: 0x2f6fbf, metalness: 0.5, roughness: 0.35 }, P.data[0] - 0.12 + i * 0.12, 0.15, P.data[1], null, null, null, 28);
  { const g = K.group(P.train[0], 0.05, P.train[1]); g.scale.setScalar(0.55); L.gpuServerOpen('train', 0, 0, 0, {}, g); }
  K.rbox('ckpt', 0.16, 0.04, 0.22, 0.008, { color: 0x3a3f46, metalness: 0.6 }, P.ckpt[0], 0.07, P.ckpt[1]); for (let i = 0; i < 3; i++) K.rbox('ckpt', 0.12, 0.006, 0.03, 0.002, { color: 0x76b900, emissive: 0x1a3000 }, P.ckpt[0], 0.092, P.ckpt[1] - 0.06 + i * 0.06);
  { const [x, z] = P.opt; K.rbox('opt', 0.3, 0.03, 0.26, 0.006, { color: 0x3a3f46, metalness: 0.6 }, x, 0.065, z); for (const dx of [-0.12, 0.12]) K.cyl('opt', 0.012, 0.3, 'steel', x + dx, 0.22, z - 0.08, null, null, null, 10);
    K.rbox('opt', 0.3, 0.04, 0.08, 0.006, { color: 0x5a4ab0, metalness: 0.5 }, x, 0.37, z - 0.08); K.rbox('opt', 0.12, 0.06, 0.12, 0.01, { color: 0x8f7bff, emissive: 0x201a40 }, x, 0.11, z); }
  { const g = K.group(P.infer[0], 0.05, P.infer[1]); g.scale.setScalar(0.5); L.gpuServer('infer', 0, 0, 0, { u: 2 }, g); }
  K.rbox('infer', 0.1, 0.012, 0.06, 0.003, { color: 0x1b3a2a }, P.infer[0], 0.11, P.infer[1] + 0.05);
  for (let i = 0; i < 5; i++) K.rbox('req', 0.06, 0.06, 0.06, 0.01, { color: 0xffc233, emissive: 0x332500 }, P.req[0] - 0.05 + (i % 3) * 0.07, 0.085 + Math.floor(i / 3) * 0.07, P.req[1]);
  K.flow('data', 0x5fb3ff, [[[P.data[0] + 0.15, 0.15, 0], [P.train[0] - 0.25, 0.15, 0]]], { size: 0.014, gap: 0.04, speed: 0.4 });
  K.flow('train', 0x76b900, [[[P.train[0] - 0.2, 0.32, 0], [P.train[0] + 0.2, 0.36, 0]], [[P.train[0] + 0.2, 0.3, 0], [P.train[0] - 0.2, 0.26, 0]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('ckpt', 0x9aa4b2, [[[P.train[0], 0.2, 0.25], [P.ckpt[0], 0.12, P.ckpt[1] - 0.1]]], { size: 0.012, gap: 0.04, speed: 0.3 });
  K.flow('infer', 0xff8a3d, [[[P.opt[0] + 0.15, 0.15, 0], [P.infer[0] - 0.2, 0.15, 0]], [[P.req[0] - 0.12, 0.13, 0.1], [P.infer[0] + 0.15, 0.13, 0.03]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  C('data', 'datasets · epochs', '#8fc0ff', P.data[0], 0.38, 0); C('train', 'forward + backward', '#a6e05a', P.train[0], 0.5, 0); C('ckpt', 'checkpoints', '#c0c5cc', P.ckpt[0], 0.22, P.ckpt[1]);
  C('opt', 'TensorRT · INT8/FP8', '#c8bfff', P.opt[0], 0.5, 0); C('infer', 'forward only', '#ffb07a', P.infer[0], 0.32, 0); C('req', 'latency · cost/answer', '#ffd35a', P.req[0], 0.33, P.req[1]);
  for (const k of Object.keys(P)) K.pin(k, [P[k][0] - 0.2, 0.06, P[k][1] + 0.3]);
  K.cam('home', [0.0, 1.4, 2.6], [0.0, 0.2, 0.15], { k: 1.0 });
  K.cam('poster', [0.0, 1.3, 2.5], [0.0, 0.2, 0.15], { k: 0.95 });
  for (const k of Object.keys(P)) K.cam(k, [0.3, 0.8, 1.3], [0, 0, 0], { k: 1.6 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
