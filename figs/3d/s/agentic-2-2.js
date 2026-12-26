// ASG-AF 2.2 · Transports and OAuth: left a laptop running a local server (stdio pipe), right a remote server rack reached over a link
// (HTTP); front an OAuth consent screen ("Allow access?"), a token key travelling with each request, and an API-key card.
FIG3D.def('agentic-2-2', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const LX = -1.2, LZ = -0.3, RX = 1.2, RZ = -0.3, HX = 0, HZ = -0.5;
  L.plinth(LX, LZ, 0.5, P, 0xffc233); L.plinth(RX, RZ, 0.5, P, 0x5fb3ff); L.plinth(HX, HZ, 0.34, P, 0xb48cff);
  // host
  L.agent('hostx', HX, P, HZ, null, 0x6a35e8, 0.07); L.card('hostx', [['host', 44, '#b48cff']], 0.14, 0.05, HX, P + 0.36, HZ);
  // local: laptop with a terminal and a small server process
  { const G = K.group(LX, P, LZ); G.rotation.y = 0.3; const bm = K.mat({ color: 0x9aa0a7, metalness: 0.8, roughness: 0.3 }, 'stdio');
    K.rbox('stdio', 0.36, 0.014, 0.24, 0.004, bm, 0, 0.007, 0.05, G);
    const t = K.tex((c, W, H) => { c.fillStyle = '#0d1014'; c.fillRect(0, 0, W, H); c.font = F(600, 24); [['$ mcp-server', '#ffc233'], ['stdin  → {call}', '#9aa4b2'], ['stdout ← {result}', '#7bd389']].forEach(([l, col], i) => { c.fillStyle = col; c.fillText(l, 18, 50 + i * 44); }); }, 384, 240);
    const lid = K.group(0, 0.014, -0.07, G); lid.rotation.x = -0.25; K.box('stdio', 0.36, 0.23, 0.006, [bm, bm, bm, bm, K.mat({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.35, emissiveMap: t }, 'stdio', { map: t }), bm], 0, 0.115, 0, lid);
    L.card('stdio', [['local · stdio', 40, '#ffc233']], 0.3, 0.06, 0, 0.36, -0.05, G); }
  // remote: rack with a link
  { const g = K.group(RX + 0.05, P, RZ - 0.05); g.scale.setScalar(0.18); L.rack('http', 0, 0, 0, { fill: 'servers', door: false }, g);
    L.card('http', [['remote · HTTP', 40, '#5fb3ff'], ['https://…/mcp', 34, '#9aa4b2']], 0.34, 0.11, RX - 0.05, P + 0.5, RZ + 0.1); }
  K.flow('loc', 0xffc233, [[[HX - 0.1, P + 0.15, HZ], [LX + 0.2, P + 0.15, LZ]], [[LX + 0.2, P + 0.1, LZ + 0.06], [HX - 0.1, P + 0.1, HZ + 0.06]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('rem', 0x5fb3ff, [[[HX + 0.1, P + 0.15, HZ], [RX - 0.15, P + 0.2, RZ]], [[RX - 0.15, P + 0.12, RZ + 0.06], [HX + 0.1, P + 0.1, HZ + 0.06]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  // consent screen + person
  const CX = -0.45, CZ = 0.6; L.plinth(CX, CZ, 0.4, P, 0x7bd389);
  L.person('consent', CX - 0.2, P, CZ + 0.05, 0.5, 0x2f6fbf, 0xe0b48f);
  L.screen('consent', (c, W, H) => { c.fillStyle = '#e8edf2'; c.font = F(800, 30); c.fillText('Allow access?', 24, 56); c.fillStyle = '#9aa4b2'; c.font = F(600, 22); c.fillText('host wants to use your', 24, 96); c.fillText('account on this server', 24, 124);
    L.rr(c, 24, 160, 150, 50, 12, '#2a3240'); L.rr(c, 200, 160, 150, 50, 12, '#2f9e5b'); c.fillStyle = '#e8edf2'; c.font = F(700, 24); c.fillText('Deny', 66, 194); c.fillStyle = '#fff'; c.fillText('Allow', 238, 194); }, 0.34, 0.22, CX + 0.1, P, CZ, null, { ry: -0.2, stand: 0.1 });
  // token: a key travelling to the server
  const TX = 0.55, TZ = 0.6; L.plinth(TX, TZ, 0.36, P, 0xff8a3d);
  { const g = K.group(TX - 0.05, P + 0.18, TZ); g.rotation.z = 0.4; const km = K.mat({ color: 0xffc233, metalness: 0.9, roughness: 0.25 }, 'token');
    const ring = new K.THREE.Mesh(new K.THREE.TorusGeometry(0.045, 0.014, 12, 32), km); ring.userData.part = 'token'; g.add(ring); K.box('token', 0.14, 0.02, 0.014, km, 0.1, 0, 0, g); K.box('token', 0.02, 0.04, 0.014, km, 0.15, -0.025, 0, g);
    L.card('token', [['access token', 40, '#ffc233']], 0.26, 0.06, TX, P + 0.36, TZ); }
  K.flow('auth', 0x7bd389, [[[CX + 0.15, P + 0.3, CZ - 0.05], [HX - 0.05, P + 0.25, HZ + 0.2]]], { size: 0.014, gap: 0.05, speed: 0.35 });
  K.flow('tok', 0xffc233, [[[HX + 0.08, P + 0.25, HZ + 0.15], [TX - 0.1, P + 0.25, TZ - 0.1], [RX - 0.2, P + 0.3, RZ + 0.2]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  // API key card
  const KX = 1.4, KZ = 0.55; L.plinth(KX, KZ, 0.3, P, 0x9aa4b2);
  L.card('apikey', [['Authorization:', 34, '#9aa4b2'], ['Bearer sk-•••', 40, '#e8edf2']], 0.32, 0.12, KX, P + 0.12, KZ, null, { rx: -0.6 });
  K.pin('stdio', [LX - 0.3, P + 0.4, LZ]); K.pin('http', [RX + 0.3, P + 0.55, RZ]); K.pin('consent', [CX - 0.35, P + 0.4, CZ]); K.pin('token', [TX + 0.2, P + 0.45, TZ]); K.pin('apikey', [KX + 0.2, P + 0.3, KZ]);
  K.cam('home', [0.0, 2.3, 3.5], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('poster', [0.3, 2.2, 3.4], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('stdio', [-0.8, 1.0, 1.4], [(LX + HX) / 2, 0.2, (LZ + HZ) / 2], { k: 1.3 }); K.cam('http', [0.8, 1.0, 1.4], [(RX + HX) / 2, 0.2, (RZ + HZ) / 2], { k: 1.3 });
  K.cam('consent', [CX, 1.0, 2.1], [CX, 0.2, CZ], { k: 1.8 }); K.cam('token', [0.6, 1.1, 2.0], [0.45, 0.2, 0.3], { k: 3.0 }); K.cam('apikey', [KX, 1.0, 2.0], [KX, 0.15, KZ], { k: 2.2 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
