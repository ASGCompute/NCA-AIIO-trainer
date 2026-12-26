// NCA-AIIO 2.1 · DGX H100, cut away: an open 8-GPU chassis (eight H100 SXM5 under heatsinks, four NVSwitch chips between them), two CPUs with
// DIMM rows, front drive bays (2 M.2 boot + 8 U.2 cache), eight OSFP 400G ports at the rear and six power supplies. Own drawing, simplified.
FIG3D.def('t2-1', (K) => {
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const L = K.L, rr = L.rr, D = 0.8;
  const srv = L.gpuServerOpen('srv', 0, 0, 0, { d: D, gpuPart: () => 'gpu', swPart: 'nvs', cpuPart: 'cpu' });
  K.ao(0.62, 1.0, 0, 0.001, 0, 0.75);

  // ---------- rear: 8 OSFP network ports and 4 power supplies ----------
  const osfp = K.tex((g, W, H) => { g.fillStyle = '#9aa0a7'; g.fillRect(0, 0, W, H); g.fillStyle = '#060607'; g.fillRect(6, 6, W - 12, H - 12); g.fillStyle = '#38d07a'; g.fillRect(W - 12, 2, 8, 3); }, 64, 48);
  const om = K.mat({ color: 0xffffff, metalness: 0.7, roughness: 0.32 }, 'net', { map: osfp });
  for (let k = 0; k < 8; k++) K.box('net', 0.034, 0.024, 0.05, om, -0.14 + k * 0.04, 0.09, -D / 2 - 0.02);
  K.rbox('net', 0.34, 0.034, 0.012, 0.003, { color: 0x2a2c30, metalness: 0.6, roughness: 0.4 }, 0, 0.09, -D / 2 - 0.002);
  const psuT = K.tex((g, W, H) => { g.fillStyle = '#2a2d31'; g.fillRect(0, 0, W, H); L.hex(g, 8, W * 0.7, 6, H - 6, '#0f1012', 6, 2); rr(g, W * 0.76, 8, W * 0.18, H - 16, 4, '#7b8189'); g.fillStyle = '#38d07a'; g.fillRect(W * 0.72, H / 2 - 3, 6, 6); }, 256, 64);
  const pb = K.mat({ color: 0x2a2c30, metalness: 0.6, roughness: 0.4 }, 'psu'), pf = K.mat({ color: 0xffffff, metalness: 0.4, roughness: 0.45 }, 'psu', { map: psuT });
  for (let k = 0; k < 6; k++) K.box('psu', 0.068, 0.036, 0.06, [pb, pb, pb, pb, pb, pf], -0.19 + k * 0.076, 0.03, -D / 2 - 0.025);

  // ---------- front: drive bays ----------
  for (let k = 0; k < 8; k++) { K.rbox('store', 0.036, 0.05, 0.03, 0.003, { color: 0x3a3f46, metalness: 0.6, roughness: 0.4 }, -0.17 + k * 0.042, 0.045, D / 2 + 0.02); K.box('store', 0.006, 0.006, 0.004, { color: 0x38d07a, emissive: 0x38d07a }, -0.17 + k * 0.042 + 0.012, 0.06, D / 2 + 0.036); }
  for (let k = 0; k < 2; k++) K.rbox('store', 0.08, 0.006, 0.022, 0.002, { color: 0x1b3a2a }, 0.24, 0.02 + k * 0.012, D / 2 - 0.05);
  // ---------- flows ----------
  const G8 = srv.gpus, SW = srv.sws, brd = [], nvs = [], net = [];
  G8.forEach((p, i) => { const sw = SW[i % SW.length]; brd.push([[p[0], 0.03, p[2]], [sw[0], 0.03, sw[2]]]); });
  SW.forEach((p, i) => { const q = SW[(i + 1) % SW.length]; nvs.push([[p[0], 0.05, p[2]], [p[0], 0.08, (p[2] + q[2]) / 2], [q[0], 0.05, q[2]]]); });
  G8.forEach((p, k) => net.push([[p[0], 0.06, p[2]], [p[0], 0.09, -D / 2 + 0.02], [-0.14 + k * 0.04, 0.09, -D / 2 - 0.04]]));
  K.flow('board', 0x9be12a, brd, { size: 0.006, gap: 0.04, speed: 0.25 });
  K.flow('nvs', 0xc6ff5a, nvs, { size: 0.007, gap: 0.04, speed: 0.3 });
  K.flow('net', 0x3fc1c9, net, { size: 0.006, gap: 0.05, speed: 0.3 });

  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.08, t.length * 0.011), 0.03, x, y, z, null, o);
  C('gpu', '8 × H100 SXM5 · 640 GB HBM3', '#a6e05a', 0, 0.22, -0.05); C('nvs', '4 × NVSwitch · all-to-all', '#c6ff5a', 0, 0.17, -0.2);
  C('cpu', '2 CPUs · 2 TB DDR5', '#8fc0ff', -0.05, 0.12, D * 0.3); C('store', 'M.2 boot + 8 × U.2 cache', '#c0c5cc', 0, 0.12, D / 2 + 0.06);
  C('net', '8 × 400G to the fabric', '#7ee0e6', 0, 0.16, -D / 2 - 0.06, { ry: Math.PI }); C('psu', '6 × 3.3 kW · 4+2', '#ffc233', 0, 0.09, -D / 2 - 0.07, { ry: Math.PI });
  const g = srv.gpus, s = srv.sws;
  K.pin('gpu', [g[1][0], 0.09, g[1][2]]);
  K.pin('nvs', [s[1][0], 0.04, s[1][2]]);
  K.pin('net', [0.12, 0.12, -D / 2 - 0.03]);
  K.pin('store', [-0.17, 0.08, D / 2 + 0.04]);
  K.pin('cpu', [-0.1, 0.05, D * 0.2]);
  K.pin('psu', [-0.165, 0.05, -D / 2 - 0.05]);
  K.cam('home', [-0.55, 0.95, 1.35], [0.0, 0.08, 0.0], { k: 0.92 });
  K.cam('poster', [-0.6, 0.9, 1.3], [0.0, 0.08, 0.0], { k: 0.95 });
  K.cam('gpu', [-0.35, 0.75, 0.6], [0, 0.07, -0.15], { k: 1.3 });
  K.cam('nvs', [-0.3, 0.7, 0.5], [0, 0.05, -0.16], { k: 2.4 });
  K.cam('net', [-0.4, 0.45, -1.0], [0, 0.07, -0.4], { k: 1.6 });
  K.cam('store', [-0.2, 0.5, 1.3], [0, 0.05, D / 2], { k: 1.6 });
  K.cam('cpu', [-0.35, 0.6, 0.75], [0, 0.04, 0.16], { k: 1.8 });
  K.cam('psu', [0.35, 0.35, -1.0], [0, 0.04, -0.42], { k: 1.6 });
  K.light({ r: 1.0, c: [0.1, 0.1, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
