// ASG-CF 7.3 · How to talk about the company: a staircase of four status words, four "don't" signs (partner claim, logos, promises, other deals)
// and a team desk that receives the exact questions. General rules only.
FIG3D.def('asgf-7-3', (K) => {
  const L = K.L, THREE = K.THREE, rr = L.rr;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;

  // ---------- status staircase ----------
  const SX = -1.15, SZ = -0.1;
  L.plinth(SX, SZ, 0.85, P, 0x7bd389);
  [['planned', '#9aa4b2'], ['contracted', '#5fb3ff'], ['deploying', '#ffc233'], ['operating', '#7bd389']].forEach(([w, col], i) => {
    const h = 0.08 + i * 0.1, x = SX - 0.45 + i * 0.3;
    K.rbox('status', 0.28, h, 0.5, 0.015, { color: 0x2a3038, roughness: 0.6, metalness: 0.2 }, x, P + h / 2, SZ);
    const strip = K.mat({ color: new THREE.Color(col).getHex(), emissive: new THREE.Color(col).getHex(), emissiveIntensity: 0.3, roughness: 0.4 }, 'status'); strip.userData.keep = true;
    K.box('status', 0.28, 0.012, 0.5, strip, x, P + h + 0.006, SZ);
    L.card('status', [[w, w.length > 9 ? 50 : 58, col]], 0.26, 0.07, x, P + h + 0.07, SZ + 0.2, null, { rx: -0.3 });
  });
  K.flow('up', 0x7bd389, [[[SX - 0.45, P + 0.2, SZ - 0.05], [SX - 0.15, P + 0.32, SZ - 0.05], [SX + 0.15, P + 0.42, SZ - 0.05], [SX + 0.45, P + 0.52, SZ - 0.05]]], { size: 0.016, gap: 0.07, speed: 0.35 });

  // ---------- "don't" signs ----------
  const no = K.tex((c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = '#e0453a'; c.lineWidth = 26; c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 18, 0, 7); c.stroke(); c.beginPath(); c.moveTo(W * 0.22, H * 0.22); c.lineTo(W * 0.78, H * 0.78); c.stroke(); }, 256, 256);
  const sign = (part, lines, x, z, ry) => { const G = K.group(x, P, z); G.rotation.y = ry;
    K.cyl(part, 0.008, 0.5, 'steel', 0, 0.25, 0, G, null, null, 8);
    L.card(part, lines, 0.34, 0.15, 0, 0.5, 0.004, G);
    const c = new THREE.Mesh(new THREE.CircleGeometry(0.07, 32), K.mat({ color: 0xffffff, transparent: true, alphaTest: 0.4, roughness: 0.4 }, part, { map: no })); c.position.set(0.17, 0.6, 0.014); c.userData.part = part; G.add(c); };
  const NX = 0.75, NZ = -0.35;
  L.plinth(NX + 0.15, NZ, 0.85, P, 0xe0453a);
  sign('partner', [['"NVIDIA partner"', 44, '#e8edf2'], ['special status', 36, '#9aa4b2']], NX - 0.35, NZ - 0.2, 0.2);
  sign('logos', [['vendor logos', 46, '#e8edf2'], ['written OK only', 36, '#9aa4b2']], NX + 0.1, NZ - 0.35, 0);
  sign('promise', [['price · lead time · SLA', 38, '#e8edf2'], ['no promises alone', 36, '#9aa4b2']], NX + 0.55, NZ - 0.2, -0.2);
  { const G = K.group(NX + 0.62, P, NZ + 0.3); G.rotation.y = -0.4;
    const folder = K.mat({ color: 0xd9b26a, roughness: 0.7 }, 'nda');
    K.box('nda', 0.24, 0.012, 0.18, folder, 0, 0.006, 0, G); K.box('nda', 0.24, 0.17, 0.012, folder, 0, 0.09, -0.09, G);
    const lock = K.group(0, 0.13, -0.07, G);
    K.rbox('nda', 0.08, 0.06, 0.03, 0.01, { color: 0xd9a520, metalness: 0.8, roughness: 0.3 }, 0, 0, 0, lock);
    const sh = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.007, 10, 24, Math.PI), K.mat({ color: 0xc0c6cc, metalness: 0.9, roughness: 0.25 }, 'nda')); sh.position.set(0, 0.03, 0); sh.userData.part = 'nda'; lock.add(sh);
    L.card('nda', [['NDA', 70, '#ffc233'], ['other deals', 40, '#9aa4b2']], 0.2, 0.11, 0, 0.3, -0.08, G); }

  // ---------- the team desk ----------
  const TX = -0.2, TZ = 1.15;
  L.plinth(TX, TZ, 0.5, P, 0x5fb3ff);
  K.rbox('team', 0.6, 0.03, 0.3, 0.01, { color: 0xd9dcd8, roughness: 0.6 }, TX, P + 0.2, TZ - 0.05);
  for (const sx of [-1, 1]) K.box('team', 0.02, 0.2, 0.26, { color: 0x8d949b, metalness: 0.6, roughness: 0.4 }, TX + sx * 0.27, P + 0.1, TZ - 0.05);
  const skin = [0xe0b48f, 0xb07a52, 0xf0cfae], shirt = [0x2f6fbf, 0xff6a13, 0x3a3f46];
  for (let i = 0; i < 3; i++) { const G = K.group(TX - 0.18 + i * 0.18, P, TZ - 0.28); K.cyl('team', 0.04, 0.24, { color: shirt[i], roughness: 0.6 }, 0, 0.12, 0, G, null, 0.05, 18); const h = new THREE.Mesh(new THREE.SphereGeometry(0.035, 18, 14), K.mat({ color: skin[i], roughness: 0.6 }, 'team')); h.position.set(0, 0.29, 0); h.userData.part = 'team'; G.add(h); }
  for (let i = 0; i < 2; i++) { const l = K.group(TX - 0.12 + i * 0.24, P + 0.215, TZ - 0.02); const bm = K.mat({ color: 0x9aa0a7, metalness: 0.8, roughness: 0.3 }, 'team'); K.rbox('team', 0.1, 0.005, 0.07, 0.002, bm, 0, 0.003, 0, l); const lid = K.group(0, 0.005, -0.033, l); lid.rotation.x = 0.3; K.box('team', 0.1, 0.065, 0.003, bm, 0, 0.033, 0, lid); }
  L.card('team', [['ASG team', 60, '#5fb3ff']], 0.24, 0.07, TX, P + 0.55, TZ - 0.28);
  // a question bubble going from the client side to the team
  K.flow('ask', 0x5fb3ff, [[[NX + 0.1, P + 0.75, NZ], [NX - 0.1, P + 0.7, (NZ + TZ) / 2], [TX, P + 0.45, TZ - 0.1]], [[SX + 0.45, P + 0.6, SZ], [(SX + TX) / 2, P + 0.65, (SZ + TZ) / 2], [TX - 0.1, P + 0.45, TZ - 0.1]]], { size: 0.016, gap: 0.07, speed: 0.4 });

  K.pin('status', [SX + 0.2, P + 0.68, SZ]); K.pin('partner', [NX - 0.35, P + 0.75, NZ - 0.2]); K.pin('logos', [NX + 0.1, P + 0.75, NZ - 0.35]);
  K.pin('promise', [NX + 0.55, P + 0.75, NZ - 0.2]); K.pin('nda', [NX + 0.62, P + 0.5, NZ + 0.3]); K.pin('team', [TX, P + 0.7, TZ - 0.2]);
  K.cam('home', [0.0, 2.6, 4.0], [0.0, 0.35, 0.2], { k: 1.0 });
  K.cam('poster', [0.3, 2.5, 3.9], [0.0, 0.35, 0.2], { k: 1.0 });
  K.cam('status', [-0.8, 1.2, 1.9], [SX, 0.3, SZ], { k: 1.3 });
  K.cam('partner', [0.5, 1.0, 1.5], [NX - 0.35, 0.62, NZ - 0.2], { k: 2.0 });
  K.cam('logos', [0.9, 1.0, 1.5], [NX + 0.1, 0.62, NZ - 0.35], { k: 2.0 });
  K.cam('promise', [1.4, 1.0, 1.5], [NX + 0.55, 0.62, NZ - 0.2], { k: 2.0 });
  K.cam('nda', [1.5, 0.9, 1.4], [NX + 0.62, 0.2, NZ + 0.3], { k: 2.2 });
  K.cam('team', [0.5, 1.2, 2.4], [TX, 0.35, TZ], { k: 1.6 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
