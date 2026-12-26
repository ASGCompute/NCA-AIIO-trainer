// NCA-AMAD 4.3 · LoRA: a large frozen weight matrix W (icy, with a padlock), beside it a tall thin A that squeezes the input to rank r and a
// flat B that expands it back; their output adds to W·x at a sum node. On the right one base chip holds several small adapter cartridges.
FIG3D.def('a4-3', (K) => {
  const L = K.L, F = L.F, P = 0.05;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z, null, o);
  const disc = (p, x, z, r, n, col, y0 = P) => { for (let i = 0; i < n; i++) K.cyl(p, r, 0.05, { color: i === n - 1 ? col : 0x3a3f46, metalness: 0.55, roughness: 0.35 }, x, y0 + 0.027 + i * 0.056, z, null, null, null, 40); };
  const arc = (a, b, h, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (b[2] - a[2]) * t]); } return o; };
  const wire = (p, pts, col = 0x9aa4b2) => K.tube(p, pts, 0.004, { color: col, roughness: 0.4 });
  const chip = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s);
  const sheet = (p, x, z, col, ry = 0, y0 = P) => { const G = K.group(x, y0, z); G.rotation.y = ry; for (let i = 0; i < 3; i++) K.rbox(p, 0.16, 0.006, 0.2, 0.002, { color: i === 2 ? col : 0xe8edf2, roughness: 0.7 }, i * 0.008, 0.004 + i * 0.008, -i * 0.006, G); return G; };
  const cams = (ids, k = 2.2, d = [0.1, 0.8, 1.2]) => ids.forEach((id) => K.cam(id, d, [0, 0, 0], { k }));
  L.plinth(0, 0, 1.25, P, 0x76b900);
  const ice = { color: 0x9fd4ff, metalness: 0.1, roughness: 0.15, transparent: true, opacity: 0.75 };
  K.rbox('w', 0.42, 0.42, 0.05, 0.01, ice, -0.45, P + 0.23, -0.15);
  for (let i = 1; i < 8; i++) { K.box('w', 0.42, 0.002, 0.052, { color: 0xe8f6ff }, -0.45, P + 0.02 + i * 0.052, -0.15); K.box('w', 0.002, 0.42, 0.052, { color: 0xe8f6ff }, -0.66 + i * 0.052, P + 0.23, -0.15); }
  K.rbox('w', 0.06, 0.05, 0.03, 0.008, { color: 0xd9a520, metalness: 0.9, roughness: 0.3 }, -0.45, P + 0.47, -0.12);
  K.rbox('a', 0.06, 0.42, 0.04, 0.008, { color: 0xff8a3d, roughness: 0.4 }, -0.05, P + 0.23, 0.15);
  K.rbox('b', 0.32, 0.06, 0.04, 0.008, { color: 0x76b900, roughness: 0.4 }, 0.17, P + 0.06, 0.15);
  K.sphere('sum', 0.045, { color: 0xffd23a, metalness: 0.3, roughness: 0.3 }, 0.1, P + 0.23, -0.15);
  for (let i = 0; i < 6; i++) K.rbox('w', 0.03, 0.03, 0.03, 0.005, { color: 0xe8edf2 }, -0.95, P + 0.06 + i * 0.07, 0.0);
  K.flow('w', 0x8fc0ff, [[[-0.92, P + 0.23, -0.05], [-0.67, P + 0.23, -0.15], [-0.22, P + 0.23, -0.15], [0.06, P + 0.23, -0.15]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  K.flow('a', 0xffb07a, [[[-0.92, P + 0.23, 0.05], [-0.1, P + 0.23, 0.15], [-0.05, P + 0.08, 0.15]]], { size: 0.011, gap: 0.04, speed: 0.35 });
  K.flow('b', 0xa6e05a, [[[0.0, P + 0.06, 0.15], [0.3, P + 0.06, 0.15], [0.12, P + 0.2, -0.12]]], { size: 0.011, gap: 0.04, speed: 0.35 });
  K.flow('sum', 0xffe07a, [[[0.14, P + 0.23, -0.15], [0.45, P + 0.23, -0.15]]], { size: 0.013, gap: 0.04, speed: 0.35 });
  // multi-adapter base
  chip('multi', 0.78, 0.2, 3.0);
  [0xff8a3d, 0x5fb3ff, 0xc3a6ff, 0x7bd389].forEach((c, i) => K.rbox('multi', 0.05, 0.08, 0.025, 0.006, { color: c, roughness: 0.4 }, 0.66 + i * 0.08, P + 0.06, 0.4));
  K.flow('multi', 0xe8edf2, [[[0.66, P + 0.1, 0.4], [0.72, P + 0.05, 0.26]], [[0.9, P + 0.1, 0.4], [0.84, P + 0.05, 0.26]]], { size: 0.01, gap: 0.04, speed: 0.3 });
  C('w', 'W · frozen', '#9fd4ff', -0.45, P + 0.56, -0.15);
  C('a', 'A · down to rank r', '#ffb07a', -0.05, P + 0.5, 0.15);
  C('b', 'B · back up', '#a6e05a', 0.2, P + 0.14, 0.3);
  C('sum', 'W·x + B·A·x', '#ffe07a', 0.3, P + 0.32, -0.15);
  C('multi', 'one base · many adapters (MB each)', '#e8edf2', 0.78, P + 0.2, 0.0);
  K.pin('w', [-0.72, P + 0.06, -0.0]); K.pin('a', [-0.15, P + 0.06, 0.3]); K.pin('b', [0.4, P + 0.06, 0.3]); K.pin('sum', [0.1, P + 0.15, -0.05]); K.pin('multi', [1.0, P + 0.06, 0.4]);
  K.cam('home', [0.0, 1.0, 2.1], [0, 0.18, 0.0], { k: 1.0 }); K.cam('poster', [0.05, 1.0, 2.05], [0, 0.18, 0.0], { k: 0.9 });
  cams(['w'], 1.5, [0.1, 0.6, 1.3]); cams(['a'], 1.8, [0.1, 0.6, 1.3]); cams(['b'], 3.0, [0.1, 0.6, 1.3]); cams(['sum'], 3.0, [0.1, 0.6, 1.3]); cams(['multi'], 1.25);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
