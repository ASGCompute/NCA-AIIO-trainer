// ROCM-CA 5.1 · Roofline and intensity: a physical roofline on the plinth: a sloped ramp (memory-bound, rises with intensity × bandwidth) that
// meets a flat ceiling (peak FLOPS); an x-axis ruler of FLOPs per byte; kernels as balls: an elementwise op low on the ramp, a big GEMM under
// the ceiling, and a fused kernel sliding right.
FIG3D.def('r5-1', (K) => {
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
  const X0 = -0.9, XK = 0.0, X1 = 0.9, Y0 = P + 0.02, YT = P + 0.5, Z = -0.1;
  const ramp = new K.THREE.Shape(); ramp.moveTo(X0, 0); ramp.lineTo(XK, YT - Y0); ramp.lineTo(X1, YT - Y0); ramp.lineTo(X1, 0); ramp.lineTo(X0, 0);
  const geo = new K.THREE.ExtrudeGeometry(ramp, { depth: 0.04, bevelEnabled: false }); const m = new K.THREE.Mesh(geo, K.mat({ color: 0x2a2f36, metalness: 0.4, roughness: 0.45, transparent: true, opacity: 0.85 }, 'ai')); m.position.set(0, Y0, Z - 0.02); m.userData.part = 'ai'; K.scene.add(m);
  wire('mem', [[X0, Y0, Z + 0.03], [XK, YT, Z + 0.03]], 0x5fb3ff); K.tube('mem', [[X0, Y0, Z + 0.03], [XK, YT, Z + 0.03]], 0.008, { color: 0x5fb3ff, emissive: 0x5fb3ff, emissiveIntensity: 0.5 });
  K.tube('peak', [[XK, YT, Z + 0.03], [X1, YT, Z + 0.03]], 0.008, { color: A, emissive: A, emissiveIntensity: 0.5 });
  for (let i = 0; i <= 6; i++) K.rbox('ai', 0.004, 0.02, 0.03, 0.001, { color: 0x9aa4b2 }, X0 + i * 0.3, P + 0.01, Z + 0.1);
  K.rbox('ai', 1.8, 0.006, 0.01, 0.002, { color: 0x9aa4b2 }, 0, P + 0.003, Z + 0.1); T('ai', 'FLOP / byte →', '#e8edf2', 0.22, 0.045, 0.75, P + 0.03, Z + 0.14);
  K.flow('bw', 0x8fc0ff, [[[X0, Y0 + 0.02, Z + 0.05], [XK, YT + 0.02, Z + 0.05]]], { size: 0.01, gap: 0.04, speed: 0.3 });
  const ball = (p, x, y, c) => K.sphere(p, 0.035, { color: c, roughness: 0.3, metalness: 0.2, emissive: c, emissiveIntensity: 0.2 }, x, y, Z + 0.08);
  ball('ew', -0.65, Y0 + (0.25 / 0.9) * (YT - Y0) + 0.035, 0xffd23a);
  ball('gemm', 0.5, YT - 0.04, 0x7bd389);
  ball('fuse', -0.35, Y0 + (0.55 / 0.9) * (YT - Y0) + 0.035, 0xff8a3d);
  K.flow('move', 0xffb07a, [[[-0.65, Y0 + 0.17, Z + 0.12], [-0.35, Y0 + 0.34, Z + 0.12]]], { size: 0.01, gap: 0.03, speed: 0.35 });
  C('ai', 'intensity = FLOP / byte', '#e8edf2', -0.3, P + 0.03, 0.25);
  C('mem', 'memory-bound · intensity × bandwidth', '#8fc0ff', -0.55, P + 0.52, Z);
  C('peak', 'compute-bound · peak FLOPS', '#ff8a8a', 0.45, P + 0.62, Z);
  C('ew', 'elementwise op', '#ffe07a', -0.75, P + 0.03, 0.4);
  C('gemm', 'large GEMM', '#7bd389', 0.5, P + 0.4, Z + 0.1);
  C('fuse', 'fused / smaller types → right', '#ffb07a', 0.0, P + 0.03, 0.4);
  K.pin('ai', [0.9, P + 0.06, 0.15]); K.pin('mem', [-0.45, P + 0.3, Z + 0.1]); K.pin('peak', [0.85, YT, Z + 0.08]); K.pin('ew', [-0.65, P + 0.06, 0.2]); K.pin('gemm', [0.62, YT, Z + 0.1]); K.pin('fuse', [-0.25, P + 0.3, Z + 0.12]);
  K.cam('home', [0.0, 0.9, 2.2], [0, 0.22, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 0.9, 2.15], [0, 0.18, 0.0], { k: 1.05 });
  cams(['ai', 'mem', 'peak'], 1.1, [0.1, 0.5, 1.3]); cams(['gemm'], 3.5, [0.1, 0.5, 1.3]); cams(['ew', 'fuse'], 6.0, [0.1, 0.5, 1.3]);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
