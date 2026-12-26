// NCA-AMAD 3.3 · NVIDIA Dynamo: requests enter a frontend, a KV-aware router sends them to a prefill pool (two GPU servers), the KV cache
// moves over NIXL to a decode pool (two GPU servers), a KV block manager offloads cold cache to CPU memory and SSD tiers, and a planner
// screen shifts GPUs between pools.
FIG3D.def('a3-3', (K) => {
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
  L.service('req', null, 0xe8edf2, -1.0, P, 0.0, null, { w: 0.18, h: 0.14, d: 0.18, ry: Math.PI / 2 });
  L.service('router', null, 0xffd23a, -0.62, P, 0.0, null, { w: 0.2, h: 0.14, d: 0.2 });
  for (const z of [-0.55, -0.3]) L.gpuServer('pre', -0.1, P, z, { u: 3, w: 0.4, d: 0.2 });
  for (const z of [0.3, 0.55]) L.gpuServer('dec', 0.35, P, z, { u: 3, w: 0.4, d: 0.2 });
  const np = [[-0.05, P + 0.1, -0.2], [0.12, P + 0.12, 0.0], [0.3, P + 0.1, 0.2]]; K.tube('nixl', np, 0.014, { color: 0x76b900, metalness: 0.4, emissive: 0x76b900, emissiveIntensity: 0.25 });
  disc('kvbm', 0.95, -0.35, 0.09, 2, 0x5fb3ff); disc('kvbm', 0.95, -0.05, 0.09, 2, 0xc3a6ff);
  L.screen('planner', (c, W, H) => { c.font = F(700, 22); c.fillStyle = '#9aa4b2'; c.fillText('planner', 18, 30); [['TTFT', '#5fb3ff', 0.55], ['ITL', '#7bd389', 0.4], ['prefill GPUs', '#ff9a4d', 0.5], ['decode GPUs', '#a6e05a', 0.7]].forEach(([t, col, v], i) => { const y = 50 + i * 40; c.fillStyle = '#c7cdd6'; c.font = F(600, 20); c.fillText(t, 18, y + 18); L.rr(c, 200, y, 290, 22, 8, '#1c232c'); L.rr(c, 200, y, 290 * v, 22, 8, col); }); }, 0.32, 0.2, -0.6, P, -0.55, null, { stand: 0.08, ry: 0.4 });
  K.flow('req', 0xe8edf2, [[[-1.1, P + 0.08, 0.0], [-0.72, P + 0.08, 0.0]]], { size: 0.011, gap: 0.04, speed: 0.4 });
  K.flow('router', 0xffd23a, [arc([-0.55, P + 0.1, -0.05], [-0.3, P + 0.08, -0.42], 0.08)], { size: 0.011, gap: 0.04, speed: 0.35 });
  K.flow('pre', 0xff9a4d, [[[-0.28, P + 0.15, -0.42], [0.08, P + 0.15, -0.42]]], { size: 0.01, gap: 0.04, speed: 0.4 });
  K.flow('nixl', 0xa6e05a, [np], { size: 0.012, gap: 0.03, speed: 0.6 });
  K.flow('dec', 0xa6e05a, [[[0.2, P + 0.15, 0.42], [0.65, P + 0.15, 0.42], [1.0, P + 0.15, 0.55]]], { size: 0.012, gap: 0.08, speed: 0.3 });
  K.flow('kvbm', 0x8fc0ff, [arc([0.5, P + 0.1, 0.25], [0.88, P + 0.12, -0.25], 0.08), arc([0.88, P + 0.12, -0.08], [0.5, P + 0.1, 0.32], 0.05)], { size: 0.01, gap: 0.05, speed: 0.3 });
  K.flow('planner', 0xffb07a, [arc([-0.5, P + 0.2, -0.5], [-0.1, P + 0.2, -0.3], 0.08), arc([-0.5, P + 0.2, -0.5], [0.3, P + 0.15, 0.3], 0.12)], { size: 0.01, gap: 0.05, speed: 0.3 });
  C('req', 'frontend · OpenAI API', '#e8edf2', -1.0, P + 0.26, 0.0);
  C('router', 'KV-aware router', '#ffe07a', -0.62, P + 0.26, 0.15);
  C('pre', 'prefill pool', '#ffb07a', -0.1, P + 0.24, -0.42);
  C('nixl', 'NIXL · KV transfer', '#a6e05a', 0.12, P + 0.24, 0.0);
  C('dec', 'decode pool', '#a6e05a', 0.35, P + 0.24, 0.42);
  C('kvbm', 'KV offload · CPU RAM, SSD', '#8fc0ff', 0.95, P + 0.22, -0.2);
  C('planner', 'planner · SLOs', '#ffb07a', -0.6, P + 0.4, -0.55);
  K.pin('req', [-1.1, P + 0.06, 0.2]); K.pin('router', [-0.62, P + 0.06, 0.25]); K.pin('pre', [-0.35, P + 0.06, -0.3]); K.pin('nixl', [0.05, P + 0.06, 0.12]); K.pin('dec', [0.62, P + 0.06, 0.62]); K.pin('kvbm', [1.1, P + 0.06, 0.0]); K.pin('planner', [-0.85, P + 0.06, -0.4]);
  K.cam('home', [0.0, 1.4, 2.2], [0, 0.1, 0.0], { k: 0.95 }); K.cam('poster', [0.1, 1.4, 2.15], [0, 0.1, 0.0], { k: 0.9 });
  cams(['req', 'router'], 2.4); cams(['pre', 'dec'], 2.2); cams(['nixl'], 3.0); cams(['kvbm'], 1.8); cams(['planner'], 1.8);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, {}] };
});
