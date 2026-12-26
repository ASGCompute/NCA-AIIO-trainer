// ROCM-CP 4.3 · Node tuning and acceptance: a server on a test bench with a settings console; then three test stations in a row:
// TransferBench copying between GPUs and CPUs, rccl-tests running a ring, and the ROCm Validation Suite with a stress gauge, ending at a green tick.
FIG3D.def('p4-3', (K) => {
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
  L.gpuServer('tune', -0.7, P, -0.25, { u: 3, w: 0.36, d: 0.3 });
  L.screen('tune', (c, W, H) => { c.font = '600 19px monospace'; c.fillStyle = '#7bd389'; c.fillText('kernel.numa_balancing=0', 12, 38); c.fillStyle = '#e8edf2'; c.fillText('check PCIe ACS', 12, 78); c.fillStyle = '#ffd23a'; c.fillText('NCCL_MIN_NCHANNELS=112', 12, 118); }, 0.4, 0.18, -0.7, P, 0.2, null, { stand: 0.06, ry: 0.3 });
  for (let i = 0; i < 4; i++) amd('tb', -0.18 + (i % 2) * 0.14, -0.38 + Math.floor(i / 2) * 0.14, 2.2);
  K.rbox('tb', 0.08, 0.02, 0.08, 0.006, { color: 0x6b7280, metalness: 0.6, roughness: 0.3 }, -0.11, P + 0.012, -0.08);
  K.flow('copy', 0x8fc0ff, [[[-0.18, P + 0.06, -0.38], [-0.04, P + 0.06, -0.38]], [[-0.18, P + 0.06, -0.24], [-0.04, P + 0.06, -0.24]], [[-0.11, P + 0.04, -0.08], [-0.18, P + 0.06, -0.24]], [[-0.04, P + 0.06, -0.38], [-0.18, P + 0.06, -0.24]]], { size: 0.008, gap: 0.03, speed: 0.5 });
  const RC = [0.3, -0.25]; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; amd('rt', RC[0] + Math.cos(a) * 0.14, RC[1] + Math.sin(a) * 0.14, 1.8); }
  K.flow('ring', 0xffb07a, [Array.from({ length: 25 }, (_, i) => { const a = i / 24 * Math.PI * 2; return [RC[0] + Math.cos(a) * 0.14, P + 0.06, RC[1] + Math.sin(a) * 0.14]; })], { size: 0.008, gap: 0.03, speed: 0.5 });
  K.rbox('rvs', 0.2, 0.12, 0.16, 0.014, { color: 0x2a2e34, metalness: 0.6, roughness: 0.3 }, 0.75, P + 0.06, -0.25);
  L.screen('rvs', (c, W, H) => { c.font = F(700, 22); c.fillStyle = '#9aa4b2'; [['stress', 0.95, '#ff8a8a'], ['memory', 1, '#7bd389'], ['PCIe', 1, '#7bd389']].forEach(([t, v, col], i) => { const y = 24 + i * 46; c.fillStyle = '#e8edf2'; c.fillText(t, 14, y + 22); L.rr(c, 130, y, 340 * v, 26, 8, col); }); }, 0.3, 0.17, 0.75, P, 0.1, null, { stand: 0.06, ry: -0.3 });
  K.cyl('rvs', 0.06, 0.02, { color: 0x7bd389, emissive: 0x7bd389, emissiveIntensity: 0.5, roughness: 0.4 }, 0.75, P + 0.13, -0.25, null, null, null, 32);
  C('tune', 'host settings first', '#7bd389', -0.7, P + 0.33, 0.2);
  C('tb', 'TransferBench · copy speed', '#8fc0ff', -0.11, P + 0.13, -0.5);
  C('rt', 'rccl-tests · collectives', '#ffb07a', 0.3, P + 0.13, -0.48);
  C('rvs', 'RVS · then into service', '#7bd389', 0.75, P + 0.35, 0.1);
  K.pin('tune', [-1.0, P + 0.06, 0.3]); K.pin('tb', [-0.3, P + 0.06, -0.5]); K.pin('rt', [0.5, P + 0.06, -0.42]); K.pin('rvs', [0.95, P + 0.06, -0.15]);
  K.cam('home', [0.0, 1.3, 2.0], [0, 0.06, -0.05], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.0], [0, 0.03, -0.05], { k: 1.1 });
  cams(['tune'], 1.3); cams(['tb'], 1.5); cams(['rt'], 1.5); cams(['rvs'], 1.2);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
