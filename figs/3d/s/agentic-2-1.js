// ASG-AF 2.1 · MCP roles: left "before" plinth with 3 assistants and 3 services tangled by many cables; right the MCP setup:
// a host box with 3 client sockets, a USB-like connector, and 3 server boxes each showing tools / resources / prompts chips.
FIG3D.def('agentic-2-1', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  // ---- before ----
  const BX = -1.45, BZ = 0.0; L.plinth(BX, BZ, 0.62, P, 0x9aa4b2);
  const A = [-0.3, 0, 0.3].map((dz) => [BX - 0.3, P + 0.06, BZ + dz]), Sv = [-0.3, 0, 0.3].map((dz) => [BX + 0.3, P + 0.06, BZ + dz]);
  A.forEach((p) => L.agent('before', p[0], P, p[2], null, 0x6a35e8, 0.04)); Sv.forEach((p) => K.rbox('before', 0.12, 0.1, 0.1, 0.01, { color: 0x2a2d31, metalness: 0.5, roughness: 0.4 }, p[0], P + 0.05, p[2]));
  const cm = { color: 0x9aa4b2, roughness: 0.5 }; A.forEach((a, i) => Sv.forEach((b, j) => K.tube('before', [[a[0] + 0.04, P + 0.08, a[2]], [(a[0] + b[0]) / 2, P + 0.16 + 0.03 * ((i + j) % 3), (a[2] + b[2]) / 2], [b[0] - 0.06, P + 0.08, b[2]]], 0.005, cm)));
  L.card('before', [['N × M cables', 40, '#9aa4b2']], 0.3, 0.07, BX, P + 0.38, BZ - 0.2);
  // ---- MCP ----
  const HX = 0.0, HZ = 0.0; L.plinth(HX, HZ, 0.5, P, 0x5fb3ff);
  L.service('host', 'host', 0x5fb3ff, HX, P, HZ, null, { w: 0.36, h: 0.24, d: 0.3 });
  L.agent('host', HX - 0.08, P + 0.24, HZ + 0.06, null, 0x6a35e8, 0.05);
  const cl = [-0.12, 0, 0.12].map((dz) => [HX + 0.19, P + 0.12, HZ + dz]);
  cl.forEach((p) => K.rbox('client', 0.03, 0.05, 0.07, 0.006, { color: 0x5fb3ff, roughness: 0.4, emissive: 0x2a6fbf, emissiveIntensity: 0.3 }, ...p));
  L.card('client', [['3 clients', 38, '#5fb3ff']], 0.2, 0.06, HX + 0.22, P + 0.24, HZ + 0.22);
  // USB-like connector badge
  { const g = K.group(HX - 0.42, P, HZ + 0.32); K.rbox('usb', 0.12, 0.05, 0.06, 0.01, { color: 0xc0c5cc, metalness: 0.9, roughness: 0.25 }, 0, 0.12, 0, g); K.box('usb', 0.08, 0.02, 0.004, { color: 0x1d2024 }, 0, 0.12, 0.031, g); K.cyl('usb', 0.006, 0.1, 'steel', 0, 0.05, 0, g, null, null, 8);
    L.card('usb', [['MCP = one plug', 40, '#e8edf2']], 0.3, 0.06, 0, 0.22, 0, g); }
  const SX = 1.3, srv = [-0.5, 0, 0.5].map((dz) => [SX, HZ + dz]);
  L.plinth(SX, HZ, 0.75, P, 0x7bd389);
  srv.forEach(([x, z], i) => { L.service('server', ['search', 'GPU cloud', 'ASG Pay'][i], 0x7bd389, x, P, z, null, { w: 0.26, h: 0.14, d: 0.2 });
    [['tools', '#ffc233'], ['res', '#5fb3ff'], ['prompts', '#b48cff']].forEach(([t, col], j) => L.card('server', [[t, 44, col]], 0.1, 0.04, x + 0.19, P + 0.04 + j * 0.05, z, null, { ry: -0.6 })); });
  K.flow('mcp', 0x5fb3ff, cl.map((p, i) => [[p[0] + 0.02, p[1], p[2]], [(p[0] + srv[i][0]) / 2, p[1] + 0.06, (p[2] + srv[i][1]) / 2], [srv[i][0] - 0.14, P + 0.08, srv[i][1]]]), { size: 0.014, gap: 0.05, speed: 0.4 });
  K.pin('before', [BX, P + 0.5, BZ]); K.pin('usb', [HX - 0.6, P + 0.3, HZ + 0.32]); K.pin('host', [HX - 0.15, P + 0.5, HZ]); K.pin('client', [HX + 0.3, P + 0.35, HZ + 0.25]); K.pin('server', [SX + 0.1, P + 0.45, HZ - 0.5]);
  K.cam('home', [0.0, 2.3, 3.4], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 2.2, 3.3], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('before', [BX + 0.2, 1.1, 1.5], [BX, 0.2, BZ], { k: 1.6 }); K.cam('usb', [HX - 0.3, 0.9, 1.5], [HX - 0.3, 0.2, HZ + 0.2], { k: 2.6 });
  K.cam('host', [0.2, 1.0, 1.4], [HX, 0.2, HZ], { k: 2.2 }); K.cam('client', [0.7, 1.0, 1.6], [0.45, 0.15, 0], { k: 3.2 }); K.cam('server', [SX - 0.2, 1.1, 1.7], [SX, 0.15, HZ], { k: 1.4 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
