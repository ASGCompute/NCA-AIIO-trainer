// DC-AI 1.2 (shares the ASG-CF 2.4 model) · GB200 NVL72 rack: 18 compute trays (10 above, 8 below), 9 NVLink Switch trays in the middle, power shelves top and bottom,
// a copper NVLink spine and liquid manifolds at the back. One compute tray slides out, its cold plates lift to show two GB200 superchips.
// Proportions follow NVIDIA's public photos and specs of GB200 NVL72 (own drawing, simplified, not an official model).
FIG3D.def('dcai-1-2', (K) => {
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const L = K.L, U = 0.0445, W = 0.6, H = 2.24, D = 1.07, TW = 0.44, TD = 0.82, TZ = 0.02;
  const rnd = (() => { let s = 5; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
  const rr = L.rr;
  // ---------- front textures ----------
  const tFront = (kind) => K.tex((g, Wd, Ht) => {
    g.fillStyle = kind === 'sw' ? '#1b1d20' : kind === 'pwr' ? '#202226' : '#17181b'; g.fillRect(0, 0, Wd, Ht);
    if (kind === 'c') {
      for (let i = 0; i < 8; i++) { rr(g, 30 + i * 46, 10, 40, Ht - 20, 3, '#2a2d32', '#4b5057'); g.fillStyle = '#0b0c0e'; g.fillRect(34 + i * 46, 16, 32, Ht - 32); g.fillStyle = '#38d07a'; g.fillRect(64 + i * 46, 14, 3, 4); }
      for (let i = 0; i < 4; i++) { rr(g, 440 + i * 70, 12, 62, Ht - 24, 3, '#8d939a', '#5c6168'); g.fillStyle = '#050506'; g.fillRect(446 + i * 70, 18, 50, Ht - 36); }
      L.hex(g, 730, Wd - 40, 8, Ht - 8, '#08090a', 7, 2.2);
    }
    if (kind === 'sw') { L.hex(g, 30, Wd * 0.6, 8, Ht - 8, '#0a0b0c', 7, 2.4); for (let i = 0; i < 4; i++) { rr(g, Wd * 0.64 + i * 48, 12, 40, Ht - 24, 3, '#8d939a'); g.fillStyle = '#050506'; g.fillRect(Wd * 0.64 + i * 48 + 5, 17, 30, Ht - 34); } g.fillStyle = '#76b900'; g.fillRect(Wd - 40, Ht / 2 - 3, 18, 6); }
    if (kind === 'pwr') for (let i = 0; i < 6; i++) { const x = 20 + i * (Wd - 40) / 6; rr(g, x, 6, (Wd - 40) / 6 - 10, Ht - 12, 4, '#2c2f34', '#4b5057'); L.hex(g, x + 10, x + (Wd - 40) / 6 - 50, 10, Ht - 10, '#111214', 6, 2); g.fillStyle = '#38d07a'; g.fillRect(x + (Wd - 40) / 6 - 34, Ht / 2 - 3, 6, 6); rr(g, x + (Wd - 40) / 6 - 22, 10, 8, Ht - 20, 3, '#7b8189'); }
    rr(g, 4, 6, 12, Ht - 12, 3, '#5b6067'); rr(g, Wd - 16, 6, 12, Ht - 12, 3, '#5b6067');
  }, 1024, 104);
  const fC = tFront('c'), fS = tFront('sw'), fP = tFront('pwr');
  const frameM = { color: 0x1a1b1e, metalness: 0.55, roughness: 0.42 };
  const trayBody = { color: 0x2a2c30, metalness: 0.6, roughness: 0.4 };
  const face = (part, t) => K.mat({ color: 0xffffff, metalness: 0.45, roughness: 0.45 }, part, { map: t });
  const unit = (part, t, y, h = U) => { const b = K.mat(trayBody, part); K.rbox(part, TW, h - 0.002, TD, 0.003, [b, b, b, b, face(part, t), b], 0, y + h / 2, TZ); };

  // ---------- rack frame (no rear door, so the spine shows) ----------
  K.rbox('rack', W, 0.06, D, 0.01, frameM, 0, H - 0.03, 0); K.rbox('rack', W, 0.08, D, 0.01, frameM, 0, 0.06, 0);
  for (const sx of [-1, 1]) K.rbox('rack', 0.016, H - 0.12, D, 0.006, { color: 0x111214, metalness: 0.4, roughness: 0.5 }, sx * (W / 2 - 0.008), H / 2, 0);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) K.rbox('rack', 0.03, H - 0.14, 0.03, 0.005, { color: 0x3a3e44, metalness: 0.7, roughness: 0.35 }, sx * (TW / 2 + 0.025), H / 2, sz * 0.47);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) K.cyl('rack', 0.025, 0.04, 'black', sx * 0.22, 0.02, sz * 0.42, null, null, null, 16);
  K.ao(0.9, 1.4, 0, 0.001, 0, 0.7);

  // ---------- stack: power ×4, compute ×8, switch ×9, compute ×10, power ×4 ----------
  let y = 0.12; const levels = { c: [], s: [] }; let heroY = 0;
  const put = (kind, n) => { for (let i = 0; i < n; i++) { if (kind === 'p') unit('power', fP, y); else if (kind === 's') { unit('switch', fS, y); levels.s.push(y + U / 2); } else { levels.c.push(y + U / 2); if (kind === 'c' && levels.c.length === 13) heroY = y; else unit('rack', fC, y); } y += U; } };
  put('p', 4); y += U; put('c', 8); y += U * 0.5; put('s', 9); y += U * 0.5; put('c', 10); y += U; put('p', 4);
  for (; y < H - 0.12; y += U) K.box('rack', TW, U - 0.002, 0.004, { color: 0x101113, roughness: 0.6 }, 0, y + U / 2, TZ + TD / 2 - 0.004);

  // ---------- hero compute tray ----------
  const tray = K.group(0, heroY, TZ);
  const tb = K.mat(trayBody, 'compute');
  K.rbox('compute', TW, 0.003, TD, 0.001, tb, 0, 0.0015, 0, tray);
  for (const sx of [-1, 1]) K.rbox('compute', 0.003, U - 0.004, TD, 0.001, tb, sx * (TW / 2 - 0.0015), U / 2, 0, tray);
  K.rbox('compute', TW, U - 0.002, 0.012, 0.002, [tb, tb, tb, tb, face('compute', fC), tb], 0, U / 2, TD / 2 - 0.006, tray);
  for (const sx of [-1, 1]) K.rbox('compute', 0.012, 0.03, 0.03, 0.004, { color: 0x8a9098, metalness: 0.8, roughness: 0.3 }, sx * (TW / 2 - 0.02), U / 2, TD / 2 + 0.012, tray);
  // front: NICs and drives behind the panel; rear: NVLink and liquid connectors
  for (let i = 0; i < 4; i++) K.rbox('compute', 0.07, 0.016, 0.16, 0.002, { color: 0x1d2a22, roughness: 0.5 }, 0.04 + i * 0.075 - 0.08, 0.012, TD / 2 - 0.1, tray);
  for (let i = 0; i < 4; i++) K.rbox('compute', 0.08, 0.022, 0.03, 0.003, 'black', -0.15 + i * 0.1, 0.014, -TD / 2 + 0.02, tray);
  for (const sx of [-1, 1]) for (const k of [0, 1]) K.cyl('man', 0.008, 0.03, sx < 0 ? { color: 0x2f74d0, metalness: 0.4, roughness: 0.35 } : { color: 0xd04a3a, metalness: 0.4, roughness: 0.35 }, sx * (0.19 - k * 0.025), 0.02, -TD / 2 + 0.01, tray, 'z', null, 14);
  // two GB200 superchip boards
  const pcbT = K.tex((g, Wd, Ht) => { g.fillStyle = '#0e1d15'; g.fillRect(0, 0, Wd, Ht); for (let i = 0; i < 600; i++) { g.strokeStyle = 'rgba(30,60,40,.9)'; g.lineWidth = 1.2; const x = rnd() * Wd, yy = rnd() * Ht; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + (rnd() < 0.5 ? 40 : 0), yy + (rnd() < 0.5 ? 0 : 40)); g.stroke(); } for (let i = 0; i < 900; i++) { g.fillStyle = rnd() < 0.7 ? '#b48a3c' : '#2f5a40'; g.fillRect(rnd() * Wd, rnd() * Ht, 2, 2); } }, 512, 1024);
  const mirror = (part, c = 0x08090c) => K.mat({ color: c, metalness: 0.25, roughness: 0.16, envMapIntensity: 0.5 }, part);
  const BX = [-0.105, 0.105], GZ = [0.13, -0.02], CZ = -0.19;
  const plates = K.group(0, 0, 0, tray);
  BX.forEach((bx) => {
    K.rbox('superchip', 0.19, 0.002, 0.56, 0.001, K.mat({ color: 0xc4ccc6, metalness: 0.05, roughness: 0.45 }, 'superchip', { map: pcbT }), bx, 0.005, -0.03, tray);
    const caps = []; for (let i = 0; i < 160; i++) caps.push([bx + (rnd() - 0.5) * 0.18, 0.0068, -0.03 + (rnd() - 0.5) * 0.54]);
    K.inst('superchip', 0.0022, 0.0012, 0.0013, { color: 0x6d5a44, roughness: 0.5 }, caps, tray);
    // Blackwell: substrate, two dies, eight HBM3e stacks
    GZ.forEach((gz) => {
      K.rbox('gpu', 0.078, 0.003, 0.07, 0.0008, { color: 0x0c1610, roughness: 0.5 }, bx, 0.0075, gz, tray);
      K.rbox('gpu', 0.06, 0.001, 0.05, 0.0003, { color: 0x3a3c40, metalness: 0.6, roughness: 0.3 }, bx, 0.0095, gz, tray);
      for (const dx of [-0.0085, 0.0085]) K.rbox('gpu', 0.0158, 0.0012, 0.034, 0.0003, mirror('gpu'), bx + dx, 0.0105, gz, tray);
      for (const sx of [-1, 1]) for (let j = 0; j < 4; j++) K.rbox('hbm', 0.0085, 0.0013, 0.0105, 0.0003, mirror('hbm', 0x2a2d33), bx + sx * 0.0235, 0.0105, gz - 0.0175 + j * 0.0117, tray);
      for (const sx of [-1, 1]) for (let j = 0; j < 7; j++) K.rbox('superchip', 0.0055, 0.005, 0.0055, 0.0008, { color: 0x1c1e21, metalness: 0.4, roughness: 0.5 }, bx + sx * 0.05, 0.0085, gz - 0.03 + j * 0.01, tray);
      K.rbox('man', 0.07, 0.012, 0.066, 0.004, { color: 0xb0b3b6, metalness: 1, roughness: 0.28 }, bx, 0.018, gz, plates);
      K.rbox('man', 0.05, 0.004, 0.046, 0.002, { color: 0xc2764a, metalness: 1, roughness: 0.3 }, bx, 0.026, gz, plates);
    });
    // Grace CPU with LPDDR5X around
    K.rbox('superchip', 0.052, 0.003, 0.052, 0.0008, { color: 0x0c1610, roughness: 0.5 }, bx, 0.0075, CZ, tray);
    K.rbox('superchip', 0.028, 0.0012, 0.03, 0.0003, mirror('superchip'), bx, 0.0098, CZ, tray);
    for (const sx of [-1, 1]) for (let j = 0; j < 4; j++) K.rbox('superchip', 0.011, 0.0012, 0.009, 0.0003, { color: 0x1a1b1f, metalness: 0.2, roughness: 0.35 }, bx + sx * 0.035, 0.0086, CZ - 0.018 + j * 0.012, tray);
    K.rbox('man', 0.05, 0.01, 0.05, 0.004, { color: 0xb0b3b6, metalness: 1, roughness: 0.28 }, bx, 0.017, CZ, plates);
    // hoses: plate to plate, then to the rear connectors
    const hose = { color: 0x16171a, roughness: 0.6 };
    K.tube('man', [[bx - 0.02, 0.026, GZ[0] - 0.03], [bx - 0.03, 0.032, (GZ[0] + GZ[1]) / 2], [bx - 0.02, 0.026, GZ[1] + 0.03]], 0.0045, hose, plates);
    K.tube('man', [[bx + 0.02, 0.026, GZ[1] - 0.03], [bx + 0.03, 0.03, (GZ[1] + CZ) / 2], [bx + 0.015, 0.024, CZ + 0.024]], 0.0045, hose, plates);
    K.tube('man', [[bx - 0.015, 0.024, CZ - 0.024], [bx - 0.03, 0.03, CZ - 0.09], [bx < 0 ? -0.19 : 0.165, 0.02, -TD / 2 + 0.04]], 0.0045, hose, plates);
    K.tube('man', [[bx + 0.02, 0.026, GZ[0] + 0.03], [bx + 0.06, 0.032, GZ[0] - 0.05], [bx + 0.065, 0.03, -0.2], [bx < 0 ? -0.165 : 0.19, 0.02, -TD / 2 + 0.04]], 0.0045, hose, plates);
  });
  K.ex(tray, [0, 0, 0.62], 0, 0.5);
  K.ex(plates, [0, 0.2, 0], 0.5, 1);

  // ---------- rear: NVLink spine cartridges with copper cable bundles ----------
  const SPX = [-0.15, -0.05, 0.05, 0.15], SPZ = -0.45;
  const allY = [...levels.c, ...levels.s];
  const yMin = Math.min(...allY) - 0.03, yMax = Math.max(...allY) + 0.03;
  SPX.forEach((x) => {
    K.rbox('spine', 0.07, yMax - yMin, 0.05, 0.006, { color: 0x1b1c1f, metalness: 0.5, roughness: 0.45 }, x, (yMin + yMax) / 2, SPZ - 0.02);
    const cab = []; for (const yy of allY) for (let k = 0; k < 3; k++) cab.push([x - 0.02 + k * 0.02, yy, SPZ + 0.025]);
    K.inst('spine', 0.006, 0.006, 0.04, { color: 0xb87333, metalness: 0.9, roughness: 0.35 }, cab);
    const sleeve = []; for (const yy of allY) for (let k = 0; k < 3; k++) sleeve.push([x - 0.02 + k * 0.02, yy, SPZ + 0.006]);
    K.inst('spine', 0.008, 0.008, 0.012, { color: 0x111214, roughness: 0.6 }, sleeve);
  });
  // ---------- rear: liquid manifolds ----------
  const supM = { color: 0x2f74d0, metalness: 0.45, roughness: 0.35 }, retM = { color: 0xd04a3a, metalness: 0.45, roughness: 0.35 };
  const MX = 0.255, MZ = -0.47;
  K.pipe('man', [[-MX, 0.2, MZ], [-MX, H - 0.04, MZ], [-MX, H + 0.35, MZ]], 0.018, supM);
  K.pipe('man', [[MX, 0.2, MZ], [MX, H - 0.04, MZ], [MX, H + 0.35, MZ]], 0.018, retM);
  const qd = []; levels.c.forEach((yy) => { qd.push([-MX + 0.03, yy, MZ]); qd.push([MX - 0.03, yy, MZ]); });
  K.inst('man', 0.04, 0.012, 0.012, { color: 0xb9bdc1, metalness: 0.9, roughness: 0.3 }, qd);

  // ---------- flows ----------
  const hy = heroY + U / 2, nv = [];
  SPX.forEach((x, i) => { const sy = levels.s[1 + i * 2]; nv.push([[x, hy, -0.38], [x, hy, SPZ + 0.03], [x, sy, SPZ + 0.03], [x, sy, -0.38]]); });
  [levels.c[2], levels.c[6]].forEach((cy, i) => { const x = SPX[i + 1], sy = levels.s[4]; nv.push([[x, cy, -0.38], [x, cy, SPZ + 0.03], [x, sy, SPZ + 0.03], [x, sy, -0.38]]); });
  K.flow('nvlink', 0x9be12a, nv, { size: 0.007, gap: 0.05, speed: 0.25 });
  const cool = [[[-MX, H + 0.3, MZ], [-MX, hy, MZ], [-0.19, hy, -0.4]], [[0.19, hy, -0.4], [MX, hy, MZ], [MX, H + 0.3, MZ]]];
  levels.c.filter((_, i) => i % 4 === 1).forEach((cy) => { cool.push([[-MX, cy + 0.2, MZ], [-MX, cy, MZ], [-0.19, cy, -0.4]]); cool.push([[0.19, cy, -0.4], [MX, cy, MZ], [MX, cy + 0.2, MZ]]); });
  K.flow('cool', 0x58b6ff, cool.filter((_, i) => i % 2 === 0), { size: 0.008, gap: 0.06, speed: 0.3 });
  K.flow('warm', 0xff7a4a, cool.filter((_, i) => i % 2 === 1), { size: 0.008, gap: 0.06, speed: 0.3 });

  // ---------- pins and cameras ----------
  const tz = (e) => TZ + 0.62 * K.ss(0, 0.5, e);
  K.pin('rack', [0.2, H + 0.02, 0.4]);
  K.pin('compute', (e) => [0.2, heroY + U, tz(e) + TD / 2 - 0.02]);
  K.pin('superchip', (e) => [0.105, heroY + 0.012, tz(e) + CZ]);
  K.pin('gpu', (e) => [-0.105, heroY + 0.013, tz(e) + GZ[0]]);
  K.pin('hbm', (e) => [-0.105 + 0.0235, heroY + 0.013, tz(e) + GZ[1]]);
  K.pin('switch', [0.15, levels.s[4], TZ + TD / 2 + 0.01]);
  K.pin('spine', [0.05, (yMin + yMax) / 2, SPZ - 0.05], [0, 0, -1]);
  K.pin('man', (e) => [-MX, H + 0.2, MZ]);
  K.pin('power', [0.15, H - 0.14 - U * 2, TZ + TD / 2 + 0.01]);
  K.cam('home', [1.7, 1.75, 2.9], [0, 1.1, 0.1], { k: 1.0 });
  K.cam('poster', [1.5, 1.7, 2.6], [0, 1.1, 0.25], { k: 0.95 });
  K.cam('rack', [1.7, 1.75, 2.9], [0, 1.1, 0.1], { k: 1.0 });
  K.cam('compute', [0.9, heroY + 0.7, 1.4], [0, heroY, 0.5], { k: 1.1 });
  K.cam('superchip', [0.3, heroY + 0.8, 1.1], [0, heroY, 0.6], { k: 1.15 });
  K.cam('gpu', [0.05, heroY + 0.6, 1.1], [-0.105, heroY, 0.6 + GZ[0]], { k: 2.2 });
  K.cam('hbm', [0.15, heroY + 0.5, 1.0], [-0.105, heroY, 0.6 + GZ[1]], { k: 2.2 });
  K.cam('switch', [0.9, levels.s[4] + 0.35, 1.7], [0, levels.s[4], 0.4], { k: 1.15 });
  K.cam('spine', [-1.2, 1.6, -2.2], [0, 1.1, -0.45], { k: 1.0 });
  K.cam('man', [1.4, 1.8, -2.0], [0, 1.2, -0.45], { k: 1.0 });
  K.cam('power', [1.2, 1.6, 2.4], [0, 1.4, 0.1], { k: 0.95 });
  K.light({ r: 1.4, c: [0, 1.1, 0] });
  K.pin('bus', [0.2, (yMin + yMax) / 2 - 0.3, SPZ - 0.05], [0, 0, -1]);
  K.cam('bus', [1.2, 1.2, -2.2], [0, 1.0, -0.45], { k: 1.0 });
  return { posterE: 0.7, steps: [{ e: 1 }, { e: 0 }, { e: 0 }, { e: 0 }, { e: 0 }, { e: 0 }, { cam: 'home', e: 0 }] };
});
