// ASG-CF 4.2 · Power chain: pylons → substation transformer → ATS (+ generators in the yard) → main switchboard → UPS and batteries → overhead busway → racks.
FIG3D.def('asgf-4-2', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.9, exposure: 1.0 });
  // ground: yard and the hall floor
  L.ground(null, 11.5, 5.6, -0.4, 0.2, 'grass');
  L.ground(null, 5.6, 3.2, 2.1, 0, 'concrete', 0.06, 0.12);
  L.ground(null, 4.2, 1.2, -2.2, 1.6, 'asphalt', 0.015, 0.03);
  const FL = 0.12;
  // cut-away hall: back wall and left wall with a door, low front kerb
  const wall = K.mat({ color: 0xffffff, metalness: 0.2, roughness: 0.55 }, null, { map: L.tPanel('#e4e6e3', '#c3c7c3'), bumpMap: L.tPanelB(), bumpScale: 0.01 });
  K.box(null, 5.6, 2.9, 0.12, wall, 2.1, FL + 1.45, -1.54);
  K.box(null, 0.12, 2.9, 3.2, wall, -0.66, FL + 1.45, 0);
  K.box(null, 0.13, 2.1, 0.9, 'dark', -0.66, FL + 1.05, 0.95);
  K.box(null, 5.6, 0.12, 0.1, 'orange', 2.1, FL + 2.84, -1.47);

  // 1 · grid: pylons and conductors coming from the left
  for (let i = 0; i < 2; i++) L.pylon('grid', -5.6 + i * 1.6, -0.6, 3.2);
  for (const dz of [-0.33, 0, 0.33]) K.tube('grid', [[-6.4, 3.0, -0.6 + dz], [-5.6, 2.95, -0.6 + dz], [-4.8, 2.8, -0.6 + dz], [-4.0, 2.95, -0.6 + dz], [-3.3, 1.5, -0.6 + dz * 0.6]], 0.018, 'dark', null, { seg: 40, radial: 5 });
  // 2 · substation: gravel pad, fence, two transformers
  L.ground(null, 1.9, 2.0, -2.7, -0.6, 'gravel', 0.02, 0.04);
  for (const [x, z, w, d] of [[-2.7, -1.6, 1.9, 0.03], [-2.7, 0.4, 1.9, 0.03], [-3.65, -0.6, 0.03, 2.0], [-1.75, -0.6, 0.03, 2.0]]) K.box(null, w, 0.9, d, { color: 0x9aa3ab, metalness: 0.6, roughness: 0.4, transparent: true, opacity: 0.45 }, x, 0.47, z);
  L.transformer('xfmr', -3.05, 0.04, -0.6, 1.3);
  L.transformer('xfmr', -2.25, 0.04, -0.6, 1.0);
  // 3 · generators in the yard with a fuel tank
  L.genset('gen', -3.15, 0.03, 1.55, 1.4, null, 0);
  L.genset('gen', -1.1, 0.03, 1.55, 1.4, null, 0);
  L.tank('gen', -2.1, 0.02, 2.4, 1.4, 0.24);
  // 4 · ATS cabinet on the outside wall
  L.cabinets('ats', -0.36, FL, 0.95, 1, 'swg', { w: 0.5, h: 1.6, d: 0.45, ry: Math.PI / 2, base: '#d9dcd7' });
  // 5 · main switchboard lineup along the back wall
  L.cabinets('swg', 0.75, FL, -1.08, 4, 'swg', { w: 0.6, h: 2.0, d: 0.7 });
  // 6 · UPS modules and battery cabinets
  L.cabinets('ups', 2.35, FL, -1.08, 2, 'ups', { w: 0.6, h: 1.9, d: 0.8 });
  L.cabinets('ups', 3.65, FL, -1.08, 3, 'batt', { w: 0.6, h: 1.9, d: 0.8, base: '#d0d5da' });
  // 8 · a row of AI racks, front facing the viewer
  const RX = [1.6, 2.25, 2.9, 3.55, 4.2];
  RX.forEach((x) => L.rack('rack', x, FL, 0.75, { fill: 'gpu', n: 4, w: 0.6, h: 2.0, d: 1.1 }));
  // 7 · overhead busway with a tap-off box and a drop to every rack
  const BY = FL + 2.5, BZ = 0.5;
  K.rbox('bus', 3.6, 0.16, 0.22, 0.02, { color: 0x8a9098, metalness: 0.8, roughness: 0.3 }, 2.85, BY, BZ);
  for (let i = 0; i < 7; i++) K.rbox('bus', 0.05, 0.19, 0.25, 0.01, { color: 0x3a3d41, metalness: 0.6, roughness: 0.4 }, 1.15 + i * 0.57, BY, BZ);
  for (let i = 0; i < 5; i++) K.box('bus', 0.04, 0.38, 0.04, 'steel', 1.25 + i * 0.8, BY + 0.27, BZ);
  RX.forEach((x) => { K.rbox('bus', 0.18, 0.2, 0.16, 0.015, 'orange', x + 0.12, BY - 0.18, BZ); K.tube('bus', [[x + 0.12, BY - 0.28, BZ], [x + 0.12, BY - 0.36, BZ + 0.05], [x + 0.14, FL + 2.02, BZ + 0.15]], 0.025, 'black', null, { seg: 12, radial: 6 }); });
  // the feeder from the UPS up to the busway
  K.pipe('bus', [[2.65, FL + 1.9, -1.08], [2.65, BY, -1.08], [2.65, BY, BZ - 0.12], [2.6, BY, BZ - 0.1]], 0.05, 'dark');
  // cables in trays: transformer → ATS → switchboard, generators → ATS
  K.pipe(null, [[-2.25, 0.9, -0.6], [-1.4, 0.9, -0.6], [-1.4, 0.9, 0.95], [-0.62, 0.9, 0.95]], 0.04, 'dark');
  K.pipe(null, [[-1.2, 0.3, 1.32], [-1.2, 0.3, 1.1], [-0.6, 0.3, 1.1]], 0.04, 'dark');
  K.pipe(null, [[-2.9, 0.3, 1.32], [-2.9, 0.3, 1.1], [-1.2, 0.3, 1.1]], 0.04, 'dark');
  K.pipe(null, [[-0.12, FL + 1.2, 0.95], [0.1, FL + 2.3, 0.95], [0.1, FL + 2.3, -1.08], [0.3, FL + 2.0, -1.08]], 0.04, 'dark');

  // ---------- flows ----------
  const y = 2.2;
  K.flow('power', 0xffd23f, [
    [[-6.4, 3.05, -0.6], [-4.0, 3.0, -0.6], [-3.3, 1.6, -0.6], [-3.05, 1.45, -0.6]],
    [[-2.25, 1.0, -0.6], [-1.4, 1.0, -0.6], [-1.4, 1.0, 0.95], [-0.45, 1.0, 0.95], [-0.1, FL + 1.3, 0.95], [0.1, FL + 2.4, 0.95], [0.1, FL + 2.4, -1.08], [0.75, FL + 2.15, -0.7]],
    [[0.75, FL + 2.15, -0.7], [2.35, FL + 2.05, -0.65]],
    [[2.65, FL + 2.0, -0.95], [2.65, BY + 0.12, -0.95], [2.65, BY + 0.12, BZ], [1.1, BY + 0.12, BZ]],
    [[2.65, BY + 0.12, BZ], [4.6, BY + 0.12, BZ]],
    ...RX.map((x) => [[x + 0.12, BY - 0.2, BZ + 0.1], [x + 0.14, FL + 2.06, BZ + 0.2]]),
  ], { size: 0.045, gap: 0.42, speed: 0.9 });
  K.flow('backup', 0xff7a1a, [
    [[-2.9, 0.42, 1.25], [-2.9, 0.42, 1.0], [-0.45, 0.42, 1.0], [-0.36, FL + 0.9, 0.95]],
    [[-1.2, 0.42, 1.25], [-1.2, 0.42, 1.0]],
  ], { size: 0.05, gap: 0.4, speed: 0.8 });
  K.flow('down', 0xffd23f, [
    [[3.65, FL + 2.0, -0.7], [2.35, FL + 2.0, -0.7]],
    [[2.65, FL + 2.0, -0.95], [2.65, BY + 0.12, -0.95], [2.65, BY + 0.12, BZ], [1.1, BY + 0.12, BZ]],
    [[2.65, BY + 0.12, BZ], [4.6, BY + 0.12, BZ]],
  ], { size: 0.045, gap: 0.42, speed: 0.9 });

  K.pin('grid', [-4.8, 3.2, -0.6]);
  K.pin('xfmr', [-2.7, 1.55, -0.3]);
  K.pin('gen', [-2.05, 1.1, 1.6], [0, 0, -1]);
  K.pin('ats', [-0.3, FL + 1.75, 0.95]);
  K.pin('swg', [0.75, FL + 2.15, -0.7]);
  K.pin('ups', [3.0, FL + 2.05, -0.7]);
  K.pin('bus', [3.8, BY + 0.15, BZ]);
  K.pin('rack', [2.25, FL + 1.6, 1.32], [0, 0, -1]);
  K.cam('home', [2.6, 12.2, 18.0], [-0.6, 0.4, 0.2]);
  K.cam('poster', [2.2, 10.8, 16.0], [-0.6, 0.4, 0.2]);
  K.cam('grid', [-1.3, 10.76, 8.5], [-4.8, 1.8, -0.6]);
  K.cam('xfmr', [-0.07, 8.02, 6.05], [-2.7, 0.7, -0.6]);
  K.cam('gen', [0.45, 7.42, 7.62], [-2.0, 0.6, 1.5]);
  K.cam('ats', [2.75, 6.39, 5.7], [-0.4, 1.0, 0.8]);
  K.cam('swg', [0.0, 5.2, 3.4], [0.75, 1.0, -1.0]);
  K.cam('ups', [2.2, 5.6, 2.4], [3.0, 0.9, -1.0]);
  K.cam('bus', [6.1, 9.16, 7.82], [2.6, 2.2, 0.3]);
  K.cam('rack', [5.05, 8.23, 8.72], [2.6, 1.2, 0.5]);
  K.light({ r: 5.8, c: [-0.6, 0.5, 0.2] });
  return { steps: [{}, {}, {}, {}, {}, {}, {}, {}, { cam: 'home' }] };
});
