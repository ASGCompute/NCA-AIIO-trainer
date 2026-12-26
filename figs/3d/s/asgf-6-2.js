// ASG-CF 6.2 · Buy, rent or offtake: an owned rack with three risk signs (idle, failure, obsolete); a ladder of three steps from on-demand
// (short, highest rate) to a multi-year offtake (lowest rate, take-or-pay lock); an SLA ring of 365 days with the 99.9 % downtime sliver. No real prices.
FIG3D.def('asgf-6-2', (K) => {
  const L = K.L, THREE = K.THREE, rr = L.rr;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;

  // ---------- buying: own rack and its risks ----------
  const BX = -1.55, BZ = -0.15;
  L.plinth(BX, BZ, 0.6, P, 0xff6a13);
  { const g = K.group(BX - 0.05, P, BZ - 0.05); g.scale.setScalar(0.38); L.rack('buy', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, g); }
  const sign = (part, txt, col, x, y, z, ry) => { const G = K.group(x, 0, z); G.rotation.y = ry; K.cyl(part, 0.006, y, 'steel', 0, P + y / 2, 0, G, null, null, 8);
    const t = K.tex((c, W, H) => { c.fillStyle = col; c.beginPath(); c.moveTo(W / 2, 8); c.lineTo(W - 8, H - 8); c.lineTo(8, H - 8); c.closePath(); c.fill(); c.fillStyle = '#111'; c.font = '900 110px Inter, Arial'; c.textAlign = 'center'; c.fillText('!', W / 2, H - 34); }, 256, 224);
    K.box(part, 0.14, 0.12, 0.004, K.mat({ color: 0xffffff, transparent: true, alphaTest: 0.5, roughness: 0.5 }, part, { map: t }), 0, P + y + 0.06, 0, G);
    L.card(part, [[txt, 54, '#e8edf2']], 0.2, 0.06, 0, P + y - 0.03, 0.006, G); };
  sign('buy', 'idle', '#ffc233', BX - 0.38, 0.42, BZ + 0.3, 0.4);
  sign('buy', 'failure', '#ff7a5a', BX + 0.32, 0.5, BZ + 0.3, -0.3);
  sign('buy', 'obsolete', '#9aa4b2', BX + 0.36, 0.36, BZ - 0.3, -0.6);
  L.card('buy', [['BUY · CapEx', 64, '#ff8a3d']], 0.36, 0.09, BX - 0.05, P + 0.95, BZ);

  // ---------- renting ladder: on-demand → reserved → offtake ----------
  const RX = 0.55, RZ = -0.2;
  L.plinth(RX + 0.35, RZ, 0.95, P, 0x5fb3ff);
  const steps = [['on-demand', 'hours', 0.55, '#ff8a3d', 'ondemand'], ['reserved', 'months', 0.38, '#ffc233', 'ondemand'], ['offtake', 'years', 0.22, '#7bd389', 'offtake']];
  steps.forEach(([lab, term, rate, col, part], i) => {
    const x = RX - 0.25 + i * 0.42, h = 0.08 + i * 0.12;
    K.rbox(part, 0.38, h, 0.55, 0.02, { color: 0x2a3038, roughness: 0.6, metalness: 0.2 }, x, P + h / 2, RZ);
    const bar = K.mat({ color: new THREE.Color(col).getHex(), roughness: 0.45 }, part);
    K.rbox(part, 0.1, rate, 0.1, 0.015, bar, x - 0.08, P + h + rate / 2, RZ - 0.1);
    L.card(part, [[lab, 54, col], [term, 44, '#9aa4b2']], 0.3, 0.13, x, P + h + 0.08, RZ + 0.22, null, { rx: -0.35 });
  });
  L.card('ondemand', [['rate per hour', 46, '#e8edf2']], 0.32, 0.07, RX - 0.33, P + 0.72, RZ - 0.1);
  // the offtake contract and its lock (take-or-pay)
  { const x = RX + 0.59, G = K.group(x + 0.06, P + 0.32 + 0.01, RZ - 0.05); G.rotation.y = -0.3;
    const doc = K.tex((c, W, H) => { c.fillStyle = '#f5f3ec'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a2d31'; c.font = '800 34px Inter, Arial'; c.fillText('OFFTAKE', 22, 50); c.font = '700 26px Inter'; c.fillStyle = '#2f9e4f'; c.fillText('3 years · fixed', 22, 88); c.fillStyle = '#9aa0a7'; for (let i = 0; i < 6; i++) c.fillRect(22, 116 + i * 26, W - 44 - (i % 3) * 40, 10); }, 256, 320);
    const d = K.box('offtake', 0.18, 0.22, 0.004, K.mat({ color: 0xffffff, roughness: 0.7 }, 'offtake', { map: doc }), 0, 0.12, 0, G); d.rotation.x = -0.2;
    const lock = K.group(0.12, 0.1, 0.05, G);
    K.rbox('top', 0.09, 0.07, 0.03, 0.01, { color: 0xd9a520, metalness: 0.8, roughness: 0.3 }, 0, 0, 0, lock);
    const sh = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 10, 24, Math.PI), K.mat({ color: 0xc0c6cc, metalness: 0.9, roughness: 0.25 }, 'top')); sh.position.set(0, 0.035, 0); sh.userData.part = 'top'; lock.add(sh);
    L.card('top', [['take-or-pay', 50, '#ffc233']], 0.26, 0.06, 0.05, -0.0, 0.07, G); }
  K.flow('rent', 0xff8a3d, [[[RX - 0.25, P + 0.75, RZ - 0.1], [RX - 0.25, P + 0.95, RZ - 0.1], [RX - 0.25, P + 1.1, RZ - 0.1]]], { size: 0.016, gap: 0.06, speed: 0.6 });
  K.flow('commit', 0x7bd389, [[[RX - 0.25, P + 0.3, RZ + 0.3], [RX + 0.17, P + 0.4, RZ + 0.35], [RX + 0.59, P + 0.5, RZ + 0.3]]], { size: 0.016, gap: 0.07, speed: 0.35 });

  // ---------- SLA ring: 365 days, 99.9 % ----------
  const SX = -0.75, SZ = 1.05;
  L.plinth(SX, SZ, 0.42, P, 0x7bd389);
  { const G = K.group(SX, P + 0.38, SZ); G.rotation.x = -0.35; G.scale.setScalar(0.75);
    const ok = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.04, 16, 120, Math.PI * 2 * 0.985), K.mat({ color: 0x2f9e4f, roughness: 0.4 }, 'sla')); ok.rotation.z = Math.PI / 2; ok.userData.part = 'sla'; G.add(ok);
    const bad = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.046, 16, 12, Math.PI * 2 * 0.015), K.mat({ color: 0xd8452f, roughness: 0.4, emissive: 0xd8452f, emissiveIntensity: 0.3 }, 'sla')); bad.rotation.z = Math.PI / 2 - Math.PI * 2 * 0.015; bad.userData.part = 'sla'; G.add(bad);
    L.card('sla', [['99.9 %', 90, '#7bd389'], ['≤ 8.8 h / year', 50, '#ff7a6a']], 0.34, 0.2, 0, 0, 0, G);
    K.cyl('sla', 0.008, 0.45, 'steel', 0, -0.25, -0.05, G, null, null, 8); }
  L.card('sla', [['SLA', 70, '#e8edf2']], 0.16, 0.08, SX, P + 0.7, SZ - 0.1);

  K.pin('buy', [BX, P + 1.12, BZ]); K.pin('ondemand', [RX - 0.25, P + 0.95, RZ]); K.pin('offtake', [RX + 0.59, P + 0.82, RZ]);
  K.pin('top', [RX + 0.75, P + 0.55, RZ + 0.05]); K.pin('sla', [SX, P + 0.86, SZ]);
  K.cam('home', [0.0, 3.0, 4.4], [0.0, 0.35, 0.3], { k: 1.05 });
  K.cam('poster', [0.3, 2.9, 4.3], [0.0, 0.35, 0.3], { k: 1.05 });
  K.cam('buy', [-1.1, 1.4, 1.8], [BX, 0.4, BZ], { k: 1.25 });
  K.cam('ondemand', [0.6, 1.5, 2.0], [RX + 0.1, 0.4, RZ], { k: 1.3 });
  K.cam('offtake', [1.3, 1.4, 1.8], [RX + 0.55, 0.4, RZ], { k: 1.5 });
  K.cam('top', [1.3, 1.3, 1.6], [RX + 0.65, 0.4, RZ], { k: 3.0 });
  K.cam('sla', [-0.4, 1.3, 2.6], [SX, 0.4, SZ], { k: 1.6 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, { cam: 'home' }] };
});
