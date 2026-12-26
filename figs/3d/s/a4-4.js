// NCA-AMAD 4.4 · Alignment and risks. Back row: SFT examples into a chip; two people comparing a pair of answers feed a reward model, which
// drives an RL loop ring (RLHF); a pair of cards goes straight into a chip (DPO/KTO); a group of four scored answers (GRPO).
// Front row: a chip whose skill bars shrank except one (catastrophic forgetting) and a loss chart where validation turns up (overfitting).
FIG3D.def('a4-4', (K) => {
  const L = K.L, F = L.F, P = 0.05;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z, null, o);
  const disc = (p, x, z, r, n, col, y0 = P) => { for (let i = 0; i < n; i++) K.cyl(p, r, 0.05, { color: i === n - 1 ? col : 0x3a3f46, metalness: 0.55, roughness: 0.35 }, x, y0 + 0.027 + i * 0.056, z, null, null, null, 40); };
  const arc = (a, b, h, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (b[2] - a[2]) * t]); } return o; };
  const wire = (p, pts, col = 0x9aa4b2) => K.tube(p, pts, 0.004, { color: col, roughness: 0.4 });
  const chip = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s);
  const sheet = (p, x, z, col, ry = 0, y0 = P) => { const G = K.group(x, y0, z); G.rotation.y = ry; for (let i = 0; i < 3; i++) K.rbox(p, 0.16, 0.006, 0.2, 0.002, { color: i === 2 ? col : 0xe8edf2, roughness: 0.7 }, i * 0.008, 0.004 + i * 0.008, -i * 0.006, G); return G; };
  const cams = (ids, k = 2.2, d = [0.1, 0.8, 1.2]) => ids.forEach((id) => K.cam(id, d, [0, 0, 0], { k }));
  L.plinth(0, 0, 1.3, P, 0x76b900);
  for (let i = 0; i < 4; i++) sheet('sft', -1.05 + i * 0.01, -0.35 + i * 0.01, i === 3 ? 0x7bd389 : 0xe8edf2, 0.3, P + i * 0.02);
  chip('sft', -0.75, -0.35, 2.0);
  K.flow('data', 0xa6e05a, [arc([-0.98, P + 0.1, -0.33], [-0.8, P + 0.05, -0.35], 0.08)], { size: 0.01, gap: 0.04, speed: 0.3 });
  L.person('rm', -0.45, P, -0.15, Math.PI, 0x2f6fbf, 0xe0b48f, null, 0.7); L.person('rm', -0.3, P, -0.15, Math.PI, 0xc3a6ff, 0x8d5a3b, null, 0.7);
  K.rbox('rm', 0.08, 0.1, 0.006, 0.004, { color: 0x7bd389 }, -0.43, P + 0.08, -0.32); K.rbox('rm', 0.08, 0.1, 0.006, 0.004, { color: 0xff8a8a }, -0.32, P + 0.08, -0.32);
  L.service('rm', null, 0xffd23a, -0.05, P, -0.4, null, { w: 0.2, h: 0.12, d: 0.16 });
  const ring = []; for (let i = 0; i <= 32; i++) { const a = i / 32 * Math.PI * 2; ring.push([-0.05 + Math.cos(a) * 0.17, P + 0.16, -0.4 + Math.sin(a) * 0.1]); }
  K.flow('pref', 0xffd23a, [arc([-0.38, P + 0.14, -0.32], [-0.12, P + 0.12, -0.4], 0.06), ring], { size: 0.01, gap: 0.05, speed: 0.35 });
  K.rbox('dpo', 0.08, 0.1, 0.006, 0.004, { color: 0x7bd389 }, 0.3, P + 0.06, -0.35); K.rbox('dpo', 0.08, 0.1, 0.006, 0.004, { color: 0xff8a8a }, 0.4, P + 0.06, -0.35); chip('dpo', 0.35, -0.15, 1.6);
  [0.9, 0.5, 0.75, 0.3].forEach((v, i) => { K.rbox('grpo', 0.06, 0.08, 0.006, 0.004, { color: 0xe8edf2 }, 0.72 + i * 0.09, P + 0.05, -0.35); K.rbox('grpo', 0.05, 0.15 * v, 0.03, 0.004, { color: v > 0.6 ? 0x76b900 : 0x8a929c }, 0.72 + i * 0.09, P + 0.075 * v, -0.25); });
  // forgetting: chip with skill bars
  chip('forget', -0.4, 0.4, 2.2); [0.25, 0.05, 0.06, 0.04].forEach((h, i) => K.rbox('forget', 0.05, h, 0.05, 0.004, { color: i === 0 ? 0x76b900 : 0xff8a8a }, -0.55 + i * 0.1, P + h / 2, 0.58));
  L.screen('overfit', (c, W, H) => { c.font = F(700, 20); c.fillStyle = '#9aa4b2'; c.fillText('loss', 18, 28); c.lineWidth = 4; c.strokeStyle = '#5fb3ff'; c.beginPath(); for (let x = 0; x <= 440; x += 10) { const y = 60 + 170 * (1 - Math.exp(-x / 120)); x ? c.lineTo(30 + x, 260 - y + 40) : c.moveTo(30 + x, 260 - y + 40); } c.stroke(); c.strokeStyle = '#ff9a4d'; c.beginPath(); for (let x = 0; x <= 440; x += 10) { const y = 60 + 140 * (1 - Math.exp(-x / 100)) - Math.max(0, x - 180) * 0.35; x ? c.lineTo(30 + x, 260 - y + 40) : c.moveTo(30 + x, 260 - y + 40); } c.stroke(); c.setLineDash([8, 8]); c.strokeStyle = '#e8edf2'; c.beginPath(); c.moveTo(210, 40); c.lineTo(210, 280); c.stroke(); }, 0.34, 0.2, 0.55, P, 0.4, null, { stand: 0.08, ry: -0.3 });
  C('sft', 'SFT · good answers', '#a6e05a', -0.9, P + 0.24, -0.35);
  C('rm', 'RLHF · preferences → reward model → PPO', '#ffe07a', -0.2, P + 0.34, -0.4);
  C('dpo', 'DPO / KTO · no reward model', '#a6e05a', 0.35, P + 0.22, -0.3);
  C('grpo', 'GRPO · scored within a group', '#a6e05a', 0.85, P + 0.24, -0.3);
  C('forget', 'catastrophic forgetting', '#ff8a8a', -0.45, P + 0.34, 0.5);
  C('overfit', 'val loss rises → stop early', '#ffb07a', 0.55, P + 0.42, 0.4);
  K.pin('sft', [-1.1, P + 0.06, -0.15]); K.pin('rm', [-0.6, P + 0.06, -0.05]); K.pin('dpo', [0.18, P + 0.06, -0.05]); K.pin('grpo', [1.05, P + 0.06, -0.15]); K.pin('forget', [-0.7, P + 0.06, 0.6]); K.pin('overfit', [0.8, P + 0.06, 0.5]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.1, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.1, 0.0], { k: 0.9 });
  cams(['sft'], 1.8); cams(['rm'], 1.4); cams(['dpo'], 2.0); cams(['grpo'], 1.8); cams(['forget'], 1.8); cams(['overfit'], 1.8);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
