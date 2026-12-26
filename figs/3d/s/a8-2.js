// NCA-AMAD 8.2 · Observability in production: a latency histogram with the p99 tail highlighted, a request trace waterfall across services,
// a drift monitor comparing training and live input distributions, an SLO gauge with its error budget, DCGM GPU metrics from a server, and
// an alert bell routed to on-call.
FIG3D.def('a8-2', (K) => {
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
  const hist = [0.06, 0.16, 0.24, 0.18, 0.1, 0.06, 0.04, 0.03, 0.05];
  hist.forEach((h, i) => K.rbox('tail', 0.045, h, 0.08, 0.006, { color: i >= 7 ? 0xff6a6a : 0x5fb3ff, roughness: 0.4, emissive: i >= 7 ? 0x7a1010 : 0x000000 }, -1.0 + i * 0.05, P + h / 2, -0.35));
  K.rbox('tail', 0.006, 0.3, 0.09, 0.002, { color: 0xffd23a, emissive: 0xffd23a, emissiveIntensity: 0.6 }, -1.0 + 6.5 * 0.05, P + 0.15, -0.35);
  // trace waterfall: stacked bars in time
  [[0, 0.5, 0xc0c5cc], [0.03, 0.12, 0x5fb3ff], [0.15, 0.3, 0xff8a3d], [0.2, 0.08, 0xc3a6ff], [0.45, 0.04, 0x7bd389]].forEach(([s, w, c], i) => K.rbox('trace', w, 0.035, 0.05, 0.006, { color: c, roughness: 0.4 }, -0.25 + s + w / 2, P + 0.05 + (4 - i) * 0.045, -0.45));
  K.flow('req', 0xe8edf2, [[[-0.25, P + 0.26, -0.42], [0.25, P + 0.26, -0.42]]], { size: 0.008, gap: 0.04, speed: 0.4 });
  // drift: two distribution curves on a screen
  L.screen('drift', (c, W, H) => { const bell = (m, s, col) => { c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); for (let x = 0; x <= W; x += 4) { const t = (x - m) / s, y = H - 30 - Math.exp(-t * t / 2) * (H - 70); x ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }; bell(190, 60, '#5fb3ff'); bell(310, 70, '#ff9a4d'); c.font = F(700, 20); c.fillStyle = '#5fb3ff'; c.fillText('training', 20, 30); c.fillStyle = '#ff9a4d'; c.fillText('live', 400, 30); }, 0.3, 0.17, 0.55, P, -0.4, null, { stand: 0.08, ry: -0.35 });
  // SLO gauge
  const G = K.group(-0.75, P + 0.17, 0.35); for (let i = 0; i < 20; i++) { const a = Math.PI * (1 - i / 19); K.box('slo', 0.02, 0.05, 0.012, { color: i < 15 ? 0x7bd389 : i < 18 ? 0xffd23a : 0xff6a6a, roughness: 0.4 }, Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0, G, [0, 0, a - Math.PI / 2]); }
  K.rbox('slo', 0.26, 0.12, 0.03, 0.01, { color: 0x24272b, metalness: 0.5 }, -0.75, P + 0.06, 0.33);
  // DCGM: GPU server + metric bars
  L.gpuServer('dcgm', 0.0, P, 0.3, { u: 3, w: 0.4, d: 0.3 });
  [[0.9, 0x7bd389], [0.7, 0xff8a3d], [0.55, 0x5fb3ff]].forEach(([v, c], i) => K.rbox('dcgm', 0.04, 0.2 * v, 0.04, 0.006, { color: c, emissive: c, emissiveIntensity: 0.3 }, -0.07 + i * 0.07, P + 0.14 + 0.1 * v, 0.3));
  K.flow('gpu', 0x7bd389, [arc([0.15, P + 0.15, 0.3], [0.55, P + 0.15, 0.35], 0.1)], { size: 0.01, gap: 0.04, speed: 0.35 });
  // alert bell
  K.cyl('alert', 0.07, 0.1, { color: 0xffd23a, metalness: 0.6, roughness: 0.3 }, 0.65, P + 0.1, 0.35, null, null, 0.02, 32); K.sphere('alert', 0.015, { color: 0xffd23a, metalness: 0.6 }, 0.65, P + 0.04, 0.35); K.cyl('alert', 0.008, 0.05, 'steel', 0.65, P + 0.17, 0.35, null, null, null, 8);
  C('tail', 'p99 tail · not just the average', '#ff8a8a', -0.8, P + 0.38, -0.35);
  C('trace', 'trace · where time goes', '#e8edf2', 0.0, P + 0.36, -0.45);
  C('drift', 'drift · live ≠ training', '#ffb07a', 0.55, P + 0.38, -0.4);
  C('slo', 'SLO · error budget', '#a6e05a', -0.75, P + 0.38, 0.35);
  C('dcgm', 'DCGM · GPU util, memory, power', '#a6e05a', 0.0, P + 0.03, 0.55);
  C('alert', 'alert → on-call', '#ffe07a', 0.75, P + 0.28, 0.35);
  K.pin('tail', [-1.1, P + 0.06, -0.15]); K.pin('trace', [-0.3, P + 0.06, -0.25]); K.pin('drift', [0.9, P + 0.06, -0.2]); K.pin('slo', [-1.0, P + 0.06, 0.5]); K.pin('dcgm', [-0.25, P + 0.06, 0.5]); K.pin('alert', [0.95, P + 0.06, 0.45]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.15, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.02, 0.0], { k: 1.12 });
  cams(['tail'], 1.6); cams(['trace'], 1.6); cams(['drift'], 1.8); cams(['slo'], 2.0); cams(['dcgm'], 1.8); cams(['alert'], 3.0);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
