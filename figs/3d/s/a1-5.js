// NCA-AMAD 1.5 · Evaluating agents: a rack of test-task cards feeds the agent; a metrics board (success, tool accuracy, steps,
// latency, cost), a trace timeline of spans with one red failing span, an LLM judge with a rubric, and a profiler screen.
FIG3D.def('a1-5', (K) => {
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
  for (let i = 0; i < 5; i++) sheet('bench', -1.0 + i * 0.012, -0.05 + i * 0.012, i === 4 ? 0x76b900 : 0xe8edf2, 0.3, P + i * 0.02);
  L.agent('bench', -0.5, P, 0.0, null, 0x76b900, 0.08);
  const rn = arc([-0.9, P + 0.12, -0.02], [-0.58, P + 0.12, 0.0], 0.08); K.flow('runs', 0xa6e05a, [rn], { size: 0.012, gap: 0.05, speed: 0.3 });
  L.screen('metrics', (c, W, H) => { c.font = F(700, 24); c.fillStyle = '#9aa4b2'; c.fillText('Agent metrics', 20, 36);
    [['task success', '#7bd389', 0.8], ['tool-call accuracy', '#5fb3ff', 0.7], ['steps', '#ffd23a', 0.45], ['latency', '#ff9a4d', 0.55], ['cost', '#ff7a7a', 0.6]].forEach(([t, col, v], i) => { const y = 62 + i * 42; c.fillStyle = '#c7cdd6'; c.font = F(600, 20); c.fillText(t, 20, y + 18); L.rr(c, 230, y, 260, 22, 8, '#1c232c'); L.rr(c, 230, y, 260 * v, 22, 8, col); }); }, 0.42, 0.28, -0.05, P, -0.45, null, { stand: 0.1 });
  // trace timeline: spans on a rail, one red
  K.rbox('trace', 0.6, 0.01, 0.06, 0.004, { color: 0x2a2f36, metalness: 0.5 }, 0.0, P + 0.02, 0.45);
  [[0.0, 0.12, 0x5fb3ff], [0.13, 0.08, 0xff8a3d], [0.22, 0.16, 0x7bd389], [0.39, 0.06, 0xff3b3b], [0.46, 0.12, 0x5fb3ff]].forEach(([s, w, c], i) => K.rbox('trace', w, 0.03, 0.05, 0.006, { color: c, roughness: 0.45, emissive: c === 0xff3b3b ? c : 0x000000, emissiveIntensity: 0.5 }, -0.3 + s + w / 2, P + 0.04 + (i % 2) * 0.035, 0.45));
  const tr = arc([-0.45, P + 0.1, 0.08], [-0.3, P + 0.08, 0.42], 0.06); K.flow('trace', 0x8fc0ff, [tr], { size: 0.01, gap: 0.05, speed: 0.3 });
  // LLM judge: agent with a gavel-like block and a rubric sheet
  L.agent('judge', 0.62, P, -0.2, null, 0xffd23a, 0.07); L.doc('judge', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = F(800, 24); c.fillText('RUBRIC', 14, 32); c.font = F(600, 18); ['correct', 'grounded', 'helpful', 'safe'].forEach((t, i) => { c.fillText('☐ ' + t, 14, 66 + i * 30); }); }, 0.14, 0.18, 0.85, P, -0.1, null, { ry: -0.4 });
  // profiler (NeMo Agent Toolkit): flame bars on a screen
  L.screen('nat', (c, W, H) => { c.font = F(700, 22); c.fillStyle = '#9aa4b2'; c.fillText('profile', 18, 32); [[0, 470, '#3a5f8a'], [0, 120, '#5fb3ff'], [130, 300, '#ff9a4d'], [440, 30, '#7bd389']].forEach(([x, w, col], i) => { L.rr(c, 18 + x, 50 + i * 36, w, 28, 6, col); }); c.fillStyle = '#ff9a4d'; c.font = F(700, 20); c.fillText('slow tool: db.query', 150, 220); }, 0.34, 0.2, 0.75, P, 0.45, null, { stand: 0.08, ry: -0.5 });
  C('bench', 'benchmarks + own scenarios', '#a6e05a', -0.8, P + 0.3, 0.0);
  C('metrics', 'success · tool accuracy · steps · latency · cost', '#e8edf2', -0.05, P + 0.5, -0.45);
  C('trace', 'trace every step', '#8fc0ff', 0.0, P + 0.16, 0.5);
  C('judge', 'LLM-as-a-judge · rubric', '#ffe07a', 0.7, P + 0.36, -0.2);
  C('nat', 'NeMo Agent Toolkit · profile', '#ffb07a', 0.75, P + 0.42, 0.45);
  K.pin('bench', [-1.0, P + 0.06, 0.25]); K.pin('metrics', [-0.3, P + 0.06, -0.3]); K.pin('trace', [-0.4, P + 0.06, 0.55]); K.pin('judge', [0.45, P + 0.06, -0.05]); K.pin('nat', [1.0, P + 0.06, 0.5]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.15, 0.0], { k: 0.95 }); K.cam('poster', [0.1, 1.3, 2.15], [0, 0.15, 0.0], { k: 0.95 });
  cams(['bench'], 1.6); cams(['metrics'], 1.6); cams(['trace'], 2.6); cams(['judge'], 2.0); cams(['nat'], 1.8);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
