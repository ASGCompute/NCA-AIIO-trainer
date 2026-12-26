// NCA-AIIO 1.7 · The AI lifecycle as a ring of five plinths: data (drums and a cleaning screen), training (a GPU server), optimization (a press),
// deployment (a serving box with requests), monitoring (a dashboard with a drifting line); a glowing return track carries new data back to training.
FIG3D.def('t1-7', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  const ids = ['data', 'train', 'opt', 'deploy', 'monitor'], cols = [0x5fb3ff, 0x76b900, 0x8f7bff, 0xff8a3d, 0xffc233], pos = {};
  const PP = [[-1.2, 0.2], [-0.6, -0.1], [0, -0.2], [0.6, -0.1], [1.2, 0.2]]; ids.forEach((id, i) => { const [x, z] = PP[i]; pos[id] = [x, z]; L.plinth(x, z, 0.24, 0.05, cols[i]); });
  { const [x, z] = pos.data; for (let i = 0; i < 3; i++) K.cyl('data', 0.05, 0.15, { color: 0x2f6fbf, metalness: 0.5 }, x - 0.1 + i * 0.1, 0.125, z, null, null, null, 24); }
  { const [x, z] = pos.train; const g = K.group(x, 0.05, z); g.scale.setScalar(0.4); L.gpuServerOpen('train', 0, 0, 0, {}, g); }
  { const [x, z] = pos.opt; for (const dx of [-0.09, 0.09]) K.cyl('opt', 0.01, 0.22, 'steel', x + dx, 0.16, z - 0.05, null, null, null, 8); K.rbox('opt', 0.24, 0.03, 0.06, 0.006, { color: 0x5a4ab0 }, x, 0.28, z - 0.05); K.rbox('opt', 0.09, 0.05, 0.09, 0.01, { color: 0x8f7bff, emissive: 0x201a40 }, x, 0.08, z); }
  { const [x, z] = pos.deploy; K.rbox('deploy', 0.2, 0.1, 0.16, 0.01, { color: 0x3a3f46, metalness: 0.6 }, x, 0.1, z); for (let i = 0; i < 3; i++) K.rbox('deploy', 0.04, 0.04, 0.04, 0.006, { color: 0xffc233, emissive: 0x332500 }, x + 0.15, 0.07 + i * 0.045, z + 0.05); }
  { const [x, z] = pos.monitor; L.screen('monitor', (c, W, H) => { c.strokeStyle = '#76b900'; c.lineWidth = 8; c.beginPath(); c.moveTo(20, H * 0.3); c.lineTo(W * 0.55, H * 0.32); c.strokeStyle = '#76b900'; c.stroke(); c.strokeStyle = '#e0453a'; c.beginPath(); c.moveTo(W * 0.55, H * 0.32); c.lineTo(W - 20, H * 0.75); c.stroke(); c.fillStyle = '#9aa4b2'; c.font = F(700, 30); c.fillText('accuracy', 20, H - 20); }, 0.24, 0.15, x, 0.05, z, null, { stand: 0.1 }); }
  const fw = ids.slice(0, 5).map((id) => [pos[id][0], 0.09, pos[id][1] + 0.0]);
  K.flow('data', 0x5fb3ff, [[[pos.data[0] + 0.2, 0.08, pos.data[1]], [pos.train[0] - 0.2, 0.08, pos.train[1]]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.tube('loop', [[pos.monitor[0], 0.06, pos.monitor[1] + 0.26], [0.6, 0.06, 0.95], [-0.3, 0.06, 0.95], [pos.train[0], 0.06, pos.train[1] + 0.26]], 0.012, { color: 0xffc233, emissive: 0x403000 });
  K.flow('loop', 0xffc233, [[[pos.monitor[0], 0.08, pos.monitor[1] + 0.26], [0.6, 0.08, 0.95], [-0.3, 0.08, 0.95], [pos.train[0], 0.08, pos.train[1] + 0.26]]], { size: 0.014, gap: 0.05, speed: 0.45 });
  const name = { data: 'data prep · longest', train: 'training + checkpoints', opt: 'TensorRT', deploy: 'Triton · NIM', monitor: 'drift watch' }, tc = ['#8fc0ff', '#a6e05a', '#c8bfff', '#ffb07a', '#ffd35a'];
  ids.forEach((id, i) => { C(id, name[id], tc[i], pos[id][0], 0.36, pos[id][1]); K.pin(id, [pos[id][0] - 0.22, 0.06, pos[id][1] + 0.24]); });
  C('loop', 'new data → retrain', '#ffd35a', 0.15, 0.1, 1.0); K.pin('loop', [-0.25, 0.08, 1.0]);
  K.cam('home', [0.0, 1.4, 2.3], [0.0, 0.1, 0.35], { k: 1.0 });
  K.cam('poster', [0.0, 1.3, 2.2], [0.0, 0.1, 0.35], { k: 0.95 });
  for (const k of ids) K.cam(k, [0.2, 0.6, 1.2], [0, 0, 0], { k: 2.0 }); K.cam('loop', [0.0, 1.3, 1.6], [0, 0, 0], { k: 1.1 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
