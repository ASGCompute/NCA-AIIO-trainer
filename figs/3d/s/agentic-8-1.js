// ASG-AF 8.1 · ASG Pay funding: the agent (right) sends a funding link to a person's phone (left back); three paths come from the left
// (card/bank via Stripe, a bridge arc from another network, a wallet transfer) and merge into USDC at the agent's address.
FIG3D.def('agentic-8-1', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const AX = 1.15, AZ = 0.0; L.plinth(AX, AZ, 0.5, P, 0x2775ca);
  L.agent('agent', AX - 0.1, P, AZ, null, 0x6a35e8, 0.08); L.coins('agent', 4, AX + 0.22, P, AZ + 0.1, null, 0x2775ca);
  L.card('agent', [['USDC → 0x7a…c3', 32, '#8fc0ff']], 0.3, 0.05, AX, P + 0.38, AZ);
  const LX = -0.1, LZ = -0.65; L.plinth(LX, LZ, 0.36, P, 0xffc233);
  L.person('link', LX - 0.12, P, LZ, 0.3, 0x3a3f46, 0xb07a52);
  L.screen('link', (c, W, H) => { c.fillStyle = '#e8edf2'; c.font = F(800, 26); c.fillText('Fund agent', 18, 40); L.rr(c, 18, 60, W - 36, 40, 10, '#2775ca'); c.fillStyle = '#fff'; c.font = F(700, 22); c.fillText('pay.asg/…', 30, 88); c.fillStyle = '#9aa4b2'; c.font = F(600, 18); ['card · bank', 'bridge', 'wallet'].forEach((l, i) => c.fillText('○ ' + l, 24, 130 + i * 28)); }, 0.16, 0.24, LX + 0.12, P, LZ, null, { ry: -0.3, stand: 0.05, W: 220, H: 330 });
  K.flow('l', 0xffc233, [[[AX - 0.15, P + 0.3, AZ - 0.1], [LX + 0.2, P + 0.35, LZ]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  const PS = [[-1.45, -0.3, 0x635bff], [-1.15, 0.4, 0xffc233], [-0.5, 0.9, 0xb48cff]]; const ids = ['card', 'bridge', 'wallet'];
  PS.forEach(([x, z, c]) => L.plinth(x, z, 0.26, P, c));
  { const [x, z] = PS[0]; const g = K.group(x - 0.05, P + 0.1, z); g.rotation.x = -0.6; K.rbox('card', 0.17, 0.01, 0.11, 0.01, { color: 0x635bff, metalness: 0.5, roughness: 0.3 }, 0, 0, 0, g); K.box('card', 0.03, 0.012, 0.025, { color: 0xd9b26a, metalness: 0.9, roughness: 0.3 }, -0.045, 0.001, -0.02, g);
    L.card('card', [['card · bank → Stripe', 26, '#e8edf2']], 0.32, 0.05, x, P + 0.27, z); }
  { const [x, z] = PS[1]; const pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([x - 0.18 + t * 0.36, P + 0.03 + Math.sin(t * Math.PI) * 0.16, z]); } K.tube('bridge', pts, 0.012, { color: 0xffc233, roughness: 0.4 });
    L.card('bridge', [['bridge from another network', 22, '#e8edf2']], 0.36, 0.05, x, P + 0.27, z); }
  { const [x, z] = PS[2]; K.rbox('wallet', 0.2, 0.12, 0.05, 0.025, { color: 0x6b4a2b, roughness: 0.7 }, x, P + 0.06, z); L.card('wallet', [['wallet transfer', 28, '#e8edf2']], 0.26, 0.05, x, P + 0.26, z); }
  const hub = [0.25, P + 0.15, 0.25];
  ['c', 'b', 'w'].forEach((f, i) => K.flow(f, PS[i][2], [[[PS[i][0] + 0.2, P + 0.15, PS[i][1]], hub, [AX - 0.2, P + 0.15, AZ + 0.05]]], { size: 0.014, gap: 0.055, speed: 0.4 }));
  L.card('agent', [['EVM (Base) · Solana · Stellar · x402 · MPP', 22, '#9aa4b2']], 0.62, 0.05, AX - 0.2, P + 0.05, AZ + 0.6, null, { rx: -1.0 });
  K.pin('link', [LX - 0.3, P + 0.4, LZ]); ids.forEach((id, i) => K.pin(id, [PS[i][0] - 0.3, P + 0.3, PS[i][1]])); K.pin('agent', [AX + 0.35, P + 0.35, AZ]);
  K.cam('home', [0.0, 2.1, 3.1], [0.0, 0.15, 0.1], { k: 1.0 });
  K.cam('poster', [0.3, 2.0, 3.0], [0.0, 0.15, 0.1], { k: 1.0 });
  K.cam('link', [0.4, 1.0, 1.0], [0.4, 0.25, -0.4], { k: 1.0 });
  ids.forEach((id, i) => K.cam(id, [PS[i][0] + 0.3, 0.8, PS[i][1] + 1.2], [PS[i][0], 0.15, PS[i][1]], { k: 2.0 }));
  K.cam('agent', [0.6, 1.2, 1.9], [0.5, 0.15, 0.2], { k: 1.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
