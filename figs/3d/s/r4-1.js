// ROCM-CA 4.1 · Kernels and launch: a grid of blocks laid out as tiles on the plinth (enough blocks to cover N), one block lifted and opened
// into 4 wavefronts of 64 lanes (256 threads), and one thread highlighted with its index i = blockIdx.x * blockDim.x + threadIdx.x and the
// i < N guard that switches off the extra threads in the last block.
FIG3D.def('r4-1', (K) => {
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
  const NB = 8; for (let b = 0; b < NB; b++) { const x = -0.9 + b * 0.16; K.rbox('grid', 0.14, 0.03, 0.2, 0.008, { color: b === 2 ? 0xffd23a : b === NB - 1 ? 0x6b7178 : 0x3a4250, roughness: 0.4 }, x, P + 0.015, -0.35); T('grid', 'block ' + b, b === 2 ? '#101418' : '#c7cdd6', 0.12, 0.035, x, P + 0.035, -0.248, b === 2 ? '#ffd23a' : '#24272b'); }
  K.flow('grid', 0xe8edf2, [[[-0.95, P + 0.06, -0.47], [0.3, P + 0.06, -0.47]]], { size: 0.009, gap: 0.04, speed: 0.4 });
  K.rbox('blk', 0.9, 0.02, 0.36, 0.008, { color: 0x24272b, metalness: 0.5 }, -0.2, P + 0.13, 0.12);
  wire('blk', [[-0.58, P + 0.03, -0.25], [-0.6, P + 0.12, -0.05]], 0xffd23a); wire('blk', [[-0.5, P + 0.03, -0.25], [0.22, P + 0.12, -0.05]], 0xffd23a);
  K.flow('blk', 0xffe07a, [arc([-0.58, P + 0.05, -0.25], [-0.4, P + 0.15, -0.0], 0.1)], { size: 0.009, gap: 0.04, speed: 0.3 });
  for (let w = 0; w < 4; w++) { const l = []; for (let i = 0; i < 64; i++) l.push([-0.6 + (i % 32) * 0.026, P + 0.15, 0.0 + w * 0.08 + Math.floor(i / 32) * 0.03]); K.inst('wave', 0.02, 0.012, 0.022, { color: w === 1 ? 0xffd23a : 0x8a929c, roughness: 0.4, emissive: w === 1 ? 0xffd23a : 0x000000, emissiveIntensity: 0.3 }, l); }
  K.flow('wave', 0xffe07a, [[[-0.62, P + 0.18, 0.09], [0.22, P + 0.18, 0.09]]], { size: 0.008, gap: 0.03, speed: 0.5 });
  K.rbox('th', 0.026, 0.05, 0.026, 0.006, { color: A, emissive: A, emissiveIntensity: 0.5 }, -0.34, P + 0.17, 0.11);
  L.screen('th', (c, W, H) => { c.font = '600 20px monospace'; c.fillStyle = '#e8edf2'; c.fillText('i = blockIdx.x * blockDim.x', 14, 40); c.fillText('    + threadIdx.x;', 14, 72); c.fillStyle = '#ffd23a'; c.fillText('if (i < N) out[i] = …', 14, 116); c.fillStyle = '#9aa4b2'; c.fillText('blocks = (N + 255) / 256', 14, 156); }, 0.36, 0.2, 0.65, P, 0.15, null, { stand: 0.06, ry: -0.35 });
  K.flow('th', 0xff8a8a, [arc([-0.34, P + 0.2, 0.11], [0.5, P + 0.2, 0.15], 0.12)], { size: 0.009, gap: 0.04, speed: 0.35 });
  C('grid', 'grid · enough blocks to cover N', '#e8edf2', -0.3, P + 0.15, -0.35);
  C('blk', 'block (workgroup) · 256 threads on one CU', '#ffe07a', -0.2, P + 0.03, 0.42);
  C('wave', '4 wavefronts × 64', '#ffe07a', 0.1, P + 0.26, 0.15);
  C('th', 'one thread = one element', '#ff8a8a', 0.65, P + 0.36, 0.15);
  K.pin('grid', [0.35, P + 0.06, -0.35]); K.pin('blk', [-0.7, P + 0.15, 0.3]); K.pin('wave', [0.3, P + 0.17, 0.2]); K.pin('th', [0.9, P + 0.06, 0.3]);
  K.cam('home', [0.0, 1.3, 2.1], [0, 0.1, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.1], [0, 0.02, 0.0], { k: 1.12 });
  cams(['grid'], 1.1); cams(['blk'], 1.2); cams(['wave'], 1.2); cams(['th'], 1.8);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
