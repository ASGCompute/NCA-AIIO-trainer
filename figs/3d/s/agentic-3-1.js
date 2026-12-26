// ASG-AF 3.1 · Inference, tokens, GPUs: input token bricks flow into an open GPU node, output bricks (orange, pricier) flow out,
// a token meter card, and on the right a growing row agents → GPUs → power → data centre.
FIG3D.def('agentic-3-1', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const IX = -1.5, IZ = -0.2, GX = -0.4, GZ = -0.35, OX = 0.6, OZ = -0.2;
  L.plinth(IX, IZ, 0.38, P, 0x5fb3ff); L.plinth(GX, GZ, 0.45, P, 0x7bd389); L.plinth(OX, OZ, 0.38, P, 0xff8a3d);
  for (let i = 0; i < 8; i++) K.rbox('input', 0.09, 0.045, 0.09, 0.008, { color: 0x5fb3ff, roughness: 0.45 }, IX - 0.12 + (i % 3) * 0.11, P + 0.025 + Math.floor(i / 3) * 0.05, IZ + (i % 2) * 0.04);
  L.card('input', [['input tokens', 38, '#5fb3ff']], 0.26, 0.06, IX, P + 0.3, IZ);
  L.gpuServer('gpu', GX, P, GZ, { u: 4, w: 0.36, d: 0.4 }); L.card('gpu', [['GPU · inference', 38, '#7bd389']], 0.3, 0.06, GX, P + 0.3, GZ);
  for (let i = 0; i < 5; i++) K.rbox('output', 0.09, 0.045, 0.09, 0.008, { color: 0xff8a3d, roughness: 0.45 }, OX - 0.1 + (i % 3) * 0.11, P + 0.025 + Math.floor(i / 3) * 0.05, OZ);
  L.card('output', [['output tokens', 38, '#ff8a3d'], ['$ more per token', 30, '#9aa4b2']], 0.28, 0.1, OX, P + 0.32, OZ);
  K.flow('in', 0x5fb3ff, [[[IX + 0.2, P + 0.12, IZ], [GX - 0.2, P + 0.12, GZ]]], { size: 0.02, gap: 0.08, speed: 0.4 });
  K.flow('out', 0xff8a3d, [[[GX + 0.2, P + 0.12, GZ], [OX - 0.2, P + 0.12, OZ]]], { size: 0.02, gap: 0.08, speed: 0.4 });
  // bill
  const BX = -0.4, BZ = 0.6; L.plinth(BX, BZ, 0.36, P, 0xffc233);
  L.card('bill', [['tokens × price', 38, '#e8edf2'], ['× laps = bill', 38, '#ffc233']], 0.3, 0.13, BX, P + 0.2, BZ, null, { rx: -0.3 });
  L.coins('bill', 5, BX + 0.22, P, BZ + 0.05, null, 0xffc233);
  // demand row: agents → GPUs → power → DC
  const DX = 1.55, DZ = 0.45; L.plinth(DX, DZ, 0.6, P, 0x9aa4b2);
  [[-0.35, 0.1], [-0.25, -0.1], [-0.42, -0.05]].forEach(([dx, dz]) => L.agent('demand', DX + dx, P, DZ + dz, null, 0x6a35e8, 0.035));
  L.gpuServer('demand', DX - 0.05, P, DZ, { u: 3, w: 0.16, d: 0.2 }); L.gpuServer('demand', DX - 0.05, P + 0.14, DZ, { u: 3, w: 0.16, d: 0.2 });
  L.transformer('demand', DX + 0.18, P, DZ - 0.05, 0.12);
  K.rbox('demand', 0.2, 0.14, 0.2, 0.01, { color: 0x3a3f46, roughness: 0.6 }, DX + 0.38, P + 0.07, DZ + 0.05);
  L.card('demand', [['agents → GPU → MW → DC', 34, '#e8edf2']], 0.5, 0.06, DX, P + 0.42, DZ);
  K.pin('input', [IX - 0.25, P + 0.4, IZ]); K.pin('gpu', [GX - 0.25, P + 0.42, GZ]); K.pin('output', [OX + 0.25, P + 0.45, OZ]); K.pin('bill', [BX - 0.3, P + 0.3, BZ]); K.pin('demand', [DX + 0.3, P + 0.55, DZ]);
  K.cam('home', [0.0, 2.3, 3.4], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('poster', [0.3, 2.2, 3.3], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('input', [IX + 0.4, 1.0, 1.5], [IX + 0.3, 0.15, IZ], { k: 1.6 }); K.cam('gpu', [GX, 1.0, 1.4], [GX, 0.2, GZ], { k: 1.9 }); K.cam('output', [OX, 1.0, 1.5], [OX - 0.2, 0.15, OZ], { k: 1.6 });
  K.cam('bill', [BX, 1.0, 2.1], [BX, 0.15, BZ], { k: 2.2 }); K.cam('demand', [DX - 0.2, 1.1, 2.2], [DX, 0.2, DZ], { k: 1.5 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
