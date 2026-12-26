// DC-AI 4.2 · Optics and cabling: a pile of pluggable transceivers with their own power draw; a switch with co-packaged optics (fibres straight
// from the package); a yellow fibre tray kept apart from the busway and the coolant pipes; network racks placed in the middle of the row to keep links short.
FIG3D.def('dcai-4-2', (K) => {
  const L = K.L, S = 0.12;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = [[-1.1, 0.35], [-0.45, 0.45]]; L.plinth(P[0][0], P[0][1], 0.3, 0.05, 0x5fb3ff); L.plinth(P[1][0], P[1][1], 0.3, 0.05, 0x7bd389);
  // transceivers
  for (let i = 0; i < 12; i++) { const x = P[0][0] - 0.12 + (i % 4) * 0.08, z = P[0][1] - 0.06 + Math.floor(i / 4) * 0.06; K.rbox('xcvr', 0.05, 0.016, 0.022, 0.003, { color: 0xc0c5cc, metalness: 0.85, roughness: 0.3 }, x, 0.06 + (i % 3) * 0.002, z); K.box('xcvr', 0.012, 0.008, 0.024, { color: 0x2f6fbf }, x + 0.028, 0.06, z); }
  // CPO switch: open lid, package in centre, fibres
  { const [x, z] = P[1]; K.rbox('cpo', 0.36, 0.03, 0.26, 0.006, { color: 0x2a2e34, metalness: 0.6 }, x, 0.07, z); K.rbox('cpo', 0.09, 0.012, 0.09, 0.004, { color: 0x1b3a2a }, x, 0.09, z); K.rbox('cpo', 0.06, 0.006, 0.06, 0.002, { color: 0x9aa4b2, metalness: 0.9 }, x, 0.098, z);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; K.rbox('cpo', 0.014, 0.004, 0.01, 0.001, { color: 0x111 }, x + Math.cos(a) * 0.055, 0.095, z + Math.sin(a) * 0.055); K.tube('cpo', [[x + Math.cos(a) * 0.06, 0.097, z + Math.sin(a) * 0.06], [x - 0.14 + i * 0.04, 0.097, z + 0.125]], 0.0025, { color: 0xf2c400, emissive: 0x332a00 }, null, { straight: true }); K.rbox('cpo', 0.02, 0.012, 0.012, 0.002, { color: 0x3a8fd6 }, x - 0.14 + i * 0.04, 0.09, z + 0.128); } }
  // hall row
  const xs = []; for (let i = 0; i < 9; i++) xs.push(0.0 + i * 0.09);
  xs.forEach((x, i) => { const g = K.group(x, 0.0, -0.25); g.scale.setScalar(S); L.rack(i === 4 ? 'place' : 'row', 0, 0, 0, { fill: i === 4 ? 'servers' : 'gpu', n: 5, frame: 'black' }, g); });
  K.rbox('place', 0.09, 0.006, 0.17, 0.003, { color: 0x3fc1c9, emissive: 0x0a3030 }, xs[4], 0.005, -0.25);
  const TX = xs[0] - 0.05, TL = xs[8] - xs[0] + 0.1, CX = (xs[0] + xs[8]) / 2;
  K.rbox('tray', TL, 0.012, 0.05, 0.003, { color: 0xf2c400, roughness: 0.5 }, CX, 0.36, -0.25);
  K.rbox('tray', TL, 0.03, 0.04, 0.004, { color: 0x6a7580, metalness: 0.7 }, CX, 0.42, -0.33); K.cyl('tray', 0.012, TL, { color: 0x3a8fd6, metalness: 0.4 }, CX, 0.3, -0.38, null, 'x', null, 12); K.cyl('tray', 0.012, TL, { color: 0xd6453a, metalness: 0.4 }, CX, 0.3, -0.41, null, 'x', null, 12);
  K.flow('fiber', 0xf2c400, [[[TX, 0.375, -0.25], [TX + TL, 0.375, -0.25]]], { size: 0.01, gap: 0.04, speed: 0.4 });
  K.flow('short', 0x3fc1c9, [[[xs[4], 0.32, -0.2], [xs[0], 0.37, -0.22]], [[xs[4], 0.32, -0.2], [xs[8], 0.37, -0.22]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('xcvr', 'each optic draws watts', '#8fc0ff', P[0][0], 0.24, P[0][1]); C('cpo', 'CPO · optics in the package', '#7bd389', P[1][0], 0.28, P[1][1]);
  C('tray', 'fibre apart from power and pipes', '#f2c400', CX, 0.53, -0.3); C('place', 'network in mid-row', '#3fc1c9', xs[4], 0.12, -0.05);
  K.pin('xcvr', [P[0][0] - 0.26, 0.28, P[0][1]]); K.pin('cpo', [P[1][0] - 0.28, 0.32, P[1][1]]); K.pin('tray', [xs[0] - 0.1, 0.57, -0.3]); K.pin('place', [xs[4], 0.24, -0.1]);
  K.cam('home', [-0.1, 1.4, 2.2], [-0.15, 0.2, 0.0], { k: 1.0 });
  K.cam('poster', [-0.1, 1.3, 2.1], [-0.3, 0.2, 0.0], { k: 0.96 });
  for (const k of ['xcvr', 'cpo', 'tray']) K.cam(k, [0.3, 0.7, 1.3], [0, 0, 0], { k: 1.3 }); K.cam('place', [0.3, 0.8, 1.3], [0, 0, 0], { k: 2.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
