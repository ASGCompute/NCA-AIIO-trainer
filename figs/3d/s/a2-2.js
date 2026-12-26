// NCA-AMAD 2.2 · Data quality and labeling: rows on a conveyor pass a cleaning gate (duplicates and blanks drop out), a leaked
// "future" column glows red, a scale shows 199 grey vs 1 orange (imbalance), uncertain examples go to labelers, two labelers compare.
FIG3D.def('a2-2', (K) => {
  const L = K.L, F = L.F, P = 0.05;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z, null, o);
  const disc = (p, x, z, r, n, col, y0 = P) => { for (let i = 0; i < n; i++) K.cyl(p, r, 0.05, { color: i === n - 1 ? col : 0x3a3f46, metalness: 0.55, roughness: 0.35 }, x, y0 + 0.027 + i * 0.056, z, null, null, null, 40); };
  const arc = (a, b, h, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (b[2] - a[2]) * t]); } return o; };
  const wire = (p, pts, col = 0x9aa4b2) => K.tube(p, pts, 0.004, { color: col, roughness: 0.4 });
  const chip = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s);
  const sheet = (p, x, z, col, ry = 0, y0 = P) => { const G = K.group(x, y0, z); G.rotation.y = ry; for (let i = 0; i < 3; i++) K.rbox(p, 0.16, 0.006, 0.2, 0.002, { color: i === 2 ? col : 0xe8edf2, roughness: 0.7 }, i * 0.008, 0.004 + i * 0.008, -i * 0.006, G); return G; };
  const cams = (ids, k = 2.2, d = [0.1, 0.8, 1.2]) => ids.forEach((id) => K.cam(id, d, [0, 0, 0], { k }));
  L.plinth(0, 0, 1.3, P, 0x76b900);
  K.rbox('clean', 1.2, 0.02, 0.18, 0.006, { color: 0x2a2f36, metalness: 0.5 }, -0.4, P + 0.01, 0.35);
  for (let i = 0; i < 9; i++) { const x = -0.95 + i * 0.13, bad = i === 1 || i === 3; K.rbox('clean', 0.1, 0.03, 0.12, 0.004, { color: bad ? 0x6b7178 : 0xe8edf2, roughness: 0.6, transparent: bad, opacity: bad ? 0.5 : 1 }, x, P + 0.035, 0.35 + (bad ? 0.0 : 0)); }
  for (const z of [0.24, 0.46]) K.rbox('clean', 0.03, 0.22, 0.03, 0.006, { color: 0x3a3f46, metalness: 0.7 }, -0.45, P + 0.11, z); K.rbox('clean', 0.04, 0.03, 0.26, 0.006, { color: 0x76b900, emissive: 0x76b900, emissiveIntensity: 0.4 }, -0.45, P + 0.23, 0.35);
  K.flow('in', 0xe8edf2, [[[-1.0, P + 0.08, 0.35], [0.15, P + 0.08, 0.35]]], { size: 0.01, gap: 0.06, speed: 0.3 });
  // leak: a table with a red "future" column
  L.doc('leak', (c, W, H) => { c.strokeStyle = '#9aa4b2'; c.lineWidth = 2; for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(8, 30 + i * 32); c.lineTo(W - 8, 30 + i * 32); c.stroke(); } c.fillStyle = 'rgba(255,59,59,0.45)'; c.fillRect(W * 0.68, 20, W * 0.28, H - 40); c.fillStyle = '#2a2d31'; c.font = '700 16px sans-serif'; c.fillText('age', 14, 22); c.fillText('plan', 90, 22); c.fillStyle = '#c0392b'; c.fillText('closed_at', W * 0.69, 16); }, 0.22, 0.2, -0.75, P, -0.3, null, { ry: 0.3 });
  // imbalance: beam scale
  K.cyl('imb', 0.01, 0.25, 'steel', 0.15, P + 0.125, -0.35, null, null, null, 8); K.rbox('imb', 0.5, 0.012, 0.03, 0.004, { color: 0xc0c5cc, metalness: 0.85 }, 0.15, P + 0.25, -0.35);
  for (let i = 0; i < 12; i++) K.rbox('imb', 0.03, 0.03, 0.03, 0.004, { color: 0x8a929c }, -0.05 + (i % 4) * 0.035, P + 0.03 + Math.floor(i / 4) * 0.035, -0.35);
  K.rbox('imb', 0.03, 0.03, 0.03, 0.004, { color: 0xff6a13 }, 0.36, P + 0.03, -0.35);
  // labeling: two people at a desk, uncertain items flow to them
  K.rbox('label', 0.4, 0.02, 0.2, 0.004, { color: 0x6b4f2a, roughness: 0.6 }, 0.75, P + 0.14, 0.3); K.cyl('label', 0.008, 0.14, 'steel', 0.75, P + 0.07, 0.3, null, null, null, 8);
  L.person('iaa', 0.62, P, 0.48, Math.PI, 0x2f6fbf); L.person('iaa', 0.88, P, 0.48, Math.PI, 0xc3a6ff);
  for (let i = 0; i < 3; i++) K.rbox('label', 0.06, 0.01, 0.08, 0.003, { color: 0xffd23a }, 0.65 + i * 0.1, P + 0.155, 0.27);
  const lb = arc([0.15, P + 0.1, 0.35], [0.65, P + 0.18, 0.27], 0.12); K.flow('label', 0xffd23a, [lb], { size: 0.011, gap: 0.05, speed: 0.3 });
  C('clean', 'missing · duplicates · junk', '#a6e05a', -0.45, P + 0.32, 0.35);
  C('leak', 'leakage · a feature from the future', '#ff8a8a', -0.75, P + 0.36, -0.3);
  C('imb', 'imbalance · high accuracy, no fraud caught', '#ffb07a', 0.15, P + 0.36, -0.35);
  C('label', 'active learning · least certain first', '#ffe07a', 0.75, P + 0.3, 0.2);
  C('iaa', 'annotator agreement', '#d6c4ff', 0.75, P + 0.05, 0.68);
  K.pin('clean', [-0.75, P + 0.06, 0.55]); K.pin('leak', [-1.0, P + 0.06, -0.15]); K.pin('imb', [0.45, P + 0.06, -0.25]); K.pin('label', [1.05, P + 0.06, 0.2]); K.pin('iaa', [0.4, P + 0.06, 0.6]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.15, 0.0], { k: 0.95 }); K.cam('poster', [0.1, 1.3, 2.15], [0, 0.15, 0.0], { k: 0.95 });
  cams(['clean'], 1.4); cams(['leak'], 2.0); cams(['imb'], 1.8); cams(['label'], 1.6); cams(['iaa'], 2.0);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
