// ROCM-CP 2.2 · PagedAttention: HBM as a slab, weights filling the back part and the rest a grid of fixed-size KV blocks; three requests own
// blocks scattered across the grid (colored), a block table maps each request's logical blocks to physical ones, two requests share their
// common prefix block, and new blocks are handed out as answers grow.
FIG3D.def('p2-2', (K) => {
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
  const A = 0xed1c24;
  const amd = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s, { dies: 1, hbm: 4 });
  const cube = (p, x, y, z, s, col, em = 0) => K.rbox(p, s, s, s, s * 0.15, { color: col, roughness: 0.4, emissive: em ? col : 0x000000, emissiveIntensity: em }, x, y, z);
  L.plinth(0, 0, 1.3, P, A);
  K.rbox('hbm', 1.4, 0.02, 0.8, 0.008, { color: 0x24272b, metalness: 0.5 }, -0.05, P + 0.01, -0.05);
  K.rbox('hbm', 1.36, 0.08, 0.2, 0.008, { color: 0x8a929c, metalness: 0.5 }, -0.05, P + 0.06, -0.33); T('hbm', 'model weights', '#e8edf2', 0.22, 0.04, -0.05, P + 0.06, -0.228, '#3a3f46');
  const own = { 3: 0xff8a8a, 7: 0xff8a8a, 12: 0xff8a8a, 5: 0x5fb3ff, 16: 0x5fb3ff, 21: 0x5fb3ff, 9: 0x7bd389, 18: 0x7bd389, 1: 0xffd23a };
  const free = [], used = {}; for (let i = 0; i < 30; i++) { const x = -0.65 + (i % 10) * 0.13, z = -0.13 + Math.floor(i / 10) * 0.13; if (own[i]) { K.rbox(i === 1 ? 'pre' : 'blk', 0.11, 0.04, 0.11, 0.008, { color: own[i], roughness: 0.4, emissive: own[i], emissiveIntensity: 0.2 }, x, P + 0.04, z); used[i] = [x, z]; } else free.push([x, P + 0.03, z]); }
  K.inst('free', 0.11, 0.02, 0.11, { color: 0x3a3f46, roughness: 0.5 }, free);
  L.screen('tab', (c, W, H) => { c.font = '600 20px monospace'; c.fillStyle = '#9aa4b2'; c.fillText('req  logical → physical', 14, 30); [['A', '0→1 1→3 2→7 3→12', '#ff8a8a'], ['B', '0→1 1→5 2→16 3→21', '#8fc0ff'], ['C', '0→9 1→18', '#7bd389']].forEach(([r, t, col], i) => { c.fillStyle = col; c.fillText(r + '    ' + t, 14, 72 + i * 38); }); }, 0.42, 0.2, 0.9, P, 0.25, null, { stand: 0.06, ry: -0.45 });
  K.flow('tab', 0xff8a8a, [3, 7, 12].map((i) => arc([0.72, P + 0.2, 0.25], [used[i][0], P + 0.07, used[i][1]], 0.15)), { size: 0.008, gap: 0.04, speed: 0.3 });
  K.flow('blk', 0x8fc0ff, [[5, 16], [16, 21]].map(([a, b]) => arc([used[a][0], P + 0.07, used[a][1]], [used[b][0], P + 0.07, used[b][1]], 0.06)), { size: 0.008, gap: 0.03, speed: 0.3 });
  K.flow('pre', 0xffe07a, [arc([used[1][0], P + 0.07, used[1][1]], [used[3][0], P + 0.07, used[3][1]], 0.06), arc([used[1][0], P + 0.07, used[1][1]], [used[5][0], P + 0.07, used[5][1]], 0.06)], { size: 0.009, gap: 0.03, speed: 0.3 });
  K.flow('free', 0xa6e05a, [arc([used[18][0], P + 0.07, used[18][1]], [free[17][0], P + 0.05, free[17][2]], 0.06)], { size: 0.009, gap: 0.03, speed: 0.3 });
  K.flow('hbm', 0xe8edf2, [[[-0.7, P + 0.12, -0.33], [0.6, P + 0.12, -0.33]]], { size: 0.008, gap: 0.04, speed: 0.3 });
  C('hbm', 'HBM left after weights', '#e8edf2', -0.05, P + 0.2, -0.33);
  C('blk', 'fixed-size KV blocks, anywhere', '#8fc0ff', -0.4, P + 0.03, 0.4);
  C('tab', 'block table per request', '#ff8a8a', 0.9, P + 0.4, 0.25);
  C('pre', 'shared prefix block', '#ffe07a', -0.52, P + 0.13, -0.13);
  C('free', 'new blocks as the answer grows', '#a6e05a', 0.25, P + 0.03, 0.5);
  K.pin('hbm', [0.7, P + 0.08, -0.4]); K.pin('blk', [-0.75, P + 0.06, 0.2]); K.pin('tab', [1.1, P + 0.06, 0.35]); K.pin('pre', [-0.5, P + 0.08, -0.2]); K.pin('free', [0.55, P + 0.06, 0.4]);
  K.cam('home', [0.0, 1.4, 1.9], [0, 0.05, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.4, 1.9], [0, 0.0, 0.0], { k: 1.08 });
  cams(['hbm'], 1.0); cams(['blk'], 1.1); cams(['tab'], 1.6); cams(['pre'], 4.0); cams(['free'], 1.1);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
