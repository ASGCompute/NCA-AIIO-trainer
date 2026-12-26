// ASG-CF 6.3 · Lead time and TCO: a back row of plinths along a timeline (factory build, truck, install and test, live), a TCO tower of
// stacked cost blocks, and a 3D chart of a falling price per GPU-hour over four years with the residual value. Illustrative numbers.
FIG3D.def('asgf-6-3', (K) => {
  const L = K.L, THREE = K.THREE, rr = L.rr;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05, ZB = -0.6;
  const XS = [-1.65, -0.55, 0.55, 1.65];

  // timeline under the back row
  K.rbox('lead', 3.9, 0.02, 0.08, 0.01, { color: 0x2a3038, roughness: 0.6 }, 0, 0.01, ZB + 0.62);
  for (let i = 0; i <= 16; i++) K.box('lead', 0.008, 0.012, 0.09, { color: i % 4 ? 0x6b737b : 0xffc233 }, -1.9 + i * (3.8 / 16), 0.026, ZB + 0.62);
  L.card('lead', [['weeks → months', 54, '#ffc233']], 0.42, 0.08, 0, 0.12, ZB + 0.68, null, { rx: -0.5 });

  // 1 · factory: building and nodes on a line
  L.plinth(XS[0], ZB, 0.48, P, 0xff6a13);
  L.building('order', XS[0] - 0.08, ZB - 0.12, 0.5, 0.26, 0.2, { roof: false });
  K.box('order', 0.6, 0.02, 0.1, { color: 0x3a3f46, metalness: 0.5, roughness: 0.4 }, XS[0], P + 0.06, ZB + 0.2);
  for (let i = 0; i < 4; i++) L.gpuServer('order', XS[0] - 0.22 + i * 0.15, P + 0.07, ZB + 0.2, { w: 0.12, d: 0.09, u: 3 });
  // 2 · truck
  L.plinth(XS[1], ZB, 0.48, P, 0xffc233);
  { const G = K.group(XS[1], P, ZB); G.rotation.y = -0.3;
    K.rbox('ship', 0.5, 0.24, 0.22, 0.015, { color: 0xe8eaec, metalness: 0.3, roughness: 0.5 }, -0.05, 0.17, 0, G);
    K.rbox('ship', 0.14, 0.17, 0.2, 0.025, { color: 0xff6a13, metalness: 0.3, roughness: 0.45 }, 0.28, 0.135, 0, G);
    K.box('ship', 0.02, 0.07, 0.17, { color: 0x1b2430, metalness: 0.6, roughness: 0.2 }, 0.35, 0.17, 0, G);
    for (const x of [-0.2, 0.05, 0.28]) for (const z of [-0.11, 0.11]) K.cyl('ship', 0.045, 0.03, 'black', x, 0.045, z, G, 'z', null, 20);
    L.card('ship', [['GPU', 70, '#2a2d31']], 0.16, 0.08, -0.05, 0.19, 0.112, G, { bg: '#e8eaec', edge: '#e8eaec' }); }
  // 3 · install and test
  L.plinth(XS[2], ZB, 0.48, P, 0x5fb3ff);
  for (let i = 0; i < 2; i++) { const g = K.group(XS[2] - 0.2 + i * 0.2, P, ZB - 0.05); g.scale.setScalar(0.33); L.rack('install', 0, 0, 0, { fill: 'gpu', n: i ? 2 : 4, door: false }, g); }
  { const G = K.group(XS[2] + 0.25, P, ZB + 0.15); G.rotation.y = -0.4;
    const t = K.tex((c, W, H) => { c.fillStyle = '#0b0d10'; c.fillRect(0, 0, W, H); c.font = '600 26px monospace'; c.fillStyle = '#7fd67f'; c.fillText('$ burn-in test', 14, 36); for (let i = 0; i < 6; i++) { c.fillStyle = '#9aa4b2'; c.fillText(`node ${i + 1}`, 14, 80 + i * 32); c.fillStyle = i < 4 ? '#7bd389' : '#ffc233'; c.fillText(i < 4 ? 'PASS' : '....', 180, 80 + i * 32); } }, 320, 280);
    K.cyl('install', 0.01, 0.2, 'steel', 0, 0.1, 0, G, null, null, 8);
    K.box('install', 0.2, 0.17, 0.01, K.mat({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.4, emissiveMap: t }, 'install', { map: t }), 0, 0.28, 0, G); }
  // 4 · live
  L.plinth(XS[3], ZB, 0.48, P, 0x7bd389);
  for (let i = 0; i < 3; i++) { const g = K.group(XS[3] - 0.2 + i * 0.2, P, ZB - 0.05); g.scale.setScalar(0.33); L.rack('lead', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, g); }
  L.card('lead', [['LIVE ✓', 70, '#7bd389']], 0.22, 0.08, XS[3], P + 0.8, ZB);
  K.flow('path', 0xffc233, [[[XS[0] + 0.3, P + 0.25, ZB + 0.2], [XS[1], P + 0.45, ZB + 0.1], [XS[2], P + 0.45, ZB + 0.1], [XS[3] - 0.25, P + 0.4, ZB + 0.1]]], { size: 0.018, gap: 0.08, speed: 0.35 });

  // ---------- TCO tower ----------
  const TX = -0.75, TZ = 0.85;
  L.plinth(TX, TZ, 0.5, P, 0xff6a13);
  const parts = [['hardware', 0.34, 0xff6a13], ['power', 0.12, 0xffc233], ['staff 24/7', 0.1, 0x5fb3ff], ['spares', 0.06, 0x9aa4b2], ['network · optics', 0.07, 0x7b8bd8], ['idle before launch', 0.05, 0xd8452f]];
  let y = P;
  parts.forEach(([lab, h, col]) => { K.rbox('tco', 0.32, h - 0.006, 0.32, 0.012, { color: col, roughness: 0.45, metalness: 0.1 }, TX, y + h / 2, TZ); L.card('tco', [[lab, lab.length > 12 ? 38 : 50, '#e8edf2']], 0.3, 0.055, TX + 0.36, y + h / 2, TZ + 0.1); y += h; });
  L.card('tco', [['TCO', 90, '#ff8a3d']], 0.2, 0.09, TX, y + 0.09, TZ);

  // ---------- falling price per hour, residual value ----------
  const GX = 0.95, GZ = 0.85;
  L.plinth(GX, GZ, 0.55, P, 0x9aa4b2);
  { const G = K.group(GX - 0.38, P, GZ);
    K.box('residual', 0.76, 0.006, 0.006, { color: 0x9aa4b2 }, 0.38, 0.01, 0, G); K.box('residual', 0.006, 0.5, 0.006, { color: 0x9aa4b2 }, 0, 0.26, 0, G);
    const v = [1.0, 0.72, 0.5, 0.34, 0.24];
    const pts = v.map((k, i) => [i * 0.18, 0.04 + k * 0.42, 0]);
    K.tube('residual', pts, 0.012, { color: 0xffc233, roughness: 0.4, emissive: 0xffc233, emissiveIntensity: 0.2 }, G, { seg: 60 });
    pts.forEach((p, i) => { K.cyl('residual', 0.02, 0.02, { color: 0xffc233, roughness: 0.4 }, p[0], p[1], 0.01, G, 'z', null, 16); L.card('residual', [[`${i}y`, 60, '#9aa4b2']], 0.07, 0.045, p[0], -0.0 + 0.04, 0.05, G); });
    const ghost = K.mat({ color: 0x7bd389, transparent: true, opacity: 0.45, roughness: 0.3 }, 'residual');
    K.rbox('residual', 0.1, 0.12, 0.1, 0.01, ghost, 0.72, 0.07, 0.12, G);
    L.card('residual', [['residual', 46, '#7bd389']], 0.2, 0.06, 0.72, 0.2, 0.18, G);
    L.card('residual', [['$ / GPU-hour', 46, '#ffc233']], 0.26, 0.06, 0.14, 0.56, 0, G); }

  K.pin('order', [XS[0], P + 0.55, ZB]); K.pin('ship', [XS[1], P + 0.5, ZB]); K.pin('install', [XS[2], P + 0.85, ZB]);
  K.pin('lead', [XS[3], P + 0.98, ZB]); K.pin('tco', [TX, y + 0.24, TZ]); K.pin('residual', [GX, P + 0.75, GZ]);
  K.cam('home', [0.0, 3.0, 4.4], [0.0, 0.3, 0.15], { k: 1.05 });
  K.cam('poster', [0.3, 2.9, 4.3], [0.0, 0.3, 0.15], { k: 1.05 });
  XS.forEach((x, i) => K.cam(['order', 'ship', 'install', 'livecam'][i], [x + 0.2, 1.3, ZB + 1.6], [x, 0.3, ZB], { k: 1.35 }));
  K.cam('lead', [0.2, 2.0, 2.6], [0, 0.3, ZB + 0.2], { k: 1.0 });
  K.cam('tco', [-0.3, 1.3, 2.4], [TX + 0.15, 0.4, TZ], { k: 1.35 });
  K.cam('residual', [1.2, 1.2, 2.5], [GX, 0.35, GZ], { k: 1.35 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, { cam: 'home' }] };
});
