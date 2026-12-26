// ASG-CF 5.3 · The AI hall: on the right a liquid-cooled zone (dense racks with hoses to a CDU) and a 1.4 t rack being rolled in from a door
// over a ramp; on the left an air-cooled hall with rows face to face (cold aisle, blue) and back to back (hot aisles, red) under containment.
FIG3D.def('asgf-5-3', (K) => {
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
  const tiles = (col, perf) => K.tex((c, W, H) => { c.fillStyle = col; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 3; for (let i = 0; i <= W; i += W / 4) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, H); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(W, i); c.stroke(); } if (perf) { c.fillStyle = 'rgba(0,0,0,0.25)'; for (let y = 6; y < H; y += 10) for (let x = 6; x < W; x += 10) c.fillRect(x, y, 4, 4); } }, 256, 256);
  const F = 0.04;

  // ================= left: air-cooled hall =================
  const AX = -1.2, S = 0.4, RW = 0.6 * S, RD = 1.1 * S, ZA = -0.34, ZB = 0.34;
  K.box(null, 1.8, F, 1.6, K.mat({ color: 0xffffff, roughness: 0.7 }, null, { map: tiles('#c9ccce') }), AX, F / 2, 0);
  const cold = K.mat({ color: 0xffffff, roughness: 0.6, emissive: 0x2f7fd8, emissiveIntensity: 0.12 }, 'aisles', { map: tiles('#9cc4ee', true) }); cold.userData.keep = true;
  K.box('aisles', 6 * RW, 0.004, 0.24, cold, AX, F + 0.002, 0);
  const hotM = K.mat({ color: 0xf0b3a8, roughness: 0.7, emissive: 0xd8452f, emissiveIntensity: 0.08 }, 'aisles'); hotM.userData.keep = true;
  for (const zz of [ZA - RD / 2 - 0.12, ZB + RD / 2 + 0.12]) K.box('aisles', 6 * RW, 0.004, 0.22, hotM, AX, F + 0.002, zz);
  for (let i = 0; i < 6; i++) {
    const x = AX - 2.5 * RW + i * RW, one = i === 1;
    const a = K.group(x, F, ZA); a.scale.setScalar(S); L.rack(one ? 'airhall' : 'aisles', 0, 0, 0, one ? { fill: 'gpu', n: 1, door: false } : { fill: 'servers', door: true }, a);
    const b = K.group(x, F, ZB); b.scale.setScalar(S); L.rack('aisles', 0, 0, 0, { fill: 'servers', door: true, ry: Math.PI }, b);
  }
  card('airhall', [['8 kW · 1 × HGX', 54, '#e8edf2']], 0.36, 0.08, AX - 1.5 * RW, F + 0.95, ZA - 0.05);
  // containment: glass roof and end doors over the cold aisle
  const glass = K.mat({ color: 0xbfd9f2, transparent: true, opacity: 0.32, roughness: 0.1, metalness: 0.1, side: THREE.DoubleSide }, 'contain');
  K.box('contain', 6 * RW, 0.01, 0.3, glass, AX, F + 2.0 * S + 0.02, 0);
  for (const sx of [-1, 1]) { const x = AX + sx * 3 * RW; K.box('contain', 0.012, 2.0 * S, 0.24, glass, x, F + S, 0); K.box('contain', 0.016, 2.0 * S, 0.012, { color: 0x8d949b, metalness: 0.7, roughness: 0.35 }, x, F + S, 0, null); }
  card('contain', [['containment', 54, '#9cc4ee']], 0.3, 0.07, AX, F + 2.0 * S + 0.12, 0, null, { rx: -0.4 });
  // air flows: cold up from the floor into the fronts, hot out of the backs up to the ceiling
  const cp = [], hp = [];
  for (let i = 0; i < 6; i += 1) { const x = AX - 2.5 * RW + i * RW;
    cp.push([[x, F + 0.01, 0], [x, F + 0.35, 0.0], [x, F + 0.4, ZA + RD / 2 - 0.02]]);
    cp.push([[x, F + 0.01, 0], [x, F + 0.5, 0.0], [x, F + 0.55, ZB - RD / 2 + 0.02]]);
    hp.push([[x, F + 0.45, ZA - RD / 2], [x, F + 0.6, ZA - RD / 2 - 0.12], [x, F + 1.1, ZA - RD / 2 - 0.15]]);
    hp.push([[x, F + 0.45, ZB + RD / 2], [x, F + 0.6, ZB + RD / 2 + 0.12], [x, F + 1.1, ZB + RD / 2 + 0.15]]); }
  K.flow('cold', 0x4fa3ff, cp, { size: 0.014, gap: 0.06, speed: 0.4 });
  K.flow('hot', 0xff5a3d, hp, { size: 0.014, gap: 0.06, speed: 0.4 });

  // ================= right: liquid-cooled zone =================
  const LX = 1.15, LS = 0.45;
  K.box(null, 1.7, F, 1.6, K.mat({ color: 0xffffff, roughness: 0.65 }, null, { map: tiles('#b9bdc0') }), LX, F / 2, 0);
  const RXs = [LX - 0.55, LX - 0.27, LX + 0.01];
  RXs.forEach((x) => { const g = K.group(x, F, -0.35); g.scale.setScalar(LS); L.rack('liquid', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black', side: 'black', door: false }, g); });
  { const g = K.group(LX + 0.45, F, -0.35); g.scale.setScalar(LS); L.cabinets('liquid', 0, 0, 0, 1, 'ups', { base: '#d7dde3' }, g); }
  card('liquid', [['CDU', 70, '#e8edf2']], 0.16, 0.07, LX + 0.45, F + 0.95, -0.15);
  const H = F + 2.0 * LS;
  for (const [col, dz] of [[0x2f7fd8, -0.05], [0xd8452f, 0.05]]) {
    K.tube('liquid', [[LX + 0.45, H, -0.35 + dz], [LX + 0.45, H + 0.12, -0.35 + dz], [RXs[0], H + 0.12, -0.35 + dz]], 0.018, { color: col, roughness: 0.35, metalness: 0.1 }, null, { straight: true });
    RXs.forEach((x) => K.tube('liquid', [[x, H + 0.12, -0.35 + dz], [x, H - 0.02, -0.35 + dz]], 0.012, { color: col, roughness: 0.35 }, null, { straight: true }));
  }
  K.flow('liq', 0x4fa3ff, [[[LX + 0.45, H + 0.12, -0.4], [RXs[0], H + 0.12, -0.4]]], { size: 0.016, gap: 0.06, speed: 0.5 });
  K.flow('liq', 0xff5a3d, [[[RXs[0], H + 0.12, -0.3], [LX + 0.45, H + 0.12, -0.3]]], { size: 0.016, gap: 0.06, speed: 0.5 });
  card('liquid', [['120+ kW', 72, '#ff8a3d']], 0.26, 0.08, RXs[1], H + 0.3, -0.35);

  // the heavy rack on a pallet jack, coming in from a door over a ramp
  const WX = LX + 0.85;
  { const wall = { color: 0xd9dcd8, roughness: 0.7 };
    K.box('path', 0.04, 0.9, 0.35, wall, WX, 0.45, 0.25); K.box('path', 0.04, 0.9, 0.35, wall, WX, 0.45, 0.95); K.box('path', 0.04, 0.2, 0.35, wall, WX, 0.8, 0.6);
    const ramp = K.box('path', 0.4, 0.02, 0.34, { color: 0x8d949b, metalness: 0.6, roughness: 0.4 }, WX + 0.2, 0.02, 0.6); ramp.rotation.z = 0.1; }
  const mv = K.group(LX + 0.45, F, 0.62);
  { K.rbox('weight', 0.3, 0.03, 0.5, 0.01, { color: 0xe0a100, roughness: 0.5 }, 0, 0.03, 0, mv);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) K.cyl('weight', 0.02, 0.02, 'black', sx * 0.11, 0.01, sz * 0.2, mv, 'x', null, 12);
    const g = K.group(0, 0.045, 0, mv); g.scale.setScalar(LS); L.rack('weight', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black', side: 'black', door: false, ry: -Math.PI / 2 }, g);
    card('weight', [['≈ 1.4 t', 90, '#ffc233']], 0.26, 0.1, 0, 1.05, 0.0, mv); }
  K.flow('move', 0xffc233, [[[WX + 0.4, F + 0.05, 0.6], [WX, F + 0.03, 0.6], [LX + 0.6, F + 0.02, 0.6], [LX + 0.1, F + 0.02, 0.15], [RXs[2] + 0.28, F + 0.02, -0.1]]], { size: 0.016, gap: 0.05, speed: 0.35 });
  card('path', [['door · ramp · lift · floor', 40, '#e8edf2']], 0.46, 0.07, WX + 0.05, 1.0, 0.6, null, { ry: -0.5 });

  K.pin('liquid', [RXs[1], H + 0.48, -0.35]); K.pin('weight', [LX + 0.45, 1.25, 0.62]); K.pin('path', [WX, 1.15, 0.6]);
  K.pin('airhall', [AX - 1.5 * RW, F + 1.08, ZA]); K.pin('aisles', [AX + RW, F + 1.15, ZB]); K.pin('contain', [AX - RW, F + 1.05, 0]);
  K.cam('home', [0.0, 3.2, 4.4], [0.0, 0.35, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 3.1, 4.3], [0.0, 0.35, 0.0], { k: 1.0 });
  K.cam('liquid', [0.2, 1.7, 1.6], [LX - 0.15, 0.5, -0.35], { k: 1.25 });
  K.cam('weight', [1.0, 1.3, 2.3], [LX + 0.45, 0.5, 0.62], { k: 1.6 });
  K.cam('path', [2.6, 1.5, 2.2], [WX - 0.2, 0.4, 0.5], { k: 1.4 });
  K.cam('airhall', [AX - 2.3, 1.2, 0.55], [AX - 1.5 * RW, 0.4, ZA + 0.1], { k: 2.2 });
  K.cam('aisles', [AX - 2.6, 1.6, 1.1], [AX, 0.3, 0], { k: 1.05 });
  K.cam('contain', [AX - 2.2, 2.0, 1.3], [AX, 0.4, 0], { k: 1.3 });
  K.light({ r: 3, c: [0, 0.5, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, { cam: 'home' }] };
});
