// ASG-CF 1.3 · From one GPU to an AI factory: six plinths, each a step of scale built from the one before.
FIG3D.def('asgf-1-3', (K) => {
  const L = K.L, THREE = K.THREE;
  K.look({ studio: true, env: 0.9, exposure: 1.0 });
  const ST = ['gpu', 'node', 'rack', 'cluster', 'dc', 'campus'];
  const pos = ST.map((_, i) => [-2.7 + i * 1.08, 0.05 + i * 0.07, 1.25 - i * 0.5]);
  const plinthM = K.mat({ color: 0x14202d, metalness: 0.1, roughness: 0.85, envMapIntensity: 0.25 }), ringM = K.mat({ color: 0xff6a13, metalness: 0.2, roughness: 0.4, emissive: 0xff6a13, emissiveIntensity: 0.35 });
  ringM.userData.keep = true;
  const G = {};
  ST.forEach((id, i) => {
    const [x, y, z] = pos[i];
    K.cyl(null, 0.58, y, plinthM, x, y / 2, z, null, null, 0.56, 48);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.575, 0.007, 8, 64), ringM); ring.rotation.x = Math.PI / 2; ring.position.set(x, y, z); K.scene.add(ring);
    G[id] = K.group(x, y, z);
  });

  // 1 · GPU package, big
  { const g = G.gpu; L.gpuPkg('gpu', 0, 0.01, 0, 7.2, { hbm: 4 }, g); K.box('gpu', 0.7, 0.012, 0.6, 'pcb', 0, 0.006, 0, g); g.rotation.y = 0.5; }

  // 2 · an open 8-GPU server: chassis, fans, eight GPU heatsinks, two CPUs, NICs at the back
  {
    const g = K.group(0, 0, 0, G.node); g.rotation.y = 0.5;
    const W = 0.62, D = 0.86, H = 0.2;
    K.box('node', W, 0.012, D, 'alu', 0, 0.006, 0, g);
    for (const sx of [-1, 1]) K.box('node', 0.01, H, D, 'alu', sx * (W / 2 - 0.005), H / 2, 0, g);
    K.boxF('node', W, H, 0.012, 'alu', L.tGpuServer(), 0, H / 2, D / 2, g);
    K.box('node', W - 0.02, 0.01, 0.62, 'pcb', 0, 0.017, -0.06, g);
    const fin = K.tex((c, w, h) => { c.fillStyle = '#9aa1a8'; c.fillRect(0, 0, w, h); c.fillStyle = '#6d747b'; for (let x = 0; x < w; x += 8) c.fillRect(x, 0, 3, h); }, 128, 64);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) K.box('node', 0.12, 0.13, 0.16, K.mat('steel', 'node', { map: fin, color: 0xffffff }), -0.21 + i * 0.14, 0.087, -0.27 + r * 0.19, g);
    for (const sx of [-0.14, 0.14]) { K.box('node', 0.1, 0.06, 0.1, 'copper', sx, 0.05, 0.2, g); }
    for (let i = 0; i < 6; i++) K.box('node', 0.085, 0.16, 0.035, 'black', -0.25 + i * 0.1, 0.09, 0.33, g);
  }

  // 3 · a rack with four GPU servers and a door half open
  { const g = K.group(0, 0, 0, G.rack); g.scale.setScalar(0.43); g.rotation.y = 0.55; L.rack('rack', 0, 0, 0, { fill: 'gpu', n: 4 }, g); const door = K.boxF('rack', 0.59, 1.92, 0.02, 'black', L.tRackDoor(), 0, 0, 0, K.group(-0.3, 1.0, 0.56, g)); door.position.set(0.295, 0, 0); door.parent.rotation.y = -1.9; }

  // 4 · a cluster: two rows of racks facing each other, network trays over the top
  {
    const g = K.group(0, 0, 0, G.cluster); g.scale.setScalar(0.19); g.rotation.y = 0.55;
    for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) L.rack('cluster', -1.6 + i * 0.64, 0, r ? -1.0 : 1.0, { fill: i % 3 === 2 ? 'servers' : 'gpu', n: 4, door: true, ry: r ? Math.PI : 0 }, g);
    for (const z of [-1.0, 1.0]) { K.box('cluster', 3.9, 0.06, 0.22, 'yellow', 0, 2.25, z, g); for (let i = 0; i < 6; i++) K.box('cluster', 0.03, 0.2, 0.03, 'steel', -1.6 + i * 0.64, 2.12, z, g); }
    K.box('cluster', 0.22, 0.06, 2.0, 'yellow', 0, 2.25, 0, g);
    for (const z of [-1.0, 1.0]) for (let i = 0; i < 6; i++) K.tube('cluster', [[-1.6 + i * 0.64 + 0.15, 2.0, z], [-1.6 + i * 0.64 + 0.15, 2.22, z]], 0.025, { color: 0x2a5fa8, roughness: 0.6 }, g, { straight: true, seg: 2, radial: 6 });
    // network packets ride the trays
    const w = (p) => { const v = new THREE.Vector3(...p).applyMatrix4(new THREE.Matrix4().makeRotationY(0.5)).multiplyScalar(0.19); const o = G.cluster.position; return [v.x + o.x, v.y + o.y, v.z + o.z]; };
    K.flow('net', 0x9be12a, [[w([-1.95, 2.33, 1]), w([0, 2.33, 1]), w([0, 2.33, -1]), w([1.95, 2.33, -1])], [w([1.95, 2.33, 1]), w([0, 2.33, 1])], [w([-1.95, 2.33, -1]), w([0, 2.33, -1])]], { size: 0.012, gap: 0.09, speed: 0.22 });
  }

  // 5 · a data center building: halls, coolers on the roof, generators in the yard
  {
    const g = K.group(0, 0, 0, G.dc); g.rotation.y = 0.55;
    K.box('dc', 1.0, 0.01, 0.82, 'concrete', 0, 0.005, 0, g);
    L.building('dc', 0, -0.05, 0.78, 0.5, 0.22, { roof: false }, g);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) L.drycooler('dc', -0.27 + i * 0.18, 0.235, -0.18 + r * 0.24, 0.15, g);
    for (let i = 0; i < 4; i++) L.genset('dc', -0.3 + i * 0.2, 0.01, 0.31, 0.11, g);
    const o = G.dc.position, rot = (x, z) => { const c = Math.cos(0.5), s = Math.sin(0.5); return [o.x + x * c + z * s, o.y, o.z - x * s + z * c]; };
    const a = rot(-0.3, 0.3), b = rot(-0.3, 0.2), cpt = rot(0.3, 0.3);
    K.flow('power', 0xffb627, [[[cpt[0], o.y + 0.08, cpt[2]], [a[0], o.y + 0.08, a[2]], [b[0], o.y + 0.08, b[2]]]], { size: 0.012, gap: 0.08 });
  }

  // 6 · the campus: three buildings, a substation and an incoming power line
  {
    const g = K.group(0, 0, 0, G.campus); g.rotation.y = 0.55;
    K.cyl(null, 0.55, 0.012, K.mat('grass', null, { map: L.tGrid() }), 0, 0.006, 0, g, null, null, 48);
    K.box(null, 0.9, 0.004, 0.07, 'asphalt', 0, 0.014, 0.08, g);
    for (let i = 0; i < 3; i++) { L.building('campus', -0.28 + i * 0.28, -0.12, 0.22, 0.3, 0.09, { roof: false }, g); for (let k = 0; k < 2; k++) L.drycooler('campus', -0.28 + i * 0.28, 0.095, -0.2 + k * 0.15, 0.06, g); }
    const sub = K.group(0.2, 0.012, 0.28, g);
    K.box('campus', 0.32, 0.006, 0.18, 'gravel', 0, 0.003, 0, sub);
    for (let i = 0; i < 3; i++) L.transformer('campus', -0.1 + i * 0.1, 0.006, 0, 0.07, sub);
    for (let i = 0; i < 3; i++) L.pylon('campus', -0.46 + i * 0.13, 0.32, 0.13, g);
    for (const dz of [-0.022, 0.022]) K.tube('campus', [[-0.6, 0.12, 0.32 + dz], [-0.46, 0.121, 0.32 + dz], [-0.33, 0.121, 0.32 + dz], [-0.2, 0.121, 0.32 + dz], [0.06, 0.05, 0.3 + dz]], 0.0018, 'dark', g, { straight: true, seg: 8, radial: 4 });
    for (let i = 0; i < 3; i++) L.tree(-0.42 + i * 0.07, -0.42 + (i % 2) * 0.05, 0.12, g);
    const o = G.campus.position, rot = (x, z) => { const c = Math.cos(0.5), s = Math.sin(0.5); return [o.x + x * c + z * s, o.z - x * s + z * c]; };
    const pts = [[-0.5, 0.32, 0.105], [-0.16, 0.32, 0.105], [0.15, 0.28, 0.06], [0.2, 0.08, 0.04], [0.0, -0.1, 0.1]].map(([x, z, h]) => { const r = rot(x, z); return [r[0], o.y + h, r[1]]; });
    K.flow('grid', 0xffb627, [pts], { size: 0.01, gap: 0.07 });
  }

  // pins on top of each step, cameras that frame one step each
  const top = { gpu: 0.06, node: 0.25, rack: 0.9, cluster: 0.48, dc: 0.36, campus: 0.2 };
  ST.forEach((id, i) => {
    const [x, y, z] = pos[i];
    K.pin(id, [x, y + top[id] + 0.06, z]);
    const d = id === 'gpu' ? 1.35 : id === 'node' ? 1.7 : id === 'rack' ? 2.7 : 2.1;
    K.cam(id, [x + d * 0.55, y + d * (id === 'rack' ? 0.5 : 0.72), z + d * 0.95], [x, y + top[id] * (id === 'rack' ? 0.5 : 0.4), z]);
  });
  K.cam('home', [2.2, 5.4, 8.8], [0.1, 0.55, 0.0]);
  K.cam('poster', [2.0, 4.9, 7.9], [0.1, 0.5, 0.0], { k: 0.92 });
  K.light({ r: 3.4, c: [0, 0.3, 0] });
  return { tint: false, steps: [{}, {}, {}, {}, {}, {}, { cam: 'home' }] };
});
