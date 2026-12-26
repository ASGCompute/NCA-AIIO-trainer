// NCA-AMAD 2.3 · ETL and data pipelines: a stack of batch files and a Kafka stream (a pipe of events) feed three ETL stages
// (extract, transform, load) on a GPU server marked RAPIDS, which loads a lakehouse; a side branch chunks documents, embeds and indexes them.
FIG3D.def('a2-3', (K) => {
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
  for (let i = 0; i < 4; i++) sheet('src', -1.05 + i * 0.01, -0.3 + i * 0.01, i === 3 ? 0x5fb3ff : 0xe8edf2, 0.2, P + i * 0.02);
  K.cyl('src', 0.03, 0.5, { color: 0x3a3f46, metalness: 0.7, roughness: 0.3 }, -0.85, P + 0.08, 0.25, null, 'x', null, 20);
  const st = [-0.6, -0.15, 0.3]; ['extract', 'transform', 'load'].forEach((t, i) => L.service('etl', t, [0x5fb3ff, 0xffd23a, 0x7bd389][i], st[i], P, -0.05, null, { w: 0.24, h: 0.14, d: 0.2 }));
  L.gpuServer('gpu', -0.15, P, -0.45, { u: 3, w: 0.36, d: 0.3 }); K.rbox('gpu', 0.12, 0.012, 0.03, 0.004, { color: 0x76b900, emissive: 0x76b900, emissiveIntensity: 0.6 }, -0.15, P + 0.1, -0.29);
  const bt = arc([-0.95, P + 0.1, -0.25], [-0.72, P + 0.08, -0.05], 0.08); K.flow('batch', 0x8fc0ff, [bt], { size: 0.011, gap: 0.05, speed: 0.3 });
  K.flow('stream', 0xffb07a, [[[-1.1, P + 0.08, 0.25], [-0.6, P + 0.08, 0.25], [-0.6, P + 0.08, 0.06]]], { size: 0.012, gap: 0.03, speed: 0.6 });
  const g = [[-0.48, P + 0.08, -0.05], [-0.27, P + 0.08, -0.05], [-0.03, P + 0.08, -0.05], [0.18, P + 0.08, -0.05]]; K.flow('gpu', 0xa6e05a, [g, [[-0.15, P + 0.14, -0.32], [-0.15, P + 0.14, -0.15]]], { size: 0.011, gap: 0.04, speed: 0.4 });
  // lakehouse: wide disc stack with a roof
  disc('lake', 0.85, -0.1, 0.18, 3, 0x5fb3ff); const roof = new K.THREE.Mesh(new K.THREE.ConeGeometry(0.2, 0.1, 4), K.mat({ color: 0x3a3f46, metalness: 0.6, roughness: 0.4 }, 'lake')); roof.position.set(0.85, P + 0.23, -0.1); roof.rotation.y = Math.PI / 4; roof.userData.part = 'lake'; K.scene.add(roof);
  wire('lake', arc([0.42, P + 0.08, -0.05], [0.68, P + 0.1, -0.1], 0.05));
  // RAG branch: doc → chunks → vectors → index
  L.doc('rag', (c, W, H) => { c.fillStyle = '#2a2d31'; for (let i = 0; i < 7; i++) c.fillRect(14, 20 + i * 28, W - 28 - (i % 3) * 30, 10); }, 0.12, 0.15, 0.2, P, 0.5, null);
  for (let i = 0; i < 4; i++) K.rbox('rag', 0.05, 0.012, 0.06, 0.003, { color: 0xe8edf2 }, 0.42 + i * 0.065, P + 0.01, 0.5);
  for (let i = 0; i < 4; i++) K.rbox('rag', 0.012, 0.06, 0.012, 0.003, { color: 0xc3a6ff, emissive: 0x6a35e8, emissiveIntensity: 0.3 }, 0.72 + i * 0.03, P + 0.03, 0.5);
  disc('rag', 0.98, 0.5, 0.08, 2, 0xc3a6ff);
  K.flow('rag', 0xd6c4ff, [[[0.28, P + 0.06, 0.5], [0.95, P + 0.06, 0.5]]], { size: 0.01, gap: 0.04, speed: 0.35 });
  C('src', 'batch files · Kafka stream', '#8fc0ff', -0.95, P + 0.3, 0.0);
  C('etl', 'extract → transform → load', '#ffe07a', -0.15, P + 0.32, 0.05);
  C('gpu', 'RAPIDS · Spark & cudf.pandas on GPU', '#a6e05a', -0.15, P + 0.26, -0.5);
  C('lake', 'lakehouse', '#8fc0ff', 0.85, P + 0.38, -0.1);
  C('rag', 'chunk → embed → index', '#d6c4ff', 0.62, P + 0.18, 0.55);
  K.pin('src', [-1.1, P + 0.06, -0.05]); K.pin('etl', [-0.15, P + 0.06, 0.15]); K.pin('gpu', [0.1, P + 0.06, -0.35]); K.pin('lake', [1.08, P + 0.06, -0.0]); K.pin('rag', [0.2, P + 0.06, 0.68]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.15, 0.0], { k: 1.05 }); K.cam('poster', [0.1, 1.3, 2.15], [0, 0.15, 0.0], { k: 0.95 });
  cams(['src'], 1.6); cams(['etl'], 1.4); cams(['gpu'], 2.0); cams(['lake'], 1.6); cams(['rag'], 1.4);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
