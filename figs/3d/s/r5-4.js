// ROCM-CA 5.4 · ROCm profilers: four screens around a GPU server: rocprofv3 kernel table sorted by time, rocprof-compute roofline with a kernel
// dot, rocprof-systems timeline with CPU and GPU lanes and an idle gap, and amd-smi with temperature, clocks and power.
FIG3D.def('r5-4', (K) => {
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
  L.gpuServer('v3', 0.0, P, 0.35, { u: 3, w: 0.44, d: 0.3 });
  L.screen('v3', (c, W, H) => { c.font = F(700, 20); c.fillStyle = '#9aa4b2'; c.fillText('kernel                  time %', 14, 30); [['gemm_bf16', 0.62, '#ff8a8a'], ['flash_attn', 0.21, '#ffb07a'], ['layernorm', 0.09, '#ffe07a'], ['elementwise', 0.05, '#8fc0ff']].forEach(([t, v, col], i) => { const y = 50 + i * 36; c.fillStyle = '#e8edf2'; c.font = '600 18px monospace'; c.fillText(t, 14, y + 18); L.rr(c, 250, y + 2, 240 * v / 0.62, 22, 6, col); }); }, 0.36, 0.22, -0.8, P, -0.2, null, { stand: 0.06, ry: 0.35 });
  K.flow('rows', 0xff8a8a, [arc([-0.15, P + 0.15, 0.25], [-0.65, P + 0.2, -0.15], 0.12)], { size: 0.009, gap: 0.04, speed: 0.3 });
  L.screen('comp', (c, W, H) => { c.strokeStyle = '#5fb3ff'; c.lineWidth = 6; c.beginPath(); c.moveTo(30, H - 30); c.lineTo(250, 50); c.stroke(); c.strokeStyle = '#ff4b52'; c.beginPath(); c.moveTo(250, 50); c.lineTo(W - 20, 50); c.stroke(); c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(150, 150, 12, 0, 7); c.fill(); c.fillStyle = '#9aa4b2'; c.font = F(700, 20); c.fillText('roofline · counters', 270, H - 30); }, 0.36, 0.22, -0.25, P, -0.45, null, { stand: 0.06, ry: 0.1 });
  L.screen('sys', (c, W, H) => { c.font = F(700, 20); c.fillStyle = '#9aa4b2'; c.fillText('CPU', 10, 64); c.fillText('GPU', 10, 144); [[70, 90], [230, 160], [420, 60]].forEach(([x, w]) => L.rr(c, x, 42, w, 32, 6, '#8fc0ff')); [[160, 70], [390, 30], [480, 20]].forEach(([x, w]) => L.rr(c, x, 122, w, 32, 6, '#ff8a8a')); c.strokeStyle = '#ffd23a'; c.lineWidth = 3; c.strokeRect(232, 116, 156, 44); c.fillStyle = '#ffd23a'; c.fillText('GPU idle', 262, 190); }, 0.38, 0.22, 0.3, P, -0.45, null, { stand: 0.06, ry: -0.1 });
  L.screen('smi', (c, W, H) => { c.font = '600 20px monospace'; c.fillStyle = '#e8edf2'; c.fillText('GPU  Temp  SCLK   Power', 14, 36); ['0    62°C  2100   610 W', '1    64°C  2100   625 W', '2    88°C  1500   540 W'].forEach((t, i) => { c.fillStyle = i === 2 ? '#ff8a8a' : '#7bd389'; c.fillText(t, 14, 76 + i * 36); }); }, 0.36, 0.2, 0.82, P, -0.2, null, { stand: 0.06, ry: -0.35 });
  K.flow('gap', 0xffe07a, [arc([0.1, P + 0.15, 0.25], [0.3, P + 0.2, -0.38], 0.1)], { size: 0.009, gap: 0.04, speed: 0.3 });
  C('v3', 'rocprofv3 · kernel times', '#ff8a8a', -0.8, P + 0.4, -0.2);
  C('comp', 'rocprof-compute · roofline', '#8fc0ff', -0.25, P + 0.4, -0.45);
  C('sys', 'rocprof-systems · CPU + GPU timeline', '#ffe07a', 0.3, P + 0.4, -0.45);
  C('smi', 'amd-smi · temp, clocks, power', '#7bd389', 0.82, P + 0.38, -0.2);
  K.pin('v3', [-1.05, P + 0.06, -0.05]); K.pin('comp', [-0.45, P + 0.06, -0.3]); K.pin('sys', [0.55, P + 0.06, -0.3]); K.pin('smi', [1.05, P + 0.06, -0.05]);
  K.cam('home', [0.0, 1.1, 2.2], [0, 0.15, -0.1], { k: 0.95 }); K.cam('poster', [0.05, 1.1, 2.15], [0, 0.1, -0.1], { k: 1.1 });
  cams(['v3'], 1.6); cams(['comp'], 1.6); cams(['sys'], 1.6); cams(['smi'], 1.6);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
