// ASG-CF 7.1 · From deployment to operations: four plinths in a ring (understand the job, pick hardware and site, launch, operate) with a loop of dots,
// and on the right the two parts of the company (GPU infrastructure, software for agents) in front of rising growth bars. General, no deal details.
FIG3D.def('asgf-7-1', (K) => {
  const L = K.L, THREE = K.THREE, rr = L.rr;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05, CX = -0.75, CZ = 0.1, R = 0.95;
  const ang = [Math.PI * 0.75, Math.PI * 0.25, -Math.PI * 0.25, -Math.PI * 0.75];
  const pos = ang.map((a) => [CX + Math.cos(a) * R, CZ - Math.sin(a) * R * 0.85]);
  const cols = [0xffc233, 0x5fb3ff, 0xff6a13, 0x7bd389];
  pos.forEach(([x, z], i) => L.plinth(x, z, 0.38, P, cols[i]));
  // centre: the company mark as a card on a column
  K.cyl(null, 0.06, 0.5, { color: 0x2a2d31, metalness: 0.6, roughness: 0.4 }, CX, 0.25, CZ, null, null, null, 24);
  L.card(null, [['ASG', 110, '#ff6a13'], ['Compute', 60, '#e8edf2']], 0.34, 0.22, CX, 0.62, CZ);

  // 1 · understand the job: clipboard with questions
  { const [x, z] = pos[0], G = K.group(x, P, z); G.rotation.y = 0.5;
    const t = K.tex((c, W, H) => { c.fillStyle = '#f5f3ec'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a2d31'; c.font = '700 28px Inter, Arial'; ['training / inference?', 'which model?', 'how many GPUs?', 'how long?', 'start date?'].forEach((q, i) => { c.fillStyle = '#ffc233'; c.fillRect(20, 40 + i * 52, 18, 18); c.fillStyle = '#2a2d31'; c.fillText(q, 52, 57 + i * 52); }); }, 384, 300);
    K.rbox('task', 0.3, 0.38, 0.012, 0.01, { color: 0x8a5a2b, roughness: 0.7 }, 0, 0.22, 0, G).rotation.x = -0.25;
    const pg = K.box('task', 0.26, 0.3, 0.004, K.mat({ color: 0xffffff, roughness: 0.7 }, 'task', { map: t }), 0, 0.21, 0.012, G); pg.rotation.x = -0.25;
    K.rbox('task', 0.1, 0.03, 0.02, 0.006, 'steel', 0, 0.4, 0.04, G); }
  // 2 · pick hardware and site
  { const [x, z] = pos[1], G = K.group(x, P, z);
    L.gpuServer('pick', -0.08, 0, 0.1, { w: 0.26, d: 0.3, u: 6 }, G);
    L.building('pick', 0.08, -0.12, 0.3, 0.18, 0.14, { roof: false }, G); }
  // 3 · launch: racks with power
  { const [x, z] = pos[2], G = K.group(x, P, z);
    for (let i = 0; i < 3; i++) { const g = K.group(-0.16 + i * 0.16, 0, 0, G); g.scale.setScalar(0.27); L.rack('launch', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, g); }
    L.card('launch', [['ON', 90, '#7bd389']], 0.12, 0.07, 0, 0.66, 0.05, G); }
  // 4 · operate: monitoring screen and a headset
  { const [x, z] = pos[3], G = K.group(x, P, z); G.rotation.y = -0.5;
    const t = K.tex((c, W, H) => { c.fillStyle = '#0b0d10'; c.fillRect(0, 0, W, H); c.strokeStyle = '#7bd389'; c.lineWidth = 5; c.beginPath(); for (let i = 0; i <= 20; i++) { const xx = 20 + i * (W - 40) / 20, yy = H * 0.45 + Math.sin(i * 0.9) * 22; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.fillStyle = '#7bd389'; c.font = '800 34px Inter'; c.fillText('99.9%  OK', 24, H - 34); c.fillStyle = '#9aa4b2'; c.font = '600 24px Inter'; c.fillText('GPU util · temp · power', 24, 40); }, 384, 260);
    K.cyl('operate', 0.012, 0.22, 'steel', 0, 0.11, 0, G, null, null, 8);
    K.box('operate', 0.32, 0.22, 0.012, K.mat({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.35, emissiveMap: t }, 'operate', { map: t }), 0, 0.33, 0, G);
    const hs = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.008, 10, 24, Math.PI), K.mat({ color: 0x2a2d31, roughness: 0.5 }, 'operate')); hs.position.set(0.18, 0.08, 0.1); hs.userData.part = 'operate'; G.add(hs);
    for (const sx of [-1, 1]) K.cyl('operate', 0.022, 0.02, { color: 0x2a2d31, roughness: 0.5 }, 0.18 + sx * 0.06, 0.08, 0.1, G, 'x', null, 16); }
  // the loop of the ring
  const loop = []; for (let i = 0; i <= 48; i++) { const a = Math.PI * 0.75 - i / 48 * Math.PI * 2; loop.push([CX + Math.cos(a) * R, P + 0.48, CZ - Math.sin(a) * R * 0.85]); }
  K.flow('ring', 0xff8a3d, [loop], { size: 0.013, gap: 0.07, speed: 0.25 });

  // ---------- right: two parts and the growth behind them ----------
  const RX = 1.45;
  [0.2, 0.3, 0.42, 0.58, 0.78, 1.0].forEach((h, i) => K.rbox('growth', 0.12, h, 0.12, 0.015, { color: 0x2f9e4f, roughness: 0.45, transparent: true, opacity: 0.85 }, RX - 0.45 + i * 0.18, h / 2, -0.75));
  L.card('growth', [['models · agents ↑', 50, '#7bd389']], 0.42, 0.08, RX, 1.12, -0.75);
  L.plinth(RX - 0.25, 0.15, 0.32, P, 0x5fb3ff); L.plinth(RX + 0.35, 0.55, 0.32, P, 0xb48cff);
  for (let i = 0; i < 2; i++) { const g = K.group(RX - 0.33 + i * 0.16, P, 0.15); g.scale.setScalar(0.27); L.rack('infra', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, g); }
  L.card('infra', [['GPU', 72, '#5fb3ff'], ['infrastructure', 44, '#9aa4b2']], 0.3, 0.13, RX - 0.25, P + 0.7, 0.2);
  { const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1, 3), K.mat({ color: 0xb48cff, roughness: 0.25, metalness: 0.2, emissive: 0x7c4dff, emissiveIntensity: 0.25 }, 'agents')); orb.position.set(RX + 0.35, P + 0.32, 0.55); orb.userData.part = 'agents'; K.scene.add(orb);
    K.cyl('agents', 0.01, 0.22, 'steel', RX + 0.35, P + 0.11, 0.55, null, null, null, 8);
    L.card('agents', [['$ → compute', 50, '#e8edf2']], 0.26, 0.07, RX + 0.35, P + 0.08, 0.85, null, { rx: -0.5 }); }
  L.card('agents', [['agents', 72, '#b48cff'], ['software', 44, '#9aa4b2']], 0.28, 0.13, RX + 0.35, P + 0.6, 0.6);
  K.flow('up', 0x7bd389, [[[RX - 0.25, P + 0.75, 0.15], [RX - 0.1, 0.95, -0.3], [RX + 0.05, 1.05, -0.7]], [[RX + 0.35, P + 0.7, 0.55], [RX + 0.3, 0.95, -0.1], [RX + 0.25, 1.05, -0.7]]], { size: 0.016, gap: 0.08, speed: 0.4 });

  const pinY = [0.55, 0.45, 0.78, 0.55];
  ['task', 'pick', 'launch', 'operate'].forEach((id, i) => K.pin(id, [pos[i][0], P + pinY[i], pos[i][1]]));
  K.pin('infra', [RX - 0.25, P + 0.86, 0.15]); K.pin('agents', [RX + 0.35, P + 0.78, 0.55]); K.pin('growth', [RX + 0.2, 1.25, -0.75]);
  K.cam('home', [0.0, 3.0, 4.2], [0.1, 0.35, 0.0], { k: 1.05 });
  K.cam('poster', [0.3, 2.9, 4.1], [0.1, 0.35, 0.0], { k: 1.05 });
  ['task', 'pick', 'launch', 'operate'].forEach((id, i) => K.cam(id, [pos[i][0] * 0.6, 1.3, pos[i][1] + 1.5], [pos[i][0], 0.25, pos[i][1]], { k: 2.1 }));
  K.cam('infra', [1.0, 1.4, 2.0], [RX - 0.2, 0.35, 0.15], { k: 2.2 });
  K.cam('agents', [1.7, 1.3, 2.3], [RX + 0.35, 0.3, 0.55], { k: 2.4 });
  K.cam('growth', [1.1, 1.6, 2.6], [RX, 0.45, -0.2], { k: 1.5 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, {}] };
});
