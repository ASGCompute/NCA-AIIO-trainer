// DC-AI 3.1 · Liquid cooling technologies on four plinths: an open compute tray with copper cold plates and blue/red hoses (single-phase DLC);
// an AI rack still blowing warm air (hybrid hall); a glass two-phase bath with vapour bubbles and a condenser coil; a rack with a water rear door (RDHx).
FIG3D.def('dcai-3-1', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = [[-1.2, 0.05], [-0.4, -0.1], [0.4, 0.05], [1.2, -0.1]], col = [0x5fb3ff, 0xff8a3d, 0x7bd389, 0x8fc0ff];
  P.forEach(([x, z], i) => L.plinth(x, z, 0.32, 0.05, col[i]));
  const blue = { color: 0x3a8fd6, metalness: 0.3, roughness: 0.4 }, red = { color: 0xd6453a, metalness: 0.3, roughness: 0.4 }, cu = { color: 0xc9783a, metalness: 0.85, roughness: 0.3 };
  // DLC tray
  { const [x, z] = P[0]; K.rbox('dlc', 0.42, 0.02, 0.3, 0.006, { color: 0x1b3a2a, roughness: 0.5 }, x, 0.07, z);
    for (const dx of [-0.1, 0.1]) { L.gpuPkg('dlc', x + dx, 0.08, z, 0.55, {}); K.rbox('dlc', 0.11, 0.022, 0.11, 0.006, cu, x + dx, 0.105, z); K.cyl('dlc', 0.008, 0.02, 'steel', x + dx - 0.03, 0.125, z, null, null, null, 10); K.cyl('dlc', 0.008, 0.02, 'steel', x + dx + 0.03, 0.125, z, null, null, null, 10); }
    K.tube('dlc', [[x - 0.13, 0.135, z], [x - 0.13, 0.16, z], [x - 0.13, 0.16, z - 0.2]], 0.008, blue); K.tube('dlc', [[x + 0.13, 0.135, z], [x + 0.13, 0.16, z], [x + 0.13, 0.16, z - 0.2]], 0.008, red);
    K.tube('dlc', [[x - 0.07, 0.135, z], [x - 0.07, 0.15, z], [x + 0.07, 0.15, z], [x + 0.07, 0.135, z]], 0.006, { color: 0x9aa4b2, metalness: 0.5 }); }
  // air rack
  { const [x, z] = P[1]; const g = K.group(x, 0.05, z); g.scale.setScalar(0.2); L.rack('air', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black' }, g); for (const dx of [-0.03, 0.03]) K.cyl('air', 0.008, 0.38, dx < 0 ? blue : red, x + dx, 0.25, z - 0.13, null, null, null, 10); }
  // two-phase bath
  { const [x, z] = P[2]; K.box('two', 0.3, 0.26, 0.2, { color: 0xbfe0ff, transparent: true, opacity: 0.18, roughness: 0.05 }, x, 0.18, z); K.box('two', 0.29, 0.17, 0.19, { color: 0x5fd3c9, transparent: true, opacity: 0.35, roughness: 0.1 }, x, 0.135, z);
    for (let i = 0; i < 3; i++) K.rbox('two', 0.012, 0.13, 0.15, 0.003, { color: 0x1b3a2a }, x - 0.08 + i * 0.08, 0.12, z);
    for (let i = 0; i < 6; i++) K.cyl('two', 0.004, 0.24, cu, x, 0.29 + (i % 2) * 0.008, z - 0.07 + i * 0.028, null, 'x', null, 8); }
  // RDHx rack (turned so its rear door faces the viewer)
  { const [x, z] = P[3]; const g = K.group(x, 0.05, z); g.rotation.y = Math.PI; g.scale.setScalar(0.2); L.rack('rdhx', 0, 0, 0, { fill: 'servers', door: true }, g);
    K.rbox('rdhx', 0.12, 0.38, 0.03, 0.006, { color: 0x6a7580, metalness: 0.6 }, x, 0.25, z + 0.125); for (let i = 0; i < 14; i++) K.box('rdhx', 0.11, 0.003, 0.032, { color: 0x9aa4b2, metalness: 0.8 }, x, 0.08 + i * 0.025, z + 0.126);
    K.tube('rdhx', [[x - 0.04, 0.07, z + 0.14], [x - 0.04, 0.055, z + 0.2], [x - 0.04, 0.055, z + 0.3]], 0.008, blue); K.tube('rdhx', [[x + 0.04, 0.07, z + 0.14], [x + 0.04, 0.055, z + 0.2], [x + 0.04, 0.055, z + 0.3]], 0.008, red); }
  K.flow('cold', 0x5fb3ff, [[[P[0][0] - 0.13, 0.17, P[0][1] - 0.2], [P[0][0] - 0.13, 0.17, P[0][1]], [P[0][0] - 0.07, 0.16, P[0][1]]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  K.flow('warm', 0xff6a3d, [[[P[0][0] + 0.07, 0.16, P[0][1]], [P[0][0] + 0.13, 0.17, P[0][1]], [P[0][0] + 0.13, 0.17, P[0][1] - 0.2]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  K.flow('air', 0xff8a3d, [[[P[1][0] - 0.03, 0.3, P[1][1] - 0.12], [P[1][0] - 0.03, 0.35, P[1][1] - 0.35]], [[P[1][0] + 0.03, 0.18, P[1][1] - 0.12], [P[1][0] + 0.03, 0.22, P[1][1] - 0.35]]], { size: 0.014, gap: 0.04, speed: 0.4 });
  K.flow('vapor', 0xe8f8ff, [[-0.08, 0, 0.08].map((dx) => [P[2][0] + dx, 0.07, P[2][1]]).slice(0, 1).concat([[P[2][0] - 0.08, 0.28, P[2][1]]]), [[P[2][0], 0.07, P[2][1]], [P[2][0], 0.28, P[2][1]]], [[P[2][0] + 0.08, 0.07, P[2][1]], [P[2][0] + 0.08, 0.28, P[2][1]]]], { size: 0.01, gap: 0.03, speed: 0.3 });
  K.flow('door', 0x5fb3ff, [[[P[3][0] - 0.03, 0.3, P[3][1] - 0.1], [P[3][0] - 0.03, 0.3, P[3][1] + 0.32]], [[P[3][0] + 0.03, 0.2, P[3][1] - 0.1], [P[3][0] + 0.03, 0.2, P[3][1] + 0.32]]], { size: 0.014, gap: 0.04, speed: 0.4 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('dlc', 'cold plates · single phase', '#8fc0ff', P[0][0], 0.32, P[0][1]); C('air', 'the rest goes to air', '#ff8a3d', P[1][0], 0.55, P[1][1]);
  C('two', 'two-phase · boiling', '#7bd389', P[2][0], 0.42, P[2][1]); C('rdhx', 'rear door RDHx', '#8fc0ff', P[3][0], 0.55, P[3][1]);
  P.forEach(([x, z], i) => K.pin(['dlc', 'air', 'two', 'rdhx'][i], [x - 0.26, i % 2 ? 0.3 : 0.4, z]));
  K.cam('home', [0.0, 1.3, 2.5], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('poster', [0.0, 1.2, 2.4], [0.0, 0.2, 0.0], { k: 0.96 });
  K.cam('dlc', [0.2, 0.8, 1.2], [0, 0, 0], { k: 1.4 }); K.cam('air', [0.3, 0.8, 1.3], [0, 0, 0], { k: 1.5 }); K.cam('two', [0.2, 0.6, 1.3], [0, 0, 0], { k: 1.5 }); K.cam('rdhx', [-0.4, 0.8, 1.3], [0, 0, 0], { k: 1.5 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
