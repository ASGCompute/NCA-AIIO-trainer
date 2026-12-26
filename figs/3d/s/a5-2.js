// NCA-AMAD 5.2 · How LLMs work: a sentence split into token blocks, each lifted into a latent cloud of vectors, attention arcs linking every
// token to the others, a context-window frame around them, the next token being predicted at the end, and a hallucination flag.
FIG3D.def('a5-2', (K) => {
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
  const words = ['The', 'GPU', 'reads', 'the', 'KV', 'cache'];
  words.forEach((t, i) => { const x = -0.75 + i * 0.22; K.rbox('tok', 0.18, 0.08, 0.1, 0.01, { color: 0xe8edf2, roughness: 0.5 }, x, P + 0.04, 0.35); T('tok', t, '#101418', 0.16, 0.06, x, P + 0.04, 0.404, '#e8edf2'); });
  K.rbox('gen', 0.18, 0.08, 0.1, 0.01, { color: 0x76b900, roughness: 0.5, transparent: true, opacity: 0.6 }, 0.57, P + 0.04, 0.35); T('gen', '?', '#101418', 0.16, 0.06, 0.57, P + 0.04, 0.404, '#a6e05a');
  K.box('ctx', 1.6, 0.004, 0.18, { color: 0x5fb3ff, transparent: true, opacity: 0.18 }, -0.1, P + 0.002, 0.35);
  for (const x of [-0.9, 0.7]) K.rbox('ctx', 0.012, 0.12, 0.2, 0.004, { color: 0x5fb3ff, emissive: 0x5fb3ff, emissiveIntensity: 0.4 }, x, P + 0.06, 0.35);
  K.flow('tok', 0xe8edf2, words.map((t, i) => [[-0.75 + i * 0.22, P + 0.06, 0.32], [-0.75 + i * 0.22, P + 0.3, 0.0]]), { size: 0.009, gap: 0.05, speed: 0.3 });
  // latent cloud
  const pts = words.map((t, i) => [-0.4 + (i % 3) * 0.3 + (i > 2 ? 0.1 : 0), P + 0.32 + (i % 2) * 0.12, -0.2 + Math.floor(i / 3) * 0.12]);
  pts.forEach((p, i) => K.sphere('emb', 0.025, { color: [0x5fb3ff, 0xff8a3d, 0x7bd389, 0x5fb3ff, 0xc3a6ff, 0xc3a6ff][i], emissive: 0x111111 }, ...p));
  for (let i = 0; i < 18; i++) K.sphere('emb', 0.008, { color: 0x6b7178 }, -0.6 + (i * 0.37) % 1.2, P + 0.25 + (i * 0.13) % 0.3, -0.35 + (i * 0.21) % 0.35);
  K.flow('emb', 0x8fc0ff, [arc([-0.75, P + 0.08, 0.35], pts[0], 0.1), arc([-0.09, P + 0.08, 0.35], pts[3], 0.1)], { size: 0.009, gap: 0.05, speed: 0.3 });
  const att = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) if ((i + j) % 2) att.push(arc(pts[i], pts[j], 0.06, 10));
  att.forEach((p) => wire('att', p, 0xffd23a)); K.flow('att', 0xffe07a, att.slice(0, 6), { size: 0.007, gap: 0.05, speed: 0.3 });
  K.flow('gen', 0xa6e05a, [arc(pts[5], [0.57, P + 0.08, 0.35], 0.1)], { size: 0.011, gap: 0.05, speed: 0.3 });
  K.cyl('hal', 0.006, 0.26, 'steel', 1.0, P + 0.13, 0.1, null, null, null, 8); K.box('hal', 0.12, 0.07, 0.004, { color: 0xff6a6a, roughness: 0.5 }, 1.06, P + 0.22, 0.1);
  C('tok', 'tokens', '#e8edf2', -0.75, P + 0.16, 0.42);
  C('emb', 'latent space · close = similar', '#8fc0ff', -0.1, P + 0.6, -0.15);
  C('att', 'self-attention', '#ffe07a', 0.3, P + 0.52, -0.25);
  C('ctx', 'context window · input + output', '#8fc0ff', -0.1, P + 0.02, 0.5);
  C('gen', 'next token from all before', '#a6e05a', 0.57, P + 0.18, 0.42);
  C('hal', 'likely ≠ true', '#ff8a8a', 1.0, P + 0.36, 0.1);
  K.pin('tok', [-0.95, P + 0.06, 0.45]); K.pin('emb', [-0.55, P + 0.3, -0.05]); K.pin('att', [0.42, P + 0.4, -0.1]); K.pin('ctx', [-1.0, P + 0.04, 0.5]); K.pin('gen', [0.75, P + 0.06, 0.45]); K.pin('hal', [1.15, P + 0.06, 0.25]);
  K.cam('home', [0.0, 1.2, 2.2], [0, 0.2, 0.05], { k: 0.95 }); K.cam('poster', [0.05, 1.2, 2.15], [0, 0.02, 0.05], { k: 1.12 });
  cams(['tok'], 1.7); cams(['emb'], 1.4); cams(['att'], 1.4); cams(['gen'], 2.4); cams(['ctx'], 1.2); cams(['hal'], 2.2);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
