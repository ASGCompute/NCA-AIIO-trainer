// ASG-CF 4.3 · Redundancy and Tier: a UPS row in N+1 (one spare lit green), two independent paths A (blue) and B (orange) feeding a rack
// with dual power supplies (2N), Tier I–IV steps with a certificate plaque, and a training hall with checkpoints next to an inference service.
FIG3D.def('asgf-4-3', (K) => {
  const L = K.L, THREE = K.THREE, rr = L.rr;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const card = (part, lines, w, h, x, y, z, parent, o = {}) => {
    const t = K.tex((c, W, H) => {
      rr(c, 3, 3, W - 6, H - 6, 18, o.bg || '#101418'); c.strokeStyle = o.edge || '#3a414b'; c.lineWidth = 4; c.stroke();
      lines.forEach(([txt, sz, col], i) => { c.fillStyle = col || '#e8edf2'; c.font = `800 ${sz}px Inter, Arial, sans-serif`; c.textAlign = 'center'; c.fillText(txt, W / 2, (H / (lines.length + 1)) * (i + 1) + sz * 0.35); });
    }, 512, Math.round(512 * h / w));
    const m = K.mat({ color: 0xffffff, roughness: 0.45, emissive: 0xffffff, emissiveIntensity: 0.25, emissiveMap: t }, part, { map: t });
    const G = K.group(x, y, z, parent); if (o.ry) G.rotation.y = o.ry; if (o.rx) G.rotation.x = o.rx;
    const b = K.mat({ color: 0x1b1d20, metalness: 0.5, roughness: 0.4 }, part);
    K.box(part, w, h, 0.012, [b, b, b, b, m, b], 0, 0, 0, G); return G;
  };
  const plinthM = K.mat({ color: 0x14202d, roughness: 0.85, envMapIntensity: 0.25 });
  const plinth = (x, z, w, d, col) => { K.rbox(null, w, 0.05, d, 0.02, plinthM, x, 0.025, z); const m = K.mat({ color: col, emissive: col, emissiveIntensity: 0.35, roughness: 0.4 }); m.userData.keep = true; K.box(null, w + 0.01, 0.008, 0.012, m, x, 0.05, z + d / 2); };
  const P = 0.05;

  // ---------- N+1: four UPS units, the fourth is the spare ----------
  const NX = -1.55, NZ = -0.2;
  plinth(NX, NZ, 1.35, 0.8, 0x7bd389);
  { const G = K.group(NX, P, NZ); G.scale.setScalar(0.5); L.cabinets('n1', 0, 0, 0, 4, 'ups', { w: 0.62 }, G); }
  const spare = K.mat({ color: 0x2f9e4f, emissive: 0x2f9e4f, emissiveIntensity: 0.6, roughness: 0.4 }, 'n1'); spare.userData.keep = true;
  K.box('n1', 0.3, 0.012, 0.42, spare, NX + 0.465, P + 0.006, NZ + 0.02);
  card('n1', [['N = 3', 80, '#e8edf2']], 0.5, 0.12, NX - 0.15, P + 1.12, NZ + 0.05);
  card('n1', [['+1', 110, '#7bd389']], 0.2, 0.14, NX + 0.465, P + 1.12, NZ + 0.05);
  K.flow('n1', 0x7bd389, [0, 1, 2].map((i) => [[NX - 0.465 + i * 0.31, P + 1.0, NZ + 0.1], [NX - 0.465 + i * 0.31, P + 1.0, NZ + 0.5], [NX, P + 0.1, NZ + 0.75]]), { size: 0.016, gap: 0.08, speed: 0.4 });

  // ---------- 2N: two switchboards, two busways, a rack with two power supplies ----------
  const TX = 0.05, TZ = -0.25;
  plinth(TX, TZ, 1.4, 1.2, 0x5fb3ff);
  const swA = K.group(TX - 0.45, P, TZ - 0.38); swA.scale.setScalar(0.5); L.cabinets('twoN', 0, 0, 0, 2, 'swg', { base: '#cfe0f5' }, swA);
  const swB = K.group(TX + 0.45, P, TZ - 0.38); swB.scale.setScalar(0.5); L.cabinets('twoN', 0, 0, 0, 2, 'swg', { base: '#f5ddcc' }, swB);
  card('twoN', [['A', 120, '#5fb3ff']], 0.14, 0.14, TX - 0.45, P + 1.1, TZ - 0.36);
  card('twoN', [['B', 120, '#ff8a3d']], 0.14, 0.14, TX + 0.45, P + 1.1, TZ - 0.36);
  { const G = K.group(TX, P, TZ + 0.3); G.scale.setScalar(0.5); L.rack('twoN', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, G); }
  const busA = K.mat({ color: 0x2f6fbf, metalness: 0.5, roughness: 0.4 }, 'twoN'), busB = K.mat({ color: 0xd8662a, metalness: 0.5, roughness: 0.4 }, 'twoN');
  K.tube('twoN', [[TX - 0.45, P + 0.97, TZ - 0.38], [TX - 0.45, P + 1.25, TZ - 0.38], [TX - 0.1, P + 1.25, TZ + 0.25], [TX - 0.1, P + 1.0, TZ + 0.25]], 0.025, busA, null, { straight: true });
  K.tube('twoN', [[TX + 0.45, P + 0.97, TZ - 0.38], [TX + 0.45, P + 1.25, TZ - 0.38], [TX + 0.1, P + 1.25, TZ + 0.25], [TX + 0.1, P + 1.0, TZ + 0.25]], 0.025, busB, null, { straight: true });
  K.flow('a', 0x5fb3ff, [[[TX - 0.45, P + 1.0, TZ - 0.38], [TX - 0.45, P + 1.3, TZ - 0.38], [TX - 0.1, P + 1.3, TZ + 0.25], [TX - 0.1, P + 1.0, TZ + 0.25]]], { size: 0.02, gap: 0.07, speed: 0.45 });
  K.flow('b', 0xff8a3d, [[[TX + 0.45, P + 1.0, TZ - 0.38], [TX + 0.45, P + 1.3, TZ - 0.38], [TX + 0.1, P + 1.3, TZ + 0.25], [TX + 0.1, P + 1.0, TZ + 0.25]]], { size: 0.02, gap: 0.07, speed: 0.45 });
  card('twoN', [['PSU A + PSU B', 56, '#e8edf2']], 0.4, 0.09, TX, P + 0.2, TZ + 0.6, null, { rx: -0.3 });

  // ---------- Tier I–IV steps and a certificate ----------
  const RX = 1.6, RZ = -0.25;
  plinth(RX, RZ, 1.2, 1.0, 0xffc233);
  const tiers = ['TIER I', 'TIER II', 'TIER III', 'TIER IV'], cols = ['#6b737b', '#8a939c', '#e0a100', '#e2560a'];
  tiers.forEach((t, i) => {
    const h = 0.12 + i * 0.14, x = RX - 0.42 + i * 0.28;
    const face = K.tex((c, W, H) => { c.fillStyle = cols[i]; c.fillRect(0, 0, W, H); c.fillStyle = '#ffffff'; c.font = '800 46px Inter, Arial'; c.textAlign = 'center'; c.save(); c.translate(W / 2, H - 30); c.fillText(t, 0, 0); c.restore(); }, 256, Math.max(96, Math.round(256 * h / 0.26)));
    const side = K.mat({ color: new THREE.Color(cols[i]).getHex(), roughness: 0.45, metalness: 0.1 }, 'tier');
    K.box('tier', 0.26, h, 0.5, [side, side, side, side, K.mat({ color: 0xffffff, roughness: 0.45 }, 'tier', { map: face }), side], x, P + h / 2, RZ - 0.1);
  });
  { const G = K.group(RX + 0.05, P, RZ + 0.38); G.rotation.x = -0.25;
    K.cyl('cert', 0.008, 0.3, 'steel', 0, 0.15, -0.02, G, null, null, 8);
    const ct = K.tex((c, W, H) => { c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, W, H); c.strokeStyle = '#b08d3a'; c.lineWidth = 10; c.strokeRect(14, 14, W - 28, H - 28); c.fillStyle = '#2a2d31'; c.font = '800 40px Inter, Arial'; c.textAlign = 'center'; c.fillText('TIER III', W / 2, 90); c.font = '600 26px Inter, Arial'; c.fillText('CERTIFIED FACILITY', W / 2, 132); c.fillStyle = '#c9a54a'; c.beginPath(); c.arc(W / 2, 200, 34, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = '800 36px Inter'; c.fillText('✓', W / 2, 213); }, 384, 256);
    K.box('cert', 0.3, 0.2, 0.01, K.mat({ color: 0xffffff, roughness: 0.6 }, 'cert', { map: ct }), 0, 0.38, 0, G); }

  // ---------- training (checkpoint) vs inference (clients) ----------
  const LX = -1.0, IX = 1.0, FZ = 1.6;
  plinth(LX, FZ, 1.1, 0.7, 0x9aa4b2); plinth(IX, FZ, 1.1, 0.7, 0xff6a13);
  for (let i = 0; i < 3; i++) { const G = K.group(LX - 0.3 + i * 0.22, P, FZ - 0.08); G.scale.setScalar(0.35); L.rack('train', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, G); }
  const disk = K.mat({ color: 0x5fb3ff, roughness: 0.35, metalness: 0.3 }, 'train');
  for (let k = 0; k < 3; k++) K.cyl('train', 0.08, 0.035, disk, LX + 0.38, P + 0.04 + k * 0.045, FZ + 0.12, null, null, null, 32);
  card('train', [['checkpoint', 60, '#5fb3ff']], 0.3, 0.08, LX + 0.38, P + 0.3, FZ + 0.12);
  K.flow('ckpt', 0x5fb3ff, [[[LX + 0.1, P + 0.5, FZ], [LX + 0.3, P + 0.5, FZ + 0.1], [LX + 0.38, P + 0.2, FZ + 0.12]], [[LX + 0.38, P + 0.2, FZ + 0.2], [LX + 0.1, P + 0.35, FZ + 0.25], [LX - 0.1, P + 0.5, FZ]]], { size: 0.016, gap: 0.07, speed: 0.35 });
  for (let i = 0; i < 2; i++) { const G = K.group(IX - 0.3 + i * 0.22, P, FZ - 0.08); G.scale.setScalar(0.35); L.rack('infer', 0, 0, 0, { fill: 'gpu', n: 4, door: true, frame: 'black' }, G); }
  const scr = K.tex((c, W, H) => { c.fillStyle = '#0d1014'; c.fillRect(0, 0, W, H); for (let i = 0; i < 3; i++) rr(c, 10, 12 + i * 34, W - 20, 22, 8, i === 2 ? '#ff8a3d' : '#2a3038'); }, 128, 120);
  const lap = [[IX + 0.25, FZ - 0.1], [IX + 0.4, FZ + 0.08], [IX + 0.2, FZ + 0.22]];
  lap.forEach(([x, z]) => { const l = K.group(x, P, z); l.rotation.y = -0.6; K.rbox('infer', 0.1, 0.005, 0.07, 0.002, { color: 0x9aa0a7, metalness: 0.8, roughness: 0.3 }, 0, 0.003, 0, l); const lid = K.group(0, 0.005, -0.033, l); lid.rotation.x = -0.3; const bm = K.mat({ color: 0x9aa0a7, metalness: 0.8, roughness: 0.3 }, 'infer'); K.box('infer', 0.1, 0.065, 0.003, [bm, bm, bm, bm, K.mat({ color: 0xffffff, roughness: 0.4, emissive: 0xffffff, emissiveIntensity: 0.3, emissiveMap: scr }, 'infer', { map: scr }), bm], 0, 0.033, 0, lid); });
  K.flow('req', 0xff8a3d, lap.map(([x, z]) => [[x, P + 0.08, z], [(x + IX - 0.2) / 2, P + 0.45, (z + FZ) / 2], [IX - 0.2, P + 0.5, FZ - 0.08]]), { size: 0.016, gap: 0.07, speed: 0.5 });
  card('infer', [['24/7', 80, '#ff8a3d']], 0.2, 0.1, IX - 0.2, P + 0.85, FZ - 0.08);

  K.pin('n1', [NX, P + 1.35, NZ]); K.pin('twoN', [TX, P + 1.5, TZ]); K.pin('tier', [RX + 0.3, P + 0.75, RZ - 0.1]);
  K.pin('cert', [RX + 0.05, P + 0.6, RZ + 0.38]); K.pin('train', [LX, P + 0.85, FZ]); K.pin('infer', [IX, P + 1.05, FZ]);
  K.cam('home', [0.1, 3.4, 5.2], [0.05, 0.4, 0.5], { k: 0.8 });
  K.cam('poster', [0.4, 3.3, 5.0], [0.1, 0.4, 0.5], { k: 0.8 });
  K.cam('n1', [-1.3, 1.9, 1.7], [NX, 0.6, NZ], { k: 1.25 });
  K.cam('twoN', [0.4, 1.6, 2.6], [TX, 0.7, TZ], { k: 1.2 });
  K.cam('tier', [2.4, 1.3, 2.3], [RX, 0.35, RZ], { k: 1.3 });
  K.cam('cert', [2.2, 1.0, 2.0], [RX + 0.05, 0.4, RZ + 0.38], { k: 1.6 });
  K.cam('train', [-0.6, 1.3, 3.0], [LX, 0.3, FZ], { k: 1.3 });
  K.cam('infer', [1.3, 1.3, 3.0], [IX, 0.3, FZ], { k: 1.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, {}, { cam: 'home' }] };
});
