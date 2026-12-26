// ROCM-CA 1.4 · Containers and cloud: a host server with the amdgpu driver slab; a container crate on top reaching the GPU through /dev/kfd and
// /dev/dri; ready image crates (rocm/pytorch, rocm/vllm) arriving from a registry; a Kubernetes node with the GPU Operator badge and an
// amd.com/gpu request; and a cloud with an Instinct GPU for those without hardware.
FIG3D.def('r1-4', (K) => {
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
  L.gpuServer('host', -0.55, P, -0.15, { u: 4, w: 0.5, d: 0.4 });
  K.rbox('host', 0.5, 0.025, 0.4, 0.006, { color: 0x8e96a0, metalness: 0.6, roughness: 0.35 }, -0.55, P + 0.19, -0.15); T('host', 'amdgpu driver (host)', '#e8edf2', 0.3, 0.04, -0.55, P + 0.19, 0.055);
  K.rbox('run', 0.3, 0.12, 0.2, 0.01, { color: A, roughness: 0.4 }, -0.55, P + 0.265, -0.15); for (let i = 0; i < 6; i++) K.box('run', 0.004, 0.11, 0.202, { color: 0x9a1015 }, -0.68 + i * 0.052, P + 0.265, -0.15);
  T('run', 'container: ROCm libs + app', '#ffffff', 0.28, 0.04, -0.55, P + 0.265, -0.046, '#b5121b');
  K.flow('dev', 0xffe07a, [[[-0.62, P + 0.21, -0.1], [-0.62, P + 0.1, -0.1]], [[-0.48, P + 0.21, -0.1], [-0.48, P + 0.1, -0.1]]], { size: 0.01, gap: 0.03, speed: 0.35 });
  [['rocm/pytorch', 0xee4c2c], ['rocm/vllm', 0x5fb3ff]].forEach(([t, c], i) => { const x = -1.05, z = -0.3 + i * 0.25; K.rbox('img', 0.16, 0.08, 0.14, 0.008, { color: c, roughness: 0.45 }, x, P + 0.04, z); T('img', t, '#ffffff', 0.15, 0.035, x, P + 0.045, z + 0.072, '#' + c.toString(16).padStart(6, '0')); });
  K.flow('pull', 0xffb07a, [arc([-0.97, P + 0.09, -0.3], [-0.7, P + 0.3, -0.15], 0.12), arc([-0.97, P + 0.09, -0.05], [-0.7, P + 0.3, -0.12], 0.12)], { size: 0.01, gap: 0.04, speed: 0.3 });
  L.gpuServer('k8s', 0.25, P, 0.25, { u: 3, w: 0.42, d: 0.3 });
  K.cyl('k8s', 0.07, 0.008, { color: 0x326ce5, metalness: 0.4, emissive: 0x326ce5, emissiveIntensity: 0.3 }, 0.25, P + 0.14, 0.25, null, null, null, 7);
  T('k8s', 'GPU Operator', '#ffffff', 0.16, 0.04, 0.12, P + 0.07, 0.41, '#326ce5'); T('k8s', 'amd.com/gpu: 1', '#101418', 0.16, 0.04, 0.38, P + 0.07, 0.41, '#e8edf2');
  const cl = K.group(0.65, P + 0.38, -0.35); [[0, 0, 0.1], [0.1, 0.02, 0.08], [-0.1, 0.01, 0.08], [0.03, 0.07, 0.08]].forEach(([x, y, r]) => K.sphere('cloud', r, { color: 0xe8edf2, roughness: 0.6 }, x, y, 0, cl));
  amd('cloud', 0.65, -0.35, 3.0);
  K.flow('net', 0x8fc0ff, [[[0.65, P + 0.3, -0.35], [0.65, P + 0.05, -0.35]]], { size: 0.01, gap: 0.04, speed: 0.3 });
  C('host', 'driver stays on the host', '#e8edf2', -0.55, P + 0.03, 0.15);
  C('run', '--device=/dev/kfd --device=/dev/dri', '#ffe07a', -0.55, P + 0.42, -0.15);
  C('img', 'ready ROCm images', '#ffb07a', -1.05, P + 0.18, -0.17);
  C('k8s', 'Kubernetes · GPU Operator', '#8fc0ff', 0.25, P + 0.26, 0.25);
  C('cloud', 'no GPU? rent one in the cloud', '#e8edf2', 0.65, P + 0.56, -0.35);
  K.pin('host', [-0.85, P + 0.06, 0.15]); K.pin('run', [-0.3, P + 0.3, -0.05]); K.pin('img', [-1.15, P + 0.06, 0.1]); K.pin('k8s', [0.5, P + 0.06, 0.45]); K.pin('cloud', [0.9, P + 0.06, -0.2]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.15, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.05, 0.0], { k: 1.12 });
  cams(['host'], 1.6); cams(['run'], 2.0); cams(['img'], 1.8); cams(['k8s'], 1.8); cams(['cloud'], 1.8);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
