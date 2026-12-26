// ASG-AF 4.1 · A cloud for agents: left a "cloud for people" plinth (sign-up form, card, monthly invoice, a person); right the
// Agent Cloud chain agent → MCP plug → price tag per request → USDC coin (prepay) → result with receipt.
FIG3D.def('agentic-4-1', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const HX = -1.4, HZ = 0.1; L.plinth(HX, HZ, 0.55, P, 0x9aa4b2);
  L.person('human', HX - 0.3, P, HZ + 0.1, 0.5, 0x3a3f46, 0xb07a52);
  L.screen('human', (c, W, H) => { c.fillStyle = '#e8edf2'; c.font = F(800, 28); c.fillText('Sign up', 20, 44); ['email', 'password', 'card number', 'billing address'].forEach((l, i) => { L.rr(c, 20, 64 + i * 46, W - 40, 36, 8, '#1e2630'); c.fillStyle = '#9aa4b2'; c.font = F(600, 20); c.fillText(l, 32, 89 + i * 46); }); }, 0.28, 0.26, HX, P, HZ - 0.1, null, { ry: 0.1, stand: 0.06 });
  K.rbox('human', 0.14, 0.004, 0.09, 0.008, { color: 0x2f6fbf, metalness: 0.4, roughness: 0.35 }, HX + 0.25, P + 0.06, HZ + 0.2);
  L.card('human', [['invoice · monthly', 32, '#9aa4b2']], 0.24, 0.05, HX + 0.25, P + 0.16, HZ + 0.2);
  // agent cloud chain
  const C = [[-0.35, -0.25], [0.3, -0.45], [0.9, -0.2], [1.5, 0.15]], ids = ['mcp', 'perreq', 'prepay', 'receipt'], cols = [0x5fb3ff, 0xffc233, 0x2775ca, 0x7bd389];
  C.forEach(([x, z], i) => L.plinth(x, z, 0.3, P, cols[i]));
  L.agent('mcp', C[0][0] - 0.1, P, C[0][1], null, 0x6a35e8, 0.055);
  { const g = K.group(C[0][0] + 0.13, P, C[0][1]); K.rbox('mcp', 0.1, 0.04, 0.05, 0.008, { color: 0xc0c5cc, metalness: 0.9, roughness: 0.25 }, 0, 0.1, 0, g); K.cyl('mcp', 0.006, 0.08, 'steel', 0, 0.04, 0, g, null, null, 8); L.card('mcp', [['MCP', 50, '#5fb3ff']], 0.1, 0.045, 0, 0.18, 0, g); }
  { const [x, z] = C[1]; const g = K.group(x, P + 0.18, z); g.rotation.z = 0.2; K.rbox('perreq', 0.2, 0.11, 0.012, 0.02, { color: 0xffc233, roughness: 0.45 }, 0, 0, 0, g); L.card('perreq', [['$0.002 / call', 44, '#2a2d31']], 0.18, 0.06, 0, 0, 0.008, g, { bg: '#ffc233', edge: '#ffc233' }); K.cyl('perreq', 0.005, 0.18, 'steel', 0, -0.09, 0, g, null, null, 6); }
  { const [x, z] = C[2]; L.coins('prepay', 4, x, P, z, null, 0x2775ca); L.card('prepay', [['USDC · prepay', 40, '#8fc0ff']], 0.24, 0.05, x, P + 0.14, z + 0.15); }
  { const [x, z] = C[3]; L.doc('receipt', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = F(800, 24); c.fillText('RECEIPT', 16, 34); c.font = F(600, 18); ['tool: inference', 'cost: 2 000 µUSD', 'tx: 0x9f…3a', 'fee: platform'].forEach((l, i) => c.fillText(l, 16, 70 + i * 28)); c.fillStyle = '#2f9e5b'; c.font = F(800, 26); c.fillText('PAID ✓', 16, 196); }, 0.16, 0.22, x, P, z, null, { ry: -0.3 }); }
  K.flow('flow', 0x5fb3ff, [C.map(([x, z]) => [x, P + 0.3, z])], { size: 0.016, gap: 0.07, speed: 0.4 });
  K.flow('back', 0x7bd389, [[[C[3][0] - 0.1, P + 0.12, C[3][1] + 0.12], [C[0][0], P + 0.12, C[0][1] + 0.2]]], { size: 0.012, gap: 0.06, speed: 0.4 });
  L.card('brand', [['ASG Agent Cloud', 44, '#e8edf2']], 0.36, 0.07, 0.55, P + 0.62, -0.3);
  K.pin('human', [HX - 0.3, P + 0.45, HZ]); C.forEach(([x, z], i) => K.pin(ids[i], [x, P + 0.42, z]));
  K.cam('home', [0.0, 2.2, 3.3], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 2.1, 3.2], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('human', [HX + 0.2, 1.0, 1.6], [HX, 0.2, HZ], { k: 1.6 });
  C.forEach(([x, z], i) => K.cam(ids[i], [x * 0.7, 0.95, z + 1.4], [x, 0.18, z], { k: 2.2 }));
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
