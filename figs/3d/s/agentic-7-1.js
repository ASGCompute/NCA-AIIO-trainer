// ASG-AF 7.1 · Tokenization: left a real asset (a small building and a GPU rack) on a plinth; right a ledger of blocks holding a grid of
// token tiles (fractions); a smart-contract box pays coins out to holders; a document card "rights = what the documents say".
FIG3D.def('agentic-7-1', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const AX = -1.2, AZ = -0.1; L.plinth(AX, AZ, 0.55, P, 0x9aa4b2);
  { const g = K.group(AX - 0.2, P, AZ); K.rbox('asset', 0.26, 0.42, 0.24, 0.01, { color: 0xb9c2cc, metalness: 0.3, roughness: 0.4 }, 0, 0.21, 0, g);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) K.box('asset', 0.05, 0.04, 0.004, { color: 0x2a4a6a, metalness: 0.6, roughness: 0.15 }, -0.08 + c * 0.08, 0.06 + r * 0.075, 0.121, g); }
  { const g = K.group(AX + 0.2, P, AZ); g.scale.setScalar(0.2); L.rack('asset', 0, 0, 0, { fill: 'gpu', n: 4, door: false }, g); }
  L.card('asset', [['real asset stays in the world', 28, '#e8edf2']], 0.5, 0.05, AX, P + 0.55, AZ);
  // ledger + token grid
  const TX = 0.35, TZ = -0.3; L.plinth(TX, TZ, 0.6, P, 0x5fb3ff);
  for (let i = 0; i < 4; i++) K.rbox('token', 0.14, 0.08, 0.14, 0.012, { color: 0x2a3440, metalness: 0.4, roughness: 0.4 }, TX - 0.33 + i * 0.22, P + 0.04, TZ - 0.32);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) K.rbox('fractions', 0.07, 0.02, 0.07, 0.008, { color: (r * 6 + c) % 7 === 0 ? 0xffc233 : 0x2775ca, metalness: 0.6, roughness: 0.3 }, TX - 0.22 + c * 0.09, P + 0.01, TZ - 0.1 + r * 0.09);
  L.card('token', [['token = record of a right', 30, '#5fb3ff']], 0.44, 0.05, TX, P + 0.26, TZ - 0.32);
  L.card('fractions', [['1 asset → 1,000s of shares', 28, '#ffc233']], 0.44, 0.05, TX, P + 0.15, TZ + 0.3, null, { rx: -0.6 });
  K.flow('link', 0x5fb3ff, [[[AX + 0.3, P + 0.3, AZ], [TX - 0.35, P + 0.2, TZ]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  // smart contract
  const CX = 0.2, CZ = 0.7; L.plinth(CX, CZ, 0.35, P, 0x7bd389);
  L.service('contract', 'smart contract', 0x7bd389, CX - 0.08, P, CZ, null, { w: 0.24, h: 0.16, d: 0.2 });
  for (let i = 0; i < 3; i++) L.person('contract', CX + 0.95 + i * 0.16, P, CZ - 0.1 + i * 0.08, -0.6, [0x2f6fbf, 0xe0453a, 0x7bd389][i], 0xe0b48f, null, 0.6);
  K.flow('pay', 0xffc233, [0, 1, 2].map((i) => [[CX + 0.08, P + 0.12, CZ], [CX + 0.95 + i * 0.16, P + 0.18, CZ - 0.1 + i * 0.08]]), { size: 0.014, gap: 0.05, speed: 0.45 });
  L.card('contract', [['payouts + transfer rules run themselves', 24, '#9aa4b2']], 0.56, 0.05, CX + 0.5, P + 0.05, CZ + 0.3, null, { rx: -0.8 });
  // rights doc
  const DX = -1.25, DZ = 0.75; L.plinth(DX, DZ, 0.3, P, 0xff8a3d);
  L.doc('rights', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = L.F(800, 24); c.fillText('Issuance docs', 12, 34); c.font = L.F(600, 18); ['rights: income', 'rights: info', 'nothing else'].forEach((l, i) => c.fillText(l, 12, 70 + i * 30)); }, 0.17, 0.21, DX, P, DZ, null, { ry: 0.3 });
  K.pin('asset', [AX - 0.5, P + 0.5, AZ]); K.pin('token', [TX + 0.55, P + 0.25, TZ - 0.3]); K.pin('fractions', [TX + 0.4, P + 0.1, TZ + 0.15]); K.pin('contract', [CX - 0.3, P + 0.3, CZ]); K.pin('rights', [DX - 0.25, P + 0.3, DZ]);
  K.cam('home', [0.0, 2.2, 3.3], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('poster', [0.3, 2.1, 3.2], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('asset', [AX + 0.2, 1.0, 1.6], [AX, 0.25, AZ], { k: 1.3 }); K.cam('token', [TX, 1.2, 1.2], [TX, 0.12, TZ - 0.2], { k: 1.4 }); K.cam('fractions', [TX, 1.2, 1.0], [TX, 0.1, TZ + 0.05], { k: 1.3 });
  K.cam('contract', [0.7, 1.1, 2.0], [0.7, 0.15, CZ], { k: 1.0 }); K.cam('rights', [DX + 0.2, 0.8, 1.9], [DX, 0.18, DZ], { k: 2.4 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
