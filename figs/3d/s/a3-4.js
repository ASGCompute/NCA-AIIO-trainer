// NCA-AMAD 3.4 · Three ways to spread a model over GPUs. Tensor parallel: every layer of a layer stack is cut into four columns on four GPUs
// joined by an NVLink bar. Pipeline parallel: the stack is cut into two halves on two servers. Data parallel: three full copies, requests shared.
FIG3D.def('a3-4', (K) => {
  const L = K.L, F = L.F, P = 0.05;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z, null, o);
  const disc = (p, x, z, r, n, col, y0 = P) => { for (let i = 0; i < n; i++) K.cyl(p, r, 0.05, { color: i === n - 1 ? col : 0x3a3f46, metalness: 0.55, roughness: 0.35 }, x, y0 + 0.027 + i * 0.056, z, null, null, null, 40); };
  const arc = (a, b, h, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (b[2] - a[2]) * t]); } return o; };
  const wire = (p, pts, col = 0x9aa4b2) => K.tube(p, pts, 0.004, { color: col, roughness: 0.4 });
  const chip = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s);
  const sheet = (p, x, z, col, ry = 0, y0 = P) => { const G = K.group(x, y0, z); G.rotation.y = ry; for (let i = 0; i < 3; i++) K.rbox(p, 0.16, 0.006, 0.2, 0.002, { color: i === 2 ? col : 0xe8edf2, roughness: 0.7 }, i * 0.008, 0.004 + i * 0.008, -i * 0.006, G); return G; };
  const cams = (ids, k = 2.2, d = [0.1, 0.8, 1.2]) => ids.forEach((id) => K.cam(id, d, [0, 0, 0], { k }));
  const X = [-0.85, 0.0, 0.85]; X.forEach((x) => L.plinth(x, 0, 0.38, P, 0x76b900));
  const layer = (p, x, y, z, w, col) => K.rbox(p, w, 0.03, 0.2, 0.006, { color: col, roughness: 0.45, metalness: 0.1 }, x, y, z);
  // TP: 4 columns x 5 layers, each column on a chip
  for (let c = 0; c < 4; c++) { chip('tp', X[0] - 0.24 + c * 0.16, 0.12, 1.1); for (let l = 0; l < 5; l++) layer('tp', X[0] - 0.24 + c * 0.16, P + 0.06 + l * 0.04, -0.06, 0.13, [0x5fb3ff, 0x7bd389, 0xffd23a, 0xff8a3d, 0xc3a6ff][l]); }
  K.rbox('nvl', 0.62, 0.025, 0.04, 0.006, { color: 0x76b900, metalness: 0.5, emissive: 0x76b900, emissiveIntensity: 0.4 }, X[0], P + 0.02, 0.24);
  K.flow('tp', 0x8fc0ff, [0, 1, 2, 3].map((c) => [[X[0] - 0.24 + c * 0.16, P + 0.3, -0.06], [X[0] - 0.24 + c * 0.16, P + 0.06, -0.06]]), { size: 0.01, gap: 0.04, speed: 0.4 });
  K.flow('nvl', 0xa6e05a, [[[X[0] - 0.3, P + 0.045, 0.24], [X[0] + 0.3, P + 0.045, 0.24]], [[X[0] + 0.3, P + 0.05, 0.25], [X[0] - 0.3, P + 0.05, 0.25]]], { size: 0.01, gap: 0.04, speed: 0.4 });
  // PP: two servers, lower layers on one, upper on the other
  L.gpuServer('pp', X[1], P, 0.15, { u: 2, w: 0.36, d: 0.22 }); L.gpuServer('pp', X[1], P, -0.15, { u: 2, w: 0.36, d: 0.22 });
  for (let l = 0; l < 5; l++) layer('pp', X[1], P + 0.12 + l * 0.04, l < 3 ? 0.15 : -0.15, 0.26, [0x5fb3ff, 0x7bd389, 0xffd23a, 0xff8a3d, 0xc3a6ff][l]);
  K.flow('pp', 0xffb07a, [arc([X[1] + 0.15, P + 0.25, 0.15], [X[1] + 0.15, P + 0.25, -0.15], 0.1)], { size: 0.012, gap: 0.05, speed: 0.3 });
  // DP: three full copies on three chips
  for (let c = 0; c < 3; c++) { const x = X[2] - 0.2 + c * 0.2; chip('dp', x, 0.05, 1.3); for (let l = 0; l < 5; l++) layer('dp', x, P + 0.05 + l * 0.035, 0.05, 0.14, [0x5fb3ff, 0x7bd389, 0xffd23a, 0xff8a3d, 0xc3a6ff][l]); }
  K.flow('dp', 0xe8edf2, [0, 1, 2].map((c) => [[X[2], P + 0.1, 0.45], [X[2] - 0.2 + c * 0.2, P + 0.1, 0.2]]), { size: 0.011, gap: 0.05, speed: 0.35 });
  C('tp', 'tensor parallel · each GPU a slice of every layer', '#8fc0ff', X[0], P + 0.36, -0.06);
  C('nvl', 'NVLink inside one server', '#a6e05a', X[0], P + 0.03, 0.4);
  C('pp', 'pipeline parallel · layers split in stages', '#ffb07a', X[1], P + 0.4, 0.0);
  C('dp', 'data parallel · full copies', '#e8edf2', X[2], P + 0.3, 0.05);
  K.pin('tp', [X[0] - 0.33, P + 0.06, 0.12]); K.pin('nvl', [X[0] + 0.33, P + 0.04, 0.24]); K.pin('pp', [X[1] + 0.25, P + 0.06, 0.3]); K.pin('dp', [X[2] + 0.3, P + 0.06, 0.25]);
  K.cam('home', [0.0, 1.2, 2.2], [0, 0.12, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.2, 2.15], [0, 0.12, 0.0], { k: 0.9 });
  cams(['tp'], 1.25); cams(['pp', 'dp'], 1.6); cams(['nvl'], 1.8);
  K.light({ r: 3, c: [0, 0.3, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
