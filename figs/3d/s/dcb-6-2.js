// DC-BUILD 6.2 · Fire suppression: a hall with VESDA pipes, a fire panel, a bank of red inert-gas cylinders in the next room piped to
// ceiling nozzles, a pressure relief vent in the wall, and a dry pre-action valve feeding sprinklers.
FIG3D.def('dcb-6-2', (K) => {
  const L = K.L, F = L.F, S = 0.13;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 2.8, 0.04, 1.6, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const wm = { color: 0xd9dcd8, roughness: 0.7 };
  K.rbox('wall', 0.03, 0.55, 1.4, 0.005, wm, 0.55, 0.3, 0); K.rbox('wall', 0.03, 0.55, 1.4, 0.005, wm, -1.0, 0.3, 0);
  for (const z of [-0.22, 0.22]) for (let i = 0; i < 6; i++) { const g = K.group(-0.65 + i * 0.085, 0.04, z); g.scale.setScalar(S); g.rotation.y = z < 0 ? 0 : Math.PI; L.rack('hall', 0, 0, 0, { fill: 'gpu', n: 4 }, g); }
  const red = { color: 0xd0342c, roughness: 0.4, metalness: 0.2 };
  for (const z of [-0.22, 0.22]) K.cyl('vesda', 0.006, 1.2, red, -0.4, 0.42, z, null, 'x', null, 10);
  K.rbox('vesda', 0.05, 0.08, 0.1, 0.01, { color: 0xe8e8e8 }, -0.97, 0.3, -0.35);
  K.rbox('panel', 0.04, 0.14, 0.11, 0.01, { color: 0xc9302c }, -0.97, 0.26, 0.35);
  L.screen('panel', (c, W, H) => { c.fillStyle = '#e8edf2'; c.font = F(800, 26); c.fillText('2 / 2 signals', 14, 40); c.fillStyle = '#ff7a6a'; c.fillText('RELEASE', 14, 90); }, 0.09, 0.06, -0.945, 0.24, 0.35, null, { stand: 0, ry: Math.PI / 2 });
  // gas room
  for (let i = 0; i < 8; i++) { const x = 0.7 + (i % 4) * 0.09, z = -0.25 + Math.floor(i / 4) * 0.12; K.cyl('gas', 0.035, 0.32, { color: 0xc9302c, metalness: 0.4, roughness: 0.35 }, x, 0.2, z, null, null, null, 24); K.sphere('gas', 0.035, { color: 0xc9302c, metalness: 0.4, roughness: 0.35 }, x, 0.36, z); K.cyl('gas', 0.012, 0.04, 'steel', x, 0.39, z, null, null, null, 12); }
  K.cyl('gas', 0.01, 0.42, 'steel', 0.83, 0.43, -0.19, null, 'x', null, 10);
  K.tube('noz', [[0.62, 0.43, -0.19], [0.0, 0.48, -0.19], [-0.7, 0.48, -0.19]], 0.008, { color: 0x9aa4b2, metalness: 0.7 }, null, { straight: true });
  for (const x of [-0.6, -0.2]) { K.cyl('noz', 0.012, 0.04, { color: 0xc0c5cc, metalness: 0.8 }, x, 0.46, -0.19, null, null, null, 12); }
  K.rbox('noz', 0.02, 0.1, 0.12, 0.005, { color: 0x7a8088, metalness: 0.6 }, -0.985, 0.45, 0.0);
  for (let i = 0; i < 5; i++) K.box('noz', 0.022, 0.006, 0.11, { color: 0x3a3f46 }, -0.985, 0.41 + i * 0.02, 0.0);
  // pre-action
  K.cyl('pre', 0.03, 0.16, { color: 0xc9302c, metalness: 0.3 }, 0.45, 0.12, 0.5, null, null, null, 20); K.rbox('pre', 0.08, 0.05, 0.05, 0.01, { color: 0xc9783a, metalness: 0.7 }, 0.45, 0.22, 0.5);
  K.tube('pre', [[0.45, 0.24, 0.5], [0.45, 0.5, 0.5], [-0.7, 0.5, 0.5]], 0.008, { color: 0xc9302c, metalness: 0.3 }, null, { straight: true });
  for (const x of [-0.5, -0.1, 0.25]) { K.cyl('pre', 0.004, 0.03, 'steel', x, 0.485, 0.5, null, null, null, 8); K.cyl('pre', 0.012, 0.004, { color: 0xc0c5cc, metalness: 0.8 }, x, 0.47, 0.5, null, null, null, 12); }
  K.flow('vesda', 0xd0342c, [[[0.1, 0.425, -0.22], [-0.95, 0.425, -0.22], [-0.95, 0.35, -0.35]]], { size: 0.01, gap: 0.04, speed: 0.35 });
  K.flow('panel', 0xffc233, [[[-0.97, 0.33, -0.3], [-0.97, 0.33, 0.3]]], { size: 0.01, gap: 0.04, speed: 0.45 });
  K.flow('gas', 0xffffff, [[[0.83, 0.43, -0.19], [0.0, 0.485, -0.19], [-0.6, 0.485, -0.19]]], { size: 0.014, gap: 0.05, speed: 0.5 });
  K.flow('noz', 0xe8edf2, [[[-0.6, 0.44, -0.19], [-0.6, 0.15, -0.05]], [[-0.2, 0.44, -0.19], [-0.2, 0.15, -0.05]], [[-0.98, 0.45, 0], [-1.2, 0.45, 0]]], { size: 0.014, gap: 0.04, speed: 0.5 });
  K.flow('pre', 0x5fb3ff, [[[0.45, 0.06, 0.5], [0.45, 0.5, 0.5], [-0.5, 0.5, 0.5]]], { size: 0.012, gap: 0.05, speed: 0.35 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('vesda', 'VESDA · early smoke', '#ff7a6a', -0.4, 0.56, -0.4); C('panel', 'double knock', '#ffc233', -0.75, 0.42, 0.3);
  C('gas', 'inert gas · O₂ → 12–14 %', '#e8edf2', 0.85, 0.52, -0.2); C('noz', 'nozzles + relief vent', '#e8edf2', -0.55, 0.62, 0.0); C('pre', 'pre-action · dry pipes', '#8fc0ff', 0.0, 0.62, 0.55);
  K.pin('vesda', [-0.8, 0.6, -0.4]); K.pin('panel', [-0.97, 0.45, 0.35]); K.pin('gas', [1.15, 0.55, -0.2]); K.pin('noz', [-0.9, 0.65, 0.0]); K.pin('pre', [0.35, 0.65, 0.55]);
  K.cam('home', [0.5, 1.4, 2.1], [-0.15, 0.25, 0.0], { k: 1.0 });
  K.cam('poster', [0.7, 1.3, 2.0], [-0.15, 0.25, 0.0], { k: 1.0 });
  for (const k of ['vesda', 'panel', 'gas', 'noz', 'pre']) K.cam(k, [0.3, 0.8, 1.4], [0, 0, 0], { k: k === 'panel' ? 2.2 : 1.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
