// DC-BUILD 6.1 · Fire detection in a hall: a red VESDA pipe network over two rack rows with sampling holes, the aspirating detector on
// the wall, spot detectors in zones A and B on the ceiling grid, the fire panel, and an EPO button under a hinged cover.
FIG3D.def('dcb-6-1', (K) => {
  const L = K.L, F = L.F, S = 0.13;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 2.6, 0.04, 1.6, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  K.rbox('wall', 0.03, 0.62, 1.4, 0.005, { color: 0xd9dcd8, roughness: 0.7 }, -1.0, 0.33, 0);
  for (const z of [-0.25, 0.25]) for (let i = 0; i < 7; i++) { const g = K.group(-0.5 + i * 0.085, 0.04, z); g.scale.setScalar(S); g.rotation.y = z < 0 ? 0 : Math.PI; L.rack('hall', 0, 0, 0, { fill: 'gpu', n: 4 }, g); }
  // VESDA pipes
  const red = { color: 0xd0342c, roughness: 0.4, metalness: 0.2 };
  for (const z of [-0.25, 0.25]) { K.cyl('asd', 0.008, 1.15, red, -0.42, 0.4, z, null, 'x', null, 12); for (let i = 0; i < 6; i++) K.cyl('asd', 0.004, 0.02, { color: 0x111111 }, -0.45 + i * 0.1, 0.39, z, null, null, null, 8); }
  K.cyl('asd', 0.008, 0.5, red, -0.97, 0.4, 0, null, 'z', null, 12);
  K.rbox('asd', 0.06, 0.1, 0.12, 0.01, { color: 0xe8e8e8 }, -0.96, 0.28, 0.0); K.cyl('asd', 0.008, 0.12, red, -0.97, 0.34, 0, null, null, null, 10);
  L.screen('asd', (c, W, H) => { const lv = ['#7bd389', '#ffc233', '#ff8a3d', '#e0453a']; lv.forEach((col, i) => { c.fillStyle = col; c.fillRect(20 + i * 56, H - 30 - i * 18, 40, 20 + i * 18); }); c.fillStyle = '#e8edf2'; c.font = F(800, 22); c.fillText('ASD', 20, 30); }, 0.06, 0.05, -0.93, 0.255, 0.0, null, { stand: 0, ry: Math.PI / 2 });
  // spot detectors zones A/B
  const zc = [0x5fb3ff, 0xffc233];
  for (let i = 0; i < 4; i++) for (const z of [-0.5, 0.5]) { const zone = i < 2 ? 0 : 1; K.cyl('spot', 0.025, 0.012, { color: 0xf2f2f2 }, -0.45 + i * 0.25, 0.48, z, null, null, null, 20); K.cyl('spot', 0.008, 0.004, { color: zc[zone], emissive: zc[zone], emissiveIntensity: 0.6 }, -0.45 + i * 0.25, 0.472, z, null, null, null, 12); }
  // fire panel
  K.rbox('knock', 0.04, 0.16, 0.12, 0.01, { color: 0xc9302c, roughness: 0.5 }, -0.97, 0.22, 0.45);
  L.screen('knock', (c, W, H) => { c.fillStyle = '#e8edf2'; c.font = F(800, 26); c.fillText('FIRE PANEL', 14, 34); c.font = F(700, 22); c.fillStyle = '#5fb3ff'; c.fillText('Zone A: ALARM', 14, 76); c.fillStyle = '#ffc233'; c.fillText('Zone B: ALARM', 14, 108); c.fillStyle = '#ff7a6a'; c.fillText('→ countdown 30 s', 14, 140); }, 0.1, 0.07, -0.945, 0.2, 0.45, null, { stand: 0, ry: Math.PI / 2 });
  // EPO
  const EZ = -0.5; K.rbox('epo', 0.03, 0.09, 0.09, 0.01, { color: 0xf2c400 }, -0.975, 0.2, EZ); K.cyl('epo', 0.022, 0.02, { color: 0xe0453a, emissive: 0x330000 }, -0.955, 0.2, EZ, null, 'x', null, 20);
  K.box('epo', 0.04, 0.1, 0.1, { color: 0xbfe0ff, transparent: true, opacity: 0.3, roughness: 0.05 }, -0.95, 0.2, EZ);
  K.flow('air', 0xd0342c, [[-0.25, 0.25].map((z) => [0.15, 0.405, z]), [[0.15, 0.405, 0.25], [-0.97, 0.405, 0.25], [-0.97, 0.405, 0], [-0.97, 0.33, 0]]].concat([[[0.15, 0.405, -0.25], [-0.97, 0.405, -0.25], [-0.97, 0.405, 0]]]), { size: 0.01, gap: 0.04, speed: 0.35 });
  K.flow('hall', 0x5fb3ff, [[[0.6, 0.1, 0], [-0.1, 0.12, 0], [-0.1, 0.4, -0.45]], [[0.6, 0.1, 0.05], [0.2, 0.15, 0.05], [0.3, 0.42, 0.5]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('sig', 0xffc233, [[[-0.45, 0.47, -0.5], [-0.97, 0.47, -0.5], [-0.97, 0.3, 0.45]], [[0.3, 0.47, 0.5], [-0.97, 0.47, 0.5], [-0.97, 0.3, 0.45]]], { size: 0.01, gap: 0.04, speed: 0.45 });
  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z, null, o);
  C('asd', 'VESDA · air sampling', '#ff7a6a', -0.4, 0.52, -0.25); C('spot', 'spot detectors · zones A / B', '#e8edf2', 0.1, 0.6, 0.68);
  C('knock', 'two signals → release', '#ffc233', -0.93, 0.42, 0.45, { ry: Math.PI / 2 }); C('epo', 'EPO · under cover', '#f2c400', -0.93, 0.32, -0.5, { ry: Math.PI / 2 });
  K.pin('asd', [-0.75, 0.56, -0.25]); K.pin('spot', [0.55, 0.66, 0.68]); K.pin('knock', [-0.93, 0.5, 0.2]); K.pin('epo', [-0.93, 0.46, -0.5]);
  K.cam('home', [0.9, 1.3, 2.0], [-0.3, 0.25, 0.0], { k: 1.0 });
  K.cam('poster', [1.0, 1.2, 1.9], [-0.3, 0.25, 0.0], { k: 1.0 });
  K.cam('asd', [0.6, 1.0, 1.4], [0, 0, 0], { k: 1.3 }); K.cam('spot', [0.8, 0.9, 1.6], [0, 0, 0], { k: 1.1 });
  K.cam('knock', [0.7, 0.5, 0.6], [0, 0, 0], { k: 2.0 }); K.cam('epo', [0.7, 0.45, -0.3], [0, 0, 0], { k: 1.7 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
