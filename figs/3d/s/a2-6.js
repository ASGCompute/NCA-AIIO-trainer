// NCA-AMAD 2.6 · The data flywheel: a ring of five stations: the app in production (big model), logs + ratings stored together,
// NeMo Curator (filter), NeMo Customizer (fine-tunes a smaller chip), NeMo Evaluator (compares) — and the smaller model goes back to the app.
FIG3D.def('a2-6', (K) => {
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
  const R = 0.78, A = [Math.PI / 2, Math.PI / 2 - 1.2566, Math.PI / 2 - 2.513, Math.PI / 2 - 3.77, Math.PI / 2 - 5.026];
  const pos = A.map((a) => [Math.cos(a) * R, -Math.sin(a) * R]);
  // app: a screen with a chat + big chip
  L.screen('app', (c, W, H) => { L.rr(c, 20, 20, 300, 50, 12, '#1d2a36'); c.fillStyle = '#e8edf2'; c.font = F(600, 22); c.fillText('Where is my order?', 34, 52); L.rr(c, 150, 90, 340, 50, 12, '#22331e'); c.fillStyle = '#a6e05a'; c.fillText('It ships today.  👍', 164, 122); }, 0.32, 0.18, pos[0][0], P, pos[0][1] - 0.05, null, { stand: 0.08 });
  chip('app', pos[0][0] + 0.25, pos[0][1], 2.6);
  // logs: disc stack with a star rating
  disc('logs', pos[1][0], pos[1][1], 0.1, 3, 0xffd23a);
  // curator: a funnel
  { const m = new K.THREE.Mesh(new K.THREE.CylinderGeometry(0.12, 0.03, 0.16, 32, 1, true), K.mat({ color: 0xc0c5cc, metalness: 0.85, roughness: 0.3, side: K.THREE.DoubleSide }, 'cur')); m.position.set(pos[2][0], P + 0.14, pos[2][1]); m.userData.part = 'cur'; K.scene.add(m); K.cyl('cur', 0.01, 0.06, 'steel', pos[2][0], P + 0.03, pos[2][1], null, null, null, 8); }
  // customizer: smaller chip on a press
  chip('cust', pos[3][0], pos[3][1], 1.6); K.rbox('cust', 0.2, 0.015, 0.16, 0.004, { color: 0x3a3f46, metalness: 0.7 }, pos[3][0], P + 0.16, pos[3][1]); for (const dx of [-0.08, 0.08]) K.cyl('cust', 0.008, 0.16, 'steel', pos[3][0] + dx, P + 0.08, pos[3][1], null, null, null, 8);
  // evaluator: two bars side by side
  [[0.16, 0x8a929c], [0.18, 0x76b900]].forEach(([h, c], i) => K.rbox('eval', 0.05, h, 0.05, 0.006, { color: c }, pos[4][0] - 0.04 + i * 0.08, P + h / 2, pos[4][1]));
  const seg = (i, j, n = 10) => { const o = []; const a0 = A[i], a1 = A[j] > A[i] ? A[j] - Math.PI * 2 : A[j]; for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0) * (k / n); o.push([Math.cos(a) * R, P + 0.08, -Math.sin(a) * R]); } return o; };
  ['app', 'logs', 'cur', 'cust', 'eval'].forEach((id, i) => { const p = seg(i, (i + 1) % 5); wire('ring', p, 0x3a3f46); K.flow(id, 0xa6e05a, [p], { size: 0.012, gap: 0.05, speed: 0.35 }); });
  C('app', 'app in production', '#e8edf2', pos[0][0], P + 0.36, pos[0][1] - 0.05);
  C('logs', 'request + answer + rating', '#ffe07a', pos[1][0], P + 0.26, pos[1][1]);
  C('cur', 'NeMo Curator · clean, dedup, PII', '#c7cdd6', pos[2][0], P + 0.32, pos[2][1]);
  C('cust', 'NeMo Customizer · smaller model', '#a6e05a', pos[3][0], P + 0.28, pos[3][1]);
  C('eval', 'NeMo Evaluator · same quality, lower cost?', '#a6e05a', pos[4][0], P + 0.3, pos[4][1]);
  ['app', 'logs', 'cur', 'cust', 'eval'].forEach((id, i) => K.pin(id, [pos[i][0] * 1.25, P + 0.06, pos[i][1] * 1.25 + 0.08]));
  K.cam('home', [0.0, 1.5, 2.1], [0, 0.1, 0.0], { k: 0.95 }); K.cam('poster', [0.1, 1.5, 2.05], [0, 0.1, 0.0], { k: 0.95 });
  cams(['app'], 1.4); cams(['logs', 'cur', 'cust', 'eval'], 2.2);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
