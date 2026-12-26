// ASG-AF 7.4 · An example of public rules (LEAD law, 2023): a path of five stations left to right: the law book, the CNAD supervisor
// building, the issuer's DIR document, an independent certifier's stamp, and the offering (public / private) gate.
FIG3D.def('agentic-7-4', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const S = [[-1.45, -0.2], [-0.7, 0.25], [0.0, -0.2], [0.7, 0.25], [1.45, -0.2]], cols = [0x9aa4b2, 0x5fb3ff, 0xffc233, 0xb48cff, 0x7bd389];
  S.forEach(([x, z], i) => L.plinth(x, z, 0.32, P, cols[i]));
  // law book
  { const [x, z] = S[0]; const g = K.group(x, P, z); K.rbox('law', 0.24, 0.05, 0.18, 0.01, { color: 0x5a2a2a, roughness: 0.6 }, 0, 0.025, 0, g); K.box('law', 0.22, 0.04, 0.17, { color: 0xf3efe2, roughness: 0.8 }, 0.005, 0.025, 0, g);
    L.card('law', [['LEAD · 2023', 36, '#e8edf2'], ['public law', 26, '#9aa4b2']], 0.26, 0.09, x, P + 0.25, z); }
  // CNAD building with columns
  { const [x, z] = S[1]; const g = K.group(x, P, z); K.rbox('cnad', 0.3, 0.03, 0.2, 0.005, { color: 0xd8dde2, roughness: 0.5 }, 0, 0.015, 0, g);
    for (let i = 0; i < 5; i++) K.cyl('cnad', 0.014, 0.14, { color: 0xeef1f4, roughness: 0.4 }, -0.12 + i * 0.06, 0.1, 0.06, g, null, null, 14);
    K.rbox('cnad', 0.32, 0.03, 0.22, 0.005, { color: 0xd8dde2, roughness: 0.5 }, 0, 0.185, 0, g); K.box('cnad', 0.26, 0.12, 0.14, { color: 0xb9c2cc, roughness: 0.5 }, 0, 0.1, -0.02, g);
    L.card('cnad', [['CNAD · supervisor', 30, '#5fb3ff'], ['registers issuers', 24, '#9aa4b2']], 0.3, 0.09, x, P + 0.33, z); }
  // DIR doc
  { const [x, z] = S[2]; L.doc('dir', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = L.F(800, 26); c.fillText('DIR', 14, 34); c.font = L.F(600, 16); ['issuer', 'token rights', 'use of money', 'risks · financials', 'contract · custody'].forEach((l, i) => c.fillText('• ' + l, 14, 62 + i * 24)); }, 0.17, 0.22, x, P, z, null, { ry: 0.1 });
    L.card('dir', [['like a prospectus', 28, '#ffc233']], 0.28, 0.05, x, P + 0.38, z); }
  // certifier stamp
  { const [x, z] = S[3]; const g = K.group(x, P, z); K.cyl('certifier', 0.05, 0.06, { color: 0x3a3f46, metalness: 0.4, roughness: 0.4 }, 0, 0.03, 0, g, null, null, 24); K.cyl('certifier', 0.018, 0.1, { color: 0x6b4a2b, roughness: 0.6 }, 0, 0.11, 0, g, null, null, 14); K.cyl('certifier', 0.03, 0.02, { color: 0x6b4a2b, roughness: 0.6 }, 0, 0.17, 0, g, null, null, 16);
    L.card('certifier', [['✓ reviewed', 34, '#b48cff']], 0.2, 0.05, x + 0.12, P + 0.04, z + 0.12, null, { rx: -1.2 });
    L.card('certifier', [['independent certifier', 26, '#e8edf2']], 0.32, 0.05, x, P + 0.3, z); }
  // offering gate
  { const [x, z] = S[4]; const g = K.group(x, P, z); for (const dx of [-0.12, 0.12]) K.rbox('offering', 0.03, 0.22, 0.03, 0.006, { color: 0x7bd389, metalness: 0.4, roughness: 0.35 }, dx, 0.11, 0, g);
    K.rbox('offering', 0.28, 0.03, 0.03, 0.006, { color: 0x7bd389, metalness: 0.4, roughness: 0.35 }, 0, 0.23, 0, g);
    L.card('offering', [['public: more disclosure', 24, '#e8edf2'], ['private: qualified investors', 24, '#9aa4b2']], 0.4, 0.09, x, P + 0.36, z); }
  K.flow('path', 0xffc233, [S.map(([x, z]) => [x, P + 0.12, z + 0.2])], { size: 0.016, gap: 0.06, speed: 0.4 });
  const ids = ['law', 'cnad', 'dir', 'certifier', 'offering'];
  ids.forEach((id, i) => K.pin(id, [S[i][0], P + 0.5, S[i][1]]));
  K.cam('home', [0.0, 1.9, 3.0], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 1.8, 2.9], [0.0, 0.2, 0.0], { k: 1.0 });
  ids.forEach((id, i) => K.cam(id, [S[i][0] + 0.15, 0.8, S[i][1] + 1.3], [S[i][0], 0.18, S[i][1]], { k: 1.6 }));
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
