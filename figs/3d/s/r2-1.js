// ROCM-CA 2.1 · Compute Unit and wavefront: one CU drawn as an open tray: four SIMD blocks of vector lanes, Matrix Core blocks, a scalar unit,
// register-file stacks (VGPR, SGPR), an LDS slab and an L1 slab; in front, a wavefront as a strip of 64 lanes, and a divergence fork where half
// the lanes run the "if" branch while the other half wait, then swap.
FIG3D.def('r2-1', (K) => {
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
  K.rbox('cu', 1.0, 0.02, 0.5, 0.01, { color: 0x24272b, metalness: 0.55, roughness: 0.4 }, -0.1, P + 0.01, -0.2);
  for (let k = 0; k < 4; k++) { const x = -0.5 + k * 0.17; K.rbox('simd', 0.14, 0.04, 0.16, 0.008, { color: 0x3a3f46, metalness: 0.5 }, x, P + 0.04, -0.32); const l = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) l.push([x - 0.045 + i * 0.03, P + 0.068, -0.365 + j * 0.03]); K.inst('simd', 0.022, 0.012, 0.022, { color: 0xff8a8a, emissive: 0xff4b52, emissiveIntensity: 0.25 }, l); }
  for (let k = 0; k < 4; k++) K.rbox('mfma', 0.14, 0.05, 0.1, 0.01, { color: A, roughness: 0.35, emissive: A, emissiveIntensity: 0.2 }, -0.5 + k * 0.17, P + 0.045, -0.12);
  K.rbox('cu', 0.12, 0.05, 0.1, 0.01, { color: 0x8e96a0, metalness: 0.6 }, 0.25, P + 0.045, -0.12);
  for (let i = 0; i < 5; i++) K.rbox('reg', 0.12, 0.016, 0.14, 0.004, { color: i < 4 ? 0xc3a6ff : 0x7bd389, roughness: 0.4 }, 0.25, P + 0.03 + i * 0.02, -0.32);
  K.rbox('reg', 0.2, 0.025, 0.36, 0.006, { color: 0x5fb3ff, roughness: 0.4, emissive: 0x2f6fbf, emissiveIntensity: 0.2 }, 0.42, P + 0.032, -0.22);
  K.rbox('reg', 0.08, 0.025, 0.36, 0.006, { color: 0x8fc0ff, roughness: 0.4 }, 0.33 + 0.24, P + 0.032, -0.22);
  K.flow('vec', 0xff8a8a, [0, 1, 2, 3].map((k) => [[-0.5 + k * 0.17, P + 0.1, -0.42], [-0.5 + k * 0.17, P + 0.1, -0.22]]), { size: 0.008, gap: 0.03, speed: 0.4 });
  K.flow('mat', 0xffb07a, [0, 1, 2, 3].map((k) => [[-0.56 + k * 0.17, P + 0.09, -0.12], [-0.44 + k * 0.17, P + 0.09, -0.12]]), { size: 0.008, gap: 0.03, speed: 0.4 });
  const lanes = []; for (let i = 0; i < 64; i++) lanes.push([-0.82 + i * 0.019, P + 0.012, 0.3]);
  K.inst('wave', 0.015, 0.015, 0.03, { color: 0xffd23a, roughness: 0.4, emissive: 0xffd23a, emissiveIntensity: 0.25 }, lanes);
  K.flow('lanes', 0xffe07a, [[[-0.82, P + 0.04, 0.3], [0.38, P + 0.04, 0.3]]], { size: 0.008, gap: 0.03, speed: 0.5 });
  const on = [], off = []; for (let i = 0; i < 16; i++) (i % 2 ? off : on).push([0.62 + (i % 8) * 0.03, P + 0.012, 0.28 + Math.floor(i / 8) * 0.05]);
  K.inst('div', 0.022, 0.015, 0.035, { color: 0x7bd389, emissive: 0x7bd389, emissiveIntensity: 0.4 }, on); K.inst('div', 0.022, 0.015, 0.035, { color: 0x3a3f46 }, off);
  wire('div', [[0.72, P + 0.12, 0.2], [0.65, P + 0.06, 0.3]], 0x7bd389); wire('div', [[0.72, P + 0.12, 0.2], [0.85, P + 0.06, 0.3]], 0x6b7178);
  K.flow('mask', 0x7bd389, [[[0.72, P + 0.14, 0.2], [0.65, P + 0.06, 0.3]]], { size: 0.009, gap: 0.03, speed: 0.3 });
  C('cu', 'Compute Unit (like an SM)', '#e8edf2', -0.1, P + 0.18, -0.45);
  C('simd', 'SIMD · vector lanes', '#ff8a8a', -0.6, P + 0.03, 0.08);
  C('mfma', 'Matrix Cores · MFMA', '#ffb07a', -0.2, P + 0.03, 0.08);
  C('reg', 'VGPR · SGPR · LDS · L1', '#d6c4ff', 0.4, P + 0.03, 0.08);
  C('wave', 'wavefront = 64 lanes (warp = 32)', '#ffe07a', -0.22, P + 0.03, 0.42);
  C('div', 'divergence · branches take turns', '#7bd389', 0.75, P + 0.03, 0.48);
  K.pin('cu', [-0.65, P + 0.06, -0.48]); K.pin('simd', [-0.62, P + 0.1, -0.32]); K.pin('mfma', [-0.62, P + 0.1, -0.12]); K.pin('reg', [0.6, P + 0.08, -0.4]); K.pin('wave', [-0.9, P + 0.06, 0.4]); K.pin('div', [0.95, P + 0.06, 0.35]);
  K.cam('home', [0.0, 1.3, 2.0], [0, 0.05, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.0], [0, 0.0, 0.0], { k: 1.1 });
  cams(['cu'], 1.1); cams(['simd'], 1.4); cams(['mfma'], 1.4); cams(['reg'], 1.6); cams(['wave'], 1.0); cams(['div'], 2.0);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
