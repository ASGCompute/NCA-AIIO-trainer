// ASG-AF 5.1 · Why cards don't fit agents: left a card checkout (person, form with SMS code, a $0.02 payment eaten by a $0.30 fee,
// a calendar "2–3 days"); right the agent's needs card and two paths: an agent card token with limits, and USDC inside an HTTP request.
FIG3D.def('agentic-5-1', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const PX = -1.5, PZ = -0.15, FX = -0.65, FZ = -0.45, SX = -0.9, SZ = 0.6, NX = 0.55, NZ = -0.25, TX = 1.45, TZ = 0.4;
  L.plinth(PX, PZ, 0.4, P, 0x9aa4b2); L.plinth(FX, FZ, 0.32, P, 0xe0453a); L.plinth(SX, SZ, 0.3, P, 0xff8a3d); L.plinth(NX, NZ, 0.4, P, 0xb48cff); L.plinth(TX, TZ, 0.55, P, 0x7bd389);
  L.person('person', PX - 0.18, P, PZ + 0.05, 0.5, 0x3a3f46, 0xb07a52);
  L.screen('person', (c, W, H) => { c.fillStyle = '#e8edf2'; c.font = F(800, 26); c.fillText('Checkout', 20, 40); ['Name', 'Address', 'Card 4242 …', 'SMS code: ____'].forEach((l, i) => { L.rr(c, 20, 58 + i * 44, W - 40, 34, 8, i === 3 ? '#3a2a1a' : '#1e2630'); c.fillStyle = i === 3 ? '#ffc233' : '#9aa4b2'; c.font = F(600, 20); c.fillText(l, 32, 82 + i * 44); }); }, 0.28, 0.25, PX + 0.12, P, PZ - 0.05, null, { ry: -0.2, stand: 0.06 });
  L.card('fee', [['pay $0.02', 40, '#e8edf2'], ['fee $0.30 ✗', 44, '#ff7a6a']], 0.26, 0.12, FX, P + 0.25, FZ);
  L.coins('fee', 1, FX - 0.12, P, FZ + 0.12, null, 0xc9a46a);
  L.card('slow', [['settles in 2–3 days', 34, '#ff8a3d']], 0.3, 0.06, SX, P + 0.25, SZ);
  { const g = K.group(SX, P, SZ - 0.05); K.box('slow', 0.16, 0.13, 0.01, { color: 0xf5f3ec, roughness: 0.7 }, 0, 0.1, 0, g); K.box('slow', 0.16, 0.03, 0.012, { color: 0xe0453a, roughness: 0.5 }, 0, 0.15, 0, g); }
  L.agent('needs', NX - 0.15, P, NZ, null, 0x6a35e8, 0.07);
  L.card('needs', [['cents per call', 32, '#e8edf2'], ['instant · no sign-up', 30, '#9aa4b2'], ['any country', 30, '#9aa4b2']], 0.28, 0.15, NX + 0.15, P + 0.25, NZ, null, { ry: -0.3 });
  // two paths
  { const g = K.group(TX - 0.22, P + 0.16, TZ - 0.12); g.rotation.x = -0.5; K.rbox('paths', 0.2, 0.012, 0.13, 0.012, { color: 0x2f6fbf, metalness: 0.5, roughness: 0.3 }, 0, 0, 0, g); K.box('paths', 0.04, 0.014, 0.03, { color: 0xd9b26a, metalness: 0.9, roughness: 0.3 }, -0.05, 0.001, -0.02, g); }
  L.card('paths', [['1 · agent card token', 30, '#8fc8ff'], ['limits of a person', 26, '#9aa4b2']], 0.3, 0.1, TX - 0.22, P + 0.36, TZ - 0.12);
  L.coins('paths', 3, TX + 0.22, P, TZ + 0.05, null, 0x2775ca);
  L.card('paths', [['2 · USDC in HTTP', 30, '#8fc0ff'], ['402 → pay → 200', 26, '#9aa4b2']], 0.3, 0.1, TX + 0.22, P + 0.3, TZ + 0.05);
  K.flow('ag', 0xb48cff, [[[NX + 0.05, P + 0.15, NZ + 0.15], [TX - 0.22, P + 0.15, TZ - 0.1]], [[NX + 0.05, P + 0.12, NZ + 0.2], [TX + 0.15, P + 0.12, TZ + 0.05]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.pin('person', [PX - 0.3, P + 0.4, PZ]); K.pin('fee', [FX + 0.22, P + 0.35, FZ]); K.pin('slow', [SX - 0.25, P + 0.3, SZ]); K.pin('needs', [NX - 0.3, P + 0.35, NZ]); K.pin('paths', [TX, P + 0.5, TZ]);
  K.cam('home', [0.0, 2.2, 3.3], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('poster', [0.3, 2.1, 3.2], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('person', [PX + 0.2, 0.9, 1.5], [PX, 0.18, PZ], { k: 1.8 }); K.cam('fee', [FX, 0.9, 1.3], [FX, 0.18, FZ], { k: 2.2 }); K.cam('slow', [SX, 0.9, 1.9], [SX, 0.15, SZ], { k: 2.4 });
  K.cam('needs', [NX, 0.9, 1.4], [NX, 0.18, NZ], { k: 1.9 }); K.cam('paths', [TX, 1.0, 1.9], [TX, 0.2, TZ], { k: 2.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
