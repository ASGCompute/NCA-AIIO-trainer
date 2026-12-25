// ASG-CF 5.1 · One hall, two ways to cool: air racks around a contained cold aisle with CRAHs (left), DLC racks with a CDU and dry coolers outside (right).
FIG3D.def('asgf-5-1', (K) => {
  const L = K.L, FL = 0.12;
  K.look({ studio: true, env: 0.9, exposure: 1.0 });
  L.ground(null, 9.6, 8.4, 0.1, -0.9, 'grass');
  L.ground(null, 7.2, 4.2, 0.1, 0, 'concrete', 0.06, 0.12);
  L.ground(null, 3.8, 1.6, 2.2, -3.4, 'concrete', 0.05, 0.1);
  const wall = K.mat({ color: 0xffffff, metalness: 0.2, roughness: 0.55 }, null, { map: L.tPanel('#e4e6e3', '#c3c7c3'), bumpMap: L.tPanelB(), bumpScale: 0.01 });
  K.box(null, 7.2, 3.0, 0.12, wall, 0.1, FL + 1.5, -2.16);
  K.box(null, 0.12, 3.0, 4.2, wall, -3.56, FL + 1.5, 0);
  K.box(null, 7.2, 0.12, 0.1, 'orange', 0.1, FL + 2.94, -2.09);
  // floor stripe that splits the two halves
  K.box(null, 0.06, 0.005, 4.0, 'yellow', 0.2, FL + 0.003, 0);

  // ---------- air side ----------
  const AX = [-2.3, -1.7, -1.1, -0.5];
  AX.forEach((x) => { L.rack('air', x, FL, -0.95, { fill: 'servers', door: true, ry: 0 }); L.rack('air', x, FL, 0.95, { fill: 'servers', door: true, ry: Math.PI }); });
  const glass = { color: 0xa9d4f5, metalness: 0.1, roughness: 0.05, transparent: true, opacity: 0.28 };
  K.box('aisle', 2.45, 0.03, 0.8, glass, -1.4, FL + 2.03, 0);
  for (const x of [-2.63, -0.17]) { K.box('aisle', 0.03, 1.95, 0.8, glass, x, FL + 1.0, 0); K.box('aisle', 0.04, 1.95, 0.04, 'steel', x, FL + 1.0, 0.0); }
  K.box('aisle', 2.45, 0.04, 0.04, 'steel', -1.4, FL + 2.05, 0.4); K.box('aisle', 2.45, 0.04, 0.04, 'steel', -1.4, FL + 2.05, -0.4);
  // floor tiles of the cold aisle, perforated
  const perf = K.tex((g, W, H) => { g.fillStyle = '#c9ced2'; g.fillRect(0, 0, W, H); g.fillStyle = '#7d858c'; for (let x = 6; x < W; x += 10) for (let y = 6; y < H; y += 10) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); } g.strokeStyle = '#9aa1a7'; g.lineWidth = 3; for (let x = 0; x <= W; x += W / 4) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } }, 256, 64);
  K.box('aisle', 2.4, 0.006, 0.76, K.mat('steel', 'aisle', { map: perf, color: 0xffffff, metalness: 0.3 }), -1.4, FL + 0.004, 0);
  // CRAH units at the wall
  const crahTex = L.tCabinet('#e6e8e6', 'ups');
  for (const z of [-1.15, 1.15]) { K.boxF('crah', 0.85, 1.95, 0.9, 'side', crahTex, -3.05, FL + 0.975, z, null, 0); K.box('crah', 0.6, 0.05, 0.6, 'dark', -3.05, FL + 1.98, z); }
  // ---------- liquid side ----------
  const LX = [0.95, 1.6, 2.25, 2.9];
  LX.forEach((x, i) => L.rack('dlc', x, FL, 0, { fill: 'gpu', n: 4, door: false, frame: 'black', side: 'black' }));
  // the hero tray that slides out of the second rack
  const tray = K.group(1.6, FL + 1.15, 0.05);
  K.box('dlc', 0.54, 0.04, 0.95, 'alu', 0, 0, 0, tray);
  K.box('dlc', 0.5, 0.006, 0.7, 'pcb', 0, 0.023, -0.05, tray);
  for (const x of [-0.12, 0.12]) { L.gpuPkg('dlc', x, 0.026, -0.08, 1.6, {}, tray); K.box('dlc', 0.15, 0.025, 0.13, 'copper', x, 0.05, -0.08, tray); K.tube('dlc', [[x - 0.03, 0.065, -0.08], [x - 0.03, 0.12, -0.2], [x - 0.04, 0.06, -0.45]], 0.012, 'blue', tray); K.tube('dlc', [[x + 0.03, 0.065, -0.08], [x + 0.03, 0.12, -0.2], [x + 0.04, 0.06, -0.45]], 0.012, 'red', tray); }
  K.ex(tray, [0, 0, 0.85], 0, 1);
  // manifolds over the row, drops to each rack, run to the CDU
  const PY = FL + 2.45, SZ = -0.3, RZ = -0.52;
  const supM = { color: 0x3f86e0, metalness: 0.55, roughness: 0.32 }, retM = { color: 0xe0584a, metalness: 0.55, roughness: 0.32 };
  K.pipe('cdu', [[0.6, PY, SZ], [3.2, PY, SZ], [3.2, PY, -1.3], [3.2, FL + 1.95, -1.3]], 0.05, supM);
  K.pipe('cdu', [[0.6, PY + 0.15, RZ], [3.45, PY + 0.15, RZ], [3.45, PY + 0.15, -1.3], [3.45, FL + 1.95, -1.3]], 0.05, retM);
  LX.forEach((x) => { K.pipe('dlc', [[x - 0.1, PY, SZ], [x - 0.1, FL + 2.0, SZ]], 0.022, supM); K.pipe('dlc', [[x + 0.1, PY + 0.15, RZ], [x + 0.1, FL + 2.0, RZ]], 0.022, retM); });
  L.cabinets('cdu', 3.3, FL, -1.45, 1, 'ups', { w: 0.9, h: 1.9, d: 0.95, base: '#dfe3e6' });
  // facility water out through the wall to the dry coolers
  const fy = 0.55;
  K.pipe('dry', [[3.55, FL + 1.0, -1.7], [3.55, fy, -1.7], [3.55, fy, -2.7], [0.9, fy, -2.7]], 0.06, retM);
  K.pipe('dry', [[3.05, FL + 1.0, -1.7], [3.05, fy - 0.2, -1.7], [3.05, fy - 0.2, -2.55], [0.9, fy - 0.2, -2.55]], 0.06, supM);
  for (const x of [1.0, 2.2, 3.4]) L.drycooler('dry', x, 0.1, -3.45, 1.15);

  // ---------- flows ----------
  const cold = [], hot = [];
  for (const z of [-1.15, 1.15]) cold.push([[-2.6, FL + 0.25, z], [-2.55, FL + 0.25, z * 0.2], [-2.0, FL + 0.25, 0], [-0.4, FL + 0.25, 0]]);
  AX.forEach((x) => { cold.push([[x, FL + 0.15, 0], [x, FL + 1.3, 0], [x, FL + 1.3, -0.4]]); cold.push([[x, FL + 0.15, 0], [x, FL + 1.0, 0], [x, FL + 1.0, 0.4]]); });
  AX.forEach((x) => { hot.push([[x, FL + 1.2, -1.5], [x, FL + 2.5, -1.6], [-3.05, FL + 2.5, -1.4], [-3.05, FL + 2.0, -1.15]]); hot.push([[x, FL + 1.2, 1.5], [x, FL + 2.5, 1.6], [-3.05, FL + 2.5, 1.4], [-3.05, FL + 2.0, 1.15]]); });
  K.flow('cold', 0x58b6ff, cold, { size: 0.035, gap: 0.3, speed: 0.55 });
  K.flow('hot', 0xff5a45, hot, { size: 0.035, gap: 0.3, speed: 0.55 });
  K.flow('sup', 0x58b6ff, [[[3.2, FL + 1.95, -1.3], [3.2, PY, -1.3], [3.2, PY, SZ], [0.6, PY, SZ]], ...LX.map((x) => [[x - 0.1, PY, SZ], [x - 0.1, FL + 2.0, SZ]])], { size: 0.035, gap: 0.22, speed: 0.6 });
  K.flow('ret', 0xff5a45, [[[0.6, PY + 0.15, RZ], [3.45, PY + 0.15, RZ], [3.45, PY + 0.15, -1.3], [3.45, FL + 1.95, -1.3]], ...LX.map((x) => [[x + 0.1, FL + 2.0, RZ], [x + 0.1, PY + 0.15, RZ]])], { size: 0.035, gap: 0.22, speed: 0.6 });
  K.flow('fwr', 0xff8a3a, [[[3.55, FL + 1.0, -1.7], [3.55, fy, -1.7], [3.55, fy, -2.7], [0.9, fy, -2.7]]], { size: 0.045, gap: 0.3, speed: 0.6 });
  K.flow('fws', 0x58b6ff, [[[0.9, fy - 0.2, -2.55], [3.05, fy - 0.2, -2.55], [3.05, fy - 0.2, -1.7], [3.05, FL + 1.0, -1.7]]], { size: 0.045, gap: 0.3, speed: 0.6 });

  K.pin('air', [-2.3, FL + 2.15, -1.2]);
  K.pin('aisle', [-1.0, FL + 2.1, 0]);
  K.pin('crah', [-3.05, FL + 2.1, 1.15]);
  K.pin('dlc', (e) => [1.6, FL + 1.3, 0.55 + 0.85 * K.ss(0, 1, e)]);
  K.pin('cdu', [3.3, FL + 2.0, -1.45]);
  K.pin('dry', [2.2, 0.85, -3.45]);
  K.cam('home', [4.2, 8.2, 9.2], [0.0, 0.6, -0.6]);
  K.cam('poster', [3.8, 7.4, 8.3], [0.0, 0.6, -0.6]);
  K.cam('air', [0.6, 4.6, 5.6], [-1.4, 1.0, 0]);
  K.cam('aisle', [-0.2, 3.9, 3.8], [-1.4, 1.0, 0]);
  K.cam('crah', [-0.4, 3.9, 4.6], [-2.6, 1.0, 0]);
  K.cam('dlc', [3.4, 2.9, 3.4], [1.6, 1.2, 0.6]);
  K.cam('cdu', [1.0, 4.4, 3.6], [2.6, 1.6, -0.9]);
  K.cam('dry', [5.6, 4.2, 0.6], [2.2, 0.5, -3.0]);
  K.light({ r: 4.8, c: [0, 0.5, -0.8] });
  return { steps: [{ cam: 'home' }, {}, {}, {}, { e: 1 }, { e: 0 }, {}, { cam: 'home' }] };
});
