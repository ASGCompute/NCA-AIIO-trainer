// ASG-CF 4.1 · Power and rack density: an electricity meter (kW now, kWh counted), a feed cable with a clamp meter (8 kW / 230 V ≈ 35 A),
// an enterprise rack next to two AI racks with kW bars, a 125-node cluster block (≈1.75 MW IT) and IT vs grid bars. Own drawing, approximate numbers.
FIG3D.def('asgf-4-1', (K) => {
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
  const floor = K.tex((c, W, H) => { c.fillStyle = '#c9ccce'; c.fillRect(0, 0, W, H); c.strokeStyle = '#9da2a6'; c.lineWidth = 3; for (let i = 0; i <= W; i += W / 8) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, H); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(W, i); c.stroke(); } }, 512, 512);
  K.box(null, 2.4, 0.04, 1.6, K.mat({ color: 0xffffff, roughness: 0.7 }, null, { map: floor }), -0.15, 0.02, 0);
  const F = 0.04;

  // ---------- racks: enterprise (servers) and two AI racks (HGX air, liquid-cooled dense) ----------
  const RX = [-0.85, -0.1, 0.65];
  L.rack('enterprise', RX[0], F, 0, { fill: 'servers', door: true });
  L.rack('ai', RX[1], F, 0, { fill: 'gpu', n: 4, door: true });
  L.rack('ai', RX[2], F, 0, { fill: 'gpu', n: 5, frame: 'black', side: 'black' });
  for (const [c, dx] of [[0x2f7fd8, -0.12], [0xd8452f, 0.12]]) K.tube('ai', [[RX[2] + dx, F + 2.0, -0.5], [RX[2] + dx, F + 2.35, -0.5], [RX[2] + dx, F + 2.35, -0.9], [RX[2] + dx, F + 0.05, -0.9]], 0.035, { color: c, roughness: 0.35, metalness: 0.1 }, null, { seg: 40 });
  // kW bars beside each rack (height ~ kW)
  const bar = (part, x, kw, col, lab) => {
    const h = 0.08 + kw * 0.0062, m = K.mat({ color: col, roughness: 0.4, metalness: 0.1, emissive: 0x000000 }, part); m.userData.keep = true;
    K.rbox(part, 0.1, h, 0.1, 0.02, m, x, F + h / 2, 0.68);
    card(part, [[lab, 92, '#ffffff']], 0.3, 0.12, x, F + h + 0.1, 0.68, null, { rx: -0.2 });
  };
  bar('enterprise', RX[0], 8, 0x2f9e4f, '8 kW');
  bar('ai', RX[1], 45, 0xe0a100, '45 kW');
  bar('ai', RX[2], 130, 0xe2560a, '130 kW');

  // ---------- meter: kW now, kWh counted ----------
  const MX = -1.95, MZ = 0.35;
  { const G = K.group(MX, 0, MZ); G.rotation.y = 0.5;
    K.rbox('meter', 0.1, 1.2, 0.1, 0.02, { color: 0x8d949b, metalness: 0.7, roughness: 0.35 }, 0, 0.6, -0.05, G);
    K.rbox('meter', 0.46, 0.62, 0.16, 0.04, { color: 0xe6e8e6, metalness: 0.3, roughness: 0.45 }, 0, 1.35, 0, G);
    const disp = K.tex((c, W, H) => { c.fillStyle = '#10161b'; c.fillRect(0, 0, W, H); c.fillStyle = '#7bd389'; c.font = '800 70px monospace'; c.textAlign = 'right'; c.fillText('8.0 kW', W - 24, 92); c.fillStyle = '#ffc233'; c.fillText('192 kWh', W - 24, 200); c.fillStyle = '#9aa4b2'; c.font = '600 30px Inter, Arial'; c.textAlign = 'left'; c.fillText('now', 22, 92 - 50); c.fillText('24 h', 22, 200 - 50); }, 512, 240);
    K.box('meter', 0.36, 0.17, 0.01, K.mat({ color: 0xffffff, roughness: 0.4, emissive: 0xffffff, emissiveIntensity: 0.4, emissiveMap: disp }, 'meter', { map: disp }), 0, 1.47, 0.081, G);
    card('meter', [['kW × h = kWh', 60, '#ffc233']], 0.4, 0.1, 0, 1.2, 0.09, G); }
  K.flow('kw', 0x7bd389, [[[MX + 0.05, 1.0, MZ], [MX + 0.4, 0.3, MZ - 0.1], [-1.25, F + 0.05, 0.2], [RX[0], F + 0.05, 0.2]]], { size: 0.02, gap: 0.08, speed: 0.4 });

  // ---------- current: feed cable with a clamp meter ----------
  const AX = -1.35, AZ = 0.55;
  K.tube('amps', [[MX + 0.05, 0.9, MZ + 0.05], [AX, 0.6, AZ], [AX + 0.3, F + 0.04, AZ - 0.2], [RX[0] - 0.2, F + 0.04, 0.45]], 0.022, { color: 0x1b1c1f, roughness: 0.6 }, null, { seg: 40 });
  { const G = K.group(AX, 0.62, AZ); G.rotation.z = 0.5;
    K.rbox('amps', 0.12, 0.22, 0.05, 0.02, { color: 0xffc233, roughness: 0.5 }, 0, -0.14, 0, G);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.018, 12, 32), K.mat({ color: 0x1b1c1f, roughness: 0.5 }, 'amps')); ring.userData.part = 'amps'; G.add(ring);
    card('amps', [['35 A', 120, '#7bd389']], 0.1, 0.07, 0, -0.12, 0.03, G); }
  card('amps', [['8 kW ÷ 230 V', 54, '#e8edf2'], ['≈ 35 A', 72, '#7bd389']], 0.42, 0.2, AX + 0.05, 0.98, AZ + 0.05, null, { ry: 0.4 });
  K.flow('amp', 0xffd23f, [[[MX + 0.05, 0.9, MZ + 0.05], [AX, 0.6, AZ], [AX + 0.3, F + 0.06, AZ - 0.2], [RX[0] - 0.2, F + 0.06, 0.45]]], { size: 0.018, gap: 0.07, speed: 0.5 });

  // ---------- cluster: 125 HGX nodes (= 1,000 GPUs) as a block of small boxes ----------
  const CX = 2.0, CZ = -0.55;
  K.cyl(null, 0.75, 0.05, K.mat({ color: 0x14202d, roughness: 0.85 }), CX, 0.025, CZ, null, null, 0.73, 64);
  const nodes = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) for (let k = 0; k < 5; k++) nodes.push([CX - 0.4 + c * 0.2, 0.08 + k * 0.085, CZ - 0.4 + r * 0.2]);
  const tNode = K.tex((c, W, H) => { c.fillStyle = '#1c1e22'; c.fillRect(0, 0, W, H); L.hex(c, 6, W - 6, 6, H - 6, '#0b0c0e', 5, 2); c.fillStyle = '#76b900'; c.fillRect(W - 14, 6, 6, 4); }, 128, 48);
  K.inst('cluster', 0.17, 0.07, 0.17, K.mat({ color: 0xffffff, metalness: 0.6, roughness: 0.4 }, 'cluster', { map: tNode }), nodes);
  card('cluster', [['125 × 8 GPU', 64, '#e8edf2'], ['× 14 kW ≈ 1.75 MW', 58, '#ffc233']], 0.6, 0.24, CX, 0.75, CZ + 0.15, null, { rx: -0.15 });

  // ---------- IT vs grid: two stacked bars ----------
  const GX = 2.55, GZ = 1.05;
  const seg = (part, x, y0, h, col) => { const m = K.mat({ color: col, roughness: 0.35, metalness: 0.1, emissive: 0x000000 }, part); m.userData.keep = true; K.rbox(part, 0.22, h, 0.26, 0.02, m, x, y0 + h / 2, GZ); };
  seg('itgrid', GX - 0.2, 0, 0.56, 0x1f6fc4);
  seg('itgrid', GX + 0.2, 0, 0.56, 0x1f6fc4); seg('itgrid', GX + 0.2, 0.56, 0.12, 0x6b737b); seg('itgrid', GX + 0.2, 0.68, 0.04, 0xb8321f);
  card('itgrid', [['IT', 80, '#5fb3ff'], ['20 MW', 64, '#e8edf2']], 0.24, 0.18, GX - 0.2, 0.7, GZ + 0.12);
  card('itgrid', [['GRID', 64, '#e8edf2'], ['≈ 25 MW', 64, '#e8edf2']], 0.28, 0.18, GX + 0.2, 0.86, GZ + 0.12);
  card('itgrid', [['cooling + losses', 44, '#9aa4b2']], 0.36, 0.06, GX + 0.52, 0.64, GZ, null, { ry: -0.4 });
  K.flow('it', 0x5fb3ff, [[[CX, 0.55, CZ + 0.4], [CX - 0.1, 0.6, (CZ + GZ) / 2], [GX - 0.2, 0.6, GZ]]], { size: 0.02, gap: 0.08, speed: 0.4 });
  K.flow('grid', 0xd8d8d8, [[[GX + 0.2, 1.4, GZ - 0.6], [GX + 0.2, 1.3, GZ - 0.2], [GX + 0.2, 0.75, GZ]]], { size: 0.018, gap: 0.07, speed: 0.4 });

  K.pin('meter', [MX, 1.8, MZ]); K.pin('amps', [AX, 1.15, AZ]);
  K.pin('enterprise', [RX[0], F + 2.15, 0]); K.pin('ai', [(RX[1] + RX[2]) / 2, F + 2.2, 0]);
  K.pin('cluster', [CX, 0.95, CZ]); K.pin('itgrid', [GX, 1.05, GZ]);
  K.cam('home', [0.1, 2.4, 5.6], [0.05, 0.75, 0.1], { k: 0.85 });
  K.cam('poster', [0.4, 2.3, 5.4], [0.05, 0.75, 0.1], { k: 0.9 });
  K.cam('meter', [-1.0, 1.6, 2.8], [MX, 1.0, MZ], { k: 1.5 });
  K.cam('amps', [-0.6, 1.5, 2.8], [AX, 0.6, AZ], { k: 1.6 });
  K.cam('enterprise', [-0.5, 1.5, 3.2], [RX[0], 1.0, 0.2], { k: 1.25 });
  K.cam('ai', [0.5, 1.6, 3.4], [(RX[1] + RX[2]) / 2, 1.0, 0.2], { k: 1.1 });
  K.cam('cluster', [2.6, 1.9, 2.2], [CX, 0.4, CZ], { k: 1.25 });
  K.cam('itgrid', [3.2, 1.3, 3.3], [GX, 0.45, GZ], { k: 1.7 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, { cam: 'home' }] };
});
