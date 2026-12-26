// NCA-AIIO 3.3 · GPU metrics: one GPU module laid open on a plinth: two compute dies (utilization), HBM stacks (memory, one with
// a red error cell for ECC/XID), a temperature sensor with heat rising, a power connector with current flowing in, and an
// nvidia-smi terminal reading it all through NVML. Own drawing, simplified.
FIG3D.def('t3-3', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z);
  L.plinth(0, 0, 1.0, 0.05, 0x76b900);
  const P = 0.05, GX = 0.2;
  // module board and substrate
  K.rbox('gpu', 0.78, 0.014, 0.56, 0.006, { color: 0x173022, roughness: 0.5 }, GX, P + 0.007, 0);
  K.rbox('gpu', 0.5, 0.01, 0.36, 0.004, { color: 0x3a3c40, metalness: 0.6, roughness: 0.3 }, GX, P + 0.019, 0);
  // compute dies with an SM grid texture
  const sm = K.tex((c, W, H) => { c.fillStyle = '#0a0b0e'; c.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) for (let j = 0; j < 12; j++) { c.fillStyle = (i * 12 + j) % 5 === 0 ? '#1c2a3a' : '#2f6fbf'; c.fillRect(8 + i * 30, 8 + j * 41, 24, 34); } }, 256, 512);
  for (const dx of [-0.08, 0.08]) K.rbox('util', 0.14, 0.012, 0.26, 0.002, [K.mat({ color: 0x0a0b0e }, 'util'), K.mat({ color: 0x0a0b0e }, 'util'), K.mat({ color: 0xffffff, emissive: 0x2f6fbf, emissiveIntensity: 0.25, metalness: 0.3, roughness: 0.2 }, 'util', { map: sm }), K.mat({ color: 0x0a0b0e }, 'util'), K.mat({ color: 0x0a0b0e }, 'util'), K.mat({ color: 0x0a0b0e }, 'util')], GX + dx, P + 0.03, 0);
  // HBM stacks: 3 on each side; one has a red error cell
  for (const sx of [-1, 1]) for (let j = 0; j < 3; j++) {
    const x = GX + sx * 0.205, z = -0.11 + j * 0.11, bad = sx === 1 && j === 2;
    K.rbox(bad ? 'ecc' : 'mem', 0.06, 0.03, 0.08, 0.003, { color: 0x24262b, metalness: 0.4, roughness: 0.2 }, x, P + 0.039, z);
    for (let l = 0; l < 4; l++) K.box(bad ? 'ecc' : 'mem', 0.062, 0.002, 0.082, { color: 0x8a6a2a, metalness: 0.8, roughness: 0.3 }, x, P + 0.028 + l * 0.007, z);
    if (bad) K.rbox('ecc', 0.02, 0.004, 0.02, 0.002, { color: 0xff3b3b, emissive: 0xff3b3b, emissiveIntensity: 0.9 }, x, P + 0.056, z);
  }
  // temperature sensor and rising heat
  K.rbox('temp', 0.03, 0.012, 0.03, 0.003, { color: 0xffb36b, metalness: 0.3, emissive: 0xff7a2a, emissiveIntensity: 0.3 }, GX, P + 0.03, 0.2);
  const heat = [-0.06, 0, 0.06].map((d) => [[GX + d, P + 0.05, 0.0], [GX + d * 1.5, P + 0.18, 0.02], [GX + d * 2, P + 0.32, 0.0]]);
  K.flow('temp', 0xff7a2a, heat, { size: 0.01, gap: 0.05, speed: 0.25 });
  // power connector at the back right with a cable
  K.rbox('power', 0.08, 0.04, 0.05, 0.004, { color: 0x2a2e34, metalness: 0.5, roughness: 0.4 }, GX + 0.32, P + 0.034, -0.22);
  const pw = [[GX + 0.32, P + 0.05, -0.25], [GX + 0.32, P + 0.12, -0.4], [GX + 0.45, P + 0.06, -0.6]];
  K.tube('power', pw, 0.008, { color: 0x1c1e22, roughness: 0.6 });
  K.flow('power', 0xffd23a, [pw.slice().reverse()], { size: 0.012, gap: 0.04, speed: 0.35 });
  // nvidia-smi terminal (NVML)
  const TX = -0.6, TZ = 0.05;
  L.screen('smi', (c, W, H) => {
    c.font = F(700, 22); c.fillStyle = '#7bd389'; c.fillText('$ nvidia-smi', 16, 34);
    c.fillStyle = '#9aa4b2'; c.font = F(600, 18); ['GPU-Util', 'Memory-Usage', 'Temp', 'Pwr:Usage/Cap', 'ECC / XID'].forEach((t, i) => { const y = 70 + i * 40; c.fillText(t, 16, y + 14);
      L.rr(c, 190, y, 300, 18, 6, '#1c232c'); const col = ['#5fb3ff', '#a98bff', '#ff9a4d', '#ffd23a', '#ff5a5a'][i]; L.rr(c, 190, y, [250, 190, 160, 210, 30][i], 18, 6, col); });
  }, 0.4, 0.27, TX, P, TZ, null, { stand: 0.1, ry: 0.4 });
  const sq = [[GX - 0.3, P + 0.05, 0.05], [-0.2, P + 0.15, 0.08], [TX + 0.15, P + 0.2, TZ + 0.05]];
  K.tube('smi', sq, 0.003, { color: 0x9aa4b2, roughness: 0.4 });
  K.flow('smi', 0x7bd389, [sq], { size: 0.01, gap: 0.04, speed: 0.3 });
  C('smi', 'nvidia-smi · DCGM → NVML', '#a6e05a', TX, P + 0.47, TZ);
  C('util', 'SM activity ≠ GPU-Util', '#8fc0ff', GX - 0.05, P + 0.16, 0.0);
  C('mem', 'HBM in use · per process', '#c3b0ff', GX - 0.5, P + 0.09, -0.15);
  C('temp', 'too hot → throttling', '#ffb07a', GX, P + 0.4, 0.0);
  C('power', 'nvidia-smi -pl · power cap', '#ffe07a', GX + 0.45, P + 0.2, -0.5);
  C('ecc', 'ECC → row remap · XID in dmesg', '#ff8a8a', GX + 0.45, P + 0.12, 0.34);
  K.pin('smi', [TX + 0.05, P + 0.06, TZ + 0.18]); K.pin('util', [GX - 0.08, P + 0.05, 0.14]); K.pin('mem', [GX - 0.22, P + 0.06, -0.2]);
  K.pin('temp', [GX + 0.03, P + 0.04, 0.26]); K.pin('power', [GX + 0.4, P + 0.05, -0.18]); K.pin('ecc', [GX + 0.25, P + 0.07, 0.3]);
  K.cam('home', [0.0, 1.1, 1.8], [0.0, 0.12, 0.0], { k: 1.0 });
  K.cam('poster', [0.05, 1.05, 1.75], [0.0, 0.12, 0.0], { k: 0.92 });
  K.cam('smi', [-0.2, 0.6, 1.2], [0, 0, 0], { k: 1.6 }); K.cam('util', [0.1, 0.9, 0.8], [0, 0, 0], { k: 2.8 }); K.cam('mem', [0.1, 0.9, 0.9], [0, 0, 0], { k: 1.8 });
  K.cam('temp', [0.1, 0.7, 1.0], [0, 0, 0], { k: 2.6 }); K.cam('power', [0.4, 0.7, 0.9], [0, 0, 0], { k: 2.0 }); K.cam('ecc', [0.4, 0.7, 0.8], [0, 0, 0], { k: 2.4 });
  K.light({ r: 2.5, c: [0, 0.3, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
