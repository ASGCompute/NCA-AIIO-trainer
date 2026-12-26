// ROCM-CP 4.2 · RDMA and the RCCL network: two nodes, each GPU next to its NIC; GPUDirect RDMA moving data HBM → NIC → network → NIC → HBM
// with the CPU idle; the slow path without it bouncing through CPU memory; env variables on a console; and the debug log showing NET/IB.
FIG3D.def('p4-2', (K) => {
  const L = K.L, F = L.F, P = 0.05;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z, null, o);
  const disc = (p, x, z, r, n, col, y0 = P) => { for (let i = 0; i < n; i++) K.cyl(p, r, 0.05, { color: i === n - 1 ? col : 0x3a3f46, metalness: 0.55, roughness: 0.35 }, x, y0 + 0.027 + i * 0.056, z, null, null, null, 40); };
  const arc = (a, b, h, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (b[2] - a[2]) * t]); } return o; };
  const wire = (p, pts, col = 0x9aa4b2) => K.tube(p, pts, 0.004, { color: col, roughness: 0.4 });
  const chip = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s);
  const sheet = (p, x, z, col, ry = 0, y0 = P) => { const G = K.group(x, y0, z); G.rotation.y = ry; for (let i = 0; i < 3; i++) K.rbox(p, 0.16, 0.006, 0.2, 0.002, { color: i === 2 ? col : 0xe8edf2, roughness: 0.7 }, i * 0.008, 0.004 + i * 0.008, -i * 0.006, G); return G; };
  const cams = (ids, k = 2.2, d = [0.1, 0.8, 1.2]) => ids.forEach((id) => K.cam(id, d, [0, 0, 0], { k }));
  const arm = (p, x, z, s = 1, col = 0xff8a3d) => { const G = K.group(x, P, z); G.scale.setScalar(s); K.cyl(p, 0.07, 0.04, { color: 0x2a2e34, metalness: 0.7, roughness: 0.3 }, 0, 0.02, 0, G, null, null, 32); const a1 = K.group(0, 0.04, 0, G); a1.rotation.z = 0.35; K.rbox(p, 0.05, 0.26, 0.05, 0.012, { color: col, roughness: 0.4 }, 0, 0.13, 0, a1); const a2 = K.group(0, 0.26, 0, a1); a2.rotation.z = -1.4; K.sphere(p, 0.035, { color: 0x3a3f46, metalness: 0.7 }, 0, 0, 0, a2); K.rbox(p, 0.04, 0.2, 0.04, 0.01, { color: col, roughness: 0.4 }, 0, 0.1, 0, a2); const a3 = K.group(0, 0.2, 0, a2); a3.rotation.z = -0.6; for (const dz of [-0.015, 0.015]) K.rbox(p, 0.01, 0.05, 0.01, 0.003, { color: 0xc0c5cc, metalness: 0.85 }, 0, 0.03, dz, a3); return G; };
  const humanoid = (p, x, z, s = 1, ry = 0) => { const G = K.group(x, P, z); G.rotation.y = ry; G.scale.setScalar(s); const m = { color: 0xe8edf2, metalness: 0.4, roughness: 0.35 }, d = { color: 0x2a2e34, metalness: 0.6, roughness: 0.35 }; for (const sx of [-1, 1]) { K.rbox(p, 0.035, 0.18, 0.04, 0.01, d, sx * 0.035, 0.09, 0, G); K.rbox(p, 0.03, 0.16, 0.035, 0.01, m, sx * 0.085, 0.27, 0, G); } K.rbox(p, 0.13, 0.17, 0.07, 0.02, m, 0, 0.27, 0, G); K.rbox(p, 0.08, 0.08, 0.075, 0.025, d, 0, 0.41, 0, G); K.box(p, 0.06, 0.015, 0.002, { color: 0x5fb3ff, emissive: 0x5fb3ff, emissiveIntensity: 0.8 }, 0, 0.415, 0.038, G); return G; };
  const T = (p, t, col, w, h, x, y, z, bg) => L.card(p, [[t, Math.min(Math.round(512 * h / w * 0.62), Math.floor(900 / t.length)), col]], w, h, x, y, z, null, bg ? { bg, edge: bg } : {});
  const A = 0xed1c24;
  const amd = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s, { dies: 1, hbm: 4 });
  const cube = (p, x, y, z, s, col, em = 0) => K.rbox(p, s, s, s, s * 0.15, { color: col, roughness: 0.4, emissive: em ? col : 0x000000, emissiveIntensity: em }, x, y, z);
  L.plinth(0, 0, 1.3, P, A);
  const node = (x) => { K.rbox('gdr', 0.42, 0.012, 0.34, 0.006, { color: 0x1f5130, roughness: 0.6 }, x, P + 0.006, -0.3); amd('gdr', x - 0.08, -0.36, 3.2, P + 0.012); K.rbox('gdr', 0.1, 0.025, 0.12, 0.004, { color: 0x3a3f46, metalness: 0.5, roughness: 0.35 }, x + 0.12, P + 0.025, -0.36); K.rbox('cpu', 0.1, 0.02, 0.1, 0.006, { color: 0x6b7280, metalness: 0.6, roughness: 0.3 }, x - 0.08, P + 0.022, -0.18); for (let i = 0; i < 4; i++) K.rbox('cpu', 0.012, 0.02, 0.1, 0.002, { color: 0x2a2e34 }, x + 0.04 + i * 0.022, P + 0.022, -0.18); };
  node(-0.55); node(0.45);
  T('gdr', 'GPU', '#e8edf2', 0.08, 0.03, -0.63, P + 0.03, -0.48); T('gdr', 'NIC', '#e8edf2', 0.08, 0.03, -0.43, P + 0.03, -0.48); T('cpu', 'CPU + RAM', '#9aa4b2', 0.14, 0.03, -0.55, P + 0.03, -0.08);
  wire('gdr', arc([-0.37, P + 0.03, -0.36], [0.4, P + 0.03, -0.36], 0.12), 0x8fc0ff);
  K.flow('rdma', 0xa6e05a, [[[-0.63, P + 0.08, -0.36], [-0.43, P + 0.08, -0.36]], arc([-0.43, P + 0.08, -0.36], [0.57, P + 0.08, -0.36], 0.14), [[0.57, P + 0.08, -0.36], [0.37, P + 0.08, -0.36]]], { size: 0.01, gap: 0.04, speed: 0.4 });
  K.flow('slow', 0xff8a8a, [[[-0.63, P + 0.06, -0.33], [-0.63, P + 0.06, -0.18], [-0.45, P + 0.06, -0.18], [-0.43, P + 0.06, -0.33]]], { size: 0.009, gap: 0.03, speed: 0.25 });
  L.screen('env', (c, W, H) => { c.font = '600 19px monospace'; c.fillStyle = '#7bd389'; c.fillText('export NCCL_SOCKET_IFNAME=eth0', 12, 40); c.fillText('export NCCL_IB_HCA=mlx5_0,…', 12, 80); c.fillStyle = '#9aa4b2'; c.fillText('names stay NCCL_* for RCCL', 12, 124); }, 0.42, 0.18, -0.45, P, 0.3, null, { stand: 0.06, ry: 0.25 });
  L.screen('log', (c, W, H) => { c.font = '600 19px monospace'; c.fillStyle = '#9aa4b2'; c.fillText('NCCL_DEBUG=INFO', 12, 36); c.fillStyle = '#7bd389'; c.fillText('✓ NET/IB : RDMA on', 12, 80); c.fillStyle = '#ff8a8a'; c.fillText('✗ NET/Socket : no RDMA', 12, 122); }, 0.42, 0.18, 0.45, P, 0.3, null, { stand: 0.06, ry: -0.25 });
  C('gdr', 'GPUDirect RDMA · NIC reads HBM', '#a6e05a', 0.0, P + 0.25, -0.36);
  C('cpu', 'without RDMA · via CPU memory', '#ff8a8a', -0.55, P + 0.03, -0.01);
  C('env', 'choose interfaces', '#7bd389', -0.45, P + 0.33, 0.3);
  C('log', 'check the transport in the log', '#e8edf2', 0.45, P + 0.33, 0.3);
  K.pin('gdr', [0.0, P + 0.06, -0.55]); K.pin('cpu', [-0.85, P + 0.06, -0.15]); K.pin('env', [-0.8, P + 0.06, 0.45]); K.pin('log', [0.8, P + 0.06, 0.45]);
  K.cam('home', [0.0, 1.3, 2.0], [0, 0.06, -0.02], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.0], [0, 0.03, -0.02], { k: 1.1 });
  cams(['gdr'], 1.2); cams(['cpu'], 1.3); cams(['env'], 1.5); cams(['log'], 1.5);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
