// ROCM-CA 1.3 · Install and check: a compatibility-matrix sheet with ticks (GPU, distro, kernel); a user figure stepping into render and video
// group rings that open the /dev/kfd and /dev/dri doors; a terminal showing rocminfo and amd-smi; a server whose GPUs light up per
// HIP_VISIBLE_DEVICES; and a binary cartridge built for the wrong gfx target bouncing off the GPU.
FIG3D.def('r1-3', (K) => {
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
  L.doc('matrix', (c, W, H) => { c.fillStyle = '#111'; c.font = '800 19px sans-serif'; ['', 'GPU', 'distro', 'kernel'].forEach((t, i) => c.fillText(t, 10 + i * 60, 24)); for (let r = 0; r < 5; r++) { c.fillText(['MI300X', 'MI325X', 'MI355X', 'MI210', 'other'][r], 6, 54 + r * 32); for (let k = 0; k < 3; k++) { c.fillStyle = r < 3 ? '#1e8e3e' : (k ? '#c0392b' : '#1e8e3e'); c.fillText(r < 3 || !k ? '✓' : '✗', 82 + k * 60, 54 + r * 32); c.fillStyle = '#2a2d31'; } } }, 0.26, 0.24, -0.9, P, -0.3, null, { ry: 0.35, W: 256, H: 236 });
  L.person('groups', -0.5, P, 0.3, 0, 0x2f6fbf, 0xe0b48f, null, 0.9);
  [[0xff4b52, 'render'], [0x5fb3ff, 'video']].forEach(([c, t], i) => { K.cyl('groups', 0.12 + i * 0.04, 0.008, { color: c, emissive: c, emissiveIntensity: 0.4, transparent: true, opacity: 0.6 }, -0.5, P + 0.01 + i * 0.012, 0.3, null, null, null, 48); });
  for (const [x, t] of [[-0.18, '/dev/kfd'], [-0.02, '/dev/dri']]) { K.rbox('groups', 0.12, 0.16, 0.02, 0.006, { color: 0x3a3f46, metalness: 0.5 }, x, P + 0.08, 0.15); T('groups', t, '#e8edf2', 0.12, 0.035, x, P + 0.18, 0.162); }
  K.flow('dev', 0xffe07a, [arc([-0.45, P + 0.15, 0.3], [-0.18, P + 0.1, 0.17], 0.08), arc([-0.45, P + 0.15, 0.3], [-0.02, P + 0.1, 0.17], 0.1)], { size: 0.009, gap: 0.04, speed: 0.3 });
  L.screen('check', (c, W, H) => { c.font = '600 19px monospace'; c.fillStyle = '#7bd389'; c.fillText('$ rocminfo | grep gfx', 14, 32); c.fillStyle = '#e8edf2'; c.fillText('  Name: gfx942', 14, 62); c.fillStyle = '#7bd389'; c.fillText('$ amd-smi', 14, 100); c.fillStyle = '#e8edf2'; c.fillText('  GPU 0  42°C  12%  OK', 14, 130); c.fillText('  GPU 1  41°C   0%  OK', 14, 158); }, 0.36, 0.2, -0.2, P, -0.4, null, { stand: 0.06 });
  L.gpuServer('vis', 0.45, P, -0.3, { u: 3, w: 0.42, d: 0.3 });
  for (let i = 0; i < 8; i++) K.rbox('vis', 0.035, 0.012, 0.01, 0.003, { color: i < 2 ? 0x7bd389 : 0x3a3f46, emissive: i < 2 ? 0x7bd389 : 0x000000, emissiveIntensity: 0.6 }, 0.29 + i * 0.045, P + 0.145, -0.145);
  T('vis', 'HIP_VISIBLE_DEVICES=0,1', '#7bd389', 0.34, 0.045, 0.45, P + 0.24, -0.3);
  amd('gfx', 0.6, 0.3, 3.2);
  K.rbox('gfx', 0.16, 0.05, 0.08, 0.008, { color: 0xc0392b, roughness: 0.4 }, 0.25, P + 0.025, 0.4); T('gfx', 'built for gfx90a', '#ffd0d0', 0.15, 0.035, 0.25, P + 0.03, 0.442, '#c0392b');
  K.flow('bad', 0xff6a6a, [arc([0.33, P + 0.06, 0.38], [0.52, P + 0.08, 0.32], 0.08), arc([0.52, P + 0.08, 0.32], [0.4, P + 0.12, 0.5], 0.08)], { size: 0.01, gap: 0.04, speed: 0.3 });
  C('matrix', 'compatibility matrix', '#e8edf2', -0.9, P + 0.36, -0.3);
  C('groups', 'render + video groups', '#ff8a8a', -0.4, P + 0.03, 0.55);
  C('check', 'rocminfo · amd-smi', '#7bd389', -0.2, P + 0.36, -0.4);
  C('vis', 'which GPUs a job sees', '#7bd389', 0.45, P + 0.32, -0.3);
  C('gfx', 'wrong gfx → no code object', '#ff8a8a', 0.5, P + 0.03, 0.62);
  K.pin('matrix', [-1.1, P + 0.06, -0.1]); K.pin('groups', [-0.75, P + 0.06, 0.45]); K.pin('check', [-0.45, P + 0.06, -0.25]); K.pin('vis', [0.75, P + 0.06, -0.15]); K.pin('gfx', [0.85, P + 0.06, 0.4]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.1, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.02, 0.0], { k: 1.12 });
  cams(['matrix'], 1.8); cams(['groups'], 1.4); cams(['check'], 1.6); cams(['vis'], 1.6); cams(['gfx'], 1.6);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
