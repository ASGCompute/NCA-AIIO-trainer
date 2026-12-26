// NCA-AMAD 1.3 · Memory and multi-agent design. Left plinth: an agent with its context window (a long strip of message tiles, the
// oldest folded into a summary card) and a long-term memory store. Right plinth: an orchestrator handing work to three specialist
// agents on a step graph and merging their results.
FIG3D.def('a1-3', (K) => {
  const L = K.L, F = L.F, P = 0.05;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z, null, o);
  const disc = (p, x, z, r, n, col, y0 = P) => { for (let i = 0; i < n; i++) K.cyl(p, r, 0.05, { color: i === n - 1 ? col : 0x3a3f46, metalness: 0.55, roughness: 0.35 }, x, y0 + 0.027 + i * 0.056, z, null, null, null, 40); };
  const arc = (a, b, h, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (b[2] - a[2]) * t]); } return o; };
  const wire = (p, pts, col = 0x9aa4b2) => K.tube(p, pts, 0.004, { color: col, roughness: 0.4 });
  const chip = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s);
  const sheet = (p, x, z, col, ry = 0, y0 = P) => { const G = K.group(x, y0, z); G.rotation.y = ry; for (let i = 0; i < 3; i++) K.rbox(p, 0.16, 0.006, 0.2, 0.002, { color: i === 2 ? col : 0xe8edf2, roughness: 0.7 }, i * 0.008, 0.004 + i * 0.008, -i * 0.006, G); return G; };
  const cams = (ids, k = 2.2, d = [0.1, 0.8, 1.2]) => ids.forEach((id) => K.cam(id, d, [0, 0, 0], { k }));
  L.plinth(-0.6, 0, 0.62, P, 0x76b900); L.plinth(0.75, 0, 0.62, P, 0x76b900);
  L.agent('ctx', -0.85, P, 0.05, null, 0x76b900, 0.07);
  const tiles = 8; for (let i = 0; i < tiles; i++) K.rbox(i < 3 ? 'sum' : 'ctx', 0.06, 0.04, 0.012, 0.006, { color: i < 3 ? 0x6b7178 : i % 2 ? 0x5fb3ff : 0xe8edf2, roughness: 0.5 }, -0.95 + i * 0.075, P + 0.36, -0.2);
  K.rbox('sum', 0.12, 0.05, 0.014, 0.008, { color: 0xffd23a, roughness: 0.5 }, -0.88, P + 0.27, -0.2);
  K.rbox('ctx', 0.66, 0.01, 0.03, 0.004, { color: 0x2a2f36, metalness: 0.5 }, -0.69, P + 0.33, -0.2);
  disc('ltm', -0.35, 0.22, 0.11, 3, 0xc3a6ff);
  const lt = arc([-0.78, P + 0.17, 0.08], [-0.45, P + 0.12, 0.2], 0.1); wire('ltm', lt, 0xc3a6ff); K.flow('ltm', 0xd6c4ff, [lt, lt.slice().reverse()], { size: 0.011, gap: 0.05, speed: 0.3 });
  const cx = arc([-0.85, P + 0.2, 0.0], [-0.6, P + 0.32, -0.18], 0.05); K.flow('ctx', 0x8fc0ff, [cx], { size: 0.01, gap: 0.04, speed: 0.3 });
  // orchestrator + 3 workers on a graph
  L.agent('orch', 0.75, P, 0.25, null, 0xff8a3d, 0.08);
  const W = [[0.5, -0.25, 0x5fb3ff, 'search'], [0.75, -0.32, 0x7bd389, 'data'], [1.0, -0.25, 0xc3a6ff, 'writer']];
  W.forEach(([x, z, c]) => L.agent('orch', x, P, z, null, c, 0.05));
  const task = W.map(([x, z]) => arc([0.75, P + 0.13, 0.2], [x, P + 0.1, z + 0.05], 0.08));
  task.forEach((p) => wire('graph', p, 0x6b7178)); K.flow('task', 0xffb07a, task.concat(task.map((p) => p.slice().reverse())), { size: 0.01, gap: 0.05, speed: 0.3 });
  for (let i = 0; i < 3; i++) K.cyl('graph', 0.02, 0.012, { color: 0xe8edf2, metalness: 0.3 }, 0.55 + i * 0.2, P + 0.012, 0.0, null, null, null, 20);
  wire('graph', [[0.55, P + 0.01, 0.0], [0.95, P + 0.01, 0.0]], 0xe8edf2);
  C('ctx', 'context window · stateless calls', '#8fc0ff', -0.69, P + 0.46, -0.2);
  C('sum', 'old turns → summary', '#ffe07a', -0.88, P + 0.2, -0.05);
  C('ltm', 'long-term memory', '#d6c4ff', -0.35, P + 0.26, 0.24);
  C('orch', 'orchestrator → specialists', '#ffb07a', 0.75, P + 0.34, -0.42);
  C('graph', 'step graph · state, branches, retries', '#e8edf2', 0.75, P + 0.03, 0.42);
  K.pin('ctx', [-1.0, P + 0.05, 0.2]); K.pin('sum', [-1.0, P + 0.25, -0.18]); K.pin('ltm', [-0.2, P + 0.06, 0.36]); K.pin('orch', [0.98, P + 0.06, 0.3]); K.pin('graph', [0.4, P + 0.03, 0.2]);
  K.cam('home', [0.1, 1.2, 2.0], [0.05, 0.15, 0.0], { k: 0.95 }); K.cam('poster', [0.15, 1.2, 1.95], [0.05, 0.15, 0.0], { k: 0.95 });
  cams(['ctx'], 1.6); cams(['sum'], 2.6); cams(['ltm'], 2.4); cams(['orch'], 1.4); cams(['graph'], 1.6);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
