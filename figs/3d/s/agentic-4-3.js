// ASG-AF 4.3 · Payment cycle: agent on the left, gateway in the middle, tool server on the right. Upper lane: call → 402 quote card
// (price, expiry, pay-to). Lower lane: USDC coins + the same call with proof → 200 result + receipt. A small "free: status" tag.
FIG3D.def('agentic-4-3', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const AX = -1.3, AZ = 0.05, GX = 0.1, GZ = 0.05, TX = 1.35, TZ = 0.05;
  L.plinth(AX, AZ, 0.42, P, 0xb48cff); L.plinth(GX, GZ, 0.48, P, 0xff8a3d); L.plinth(TX, TZ, 0.42, P, 0x7bd389);
  L.agent('call', AX, P, AZ, null, 0x6a35e8, 0.08);
  // gateway: an arch
  for (const dz of [-0.2, 0.2]) K.rbox('quote', 0.08, 0.4, 0.08, 0.012, { color: 0x2a2d31, metalness: 0.5, roughness: 0.4 }, GX, P + 0.2, GZ + dz);
  K.rbox('quote', 0.1, 0.06, 0.5, 0.012, { color: 0xff8a3d, roughness: 0.4 }, GX, P + 0.43, GZ);
  L.card('quote', [['gateway', 40, '#ff8a3d']], 0.18, 0.05, GX + 0.06, P + 0.43, GZ, null, { ry: Math.PI / 2 });
  L.service('receipt', 'tool', 0x7bd389, TX, P, TZ, null, { w: 0.28, h: 0.18, d: 0.24 });
  // upper lane: call → 402
  K.flow('c1', 0xb48cff, [[[AX + 0.12, P + 0.33, AZ - 0.1], [GX - 0.08, P + 0.33, GZ - 0.1]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.flow('q', 0xff8a3d, [[[GX - 0.08, P + 0.25, GZ - 0.12], [AX + 0.12, P + 0.25, AZ - 0.12]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  L.card('quote', [['402 Payment Required', 30, '#ff8a3d'], ['$0.002 · 60 s · pay to 0x…', 26, '#e8edf2']], 0.44, 0.11, (AX + GX) / 2, P + 0.55, AZ - 0.2);
  // lower lane: USDC + same call with proof → result + receipt
  L.coins('pay', 3, (AX + GX) / 2, P, AZ + 0.3, null, 0x2775ca);
  L.card('pay', [['USDC + proof', 36, '#8fc0ff']], 0.24, 0.05, (AX + GX) / 2, P + 0.13, AZ + 0.42);
  K.flow('p', 0x2775ca, [[[AX + 0.12, P + 0.16, AZ + 0.12], [GX - 0.08, P + 0.16, GZ + 0.12], [TX - 0.15, P + 0.14, TZ + 0.08]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.flow('r', 0x7bd389, [[[TX - 0.15, P + 0.1, TZ + 0.16], [GX, P + 0.1, GZ + 0.3], [AX + 0.12, P + 0.1, AZ + 0.18]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  L.doc('receipt', (c, W, H) => { c.fillStyle = '#2f9e5b'; c.font = F(800, 30); c.fillText('200 OK', 16, 40); c.fillStyle = '#2a2d31'; c.font = F(600, 18); ['result: …', 'receipt #5521', 'paid 2 000 µUSD'].forEach((l, i) => c.fillText(l, 16, 80 + i * 30)); }, 0.16, 0.2, TX + 0.05, P, TZ + 0.3, null, { ry: -0.3 });
  // free tools tag
  const FX = 0.1, FZ = 0.85; L.plinth(FX, FZ, 0.3, P, 0x9aa4b2);
  L.card('free', [['status · free', 38, '#7bd389'], ['quote expires → ask again', 28, '#9aa4b2']], 0.4, 0.11, FX, P + 0.15, FZ, null, { rx: -0.4 });
  K.pin('call', [AX - 0.25, P + 0.35, AZ]); K.pin('quote', [(AX + GX) / 2 - 0.3, P + 0.65, AZ - 0.2]); K.pin('pay', [(AX + GX) / 2 - 0.2, P + 0.25, AZ + 0.35]); K.pin('receipt', [TX + 0.25, P + 0.4, TZ]); K.pin('free', [FX - 0.3, P + 0.3, FZ]);
  K.cam('home', [0.0, 2.0, 3.1], [0.0, 0.2, 0.15], { k: 1.0 });
  K.cam('poster', [0.3, 1.9, 3.0], [0.0, 0.2, 0.15], { k: 1.0 });
  K.cam('call', [-1.0, 0.9, 1.5], [AX + 0.4, 0.25, AZ], { k: 2.6 });
  K.cam('quote', [-0.5, 1.0, 1.6], [(AX + GX) / 2, 0.35, AZ - 0.1], { k: 1.4 }); K.cam('pay', [-0.4, 0.9, 1.8], [(AX + GX) / 2, 0.15, AZ + 0.25], { k: 2.2 });
  K.cam('receipt', [0.9, 0.9, 1.7], [TX, 0.2, TZ + 0.1], { k: 1.5 }); K.cam('free', [FX, 0.9, 2.1], [FX, 0.15, FZ], { k: 2.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
