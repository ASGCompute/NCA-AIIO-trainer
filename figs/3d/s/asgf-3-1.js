// ASG-CF 3.1 · Scale-up vs scale-out: an open 8-GPU server (NVLink through NVSwitch inside) and three closed servers,
// all cabled to a network switch behind them. Own drawing, simplified.
FIG3D.def('asgf-3-1', (K) => {
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const L = K.L, rr = L.rr;
  const SX = [-0.75, -0.25, 0.25, 0.75], SH = 6 * 0.0445, SD = 0.8;
  const PX = 0, PY = 0.55, PZ = -0.95, PD = 0.5, SWW = 0.44, SWH = 0.0445;

  // ---------- servers ----------
  const open = L.gpuServerOpen('node', SX[0], 0, 0, { d: SD, gpuPart: () => 'gpu', swPart: 'nvswitch' });
  K.ao(0.6, 1.0, SX[0], 0.001, 0, 0.7);
  for (let i = 1; i < 4; i++) { L.gpuServer('node', SX[i], 0, 0, { u: 6, d: SD }); K.ao(0.6, 1.0, SX[i], 0.001, 0, 0.7); }

  // ---------- switch on a stand behind ----------
  const face = K.tex((g, W, H) => {
    g.fillStyle = '#1a1c1f'; g.fillRect(0, 0, W, H); rr(g, 6, 8, 18, H - 16, 3, '#5b6067'); rr(g, W - 24, 8, 18, H - 16, 3, '#5b6067');
    for (let c = 0; c < 16; c++) for (let r = 0; r < 2; r++) { const x = 60 + c * 56, y = 10 + r * (H / 2 - 4); rr(g, x, y, 48, H / 2 - 16, 3, '#8b9198', '#5b6067'); g.fillStyle = '#060607'; g.fillRect(x + 5, y + 5, 38, H / 2 - 26); g.fillStyle = '#38d07a'; g.fillRect(x + 42, y + 2, 4, 3); }
  }, 1024, 112);
  const b = K.mat({ color: 0x23262a, metalness: 0.6, roughness: 0.4 }, 'switch');
  K.rbox('switch', SWW, SWH, PD, 0.003, [b, b, b, b, K.mat({ color: 0xffffff, metalness: 0.4, roughness: 0.45 }, 'switch', { map: face }), b], PX, PY + SWH / 2, PZ);
  K.rbox('switch', 0.03, PY - 0.02, 0.03, 0.006, { color: 0x2b2e33, metalness: 0.7, roughness: 0.35 }, PX, (PY - 0.02) / 2, PZ - 0.1);
  K.rbox('switch', 0.18, 0.012, 0.18, 0.004, { color: 0x2b2e33, metalness: 0.7, roughness: 0.35 }, PX, 0.006, PZ - 0.1);
  K.ao(0.3, 0.3, PX, 0.001, PZ - 0.1, 0.5);

  // ---------- network cables: 4 per server (a real node has 8), along a tray to the switch ----------
  const top = (i) => (i === 0 ? 0.12 : SH);
  const cab = (i, c) => { const x = SX[i] - 0.09 + c * 0.06, y = 0.36 + i * 0.012 + c * 0.003, z = -0.55 - c * 0.012, px = PX - 0.19 + (i * 4 + c) * 0.024; return [[x, top(i) - 0.03, -SD / 2], [x, top(i) - 0.03, -SD / 2 - 0.06], [x, y, -SD / 2 - 0.06], [x, y, z], [px, y, z], [px, PY + SWH / 2, z], [px, PY + SWH / 2, PZ + PD / 2]]; };
  const CM = K.mat({ color: 0x4f6a8a, metalness: 0.1, roughness: 0.45 }, 'net');
  const NET = []; for (let i = 0; i < 4; i++) for (let c = 0; c < 4; c++) { const p = cab(i, c); NET.push(p); K.tube('net', p, 0.004, CM, null, { straight: true, seg: 70, radial: 6 }); }
  const plugs = NET.map((p) => [p[6][0], p[6][1], p[6][2] + 0.008]).concat(NET.map((p) => [p[0][0], p[0][1], p[0][2] - 0.008]));
  K.inst('net', 0.02, 0.016, 0.018, { color: 0x8c9198, metalness: 0.85, roughness: 0.3 }, plugs);

  // ---------- flows ----------
  const nv = []; const g = open.gpus, s = open.sws;
  for (let i = 0; i < 8; i++) { const j = (i + 3) % 8, k = i % 4; nv.push([[g[i][0], 0.09, g[i][2]], [s[k][0], 0.04, s[k][2]], [g[j][0], 0.09, g[j][2]]]); }
  K.flow('nvlink', 0x9be12a, nv, { size: 0.004, gap: 0.03, speed: 0.25 });
  const rev = (p) => p.slice().reverse();
  K.flow('net', 0x6fc3ff, [NET[1].concat(rev(NET[9])), NET[6].concat(rev(NET[14])), NET[11].concat(rev(NET[2]))], { size: 0.008, gap: 0.08, speed: 0.3 });

  K.pin('node', [SX[0] - 0.22, 0.13, 0.25]);
  K.pin('gpu', [g[4][0], 0.09, g[4][2]]);
  K.pin('nvswitch', [s[2][0], 0.04, s[2][2]]);
  K.pin('net', [SX[2], 0.4, -0.55]);
  K.pin('switch', [PX + 0.15, PY + 0.07, PZ]);
  K.cam('home', [-1.2, 1.3, 2.6], [0, 0.25, -0.25], { k: 0.9 });
  K.cam('poster', [-1.25, 1.25, 2.5], [0, 0.22, -0.25], { k: 0.92 });
  K.cam('node', [SX[0] - 0.75, 0.85, 1.3], [SX[0], 0.06, 0], { fit: false });
  K.cam('gpu', [SX[0] - 0.4, 0.7, 0.6], [SX[0], 0.07, -0.16], { fit: false });
  K.cam('nvswitch', [SX[0] - 0.4, 0.7, 0.6], [SX[0], 0.07, -0.16], { fit: false });
  K.cam('net', [-0.9, 1.1, 1.8], [0.1, 0.3, -0.5], { fit: false });
  K.cam('switch', [-0.6, 1.0, 1.4], [0, 0.4, -0.7], { fit: false });
  K.light({ r: 1.6, c: [0, 0.2, -0.2] });
  return { posterE: 0, steps: [{}, {}, {}, { cam: 'nvswitch' }, {}, {}, { cam: 'home' }, { cam: 'home' }] };
});
