// ASG-AF 6.5 · Payment layers: a stack of four glass layers, top to bottom: ACP checkout (a cart), AP2 authority (a signed mandate),
// settlement x402 / MPP (USDC coins), agent card tokens (Visa / Mastercard as text) on the side; one scenario flow runs down the stack.
FIG3D.def('agentic-6-5', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const SX = -0.2;
  const lay = (part, y, col, title, sub) => { const m = K.mat({ color: col, metalness: 0.2, roughness: 0.25, transparent: true, opacity: 0.85 }, part);
    K.rbox(part, 1.4, 0.04, 0.8, 0.02, m, SX, y, -0.1); L.card(part, [[title, 36, '#ffffff'], [sub, 26, '#c9d1da']], 0.5, 0.1, SX - 0.42, y + 0.02, 0.31, null, { rx: -0.5 }); };
  lay('acp', 0.95, 0x2f9e5b, 'ACP · checkout', 'what to buy'); lay('ap2', 0.65, 0x6a35e8, 'AP2 · authority', 'who allowed it'); lay('settle', 0.35, 0x2f6fbf, 'x402 · MPP', 'how money moves');
  K.rbox('settle', 1.5, 0.06, 0.9, 0.02, { color: 0x2a3440, metalness: 0.4, roughness: 0.45 }, SX, 0.06, -0.1);
  // cart on ACP
  { const y = 0.97; const g = K.group(SX + 0.25, y, -0.15); K.rbox('acp', 0.2, 0.1, 0.13, 0.01, { color: 0xc0c5cc, metalness: 0.8, roughness: 0.3, wireframe: false }, 0, 0.08, 0, g);
    for (const dx of [-0.07, 0.07]) K.cyl('acp', 0.02, 0.015, { color: 0x222222 }, dx, 0.02, 0.06, g, 'x', null, 16); }
  L.doc('ap2', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = L.F(800, 24); c.fillText('Mandate', 14, 34); c.font = L.F(600, 18); ['buy: tickets', 'max $300', 'until Fri'].forEach((l, i) => c.fillText(l, 14, 66 + i * 28)); c.strokeStyle = '#6a35e8'; c.lineWidth = 3; c.beginPath(); c.moveTo(14, 170); c.bezierCurveTo(50, 140, 70, 190, 120, 160); c.stroke(); }, 0.14, 0.18, SX + 0.3, 0.67, -0.2, null, { ry: -0.2 });
  L.coins('settle', 4, SX + 0.3, 0.37, -0.15, null, 0x2775ca);
  // card tokens on the side
  const CX = 1.0, CZ = 0.0; L.plinth(CX, CZ, 0.32, 0.05, 0xffc233);
  for (let i = 0; i < 2; i++) { const g = K.group(CX - 0.06 + i * 0.12, 0.13 + i * 0.02, CZ); g.rotation.x = -1.0; K.rbox('cards', 0.2, 0.01, 0.11, 0.01, { color: i ? 0xe0453a : 0x1a3fa0, metalness: 0.5, roughness: 0.3 }, 0, 0, 0, g); }
  L.card('cards', [['Visa · Mastercard', 34, '#e8edf2'], ['agent card tokens', 28, '#9aa4b2']], 0.4, 0.11, CX, 0.36, CZ);
  K.flow('down', 0xffc233, [[[SX - 0.1, 1.2, -0.1], [SX - 0.1, 0.97, -0.1], [SX - 0.1, 0.67, -0.1], [SX - 0.1, 0.37, -0.1], [SX - 0.1, 0.1, -0.1]], [[SX + 0.6, 0.37, -0.1], [CX, 0.2, CZ]]], { size: 0.018, gap: 0.06, speed: 0.35 });
  L.card('scnote', [['one purchase · four layers', 32, '#ffc233']], 0.44, 0.06, SX, 1.28, -0.1);
  K.pin('acp', [SX - 0.75, 1.0, -0.1]); K.pin('ap2', [SX - 0.75, 0.7, -0.1]); K.pin('settle', [SX - 0.75, 0.4, -0.1]); K.pin('cards', [CX + 0.25, 0.4, CZ]); K.pin('scenario', [SX + 0.3, 1.3, -0.1]);
  K.cam('home', [0.4, 1.7, 2.7], [0.1, 0.6, -0.1], { k: 1.0 });
  K.cam('poster', [0.6, 1.6, 2.6], [0.1, 0.6, -0.1], { k: 1.0 });
  K.cam('acp', [0, 1.6, 1.5], [SX, 0.95, -0.1], { k: 1.25 }); K.cam('ap2', [0, 1.3, 1.5], [SX, 0.65, -0.1], { k: 1.25 }); K.cam('settle', [0, 1.0, 1.6], [SX, 0.35, -0.1], { k: 1.25 });
  K.cam('cards', [CX, 0.7, 1.2], [CX, 0.2, CZ], { k: 1.5 }); K.cam('scenario', [1.3, 2.3, 3.9], [0.2, 0.6, -0.1], { fit: false });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
