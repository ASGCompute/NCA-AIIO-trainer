// ASG-CF 5.2 · PUE: power from a grid meter splits into three streams (IT to a rack row, cooling to coolers, losses at UPS and transformer),
// a standing PUE dial (1.0 ideal, 1.1–1.2 new liquid halls, 1.5+ old) and a meter calculation card. Own drawing, approximate numbers.
FIG3D.def('asgf-5-2', (K) => {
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
  const plinthM = K.mat({ color: 0x14202d, metalness: 0.1, roughness: 0.85, envMapIntensity: 0.25 });
  const plinth = (x, z, r, col) => { K.cyl(null, r, 0.05, plinthM, x, 0.025, z, null, null, r - 0.02, 64); const m = K.mat({ color: col, emissive: col, emissiveIntensity: 0.35, roughness: 0.4 }); m.userData.keep = true; const t = new THREE.Mesh(new THREE.TorusGeometry(r - 0.005, 0.007, 8, 72), m); t.rotation.x = Math.PI / 2; t.position.set(x, 0.05, z); K.scene.add(t); };
  const P = 0.05;

  // ---------- grid: pylon, transformer and the site meter ----------
  const GX = -1.75, GZ = 0.1;
  plinth(GX, GZ, 0.5, 0x9aa4b2);
  L.pylon('grid', GX - 0.2, GZ - 0.25, 0.9);
  { const G = K.group(GX + 0.18, P, GZ + 0.05); K.rbox('grid', 0.06, 0.55, 0.06, 0.01, 'steel', 0, 0.27, 0, G); K.rbox('grid', 0.3, 0.24, 0.1, 0.02, { color: 0xe6e8e6, metalness: 0.3, roughness: 0.45 }, 0, 0.62, 0, G);
    const d = K.tex((c, W, H) => { c.fillStyle = '#10161b'; c.fillRect(0, 0, W, H); c.fillStyle = '#e8edf2'; c.font = '800 80px monospace'; c.textAlign = 'center'; c.fillText('2.5 MW', W / 2, 110); }, 512, 160);
    K.box('grid', 0.24, 0.08, 0.01, K.mat({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.4, emissiveMap: d }, 'grid', { map: d }), 0, 0.64, 0.052, G); }

  // ---------- IT: a short rack row ----------
  const IX = 0.2, IZ = -0.75;
  plinth(IX, IZ, 0.6, 0x5fb3ff);
  for (let i = 0; i < 5; i++) { const g = K.group(IX - 0.4 + i * 0.2, P, IZ); g.scale.setScalar(0.32); L.rack('it', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, g); }
  card('it', [['IT  2.0 MW', 64, '#5fb3ff']], 0.46, 0.1, IX, P + 0.85, IZ + 0.1);

  // ---------- cooling: dry coolers and pumps ----------
  const CX = 0.35, CZ = 0.55;
  plinth(CX, CZ, 0.5, 0xbfc6cc);
  for (let k = 0; k < 3; k++) L.drycooler('cooling', CX - 0.27 + k * 0.27, P, CZ - 0.05, 0.22);
  for (let k = 0; k < 2; k++) K.cyl('cooling', 0.05, 0.12, { color: 0x2f6fbf, metalness: 0.5, roughness: 0.4 }, CX - 0.1 + k * 0.2, P + 0.06, CZ + 0.3, null, null, null, 20);
  card('cooling', [['≈ 0.4 MW', 64, '#cfd6dc']], 0.36, 0.1, CX, P + 0.62, CZ + 0.15);

  // ---------- losses: UPS and a transformer giving off heat ----------
  const LX = -0.75, LZ = 1.2;
  plinth(LX, LZ, 0.42, 0xd8452f);
  { const g = K.group(LX - 0.12, P, LZ - 0.05); g.scale.setScalar(0.26); L.cabinets('losses', 0, 0, 0, 2, 'ups', {}, g); }
  L.transformer('losses', LX + 0.2, P, LZ, 0.24);
  card('losses', [['≈ 0.1 MW', 64, '#ff7a6a']], 0.34, 0.1, LX, P + 0.5, LZ + 0.12);

  // ---------- streams ----------
  const S0 = [GX + 0.18, P + 0.4, GZ + 0.05], J = [-0.95, P + 0.45, 0.15];
  const fan = (n, a, b, mid, dz) => Array.from({ length: n }, (_, i) => { const o = (i - (n - 1) / 2) * dz; return [[a[0], a[1], a[2] + o], [mid[0], mid[1], mid[2] + o], [b[0], b[1], b[2] + o * 0.6]]; });
  K.flow('it', 0x5fb3ff, [...fan(4, S0, J, [(S0[0] + J[0]) / 2, J[1] + 0.12, (S0[2] + J[2]) / 2], 0.03), ...fan(4, J, [IX - 0.2, P + 0.6, IZ + 0.15], [-0.5, P + 0.6, -0.4], 0.03)], { size: 0.02, gap: 0.08, speed: 0.45 });
  K.flow('cool', 0xc9d1d8, [[S0, [(S0[0] + J[0]) / 2, J[1] + 0.12, (S0[2] + J[2]) / 2 + 0.06], J], [J, [-0.3, P + 0.5, 0.5], [CX - 0.1, P + 0.4, CZ]]], { size: 0.02, gap: 0.08, speed: 0.45 });
  K.flow('loss', 0xff5a3d, [[J, [-0.9, P + 0.5, 0.7], [LX, P + 0.35, LZ - 0.1]], [[LX, P + 0.35, LZ], [LX + 0.05, P + 0.7, LZ + 0.05], [LX + 0.1, P + 1.0, LZ]]], { size: 0.016, gap: 0.09, speed: 0.4 });

  // ---------- PUE dial ----------
  const DX = 1.6, DZ = -0.05;
  plinth(DX, DZ, 0.45, 0xffc233);
  { const G = K.group(DX, P, DZ); G.rotation.y = -0.35;
    K.rbox('pue', 0.06, 0.45, 0.06, 0.01, 'steel', 0, 0.22, -0.02, G);
    const dial = K.tex((c, W, H) => {
      c.fillStyle = '#0f1318'; c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 4, 0, 7); c.fill();
      const cx = W / 2, cy = H * 0.6, R = W * 0.38, a0 = Math.PI * 0.85, a1 = Math.PI * 2.15, val = (v) => a0 + (v - 1) / 1 * (a1 - a0);
      const zone = (v0, v1, col) => { c.strokeStyle = col; c.lineWidth = 34; c.beginPath(); c.arc(cx, cy, R, val(v0), val(v1)); c.stroke(); };
      zone(1.0, 1.2, '#2f9e4f'); zone(1.2, 1.5, '#e0a100'); zone(1.5, 2.0, '#d8452f');
      c.fillStyle = '#e8edf2'; c.font = '700 30px Inter, Arial'; c.textAlign = 'center';
      [1.0, 1.2, 1.5, 2.0].forEach((v) => { const a = val(v); c.fillText(v.toFixed(1), cx + Math.cos(a) * (R - 56), cy + Math.sin(a) * (R - 56) + 10); });
      c.font = '800 62px Inter, Arial'; c.fillText('PUE', cx, cy + 92);
      c.font = '600 24px Inter, Arial'; c.fillStyle = '#9aa4b2'; c.fillText('total ÷ IT', cx, cy + 128);
    }, 512, 512);
    K.cyl('pue', 0.26, 0.02, K.mat({ color: 0x2a2d31, metalness: 0.7, roughness: 0.35 }, 'pue'), 0, 0.72, 0, G, 'z', null, 48);
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.245, 48), K.mat({ color: 0xffffff, roughness: 0.4, emissive: 0xffffff, emissiveIntensity: 0.25, emissiveMap: dial }, 'pue', { map: dial })); face.position.set(0, 0.72, 0.012); face.userData.part = 'pue'; G.add(face);
    const nd = K.group(0, 0.72 - 0.245 * 0.2, 0.02, G); const a = Math.PI * 0.85 + 0.25 * Math.PI * 1.3;
    nd.rotation.z = -(a) + Math.PI / 2 - Math.PI; // point the needle at 1.25
    K.box('pue', 0.012, 0.17, 0.006, { color: 0xff6a13, emissive: 0xff6a13, emissiveIntensity: 0.4 }, 0, 0.085, 0, nd);
    K.cyl('pue', 0.018, 0.012, 'steel', 0, 0, 0, nd, 'z', null, 16); }
  card('pue', [['2.5 ÷ 2.0 = 1.25', 60, '#ffc233']], 0.44, 0.1, DX, P + 0.08, DZ + 0.34, null, { rx: -0.6 });

  // ---------- meter calculation ----------
  const MX = 1.55, MZ = 1.25;
  plinth(MX, MZ, 0.38, 0x7bd389);
  card('calc', [['1 300 MWh ÷ 1 000 MWh', 36, '#e8edf2'], ['PUE = 1.3', 72, '#7bd389']], 0.5, 0.24, MX, P + 0.2, MZ, null, { rx: -0.35 });
  for (let k = 0; k < 2; k++) { const g = K.group(MX - 0.18 + k * 0.36, P, MZ - 0.12); K.rbox('calc', 0.14, 0.2, 0.06, 0.01, { color: 0xe6e8e6, metalness: 0.3, roughness: 0.45 }, 0, 0.1, 0, g);
    const t = K.tex((c, W, H) => { c.fillStyle = '#10161b'; c.fillRect(0, 0, W, H); c.fillStyle = k ? '#5fb3ff' : '#e8edf2'; c.font = '800 44px monospace'; c.textAlign = 'center'; c.fillText(k ? 'IT' : 'ALL', W / 2, 50); }, 192, 72);
    K.box('calc', 0.1, 0.04, 0.005, K.mat({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.4, emissiveMap: t }, 'calc', { map: t }), 0, 0.15, 0.032, g); }

  K.pin('grid', [GX, 1.05, GZ]); K.pin('it', [IX, P + 1.05, IZ]); K.pin('cooling', [CX, P + 0.8, CZ]);
  K.pin('losses', [LX, P + 0.78, LZ]); K.pin('pue', [DX, P + 1.08, DZ]); K.pin('calc', [MX, P + 0.42, MZ]);
  K.cam('home', [0.0, 3.4, 4.2], [0.0, 0.3, 0.25], { k: 1.0 });
  K.cam('poster', [0.3, 3.3, 4.1], [0.0, 0.3, 0.25], { k: 1.0 });
  K.cam('grid', [-1.2, 1.4, 2.3], [GX, 0.45, GZ], { k: 1.3 });
  K.cam('it', [0.5, 1.4, 1.4], [IX, 0.3, IZ], { k: 1.25 });
  K.cam('cooling', [0.7, 1.5, 2.3], [CX, 0.15, CZ], { k: 1.5 });
  K.cam('losses', [-0.3, 1.5, 2.9], [LX, 0.3, LZ], { k: 1.6 });
  K.cam('pue', [1.4, 1.0, 1.9], [DX, 0.55, DZ], { k: 1.3 });
  K.cam('calc', [1.3, 1.1, 2.4], [MX, 0.2, MZ], { k: 1.5 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{ cam: 'home' }, {}, {}, {}, {}, { cam: 'home' }, {}, { cam: 'home' }] };
});
