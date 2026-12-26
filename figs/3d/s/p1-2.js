// ROCM-CP 1.2 · DDP, FSDP and memory: a stack of colored bytes for one parameter (2 weights, 2 gradients, 12 optimizer: master copy and two
// Adam moments ≈ 16); four GPUs under DDP each holding the full model tower; four GPUs under FSDP each holding a quarter, gathering a layer when
// needed; and activation checkpoints as a few kept slabs with recomputed ones drawn as outlines.
FIG3D.def('p1-2', (K) => {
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
  const seg = [[2, 0x5fb3ff], [2, 0xffb07a], [4, 0xc3a6ff], [4, 0x7bd389], [4, 0x7bd389]];
  let y = P; seg.forEach(([n, c]) => { for (let i = 0; i < n; i++) { K.rbox('bytes', 0.1, 0.02, 0.1, 0.004, { color: c, roughness: 0.4 }, -0.95, y + 0.012, -0.2); y += 0.024; } });
  T('bytes', 'weights 2 · grads 2 · Adam ~12', '#e8edf2', 0.34, 0.045, -0.95, P + 0.03, -0.1);
  const tower = (p, x, z, h, c) => { K.rbox(p, 0.1, h, 0.1, 0.008, { color: c, roughness: 0.4, transparent: true, opacity: 0.85 }, x, P + 0.035 + h / 2, z); };
  for (let i = 0; i < 4; i++) { const x = -0.55 + i * 0.16; amd('ddp', x, -0.3, 1.8); tower('ddp', x, -0.3, 0.32, 0x5fb3ff); }
  K.flow('sync', 0xffe07a, [[[-0.55, P + 0.38, -0.3], [-0.07, P + 0.38, -0.3]], [[-0.07, P + 0.4, -0.3], [-0.55, P + 0.4, -0.3]]], { size: 0.009, gap: 0.03, speed: 0.35 });
  for (let i = 0; i < 4; i++) { const x = 0.25 + i * 0.16; amd('fsdp', x, -0.3, 1.8); tower('fsdp', x, -0.3, 0.08, [0xff8a8a, 0xffb07a, 0xffe07a, 0x7bd389][i]); }
  K.rbox('fsdp', 0.58, 0.03, 0.06, 0.006, { color: 0xe8edf2, transparent: true, opacity: 0.6 }, 0.49, P + 0.24, -0.3);
  K.flow('gather', 0x8fc0ff, [0, 1, 2, 3].map((i) => [[0.25 + i * 0.16, P + 0.13, -0.3], [0.25 + i * 0.16, P + 0.23, -0.3]]), { size: 0.009, gap: 0.03, speed: 0.35 });
  for (let i = 0; i < 8; i++) { const kept = i % 3 === 0; const x = -0.3 + i * 0.09; if (kept) K.rbox('ckpt', 0.07, 0.07, 0.04, 0.006, { color: 0xffd23a, roughness: 0.4 }, x, P + 0.035, 0.35); else { K.rbox('ckpt', 0.07, 0.07, 0.04, 0.006, { color: 0xffd23a, transparent: true, opacity: 0.18 }, x, P + 0.035, 0.35); } }
  K.flow('re', 0xffe07a, [[[-0.3, P + 0.1, 0.35], [0.33, P + 0.1, 0.35]]], { size: 0.008, gap: 0.03, speed: 0.35 });
  C('bytes', '≈ 16 bytes / parameter', '#e8edf2', -0.95, P + 0.48, -0.2);
  C('ddp', 'DDP · full copy on every GPU', '#8fc0ff', -0.31, P + 0.5, -0.3);
  C('fsdp', 'FSDP / ZeRO-3 · each keeps a share', '#ffb07a', 0.49, P + 0.34, -0.3);
  C('ckpt', 'checkpointing · keep some, recompute the rest', '#ffe07a', 0.0, P + 0.03, 0.55);
  K.pin('bytes', [-1.1, P + 0.06, 0.0]); K.pin('ddp', [-0.7, P + 0.06, -0.1]); K.pin('fsdp', [0.85, P + 0.06, -0.15]); K.pin('ckpt', [0.45, P + 0.06, 0.4]);
  K.cam('home', [0.0, 1.2, 2.1], [0, 0.15, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.2, 2.1], [0, 0.08, 0.0], { k: 1.1 });
  cams(['bytes'], 2.0); cams(['ddp'], 1.3); cams(['fsdp'], 1.3); cams(['ckpt'], 1.3);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
