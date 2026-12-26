// NCA-AMAD 4.2 · RAG. Back lane (indexing, done ahead): a shelf of documents, chunk tiles, an embedding model box and a vector DB.
// Front lane (query): a user asks, the question is embedded, the DB returns top-k chunks, a reranker keeps the best, and the LLM answers.
FIG3D.def('a4-2', (K) => {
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
  const ZB = -0.35, ZF = 0.35;
  for (let i = 0; i < 5; i++) K.rbox('docs', 0.035, 0.16, 0.12, 0.004, { color: [0xe8edf2, 0x5fb3ff, 0xe8edf2, 0xffd23a, 0xe8edf2][i], roughness: 0.6 }, -1.05 + i * 0.04, P + 0.08, ZB);
  for (let i = 0; i < 6; i++) K.rbox('chunk', 0.06, 0.012, 0.07, 0.003, { color: 0xe8edf2, roughness: 0.6 }, -0.7 + (i % 3) * 0.07, P + 0.01 + Math.floor(i / 3) * 0.016, ZB + (i % 2) * 0.02);
  L.service('embed', null, 0xc3a6ff, -0.25, P, ZB, null, { w: 0.24, h: 0.14, d: 0.2 });
  disc('vdb', 0.3, -0.05, 0.13, 3, 0x76b900);
  const lane = [[-0.9, P + 0.08, ZB], [-0.75, P + 0.08, ZB], [-0.37, P + 0.08, ZB], [-0.13, P + 0.08, ZB], [0.18, P + 0.12, -0.12]];
  K.flow('docs', 0xe8edf2, [lane.slice(0, 2)], { size: 0.01, gap: 0.04, speed: 0.3 }); K.flow('chunk', 0xe8edf2, [lane.slice(1, 3)], { size: 0.01, gap: 0.04, speed: 0.3 });
  K.flow('embed', 0xd6c4ff, [lane.slice(2, 4)], { size: 0.01, gap: 0.04, speed: 0.3 }); K.flow('vdb', 0xa6e05a, [lane.slice(3)], { size: 0.01, gap: 0.04, speed: 0.3 });
  // query lane
  L.person('query', -0.95, P, ZF, Math.PI / 2, 0x2f6fbf);
  L.service('rerank', null, 0xffd23a, 0.5, P, ZF, null, { w: 0.22, h: 0.12, d: 0.18 });
  chip('llm', 0.9, ZF, 2.6);
  const q1 = [[-0.88, P + 0.22, ZF], [-0.3, P + 0.15, ZF], [-0.25, P + 0.12, ZB + 0.1]], q2 = arc([0.3, P + 0.15, 0.05], [0.45, P + 0.1, ZF - 0.08], 0.1);
  K.flow('query', 0xffe07a, [q1, arc([-0.2, P + 0.12, ZB + 0.1], [0.2, P + 0.15, -0.0], 0.1)], { size: 0.011, gap: 0.04, speed: 0.35 });
  K.flow('rerank', 0xffd23a, [q2], { size: 0.011, gap: 0.04, speed: 0.35 });
  K.flow('llm', 0xa6e05a, [[[0.6, P + 0.08, ZF], [0.78, P + 0.05, ZF]], [[1.02, P + 0.06, ZF], [1.15, P + 0.15, ZF + 0.1]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  C('docs', 'documents · PDFs, wiki, tickets', '#e8edf2', -0.95, P + 0.3, ZB);
  C('chunk', 'chunks with overlap', '#e8edf2', -0.63, P + 0.14, ZB - 0.02);
  C('embed', 'embedding model', '#d6c4ff', -0.25, P + 0.26, ZB);
  C('vdb', 'vector DB · top-k', '#a6e05a', 0.3, P + 0.28, -0.05);
  C('query', 'question', '#ffe07a', -0.95, P + 0.42, ZF);
  C('rerank', 'reranker · keep the best', '#ffe07a', 0.5, P + 0.24, ZF);
  C('llm', 'LLM answers from chunks, cites', '#a6e05a', 0.9, P + 0.14, ZF + 0.12);
  K.pin('docs', [-1.15, P + 0.06, ZB + 0.2]); K.pin('chunk', [-0.62, P + 0.04, ZB + 0.15]); K.pin('embed', [-0.05, P + 0.06, ZB + 0.12]); K.pin('vdb', [0.5, P + 0.06, -0.05]); K.pin('query', [-0.75, P + 0.06, ZF + 0.2]); K.pin('rerank', [0.35, P + 0.06, ZF + 0.18]); K.pin('llm', [1.1, P + 0.06, ZF - 0.1]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.1, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.1, 0.0], { k: 0.9 });
  cams(['docs', 'chunk'], 2.0); cams(['embed'], 2.2); cams(['vdb'], 2.0); cams(['query'], 1.8); cams(['rerank'], 2.2); cams(['llm'], 1.8);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, {}] };
});
