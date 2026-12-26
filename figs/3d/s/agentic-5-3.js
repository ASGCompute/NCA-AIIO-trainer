// ASG-AF 5.3 · Stablecoins and USDC: a big USDC coin = $1 bill balance; a reserve vault (cash + T-bill stack) behind it; four network
// plinths (Ethereum, Base, Solana, Stellar) each with a USDC coin, a bridge arc between two; a GENIUS Act 2025 document.
FIG3D.def('agentic-5-3', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const CX = -1.2, CZ = -0.2; L.plinth(CX, CZ, 0.5, P, 0x2775ca);
  const cm = K.mat({ color: 0x2775ca, metalness: 0.7, roughness: 0.3 }, 'peg');
  K.cyl('peg', 0.14, 0.03, cm, CX - 0.18, P + 0.15, CZ, null, 'z', null, 48);
  L.card('peg', [['USDC', 60, '#ffffff']], 0.2, 0.08, CX - 0.18, P + 0.15, CZ + 0.017, null, { bg: '#2775ca', edge: '#2775ca' });
  K.box('peg', 0.24, 0.11, 0.005, { color: 0x6f9b6a, roughness: 0.7 }, CX + 0.17, P + 0.15, CZ);
  L.card('peg', [['$1', 70, '#1d3a1a']], 0.12, 0.07, CX + 0.17, P + 0.15, CZ + 0.004, null, { bg: '#8fbf88', edge: '#8fbf88' });
  // reserve vault
  const RX = -0.55, RZ = 0.72; L.plinth(RX, RZ, 0.36, P, 0x7bd389);
  K.rbox('reserve', 0.3, 0.2, 0.2, 0.02, { color: 0x3a3f46, metalness: 0.7, roughness: 0.35 }, RX, P + 0.1, RZ - 0.05);
  K.cyl('reserve', 0.05, 0.02, { color: 0xc0c5cc, metalness: 0.9, roughness: 0.2 }, RX, P + 0.1, RZ + 0.06, null, 'z', null, 24);
  for (let i = 0; i < 3; i++) K.box('reserve', 0.12, 0.012, 0.06, { color: 0x6f9b6a, roughness: 0.7 }, RX + 0.24, P + 0.006 + i * 0.013, RZ + 0.05);
  L.card('reserve', [['cash + US T-bills', 34, '#7bd389'], ['redeem 1:1', 34, '#e8edf2']], 0.32, 0.11, RX, P + 0.35, RZ);
  K.flow('redeem', 0x7bd389, [[[RX, P + 0.25, RZ - 0.1], [CX - 0.05, P + 0.25, CZ + 0.15]]], { size: 0.012, gap: 0.05, speed: 0.35 });
  // chains
  const nets = [['Ethereum', 0x8a92b2, -0.1, -0.5], ['Base', 0x2f6fbf, 0.55, -0.6], ['Solana', 0x9b5de5, 0.35, 0.15], ['Stellar', 0xcfd6dc, 1.0, 0.0]];
  nets.forEach(([t, col, x, z]) => { L.plinth(x, z, 0.24, P, col); K.cyl('chains', 0.07, 0.016, cm, x, P + 0.01, z, null, null, null, 40); L.card('chains', [[t, 44, '#e8edf2']], 0.2, 0.05, x, P + 0.12, z); });
  // bridge arc between Solana and Stellar
  const a = [0.35, P + 0.05, 0.15], b = [1.0, P + 0.05, 0.0]; const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push([a[0] + (b[0] - a[0]) * t, a[1] + Math.sin(t * Math.PI) * 0.25, a[2] + (b[2] - a[2]) * t]); }
  K.tube('bridge', pts, 0.012, { color: 0xffc233, roughness: 0.4 });
  L.card('bridge', [['bridge / swap', 36, '#ffc233']], 0.22, 0.05, 0.68, P + 0.38, 0.08);
  K.flow('br', 0xffc233, [pts.map((p) => [p[0], p[1] + 0.02, p[2]])], { size: 0.012, gap: 0.05, speed: 0.4 });
  // GENIUS Act doc
  const GX = 1.5, GZ = 0.65; L.plinth(GX, GZ, 0.3, P, 0xff8a3d);
  L.doc('genius', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = F(800, 26); c.fillText('GENIUS Act', 14, 36); c.font = F(600, 18); c.fillText('US · 2025', 14, 64); ['full reserves', 'regular reports'].forEach((l, i) => { c.fillStyle = '#2f9e5b'; c.fillRect(14, 92 + i * 34, 14, 14); c.fillStyle = '#2a2d31'; c.fillText(l, 36, 105 + i * 34); }); }, 0.17, 0.21, GX, P, GZ, null, { ry: -0.3 });
  K.pin('peg', [CX - 0.4, P + 0.3, CZ]); K.pin('reserve', [RX - 0.3, P + 0.3, RZ]); K.pin('chains', [-0.1, P + 0.25, -0.5]); K.pin('bridge', [0.68, P + 0.48, 0.08]); K.pin('genius', [GX + 0.2, P + 0.35, GZ]);
  K.cam('home', [0.0, 2.2, 3.2], [0.0, 0.15, 0.05], { k: 1.0 });
  K.cam('poster', [0.3, 2.1, 3.1], [0.0, 0.15, 0.05], { k: 1.0 });
  K.cam('peg', [CX, 0.8, 1.2], [CX, 0.18, CZ], { k: 1.8 }); K.cam('reserve', [RX, 0.9, 1.9], [RX, 0.15, RZ], { k: 1.8 }); K.cam('chains', [0.4, 1.3, 1.6], [0.45, 0.1, -0.2], { k: 1.1 });
  K.cam('bridge', [0.7, 1.0, 1.5], [0.68, 0.18, 0.08], { k: 1.6 }); K.cam('genius', [GX - 0.2, 0.8, 1.8], [GX, 0.18, GZ], { k: 2.2 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
