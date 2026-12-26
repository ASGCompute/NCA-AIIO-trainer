// ASG-CF 3.2 · Rail-optimized leaf/spine: 4 GPU servers (8 NICs each), 8 leaf switches (one per rail), 4 spine switches.
// Cable colour = GPU number (rail). Every leaf links to every spine. Own drawing, simplified (a real cluster has hundreds of nodes).
FIG3D.def('asgf-3-2', (K) => {
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const L = K.L, rr = L.rr, T = K.THREE;
  const RAIL = [0xff6a13, 0xffc233, 0x7bd389, 0x38b6ff, 0x8c7bff, 0xff5fa2, 0xdedede, 0x36d6c8];
  const RAILS = ['#ff6a13', '#ffc233', '#7bd389', '#38b6ff', '#8c7bff', '#ff5fa2', '#dedede', '#36d6c8'];
  const SX = [-0.84, -0.28, 0.28, 0.84], SH = 6 * 0.0445, SD = 0.8;
  const LX = [...Array(8)].map((_, k) => (k - 3.5) * 0.5), LY = 0.95, LZ = 0.1, LD = 0.5;
  const PX = [...Array(4)].map((_, j) => (j - 1.5) * 0.62), PY = 1.62, PZ = -0.05;
  const SWW = 0.44, SWH = 0.0445;

  // ---------- switch front: 32 OSFP cages in two rows, LEDs, a colour band ----------
  const swFace = (band, label) => K.tex((g, W, H) => {
    g.fillStyle = '#1a1c1f'; g.fillRect(0, 0, W, H);
    rr(g, 6, 8, 18, H - 16, 3, '#5b6067'); rr(g, W - 24, 8, 18, H - 16, 3, '#5b6067');
    for (let c = 0; c < 16; c++) for (let r = 0; r < 2; r++) { const x = 70 + c * 54, y = 10 + r * (H / 2 - 4); rr(g, x, y, 46, H / 2 - 16, 3, '#8b9198', '#5b6067'); g.fillStyle = '#060607'; g.fillRect(x + 5, y + 5, 36, H / 2 - 26); g.fillStyle = '#38d07a'; g.fillRect(x + 40, y + 2, 4, 3); }
    g.fillStyle = band; g.fillRect(32, 10, 22, H - 20);
    g.fillStyle = '#d7dbe0'; g.font = '700 22px Inter, Arial, sans-serif'; g.fillText(label, 950, H / 2 + 8);
  }, 1024, 112);
  const body = { color: 0x23262a, metalness: 0.6, roughness: 0.4 };
  function sw(part, x, y, z, band, label) {
    const b = K.mat(body, part), f = K.mat({ color: 0xffffff, metalness: 0.4, roughness: 0.45 }, part, { map: swFace(band, label) });
    K.rbox(part, SWW, SWH, LD, 0.003, [b, b, b, b, f, b], x, y + SWH / 2, z);
    for (const sx of [-1, 1]) K.rbox(part, 0.012, 0.03, 0.004, 0.0015, { color: 0x8c9198, metalness: 0.9, roughness: 0.3 }, x + sx * (SWW / 2 + 0.008), y + SWH / 2, z + LD / 2 - 0.01);
    // a thin stand, so the switch does not float
    K.rbox(part, 0.03, y - 0.02, 0.03, 0.006, { color: 0x2b2e33, metalness: 0.7, roughness: 0.35 }, x, (y - 0.02) / 2, z - LD / 2 + 0.05);
    K.rbox(part, 0.16, 0.012, 0.16, 0.004, { color: 0x2b2e33, metalness: 0.7, roughness: 0.35 }, x, 0.006, z - LD / 2 + 0.05);
    K.ao(0.3, 0.3, x, 0.001, z - LD / 2 + 0.05, 0.5);
  }

  // ---------- servers with 8 coloured NIC cages on the front ----------
  const nicTex = (k) => K.tex((g, W, H) => { g.fillStyle = '#9aa0a7'; g.fillRect(0, 0, W, H); g.fillStyle = '#060607'; g.fillRect(6, 6, W - 12, H - 22); g.fillStyle = RAILS[k]; g.fillRect(0, H - 14, W, 14); g.fillStyle = '#111'; g.font = '700 13px Inter, Arial'; g.fillText(String(k + 1), W / 2 - 4, H - 2); }, 64, 64);
  const NIC = [...Array(8)].map((_, k) => K.mat({ color: 0xffffff, metalness: 0.6, roughness: 0.35 }, 'nic', { map: nicTex(k) }));
  const nicPos = (i, k) => [SX[i] + (k - 3.5) * 0.05, SH - 0.04, SD / 2 + 0.006];
  SX.forEach((x, i) => {
    L.gpuServer('server', x, 0, 0, { u: 6, d: SD });
    K.ao(0.62, 1.0, x, 0.001, 0, 0.7);
    for (let k = 0; k < 8; k++) { const [px, py, pz] = nicPos(i, k); K.box('nic', 0.04, 0.032, 0.012, NIC[k], px, py, pz); }
  });

  // ---------- leaves and spines ----------
  LX.forEach((x, k) => sw('leaf', x, LY, LZ, RAILS[k], 'LEAF ' + (k + 1)));
  PX.forEach((x, j) => sw('spine', x, PY, PZ, '#9fb3c8', 'SPINE ' + (j + 1)));

  // ---------- cables (and the paths the flow dots follow) ----------
  const pts = (arr) => arr.map((p) => p.slice());
  const downPort = (k, i) => [LX[k] - 0.17 + i * 0.05, LY + SWH / 2, LZ + LD / 2 + 0.004];
  const upPort = (k, j) => [LX[k] + 0.03 + j * 0.05, LY + SWH / 2, LZ + LD / 2 + 0.004];
  const spPort = (j, k) => [PX[j] - 0.18 + k * 0.05, PY + SWH / 2, PZ + LD / 2 + 0.004];
  // cables run in tidy trays: straight up, along a tray at their own height, then into the port
  const railCtl = (i, k) => { const a = nicPos(i, k), b = downPort(k, i), z = 0.5 + k * 0.014 + i * 0.0035, y = 0.5 + k * 0.016 + i * 0.004; return [a, [a[0], a[1], z], [a[0], y, z], [b[0], y, z], [b[0], b[1] - 0.004, z], [b[0], b[1] - 0.004, b[2]]]; };
  const upCtl = (k, j) => { const a = upPort(k, j), b = spPort(j, k), z = 0.42 + j * 0.016 + k * 0.0035, y = 1.25 + j * 0.02 + k * 0.004; return [a, [a[0], a[1], z], [a[0], y, z], [b[0], y, z], [b[0], b[1] - 0.004, z], [b[0], b[1] - 0.004, b[2]]]; };
  const RM = RAIL.map((c, k) => K.mat({ color: c, metalness: 0.05, roughness: 0.45 }, k === 0 ? 'rail' : 'cable'));
  const UM = K.mat({ color: 0x4d5560, metalness: 0.1, roughness: 0.5 }, 'up');
  for (let i = 0; i < 4; i++) for (let k = 0; k < 8; k++) K.tube(k === 0 ? 'rail' : 'cable', railCtl(i, k), 0.0042, RM[k], null, { straight: true, seg: 60, radial: 6 });
  for (let k = 0; k < 8; k++) for (let j = 0; j < 4; j++) K.tube('up', upCtl(k, j), 0.0042, UM, null, { straight: true, seg: 60, radial: 6 });
  // plugs on both ends
  const plug = [];
  for (let i = 0; i < 4; i++) for (let k = 0; k < 8; k++) { const p = downPort(k, i); plug.push([p[0], p[1], p[2] + 0.008]); }
  for (let k = 0; k < 8; k++) for (let j = 0; j < 4; j++) { const a = upPort(k, j), b = spPort(j, k); plug.push([a[0], a[1], a[2] + 0.008], [b[0], b[1], b[2] + 0.008]); }
  K.inst('cable', 0.03, 0.02, 0.018, { color: 0x8c9198, metalness: 0.85, roughness: 0.3 }, plug);

  const railPath = (i, k) => pts(railCtl(i, k));
  K.flow('rail', RAIL[0], [0, 1, 2, 3].map((i) => railPath(i, 0)), { size: 0.011, gap: 0.09, speed: 0.35 });
  K.flow('hop', 0xffffff, [railPath(0, 0).concat(railPath(2, 0).reverse())], { size: 0.014, gap: 0.12, speed: 0.4 });
  const ups = []; for (let k = 0; k < 8; k++) for (let j = 0; j < 4; j++) ups.push(pts(upCtl(k, j)));
  K.flow('up', 0x9fd0ff, ups, { size: 0.009, gap: 0.12, speed: 0.35 });
  K.flow('cross', 0xffffff, [railPath(0, 0).concat(pts(upCtl(0, 1)), pts(upCtl(1, 1)).reverse(), railPath(3, 1).reverse())], { size: 0.014, gap: 0.12, speed: 0.5 });

  K.pin('server', [SX[0] - 0.12, SH + 0.02, 0.1]);
  K.pin('nic', nicPos(1, 7));
  K.pin('rail', [SX[0] - 0.4, 0.5, 0.5]);
  K.pin('leaf', [LX[0], LY + 0.07, LZ]);
  K.pin('spine', [PX[0], PY + 0.07, PZ]);
  K.pin('fabric', [PX[3] + 0.2, PY + 0.07, PZ]);
  K.cam('home', [1.2, 1.7, 4.2], [0, 0.85, 0.1], { k: 0.9 });
  K.cam('poster', [1.3, 1.6, 4.0], [0, 0.85, 0.1], { k: 0.92 });
  K.cam('server', [1.0, 1.0, 4.2], [0, 0.3, 0.25], { fit: false });
  K.cam('nic', [SX[1] + 0.6, 0.75, 2.1], [SX[1], 0.22, 0.4], { fit: false });
  K.cam('rail', [1.0, 1.2, 3.4], [-0.6, 0.6, 0.3], { k: 1.0 });
  K.cam('leaf', [0.8, 1.4, 3.6], [0, 0.95, 0.2], { k: 1.0 });
  K.cam('spine', [0.8, 1.9, 3.8], [0, 1.3, 0.1], { k: 1.0 });
  K.light({ r: 2.5, c: [0, 0.9, 0] });
  return { posterE: 0, steps: [{}, {}, {}, { cam: 'rail' }, {}, { cam: 'home' }, { cam: 'home' }, { cam: 'home' }, { cam: 'home' }] };
});
