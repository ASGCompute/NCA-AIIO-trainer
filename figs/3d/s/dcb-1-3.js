// DC-BUILD 1.3 · Availability: left two UPS cabinets in series on one line (99 % × 99 % ≈ 98 %), right two in parallel (99.99 %);
// centre a balance beam MTBF vs MTTR (spare parts box, wrench); back a bar chart of outage causes (power biggest) with a person.
FIG3D.def('dcb-1-3', (K) => {
  const L = K.L, THREE = K.THREE, S = 0.13;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const AX = -1.15, BX = 1.15, Z = 0.25;
  L.plinth(AX, Z, 0.55, P, 0xe0453a); L.plinth(BX, Z, 0.55, P, 0x7bd389);
  for (const dx of [-0.2, 0.2]) { const g = K.group(AX + dx, P, Z); g.scale.setScalar(S); L.cabinets('series', 0, 0, 0, 1, 'ups', { w: 0.6, h: 1.9, d: 0.8 }, g); }
  for (const dz of [-0.17, 0.17]) { const g = K.group(BX, P, Z + dz); g.scale.setScalar(S); L.cabinets('parallel', 0, 0, 0, 1, 'ups', { w: 0.6, h: 1.9, d: 0.8 }, g); }
  K.flow('ser', 0xffc233, [[[AX - 0.5, P + 0.15, Z + 0.1], [AX + 0.5, P + 0.15, Z + 0.1]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('par', 0xffc233, [[[BX - 0.5, P + 0.12, Z], [BX - 0.15, P + 0.12, Z - 0.17], [BX + 0.15, P + 0.12, Z - 0.17], [BX + 0.5, P + 0.12, Z]], [[BX - 0.5, P + 0.12, Z], [BX - 0.15, P + 0.12, Z + 0.17], [BX + 0.15, P + 0.12, Z + 0.17], [BX + 0.5, P + 0.12, Z]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  L.card('series', [['99 % × 99 % ≈ 98 %', 34, '#ff7a6a']], 0.34, 0.06, AX, P + 0.4, Z);
  L.card('parallel', [['1 − 0.01² = 99.99 %', 34, '#7bd389']], 0.36, 0.06, BX, P + 0.4, Z);
  // balance MTBF / MTTR
  const MX = 0, MZ = 0.45; L.plinth(MX, MZ, 0.4, P, 0xffc233);
  K.cyl('mttr', 0.012, 0.3, 'steel', MX, P + 0.15, MZ, null, null, null, 10);
  const beam = K.group(MX, P + 0.3, MZ); beam.rotation.z = -0.15; K.box('mttr', 0.6, 0.014, 0.03, { color: 0xc0c5cc, metalness: 0.9, roughness: 0.2 }, 0, 0, 0, beam);
  for (const dx of [-0.27, 0.27]) K.cyl('mttr', 0.07, 0.01, { color: 0xc9a46a, metalness: 0.8, roughness: 0.3 }, dx, -0.06, 0, beam, null, null, 24);
  K.rbox('mttr', 0.08, 0.05, 0.06, 0.01, { color: 0x2f6fbf, roughness: 0.5 }, 0.27, -0.03, 0, beam);
  L.card('mttr', [['MTBF', 30, '#e8edf2']], 0.1, 0.04, -0.27, 0.06, 0, beam); L.card('mttr', [['MTTR ↓', 30, '#ffc233']], 0.12, 0.04, 0.27, 0.08, 0, beam);
  L.card('mttr', [['A = MTBF / (MTBF + MTTR)', 26, '#e8edf2']], 0.42, 0.05, MX, P + 0.05, MZ + 0.36, null, { rx: -1.0 });
  // outage causes bar chart
  const CX = 0, CZ = -0.55; K.rbox('causes', 1.2, 0.03, 0.3, 0.01, { color: 0x2a3440, metalness: 0.3, roughness: 0.5 }, CX, P - 0.03, CZ);
  [['power', 0.5, 0xffc233], ['network', 0.28, 0x5fb3ff], ['cooling', 0.2, 0x7bd389], ['IT / software', 0.24, 0xb48cff]].forEach(([t, h, c], i) => { const x = CX - 0.42 + i * 0.28;
    K.rbox('causes', 0.16, h, 0.16, 0.012, { color: c, metalness: 0.3, roughness: 0.4 }, x, P + h / 2, CZ); L.card('causes', [[t, 26, '#e8edf2']], 0.2, 0.04, x, P + h + 0.05, CZ); });
  L.person('causes', CX + 0.7, P, CZ + 0.05, -0.4, 0x2f6fbf, 0xe0b48f, null, 0.8); L.card('causes', [['human error in many', 24, '#ff8a3d']], 0.3, 0.05, CX + 0.7, P + 0.34, CZ + 0.05);
  L.card('pct', [['99.671 % … 99.995 %', 30, '#9aa4b2'], ['old brochure numbers', 22, '#ff7a6a']], 0.34, 0.09, 1.35, P + 0.35, -0.55);
  K.cyl('pct', 0.008, 0.3, 'steel', 1.35, P + 0.15, -0.56, null, null, null, 8);
  K.pin('series', [AX - 0.4, P + 0.4, Z]); K.pin('parallel', [BX + 0.4, P + 0.4, Z]); K.pin('mttr', [MX + 0.3, P + 0.45, MZ]); K.pin('causes', [CX - 0.6, P + 0.55, CZ]); K.pin('pct', [1.35, P + 0.5, -0.55]);
  K.cam('home', [0.0, 1.9, 2.8], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 1.8, 2.7], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('series', [AX + 0.2, 0.9, 1.5], [AX, 0.2, Z], { k: 1.2 }); K.cam('parallel', [BX - 0.2, 0.9, 1.5], [BX, 0.2, Z], { k: 1.2 });
  K.cam('mttr', [MX, 0.8, 1.6], [MX, 0.25, MZ], { k: 1.6 }); K.cam('causes', [CX + 0.2, 1.0, 0.9], [CX + 0.1, 0.25, CZ], { k: 1.1 }); K.cam('pct', [1.2, 0.8, 0.5], [1.35, 0.35, -0.55], { k: 2.4 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
