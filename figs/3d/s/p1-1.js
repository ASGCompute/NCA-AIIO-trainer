// ROCM-CP 1.1 · All-reduce with RCCL: eight GPUs in a ring, each with its own gradient bar; the bar is cut into eight chunks; chunks travel
// to the neighbor around the ring (reduce-scatter, then all-gather); at the end every GPU holds the same summed gradient.
FIG3D.def('p1-1', (K) => {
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
  const N = 8, R = 0.62, pos = [];
  for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2 - Math.PI / 2, x = Math.cos(a) * R, z = Math.sin(a) * R * 0.75; pos.push([x, z]); amd('gpu', x, z, 2.6);
    const cols = [0xff8a8a, 0xffb07a, 0xffe07a, 0x7bd389, 0x5fb3ff, 0xc3a6ff, 0xff8ad8, 0x8a929c];
    for (let k = 0; k < N; k++) K.rbox('grad', 0.016, 0.04 + ((i * 3 + k * 5) % 7) * 0.012, 0.016, 0.003, { color: cols[k], roughness: 0.4 }, x - 0.07 + k * 0.02, P + 0.04 + ((i * 3 + k * 5) % 7) * 0.006, z - 0.09); }
  const ring = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2 - Math.PI / 2; ring.push([Math.cos(a) * R, P + 0.03, Math.sin(a) * R * 0.75]); }
  K.tube('ring', ring, 0.006, { color: A, emissive: A, emissiveIntensity: 0.4 });
  K.flow('ring', 0xff8a8a, [ring], { size: 0.012, gap: 0.04, speed: 0.25 });
  K.flow('grad', 0xffe07a, pos.map(([x, z]) => [[x - 0.07, P + 0.12, z - 0.09], [x + 0.07, P + 0.12, z - 0.09]]), { size: 0.006, gap: 0.02, speed: 0.2 });
  for (let k = 0; k < N; k++) K.rbox('sum', 0.03, 0.1, 0.03, 0.006, { color: 0x7bd389, emissive: 0x7bd389, emissiveIntensity: 0.4 }, -0.12 + k * 0.034, P + 0.05, 0.0);
  K.flow('sum', 0x7bd389, pos.map(([x, z]) => arc([0, P + 0.12, 0], [x, P + 0.1, z], 0.1)), { size: 0.009, gap: 0.04, speed: 0.3 });
  C('gpu', '8 GPUs · same model, own batch', '#e8edf2', 0, P + 0.03, 0.62);
  C('grad', 'gradients split into 8 chunks', '#ffe07a', 0, P + 0.25, -0.55);
  C('ring', 'ring: send to one neighbor, receive from the other', '#ff8a8a', 0.0, P + 0.35, -0.1);
  C('sum', 'all hold the same sum', '#7bd389', 0, P + 0.18, 0.0);
  K.pin('gpu', [pos[2][0] + 0.12, P + 0.06, pos[2][1]]); K.pin('grad', [pos[0][0] + 0.12, P + 0.1, pos[0][1] - 0.09]); K.pin('ring', [pos[6][0] - 0.1, P + 0.06, pos[6][1] + 0.1]); K.pin('sum', [0.18, P + 0.08, 0.0]);
  K.cam('home', [0.0, 1.3, 1.9], [0, 0.05, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 1.9], [0, 0.0, 0.0], { k: 1.05 });
  cams(['gpu'], 1.0); cams(['grad'], 1.0); cams(['ring'], 1.0); cams(['sum'], 2.2);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
