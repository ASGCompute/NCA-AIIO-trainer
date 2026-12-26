// ASG-CF 2.6 · The GPU server supply chain on plinths: chip → HGX board → OEM server → distributor pallet → integrator rack → client data center,
// and the ODM path (racks built to order) for hyperscalers. Own drawing, simplified; no brand marks.
FIG3D.def('asgf-2-6', (K) => {
  const L = K.L, THREE = K.THREE;
  K.look({ studio: true, env: 0.9, exposure: 1.0 });
  const ST = ['chip', 'board', 'oem', 'dist', 'reseller', 'client'];
  const pos = ST.map((_, i) => [-2.7 + i * 1.08, 0.06, 1.0 - i * 0.4]);
  const ODM = [0.3, 0.06, 1.45];
  const plinthM = K.mat({ color: 0x14202d, metalness: 0.1, roughness: 0.85, envMapIntensity: 0.25 });
  const ring = (c) => { const m = K.mat({ color: c, metalness: 0.2, roughness: 0.4, emissive: c, emissiveIntensity: 0.35 }); m.userData.keep = true; return m; };
  const RO = ring(0xff6a13), RB = ring(0x5fa8ff);
  const G = {};
  const plinth = (id, [x, y, z], rm) => {
    K.cyl(null, 0.5, y, plinthM, x, y / 2, z, null, null, 0.48, 48);
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.495, 0.007, 8, 64), rm); r.rotation.x = Math.PI / 2; r.position.set(x, y, z); K.scene.add(r);
    G[id] = K.group(x, y, z);
  };
  ST.forEach((id, i) => plinth(id, pos[i], RO));
  plinth('odm', ODM, RB);

  // 1 · chip
  { const g = K.group(0, 0, 0, G.chip); g.rotation.y = 0.5; L.gpuPkg('chip', 0, 0.01, 0, 6.2, { hbm: 4 }, g); K.box('chip', 0.62, 0.012, 0.52, 'pcb', 0, 0.006, 0, g); }
  // 2 · 8-GPU reference board
  { const g = K.group(0, 0, 0, G.board); g.rotation.y = 0.5;
    K.box('board', 0.78, 0.014, 0.6, 'pcb', 0, 0.007, 0, g);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) L.gpuPkg('board', -0.27 + c * 0.18, 0.014, -0.14 + r * 0.24, 1.75, { hbm: 4 }, g);
    for (let k = 0; k < 4; k++) K.box('board', 0.06, 0.008, 0.06, { color: 0x0c0d10, metalness: 0.3, roughness: 0.2 }, -0.27 + k * 0.18, 0.018, -0.02, g);
    for (let k = 0; k < 6; k++) K.box('board', 0.09, 0.03, 0.03, 'black', -0.3 + k * 0.12, 0.03, 0.27, g); }
  // 3 · OEM server
  { const g = K.group(0, 0, 0, G.oem); g.rotation.y = 0.5; g.scale.setScalar(0.85); L.gpuServer('oem', 0, 0, 0, { u: 8, d: 0.8 }, g); K.ao(0.6, 1.0, 0, 0.001, 0, 0.6, g); }
  // 4 · distributor: a pallet of boxed servers
  { const g = K.group(0, 0, 0, G.dist); g.rotation.y = 0.5;
    const wood = { color: 0xb9905c, roughness: 0.8 };
    for (let k = 0; k < 5; k++) K.box('dist', 0.7, 0.014, 0.09, wood, 0, 0.09, -0.3 + k * 0.15, g);
    for (let k = 0; k < 3; k++) K.box('dist', 0.7, 0.012, 0.09, wood, 0, 0.006, -0.3 + k * 0.3, g);
    for (let k = 0; k < 3; k++) K.box('dist', 0.08, 0.07, 0.7, wood, -0.3 + k * 0.3, 0.047, 0, g);
    const card = K.tex((c, w, h) => { c.fillStyle = '#c49a64'; c.fillRect(0, 0, w, h); c.fillStyle = '#a77f4c'; c.fillRect(0, h * 0.46, w, h * 0.08); c.fillStyle = '#f2f2ee'; c.fillRect(w * 0.08, h * 0.12, w * 0.32, h * 0.22); c.fillStyle = '#222'; for (let x = w * 0.1; x < w * 0.38; x += 4) if (Math.random() < 0.6) c.fillRect(x, h * 0.15, 2, h * 0.12); c.fillStyle = '#3a2a18'; c.font = '700 22px Inter, Arial'; c.fillText('↑↑  FRAGILE', w * 0.5, h * 0.3); }, 256, 160);
    const bm = K.mat({ color: 0xffffff, roughness: 0.85 }, 'dist', { map: card });
    for (let l = 0; l < 2; l++) for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) K.box('dist', 0.32, 0.2, 0.32, bm, -0.17 + c * 0.34, 0.2 + l * 0.205, -0.17 + r * 0.34, g); }
  // 5 · integrator: a rack being filled, one server on a lift table
  { const g = K.group(0, 0, 0, G.reseller); g.rotation.y = 0.5;
    const r = K.group(-0.12, 0, -0.08, g); r.scale.setScalar(0.42); L.rack('reseller', 0, 0, 0, { fill: 'gpu', n: 3 }, r);
    const t = K.group(0.22, 0, 0.26, g);
    K.box('reseller', 0.3, 0.012, 0.36, 'steel', 0, 0.2, 0, t); for (const sx of [-1, 1]) K.box('reseller', 0.012, 0.2, 0.012, 'steel', sx * 0.13, 0.1, 0, t);
    const s = K.group(0, 0.206, 0, t); s.scale.setScalar(0.55); s.rotation.y = -0.4; L.gpuServer('reseller', 0, 0, 0, { u: 8, d: 0.6 }, s); }
  // 6 · client data center
  { const g = K.group(0, 0, 0, G.client); g.rotation.y = 0.5;
    K.box('client', 0.86, 0.01, 0.7, 'concrete', 0, 0.005, 0, g);
    L.building('client', 0, -0.04, 0.66, 0.44, 0.2, { roof: false }, g);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) L.drycooler('client', -0.2 + i * 0.2, 0.21, -0.14 + r * 0.22, 0.14, g);
    for (let i = 0; i < 3; i++) L.genset('client', -0.24 + i * 0.22, 0.01, 0.27, 0.1, g); }
  // 7 · ODM: three racks on an assembly line
  { const g = K.group(0, 0, 0, G.odm); g.rotation.y = 0.5;
    K.box('odm', 0.86, 0.03, 0.3, { color: 0x2b2e33, metalness: 0.6, roughness: 0.4 }, 0, 0.015, 0, g);
    for (let k = 0; k < 14; k++) K.cyl('odm', 0.012, 0.28, 'steel', -0.4 + k * 0.062, 0.035, 0, g, 'x', null, 12);
    for (let k = 0; k < 3; k++) { const r = K.group(-0.27 + k * 0.27, 0.045, 0, g); r.scale.setScalar(0.3); L.rack('odm', 0, 0, 0, { fill: 'gpu', n: 2 + k }, r); } }

  // ---------- flows: the server's path, the ODM path, buying direct ----------
  const top = { chip: 0.25, board: 0.25, oem: 0.5, dist: 0.6, reseller: 0.95, client: 0.45, odm: 0.75 };
  const at = (id, [x, y, z]) => [x, y + top[id], z];
  const hop = (a, b, h = 0.25) => { const m = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + h, (a[2] + b[2]) / 2]; return [a, [(a[0] + m[0]) / 2, (a[1] + m[1]) / 2 + h * 0.35, (a[2] + m[2]) / 2], m, [(m[0] + b[0]) / 2, (m[1] + b[1]) / 2 + h * 0.35, (m[2] + b[2]) / 2], b]; };
  const P = ST.map((id, i) => at(id, pos[i]));
  const chain = []; for (let i = 0; i < 5; i++) chain.push(...hop(P[i], P[i + 1]).slice(i ? 1 : 0));
  K.flow('chain', 0xff8a3d, [chain], { size: 0.018, gap: 0.16, speed: 0.4 });
  const po = at('odm', ODM);
  K.flow('odm', 0x7fbaff, [hop(P[1], po, 0.3).concat(hop(po, P[5], 0.3).slice(1))], { size: 0.018, gap: 0.16, speed: 0.4 });
  K.flow('direct', 0xffd27a, [hop(P[2], P[5], 0.7)], { size: 0.016, gap: 0.16, speed: 0.45 });

  [...ST, 'odm'].forEach((id) => { const p = id === 'odm' ? ODM : pos[ST.indexOf(id)]; K.pin(id, [p[0], p[1] + top[id] + 0.04, p[2]]); K.cam(id, [p[0] + 0.6, p[1] + 0.9, p[2] + 1.5], [p[0], p[1] + top[id] * 0.5, p[2]], { k: id === 'client' ? 0.9 : 1.6 }); });
  K.cam('client', [pos[5][0] + 0.9, 1.3, pos[5][2] + 2.0], [pos[5][0], 0.2, pos[5][2]], { fit: false });
  K.cam('home', [0.9, 2.6, 4.6], [0.1, 0.25, -0.1], { k: 0.9 });
  K.cam('poster', [1.0, 2.5, 4.4], [0.1, 0.25, -0.1], { k: 0.92 });
  K.light({ r: 3.5, c: [0, 0.3, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, {}, { cam: 'home' }] };
});
