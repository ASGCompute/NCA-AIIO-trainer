// ROCM-CA 5.2 · Memory access: HBM delivers whole cache lines (bars of 128-byte blocks); on the left, 16 threads read neighboring addresses and
// fill one line completely (coalesced); in the middle, threads read with a stride and drag many nearly empty lines; on the right, a tile is read
// coalesced into LDS and transposed there, with one padding column against bank conflicts.
FIG3D.def('r5-2', (K) => {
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
  for (let i = 0; i < 6; i++) K.rbox('mem', 1.7, 0.03, 0.05, 0.006, { color: 0x2a2d33, metalness: 0.4, roughness: 0.25 }, 0, P + 0.015, -0.5 + i * 0.06);
  T('mem', 'HBM · data comes in whole cache lines', '#8fc0ff', 0.44, 0.045, 0.0, P + 0.05, -0.18);
  const th = (p, x0, n, z, col) => { const l = []; for (let i = 0; i < n; i++) l.push([x0 + i * 0.025, P + 0.05, z]); K.inst(p, 0.018, 0.04, 0.018, { color: col, roughness: 0.4, emissive: col, emissiveIntensity: 0.25 }, l); };
  th('ok', -0.95, 12, 0.25, 0x7bd389); K.rbox('ok', 0.3, 0.03, 0.05, 0.006, { color: 0x7bd389, emissive: 0x7bd389, emissiveIntensity: 0.5 }, -0.81, P + 0.035, -0.44);
  K.flow('ok', 0x7bd389, Array.from({ length: 6 }, (_, i) => [[-0.94 + i * 0.05, P + 0.06, -0.42], [-0.94 + i * 0.05, P + 0.06, 0.22]]), { size: 0.008, gap: 0.04, speed: 0.4 });
  th('bad', -0.2, 12, 0.25, 0xff6a6a); for (let i = 0; i < 5; i++) K.rbox('bad', 0.05, 0.031, 0.05, 0.006, { color: 0xff6a6a, emissive: 0xff6a6a, emissiveIntensity: 0.5 }, -0.2 + i * 0.06, P + 0.016, -0.5 + i * 0.06);
  K.flow('bad', 0xff8a8a, Array.from({ length: 5 }, (_, i) => [[-0.2 + i * 0.06, P + 0.06, -0.5 + i * 0.06], [-0.2 + i * 0.06, P + 0.06, 0.22]]), { size: 0.008, gap: 0.04, speed: 0.25 });
  K.rbox('lds', 0.36, 0.02, 0.3, 0.006, { color: 0x24272b, metalness: 0.5 }, 0.65, P + 0.01, 0.25);
  const cells = [], pad = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) (c === 6 ? pad : cells).push([0.52 + c * 0.042, P + 0.03, 0.14 + r * 0.042]);
  K.inst('lds', 0.034, 0.014, 0.034, { color: 0x5fb3ff, emissive: 0x2f6fbf, emissiveIntensity: 0.3 }, cells); K.inst('lds', 0.034, 0.014, 0.034, { color: 0x6b7178 }, pad);
  K.flow('lds', 0x8fc0ff, [[[0.55, P + 0.06, -0.42], [0.55, P + 0.06, 0.12]], [[0.68, P + 0.06, -0.42], [0.68, P + 0.06, 0.12]]], { size: 0.008, gap: 0.04, speed: 0.4 });
  K.flow('mem', 0xe8edf2, [[[-0.85, P + 0.04, -0.47], [0.85, P + 0.04, -0.47]]], { size: 0.008, gap: 0.04, speed: 0.4 });
  C('ok', 'coalesced · thread i reads address i', '#7bd389', -0.8, P + 0.03, 0.45);
  C('bad', 'strided · many half-empty lines', '#ff8a8a', -0.05, P + 0.18, 0.25);
  C('lds', 'tile in LDS + padding', '#8fc0ff', 0.65, P + 0.03, 0.5);
  K.pin('mem', [0.95, P + 0.06, -0.35]); K.pin('ok', [-1.05, P + 0.06, 0.3]); K.pin('bad', [0.15, P + 0.06, 0.35]); K.pin('lds', [0.9, P + 0.06, 0.4]);
  K.cam('home', [0.0, 1.3, 2.0], [0, 0.05, -0.05], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.0], [0, 0.0, -0.05], { k: 1.1 });
  cams(['mem'], 1.0); cams(['ok'], 1.2); cams(['bad'], 1.2); cams(['lds'], 1.6);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
