// ASG-AF 4.2 · Agent Cloud services: three lit service boxes marked "available" (Inference, Sandbox, Optify VRAM) and two ghosted
// boxes marked "planned" (Serverless, GPU), plus a status sign.
FIG3D.def('agentic-4-2', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const A = [['inference', 'Inference', 0x5fb3ff, -1.2, -0.25], ['sandbox', 'Sandbox', 0xffc233, -0.3, -0.45], ['optify', 'Optify VRAM', 0x7bd389, 0.6, -0.25]];
  A.forEach(([id, t, col, x, z]) => { L.plinth(x, z, 0.36, P, col); L.service(id, t, col, x, P, z, null, { w: 0.32, h: 0.2, d: 0.26 });
    L.card(id, [['available', 36, '#7bd389']], 0.18, 0.045, x, P + 0.12, z + 0.16); });
  // inference screen with many models
  L.screen('inference', (c, W, H) => { c.fillStyle = '#5fb3ff'; c.font = F(800, 26); c.fillText('100+ models', 20, 40); c.fillStyle = '#9aa4b2'; c.font = F(600, 20); c.fillText('OpenAI-compatible API', 20, 74); for (let i = 0; i < 12; i++) { L.rr(c, 20 + (i % 4) * 110, 96 + Math.floor(i / 4) * 40, 96, 30, 8, '#1e2630'); } }, 0.3, 0.17, -1.2 - 0.25, P, -0.05, null, { ry: 0.4, stand: 0.05 });
  L.screen('sandbox', (c, W, H) => { c.font = F(600, 26); c.fillStyle = '#ffc233'; c.fillText('python · js', 20, 50); c.fillStyle = '#e8edf2'; c.fillText('>>> 2 + 2', 20, 100); c.fillStyle = '#7bd389'; c.fillText('4', 20, 140); }, 0.24, 0.15, -0.3 + 0.25, P, -0.3, null, { ry: -0.3, stand: 0.05 });
  L.screen('optify', (c, W, H) => { c.fillStyle = '#7bd389'; c.font = F(800, 28); c.fillText('70B · FP8', 20, 46); c.fillStyle = '#e8edf2'; c.font = F(800, 40); c.fillText('≈ 80 GB', 20, 110); }, 0.24, 0.15, 0.6 + 0.25, P, -0.1, null, { ry: -0.4, stand: 0.05 });
  // planned (ghosted)
  const gm = (col) => K.mat({ color: col, transparent: true, opacity: 0.28, roughness: 0.3 }, 'planned');
  [['Serverless', -0.6, 0.6], ['GPU', 0.4, 0.65]].forEach(([t, x, z]) => { L.plinth(x, z, 0.32, P, 0x5a6270); K.rbox('planned', 0.3, 0.18, 0.24, 0.012, gm(0x9aa4b2), x, P + 0.09, z);
    L.card('planned', [[t, 46, '#9aa4b2'], ['planned', 34, '#ffc233']], 0.24, 0.1, x, P + 0.3, z); });
  // honest status sign
  const SX = 1.45, SZ = 0.45; L.plinth(SX, SZ, 0.32, P, 0xff8a3d);
  K.cyl('honest', 0.008, 0.3, 'steel', SX, P + 0.15, SZ, null, null, null, 8);
  L.card('honest', [['available = works today', 32, '#7bd389'], ['planned = not yet', 32, '#ffc233']], 0.4, 0.13, SX, P + 0.36, SZ, null, { ry: -0.3 });
  K.pin('inference', [-1.45, P + 0.45, -0.25]); K.pin('sandbox', [-0.55, P + 0.42, -0.45]); K.pin('optify', [0.85, P + 0.42, -0.25]); K.pin('planned', [-0.1, P + 0.45, 0.62]); K.pin('honest', [SX + 0.25, P + 0.5, SZ]);
  K.cam('home', [0.0, 2.2, 3.2], [0.0, 0.2, 0.05], { k: 1.0 });
  K.cam('poster', [0.3, 2.1, 3.1], [0.0, 0.2, 0.05], { k: 1.0 });
  A.forEach(([id, , , x, z]) => K.cam(id, [x * 0.6, 0.95, z + 1.4], [x, 0.18, z], { k: 1.6 }));
  K.cam('planned', [-0.1, 1.0, 2.0], [-0.1, 0.15, 0.62], { k: 1.4 }); K.cam('honest', [SX - 0.2, 0.9, 1.8], [SX, 0.25, SZ], { k: 2.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
