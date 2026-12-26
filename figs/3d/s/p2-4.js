// ROCM-CP 2.4 · Speculative decoding and quantization: a small draft chip proposing five tokens; the big model's chip checking all five in one
// pass, accepting the first three (green) and rejecting the fourth (red); then a weight block shrinking through a quantizer press from BF16 to
// FP8 to MXFP4; and an accuracy gate comparing scores before and after.
FIG3D.def('p2-4', (K) => {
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
  amd('draft', -0.85, -0.3, 2.0);
  for (let i = 0; i < 5; i++) K.rbox('draft', 0.07, 0.04, 0.06, 0.006, { color: 0xe8edf2, roughness: 0.5 }, -0.6 + i * 0.09, P + 0.02, -0.3);
  K.flow('prop', 0xe8edf2, [[[-0.78, P + 0.06, -0.3], [-0.2, P + 0.06, -0.3]]], { size: 0.009, gap: 0.04, speed: 0.4 });
  amd('verify', 0.15, -0.3, 4.2);
  for (let i = 0; i < 5; i++) K.rbox('verify', 0.07, 0.04, 0.06, 0.006, { color: i < 3 ? 0x7bd389 : i === 3 ? 0xff6a6a : 0x3a3f46, roughness: 0.4, emissive: i < 3 ? 0x7bd389 : i === 3 ? 0xff6a6a : 0x000000, emissiveIntensity: 0.3 }, 0.42 + i * 0.09, P + 0.02, -0.3);
  K.flow('chk', 0x7bd389, [arc([0.25, P + 0.08, -0.3], [0.62, P + 0.06, -0.3], 0.08)], { size: 0.009, gap: 0.04, speed: 0.35 });
  [[0.24, 0x5fb3ff, 'BF16'], [0.12, 0xff8a3d, 'FP8'], [0.06, A, 'MXFP4']].forEach(([w, c, t], i) => { const x = -0.8 + i * 0.32; K.rbox('quant', w, 0.12, 0.16, 0.01, { color: c, roughness: 0.4 }, x, P + 0.06, 0.3); T('quant', t, '#e8edf2', 0.12, 0.04, x, P + 0.17, 0.3); });
  L.service('quant', null, 0xffd23a, -0.32, P, 0.55, null, { w: 0.2, h: 0.08, d: 0.12 }); T('quant', 'AMD Quark', '#ffe07a', 0.16, 0.035, -0.32, P + 0.03, 0.64);
  K.flow('q', 0xffb07a, [[[-0.66, P + 0.06, 0.3], [-0.54, P + 0.06, 0.3]], [[-0.36, P + 0.06, 0.3], [-0.2, P + 0.06, 0.3]]], { size: 0.009, gap: 0.03, speed: 0.35 });
  for (const dx of [-0.08, 0.08]) K.rbox('acc', 0.03, 0.2, 0.03, 0.006, { color: 0x3a3f46, metalness: 0.5 }, 0.55 + dx * 2, P + 0.1, 0.3);
  K.rbox('acc', 0.36, 0.03, 0.03, 0.006, { color: 0x7bd389, emissive: 0x7bd389, emissiveIntensity: 0.4 }, 0.55, P + 0.2, 0.3);
  L.screen('acc', (c, W, H) => { c.font = F(700, 22); c.fillStyle = '#9aa4b2'; c.fillText('your eval set', 16, 34); [['BF16', 0.82, '#8fc0ff'], ['FP8', 0.81, '#ffb07a'], ['MXFP4', 0.78, '#ff8a8a']].forEach(([t, v, col], i) => { const y = 54 + i * 40; c.fillStyle = col; c.fillText(t, 16, y + 20); L.rr(c, 130, y, 360 * v, 24, 8, col); }); }, 0.3, 0.18, 0.95, P, 0.3, null, { stand: 0.06, ry: -0.4 });
  C('draft', 'draft model proposes tokens', '#e8edf2', -0.65, P + 0.16, -0.3);
  C('verify', 'big model checks in one pass', '#7bd389', 0.4, P + 0.18, -0.3);
  C('quant', 'BF16 → FP8 → MXFP4', '#ffb07a', -0.48, P + 0.3, 0.3);
  C('acc', 'check accuracy before shipping', '#7bd389', 0.6, P + 0.03, 0.55);
  K.pin('draft', [-1.05, P + 0.06, -0.15]); K.pin('verify', [0.95, P + 0.06, -0.2]); K.pin('quant', [-1.0, P + 0.06, 0.45]); K.pin('acc', [0.95, P + 0.06, 0.5]);
  K.cam('home', [0.0, 1.3, 2.1], [0, 0.1, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.1], [0, 0.02, 0.0], { k: 1.1 });
  cams(['draft'], 1.6); cams(['verify'], 1.4); cams(['quant'], 1.3); cams(['acc'], 1.4);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
