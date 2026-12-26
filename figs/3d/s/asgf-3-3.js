// ASG-CF 3.3 · Training storage: 2 GPU servers, 4 NVMe storage servers (2U, 24 bays) in an open frame, 2 hard-drive JBODs for the cold tier,
// a storage switch behind on its own network. One NVMe drive slides out. Own drawing, simplified.
FIG3D.def('asgf-3-3', (K) => {
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const L = K.L, rr = L.rr, U = 0.0445;
  const GX = [-1.0, -0.5], GD = 0.8, GH = 6 * U;
  const FX = 0.42, ND = 0.7, NY = [0.08, 0.08 + 2 * U, 0.08 + 4 * U, 0.08 + 6 * U];
  const CX = 1.02, CY = [0.04, 0.04 + 4 * U];
  const PX = -0.25, PY = 0.75, PZ = -0.95, PD = 0.5, SWW = 0.44, SWH = U;

  // ---------- textures ----------
  const tNvme = K.tex((g, W, H) => {
    g.fillStyle = '#25282d'; g.fillRect(0, 0, W, H); rr(g, 4, 6, 16, H - 12, 3, '#5b6067'); rr(g, W - 20, 6, 16, H - 12, 3, '#5b6067');
    for (let i = 0; i < 24; i++) { const x = 30 + i * 40; rr(g, x, 8, 34, H - 16, 3, '#3a3e44', '#575c63'); g.fillStyle = '#16181b'; g.fillRect(x + 4, 14, 26, H - 40); g.fillStyle = i % 7 === 3 ? '#38b6ff' : '#38d07a'; g.fillRect(x + 12, H - 22, 10, 4); }
  }, 1024, 112);
  const tJbod = K.tex((g, W, H) => {
    g.fillStyle = '#202226'; g.fillRect(0, 0, W, H); rr(g, 4, 8, 18, H - 16, 4, '#5b6067'); rr(g, W - 22, 8, 18, H - 16, 4, '#5b6067');
    for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) { const x = 34 + i * 79, y = 12 + r * (H - 20) / 3; rr(g, x, y, 72, (H - 20) / 3 - 8, 4, '#2e3136', '#474c53'); L.hex(g, x + 6, x + 58, y + 6, y + (H - 20) / 3 - 16, '#121315', 6, 2); g.fillStyle = '#38d07a'; g.fillRect(x + 62, y + 6, 4, 4); }
  }, 1024, 220);
  const tSw = K.tex((g, W, H) => {
    g.fillStyle = '#1a1c1f'; g.fillRect(0, 0, W, H); rr(g, 6, 8, 18, H - 16, 3, '#5b6067'); rr(g, W - 24, 8, 18, H - 16, 3, '#5b6067');
    for (let c = 0; c < 16; c++) for (let r = 0; r < 2; r++) { const x = 60 + c * 56, y = 10 + r * (H / 2 - 4); rr(g, x, y, 48, H / 2 - 16, 3, '#8b9198', '#5b6067'); g.fillStyle = '#060607'; g.fillRect(x + 5, y + 5, 38, H / 2 - 26); }
    g.fillStyle = '#c77dff'; g.fillRect(30, 10, 20, H - 20);
  }, 1024, 112);
  const box = (part, w, h, d, tex, x, y, z) => { const b = K.mat({ color: 0x2a2c30, metalness: 0.6, roughness: 0.4 }, part); K.box(part, w, h - 0.002, d, [b, b, b, b, K.mat({ color: 0xffffff, metalness: 0.4, roughness: 0.45 }, part, { map: tex }), b], x, y + h / 2, z); };

  // ---------- GPU servers ----------
  GX.forEach((x) => { L.gpuServer('gpu', x, 0, 0, { u: 6, d: GD }); K.ao(0.6, 1.0, x, 0.001, 0, 0.7); });

  // ---------- storage frame with 4 NVMe servers, one drive slides out ----------
  const post = { color: 0x1e2024, metalness: 0.6, roughness: 0.4 };
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) K.rbox('store', 0.03, 0.5, 0.03, 0.004, post, FX + sx * 0.25, 0.25, sz * (ND / 2 - 0.02));
  K.rbox('store', 0.56, 0.02, ND, 0.004, post, FX, 0.02, 0);
  NY.forEach((y) => box('store', 0.44, 2 * U, ND, tNvme, FX, y, 0));
  K.ao(0.8, 1.0, FX, 0.001, 0, 0.7);
  const drv = K.group(FX - 0.22 + (30 + 12 * 40 + 17) / 1024 * 0.44, NY[1] + U, ND / 2 - 0.09);
  K.rbox('nvme', 0.0125, 0.068, 0.18, 0.002, { color: 0x9aa0a7, metalness: 0.85, roughness: 0.3 }, 0, 0, 0, drv);
  K.rbox('nvme', 0.0128, 0.07, 0.012, 0.002, { color: 0x3a3e44, metalness: 0.5, roughness: 0.4 }, 0, 0, 0.094, drv);
  K.box('nvme', 0.0005, 0.04, 0.12, K.mat({ color: 0xffffff, roughness: 0.7 }, 'nvme', { map: K.tex((g, W, H) => { g.fillStyle = '#f2f2ee'; g.fillRect(0, 0, W, H); g.fillStyle = '#111'; g.font = '700 28px Inter, Arial'; g.fillText('NVMe', 14, 44); g.font = '500 18px monospace'; g.fillText('15.36 TB', 14, 80); }, 256, 128) }), 0.0066, 0, 0, drv);
  K.ex(drv, [0, 0, 0.16], 0, 1);

  // ---------- cold tier: two hard-drive JBODs ----------
  CY.forEach((y) => box('cold', 0.44, 4 * U, 0.9, tJbod, CX, y, -0.05));
  K.ao(0.6, 1.1, CX, 0.001, -0.05, 0.7);

  // ---------- storage switch and cables ----------
  box('snet', SWW, SWH, PD, tSw, PX, PY, PZ);
  K.rbox('snet', 0.03, PY - 0.02, 0.03, 0.006, post, PX, (PY - 0.02) / 2, PZ - 0.1);
  K.rbox('snet', 0.18, 0.012, 0.18, 0.004, post, PX, 0.006, PZ - 0.1);
  K.ao(0.3, 0.3, PX, 0.001, PZ - 0.1, 0.5);
  let port = 0;
  const cab = (x, y, zBack, lane) => { const px = PX - 0.19 + (port++) * 0.026, ty = 0.55 + lane * 0.012, tz = -0.6 - lane * 0.012; return [[x, y, zBack], [x, y, zBack - 0.05], [x, ty, zBack - 0.05], [x, ty, tz], [px, ty, tz], [px, PY + SWH / 2, tz], [px, PY + SWH / 2, PZ + PD / 2]]; };
  const CM = K.mat({ color: 0xa86fd6, metalness: 0.1, roughness: 0.45 }, 'snet');
  const G = GX.map((x, i) => [0, 1].map((c) => cab(x - 0.06 + c * 0.12, GH - 0.03, -GD / 2, i * 2 + c)));
  const S = NY.map((y, i) => cab(FX + 0.1, y + U, -ND / 2, 4 + i));
  const C = CY.map((y, i) => cab(CX + 0.1, y + 2 * U, -0.5, 8 + i));
  [...G.flat(), ...S, ...C].forEach((p) => K.tube('snet', p, 0.004, CM, null, { straight: true, seg: 70, radial: 6 }));

  const rev = (p) => p.slice().reverse();
  K.flow('read', 0x6fc3ff, S.map((p) => p.concat(rev(G[0][0]))), { size: 0.008, gap: 0.07, speed: 0.32 });
  K.flow('ckpt', 0xffa14a, [G[0][1].concat(rev(S[0])), G[1][0].concat(rev(S[2])), G[1][1].concat(rev(S[3])), G[0][0].concat(rev(S[1]))], { size: 0.009, gap: 0.05, speed: 0.38 });
  K.flow('tier', 0xc9b6e8, [S[1].concat(rev(C[0])), S[3].concat(rev(C[1]))], { size: 0.008, gap: 0.08, speed: 0.25 });

  K.pin('gpu', [GX[0] - 0.12, GH + 0.03, 0.1]);
  K.pin('store', [FX - 0.18, NY[3] + 2 * U + 0.03, 0.1]);
  K.pin('nvme', (e) => [drv.position.x, NY[1] + U + 0.04, ND / 2 - 0.02 + 0.16 * K.ss(0, 1, e)]);
  K.pin('pfs', [FX + 0.18, NY[3] + 2 * U + 0.03, -0.1]);
  K.pin('snet', [PX + 0.16, PY + 0.07, PZ]);
  K.pin('ckpt', [GX[1] + 0.12, GH + 0.03, 0.1]);
  K.pin('cold', [CX, CY[1] + 4 * U + 0.03, 0.1]);
  K.cam('home', [0.6, 1.4, 2.9], [0, 0.3, -0.25], { k: 0.9 });
  K.cam('poster', [0.7, 1.35, 2.8], [0, 0.3, -0.25], { k: 0.92 });
  K.cam('gpu', [-0.3, 0.9, 2.0], [-0.75, 0.15, 0], { k: 1.1 });
  K.cam('store', [1.0, 0.8, 1.6], [FX, 0.25, 0.1], { k: 1.3 });
  K.cam('nvme', [FX + 0.5, 0.45, 1.2], [FX, 0.17, 0.35], { k: 3.2 });
  K.cam('pfs', [0.6, 1.4, 2.9], [0, 0.3, -0.25], { k: 0.9 });
  K.cam('snet', [-1.0, 1.3, 1.9], [-0.2, 0.45, -0.6], { k: 0.85 });
  K.cam('ckpt', [0.6, 1.4, 2.9], [0, 0.3, -0.25], { k: 0.9 });
  K.cam('cold', [1.7, 0.9, 1.6], [CX, 0.2, 0], { k: 1.6 });
  K.light({ r: 2, c: [0, 0.3, -0.2] });
  return { posterE: 1, steps: [{}, {}, { e: 1 }, {}, {}, {}, { cam: 'home' }, {}, { cam: 'home' }] };
});
