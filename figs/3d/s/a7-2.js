// NCA-AMAD 7.2 · Simulation and synthetic data: a simulated warehouse cell (shelves, boxes, a robot arm) under three swappable lights
// (domain randomization), a camera streaming frames into a stack of labelled images, a training chip learning from them, and the real world
// on the right with a gap arrow between simulation and reality.
FIG3D.def('a7-2', (K) => {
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
  L.plinth(0, 0, 1.3, P, 0x76b900);
  K.box('sim', 0.7, 0.004, 0.5, { color: 0x5fb3ff, transparent: true, opacity: 0.12 }, -0.55, P + 0.002, -0.1);
  for (const x of [-0.8, -0.3]) { for (let s = 0; s < 3; s++) K.rbox('sim', 0.18, 0.012, 0.12, 0.003, { color: 0x8a929c, metalness: 0.6 }, x, P + 0.05 + s * 0.09, -0.25); for (const dx of [-0.085, 0.085]) K.cyl('sim', 0.006, 0.26, 'steel', x + dx, P + 0.13, -0.25, null, null, null, 8); }
  [[0xc69a5b, -0.83, 0.07], [0xa77b45, -0.77, 0.16], [0xc69a5b, -0.33, 0.07], [0xd4ab6a, -0.27, 0.25]].forEach(([c, x, y]) => K.rbox('sim', 0.05, 0.04, 0.05, 0.004, { color: c, roughness: 0.8 }, x, P + y, -0.25));
  arm('sim', -0.55, 0.05, 1.0);
  [[0xffe0a0, -0.85], [0x9fd4ff, -0.55], [0xffa07a, -0.25]].forEach(([c, x]) => { K.cyl('rand', 0.04, 0.03, { color: c, emissive: c, emissiveIntensity: 0.8 }, x, P + 0.48, -0.05, null, null, 0.02, 20); K.cyl('rand', 0.003, 0.08, 'steel', x, P + 0.53, -0.05, null, null, null, 6); });
  T('rand', 'randomize light · texture · pose', '#ffe07a', 0.5, 0.055, -0.55, P + 0.62, -0.05);
  // camera + labelled frames
  K.rbox('synth', 0.08, 0.06, 0.1, 0.01, { color: 0x2a2e34, metalness: 0.6 }, -0.1, P + 0.28, 0.2); K.cyl('synth', 0.022, 0.04, { color: 0x111316 }, -0.16, P + 0.28, 0.17, null, 'x', null, 20);
  for (let i = 0; i < 5; i++) L.doc('lab', (c, W, H) => { c.fillStyle = '#3a4250'; c.fillRect(0, 0, W, H); c.fillStyle = '#c69a5b'; c.fillRect(60, 110, 60, 50); c.strokeStyle = '#7bd389'; c.lineWidth = 4; c.strokeRect(54, 104, 72, 62); c.fillStyle = '#7bd389'; c.font = '700 16px sans-serif'; c.fillText('box 0.98', 54, 96); }, 0.14, 0.11, 0.1 + i * 0.015, P + i * 0.012, 0.25, null, { flat: true });
  K.flow('frames', 0x8fc0ff, [arc([-0.08, P + 0.28, 0.2], [0.13, P + 0.12, 0.25], 0.06)], { size: 0.01, gap: 0.04, speed: 0.35 });
  chip('lab', 0.45, 0.25, 2.2);
  K.flow('learn', 0xa6e05a, [arc([0.22, P + 0.08, 0.25], [0.4, P + 0.06, 0.25], 0.06)], { size: 0.011, gap: 0.04, speed: 0.35 });
  // real world: a real-looking shelf + truck on the right
  K.rbox('gap', 0.24, 0.2, 0.18, 0.01, { color: 0x6b7178, roughness: 0.8 }, 0.75, P + 0.1, -0.3); K.rbox('gap', 0.06, 0.05, 0.06, 0.004, { color: 0xb08a50, roughness: 0.9 }, 0.72, P + 0.225, -0.3);
  K.flow('real', 0xff8a8a, [arc([-0.2, P + 0.3, -0.2], [0.6, P + 0.3, -0.3], 0.12)], { size: 0.012, gap: 0.05, speed: 0.3 });
  C('sim', 'Isaac Sim · physics + sensors', '#8fc0ff', -0.55, P + 0.36, -0.35);
  C('synth', 'frames come pre-labelled', '#8fc0ff', -0.1, P + 0.4, 0.3);
  C('lab', 'model learns from synthetic data', '#a6e05a', 0.45, P + 0.18, 0.4);
  C('gap', 'sim-to-real gap → test on real data', '#ff8a8a', 0.75, P + 0.36, -0.3);
  K.pin('sim', [-0.95, P + 0.06, 0.1]); K.pin('rand', [-1.0, P + 0.5, -0.05]); K.pin('synth', [-0.25, P + 0.06, 0.4]); K.pin('lab', [0.65, P + 0.06, 0.45]); K.pin('gap', [1.0, P + 0.06, -0.15]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.18, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.12, 0.0], { k: 1.3 });
  cams(['sim'], 1.4); cams(['rand'], 1.6); cams(['synth'], 2.4); cams(['lab'], 1.8); cams(['gap'], 2.2);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
