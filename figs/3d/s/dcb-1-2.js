// DC-BUILD 1.2 · 2N: two mirrored power paths A (back) and B (front), each transformer → UPS (+N+1 module) → PDU, meeting only at a
// dual-corded rack row; an STS box feeding a single-corded server.
FIG3D.def('dcb-1-2', (K) => {
  const L = K.L, S = 0.14;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 3.2, 0.04, 1.8, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const path = (part, z, col, spare) => { const g = K.group(-0.6, 0.04, z); g.scale.setScalar(S);
    L.transformer(part, -6.5, 0, 0, 1.1, g); L.cabinets(part, -3.6, 0, 0, 2, 'ups', { w: 0.6, h: 1.9, d: 0.8 }, g); L.cabinets(part, -2.0, 0, 0, 2, 'batt', { w: 0.6, h: 1.9, d: 0.8 }, g);
    if (spare) L.cabinets('spare', -4.6, 0, 0, 1, 'ups', { w: 0.6, h: 1.9, d: 0.8, base: '#cfe6d4' }, g);
    L.cabinets(part, 0.2, 0, 0, 1, 'swg', { w: 0.6, h: 1.9, d: 0.7 }, g);
    return g; };
  path('a', -0.55, 0xe0453a, true); path('b', 0.55, 0x2f6fbf, false);
  const RX = 1.1; for (let i = 0; i < 3; i++) { const g = K.group(RX, 0.04, -0.3 + i * 0.3); g.scale.setScalar(S); L.rack('rack', 0, 0, 0, { fill: 'gpu', n: 4, door: true, ry: -Math.PI / 2 }, g); }
  { const g = K.group(RX + 0.05, 0.04, 0.75); g.scale.setScalar(S); L.cabinets('sts', 0, 0, 0, 1, 'swg', { w: 0.6, h: 1.2, d: 0.6, base: '#f0d9a8' }, g); L.rack('sts', 1.0, 0, 0, { fill: 'servers', door: false, ry: -Math.PI / 2 }, g); }
  K.flow('a', 0xe0453a, [[[-1.5, 0.35, -0.55], [0.6, 0.35, -0.55], [RX - 0.1, 0.35, -0.3], [RX - 0.1, 0.32, 0.3]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.flow('b', 0x2f6fbf, [[[-1.5, 0.3, 0.55], [0.6, 0.3, 0.55], [RX - 0.12, 0.3, 0.3], [RX - 0.12, 0.28, -0.3]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.flow('spare', 0x7bd389, [[[-1.25, 0.32, -0.45], [-1.05, 0.32, -0.45]]], { size: 0.012, gap: 0.04, speed: 0.3 });
  K.flow('sts', 0xffc233, [[[0.65, 0.2, -0.45], [RX - 0.05, 0.2, 0.7]], [[0.65, 0.18, 0.55], [RX - 0.05, 0.18, 0.75]]], { size: 0.012, gap: 0.05, speed: 0.35 });
  L.card('a', [['path A · 100 %', 30, '#ff7a6a']], 0.26, 0.05, -0.6, 0.42, -0.55); L.card('b', [['path B · 100 %', 30, '#8fc0ff']], 0.26, 0.05, -0.6, 0.42, 0.55);
  L.card('rack', [['2 PSUs per server', 28, '#e8edf2']], 0.3, 0.05, RX, 0.42, 0); L.card('sts', [['STS → 1-PSU', 26, '#ffc233']], 0.22, 0.05, RX + 0.1, 0.27, 0.75);
  L.card('spare', [['N+1', 34, '#7bd389']], 0.1, 0.05, -1.25, 0.38, -0.55);
  K.pin('a', [-1.35, 0.45, -0.55]); K.pin('b', [-1.35, 0.45, 0.55]); K.pin('rack', [RX + 0.25, 0.45, 0]); K.pin('spare', [-1.25, 0.5, -0.45]); K.pin('sts', [RX + 0.3, 0.3, 0.75]);
  K.cam('home', [0.3, 1.9, 2.6], [0.0, 0.15, 0.0], { k: 1.0 });
  K.cam('poster', [0.5, 1.8, 2.5], [0.0, 0.15, 0.0], { k: 1.0 });
  K.cam('a', [-0.3, 1.0, 0.6], [-0.3, 0.15, -0.55], { k: 1.0 }); K.cam('b', [-0.3, 1.0, 1.7], [-0.3, 0.15, 0.55], { k: 1.0 }); K.cam('rack', [RX + 0.6, 0.9, 1.1], [RX, 0.18, 0], { k: 1.4 });
  K.cam('spare', [-1.0, 0.8, 0.4], [-1.1, 0.18, -0.55], { k: 2.2 }); K.cam('sts', [RX + 0.4, 0.7, 1.5], [RX + 0.1, 0.12, 0.75], { k: 2.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
