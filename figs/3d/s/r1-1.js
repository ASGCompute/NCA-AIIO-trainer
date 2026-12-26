// ROCM-CA 1.1 · How a GPU computes: a CPU package with a few large cores beside a GPU package carpeted with hundreds of small cores; a host box
// (CPU + RAM) launching a kernel onto the device (GPU + HBM); the kernel as a grid of blocks, one block split into 64-lane wavefronts;
// a PCIe link between them where copies crawl.
FIG3D.def('r1-1', (K) => {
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
  // CPU: 4 big cores
  K.rbox('cpu', 0.34, 0.012, 0.34, 0.006, { color: 0x1a2a20, roughness: 0.5 }, -0.75, P + 0.006, -0.3); K.rbox('cpu', 0.28, 0.01, 0.28, 0.004, { color: 0xb8bcc2, metalness: 0.85, roughness: 0.3 }, -0.75, P + 0.017, -0.3);
  for (const dx of [-0.065, 0.065]) for (const dz of [-0.065, 0.065]) K.rbox('cpu', 0.11, 0.03, 0.11, 0.01, { color: 0x4a7fd0, roughness: 0.35, emissive: 0x2a4f90, emissiveIntensity: 0.3 }, -0.75 + dx, P + 0.037, -0.3 + dz);
  // GPU: many small cores
  K.rbox('gpu', 0.5, 0.012, 0.4, 0.006, { color: 0x1a2a20, roughness: 0.5 }, 0.0, P + 0.006, -0.3); K.rbox('gpu', 0.44, 0.01, 0.34, 0.004, { color: 0x3a3c40, metalness: 0.6, roughness: 0.3 }, 0.0, P + 0.017, -0.3);
  const cores = []; for (let i = 0; i < 20; i++) for (let j = 0; j < 14; j++) cores.push([-0.2 + i * 0.021, P + 0.027, -0.437 + j * 0.021]);
  K.inst('gpu', 0.016, 0.012, 0.016, { color: A, roughness: 0.4, emissive: A, emissiveIntensity: 0.25 }, cores);
  K.flow('thr', 0xff8a8a, [0, 1, 2, 3, 4].map((i) => [[-0.2 + i * 0.1, P + 0.05, -0.46], [-0.2 + i * 0.1, P + 0.05, -0.15]]), { size: 0.007, gap: 0.02, speed: 0.4 });
  // host box with RAM, launching
  L.service('host', null, 0x4a7fd0, -0.75, P, 0.25, null, { w: 0.3, h: 0.14, d: 0.24 });
  for (let i = 0; i < 4; i++) K.rbox('host', 0.012, 0.06, 0.2, 0.003, { color: 0x1d6b3a, roughness: 0.5 }, -0.84 + i * 0.03, P + 0.17, 0.25);
  K.flow('launch', 0xffd23a, [arc([-0.6, P + 0.16, 0.2], [-0.05, P + 0.08, -0.12], 0.2)], { size: 0.012, gap: 0.04, speed: 0.35 });
  // grid of blocks → wavefronts
  for (let bx = 0; bx < 4; bx++) for (let bz = 0; bz < 2; bz++) K.rbox('grid', 0.11, 0.03, 0.09, 0.008, { color: bx === 0 && bz === 0 ? 0xffd23a : 0x5a6270, roughness: 0.4 }, 0.15 + bx * 0.13, P + 0.015, 0.2 + bz * 0.11);
  const lanes = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 16; i++) lanes.push([-0.2 + i * 0.022, P + 0.012 + r * 0.0, 0.5 + r * 0.03]);
  K.inst('grid', 0.016, 0.016, 0.016, { color: 0xffd23a, roughness: 0.4, emissive: 0xffd23a, emissiveIntensity: 0.3 }, lanes);
  T('grid', 'wavefront = 64 threads', '#ffe07a', 0.32, 0.045, -0.035, P + 0.03, 0.64);
  // PCIe link
  wire('pcie', [[-0.55, P + 0.02, -0.3], [-0.25, P + 0.02, -0.3]], 0x9aa4b2); wire('pcie', [[-0.55, P + 0.035, -0.3], [-0.25, P + 0.035, -0.3]], 0x9aa4b2);
  K.flow('copy', 0x8fc0ff, [[[-0.55, P + 0.05, -0.3], [-0.25, P + 0.05, -0.3]]], { size: 0.01, gap: 0.08, speed: 0.12 });
  C('cpu', 'CPU · few strong cores', '#8fc0ff', -0.75, P + 0.16, -0.3);
  C('gpu', 'GPU · thousands of threads', '#ff8a8a', 0.0, P + 0.16, -0.3);
  C('host', 'host: CPU + RAM', '#8fc0ff', -0.75, P + 0.03, 0.5);
  C('grid', 'grid → blocks → wavefronts', '#ffe07a', 0.35, P + 0.14, 0.25);
  C('pcie', 'PCIe copies are slow', '#8fc0ff', -0.4, P + 0.12, -0.5);
  K.pin('cpu', [-1.0, P + 0.06, -0.15]); K.pin('gpu', [0.3, P + 0.06, -0.1]); K.pin('host', [-1.0, P + 0.06, 0.4]); K.pin('grid', [0.75, P + 0.06, 0.35]); K.pin('pcie', [-0.4, P + 0.06, -0.45]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.1, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.02, 0.0], { k: 1.12 });
  cams(['cpu'], 2.0); cams(['gpu'], 1.6); cams(['host'], 2.0); cams(['grid'], 1.3); cams(['pcie'], 2.2);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
