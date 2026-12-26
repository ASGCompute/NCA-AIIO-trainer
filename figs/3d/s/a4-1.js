// NCA-AMAD 4.1 · Prompt engineering: a prompt built from stacked slabs (system rules, few-shot example cards, the question) sliding into the
// LLM chip, a staircase of reasoning steps, a temperature dial, a JSON mold the answer is poured into, and a git line of prompt versions with tests.
FIG3D.def('a4-1', (K) => {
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
  const slab = (p, y, col, t) => { K.rbox(p, 0.36, 0.035, 0.26, 0.008, { color: col, roughness: 0.5 }, -0.75, P + y, 0.0); L.card(p, [[t, 46, '#e8edf2']], 0.2, 0.04, -0.75, P + y + 0.005, 0.135, null, { rx: 0 }); };
  slab('sys', 0.02, 0x3a5f8a, 'system: role, rules, format'); slab('few', 0.06, 0x3a6a3a, 'examples ×3'); slab('few', 0.1, 0x5a5f66, 'question');
  for (let i = 0; i < 3; i++) K.rbox('few', 0.08, 0.004, 0.1, 0.002, { color: 0xe8edf2 }, -0.85 + i * 0.1, P + 0.08, -0.05);
  chip('cot', 0, 0, 3.0);
  K.flow('build', 0xe8edf2, [[[-0.55, P + 0.06, 0.0], [-0.14, P + 0.04, 0.0]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  for (let i = 0; i < 4; i++) K.rbox('cot', 0.1, 0.03 + i * 0.035, 0.12, 0.006, { color: [0x5fb3ff, 0x7bd389, 0xffd23a, 0x76b900][i], roughness: 0.5 }, 0.22 + i * 0.1, P + (0.03 + i * 0.035) / 2, -0.35);
  K.flow('cot', 0xffe07a, [[[0.22, P + 0.06, -0.35], [0.32, P + 0.09, -0.35], [0.42, P + 0.13, -0.35], [0.52, P + 0.16, -0.35]]], { size: 0.01, gap: 0.04, speed: 0.3 });
  // temperature dial
  K.cyl('temp', 0.1, 0.03, { color: 0x2a2f36, metalness: 0.6, roughness: 0.4 }, -0.25, P + 0.015, 0.45, null, null, null, 40);
  K.cyl('temp', 0.04, 0.05, { color: 0xc0c5cc, metalness: 0.85, roughness: 0.3 }, -0.25, P + 0.055, 0.45, null, null, null, 24);
  K.rbox('temp', 0.01, 0.01, 0.07, 0.003, { color: 0x5fb3ff, emissive: 0x5fb3ff, emissiveIntensity: 0.6 }, -0.27, P + 0.083, 0.42);
  // JSON mold
  K.rbox('guided', 0.3, 0.06, 0.22, 0.01, { color: 0x3a3f46, metalness: 0.7, roughness: 0.3 }, 0.55, P + 0.03, 0.15);
  K.rbox('guided', 0.24, 0.01, 0.16, 0.004, { color: 0x76b900, emissive: 0x76b900, emissiveIntensity: 0.3 }, 0.55, P + 0.062, 0.15);
  L.card('guided', [['{ "id": 42, "ok": true }', 30, '#a6e05a']], 0.24, 0.05, 0.55, P + 0.1, 0.27);
  K.flow('json', 0xa6e05a, [arc([0.14, P + 0.05, 0.05], [0.45, P + 0.08, 0.15], 0.1)], { size: 0.011, gap: 0.04, speed: 0.35 });
  // versions: git line with 3 commits and test checks
  K.rbox('ver', 0.5, 0.008, 0.01, 0.003, { color: 0xe8edf2 }, 0.45, P + 0.01, 0.55);
  [0, 1, 2].forEach((i) => { K.cyl('ver', 0.025, 0.02, { color: [0x5fb3ff, 0x5fb3ff, 0x76b900][i], metalness: 0.3 }, 0.25 + i * 0.2, P + 0.012, 0.55, null, null, null, 24); L.card('ver', [['v' + (i + 1) + (i === 2 ? ' ✓ tests' : ''), 44, '#e8edf2']], i === 2 ? 0.14 : 0.06, 0.035, 0.25 + i * 0.2, P + 0.06, 0.55); });
  C('sys', 'system prompt · role, rules, format', '#8fc0ff', -0.75, P + 0.3, -0.05);
  C('few', 'few-shot examples', '#a6e05a', -0.75, P + 0.2, -0.15);
  C('cot', 'chain-of-thought · step by step', '#ffe07a', 0.37, P + 0.25, -0.35);
  C('temp', 'lower temperature → steadier', '#8fc0ff', -0.25, P + 0.15, 0.45);
  C('guided', 'guided decoding · JSON schema', '#a6e05a', 0.55, P + 0.22, 0.12);
  C('ver', 'versions + regression tests', '#e8edf2', 0.45, P + 0.14, 0.62);
  K.pin('sys', [-1.0, P + 0.03, 0.15]); K.pin('few', [-1.0, P + 0.1, -0.1]); K.pin('cot', [0.12, P + 0.06, -0.2]); K.pin('temp', [-0.45, P + 0.06, 0.5]); K.pin('guided', [0.78, P + 0.06, 0.05]); K.pin('ver', [0.1, P + 0.06, 0.68]);
  K.cam('home', [0.0, 1.3, 2.1], [0, 0.1, 0.05], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.05], [0, 0.1, 0.05], { k: 0.9 });
  cams(['sys', 'few'], 1.6); cams(['cot'], 1.6); cams(['temp'], 2.6); cams(['guided'], 2.0); cams(['ver'], 1.6);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
