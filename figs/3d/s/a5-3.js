// NCA-AMAD 5.3 · Model types: a base chip continuing a line of text next to an instruct chip answering a request; a mixture-of-experts block
// where a router lights 2 of 8 experts; a vision-language model reading a receipt photo; an embedding model emitting vectors; and Nemotron
// in three sizes (Nano, Super, Ultra) with a phone for a small on-device model.
FIG3D.def('a5-3', (K) => {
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
  L.plinth(0, 0, 1.3, P, 0x76b900);
  chip('base', -1.0, -0.3, 2.6); chip('base', -0.68, -0.3, 2.6);
  T('base', 'base: …and then', '#c7cdd6', 0.2, 0.045, -1.0, P + 0.03, -0.17); T('base', 'instruct: Sure!', '#a6e05a', 0.2, 0.045, -0.68, P + 0.03, -0.17);
  // MoE: router + 8 experts, 2 lit
  K.rbox('moe', 0.1, 0.06, 0.1, 0.01, { color: 0xffd23a, roughness: 0.4 }, -0.25, P + 0.03, -0.35);
  const ex = []; for (let i = 0; i < 8; i++) { const x = -0.06 + (i % 4) * 0.08, z = -0.45 + Math.floor(i / 4) * 0.12, on = i === 1 || i === 6; ex.push([x, z, on]); K.rbox('moe', 0.06, 0.05, 0.06, 0.008, { color: on ? 0x76b900 : 0x3a3f46, emissive: on ? 0x76b900 : 0x000000, emissiveIntensity: 0.3 }, x, P + 0.025, z); }
  K.flow('moe', 0xffe07a, ex.filter((e) => e[2]).map(([x, z]) => arc([-0.2, P + 0.06, -0.35], [x, P + 0.06, z], 0.08)), { size: 0.01, gap: 0.04, speed: 0.35 });
  // VLM: receipt + eye chip
  L.doc('vlm', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = '600 16px monospace'; ['RECEIPT', 'GPU-hour  2.00', 'storage   0.40', '----------', 'TOTAL     2.40'].forEach((t, i) => c.fillText(t, 12, 30 + i * 30)); }, 0.13, 0.17, 0.55, P, -0.4, null, { ry: -0.3 });
  chip('vlm', 0.85, -0.3, 2.0); K.sphere('vlm', 0.03, { color: 0x5fb3ff, emissive: 0x5fb3ff, emissiveIntensity: 0.4 }, 0.85, P + 0.05, -0.3);
  K.flow('img', 0x8fc0ff, [arc([0.6, P + 0.12, -0.38], [0.82, P + 0.06, -0.3], 0.06)], { size: 0.01, gap: 0.04, speed: 0.3 });
  // embedding model: box emitting vector sticks
  L.service('emb', null, 0xc3a6ff, -0.75, P, 0.35, null, { w: 0.22, h: 0.12, d: 0.18 });
  for (let i = 0; i < 5; i++) K.rbox('emb', 0.012, 0.04 + (i * 0.03) % 0.08, 0.012, 0.003, { color: 0xc3a6ff, emissive: 0x6a35e8, emissiveIntensity: 0.3 }, -0.55 + i * 0.03, P + 0.04, 0.35);
  K.flow('vec', 0xd6c4ff, [[[-0.65, P + 0.08, 0.35], [-0.42, P + 0.08, 0.35]]], { size: 0.009, gap: 0.04, speed: 0.3 });
  // Nemotron sizes + phone
  [[1.2, 'Nano'], [2.0, 'Super'], [2.9, 'Ultra']].forEach(([s, t], i) => { const x = 0.0 + i * 0.28; chip('nem', x, 0.35, s); T('nem', t, '#a6e05a', 0.1, 0.04, x, P + 0.03, 0.4 + 0.05 * s); });
  K.rbox('nem', 0.07, 0.14, 0.01, 0.01, { color: 0x1b1d20, metalness: 0.6 }, 0.85, P + 0.07, 0.45); K.box('nem', 0.06, 0.12, 0.002, { color: 0x2f6fbf, emissive: 0x2f6fbf, emissiveIntensity: 0.4 }, 0.85, P + 0.07, 0.456);
  C('base', 'base continues · instruct follows', '#e8edf2', -0.85, P + 0.2, -0.3);
  C('moe', 'MoE · router picks a few experts', '#ffe07a', -0.1, P + 0.18, -0.4);
  C('vlm', 'VLM · images + text', '#8fc0ff', 0.7, P + 0.3, -0.35);
  C('emb', 'embedding model → vectors', '#d6c4ff', -0.65, P + 0.24, 0.35);
  C('nem', 'Nemotron · Nano / Super / Ultra · on-device', '#a6e05a', 0.42, P + 0.24, 0.35);
  K.pin('base', [-1.15, P + 0.06, -0.1]); K.pin('moe', [-0.35, P + 0.06, -0.2]); K.pin('vlm', [1.0, P + 0.06, -0.15]); K.pin('emb', [-0.95, P + 0.06, 0.5]); K.pin('nem', [0.0, P + 0.06, 0.6]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.1, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.02, 0.0], { k: 1.12 });
  cams(['base'], 1.4); cams(['moe'], 1.4); cams(['vlm'], 1.6); cams(['emb'], 1.5); cams(['nem'], 1.4);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
