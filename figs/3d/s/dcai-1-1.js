// DC-AI 1.1 · How AI load differs: a classic enterprise rack and an NVL72-class AI rack on plinths with power columns behind them
// (10 vs 130 kW); a row of AI racks with one power wave rising and falling in lockstep; checkpoints to storage with N+1 vs 2N UPS.
FIG3D.def('dcai-1-1', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  L.plinth(-1.0, -0.05, 0.28, 0.05, 0x9aa4b2); L.plinth(-0.4, -0.05, 0.28, 0.05, 0xff6a13);
  K.rbox('floor', 1.4, 0.04, 1.4, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0.62, 0.02, 0.05);
  const R = (p, x, z, s, o) => { const g = K.group(x, 0.05, z); g.scale.setScalar(s); L.rack(p, 0, 0, 0, o, g); return g; };
  R('classic', -1.0, -0.05, 0.2, { fill: 'servers', door: true });
  R('ai', -0.4, -0.05, 0.2, { fill: 'gpu', n: 5, frame: 'black' });
  for (const [dx, c] of [[-0.03, 0x3a8fd6], [0.03, 0xd6453a]]) K.cyl('ai', 0.008, 0.38, { color: c, metalness: 0.4 }, -0.4 + dx, 0.25, -0.18, null, null, null, 10);
  // power columns
  K.rbox('classic', 0.08, 0.04, 0.08, 0.008, { color: 0x9aa4b2, metalness: 0.5 }, -1.0, 0.07, -0.3);
  K.rbox('ai', 0.08, 0.52, 0.08, 0.008, { color: 0xff6a13, metalness: 0.4, emissive: 0x331100 }, -0.4, 0.31, -0.3);
  // lockstep row
  for (let i = 0; i < 6; i++) R('sync', 0.15 + i * 0.12, -0.25, 0.14, { fill: 'gpu', n: 5, frame: 'black' });
  { const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 60; pts.push([0.08 + t * 0.78, 0.48 + 0.07 * (Math.sin(t * 18) > 0 ? 1 : -0.4), -0.25]); } K.tube('sync', pts, 0.005, { color: 0xffc233, emissive: 0x332200 }); }
  // checkpoints
  const CX = 0.6, CZ = 0.35;
  L.cabinets('ckpt', 0, 0, 0, 1, 'ups', { w: 0.6, h: 2.0, d: 0.8, base: '#cfd8e3' }, (() => { const g = K.group(CX - 0.25, 0.04, CZ); g.scale.setScalar(0.12); return g; })());
  L.doc('ckpt', (c, W, H) => { c.fillStyle = '#111'; c.font = F(800, 24); c.fillText('checkpoint', 14, 34); c.font = F(600, 18); ['step 18 400 ✓', 'step 18 600 ✓', 'step 18 800 …'].forEach((l, i) => c.fillText(l, 14, 70 + i * 28)); }, 0.12, 0.13, CX - 0.05, 0.04, CZ + 0.05, null, { ry: -0.2 });
  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z, null, o);
  C('classic', '5–10 kW', '#cfd6de', -1.0, 0.5, -0.05); C('ai', '~130 kW', '#ff8a3d', -0.4, 0.66, -0.05);
  C('sync', 'lockstep power', '#ffc233', 0.47, 0.64, -0.25); C('ckpt', 'training N+1 · inference 2N', '#7bd389', CX + 0.05, 0.34, CZ);
  K.flow('heat', 0xff6a3d, [[[-0.45, 0.45, -0.05], [-0.45, 0.6, -0.05]], [[-0.35, 0.45, -0.05], [-0.35, 0.6, -0.05]]], { size: 0.014, gap: 0.04, speed: 0.4 });
  K.flow('pulse', 0xffc233, [[[0.1, 0.42, -0.15], [0.85, 0.42, -0.15]]], { size: 0.014, gap: 0.05, speed: 0.8 });
  K.pin('classic', [-1.25, 0.54, -0.05]); K.pin('ai', [-0.65, 0.7, -0.05]); K.pin('sync', [0.15, 0.68, -0.25]); K.pin('ckpt', [CX - 0.35, 0.38, CZ]);
  K.cam('home', [0.0, 1.3, 2.5], [-0.1, 0.25, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 1.2, 2.4], [-0.1, 0.25, 0.0], { k: 1.0 });
  for (const k of ['classic', 'ai', 'sync', 'ckpt']) K.cam(k, [0.2, 0.7, 1.5], [0, 0, 0], { k: 1.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
