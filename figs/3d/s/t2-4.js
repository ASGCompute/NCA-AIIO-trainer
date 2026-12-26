// NCA-AIIO 2.4 · On-prem and cloud: an owned rack inside a small building with a CapEx price tag; a cloud region (a large data center under a
// soft cloud) with a metered OpEx bill; a burst arrow from on-prem to cloud at peak; egress coins leaving the cloud; and a heavy data store
// that pulls compute next to it (data gravity).
FIG3D.def('t2-4', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  L.plinth(-0.8, 0, 0.45, 0.05, 0x76b900); L.plinth(0.8, 0, 0.45, 0.05, 0x5fb3ff); L.plinth(0, 0.75, 0.3, 0.05, 0xffc233);
  { const g = K.group(-0.8, 0.05, -0.05); g.scale.setScalar(0.14); L.building('onprem', 0, 0, 3.4, 2.4, 1.2, { roof: false }, g); }
  { const g = K.group(-0.8, 0.05, 0.05); g.scale.setScalar(0.18); L.rack('onprem', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black' }, g); }
  L.card('onprem', [['CapEx', 50, '#a6e05a']], 0.2, 0.08, -0.55, 0.36, 0.2);
  { const g = K.group(0.8, 0.05, -0.05); g.scale.setScalar(0.14); L.building('cloud', 0, 0, 4.2, 3.0, 1.0, { stripe: 'orange', roof: false }, g); }
  for (const [dx, dy, r] of [[-0.15, 0.48, 0.13], [0.0, 0.53, 0.16], [0.16, 0.48, 0.12], [0.06, 0.45, 0.12], [-0.06, 0.45, 0.12]]) K.sphere('cloud', r, { color: 0xeef3f8, roughness: 0.9 }, 0.8 + dx, dy, -0.05);
  L.screen('cloud', (c, W, H) => { c.fillStyle = '#8fc0ff'; c.font = F(800, 60); c.fillText('OpEx', 30, 80); c.fillStyle = '#e8edf2'; c.font = F(700, 40); c.fillText('$ / GPU-hour', 30, 150); }, 0.2, 0.12, 1.15, 0.05, 0.3, null, { stand: 0.08, ry: -0.3 });
  K.tube('burst', [[-0.6, 0.35, 0], [-0.3, 0.6, 0], [0.3, 0.6, 0], [0.6, 0.45, 0]], 0.01, { color: 0xff8a3d, emissive: 0x401800 });
  K.tube('egress', [[1.05, 0.2, 0.2], [1.25, 0.25, 0.5]], 0.006, { color: 0xffc233, emissive: 0x403000 }); L.coins('egress', 4, 1.3, 0.05, 0.55);
  for (let i = 0; i < 4; i++) K.cyl('data', 0.13 - i * 0.01, 0.06, { color: 0x2f6fbf, metalness: 0.5 }, 0, 0.08 + i * 0.065, 0.75, null, null, null, 32);
  K.flow('burst', 0xff8a3d, [[[-0.6, 0.37, 0], [-0.3, 0.62, 0], [0.3, 0.62, 0], [0.6, 0.47, 0]]], { size: 0.016, gap: 0.05, speed: 0.4 });
  C('onprem', 'cheaper at 24/7 load', '#a6e05a', -0.8, 0.55, 0); C('cloud', 'elastic · pay per use', '#8fc0ff', 0.8, 0.72, 0); C('burst', 'peaks → cloud', '#ffb07a', 0, 0.75, 0);
  C('egress', 'egress fees', '#ffd35a', 1.3, 0.25, 0.55); C('data', 'compute goes to data', '#8fc0ff', 0, 0.42, 0.75);
  K.pin('onprem', [-1.15, 0.06, 0.35]); K.pin('cloud', [0.45, 0.06, 0.35]); K.pin('burst', [-0.3, 0.7, 0]); K.pin('egress', [1.2, 0.06, 0.75]); K.pin('data', [-0.25, 0.06, 0.95]);
  K.cam('home', [0.0, 1.3, 2.5], [0.1, 0.25, 0.15], { k: 1.0 });
  K.cam('poster', [0.0, 1.2, 2.4], [0.1, 0.25, 0.15], { k: 0.95 });
  for (const k of ['onprem', 'cloud']) K.cam(k, [0.2, 0.7, 1.3], [0, 0, 0], { k: 1.5 }); K.cam('burst', [0, 0.8, 1.6], [0, 0, 0], { k: 1.3 }); K.cam('egress', [-0.2, 0.6, 1.2], [0, 0, 0], { k: 2.5 }); K.cam('data', [0.2, 0.6, 1.2], [0, 0, 0], { k: 2.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
