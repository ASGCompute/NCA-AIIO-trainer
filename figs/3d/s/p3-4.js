// ROCM-CP 3.4 · Benchmarks and goodput: requests as balls rolling toward two gates (TTFT and ITL); those passing both drop into a goodput
// bin, the rest fall aside; a concurrency sweep chart where throughput rises and latency bends past the SLO; a bench console with real lengths.
FIG3D.def('p3-4', (K) => {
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
  const gate = (x, t) => { for (const dz of [-0.12, 0.12]) K.rbox('slo', 0.025, 0.2, 0.025, 0.006, { color: 0xc0c5cc, metalness: 0.7, roughness: 0.3 }, x, P + 0.1, -0.3 + dz); K.rbox('slo', 0.03, 0.025, 0.27, 0.006, { color: 0xffd23a, roughness: 0.4 }, x, P + 0.2, -0.3); T('slo', t, '#ffe07a', 0.14, 0.035, x, P + 0.25, -0.3); };
  gate(-0.55, 'TTFT ≤ X'); gate(-0.15, 'ITL ≤ Y');
  for (let i = 0; i < 7; i++) K.sphere('slo', 0.025, { color: 0xe8edf2, roughness: 0.35 }, -0.95 + (i % 4) * 0.07, P + 0.025, -0.38 + Math.floor(i / 4) * 0.12);
  K.rbox('good', 0.22, 0.08, 0.2, 0.012, { color: 0x1f5130, roughness: 0.5 }, 0.22, P + 0.04, -0.3); for (let i = 0; i < 5; i++) K.sphere('good', 0.025, { color: 0x7bd389, roughness: 0.35 }, 0.15 + (i % 3) * 0.06, P + 0.1, -0.33 + Math.floor(i / 3) * 0.06);
  for (let i = 0; i < 2; i++) K.sphere('good', 0.025, { color: 0xff8a8a, roughness: 0.35 }, -0.4 + i * 0.4, P + 0.025, -0.08);
  K.flow('pass', 0xa6e05a, [[[-0.95, P + 0.06, -0.3], [-0.55, P + 0.06, -0.3], [-0.15, P + 0.06, -0.3], [0.2, P + 0.12, -0.3]]], { size: 0.01, gap: 0.05, speed: 0.4 });
  L.screen('sweep', (c, W, H) => { c.strokeStyle = '#3a3f46'; c.lineWidth = 2; c.beginPath(); c.moveTo(40, 20); c.lineTo(40, H - 40); c.lineTo(W - 20, H - 40); c.stroke(); c.font = F(600, 18); c.fillStyle = '#9aa4b2'; c.fillText('concurrency →', W - 170, H - 12); c.strokeStyle = '#7bd389'; c.lineWidth = 5; c.beginPath(); [[40, 200], [120, 140], [200, 100], [280, 80], [360, 72], [440, 70]].forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.strokeStyle = '#ff8a8a'; c.beginPath(); [[40, 210], [120, 205], [200, 195], [280, 175], [360, 120], [440, 40]].forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([8, 8]); c.strokeStyle = '#ffd23a'; c.lineWidth = 2; c.beginPath(); c.moveTo(40, 130); c.lineTo(W - 20, 130); c.stroke(); c.setLineDash([]); c.fillStyle = '#7bd389'; c.fillText('throughput', 60, 50); c.fillStyle = '#ff8a8a'; c.fillText('latency', 330, 40); c.fillStyle = '#ffd23a'; c.fillText('SLO', W - 70, 122); }, 0.5, 0.28, 0.5, P, -0.2, null, { stand: 0.07, ry: -0.3 });
  L.screen('real', (c, W, H) => { c.font = '600 20px monospace'; c.fillStyle = '#7bd389'; c.fillText('$ bench --dataset real', 14, 36); c.fillStyle = '#e8edf2'; c.fillText('warm-up: 50 requests', 14, 76); c.fillStyle = '#9aa4b2'; c.fillText('concurrency 1 2 4 … 128', 14, 116); }, 0.38, 0.18, -0.3, P, 0.35, null, { stand: 0.06, ry: 0.2 });
  C('slo', 'SLO · TTFT and ITL', '#ffe07a', -0.75, P + 0.03, -0.05);
  C('good', 'goodput = passed both', '#a6e05a', 0.25, P + 0.2, -0.3);
  C('sweep', 'concurrency sweep', '#e8edf2', 0.55, P + 0.45, -0.2);
  C('real', 'real lengths + warm-up', '#a6e05a', -0.3, P + 0.03, 0.55);
  K.pin('slo', [-1.0, P + 0.06, -0.15]); K.pin('good', [0.4, P + 0.06, -0.4]); K.pin('sweep', [0.85, P + 0.06, -0.05]); K.pin('real', [-0.6, P + 0.06, 0.45]);
  K.cam('home', [0.0, 1.3, 2.0], [0, 0.08, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.0], [0, 0.04, 0.0], { k: 1.1 });
  cams(['slo'], 1.3); cams(['good'], 1.8); cams(['sweep'], 1.3); cams(['real'], 1.4);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
