// ASG-CF 2.7 · Export control, general picture: a crated AI server rides a road of checks (ECCN tag, EAR rulebook, four question signs,
// a screening arch, red flags, a licence barrier) to the end user's data center; the rules follow it on reexport; a remote client reaches
// the data center over the network (cloud, KYC). Icons instead of words on signs; no countries, no thresholds. Own drawing, simplified.
FIG3D.def('asgf-2-7', (K) => {
  const L = K.L, rr = L.rr;
  K.look({ studio: true, env: 0.9, exposure: 1.0 });
  const RX0 = -2.5, RX1 = 1.05, RW = 0.5;
  // ---------- road and plaza ----------
  K.box(null, RX1 - RX0 + 0.6, 0.02, RW, 'asphalt', (RX0 + RX1) / 2, 0.01, 0);
  const dash = []; for (let x = RX0; x < RX1; x += 0.25) dash.push([x, 0.021, 0]);
  K.inst(null, 0.12, 0.002, 0.012, { color: 0xe8e2d0, roughness: 0.6 }, dash);
  K.box(null, 1.6, 0.012, 0.36, 'asphalt', 1.95, 0.006, -0.65, null, [0, -0.95, 0]);

  // ---------- the crate with the server and its ECCN tag (rides the road with the slider) ----------
  const crate = K.group(RX0 + 0.2, 0.02, 0);
  const wood = K.tex((g, W, H) => { g.fillStyle = '#c9a26b'; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y += 32) { g.fillStyle = 'rgba(90,60,30,.35)'; g.fillRect(0, y, W, 2); } for (let i = 0; i < 300; i++) { g.fillStyle = 'rgba(120,80,40,.15)'; g.fillRect(Math.random() * W, Math.random() * H, 30, 1); } }, 256, 256);
  const wm = K.mat({ color: 0xffffff, roughness: 0.85 }, 'item', { map: wood });
  K.box('item', 0.42, 0.3, 0.36, wm, 0, 0.17, 0, crate);
  for (const y of [0.03, 0.31]) for (const z of [-0.18, 0.18]) K.box('item', 0.44, 0.03, 0.02, { color: 0x9c7746, roughness: 0.8 }, 0, y, z, crate);
  K.box('item', 0.44, 0.02, 0.38, { color: 0x8e6a3c, roughness: 0.8 }, 0, 0.01, 0, crate);
  const tag = K.tex((g, W, H) => { g.fillStyle = '#f4f2ea'; g.fillRect(0, 0, W, H); g.fillStyle = '#111'; g.font = '800 46px Inter, Arial'; g.fillText('ECCN', 22, 58); for (let x = 22; x < W - 22; x += 5) if ((x * 7) % 11 > 4) g.fillRect(x, 80, 3, 50); g.fillStyle = '#ff6a13'; g.fillRect(0, H - 14, W, 14); }, 256, 160);
  K.box('item', 0.004, 0.11, 0.17, K.mat({ color: 0xffffff, roughness: 0.6 }, 'item', { map: tag }), 0.212, 0.18, 0.02, crate);
  K.ao(0.6, 0.5, 0, 0.001, 0, 0.6, crate);
  K.ex(crate, [RX1 - RX0 - 0.45, 0, 0], 0, 1);

  // ---------- EAR rulebook on a lectern ----------
  const LX = RX0 + 0.35, LZ = -0.75;
  K.rbox('ear', 0.05, 0.5, 0.05, 0.008, { color: 0x2b2e33, metalness: 0.7, roughness: 0.35 }, LX, 0.25, LZ);
  K.rbox('ear', 0.24, 0.02, 0.2, 0.004, { color: 0x2b2e33, metalness: 0.7, roughness: 0.35 }, LX, 0.01, LZ);
  const bookT = K.tex((g, W, H) => { g.fillStyle = '#1d3a66'; g.fillRect(0, 0, W, H); g.strokeStyle = '#d9b44a'; g.lineWidth = 6; g.strokeRect(16, 16, W - 32, H - 32); g.fillStyle = '#d9b44a'; g.font = '800 64px Georgia, serif'; g.fillText('EAR', W / 2 - 66, H / 2 + 22); }, 256, 256);
  const bk = K.group(LX, 0.52, LZ); bk.rotation.x = 0.5;
  K.rbox('ear', 0.26, 0.02, 0.2, 0.003, { color: 0x30343a, metalness: 0.5, roughness: 0.4 }, 0, -0.012, 0, bk);
  const bs = K.mat({ color: 0xf3efe2, roughness: 0.7 }, 'ear'), bc = K.mat({ color: 0xffffff, roughness: 0.6 }, 'ear', { map: bookT });
  K.box('ear', 0.2, 0.05, 0.16, [bs, bs, bc, bs, bs, bs], 0, 0.025, 0, bk);

  // ---------- four signs: what · where · who · what for ----------
  const icon = (kind) => K.tex((g, W, H) => {
    g.fillStyle = '#f5f3ec'; g.beginPath(); g.arc(W / 2, H / 2, W / 2 - 4, 0, 7); g.fill(); g.strokeStyle = '#ff6a13'; g.lineWidth = 12; g.stroke();
    g.fillStyle = '#1f2328'; g.strokeStyle = '#1f2328'; g.lineWidth = 12; const c = W / 2;
    if (kind === 0) { g.fillRect(c - 50, c - 30, 100, 70); g.fillStyle = '#f5f3ec'; g.fillRect(c - 8, c - 30, 16, 30); }
    if (kind === 1) { g.beginPath(); g.arc(c, c - 18, 34, Math.PI, 0); g.lineTo(c, c + 58); g.closePath(); g.fill(); g.fillStyle = '#f5f3ec'; g.beginPath(); g.arc(c, c - 18, 13, 0, 7); g.fill(); }
    if (kind === 2) { g.beginPath(); g.arc(c, c - 26, 24, 0, 7); g.fill(); g.beginPath(); g.arc(c, c + 52, 46, Math.PI, 0); g.fill(); }
    if (kind === 3) { g.beginPath(); for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, r = k % 2 ? 46 : 58; g.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r); } g.closePath(); g.fill(); g.fillStyle = '#f5f3ec'; g.beginPath(); g.arc(c, c, 18, 0, 7); g.fill(); }
  }, 256, 256);
  const SGX = RX0 + 0.85;
  for (let k = 0; k < 4; k++) {
    const x = SGX + k * 0.3, z = 0.42;
    K.cyl('questions', 0.012, 0.5, 'steel', x, 0.25, z, null, null, null, 12);
    const f = K.mat({ color: 0xffffff, roughness: 0.5 }, 'questions', { map: icon(k), transparent: true });
    const disk = K.group(x, 0.55, z + 0.012); K.cyl('questions', 0.1, 0.012, f, 0, 0, 0, disk, 'z', null, 40);
  }

  // ---------- screening arch with a list board ----------
  const AX = -0.85;
  const arch = { color: 0xd9dde2, metalness: 0.4, roughness: 0.35 };
  for (const sz of [-1, 1]) K.rbox('screen', 0.1, 0.8, 0.1, 0.02, arch, AX, 0.4, sz * (RW / 2 + 0.08));
  K.rbox('screen', 0.12, 0.1, RW + 0.28, 0.02, arch, AX, 0.83, 0);
  const lamp = K.mat({ color: 0x3fdc7c, emissive: 0x3fdc7c, emissiveIntensity: 0.8 }, 'screen'); lamp.userData.keep = true;
  K.cyl('screen', 0.025, 0.03, lamp, AX, 0.9, 0, null, null, null, 16);
  const listT = K.tex((g, W, H) => { g.fillStyle = '#f4f2ea'; g.fillRect(0, 0, W, H); g.fillStyle = '#1f2328'; g.font = '800 34px Inter, Arial'; g.fillText('ENTITY LIST', 24, 52); g.fillStyle = '#c8c4b8'; for (let i = 0; i < 9; i++) { g.fillRect(24, 84 + i * 30, W - 120 - (i * 37) % 120, 12); } g.strokeStyle = '#1f2328'; g.lineWidth = 8; g.beginPath(); g.arc(W - 70, H - 70, 34, 0, 7); g.stroke(); g.beginPath(); g.moveTo(W - 46, H - 46); g.lineTo(W - 20, H - 20); g.stroke(); }, 320, 400);
  const LB = K.group(AX + 0.05, 0.55, -(RW / 2 + 0.25)); LB.rotation.y = 0.2;
  K.box('screen', 0.24, 0.3, 0.01, [K.mat(arch, 'screen'), K.mat(arch, 'screen'), K.mat(arch, 'screen'), K.mat(arch, 'screen'), K.mat({ color: 0xffffff, roughness: 0.6 }, 'screen', { map: listT }), K.mat(arch, 'screen')], 0, 0, 0, LB);
  K.cyl('screen', 0.01, 0.4, 'steel', 0, -0.35, -0.01, LB, null, null, 10);

  // ---------- red flags beside the arch ----------
  const red = K.mat({ color: 0xe2382f, roughness: 0.6, side: 2 }, 'flags');
  [[-0.55, 0.45], [-0.4, 0.5], [-0.25, 0.43]].forEach(([x, z], i) => {
    K.cyl('flags', 0.007, 0.36 + i * 0.03, 'steel', x, (0.36 + i * 0.03) / 2, z, null, null, null, 8);
    const fl = K.group(x, 0.31 + i * 0.03, z); fl.rotation.y = 0.3 * i;
    K.box('flags', 0.12, 0.08, 0.004, red, 0.06, 0, 0, fl);
  });

  // ---------- licence barrier with a document on a stand ----------
  const BX = 0.1;
  K.rbox('license', 0.12, 0.3, 0.12, 0.02, { color: 0x2b2e33, metalness: 0.5, roughness: 0.4 }, BX, 0.15, -(RW / 2 + 0.06));
  const bar = K.group(BX, 0.26, -(RW / 2 + 0.06)); bar.rotation.x = 0;
  const stripe = K.tex((g, W, H) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f4f2ea' : '#e2382f'; g.fillRect(i * W / 8, 0, W / 8, H); } }, 256, 16);
  K.box('license', 0.035, 0.035, RW + 0.1, K.mat({ color: 0xffffff, roughness: 0.5 }, 'license', { map: stripe }), 0, 0, (RW + 0.1) / 2, bar);
  K.ex(bar, [0, 0.12, 0], 0.55, 0.62);
  const docT = K.tex((g, W, H) => { g.fillStyle = '#f4f2ea'; g.fillRect(0, 0, W, H); g.fillStyle = '#c8c4b8'; for (let i = 0; i < 8; i++) g.fillRect(24, 40 + i * 30, W - 60 - (i * 29) % 90, 12); g.strokeStyle = '#2f9e5a'; g.lineWidth = 10; g.beginPath(); g.arc(W - 80, H - 80, 48, 0, 7); g.stroke(); g.beginPath(); g.moveTo(W - 104, H - 80); g.lineTo(W - 86, H - 60); g.lineTo(W - 54, H - 104); g.stroke(); }, 320, 400);
  const DB = K.group(BX + 0.32, 0.42, 0.5); DB.rotation.y = -0.3; DB.rotation.x = -0.35;
  K.box('license', 0.2, 0.26, 0.008, [K.mat(arch, 'license'), K.mat(arch, 'license'), K.mat(arch, 'license'), K.mat(arch, 'license'), K.mat({ color: 0xffffff, roughness: 0.6 }, 'license', { map: docT }), K.mat(arch, 'license')], 0, 0, 0, DB);
  K.cyl('license', 0.01, 0.42, 'steel', BX + 0.32, 0.21, 0.5, null, null, null, 10);

  // ---------- end user data center and a second owner further on ----------
  const B1 = K.group(1.55, 0, 0.05); B1.rotation.y = -0.2;
  K.box('enduser', 0.9, 0.01, 0.75, 'concrete', 0, 0.005, 0, B1);
  L.building('enduser', 0, -0.04, 0.68, 0.46, 0.22, { roof: false }, B1);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) L.drycooler('enduser', -0.2 + i * 0.2, 0.23, -0.13 + r * 0.22, 0.14, B1);
  const B2 = K.group(2.55, 0, -1.35); B2.rotation.y = -0.55; B2.scale.setScalar(0.75);
  K.box('enduser', 0.9, 0.01, 0.75, 'concrete', 0, 0.005, 0, B2);
  L.building('enduser', 0, -0.04, 0.68, 0.46, 0.22, { roof: false }, B2);

  // ---------- a remote client: a laptop on a desk, linked over the network ----------
  const D0 = [0.7, 0, 1.25];
  const desk = K.group(D0[0], 0, D0[2]); desk.rotation.y = 0.5;
  K.rbox('cloud', 0.5, 0.02, 0.3, 0.004, { color: 0xb9905c, roughness: 0.6 }, 0, 0.34, 0, desk);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) K.rbox('cloud', 0.02, 0.33, 0.02, 0.004, 'steel', sx * 0.22, 0.165, sz * 0.12, desk);
  const scr = K.tex((g, W, H) => { g.fillStyle = '#0d1014'; g.fillRect(0, 0, W, H); g.fillStyle = '#5fb3ff'; g.font = '700 30px Inter, Arial'; g.fillText('GPU cloud', 24, 50); for (let i = 0; i < 5; i++) { g.fillStyle = '#2a3038'; g.fillRect(24, 76 + i * 30, W - 48, 18); g.fillStyle = '#5fb3ff'; g.fillRect(24, 76 + i * 30, (W - 48) * (0.4 + (i * 13) % 50 / 100), 18); } g.fillStyle = '#3fdc7c'; g.font = '800 34px Inter, Arial'; g.fillText('KYC ✓', W - 150, H - 20); }, 320, 220);
  K.rbox('cloud', 0.24, 0.008, 0.16, 0.003, { color: 0x9aa0a7, metalness: 0.8, roughness: 0.3 }, 0, 0.354, 0.03, desk);
  const lid = K.group(0, 0.358, -0.05, desk); lid.rotation.x = -0.25;
  const lb = K.mat({ color: 0x9aa0a7, metalness: 0.8, roughness: 0.3 }, 'cloud');
  K.box('cloud', 0.24, 0.16, 0.006, [lb, lb, lb, lb, K.mat({ color: 0xffffff, roughness: 0.4, emissive: 0xffffff, emissiveIntensity: 0.4, emissiveMap: scr }, 'cloud', { map: scr }), lb], 0, 0.08, 0, lid);

  // ---------- flows ----------
  const road = [[RX0 + 0.2, 0.42, 0], [AX, 0.42, 0], [BX, 0.42, 0], [1.3, 0.42, 0.05]];
  K.flow('road', 0xffa14a, [road], { size: 0.014, gap: 0.14, speed: 0.4 });
  K.flow('reexport', 0xffa14a, [[[1.75, 0.35, -0.2], [2.1, 0.5, -0.7], [2.45, 0.35, -1.15]]], { size: 0.014, gap: 0.12, speed: 0.35 });
  K.flow('remote', 0x5fb3ff, [[[D0[0], 0.5, D0[2] - 0.05], [1.0, 0.75, 0.75], [1.4, 0.55, 0.25]], [[1.4, 0.55, 0.25], [1.05, 0.7, 0.8], [D0[0] + 0.05, 0.5, D0[2]]]], { size: 0.011, gap: 0.08, speed: 0.3 });

  K.pin('item', (e) => [RX0 + 0.2 + (RX1 - RX0 - 0.45) * K.ss(0, 1, e), 0.42, 0]);
  K.pin('ear', [LX, 0.68, LZ]);
  K.pin('questions', [SGX + 0.45, 0.72, 0.42]);
  K.pin('screen', [AX, 1.0, 0]);
  K.pin('flags', [-0.4, 0.55, 0.5]);
  K.pin('license', [BX + 0.32, 0.62, 0.5]);
  K.pin('enduser', [1.55, 0.36, 0.05]);
  K.pin('cloud', [D0[0], 0.56, D0[2]]);
  K.cam('home', [0.5, 2.3, 4.2], [0.1, 0.25, 0], { k: 0.9 });
  K.cam('poster', [0.6, 2.2, 4.0], [0.1, 0.25, 0], { k: 0.92 });
  K.cam('item', [RX0 + 0.9, 0.8, 1.3], [RX0 + 0.25, 0.18, 0], { fit: false });
  K.cam('ear', [RX0 + 0.9, 1.0, 0.7], [LX, 0.45, LZ], { fit: false });
  K.cam('questions', [SGX + 0.5, 0.9, 1.9], [SGX + 0.45, 0.45, 0.4], { fit: false });
  K.cam('screen', [AX + 0.9, 1.1, 1.7], [AX, 0.45, 0], { fit: false });
  K.cam('flags', [-0.3, 0.9, 1.6], [-0.4, 0.3, 0.45], { fit: false });
  K.cam('license', [BX + 0.8, 1.0, 1.6], [BX + 0.1, 0.3, 0.1], { fit: false });
  K.cam('enduser', [1.4, 1.8, 2.4], [1.95, 0.2, -0.55], { fit: false });
  K.cam('cloud', [0.3, 1.2, 2.6], [1.0, 0.35, 0.7], { fit: false });
  K.light({ r: 3.2, c: [0, 0.3, 0] });
  return { posterE: 0.5, steps: [{ e: 0 }, { e: 0 }, { e: 0.2 }, { e: 0.42 }, { e: 0.42 }, { e: 0.7 }, { e: 1 }, { e: 1 }, { e: 1, cam: 'home' }] };
});
