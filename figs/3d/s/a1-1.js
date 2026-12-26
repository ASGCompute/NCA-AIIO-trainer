// NCA-AMAD 1.1 · An agent in the ReAct loop: a harness tray carrying the LLM chip in the middle, three tool servers on the left,
// a memory store on the right, the user in front. Action calls run to the tools, observations run back, facts go to memory.
FIG3D.def('a1-1', (K) => {
  const L = K.L, F = L.F, P = 0.05;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z, null, o);
  const disc = (p, x, z, r, n, col, y0 = P) => { for (let i = 0; i < n; i++) K.cyl(p, r, 0.05, { color: i === n - 1 ? col : 0x3a3f46, metalness: 0.55, roughness: 0.35 }, x, y0 + 0.027 + i * 0.056, z, null, null, null, 40); };
  const arc = (a, b, h, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (b[2] - a[2]) * t]); } return o; };
  const wire = (p, pts, col = 0x9aa4b2) => K.tube(p, pts, 0.004, { color: col, roughness: 0.4 });
  const chip = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s);
  const sheet = (p, x, z, col, ry = 0, y0 = P) => { const G = K.group(x, y0, z); G.rotation.y = ry; for (let i = 0; i < 3; i++) K.rbox(p, 0.16, 0.006, 0.2, 0.002, { color: i === 2 ? col : 0xe8edf2, roughness: 0.7 }, i * 0.008, 0.004 + i * 0.008, -i * 0.006, G); return G; };
  const cams = (ids, k = 2.2, d = [0.1, 0.8, 1.2]) => ids.forEach((id) => K.cam(id, d, [0, 0, 0], { k }));
  K.rbox('harness', 2.1, 0.03, 1.5, 0.01, { color: 0x1d232b, metalness: 0.4, roughness: 0.55 }, 0, 0.015, 0);
  const hm = K.mat({ color: 0x76b900, emissive: 0x76b900, emissiveIntensity: 0.4 }, 'harness'); hm.userData.keep = true; K.box('harness', 2.1, 0.008, 0.01, hm, 0, 0.03, 0.75);
  const Y = 0.03;
  chip('llm', 0, 0, 3.4, Y);
  const T = [-0.8, -0.8, -0.8].map((x, i) => [x, -0.45 + i * 0.45]);
  [['search', 0x5fb3ff], ['orders DB', 0xffb36b], ['refund API', 0x7bd389]].forEach(([t, c], i) => L.service('tools', t, c, T[i][0], Y, T[i][1], null, { w: 0.26, h: 0.16, d: 0.22, ry: Math.PI / 2 }));
  disc('mem', 0.8, 0.0, 0.14, 3, 0x76b900, Y);
  L.person('user', 0, Y, 0.62, Math.PI, 0x2f6fbf);
  const act = T.map(([x, z]) => arc([-0.15, Y + 0.06, z * 0.15 - 0.02], [x + 0.14, Y + 0.1, z - 0.03], 0.12));
  const obs = T.map(([x, z]) => arc([x + 0.14, Y + 0.06, z + 0.03], [-0.15, Y + 0.04, z * 0.15 + 0.02], 0.05));
  act.forEach((p) => wire('act', p, 0xff8a3d)); obs.forEach((p) => wire('obs', p, 0x5fb3ff));
  K.flow('act', 0xff8a3d, act, { size: 0.012, gap: 0.05, speed: 0.35 }); K.flow('obs', 0x5fb3ff, obs, { size: 0.012, gap: 0.05, speed: 0.35 });
  const mem = arc([0.15, Y + 0.05, 0], [0.66, Y + 0.12, 0], 0.1); wire('mem', mem, 0x76b900); K.flow('mem', 0x9be05a, [mem], { size: 0.012, gap: 0.05, speed: 0.35 });
  const usr = arc([0, Y + 0.25, 0.55], [0, Y + 0.06, 0.12], 0.08); K.flow('user', 0xffd23a, [usr], { size: 0.012, gap: 0.05, speed: 0.3 });
  C('llm', 'LLM · Thought', '#a6e05a', 0, Y + 0.18, 0);
  C('act', 'Action · JSON tool call', '#ffb07a', -0.45, Y + 0.3, -0.35);
  C('obs', 'Observation → context', '#8fc0ff', -0.45, Y + 0.14, 0.42);
  C('mem', 'memory', '#a6e05a', 0.8, Y + 0.3, 0.0);
  C('user', 'goal: find order, refund', '#ffe07a', 0.32, Y + 0.38, 0.62);
  C('harness', 'harness · runs the loop, caps steps & tokens', '#c7cdd6', 0.45, 0.07, 0.86);
  K.pin('llm', [0.17, Y + 0.05, 0.12]); K.pin('act', [-0.45, Y + 0.18, -0.5]); K.pin('obs', [-0.45, Y + 0.06, 0.25]); K.pin('tools', [-0.95, Y + 0.05, 0.62]);
  K.pin('mem', [0.8, Y + 0.05, 0.2]); K.pin('user', [-0.12, Y + 0.05, 0.75]); K.pin('harness', [-0.85, 0.05, 0.78]);
  K.cam('home', [0.0, 1.4, 2.0], [0, 0.1, 0.05], { k: 0.95 }); K.cam('poster', [0.1, 1.4, 1.95], [0, 0.1, 0.05], { k: 0.95 });
  cams(['llm'], 3.0); cams(['act', 'obs'], 1.6); cams(['tools'], 1.6, [0.6, 0.8, 1.0]); cams(['mem'], 1.8); cams(['user'], 1.6); cams(['harness'], 0.85);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, { cam: 'home' }] };
});
