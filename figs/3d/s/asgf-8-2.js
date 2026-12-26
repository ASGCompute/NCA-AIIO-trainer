// ASG-CF 8.2 · Power for a config: 4 nodes → IT 58 kW → × PUE → grid 78 kW (+ network/storage kW); a 40 kW rack holding 2 nodes
// with the third slot refused; 3 liquid NVL72-class racks with a CDU, a 400 kW meter and a 1.4 t weight card.
FIG3D.def('asgf-8-2', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  // ---------- left: the calculation ----------
  const AX = -1.6, AZ = -0.2;
  L.plinth(AX, AZ, 0.62, P, 0xffc233);
  [-0.36, -0.12, 0.12, 0.36].forEach((dx, i) => { L.gpuServer('it', AX + dx, P, AZ + 0.1, { u: 4, w: 0.2, d: 0.34 });
    L.card('it', [['14.5 kW', 34, '#ffc233']], 0.18, 0.05, AX + dx, P + 0.27, AZ + 0.12); });
  L.card('it', [['4 × 14.5 ≈ 58 kW IT', 44, '#e8edf2']], 0.56, 0.09, AX, P + 0.42, AZ - 0.15);
  // grid side: transformer + total
  const GX = -0.55, GZ = -0.55;
  L.plinth(GX, GZ, 0.42, P, 0xff8a3d);
  L.transformer('grid', GX - 0.08, P, GZ, 0.24);
  L.card('grid', [['× PUE 1.35', 40, '#9aa4b2'], ['≈ 78 kW', 60, '#ff8a3d']], 0.36, 0.17, GX + 0.05, P + 0.5, GZ);
  K.flow('pw', 0xffc233, [[[AX + 0.4, P + 0.2, AZ - 0.1], [-0.95, P + 0.3, -0.4], [GX - 0.2, P + 0.25, GZ + 0.05]]], { size: 0.018, gap: 0.07, speed: 0.35 });
  // network + storage draw kW too
  const NX = -0.55, NZ = 0.9;
  L.plinth(NX, NZ, 0.36, P, 0x5fb3ff);
  K.rbox('netsto', 0.36, 0.045, 0.26, 0.004, { color: 0x2a2d31, metalness: 0.6, roughness: 0.4 }, NX, P + 0.0225, NZ - 0.05);
  for (let i = 0; i < 3; i++) K.rbox('netsto', 0.3, 0.06, 0.26, 0.004, { color: 0x30343a, metalness: 0.5, roughness: 0.45 }, NX, P + 0.08 + i * 0.065, NZ - 0.05);
  L.card('netsto', [['+ switches · optics · disks', 34, '#5fb3ff'], ['+ kW', 48, '#e8edf2']], 0.44, 0.13, NX, P + 0.42, NZ);
  // ---------- centre: 40 kW rack budget ----------
  const RX = 0.35, RZ = 0.15, S = 0.3;
  L.plinth(RX, RZ, 0.42, P, 0xe0453a);
  { const g = K.group(RX, P, RZ); g.scale.setScalar(S); L.rack('rack', 0, 0, 0, { fill: 'gpu', n: 2, door: false }, g);
    K.box('rack', 0.5, 0.33, 0.04, { color: 0xe0453a, roughness: 0.5, transparent: true, opacity: 0.45 }, 0, 0.1 + 2 * 0.37 + 0.17, 0.52, g); }
  L.card('rack', [['40 kW / rack', 44, '#e8edf2'], ['2 × 14 kW ✓ · 3rd ✗', 36, '#ff7a6a']], 0.56, 0.18, RX, P + 0.8, RZ);
  // ---------- right: 3 NVL72-class racks ----------
  const VX = 1.55, VZ = -0.2;
  L.plinth(VX, VZ, 0.7, P, 0x5fb3ff);
  [-0.24, 0, 0.24].forEach((dx) => { const g = K.group(VX + dx, P, VZ - 0.05); g.scale.setScalar(S); L.rack('nvl', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black', side: 'black', door: false }, g); });
  { const g = K.group(VX + 0.5, P, VZ + 0.05); g.scale.setScalar(S); L.cabinets('nvl', 0, 0, 0, 1, 'ups', {}, g); }
  K.tube('nvl', [[VX + 0.45, P + 0.05, VZ + 0.25], [VX + 0.1, P + 0.05, VZ + 0.3], [VX - 0.24, P + 0.05, VZ + 0.25]], 0.012, { color: 0x3b8fd9, roughness: 0.35 });
  K.tube('nvl', [[VX + 0.45, P + 0.09, VZ + 0.27], [VX + 0.1, P + 0.09, VZ + 0.32], [VX - 0.24, P + 0.09, VZ + 0.27]], 0.012, { color: 0xe0453a, roughness: 0.35 });
  L.card('nvl', [['~400 kW', 54, '#e8edf2'], ['liquid + CDU', 36, '#5fb3ff'], ['floor ~1.4 t / rack', 34, '#ffc233']], 0.6, 0.3, VX, P + 0.9, VZ);

  K.pin('it', [AX - 0.5, P + 0.3, AZ + 0.2]); K.pin('grid', [GX - 0.1, P + 0.62, GZ]); K.pin('netsto', [NX - 0.3, P + 0.6, NZ]);
  K.pin('rack', [RX, P + 1.0, RZ]); K.pin('nvl', [VX, P + 1.15, VZ]);
  K.cam('home', [0.0, 2.6, 4.2], [0.0, 0.3, 0.05], { k: 1.0 });
  K.cam('poster', [0.3, 3.6, 3.0], [0.0, 0.3, 0.05], { k: 0.98 });
  K.cam('it', [AX + 0.2, 1.1, AZ + 1.6], [AX, 0.25, AZ], { k: 1.5 });
  K.cam('grid', [GX - 0.6, 1.0, GZ + 1.5], [(AX + GX) / 2, 0.3, (AZ + GZ) / 2], { k: 1.4 });
  K.cam('netsto', [NX + 0.2, 1.0, NZ + 1.4], [NX, 0.25, NZ], { k: 2.0 });
  K.cam('rack', [RX + 0.3, 1.1, RZ + 1.5], [RX, 0.4, RZ], { k: 1.6 });
  K.cam('nvl', [VX - 0.3, 1.2, VZ + 1.7], [VX, 0.4, VZ], { k: 1.4 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
