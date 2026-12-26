// DC-AI 4.1 · Network topology of an AI hall: NVL72 racks with their copper NVLink spine inside the rack (scale-up); leaf and spine switch
// racks joined by fibre (scale-out); eight rail colours from each GPU tray to its own leaf; and a scalable unit of 8 racks as the repeat block.
FIG3D.def('dcai-4-1', (K) => {
  const L = K.L, S = 0.12;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 2.8, 0.04, 1.7, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const RC = [0xe0453a, 0xff8a3d, 0xf2c400, 0x7bd389, 0x3fc1c9, 0x5fb3ff, 0x8f7bff, 0xe07bd0];
  // SU: 8 NVL72 racks in a row
  const xs = []; for (let i = 0; i < 8; i++) xs.push(-1.0 + i * 0.09);
  xs.forEach((x, i) => { const g = K.group(x, 0.04, 0.3); g.scale.setScalar(S); L.rack(i === 0 ? 'up' : 'su', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black' }, g); });
  K.rbox('su', 0.76, 0.006, 0.2, 0.003, { color: 0xff6a13, emissive: 0x401800 }, -0.685, 0.045, 0.3);
  // copper NVLink spine in the first rack (behind, shown as bundle)
  for (let k = 0; k < 6; k++) K.cyl('up', 0.0035, 0.28, { color: 0xc9783a, metalness: 0.85, roughness: 0.3 }, -1.02 + k * 0.008, 0.2, 0.235, null, null, null, 6);
  // leaf + spine racks
  const LX = [0.25, 0.37], SX = [0.75, 0.87];
  LX.forEach((x) => { const g = K.group(x, 0.04, 0.3); g.scale.setScalar(S); L.rack('rail', 0, 0, 0, { fill: 'servers', frame: 'black' }, g); });
  SX.forEach((x) => { const g = K.group(x, 0.04, -0.35); g.scale.setScalar(S); L.rack('out', 0, 0, 0, { fill: 'servers', frame: 'black' }, g); });
  // tray over the row
  K.rbox('tray', 1.5, 0.012, 0.06, 0.003, { color: 0xf2c400, metalness: 0.2, roughness: 0.5 }, -0.3, 0.36, 0.3);
  // fibres leaf -> spine
  for (const lx of LX) for (const sx of SX) K.tube('out', [[lx, 0.3, 0.3], [lx, 0.42, 0.2], [sx, 0.42, -0.25], [sx, 0.3, -0.35]], 0.003, { color: 0x3fc1c9, emissive: 0x0a2a2a });
  // rails: 8 colours from SU racks to leafs (along the tray)
  RC.forEach((c, i) => K.tube('rail', [[xs[i], 0.3, 0.3], [xs[i], 0.365, 0.3 - 0.02 + i * 0.006], [LX[i % 2], 0.365, 0.3 - 0.02 + i * 0.006], [LX[i % 2], 0.3, 0.3]], 0.0025, { color: c, emissive: c, emissiveIntensity: 0.25 }));
  K.flow('nvl', 0xffb07a, [[[-1.0, 0.08, 0.235], [-1.0, 0.33, 0.235]]], { size: 0.01, gap: 0.03, speed: 0.35 });
  K.flow('fiber', 0x3fc1c9, [[[0.25, 0.43, 0.2], [0.75, 0.43, -0.25]], [[0.37, 0.43, 0.2], [0.87, 0.43, -0.25]]], { size: 0.012, gap: 0.05, speed: 0.4 });
  K.flow('rail', 0xffffff, [[[xs[0], 0.375, 0.3], [LX[0], 0.375, 0.3]]], { size: 0.01, gap: 0.04, speed: 0.4 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('up', 'scale-up · NVLink copper', '#ffb07a', -1.0, 0.5, 0.42); C('out', 'scale-out · leaf → spine fibre', '#3fc1c9', 0.8, 0.5, -0.3);
  C('rail', 'rails · GPU N → leaf N', '#f2c400', 0.31, 0.5, 0.42); C('su', 'SU · repeat block', '#ff8a3d', -0.6, 0.12, 0.55);
  K.pin('up', [-1.15, 0.54, 0.42]); K.pin('out', [0.45, 0.54, -0.3]); K.pin('rail', [-0.05, 0.54, 0.42]); K.pin('su', [-0.85, 0.16, 0.55]);
  K.cam('home', [0.0, 1.4, 2.2], [-0.1, 0.25, 0.0], { k: 1.0 });
  K.cam('poster', [0.4, 1.3, 2.1], [-0.1, 0.25, 0.0], { k: 1.0 });
  K.cam('up', [0.3, 0.7, 1.3], [0, 0, 0], { k: 1.5 }); K.cam('out', [0.3, 0.8, 1.3], [0, 0, 0], { k: 1.2 }); K.cam('rail', [0.1, 0.8, 1.3], [0, 0, 0], { k: 1.0 }); K.cam('su', [0.2, 0.7, 1.3], [0, 0, 0], { k: 1.2 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
