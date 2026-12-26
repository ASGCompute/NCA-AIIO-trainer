// DC-BUILD 2.3 · Data center rooms: a low-walled 3D floor plan. Centre white space with rack rows; grey space around: switch room,
// UPS + batteries, chillers/pumps on one side, generators yard outside; two meet-me rooms on opposite corners; staging room by the dock;
// domestic pipes run around the hall perimeter, a cooling pipe with drip tray enters.
FIG3D.def('dcb-2-3', (K) => {
  const L = K.L, S = 0.1;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('base', 3.0, 0.04, 2.0, 0.02, { color: 0x5a5e64, roughness: 0.9 }, 0, 0.02, 0);
  const room = (part, x, z, w, d, col) => { K.box(part, w, 0.005, d, { color: col, roughness: 0.8 }, x, 0.043, z); const wm = { color: 0xe6e8e6, roughness: 0.6 };
    K.box(part, w, 0.1, 0.012, wm, x, 0.09, z - d / 2); K.box(part, w, 0.1, 0.012, wm, x, 0.09, z + d / 2); K.box(part, 0.012, 0.1, d, wm, x - w / 2, 0.09, z); K.box(part, 0.012, 0.1, d, wm, x + w / 2, 0.09, z); };
  room('white', 0, 0, 1.3, 1.0, 0xf4f4f0);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const g = K.group(-0.5 + c * 0.2, 0.045, -0.3 + r * 0.3); g.scale.setScalar(S); L.rack('white', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, g); }
  room('grey', -1.05, -0.5, 0.7, 0.9, 0x7d838b); { const g = K.group(-1.05, 0.045, -0.55); g.scale.setScalar(S); L.cabinets('grey', 0, 0, -1.5, 5, 'swg', { w: 0.6, h: 2.0, d: 0.7 }, g); L.cabinets('grey', 0, 0, 1.5, 4, 'ups', { w: 0.6, h: 1.9, d: 0.8 }, g); L.cabinets('grey', 0, 0, 3.2, 4, 'batt', { w: 0.6, h: 1.9, d: 0.8 }, g); }
  room('grey', 1.05, -0.5, 0.7, 0.9, 0x7d838b); { const g = K.group(1.05, 0.045, -0.5); g.scale.setScalar(S); L.drycooler('grey', -1.2, 0, -1.5, 1.6, g); L.drycooler('grey', 1.2, 0, -1.5, 1.6, g); L.tank('grey', 0, 0, 2.0, 3.0, 0.4, g); }
  { const g = K.group(0, 0.04, -0.95); g.scale.setScalar(S); for (let i = 0; i < 4; i++) L.genset('grey', -3.6 + i * 2.4, 0, -1.0, 1.0, g); }
  room('mmr', -1.2, 0.75, 0.4, 0.4, 0xf0d9a8); room('mmr', 1.2, 0.75, 0.4, 0.4, 0xf0d9a8);
  for (const x of [-1.2, 1.2]) { const g = K.group(x, 0.045, 0.75); g.scale.setScalar(S); L.rack('mmr', 0, 0, 0, { fill: 'servers', door: false }, g); }
  room('staging', 0.45, 0.8, 0.6, 0.35, 0xdfe8f0); for (let i = 0; i < 3; i++) K.rbox('staging', 0.08, 0.06, 0.08, 0.008, { color: 0x8a6a3a, roughness: 0.7 }, 0.3 + i * 0.12, 0.08, 0.82);
  const pp = [[-0.7, 0.13, 0.58], [0.7, 0.13, 0.58], [0.7, 0.13, -0.58], [-0.7, 0.13, -0.58]];
  K.tube('pipes', [...pp, pp[0]], 0.01, { color: 0x2f6fbf, metalness: 0.5, roughness: 0.3 }, null, { straight: true });
  K.box('pipes', 0.5, 0.006, 0.06, { color: 0x9aa4b2, metalness: 0.6, roughness: 0.4 }, 0.5, 0.1, -0.4);
  K.cyl('pipes', 0.012, 0.5, { color: 0x5fb3ff, metalness: 0.5, roughness: 0.3 }, 0.5, 0.12, -0.4, null, 'x', null, 12);
  L.card('white', [['white space · IT', 34, '#2a2d31']], 0.38, 0.07, 0, 0.3, 0, null, { bg: '#f4f4f0', edge: '#c9c9c3' });
  L.card('grey', [['grey space', 34, '#e8edf2']], 0.3, 0.06, -1.05, 0.35, -0.5); L.card('grey', [['grey space', 34, '#e8edf2']], 0.3, 0.06, 1.05, 0.35, -0.5);
  L.card('mmr', [['meet-me', 32, '#ffc233']], 0.24, 0.06, -1.2, 0.32, 0.75); L.card('mmr', [['meet-me', 32, '#ffc233']], 0.24, 0.06, 1.2, 0.32, 0.75);
  L.card('staging', [['staging · dock', 30, '#8fc0ff']], 0.3, 0.06, 0.45, 0.25, 0.8);
  K.flow('pw', 0xffc233, [[[-0.75, 0.2, -0.5], [-0.65, 0.2, -0.1]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('fb', 0xff6a13, [[[-1.2, 0.15, 0.6], [-0.6, 0.15, 0.4]], [[1.2, 0.15, 0.6], [0.6, 0.15, 0.4]]], { size: 0.012, gap: 0.05, speed: 0.4 });
  K.flow('dl', 0x8fc0ff, [[[0.45, 0.15, 1.05], [0.45, 0.15, 0.8], [0.2, 0.15, 0.45]]], { size: 0.012, gap: 0.05, speed: 0.4 });
  K.pin('white', [0.3, 0.4, 0]); K.pin('grey', [-1.05, 0.45, -0.75]); K.pin('mmr', [-1.2, 0.42, 0.95]); K.pin('staging', [0.75, 0.32, 0.8]); K.pin('pipes', [0.75, 0.25, -0.6]);
  K.cam('home', [0.0, 2.2, 2.3], [0.0, 0.0, 0.05], { k: 1.0 });
  K.cam('poster', [0.4, 2.1, 2.2], [0.0, 0.0, 0.05], { k: 1.0 });
  K.cam('white', [0, 1.1, 1.3], [0, 0.1, 0], { k: 1.0 }); K.cam('grey', [0, 1.9, 1.6], [0, 0.05, -0.5], { k: 1.0 }); K.cam('mmr', [0, 1.6, 2.0], [0, 0.05, 0.6], { k: 1.0 });
  K.cam('staging', [0.5, 0.8, 1.6], [0.45, 0.1, 0.8], { k: 1.6 }); K.cam('pipes', [0.2, 1.3, 1.4], [0.1, 0.1, -0.1], { k: 1.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
