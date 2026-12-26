// ASG-CF 4.4 · From colocation to a campus: five rising plinths (a retail cage in a shared hall, a wholesale hall, an own building,
// a campus with a substation, a gigawatt site) and a side plinth with a contract and a bank that fund the next step. Own drawing, not to scale.
FIG3D.def('asgf-4-4', (K) => {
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
  const plinth = (x, z, r, h, col) => { K.cyl(null, r, h, plinthM, x, h / 2, z, null, null, r - 0.02, 64); const m = K.mat({ color: col, emissive: col, emissiveIntensity: 0.35, roughness: 0.4 }); m.userData.keep = true; const t = new THREE.Mesh(new THREE.TorusGeometry(r - 0.005, 0.007, 8, 72), m); t.rotation.x = Math.PI / 2; t.position.set(x, h, z); K.scene.add(t); };
  const ids = ['colo', 'wholesale', 'own', 'campus', 'gw'];
  const S = ids.map((id, i) => ({ id, x: -1.6 + i * 0.8, z: 0.8 - i * 0.5, h: 0.05 + i * 0.09, r: 0.36 + i * 0.03 }));
  S.forEach((p) => plinth(p.x, p.z, p.r, p.h, 0xff6a13));
  const at = (i) => K.group(S[i].x, S[i].h, S[i].z);

  // 1 · colocation: a cage with two racks inside a shared hall
  { const G = at(0); G.rotation.y = 0.5;
    K.box('colo', 0.6, 0.006, 0.5, 'concrete', 0, 0.003, 0, G);
    for (let i = 0; i < 4; i++) { const r = K.group(-0.22 + i * 0.15, 0, -0.14, G); r.scale.setScalar(0.12); L.rack('colo', 0, 0, 0, { fill: 'servers', door: true, ry: Math.PI }, r); }
    const mesh = K.tex((c, W, H) => { c.clearRect(0, 0, W, H); c.strokeStyle = 'rgba(200,205,210,0.9)'; c.lineWidth = 2; for (let i = -H; i < W; i += 14) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + H, H); c.stroke(); c.beginPath(); c.moveTo(i + H, 0); c.lineTo(i, H); c.stroke(); } c.lineWidth = 8; c.strokeRect(0, 0, W, H); }, 256, 256);
    const mm = K.mat({ color: 0xffffff, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, metalness: 0.6, roughness: 0.4 }, 'colo', { map: mesh });
    const cage = K.group(0.03, 0, 0.14, G);
    for (const [w, x, z, ry] of [[0.34, 0, 0.12, 0], [0.34, 0, -0.12, 0], [0.24, -0.17, 0, Math.PI / 2], [0.24, 0.17, 0, Math.PI / 2]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.28), mm); p.position.set(x, 0.14, z); p.rotation.y = ry; p.userData.part = 'colo'; cage.add(p); }
    for (let i = 0; i < 2; i++) { const r = K.group(-0.06 + i * 0.12, 0, 0, cage); r.scale.setScalar(0.12); L.rack('colo', 0, 0, 0, { fill: 'gpu', n: 4, door: true, frame: 'black' }, r); }
    card('colo', [['kW', 90, '#ffc233']], 0.14, 0.08, 0.03, 0.36, 0.26, G); }
  // 2 · wholesale: a whole hall with rows of racks
  { const G = at(1); G.rotation.y = 0.5;
    K.box('wholesale', 0.72, 0.008, 0.56, 'concrete', 0, 0.004, 0, G);
    for (const zz of [-0.26, 0.26]) K.box('wholesale', 0.72, 0.12, 0.012, { color: 0xd9dcd8, roughness: 0.6 }, 0, 0.06, zz, G);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const g = K.group(-0.3 + i * 0.12, 0.008, -0.16 + r * 0.16, G); g.scale.setScalar(0.11); L.rack('wholesale', 0, 0, 0, { fill: 'gpu', n: 4, door: true, ry: r % 2 ? Math.PI : 0 }, g); }
    card('wholesale', [['MW', 90, '#ffc233']], 0.16, 0.08, 0, 0.38, 0.2, G); }
  // 3 · own building with coolers and generators
  { const G = at(2); G.rotation.y = 0.5;
    L.building('own', 0, -0.05, 0.62, 0.36, 0.2, { roof: false }, G);
    for (let k = 0; k < 3; k++) L.drycooler('own', -0.2 + k * 0.2, 0.2, -0.05, 0.12, G);
    for (let k = 0; k < 3; k++) L.genset('own', -0.2 + k * 0.2, 0, 0.26, 0.11, G); }
  // 4 · campus: three buildings and a substation
  { const G = at(3); G.rotation.y = 0.5; G.scale.setScalar(0.9);
    for (let i = 0; i < 3; i++) L.building('campus', -0.3 + i * 0.3, -0.12, 0.26, 0.42, 0.16, { roof: false }, G);
    const sub = K.group(0.05, 0, 0.32, G); K.box('campus', 0.5, 0.006, 0.18, 'gravel', 0, 0.003, 0, sub); for (let i = 0; i < 4; i++) L.transformer('campus', -0.18 + i * 0.12, 0.006, 0, 0.1, sub); }
  // 5 · gigawatt site: a grid of halls and a power line
  { const G = at(4); G.rotation.y = 0.5; G.scale.setScalar(0.85);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) L.building('gw', -0.42 + i * 0.28, -0.3 + r * 0.24, 0.22, 0.16, 0.1, { roof: false }, G);
    for (let i = 0; i < 3; i++) L.pylon('gw', -0.5 + i * 0.5, 0.42, 0.42, G); }

  // ---------- contracts and the bank ----------
  const OX = 0.75, OZ = 1.05;
  plinth(OX, OZ, 0.42, 0.05, 0x5fb3ff);
  { const G = K.group(OX - 0.15, 0.05, OZ); G.rotation.y = 0.3;
    const doc = K.tex((c, W, H) => { c.fillStyle = '#f5f3ec'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a2d31'; c.font = '800 34px Inter, Arial'; c.fillText('OFFTAKE', 24, 56); c.fillStyle = '#9aa0a7'; for (let i = 0; i < 7; i++) c.fillRect(24, 86 + i * 26, W - 48 - (i % 3) * 40, 10); c.strokeStyle = '#2f6fbf'; c.lineWidth = 4; c.beginPath(); c.moveTo(W - 150, H - 50); c.bezierCurveTo(W - 120, H - 90, W - 90, H - 10, W - 40, H - 60); c.stroke(); }, 256, 340);
    const dm = K.mat({ color: 0xffffff, roughness: 0.7 }, 'offtake', { map: doc });
    for (let k = 0; k < 3; k++) { const p = K.box('offtake', 0.2, 0.004, 0.27, [dm, dm, dm, dm, dm, dm], 0.01 * k, 0.004 + k * 0.006, 0.01 * k, G); }
    const top = K.box('offtake', 0.2, 0.27, 0.004, dm, 0.02, 0.15, -0.1, G); top.rotation.x = -0.25; }
  { const G = K.group(OX + 0.17, 0.05, OZ - 0.05); G.rotation.y = -0.3;
    const st = { color: 0xe6e3dc, roughness: 0.6 };
    K.box('offtake', 0.3, 0.025, 0.2, st, 0, 0.012, 0, G);
    for (let i = 0; i < 5; i++) K.cyl('offtake', 0.014, 0.16, st, -0.12 + i * 0.06, 0.105, 0.06, G, null, null, 14);
    K.box('offtake', 0.3, 0.02, 0.2, st, 0, 0.195, 0, G);
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.17, 0.08, 3, 1), K.mat(st, 'offtake')); roof.rotation.set(Math.PI / 2, 0, 0); roof.rotation.z = 0; roof.scale.set(1, 1, 0.6); roof.position.set(0, 0.25, 0); roof.userData.part = 'offtake';
    const pr = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.07, 0.2), K.mat(st, 'offtake')); pr.geometry = new THREE.CylinderGeometry(0.001, 0.19, 0.08, 4, 1); pr.rotation.y = Math.PI / 4; pr.scale.set(1.15, 1, 0.75); pr.position.set(0, 0.245, 0); pr.userData.part = 'offtake'; G.add(pr);
    K.box('offtake', 0.18, 0.12, 0.004, { color: 0x3a3f46, roughness: 0.5 }, 0, 0.1, 0.002, G); }
  card('offtake', [['$ → next build', 60, '#5fb3ff']], 0.4, 0.09, OX, 0.5, OZ + 0.05, null, { rx: -0.2 });

  // ---------- flows ----------
  const tops = S.map((p) => [p.x, p.h + 0.5, p.z]);
  K.flow('grow', 0xff8a3d, [tops.map((t, i) => (i ? t : [t[0] - 0.2, t[1] - 0.1, t[2] + 0.1]))], { size: 0.02, gap: 0.08, speed: 0.4 });
  K.flow('fund', 0x5fb3ff, S.slice(1).map((p) => [[OX + 0.17, 0.35, OZ - 0.05], [(OX + p.x) / 2, 0.6, (OZ + p.z) / 2], [p.x, p.h + 0.25, p.z]]), { size: 0.016, gap: 0.08, speed: 0.45 });

  const pinY = [0.5, 0.45, 0.42, 0.4, 0.38];
  S.forEach((p, i) => K.pin(p.id, [p.x, p.h + pinY[i], p.z]));
  K.pin('offtake', [OX, 0.7, OZ]);
  K.cam('home', [-2.0, 3.2, 3.9], [0.1, 0.3, -0.1], { k: 0.82 });
  K.cam('poster', [-1.8, 3.1, 3.8], [0.1, 0.3, -0.1], { k: 0.86 });
  S.forEach((p) => K.cam(p.id, [p.x - 0.4, p.h + 1.2, p.z + 1.6], [p.x, p.h + 0.12, p.z], { k: p.id === 'gw' ? 1.5 : 1.3 }));
  K.cam('offtake', [OX + 0.4, 1.1, OZ + 1.5], [OX, 0.2, OZ], { k: 1.4 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, {}, { cam: 'home' }] };
});
