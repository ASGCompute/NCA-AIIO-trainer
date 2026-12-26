// ASG-CF 1.4 · Who buys AI compute: a glowing GPU core in the centre and five buyer plinths around it, sized by demand:
// a hyperscaler campus, an AI lab with its training cluster, a neocloud hall of rental racks, a sovereign data center behind a shield,
// and a cluster of small offices with laptops. No logos. Own drawing.
FIG3D.def('asgf-1-4', (K) => {
  const L = K.L, THREE = K.THREE, rr = L.rr;
  K.look({ studio: true, env: 0.9, exposure: 1.0 });
  const plinthM = K.mat({ color: 0x14202d, metalness: 0.1, roughness: 0.85, envMapIntensity: 0.25 });
  const ring = (c) => { const m = K.mat({ color: c, metalness: 0.2, roughness: 0.4, emissive: c, emissiveIntensity: 0.35 }); m.userData.keep = true; return m; };
  const plinth = (x, z, r, rm, h = 0.05) => { K.cyl(null, r, h, plinthM, x, h / 2, z, null, null, r - 0.02, 64); const m = new THREE.Mesh(new THREE.TorusGeometry(r - 0.005, 0.007, 8, 72), rm); m.rotation.x = Math.PI / 2; m.position.set(x, h, z); K.scene.add(m); return h; };
  const RO = ring(0xff6a13);

  // ---------- centre: GPU capacity ----------
  const ch = plinth(0, 0, 0.42, ring(0x5fa8ff), 0.08);
  const core = K.group(0, ch, 0); core.rotation.y = 0.4; L.gpuPkg(null, 0, 0.005, 0, 3.6, { hbm: 4 }, core); K.box(null, 0.38, 0.01, 0.32, 'pcb', 0, 0.005, 0, core);
  const C0 = [0, ch + 0.08, 0];

  const B = {
    hyper: [-1.55, -0.85, 0.66], labs: [0.0, -1.55, 0.56], neo: [1.55, -0.85, 0.56], sovereign: [1.6, 0.85, 0.48], startups: [-1.6, 0.85, 0.5],
  };
  const H = {}; Object.entries(B).forEach(([k, [x, z, r]]) => { H[k] = plinth(x, z, r, RO); });

  // hyperscaler: three big halls with coolers and a substation
  { const [x, z] = B.hyper, g = K.group(x, H.hyper, z); g.rotation.y = 0.6;
    for (let i = 0; i < 3; i++) { L.building('hyper', -0.36 + i * 0.36, -0.08, 0.3, 0.52, 0.14, { roof: false }, g); for (let k = 0; k < 2; k++) L.drycooler('hyper', -0.36 + i * 0.36, 0.145, -0.22 + k * 0.2, 0.09, g); }
    const sub = K.group(0.05, 0, 0.36, g); K.box('hyper', 0.4, 0.006, 0.16, 'gravel', 0, 0.003, 0, sub); for (let i = 0; i < 3; i++) L.transformer('hyper', -0.12 + i * 0.12, 0.006, 0, 0.08, sub); }
  // AI lab: a lab building and a dense training cluster
  { const [x, z] = B.labs, g = K.group(x, H.labs, z);
    L.building('labs', -0.2, -0.05, 0.36, 0.42, 0.18, { roof: false }, g);
    const cl = K.group(0.2, 0, 0.02, g); cl.scale.setScalar(0.16);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) L.rack('labs', -0.96 + i * 0.64, 0, r ? -0.8 : 0.8, { fill: 'gpu', n: 4, door: true, ry: r ? Math.PI : 0 }, cl);
    for (const zz of [-0.8, 0.8]) K.box('labs', 2.7, 0.06, 0.22, 'yellow', 0, 2.2, zz, cl); }
  // neocloud: a hall of rental racks with price tags on top
  { const [x, z] = B.neo, g = K.group(x, H.neo, z); g.rotation.y = -0.6;
    K.box('neo', 0.8, 0.008, 0.6, 'concrete', 0, 0.004, 0, g);
    const tag = K.tex((c, w, h) => { rr(c, 4, 4, w - 8, h - 8, 16, '#5fb3ff'); c.fillStyle = '#0b1d33'; c.font = '800 44px Inter, Arial'; c.textAlign = 'center'; c.fillText('$/GPU·h', w / 2, h / 2 + 16); }, 256, 96);
    const tm = K.mat({ color: 0xffffff, roughness: 0.5 }, 'neo', { map: tag });
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const rg = K.group(-0.27 + i * 0.18, 0.008, -0.13 + r * 0.26, g); rg.scale.setScalar(0.13); L.rack('neo', 0, 0, 0, { fill: 'gpu', n: 4, door: true, ry: r ? Math.PI : 0 }, rg); }
    for (let i = 0; i < 2; i++) { const tg = K.group(-0.12 + i * 0.24, 0.42, 0, g); K.box('neo', 0.16, 0.06, 0.006, tm, 0, 0, 0, tg); K.cyl('neo', 0.004, 0.14, 'steel', 0, -0.1, 0, tg, null, null, 8); } }
  // sovereign AI: a data center behind a shield with a lock (laws and data control), no flags
  { const [x, z] = B.sovereign, g = K.group(x, H.sovereign, z); g.rotation.y = -0.9;
    L.building('sovereign', 0, -0.06, 0.5, 0.36, 0.16, { roof: false }, g);
    for (let k = 0; k < 3; k++) L.drycooler('sovereign', -0.15 + k * 0.15, 0.165, 0, 0.09, g);
    const sh = K.tex((c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#2f6fbf'; c.beginPath(); c.moveTo(w / 2, 8); c.lineTo(w - 16, h * 0.2); c.quadraticCurveTo(w - 20, h * 0.75, w / 2, h - 8); c.quadraticCurveTo(20, h * 0.75, 16, h * 0.2); c.closePath(); c.fill(); c.strokeStyle = '#d9e8ff'; c.lineWidth = 8; c.stroke(); c.fillStyle = '#f5f3ec'; c.fillRect(w * 0.36, h * 0.46, w * 0.28, h * 0.22); c.strokeStyle = '#f5f3ec'; c.lineWidth = 12; c.beginPath(); c.arc(w / 2, h * 0.46, w * 0.1, Math.PI, 0); c.stroke(); }, 256, 300);
    const s = K.group(0, 0.33, 0.24, g); K.box('sovereign', 0.18, 0.21, 0.004, K.mat({ color: 0xffffff, roughness: 0.4, transparent: true }, 'sovereign', { map: sh }), 0, 0, 0, s); K.cyl('sovereign', 0.006, 0.24, 'steel', 0, -0.2, -0.004, s, null, null, 8); }
  // companies and startups: small offices and laptops
  { const [x, z] = B.startups, g = K.group(x, H.startups, z); g.rotation.y = 0.7;
    const off = [[-0.22, -0.18], [0.0, -0.22], [0.22, -0.15], [-0.25, 0.08], [0.24, 0.1]];
    off.forEach(([ox, oz], i) => { const b = K.group(ox, 0, oz, g); L.building('startups', 0, -0.03, 0.14, 0.12, 0.08 + (i % 3) * 0.03, { roof: false }, b); });
    const scr = K.tex((c, w, h) => { c.fillStyle = '#0d1014'; c.fillRect(0, 0, w, h); for (let i = 0; i < 3; i++) { rr(c, 12, 14 + i * 34, w - 24, 24, 8, i === 1 ? '#7bd389' : '#2a3038'); } }, 128, 120);
    for (let k = 0; k < 3; k++) { const l = K.group(-0.12 + k * 0.12, 0, 0.24, g); K.rbox('startups', 0.09, 0.004, 0.065, 0.002, { color: 0x9aa0a7, metalness: 0.8, roughness: 0.3 }, 0, 0.003, 0, l); const lid = K.group(0, 0.005, -0.03, l); lid.rotation.x = -0.3; const bm = K.mat({ color: 0x9aa0a7, metalness: 0.8, roughness: 0.3 }, 'startups'); K.box('startups', 0.09, 0.06, 0.003, [bm, bm, bm, bm, K.mat({ color: 0xffffff, roughness: 0.4, emissive: 0xffffff, emissiveIntensity: 0.3, emissiveMap: scr }, 'startups', { map: scr }), bm], 0, 0.03, 0, lid); } }

  // ---------- flows: capacity going out to each buyer (thicker to the bigger ones) ----------
  const arc = (a, b, h) => { const m = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + h, (a[2] + b[2]) / 2]; return [a, [(a[0] + m[0]) / 2, (a[1] + m[1]) / 2 + h * 0.3, (a[2] + m[2]) / 2], m, [(m[0] + b[0]) / 2, (m[1] + b[1]) / 2 + h * 0.3, (m[2] + b[2]) / 2], b]; };
  const to = (k, n, size) => { const [x, z] = B[k], p = []; for (let i = 0; i < n; i++) p.push(arc([C0[0] + (i - (n - 1) / 2) * 0.04, C0[1], C0[2]], [x + (i - (n - 1) / 2) * 0.06, H[k] + 0.3, z], 0.3 + i * 0.03)); return p; };
  K.flow('hyper', 0xff8a3d, to('hyper', 3), { size: 0.016, gap: 0.1, speed: 0.45 });
  K.flow('labs', 0xffc233, to('labs', 3), { size: 0.016, gap: 0.1, speed: 0.45 });
  K.flow('neo', 0x5fb3ff, to('neo', 2), { size: 0.014, gap: 0.1, speed: 0.45 });
  K.flow('sov', 0x9fb8ff, to('sovereign', 2), { size: 0.014, gap: 0.1, speed: 0.45 });
  K.flow('small', 0x7bd389, to('startups', 4).map((p) => p), { size: 0.01, gap: 0.08, speed: 0.5 });

  const top = { hyper: 0.3, labs: 0.45, neo: 0.5, sovereign: 0.45, startups: 0.25 };
  Object.entries(B).forEach(([k, [x, z]]) => { K.pin(k, [x, H[k] + top[k], z]); });
  K.cam('home', [0.0, 3.2, 3.3], [0, 0.2, -0.1], { k: 0.8 });
  K.cam('poster', [0.2, 2.9, 3.5], [0, 0.2, -0.15], { k: 0.9 });
  Object.entries(B).forEach(([k, [x, z]]) => K.cam(k, k === 'labs' ? [1.3, 1.6, 0.4] : [x * 0.55, 1.6, z + 2.4], [x, 0.2, z], { fit: false }));
  K.light({ r: 3, c: [0, 0.3, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, { cam: 'home' }] };
});
