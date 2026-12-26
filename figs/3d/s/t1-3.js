// NCA-AIIO 1.3 · AI, ML, DL and LLM as nested plinths: a wide AI disc with rule tiles, an ML disc with scattered data points and a fitted line,
// a DL disc with a stack of neural layers, an LLM glass cube on top; a RAG pair (document stack + vector store) feeds the LLM.
FIG3D.def('t1-3', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  const disc = (p, r, y, c) => { K.cyl(p, r, 0.05, { color: 0x14202d, roughness: 0.8 }, 0, y, 0, null, null, null, 64); K.cyl(p, r + 0.006, 0.01, { color: c, emissive: c, emissiveIntensity: 0.6 }, 0, y + 0.014, 0, null, null, null, 64); };
  disc('ai', 0.85, 0.025, 0x9aa4b2); disc('ml', 0.62, 0.075, 0x5fb3ff); disc('dl', 0.4, 0.125, 0x76b900);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.3; K.rbox('ai', 0.08, 0.02, 0.05, 0.005, { color: 0xc0c5cc, metalness: 0.5 }, Math.cos(a) * 0.74, 0.06, Math.sin(a) * 0.74); }
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = 0.5 + (i % 3) * 0.03; K.sphere('ml', 0.012, { color: 0x5fb3ff, emissive: 0x0a2040 }, Math.cos(a) * r, 0.115, Math.sin(a) * r); }
  for (let l = 0; l < 4; l++) for (let i = 0; i < 5; i++) K.sphere('dl', 0.012, { color: 0x76b900, emissive: 0x1a3000 }, -0.24 + l * 0.16, 0.17 + i * 0.0, -0.16 + i * 0.08);
  for (let l = 0; l < 3; l++) for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j += 2) K.tube('dl', [[-0.24 + l * 0.16, 0.17, -0.16 + i * 0.08], [-0.08 + l * 0.16, 0.17, -0.16 + j * 0.08]], 0.0015, { color: 0x4a8a1a }, null, { straight: true });
  K.rbox('llm', 0.22, 0.22, 0.22, 0.02, { color: 0xbfe0ff, transparent: true, opacity: 0.3, roughness: 0.05 }, 0, 0.32, 0.25);
  for (let i = 0; i < 4; i++) K.rbox('llm', 0.18, 0.01, 0.18, 0.003, { color: 0x8f7bff, emissive: 0x201a40 }, 0, 0.24 + i * 0.05, 0.25);
  // RAG
  for (let i = 0; i < 4; i++) K.rbox('rag', 0.14, 0.008, 0.18, 0.002, { color: 0xf5f3ec }, 0.62, 0.21 + i * 0.012, 0.5);
  K.cyl('rag', 0.06, 0.12, { color: 0x3fc1c9, metalness: 0.4 }, 0.62, 0.26, 0.25, null, null, null, 24);
  for (const y of [0.15, 0.18]) for (const z of [0.25, 0.5]) {} 
  K.cyl('rag', 0.004, 0.16, 'steel', 0.62, 0.1, 0.5, null, null, null, 6); K.cyl('rag', 0.004, 0.16, 'steel', 0.62, 0.12, 0.25, null, null, null, 6);
  K.flow('rag', 0x3fc1c9, [[[0.62, 0.27, 0.45], [0.62, 0.3, 0.3], [0.14, 0.33, 0.25]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  C('ai', 'AI · rules count too', '#c0c5cc', -0.55, 0.16, 0.6); C('ml', 'ML · learns from data', '#8fc0ff', -0.5, 0.25, 0.35); C('dl', 'DL · deep networks', '#a6e05a', -0.1, 0.27, -0.25);
  C('llm', 'LLM · transformer', '#c8bfff', 0, 0.5, 0.25); C('rag', 'RAG · docs → prompt', '#7ee0e6', 0.62, 0.4, 0.4);
  K.pin('ai', [-0.8, 0.08, 0.3]); K.pin('ml', [-0.6, 0.12, 0.1]); K.pin('dl', [-0.35, 0.18, 0.0]); K.pin('llm', [-0.15, 0.4, 0.3]); K.pin('rag', [0.75, 0.3, 0.6]);
  K.cam('home', [0.3, 1.3, 1.9], [0.0, 0.15, 0.1], { k: 1.0 });
  K.cam('poster', [0.3, 1.2, 1.8], [0.0, 0.15, 0.1], { k: 0.95 });
  K.cam('ai', [0.3, 1.3, 1.9], [0, 0, 0], { k: 1.0 }); K.cam('ml', [0.3, 1.2, 1.6], [0, 0, 0], { k: 1.1 }); K.cam('dl', [0.3, 1.0, 1.4], [0, 0, 0], { k: 1.3 });
  K.cam('llm', [0.3, 0.6, 1.3], [0, 0, 0], { k: 2.0 }); K.cam('rag', [0.5, 0.6, 1.3], [0, 0, 0], { k: 2.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
