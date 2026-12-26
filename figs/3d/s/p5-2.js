// ROCM-CP 5.2 · Partitions and GPU health: an amd-smi console; one big GPU package shown whole (SPX) and next to it the same package
// split into 8 glowing compute dies (CPX); HBM shown as one pool (NPS1) or four (NPS4); and an ECC counter rising, the node drained to a test bench.
FIG3D.def('p5-2', (K) => {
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
  L.screen('smi', (c, W, H) => { c.font = '600 18px monospace'; c.fillStyle = '#7bd389'; c.fillText('$ amd-smi metric', 12, 30); c.fillStyle = '#e8edf2'; c.fillText('power 720 W  temp 61 C', 12, 64); c.fillText('partition CPX · NPS4', 12, 96); c.fillText('fw ok · ECC 0', 12, 128); c.fillStyle = '#9aa4b2'; c.fillText('amd-smi topology', 12, 160); }, 0.38, 0.22, -0.8, P, 0.15, null, { stand: 0.06, ry: 0.4 });
  const pkg = (p, x, z, split) => { K.rbox(p, 0.36, 0.012, 0.36, 0.006, { color: 0x1f5130, roughness: 0.6 }, x, P + 0.006, z); for (let i = 0; i < 8; i++) { const cx = x - 0.105 + (i % 4) * 0.07, cz = z - 0.04 + Math.floor(i / 4) * 0.08; K.rbox(p, 0.06, split ? 0.03 : 0.018, 0.07, 0.004, { color: split ? [0xff8a8a, 0xffb07a, 0xffd23a, 0x7bd389, 0x8fc0ff, 0xc3a6ff, 0xff8ad8, 0x5fb3ff][i] : 0x6b7280, metalness: split ? 0.1 : 0.6, roughness: 0.35, emissive: split ? [0xff8a8a, 0xffb07a, 0xffd23a, 0x7bd389, 0x8fc0ff, 0xc3a6ff, 0xff8ad8, 0x5fb3ff][i] : 0, emissiveIntensity: split ? 0.25 : 0 }, cx, P + 0.025, cz); } };
  pkg('spx', -0.25, -0.3, false); pkg('spx', 0.2, -0.3, true);
  T('spx', 'SPX · 1 GPU', '#e8edf2', 0.16, 0.035, -0.25, P + 0.03, -0.08); T('spx', 'CPX · 8 GPUs', '#ffe07a', 0.18, 0.035, 0.2, P + 0.03, -0.08);
  for (const s of [-1, 1]) { K.rbox('nps', 0.3, 0.025, 0.05, 0.006, { color: 0x5fb3ff, metalness: 0.4, roughness: 0.35 }, -0.25, P + 0.025, -0.3 + s * 0.15); for (let i = 0; i < 2; i++) K.rbox('nps', 0.14, 0.025, 0.05, 0.006, { color: [0x8fc0ff, 0xc3a6ff][i], metalness: 0.4, roughness: 0.35 }, 0.13 + i * 0.15, P + 0.025, -0.3 + s * 0.15); }
  T('nps', 'NPS1 · one pool', '#8fc0ff', 0.2, 0.035, -0.25, P + 0.03, -0.53); T('nps', 'NPS4 · four parts', '#c3a6ff', 0.22, 0.035, 0.2, P + 0.03, -0.53);
  L.screen('ecc', (c, W, H) => { c.font = F(700, 22); c.fillStyle = '#9aa4b2'; c.fillText('ECC errors / day', 14, 32); [3, 4, 6, 11, 19, 32].forEach((v, i) => { L.rr(c, 30 + i * 74, 170 - v * 4, 50, v * 4, 6, v > 10 ? '#ff6b6b' : '#7bd389'); }); }, 0.34, 0.2, 0.25, P, 0.3, null, { stand: 0.06, ry: -0.1 });
  L.gpuServer('ecc', 0.75, P, 0.3, { u: 2, w: 0.26, d: 0.2 }); K.rbox('ecc', 0.27, 0.01, 0.21, 0.004, { color: 0xff3b3b, emissive: 0xff3b3b, emissiveIntensity: 0.8 }, 0.75, P + 0.1, 0.3);
  K.flow('drain', 0xff8a8a, [arc([0.42, P + 0.12, 0.3], [0.62, P + 0.12, 0.3], 0.06)], { size: 0.009, gap: 0.03, speed: 0.35 });
  C('smi', 'amd-smi · the admin tool', '#7bd389', -0.8, P + 0.38, 0.15);
  C('spx', 'split one card into 8', '#ffe07a', -0.02, P + 0.15, -0.3);
  C('nps', 'HBM: NPS1 or NPS4', '#8fc0ff', -0.02, P + 0.03, -0.62);
  C('ecc', 'ECC rising → drain → RVS', '#ff8a8a', 0.55, P + 0.38, 0.3);
  K.pin('smi', [-1.05, P + 0.06, 0.3]); K.pin('spx', [0.42, P + 0.06, -0.3]); K.pin('nps', [-0.48, P + 0.06, -0.5]); K.pin('ecc', [0.95, P + 0.06, 0.45]);
  K.cam('home', [0.0, 1.35, 2.0], [0, 0.06, -0.05], { k: 0.95 }); K.cam('poster', [0.05, 1.35, 2.0], [0, 0.03, -0.05], { k: 1.1 });
  cams(['smi'], 1.4); cams(['spx'], 1.3); cams(['nps'], 1.4); cams(['ecc'], 1.4);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
