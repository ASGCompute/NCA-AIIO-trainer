// ASG-AF 6.2 · x402: client agent (left), resource server (right), facilitator (back centre) beside a small chain of blocks.
// Header cards float over each lane: PAYMENT-REQUIRED, PAYMENT-SIGNATURE, verify/settle, PAYMENT-RESPONSE; exact / upto chips.
FIG3D.def('agentic-6-2', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const CX = -0.9, CZ = 0.25, SX = 0.9, SZ = 0.25, FX = 0.0, FZ = -0.6;
  L.plinth(CX, CZ, 0.42, P, 0xb48cff); L.plinth(SX, SZ, 0.42, P, 0x7bd389); L.plinth(FX, FZ, 0.45, P, 0xffc233);
  L.agent('client', CX, P, CZ, null, 0x6a35e8, 0.08); L.card('client', [['client · agent', 34, '#b48cff']], 0.24, 0.05, CX, P + 0.4, CZ);
  L.service('server', 'resource server', 0x7bd389, SX, P, SZ, null, { w: 0.3, h: 0.2, d: 0.24 });
  L.service('facilitator', 'facilitator', 0xffc233, FX - 0.12, P, FZ, null, { w: 0.26, h: 0.18, d: 0.22 });
  for (let i = 0; i < 3; i++) K.rbox('facilitator', 0.08, 0.06, 0.08, 0.01, { color: i === 2 ? 0x7bd389 : 0x2a3440, metalness: 0.4, roughness: 0.4 }, FX + 0.15 + i * 0.1, P + 0.03, FZ + 0.1);
  const z1 = 0.1, z2 = 0.4;
  K.flow('c1', 0xb48cff, [[[CX + 0.15, P + 0.3, z1], [SX - 0.2, P + 0.3, z1]]], { size: 0.014, gap: 0.06, speed: 0.4 });
  K.flow('pr', 0xff8a3d, [[[SX - 0.2, P + 0.22, z1 + 0.06], [CX + 0.15, P + 0.22, z1 + 0.06]]], { size: 0.014, gap: 0.06, speed: 0.4 });
  K.flow('ps', 0x2775ca, [[[CX + 0.15, P + 0.18, z2], [SX - 0.2, P + 0.18, z2]]], { size: 0.014, gap: 0.06, speed: 0.4 });
  K.flow('vs', 0xffc233, [[[SX - 0.15, P + 0.2, SZ - 0.15], [FX + 0.15, P + 0.25, FZ + 0.1]], [[FX + 0.15, P + 0.15, FZ + 0.15], [SX - 0.15, P + 0.12, SZ - 0.1]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('resp', 0x7bd389, [[[SX - 0.2, P + 0.1, z2 + 0.12], [CX + 0.15, P + 0.1, z2 + 0.12]]], { size: 0.014, gap: 0.06, speed: 0.4 });
  L.card('server', [['402 · PAYMENT-REQUIRED', 28, '#ff8a3d'], ['network · token · amount · payTo', 22, '#9aa4b2']], 0.46, 0.09, 0, P + 0.42, z1);
  L.card('signature', [['PAYMENT-SIGNATURE', 30, '#8fc0ff']], 0.38, 0.05, 0, P + 0.28, z2);
  L.card('facilitator', [['verify · settle', 34, '#ffc233']], 0.26, 0.05, FX + 0.25, P + 0.4, FZ + 0.25);
  L.card('response', [['PAYMENT-RESPONSE', 30, '#7bd389']], 0.36, 0.05, 0, P + 0.13, z2 + 0.25, null, { rx: -0.4 });
  L.card('response', [['exact', 34, '#e8edf2']], 0.12, 0.05, SX - 0.05, P + 0.06, SZ + 0.3, null, { rx: -0.6 }); L.card('response', [['upto ≤ cap', 30, '#e8edf2']], 0.18, 0.05, SX + 0.15, P + 0.06, SZ + 0.3, null, { rx: -0.6 });
  K.pin('client', [CX - 0.3, P + 0.35, CZ]); K.pin('server', [SX + 0.3, P + 0.35, SZ]); K.pin('signature', [-0.3, P + 0.35, z2]); K.pin('facilitator', [FX - 0.35, P + 0.35, FZ]); K.pin('response', [0.3, P + 0.25, z2 + 0.3]);
  K.cam('home', [0.0, 2.0, 3.0], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('poster', [0.2, 1.9, 2.9], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('client', [CX + 0.2, 1.0, 1.7], [CX, 0.2, CZ], { k: 2.0 });
  K.cam('server', [0.4, 1.1, 1.8], [0.4, 0.3, 0.15], { k: 1.0 }); K.cam('signature', [0, 1.0, 1.8], [0, 0.25, z2], { k: 1.9 });
  K.cam('facilitator', [0.1, 1.7, 0.5], [0.0, 0.15, -0.55], { k: 1.3 }); K.cam('response', [0.4, 1.0, 1.9], [0.4, 0.12, 0.55], { k: 1.1 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
