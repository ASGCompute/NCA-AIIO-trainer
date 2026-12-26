// NCA-AMAD 1.4 · Guardrails: a request enters through an input gate, the LLM chip answers, tools run inside a glass sandbox,
// a risky action waits at a person's desk, and an output gate checks the answer before it leaves.
FIG3D.def('a1-4', (K) => {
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
  const gate = (p, x, col) => { for (const z of [-0.22, 0.22]) K.rbox(p, 0.04, 0.32, 0.04, 0.008, { color: 0x3a3f46, metalness: 0.7, roughness: 0.3 }, x, P + 0.16, z); const m = K.mat({ color: col, emissive: col, emissiveIntensity: 0.4 }, p); m.userData.keep = true; K.rbox(p, 0.06, 0.04, 0.5, 0.01, m, x, P + 0.33, 0); K.box(p, 0.004, 0.26, 0.4, { color: col, transparent: true, opacity: 0.18 }, x, P + 0.15, 0); };
  L.person('user', -1.05, P, 0.0, Math.PI / 2, 0x2f6fbf);
  gate('inrail', -0.6, 0x76b900); gate('outrail', 0.6, 0x76b900);
  chip('llm', 0, 0, 3.4);
  K.box('box', 0.36, 0.22, 0.3, { color: 0x9fd4ff, transparent: true, opacity: 0.2, roughness: 0.05 }, 0.0, P + 0.11, -0.62); L.service('box', null, 0xff8a3d, 0.0, P, -0.62, null, { w: 0.2, h: 0.12, d: 0.16 });
  L.person('hitl', 0.05, P, 0.7, Math.PI, 0xffd23a); K.rbox('hitl', 0.3, 0.02, 0.16, 0.004, { color: 0x6b4f2a, roughness: 0.6 }, 0.0, P + 0.15, 0.58); K.cyl('hitl', 0.008, 0.15, 'steel', 0.0, P + 0.075, 0.58, null, null, null, 8);
  const path = [[-1.0, P + 0.18, 0], [-0.6, P + 0.18, 0], [-0.15, P + 0.06, 0]]; K.flow('user', 0xffe07a, [path.slice(0, 2)], { size: 0.012, gap: 0.05, speed: 0.3 }); K.flow('inrail', 0xa6e05a, [path.slice(1)], { size: 0.012, gap: 0.05, speed: 0.3 });
  const bx = arc([0, P + 0.06, -0.12], [0, P + 0.12, -0.5], 0.1); K.flow('box', 0xff8a3d, [bx, bx.slice().reverse()], { size: 0.011, gap: 0.05, speed: 0.3 });
  const hl = arc([0.05, P + 0.06, 0.12], [0.0, P + 0.18, 0.55], 0.1); K.flow('hitl', 0xffd23a, [hl], { size: 0.011, gap: 0.05, speed: 0.3 });
  const op = [[0.15, P + 0.06, 0], [0.6, P + 0.18, 0], [1.1, P + 0.18, 0]]; K.flow('outrail', 0xa6e05a, [op], { size: 0.012, gap: 0.05, speed: 0.3 });
  C('user', 'request · user or document', '#ffe07a', -1.05, P + 0.45, 0.0);
  C('inrail', 'input rails · jailbreak, injection', '#a6e05a', -0.6, P + 0.44, 0.0);
  C('llm', 'LLM · dialog rails', '#e8edf2', 0, P + 0.16, 0.0);
  C('box', 'tool sandbox', '#9fd4ff', 0.0, P + 0.32, -0.62);
  C('hitl', 'human approves risky action', '#ffe07a', 0.38, P + 0.38, 0.7);
  C('outrail', 'output rails · safety, PII, facts', '#a6e05a', 0.6, P + 0.44, 0.0);
  K.pin('user', [-1.05, P + 0.06, 0.25]); K.pin('inrail', [-0.6, P + 0.06, 0.32]); K.pin('llm', [0.18, P + 0.04, 0.12]); K.pin('box', [0.25, P + 0.06, -0.5]); K.pin('hitl', [-0.2, P + 0.06, 0.8]); K.pin('outrail', [0.6, P + 0.06, 0.32]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.15, 0.0], { k: 0.95 }); K.cam('poster', [0.1, 1.3, 2.15], [0, 0.15, 0.0], { k: 0.95 });
  cams(['user', 'hitl'], 2.4); cams(['inrail', 'outrail'], 1.8); cams(['llm'], 3.0); cams(['box'], 3.0);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
