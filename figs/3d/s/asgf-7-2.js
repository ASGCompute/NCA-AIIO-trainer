// ASG-CF 7.2 · Products and how they connect: the GPU infrastructure service on the left; on the right a chain of three plinths:
// Optify (sizing screen), Agent Cloud (an MCP server with priced tools and a receipt) and ASG Pay (a terminal going from HTTP 402 to 200 OK), with an agent orb in front.
FIG3D.def('asgf-7-2', (K) => {
  const L = K.L, THREE = K.THREE, rr = L.rr;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const screen = (part, tex, w, h, x, y, z, ry, parent) => { const G = K.group(x, 0, z, parent); G.rotation.y = ry || 0;
    K.cyl(part, 0.012, y - h / 2, 'steel', 0, (y - h / 2) / 2, -0.01, G, null, null, 8);
    const b = K.mat({ color: 0x1b1d20, metalness: 0.6, roughness: 0.4 }, part);
    K.box(part, w, h, 0.014, [b, b, b, b, K.mat({ color: 0xffffff, roughness: 0.4, emissive: 0xffffff, emissiveIntensity: 0.35, emissiveMap: tex }, part, { map: tex }), b], 0, y, 0, G); return G; };

  // ---------- service ----------
  const SX = -1.6, SZ = 0.0;
  L.plinth(SX, SZ, 0.55, P, 0xff6a13);
  for (let i = 0; i < 3; i++) { const g = K.group(SX - 0.2 + i * 0.2, P, SZ - 0.08); g.scale.setScalar(0.32); L.rack('service', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, g); }
  L.card('service', [['GPU infrastructure', 50, '#ff8a3d'], ['job · hardware · launch · ops', 34, '#9aa4b2']], 0.5, 0.14, SX, P + 0.85, SZ + 0.05);

  // ---------- chain for agents ----------
  const X = [-0.35, 0.65, 1.65], Z = -0.2;
  L.plinth(X[0], Z, 0.42, P, 0xffc233); L.plinth(X[1], Z, 0.42, P, 0x5fb3ff); L.plinth(X[2], Z, 0.42, P, 0x7bd389);
  // Optify: a sizing screen
  const opt = K.tex((c, W, H) => { c.fillStyle = '#0d1014'; c.fillRect(0, 0, W, H); c.fillStyle = '#ffc233'; c.font = '800 40px Inter, Arial'; c.fillText('Optify', 24, 52);
    c.fillStyle = '#9aa4b2'; c.font = '600 26px Inter, Arial, sans-serif'; c.fillText('model 70B · FP8', 24, 100);
    [['VRAM', '≈ 80 GB', '#5fb3ff'], ['speed', 'tokens / s', '#7bd389'], ['price', '$ / hour', '#ffc233']].forEach(([a, b, col], i) => { const y = 150 + i * 58; rr(c, 24, y - 34, W - 48, 46, 10, '#1a2028'); c.fillStyle = '#9aa4b2'; c.fillText(a, 40, y); c.fillStyle = col; c.font = '800 28px Inter, Arial, sans-serif'; c.fillText(b, W - 210, y); c.font = '600 26px Inter, Arial, sans-serif'; }); }, 420, 340);
  screen('optify', opt, 0.58, 0.47, X[0], P + 0.5, Z, 0.15);
  // Agent Cloud: an MCP server with tool tiles that carry prices, and a receipt
  { const G = K.group(X[1], P, Z);
    L.gpuServer('agentcloud', 0, 0, -0.05, { w: 0.4, d: 0.36, u: 5 }, G);
    const tool = (lab, pr, x) => { const t = K.tex((c, W, H) => { rr(c, 4, 4, W - 8, H - 8, 16, '#14202d', '#5fb3ff', 4); c.fillStyle = '#e8edf2'; c.font = '800 34px Inter, Arial, sans-serif'; c.textAlign = 'center'; c.fillText(lab, W / 2, 62); c.fillStyle = '#ffc233'; c.font = '800 30px Inter, Arial, sans-serif'; c.fillText(pr, W / 2, 112); }, 200, 140);
      K.box('agentcloud', 0.16, 0.11, 0.008, K.mat({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.3, emissiveMap: t }, 'agentcloud', { map: t }), x, 0.42, 0, G); };
    tool('search', '$0.01', -0.18); tool('data', '$0.02', 0); tool('GPU', '$/min', 0.18);
    L.card('agentcloud', [['MCP', 70, '#5fb3ff']], 0.14, 0.07, 0, 0.3, 0.02, G);
    const rc = K.tex((c, W, H) => { c.fillStyle = '#f5f3ec'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a2d31'; c.font = '800 26px Menlo, Consolas, monospace'; c.fillText('RECEIPT', 18, 40); c.font = '600 22px Menlo, Consolas, monospace'; c.fillText('tool: data', 18, 80); c.fillText('paid: $0.02', 18, 112); c.fillStyle = '#2f9e4f'; c.fillText('status: OK', 18, 144); }, 220, 170);
    const r = K.box('agentcloud', 0.13, 0.003, 0.1, K.mat({ color: 0xffffff, roughness: 0.7 }, 'agentcloud', { map: rc }), 0.18, 0.003, 0.25, G); r.rotation.y = -0.4; }
  // ASG Pay: terminal 402 → 200
  const pay = K.tex((c, W, H) => { c.fillStyle = '#0b0d10'; c.fillRect(0, 0, W, H); c.font = '600 24px Menlo, Consolas, monospace';
    c.fillStyle = '#9aa4b2'; c.fillText('GET /api/data', 18, 40);
    c.fillStyle = '#ff7a5a'; c.fillText('← 402 Payment Required', 18, 80);
    c.fillStyle = '#ffc233'; c.fillText('→ pay (ASG Pay SDK)', 18, 124);
    c.fillStyle = '#7bd389'; c.fillText('← 200 OK + data', 18, 168);
    c.fillStyle = '#7bd389'; c.font = '800 34px Inter, Arial, sans-serif'; c.fillText('ASG Pay', 18, H - 28); }, 420, 280);
  screen('pay', pay, 0.6, 0.4, X[2], P + 0.46, Z, -0.15);

  // agent orb in front of the chain
  const AX = 0.65, AZ = 0.85;
  L.plinth(AX, AZ, 0.3, P, 0xb48cff);
  const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.09, 3), K.mat({ color: 0xb48cff, roughness: 0.25, metalness: 0.2, emissive: 0x7c4dff, emissiveIntensity: 0.25 }, null)); orb.position.set(AX, P + 0.28, AZ); K.scene.add(orb);
  K.cyl(null, 0.01, 0.2, 'steel', AX, P + 0.1, AZ, null, null, null, 8);
  L.card(null, [['AI agent', 54, '#b48cff']], 0.22, 0.065, AX, P + 0.45, AZ);

  const O = [AX, P + 0.28, AZ];
  K.flow('size', 0xffc233, [[O, [(O[0] + X[0]) / 2, P + 0.55, (O[2] + Z) / 2], [X[0], P + 0.22, Z + 0.05]]], { size: 0.016, gap: 0.07, speed: 0.4 });
  K.flow('call', 0x5fb3ff, [[O, [X[1], P + 0.6, (O[2] + Z) / 2], [X[1], P + 0.45, Z + 0.05]], [[X[1] + 0.18, P + 0.05, Z + 0.25], [X[1] + 0.1, P + 0.25, (O[2] + Z) / 2 + 0.1], [AX + 0.05, P + 0.25, AZ]]], { size: 0.016, gap: 0.07, speed: 0.4 });
  K.flow('pay', 0x7bd389, [[O, [(O[0] + X[2]) / 2, P + 0.55, (O[2] + Z) / 2], [X[2], P + 0.22, Z + 0.05]]], { size: 0.016, gap: 0.07, speed: 0.4 });

  K.pin('service', [SX, P + 1.02, SZ]); K.pin('optify', [X[0], P + 0.82, Z]); K.pin('agentcloud', [X[1], P + 0.62, Z]); K.pin('pay', [X[2], P + 0.74, Z]);
  K.cam('home', [0.0, 2.6, 4.2], [0.05, 0.3, 0.2], { k: 0.98 });
  K.cam('poster', [0.3, 2.5, 4.1], [0.05, 0.3, 0.2], { k: 1.05 });
  K.cam('service', [-1.2, 1.4, 1.8], [SX, 0.4, SZ], { k: 1.4 });
  K.cam('optify', [-0.2, 0.9, 1.6], [X[0], 0.5, Z], { k: 1.45 });
  K.cam('agentcloud', [0.4, 1.6, 1.4], [X[1], 0.3, Z + 0.1], { k: 1.6 });
  K.cam('pay', [1.8, 0.9, 1.6], [X[2], 0.5, Z], { k: 1.45 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, { cam: 'home' }] };
});
