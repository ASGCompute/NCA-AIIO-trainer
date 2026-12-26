// ASG-AF 2.3 · A2A: left an agent talking to a service over MCP; centre two agents (buyer and seller) talking over A2A, each with an
// agent card; right an identity badge (signed credential, owner, reputation stars) and a service gate that checks authority.
FIG3D.def('agentic-2-3', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const MX = -1.4, MZ = -0.1; L.plinth(MX, MZ, 0.42, P, 0x5fb3ff);
  L.agent('mcp', MX - 0.18, P, MZ, null, 0x6a35e8, 0.06); L.service('mcp', 'service', 0x5fb3ff, MX + 0.17, P, MZ, null, { w: 0.2, h: 0.14, d: 0.18 });
  K.flow('m', 0x5fb3ff, [[[MX - 0.1, P + 0.15, MZ], [MX + 0.06, P + 0.1, MZ]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  L.card('mcp', [['MCP', 50, '#5fb3ff']], 0.12, 0.05, MX, P + 0.38, MZ);
  const AX = 0.0, AZ = -0.25; L.plinth(AX, AZ, 0.6, P, 0xb48cff);
  const buyer = [AX - 0.3, AZ], seller = [AX + 0.3, AZ];
  L.agent('a2a', ...[buyer[0], P, buyer[1]], null, 0x6a35e8, 0.07); L.agent('a2a', seller[0], P, seller[1], null, 0x2f8f6a, 0.07);
  L.card('a2a', [['buyer', 40, '#b48cff']], 0.14, 0.05, buyer[0], P + 0.08, buyer[1] + 0.12); L.card('a2a', [['seller', 40, '#7bd389']], 0.14, 0.05, seller[0], P + 0.08, seller[1] + 0.12);
  K.flow('a', 0xb48cff, [[[buyer[0] + 0.09, P + 0.25, buyer[1]], [AX, P + 0.32, AZ], [seller[0] - 0.09, P + 0.25, seller[1]]], [[seller[0] - 0.09, P + 0.18, seller[1] + 0.03], [AX, P + 0.22, AZ + 0.03], [buyer[0] + 0.09, P + 0.18, buyer[1] + 0.03]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  L.card('a2a', [['A2A', 54, '#b48cff']], 0.12, 0.05, AX, P + 0.42, AZ);
  // agent card
  L.card('card', [['AGENT CARD', 34, '#e8edf2'], ['skills: rent GPU', 30, '#9aa4b2'], ['endpoint: /a2a', 30, '#9aa4b2']], 0.28, 0.17, seller[0] + 0.05, P + 0.5, seller[1] - 0.05, null, { ry: -0.3 });
  // identity badge
  const IX = -0.55, IZ = 0.75; L.plinth(IX, IZ, 0.38, P, 0xffc233);
  L.card('identity', [['ID ✓ signed', 40, '#ffc233'], ['owner: Acme Ltd', 32, '#e8edf2'], ['★★★★☆', 40, '#ffc233']], 0.32, 0.18, IX, P + 0.2, IZ, null, { rx: -0.35 });
  L.agent('identity', IX + 0.25, P, IZ - 0.1, null, 0x6a35e8, 0.045);
  // gate: service checks authority
  const GX = 0.7, GZ = 0.75; L.plinth(GX, GZ, 0.42, P, 0x7bd389);
  for (const dx of [-0.15, 0.15]) K.rbox('check', 0.05, 0.3, 0.05, 0.01, { color: 0x2a2d31, metalness: 0.5, roughness: 0.4 }, GX + dx, P + 0.15, GZ);
  K.box('check', 0.36, 0.03, 0.05, { color: 0x7bd389, roughness: 0.4 }, GX, P + 0.3, GZ);
  L.card('check', [['paid ✓', 40, '#7bd389'], ['allowed ✓', 40, '#7bd389']], 0.22, 0.12, GX, P + 0.43, GZ);
  K.pin('mcp', [MX - 0.3, P + 0.38, MZ]); K.pin('a2a', [AX - 0.45, P + 0.4, AZ]); K.pin('card', [seller[0] + 0.25, P + 0.65, seller[1]]); K.pin('identity', [IX - 0.3, P + 0.35, IZ]); K.pin('check', [GX + 0.3, P + 0.45, GZ]);
  K.cam('home', [0.0, 2.2, 3.3], [-0.1, 0.2, 0.1], { k: 1.0 });
  K.cam('poster', [0.2, 2.1, 3.2], [-0.1, 0.2, 0.1], { k: 1.0 });
  K.cam('mcp', [MX + 0.2, 0.9, 1.5], [MX, 0.15, MZ], { k: 1.8 }); K.cam('a2a', [0.1, 1.0, 1.5], [AX, 0.2, AZ], { k: 1.3 }); K.cam('card', [0.5, 1.0, 1.5], [seller[0], 0.3, AZ], { k: 3.6 });
  K.cam('identity', [IX, 1.0, 2.1], [IX, 0.15, IZ], { k: 2.0 }); K.cam('check', [GX, 1.0, 2.1], [GX, 0.2, GZ], { k: 2.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
