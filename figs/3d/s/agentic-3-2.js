// ASG-AF 3.2 · Sandbox: model writes code (a code card) → would-be danger to your own server (red X) → glass sandbox box with a
// temp disk, timer and memory gauge and a blocked network cable → result card coming out.
FIG3D.def('agentic-3-2', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const CX = -1.45, CZ = -0.1, SX = -0.4, SZ = 0.65, BX = 0.3, BZ = -0.2, RX = 1.5, RZ = 0.0;
  L.plinth(CX, CZ, 0.38, P, 0xb48cff); L.plinth(SX, SZ, 0.34, P, 0xe0453a); L.plinth(BX, BZ, 0.62, P, 0x5fb3ff); L.plinth(RX, RZ, 0.36, P, 0x7bd389);
  L.agent('code', CX - 0.15, P, CZ, null, 0x6a35e8, 0.06);
  L.screen('code', (c, W, H) => { c.font = F(600, 24); [['import pandas as pd', '#5fb3ff'], ['df = pd.read_csv(f)', '#e8edf2'], ['print(df.sum())', '#e8edf2'], ['# ??? hidden hint', '#ff7a6a']].forEach(([l, col], i) => { c.fillStyle = col; c.fillText(l, 18, 44 + i * 40); }); }, 0.28, 0.18, CX + 0.13, P, CZ, null, { ry: -0.3, stand: 0.08 });
  // own server with red X
  L.service('server', 'your server', 0x9aa4b2, SX, P, SZ, null, { w: 0.26, h: 0.16, d: 0.22 });
  const xm = K.mat({ color: 0xe0453a, emissive: 0xe0453a, emissiveIntensity: 0.5 }, 'server'); xm.userData.keep = true;
  [0.7, -0.7].forEach((r) => { const b = K.box('server', 0.3, 0.025, 0.01, xm, SX, P + 0.32, SZ + 0.14); b.rotation.z = r; });
  // glass sandbox
  const gm = K.mat({ color: 0xbfe3ff, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.18 }, 'sandbox');
  K.box('sandbox', 0.62, 0.36, 0.5, gm, BX, P + 0.18, BZ);
  const em = K.mat({ color: 0x5fb3ff, emissive: 0x5fb3ff, emissiveIntensity: 0.5 }, 'sandbox'); em.userData.keep = true;
  [[0.31, 0.25], [-0.31, 0.25], [0.31, -0.25], [-0.31, -0.25]].forEach(([dx, dz]) => K.box('sandbox', 0.008, 0.36, 0.008, em, BX + dx, P + 0.18, BZ + dz));
  K.rbox('sandbox', 0.16, 0.03, 0.12, 0.006, { color: 0x3a3f46, metalness: 0.5, roughness: 0.4 }, BX - 0.15, P + 0.02, BZ);
  L.card('sandbox', [['temp disk', 34, '#9aa4b2']], 0.16, 0.045, BX - 0.15, P + 0.08, BZ + 0.07);
  L.card('sandbox', [['⏱ 30 s', 40, '#ffc233'], ['RAM 512 MB', 32, '#9aa4b2']], 0.18, 0.1, BX + 0.13, P + 0.12, BZ + 0.05);
  L.card('sandbox', [['sandbox', 46, '#5fb3ff']], 0.2, 0.06, BX, P + 0.44, BZ);
  // blocked network cable
  K.tube('net', [[BX + 0.31, P + 0.25, BZ - 0.1], [BX + 0.55, P + 0.3, BZ - 0.3], [BX + 0.75, P + 0.25, BZ - 0.45]], 0.008, { color: 0x9aa4b2, roughness: 0.5 });
  const nm = K.mat({ color: 0xe0453a, roughness: 0.4 }, 'net'); K.cyl('net', 0.045, 0.012, nm, BX + 0.55, P + 0.3, BZ - 0.3, null, 'z', null, 24);
  L.card('net', [['internet ✗', 38, '#ff7a6a']], 0.2, 0.05, BX + 0.62, P + 0.42, BZ - 0.35);
  // result
  L.card('result', [['result ✓', 50, '#7bd389'], ['sum = 1 284', 36, '#e8edf2']], 0.26, 0.12, RX, P + 0.2, RZ, null, { rx: -0.3 });
  K.flow('run', 0xb48cff, [[[CX + 0.2, P + 0.2, CZ], [BX - 0.3, P + 0.2, BZ + 0.05]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.flow('back', 0x7bd389, [[[BX + 0.3, P + 0.15, BZ + 0.1], [RX - 0.15, P + 0.18, RZ]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.pin('code', [CX - 0.25, P + 0.38, CZ]); K.pin('server', [SX - 0.25, P + 0.35, SZ]); K.pin('sandbox', [BX - 0.35, P + 0.45, BZ]); K.pin('net', [BX + 0.85, P + 0.4, BZ - 0.4]); K.pin('result', [RX + 0.2, P + 0.35, RZ]);
  K.cam('home', [0.0, 2.2, 3.3], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('poster', [0.3, 2.1, 3.2], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('code', [CX + 0.2, 0.9, 1.4], [CX, 0.18, CZ], { k: 1.8 }); K.cam('server', [SX, 0.9, 2.0], [SX, 0.18, SZ], { k: 2.0 });
  K.cam('sandbox', [BX, 1.1, 1.5], [BX, 0.2, BZ], { k: 1.4 }); K.cam('net', [BX + 0.5, 1.0, 1.0], [BX + 0.55, 0.3, BZ - 0.3], { k: 2.4 }); K.cam('result', [RX - 0.3, 0.9, 1.5], [RX - 0.2, 0.18, RZ], { k: 2.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
