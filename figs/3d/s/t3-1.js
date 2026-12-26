// NCA-AIIO 3.1 · Management and monitoring: two GPU nodes with a BMC port each on an orange out-of-band network to an OOB switch,
// DCGM Exporter modules on the nodes, metrics flowing to a Prometheus time-series store and on to a Grafana dashboard,
// and a Base Command Manager head node behind. Own drawing, simplified.
FIG3D.def('t3-1', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z);
  L.plinth(0, 0, 1.25, 0.05, 0x76b900);
  const P = 0.05, NX = -0.55;
  // two GPU nodes stacked
  L.gpuServer('node', NX, P, 0.05, { u: 4, w: 0.44, d: 0.6 }); L.gpuServer('node', NX, P + 0.18, 0.05, { u: 4, w: 0.44, d: 0.6 });
  // BMC ports (orange RJ45 blocks) at the front left of each node
  for (const y of [P + 0.03, P + 0.21]) K.rbox('bmc', 0.03, 0.022, 0.02, 0.003, { color: 0xff8a3d, metalness: 0.3, roughness: 0.45 }, NX - 0.17, y, 0.36);
  // OOB switch on a short stand
  K.rbox('oob', 0.3, 0.045, 0.18, 0.004, { color: 0x24272c, metalness: 0.6, roughness: 0.4 }, -1.0, P + 0.1, 0.35); K.cyl('oob', 0.012, 0.08, 'steel', -1.0, P + 0.04, 0.35, null, null, null, 8);
  for (let i = 0; i < 8; i++) K.box('oob', 0.022, 0.016, 0.006, { color: 0x111316 }, -1.12 + i * 0.033, P + 0.1, 0.443);
  const oob = (y) => [[NX - 0.17, y, 0.37], [NX - 0.17, y, 0.45], [-0.85, y, 0.47], [-0.95, P + 0.1, 0.45]];
  K.tube('bmc', oob(P + 0.03), 0.005, { color: 0xff8a3d, roughness: 0.5 }); K.tube('bmc', oob(P + 0.21), 0.005, { color: 0xff8a3d, roughness: 0.5 });
  K.flow('bmc', 0xffa860, [oob(P + 0.03), oob(P + 0.21)].map((p) => p.slice().reverse()), { size: 0.01, gap: 0.05, speed: 0.3 });
  // DCGM Exporter modules on top of the nodes
  K.rbox('dcgm', 0.16, 0.03, 0.1, 0.005, { color: 0x1f2a22, metalness: 0.4, roughness: 0.4, emissive: 0x76b900, emissiveIntensity: 0.12 }, NX + 0.05, P + 0.375, 0.1);
  for (let i = 0; i < 5; i++) K.box('dcgm', 0.012, 0.012, 0.004, { color: 0x76b900, emissive: 0x76b900, emissiveIntensity: 0.8 }, NX - 0.01 + i * 0.03, P + 0.375, 0.152);
  // Prometheus: stacked discs (time-series store)
  const PX = 0.15, PZ = 0.0;
  for (let j = 0; j < 4; j++) K.cyl('prom', 0.13, 0.065, { color: j === 3 ? 0xe6522c : 0x3a3f46, metalness: 0.55, roughness: 0.35 }, PX, P + 0.04 + j * 0.075, PZ, null, null, null, 40);
  const dm = [[NX + 0.13, P + 0.39, 0.1], [NX + 0.35, P + 0.5, 0.1], [PX - 0.1, P + 0.42, PZ + 0.05], [PX - 0.05, P + 0.32, PZ + 0.05]];
  K.tube('dcgm', dm, 0.004, { color: 0x9aa4b2, roughness: 0.4 });
  K.flow('dcgm', 0x8fe05a, [dm], { size: 0.011, gap: 0.04, speed: 0.35 });
  // Grafana dashboard
  const GX = 0.8, GZ = 0.05;
  L.screen('graf', (c, W, H) => {
    c.fillStyle = '#9aa4b2'; c.font = F(700, 26); c.fillText('GPU dashboard', 22, 40);
    const tiles = [['Utilization', '#5fb3ff'], ['Memory', '#a98bff'], ['Temperature', '#ff9a4d'], ['Errors', '#ff5a5a']];
    tiles.forEach(([t, col], i) => { const x = 18 + (i % 2) * 246, y = 60 + Math.floor(i / 2) * 120; L.rr(c, x, y, 232, 108, 10, '#161b22'); c.fillStyle = '#c7cdd6'; c.font = F(600, 20); c.fillText(t, x + 12, y + 28);
      c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); for (let k = 0; k <= 20; k++) { const xx = x + 12 + k * 10.4, yy = y + 88 - (i === 3 ? (k === 15 ? 40 : 4) : 22 + Math.sin(k * 0.6 + i) * 14 + k * 0.6); k ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); });
  }, 0.46, 0.3, GX, P, GZ, null, { stand: 0.14, ry: -0.35 });
  const gq = [[PX + 0.13, P + 0.25, PZ], [0.45, P + 0.25, 0.02], [GX - 0.15, P + 0.22, GZ + 0.04]];
  K.tube('graf', gq, 0.004, { color: 0x9aa4b2, roughness: 0.4 });
  K.flow('graf', 0xffb36b, [gq], { size: 0.011, gap: 0.04, speed: 0.35 });
  // Base Command Manager head node behind, cabled to the nodes
  L.gpuServer('bcm', 0.55, P, -0.6, { u: 2, w: 0.44, d: 0.4 });
  K.tube('bcm', [[0.33, P + 0.05, -0.6], [-0.1, P + 0.05, -0.45], [NX + 0.1, P + 0.1, -0.25]], 0.004, { color: 0x5fb3ff, roughness: 0.5 });
  C('bmc', 'BMC · IPMI / Redfish · OOB', '#ffb07a', -0.85, 0.24, 0.5);
  C('dcgm', 'DCGM Exporter', '#a6e05a', NX + 0.05, P + 0.5, 0.12);
  C('prom', 'Prometheus · time series', '#ff9a7a', PX, P + 0.42, PZ + 0.05);
  C('graf', 'Grafana · dashboards, alerts', '#ffc27a', GX, P + 0.56, GZ);
  C('bcm', 'Base Command Manager', '#8fc0ff', 0.55, P + 0.2, -0.56);
  K.pin('bmc', [NX - 0.17, P + 0.1, 0.42]); K.pin('dcgm', [NX + 0.2, P + 0.39, 0.16]); K.pin('prom', [PX, P + 0.1, PZ + 0.18]);
  K.pin('graf', [GX, P + 0.08, GZ + 0.12]); K.pin('bcm', [0.8, P + 0.06, -0.4]);
  K.cam('home', [0.1, 1.2, 2.3], [0.0, 0.2, 0.0], { k: 0.85 });
  K.cam('poster', [0.15, 1.15, 2.2], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('bmc', [-0.2, 0.8, 1.6], [0, 0, 0], { k: 2.6 }); K.cam('dcgm', [0.0, 0.9, 1.4], [0, 0, 0], { k: 2.4 });
  K.cam('prom', [0.3, 0.8, 1.5], [0, 0, 0], { k: 2.2 }); K.cam('graf', [0.2, 0.6, 1.4], [0, 0, 0], { k: 2.4 }); K.cam('bcm', [0.1, 1.0, 1.4], [0, 0, 0], { k: 2.4 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, { cam: 'home' }] };
});
