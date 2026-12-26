// NCA-AMAD 2.4 · Governance, lineage and privacy: a dataset crate with provenance tags, a PII mask stamping out names and cards,
// a lineage chain from dataset versions v1→v2→v3 to model versions, a fairness scale, and a jurisdiction border fence around a store.
FIG3D.def('a2-4', (K) => {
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
  K.rbox('prov', 0.26, 0.16, 0.2, 0.01, { color: 0x6b4f2a, roughness: 0.7 }, -0.95, P + 0.08, -0.2);
  [['source', 0x5fb3ff], ['license', 0x7bd389], ['sha256', 0xffd23a]].forEach(([t, c], i) => { K.rbox('prov', 0.08, 0.04, 0.004, 0.004, { color: c }, -1.03 + i * 0.08, P + 0.13, -0.098); });
  // PII mask: a doc with black bars
  L.doc('pii', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = '600 18px sans-serif'; c.fillText('Caller:', 12, 34); c.fillText('Phone:', 12, 84); c.fillText('Card:', 12, 134); c.fillText('Issue: late order', 12, 184); c.fillStyle = '#111'; c.fillRect(90, 18, 140, 22); c.fillRect(90, 68, 140, 22); c.fillRect(80, 118, 150, 22); }, 0.16, 0.18, -0.5, P, 0.25, null, { ry: 0.2 });
  const pf = arc([-0.85, P + 0.17, -0.12], [-0.52, P + 0.15, 0.2], 0.1); K.flow('pii', 0xe8edf2, [pf], { size: 0.011, gap: 0.05, speed: 0.3 });
  // lineage chain
  const LX = [-0.15, 0.1, 0.35];
  LX.forEach((x, i) => { disc('lineage', x, -0.25, 0.06, 2, 0x5fb3ff); L.card('lineage', [['data v' + (i + 1), 40, '#8fc0ff']], 0.12, 0.04, x, P + 0.17, -0.25); });
  chip('lineage', 0.7, -0.25, 2.0); L.card('lineage', [['model v7', 40, '#a6e05a']], 0.14, 0.04, 0.7, P + 0.08, -0.25);
  const ln = [[-0.15, P + 0.08, -0.18], [0.1, P + 0.08, -0.18], [0.35, P + 0.08, -0.18], [0.62, P + 0.04, -0.2]]; wire('lineage', ln, 0x5fb3ff); K.flow('lin', 0x8fc0ff, [ln], { size: 0.01, gap: 0.04, speed: 0.3 });
  // fairness scale (tilted)
  K.cyl('bias', 0.01, 0.24, 'steel', 0.2, P + 0.12, 0.35, null, null, null, 8); const beam = K.group(0.2, P + 0.24, 0.35); beam.rotation.z = 0.18; K.rbox('bias', 0.36, 0.012, 0.03, 0.004, { color: 0xc0c5cc, metalness: 0.85 }, 0, 0, 0, beam);
  for (let i = 0; i < 5; i++) L.person('bias', 0.04 + (i % 3) * 0.04, P, 0.42 + Math.floor(i / 3) * 0.05, 0, 0x2f6fbf, 0xe0b48f, null, 0.35); L.person('bias', 0.38, P, 0.42, 0, 0xff8a3d, 0x8d5a3b, null, 0.35);
  // sovereignty: a fenced area with a store
  disc('sov', 0.85, 0.35, 0.09, 2, 0x76b900); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; K.cyl('sov', 0.006, 0.12, 'steel', 0.85 + Math.cos(a) * 0.2, P + 0.06, 0.35 + Math.sin(a) * 0.2, null, null, null, 6); }
  K.cyl('sov', 0.2, 0.004, { color: 0xffd23a, transparent: true, opacity: 0.4 }, 0.85, P + 0.1, 0.35, null, null, null, 40);
  C('prov', 'provenance · source, license, checksum', '#e8edf2', -0.95, P + 0.28, -0.2);
  C('pii', 'mask PII · keep only what\'s needed', '#e8edf2', -0.5, P + 0.34, 0.25);
  C('lineage', 'lineage · dataset version ↔ model', '#8fc0ff', 0.25, P + 0.3, -0.3);
  C('bias', 'check bias', '#ffb07a', 0.2, P + 0.03, 0.62);
  C('sov', 'sovereignty · stays in jurisdiction', '#a6e05a', 0.85, P + 0.3, 0.35);
  K.pin('prov', [-1.1, P + 0.06, 0.0]); K.pin('pii', [-0.7, P + 0.06, 0.4]); K.pin('lineage', [0.1, P + 0.06, -0.05]); K.pin('bias', [-0.05, P + 0.06, 0.55]); K.pin('sov', [0.85, P + 0.06, 0.62]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.15, 0.0], { k: 0.95 }); K.cam('poster', [0.1, 1.3, 2.15], [0, 0.15, 0.0], { k: 0.95 });
  cams(['prov'], 2.0); cams(['pii'], 2.0); cams(['lineage'], 1.4); cams(['bias'], 2.0); cams(['sov'], 2.0);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
