// ASG-CF 1.2 · Training, fine-tuning, inference and agents on four plinths: a training cluster fed by data, a fine-tuning rack with a folder
// of own data, an inference rack answering a ring of phones and laptops, and an agent orb looping through search, database and code tools.
FIG3D.def('asgf-1-2', (K) => {
  const L = K.L, THREE = K.THREE, rr = L.rr;
  K.look({ studio: true, env: 0.9, exposure: 1.0 });
  const plinthM = K.mat({ color: 0x14202d, metalness: 0.1, roughness: 0.85, envMapIntensity: 0.25 });
  const ring = (c) => { const m = K.mat({ color: c, metalness: 0.2, roughness: 0.4, emissive: c, emissiveIntensity: 0.35 }); m.userData.keep = true; return m; };
  const plinth = (x, z, r, rm, h = 0.05) => { K.cyl(null, r, h, plinthM, x, h / 2, z, null, null, r - 0.02, 64); const m = new THREE.Mesh(new THREE.TorusGeometry(r - 0.005, 0.007, 8, 72), rm); m.rotation.x = Math.PI / 2; m.position.set(x, h, z); K.scene.add(m); return h; };
  const RO = ring(0xff6a13), RB = ring(0x5fa8ff), RG = ring(0x7bd389);

  // ---------- training cluster: 2 rows × 4 racks, network tray, a data tank feeding it ----------
  const TX = -1.65, TZ = -0.2, th = plinth(TX, TZ, 0.72, RO);
  const cl = K.group(TX, th, TZ); cl.rotation.y = 0.45; cl.scale.setScalar(0.3);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) L.rack('train', -0.96 + i * 0.64, 0, r ? -0.8 : 0.8, { fill: 'gpu', n: 4, door: true, ry: r ? Math.PI : 0 }, cl);
  for (const z of [-0.8, 0.8]) K.box('train', 2.7, 0.06, 0.22, 'yellow', 0, 2.2, z, cl);
  K.box('train', 0.22, 0.06, 1.6, 'yellow', 0, 2.2, 0, cl);
  const tank = K.group(TX - 0.55, th, TZ + 0.5);
  for (let k = 0; k < 3; k++) K.cyl('train', 0.11, 0.06, { color: 0x3a4b63, metalness: 0.5, roughness: 0.35 }, 0, 0.04 + k * 0.07, 0, tank, null, null, 32);

  // ---------- fine-tuning: one rack and a folder of own data ----------
  const FX = -0.35, FZ = 0.55, fh = plinth(FX, FZ, 0.42, RG);
  const fr = K.group(FX + 0.08, fh, FZ - 0.05); fr.scale.setScalar(0.33); fr.rotation.y = 0.3; L.rack('finetune', 0, 0, 0, { fill: 'gpu', n: 3, door: true }, fr);
  const folder = K.group(FX - 0.22, fh, FZ + 0.15); folder.rotation.y = 0.6;
  K.rbox('finetune', 0.2, 0.14, 0.03, 0.01, { color: 0xffc233, roughness: 0.6 }, 0, 0.08, 0, folder);
  for (let k = 0; k < 3; k++) K.box('finetune', 0.17, 0.12, 0.004, { color: 0xf5f3ec, roughness: 0.7 }, 0.005 * k, 0.09 + k * 0.006, 0.018 + k * 0.004, folder);

  // ---------- inference: a rack answering a ring of devices ----------
  const IX = 0.75, IZ = -0.35, ih = plinth(IX, IZ, 0.62, RB);
  const ir = K.group(IX, ih, IZ); ir.scale.setScalar(0.33); ir.rotation.y = 0.2; L.rack('infer', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, ir);
  const scr = (k) => K.tex((g, w, h) => { g.fillStyle = '#0d1014'; g.fillRect(0, 0, w, h); const c = ['#5fb3ff', '#7bd389', '#ffc233'][k % 3]; for (let i = 0; i < 4; i++) { rr(g, i % 2 ? 40 : 14, 18 + i * 36, w - 54, 26, 10, i % 2 ? c : '#2a3038'); } }, 128, 180);
  const dev = [];
  for (let k = 0; k < 7; k++) {
    const a = -0.4 + k * 0.62, x = IX + Math.cos(a) * 0.48, z = IZ + Math.sin(a) * 0.48;
    const g = K.group(x, ih, z); g.rotation.y = -a + Math.PI / 2;
    const body = K.mat({ color: 0x2a2d32, metalness: 0.6, roughness: 0.35 }, 'users');
    if (k % 2) { K.rbox('users', 0.07, 0.13, 0.008, 0.008, [body, body, body, body, K.mat({ color: 0xffffff, roughness: 0.3, emissive: 0xffffff, emissiveIntensity: 0.3, emissiveMap: scr(k) }, 'users', { map: scr(k) }), body], 0, 0.075, 0, g); g.rotation.x = -0.25; }
    else { K.rbox('users', 0.16, 0.006, 0.11, 0.003, { color: 0x9aa0a7, metalness: 0.8, roughness: 0.3 }, 0, 0.004, 0, g); const lid = K.group(0, 0.008, -0.05, g); lid.rotation.x = -0.3; K.box('users', 0.16, 0.1, 0.005, [body, body, body, body, K.mat({ color: 0xffffff, roughness: 0.3, emissive: 0xffffff, emissiveIntensity: 0.3, emissiveMap: scr(k) }, 'users', { map: scr(k) }), body], 0, 0.05, 0, lid); }
    dev.push([x, ih + 0.1, z]);
  }

  // ---------- agent: an orb looping through three tools ----------
  const AX = 1.95, AZ = 0.55, ah = plinth(AX, AZ, 0.55, RO);
  const orbM = new THREE.MeshPhysicalMaterial({ color: 0xe8661c, emissive: 0xff6a13, emissiveIntensity: 0.18, roughness: 0.2, metalness: 0.1, clearcoat: 1 });
  K.cyl('agent', 0.02, 0.18, 'steel', AX, ah + 0.09, AZ, null, null, null, 12);
  const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1, 3), orbM); orb.position.set(AX, ah + 0.28, AZ); K.scene.add(orb);
  const hit = K.cyl('agent', 0.1, 0.2, { color: 0xffffff, transparent: true, opacity: 0 }, AX, ah + 0.28, AZ, null, null, null, 12); hit.userData.keep = true;
  const TP = [0, 1, 2].map((k) => { const a = k * 2.094 + 0.5; return [AX + Math.cos(a) * 0.36, ah, AZ + Math.sin(a) * 0.36]; });
  // database
  { const [x, y, z] = TP[0]; for (let k = 0; k < 3; k++) K.cyl('tools', 0.07, 0.04, { color: 0x5fb3ff, metalness: 0.3, roughness: 0.4 }, x, y + 0.03 + k * 0.05, z, null, null, null, 32); }
  // search: a magnifier
  { const [x, y, z] = TP[1]; const g = K.group(x, y + 0.13, z); g.rotation.z = 0.6; const t = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 12, 40), K.mat({ color: 0xd9dde2, metalness: 0.8, roughness: 0.25 }, 'tools')); g.add(t); K.cyl('tools', 0.012, 0.1, { color: 0x2b2e33, roughness: 0.5 }, 0, -0.11, 0, g, null, null, 12); K.cyl('tools', 0.02, 0.16, 'steel', x, y + 0.04, z, null, null, null, 10); }
  // code terminal
  { const [x, y, z] = TP[2]; const ct = K.tex((g, w, h) => { g.fillStyle = '#0b0d10'; g.fillRect(0, 0, w, h); g.font = '600 24px monospace'; g.fillStyle = '#7fd67f'; g.fillText('> run()', 14, 40); g.fillStyle = '#e8edf2'; g.fillText('  ok ✓', 14, 80); g.fillStyle = '#c792ea'; g.fillText('> check', 14, 120); }, 220, 150);
    const g = K.group(x, y + 0.12, z); g.rotation.y = -0.8; const b = K.mat({ color: 0x2a2d32, metalness: 0.5, roughness: 0.4 }, 'tools');
    K.box('tools', 0.17, 0.12, 0.012, [b, b, b, b, K.mat({ color: 0xffffff, roughness: 0.4, emissive: 0xffffff, emissiveIntensity: 0.35, emissiveMap: ct }, 'tools', { map: ct }), b], 0, 0, 0, g); K.cyl('tools', 0.012, 0.07, 'steel', x, y + 0.03, z, null, null, null, 10); }

  // ---------- flows ----------
  const arc = (a, b, h) => { const m = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + h, (a[2] + b[2]) / 2]; return [a, [(a[0] + m[0]) / 2, (a[1] + m[1]) / 2 + h * 0.3, (a[2] + m[2]) / 2], m, [(m[0] + b[0]) / 2, (m[1] + b[1]) / 2 + h * 0.3, (m[2] + b[2]) / 2], b]; };
  K.flow('data', 0xffc233, [arc([TX - 0.55, th + 0.25, TZ + 0.5], [TX, th + 0.7, TZ], 0.15), arc([TX - 0.55, th + 0.25, TZ + 0.5], [TX + 0.25, th + 0.7, TZ - 0.15], 0.2)], { size: 0.014, gap: 0.09, speed: 0.4 });
  K.flow('ft', 0x7bd389, [arc([FX - 0.22, fh + 0.18, FZ + 0.15], [FX + 0.08, fh + 0.5, FZ - 0.05], 0.12), arc([TX + 0.3, th + 0.75, TZ + 0.2], [FX + 0.05, fh + 0.6, FZ - 0.05], 0.25)], { size: 0.014, gap: 0.09, speed: 0.4 });
  const req = []; dev.forEach((p, k) => { const c = [IX, ih + 0.4, IZ]; req.push(k % 2 ? arc(c, p, 0.12) : arc(p, c, 0.12)); });
  K.flow('req', 0x5fb3ff, req, { size: 0.012, gap: 0.07, speed: 0.35 });
  const o = [AX, ah + 0.28, AZ], loop = [];
  TP.forEach((p, k) => { const n = TP[(k + 1) % 3], top = [p[0], p[1] + 0.22, p[2]], ntop = [n[0], n[1] + 0.22, n[2]]; loop.push(arc(o, top, 0.08).concat(arc(top, o, 0.08).slice(1))); });
  K.flow('loop', 0xff8a3d, loop, { size: 0.012, gap: 0.06, speed: 0.45 });

  K.pin('train', [TX, th + 0.78, TZ]);
  K.pin('finetune', [FX + 0.08, fh + 0.7, FZ]);
  K.pin('infer', [IX, ih + 0.72, IZ]);
  K.pin('users', dev[3]);
  K.pin('agent', [AX, ah + 0.42, AZ]);
  K.pin('tools', [TP[1][0], TP[1][1] + 0.25, TP[1][2]]);
  K.cam('home', [0.2, 2.0, 3.9], [0.1, 0.3, 0.0], { k: 0.84 });
  K.cam('poster', [0.3, 2.1, 3.8], [0.1, 0.3, 0.0], { k: 0.92 });
  K.cam('train', [TX + 0.4, 1.3, TZ + 2.0], [TX, 0.35, TZ], { k: 1.0 });
  K.cam('finetune', [FX + 0.3, 1.0, FZ + 1.4], [FX, 0.3, FZ], { k: 1.3 });
  K.cam('infer', [IX + 0.5, 1.9, IZ + 3.2], [IX, 0.3, IZ], { fit: false });
  K.cam('users', [IX + 0.5, 1.9, IZ + 3.2], [IX, 0.3, IZ], { fit: false });
  K.cam('agent', [AX - 0.3, 1.6, AZ + 2.8], [AX, 0.2, AZ], { fit: false });
  K.cam('tools', [AX - 0.3, 1.6, AZ + 2.8], [AX, 0.2, AZ], { fit: false });
  K.light({ r: 3, c: [0, 0.3, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, { cam: 'home' }] };
});
