// ROCM-CA 1.2 · The ROCm stack from the bottom up: an Instinct package on a board, then glass-and-metal slabs stacked above it: the amdgpu
// kernel driver (/dev/kfd, /dev/dri), the ROCr runtime (HSA), HIP, the libraries, and the frameworks on top. Calls travel down the stack.
FIG3D.def('r1-2', (K) => {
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
  L.plinth(0, 0, 1.1, P, A);
  amd('gpu', 0, 0, 5.5);
  const lay = [['drv', 'amdgpu driver · /dev/kfd · /dev/dri', '#8e96a0'], ['rocr', 'ROCr runtime (HSA)', '#c3a6ff'], ['hip', 'HIP · C++ API + kernels', '#ff4b52'], ['lib', 'rocBLAS · MIOpen · RCCL …', '#f2a65a'], ['fw', 'PyTorch · JAX · vLLM', '#ffd23a']];
  lay.forEach(([p, t, c], i) => {
    const y = P + 0.12 + i * 0.1, side = K.mat({ color: 0x1e2126, metalness: 0.7, roughness: 0.35 }, p);
    const tx = K.tex((g, W, H) => { g.fillStyle = '#16181c'; g.fillRect(0, 0, W, H); g.fillStyle = c; g.fillRect(0, 0, 18, H); g.fillStyle = '#f3f5f7'; g.font = '700 44px Inter, Arial, sans-serif'; g.textBaseline = 'middle'; g.fillText(t, 44, H / 2 + 2); }, 1024, 96);
    K.box(p, 0.8, 0.05, 0.3, [side, side, side, side, K.mat({ color: 0xffffff, roughness: 0.45, metalness: 0.2 }, p, { map: tx }), side], 0, y, 0);
    K.rbox(p, 0.802, 0.008, 0.02, 0.002, { color: new K.THREE.Color(c).getHex(), metalness: 0.3, roughness: 0.4, emissive: new K.THREE.Color(c).getHex(), emissiveIntensity: 0.25 }, 0, y + 0.022, 0.15);
    K.flow(p, new K.THREE.Color(c).getHex(), [[[0.3, y + 0.03, 0.0], [0.3, y - 0.07, 0.0]], [[-0.3, y + 0.03, 0.0], [-0.3, y - 0.07, 0.0]]], { size: 0.009, gap: 0.03, speed: 0.3 });
  });
  K.flow('gpu', 0xff8a8a, [[[0, P + 0.1, 0.0], [0, P + 0.03, 0.0]]], { size: 0.01, gap: 0.03, speed: 0.3 });
  K.pin('gpu', [0.35, P + 0.04, 0.2]); lay.forEach(([p], i) => K.pin(p, [0.45, P + 0.12 + i * 0.1, 0.15]));
  K.cam('home', [0.3, 0.9, 1.7], [0, 0.35, 0.0], { k: 0.95 }); K.cam('poster', [0.25, 0.9, 1.7], [0, 0.32, 0.0], { k: 1.0 });
  cams(['gpu'], 2.2, [0.2, 0.9, 1.2]); cams(['drv', 'rocr', 'hip', 'lib', 'fw'], 1.6, [0.2, 0.5, 1.3]);
  K.light({ r: 2.5, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
