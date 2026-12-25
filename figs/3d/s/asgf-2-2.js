// ASG-CF 2.2 · HGX H100 8-GPU board: eight H100 SXM5 modules under finned heatsinks, four NVSwitch chips; one heatsink lifts, its module rises.
// Proportions follow NVIDIA's public photos and specs of the HGX H100 board and the H100 SXM5 module (own drawing, simplified, not an official model).
FIG3D.def('asgf-2-2', (K) => {
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const BW = 0.44, BD = 0.6, rnd = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();

  // ---------- textures ----------
  // solder mask with traces, pads, silkscreen; the same drawing in grey is the bump map
  const pcbDraw = (bump) => (g, W, H) => {
    g.fillStyle = bump ? '#000' : '#0e1d15'; g.fillRect(0, 0, W, H);
    g.lineCap = 'round';
    for (let i = 0; i < 900; i++) {
      const x = rnd() * W, y = rnd() * H, l = 20 + rnd() * 120, hor = rnd() < 0.5;
      g.strokeStyle = bump ? '#777' : 'rgba(30,60,40,.9)'; g.lineWidth = 1 + rnd() * 1.6;
      g.beginPath(); g.moveTo(x, y); if (hor) { g.lineTo(x + l, y); g.lineTo(x + l + 10, y + 10); } else { g.lineTo(x, y + l); g.lineTo(x + 10, y + l + 10); } g.stroke();
    }
    for (let i = 0; i < 1400; i++) { g.fillStyle = bump ? '#999' : (rnd() < 0.7 ? '#b48a3c' : '#2f5a40'); const s = rnd() < 0.8 ? 2 : 4; g.fillRect(rnd() * W, rnd() * H, s, s); }
    if (!bump) {
      g.fillStyle = 'rgba(235,240,235,.75)'; g.font = '600 13px monospace';
      for (let i = 0; i < 160; i++) g.fillText(['C', 'R', 'L', 'U', 'Q', 'TP'][i % 6] + Math.floor(rnd() * 9000 + 100), rnd() * W, rnd() * H);
      g.strokeStyle = 'rgba(235,240,235,.55)'; g.lineWidth = 1.5;
      for (let i = 0; i < 90; i++) { const x = rnd() * W, y = rnd() * H, w = 10 + rnd() * 30, h = 6 + rnd() * 16; g.strokeRect(x, y, w, h); }
    }
  };
  const pcbMap = K.tex(pcbDraw(false), 1024, 1024), pcbBump = K.tex(pcbDraw(true), 1024, 1024);
  const pcb = K.mat({ color: 0xc4ccc6, metalness: 0.05, roughness: 0.42 }, 'board', { map: pcbMap, bumpMap: pcbBump, bumpScale: 0.0006 });
  // silkscreen labels: GPU slots and the board name, drawn on a transparent sheet laid on the board
  const silk = K.tex((g, W, H) => {
    g.clearRect(0, 0, W, H); g.fillStyle = 'rgba(240,244,240,.9)'; g.font = '700 16px Inter, sans-serif';
    const lab = [['GPU0', 0.05, 0.93], ['GPU1', 0.30, 0.93], ['GPU2', 0.55, 0.93], ['GPU3', 0.80, 0.93], ['GPU4', 0.05, 0.69], ['GPU5', 0.30, 0.69], ['GPU6', 0.55, 0.69], ['GPU7', 0.80, 0.69]];
    lab.forEach(([t, x, y]) => g.fillText(t, x * W, y * H));
    ['NVSW0', 'NVSW1', 'NVSW2', 'NVSW3'].forEach((t, i) => g.fillText(t, (0.06 + i * 0.25) * W, 0.36 * H));
    g.font = '700 15px monospace'; g.fillText('HGX H100 8-GPU BASEBOARD', 0.05 * W, 0.08 * H); g.fillText('REV A01', 0.72 * W, 0.08 * H);
  }, 1024, 1400);
  const brushed = K.tex((g, W, H) => { g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,0'},${0.04 + rnd() * 0.08})`; g.fillRect(0, y, W, 1); } }, 256, 256);
  const alu = K.mat({ color: 0xd4d8dc, metalness: 0.9, roughness: 0.32 }, null, { roughnessMap: brushed });
  const nickel = K.mat({ color: 0xa9abad, metalness: 1, roughness: 0.3 });
  const copper = K.mat({ color: 0xc2764a, metalness: 1, roughness: 0.26 });
  const mirror = (part, c = 0x08090c) => K.mat({ color: c, metalness: 0.2, roughness: 0.16, envMapIntensity: 0.45 }, part);
  const screwTex = K.tex((g, W, H) => { const gr = g.createRadialGradient(W / 2, H / 2, 2, W / 2, H / 2, W / 2); gr.addColorStop(0, '#e6e8ea'); gr.addColorStop(1, '#8e9398'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.fillStyle = '#2a2d31'; g.fillRect(W * 0.44, H * 0.18, W * 0.12, H * 0.64); g.fillRect(W * 0.18, H * 0.44, W * 0.64, H * 0.12); }, 64, 64);
  const screwM = K.mat({ color: 0xffffff, metalness: 0.9, roughness: 0.3 }, null, { map: screwTex });
  const conTex = K.tex((g, W, H) => { g.fillStyle = '#141517'; g.fillRect(0, 0, W, H); g.fillStyle = '#050506'; for (let x = 6; x < W - 4; x += 9) for (let y = 6; y < H - 4; y += 9) g.fillRect(x, y, 5, 5); }, 256, 64);
  const dieMark = K.tex((g, W, H) => { g.fillStyle = '#0d0e12'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(160,170,190,.28)'; g.font = '600 22px monospace'; g.fillText('GH100', 18, 40); g.font = '500 15px monospace'; g.fillText('TAIWAN', 18, 62); }, 256, 256);
  const label = K.tex((g, W, H) => { g.fillStyle = '#f2f2ee'; g.fillRect(0, 0, W, H); g.fillStyle = '#111'; for (let x = 10; x < W * 0.62; x += 3) if (rnd() < 0.55) g.fillRect(x, 10, 2, H * 0.55); g.font = '600 12px monospace'; g.fillText('S/N 1650' + Math.floor(rnd() * 9e5), 10, H - 10); }, 256, 64);

  // ---------- baseboard ----------
  K.rbox('board', BW, 0.0024, BD, 0.001, pcb, 0, 0.0012, 0);
  const silkM = K.mat({ color: 0xffffff, transparent: true, roughness: 0.5, metalness: 0 }, 'board', { map: silk, depthWrite: false });
  K.box('board', BW - 0.01, 0.0001, BD - 0.01, silkM, 0, 0.00246, 0);
  // steel stiffener rails on the long edges, standoffs with screws in the corners
  for (const sx of [-1, 1]) K.rbox('board', 0.008, 0.006, BD - 0.02, 0.0015, alu, sx * (BW / 2 - 0.006), 0.0054, 0);
  for (const [x, z] of [[-0.2, -0.28], [0.2, -0.28], [-0.2, 0.28], [0.2, 0.28], [0, -0.21], [0, 0.11]]) { K.cyl('board', 0.0042, 0.0012, 'gold', x, 0.003, z, null, null, null, 18); K.cyl('board', 0.0028, 0.0018, screwM, x, 0.0042, z, null, null, null, 18); }
  // small parts: capacitors and resistors scattered outside the GPU and switch areas
  const comps = [], caps = [];
  for (let i = 0; i < 900; i++) {
    const x = (rnd() - 0.5) * (BW - 0.03), z = (rnd() - 0.5) * (BD - 0.03);
    const inGpu = [-0.165, -0.055, 0.055, 0.165].some((gx) => Math.abs(x - gx) < 0.052) && (Math.abs(z - 0.19) < 0.062 || Math.abs(z - 0.045) < 0.062);
    const inSw = Math.abs(z + 0.135) < 0.045 && [-0.165, -0.055, 0.055, 0.165].some((gx) => Math.abs(x - gx) < 0.04);
    if (inGpu || inSw) continue;
    (rnd() < 0.75 ? comps : caps).push([x, 0.0029, z]);
  }
  K.inst('board', 0.0016, 0.0009, 0.0009, { color: 0x6d5a44, roughness: 0.55 }, comps);
  K.inst('board', 0.0028, 0.0014, 0.0016, { color: 0x2a2c30, roughness: 0.5 }, caps);
  // power stages along the board between GPU rows: dark inductors in long rows
  const ind = [];
  for (let i = 0; i < 30; i++) for (const z of [0.117, -0.03]) ind.push([-0.2 + i * 0.0138, 0.0048, z]);
  K.inst('board', 0.009, 0.0048, 0.009, { color: 0x3c3f44, metalness: 0.55, roughness: 0.38 }, ind);
  // host connectors along the rear edge and power connectors at the front
  const conM = K.mat({ color: 0xffffff, roughness: 0.6, metalness: 0.1 }, 'board', { map: conTex });
  for (let i = 0; i < 6; i++) K.rbox('board', 0.062, 0.014, 0.014, 0.0015, [conM, conM, conM, conM, conM, conM], -0.18 + i * 0.072, 0.0094, -0.283);
  for (let i = 0; i < 4; i++) K.rbox('board', 0.034, 0.012, 0.016, 0.0015, [conM, conM, conM, conM, conM, conM], -0.15 + i * 0.1, 0.0084, 0.284);

  // ---------- H100 SXM5 module ----------
  const MW = 0.098, MD = 0.082;
  function module(parent, hero) {
    const m = K.group(0, 0, 0, parent);
    const pid = hero ? 'module' : 'board';
    const mpcb = K.mat({ color: 0xffffff, metalness: 0.05, roughness: 0.4 }, pid, { map: pcbMap, bumpMap: pcbBump, bumpScale: 0.0004 });
    K.rbox(pid, MW, 0.0018, MD, 0.0008, mpcb, 0, 0.0009, 0, m);
    for (const z of [-0.026, 0.026]) K.rbox(pid, 0.042, 0.005, 0.009, 0.001, 'black', 0, -0.0025, z, m);
    for (const [x, z] of [[-0.045, -0.037], [0.045, -0.037], [-0.045, 0.037], [0.045, 0.037]]) { K.cyl(pid, 0.0026, 0.0003, 'gold', x, 0.0019, z, m, null, null, 16); }
    if (!hero) { K.box(pid, 0.06, 0.004, 0.056, 'substrate', 0, 0.003, 0, m); return m; }
    // stiffener frame around the package
    const fr = nickel;
    K.rbox(pid, 0.066, 0.0016, 0.004, 0.0006, fr, 0, 0.0026, 0.0305, m); K.rbox(pid, 0.066, 0.0016, 0.004, 0.0006, fr, 0, 0.0026, -0.0305, m);
    K.rbox(pid, 0.004, 0.0016, 0.057, 0.0006, fr, 0.031, 0.0026, 0, m); K.rbox(pid, 0.004, 0.0016, 0.057, 0.0006, fr, -0.031, 0.0026, 0, m);
    // package: substrate, interposer, die with laser marking, six HBM sites (five stacks + one spacer)
    K.rbox('die', 0.054, 0.0022, 0.05, 0.0006, { color: 0x0c1610, metalness: 0.05, roughness: 0.5 }, 0, 0.003, 0, m);
    K.rbox('die', 0.047, 0.0008, 0.037, 0.0003, { color: 0x3a3c40, metalness: 0.6, roughness: 0.3 }, 0, 0.0045, 0, m);
    const dm = K.mat({ color: 0xffffff, metalness: 0.2, roughness: 0.16, envMapIntensity: 0.45 }, 'die', { map: dieMark });
    K.rbox('die', 0.0262, 0.0012, 0.031, 0.0003, [mirror('die'), mirror('die'), dm, mirror('die'), mirror('die'), mirror('die')], 0, 0.0055, 0, m);
    for (const sx of [-1, 1]) for (let j = 0; j < 3; j++) {
      const spacer = sx > 0 && j === 2;
      K.rbox(spacer ? 'die' : 'hbm', 0.0085, 0.0012, 0.0105, 0.0003, spacer ? { color: 0x5a5d62, metalness: 0.5, roughness: 0.4 } : mirror('hbm', 0x2a2d33), sx * 0.0185, 0.0055, -0.0115 + j * 0.0115, m);
    }
    // power stages: inductors with rounded edges in two columns and a row, capacitors around, a barcode label
    for (const sx of [-1, 1]) for (let j = 0; j < 8; j++) K.rbox('vrm', 0.0058, 0.0052, 0.0058, 0.0008, { color: 0x1c1e21, metalness: 0.4, roughness: 0.5 }, sx * 0.0415, 0.0044, -0.033 + j * 0.0094, m);
    for (let j = 0; j < 10; j++) K.rbox('vrm', 0.0045, 0.0045, 0.0045, 0.0007, { color: 0x1c1e21, metalness: 0.4, roughness: 0.5 }, -0.0245 + j * 0.0054, 0.004, 0.0365, m);
    const cap = []; for (let i = 0; i < 120; i++) cap.push([(rnd() - 0.5) * 0.09, 0.0023, (rnd() < 0.5 ? -1 : 1) * (0.032 + rnd() * 0.007)]);
    K.inst('vrm', 0.0016, 0.001, 0.0009, { color: 0x6d5a44, roughness: 0.5 }, cap, m);
    K.box(pid, 0.022, 0.0002, 0.006, K.mat({ color: 0xffffff, roughness: 0.7 }, pid, { map: label }), 0.02, 0.0019, -0.037, m);
    return m;
  }
  // a heatsink: copper base, ~40 aluminium fins along the airflow, heat pipes through the fins, spring screws at the corners
  function heatsink(parent, pid, h = 0.1, nf = 40, w = MW - 0.002, d = MD + 0.03) {
    const g = K.group(0, 0, 0, parent);
    K.rbox(pid, w, 0.008, d, 0.0015, copper, 0, 0.004, 0, g);
    K.rbox(pid, w + 0.008, 0.0025, 0.012, 0.001, nickel, 0, 0.0035, d / 2 - 0.004, g); K.rbox(pid, w + 0.008, 0.0025, 0.012, 0.001, nickel, 0, 0.0035, -d / 2 + 0.004, g);
    const fins = []; for (let i = 0; i < nf; i++) fins.push([-w / 2 + 0.001 + i * ((w - 0.002) / (nf - 1)), 0.008 + h / 2, 0]);
    K.inst(pid, 0.00045, h, d - 0.004, { color: 0xc6cacf, metalness: 0.95, roughness: 0.34 }, fins, g);
    // folded top edges seen as a lighter cap line, two end braces
    K.rbox(pid, w, 0.002, 0.006, 0.0008, alu, 0, 0.008 + h, d / 2 - 0.006, g); K.rbox(pid, w, 0.002, 0.006, 0.0008, alu, 0, 0.008 + h, -d / 2 + 0.006, g);
    for (let i = 0; i < 4; i++) { const x = -w / 2 + w * (0.17 + i * 0.22); K.cyl(pid, 0.0032, h - 0.002, copper, x, 0.008 + h / 2 - 0.001, -0.012, g, null, null, 16); K.cyl(pid, 0.0032, h - 0.002, copper, x, 0.008 + h / 2 - 0.001, 0.014, g, null, null, 16); }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const x = sx * (w / 2 + 0.001), z = sz * (d / 2 - 0.004); K.cyl(pid, 0.0028, 0.006, 'steel', x, 0.008, z, g, null, null, 12); K.cyl(pid, 0.0034, 0.0016, screwM, x, 0.0118, z, g, null, null, 18); }
    if (pid !== 'nvsw') { K.rbox(pid, w * 0.62, 0.0016, d * 0.34, 0.0007, { color: 0x1c1e22, metalness: 0.6, roughness: 0.35 }, 0, 0.0098 + h, 0, g); for (const sx of [-1, 1]) K.cyl(pid, 0.0022, 0.0012, screwM, sx * w * 0.26, 0.0112 + h, 0, g, null, null, 14); }
    if (pid !== 'nvsw') K.box(pid, 0.03, 0.012, 0.0002, K.mat({ color: 0xffffff, roughness: 0.7 }, pid, { map: label }), 0, 0.008 + h * 0.75, d / 2 - 0.0019, g);
    return g;
  }
  // eight GPUs: two rows of four, fins along the airflow (front → back)
  const XS = [-0.165, -0.055, 0.055, 0.165], ZS = [0.19, 0.045];
  let heroSink = null, heroMod = null;
  const pos = [];
  ZS.forEach((z, r) => XS.forEach((x, i) => {
    const hero = r === 0 && i === 0;
    const slot = K.group(x, 0.0024, z);
    for (const zz of [-0.026, 0.026]) K.rbox('board', 0.044, 0.004, 0.011, 0.001, { color: 0x1d1e21, roughness: 0.6 }, 0, 0.002, zz, slot);
    K.ao(MW + 0.03, MD + 0.06, 0, 0.0004, 0, 0.6, slot);
    const mg = K.group(0, 0.0065, 0, slot); module(mg, hero);
    const hg = K.group(0, 0.0072, 0, mg); heatsink(hg, hero ? 'sink' : 'board');
    if (hero) { heroSink = hg; heroMod = mg; }
    pos.push([x, z]);
  }));
  K.ex(heroSink, [0, 0.19, 0], 0, 0.5);
  K.ex(heroMod, [0, 0.07, 0.0], 0.5, 1);
  // four NVSwitch chips with low heatsinks
  const SZ = -0.135;
  XS.forEach((x) => {
    const g = K.group(x, 0.0024, SZ);
    K.ao(0.09, 0.1, 0, 0.0004, 0, 0.5, g);
    K.rbox('nvsw', 0.05, 0.003, 0.05, 0.0008, { color: 0x1a2a20, roughness: 0.55 }, 0, 0.0015, 0, g);
    K.rbox('nvsw', 0.032, 0.0015, 0.032, 0.0004, mirror('nvsw'), 0, 0.0035, 0, g);
    const hg = K.group(0, 0.004, 0, g); heatsink(hg, 'nvsw', 0.042, 30, 0.068, 0.078);
  });
  // NVLink: every GPU runs to the switches
  const paths = [];
  pos.forEach(([x, z]) => XS.forEach((sx, k) => { if ((k + Math.round(x * 10)) % 2) return; paths.push([[x, 0.0034, z - 0.05], [x + (sx - x) * 0.3, 0.0034, z - 0.07], [sx, 0.0034, SZ + 0.045]]); }));
  K.flow('nvlink', 0x9be12a, paths, { size: 0.003, gap: 0.03, speed: 0.08 });

  K.pin('board', [0.21, 0.02, -0.27]);
  K.pin('sink', (e) => [-0.165, 0.13 + 0.19 * K.ss(0, 0.5, e), 0.19]);
  K.pin('module', (e) => [-0.12, 0.012 + 0.07 * K.ss(0.5, 1, e), 0.215]);
  K.pin('die', (e) => [-0.165, 0.016 + 0.07 * K.ss(0.5, 1, e), 0.19]);
  K.pin('hbm', (e) => [-0.165 + 0.0185, 0.016 + 0.07 * K.ss(0.5, 1, e), 0.19 + 0.0115]);
  K.pin('vrm', (e) => [-0.165 - 0.0415, 0.016 + 0.07 * K.ss(0.5, 1, e), 0.19 + 0.02]);
  K.pin('nvsw', [0.055, 0.056, SZ]);
  K.cam('home', [0.5, 0.5, 0.78], [0, 0.03, 0.02], { k: 0.8 });
  K.cam('poster', [0.55, 0.45, 0.75], [0, 0.03, 0.02], { k: 0.92 });
  K.cam('board', [0.5, 0.5, 0.78], [0, 0.03, 0.02], { k: 0.8 });
  K.cam('sink', [-0.45, 0.4, 0.72], [-0.165, 0.12, 0.19], { k: 3.0, dy: 0.08 });
  K.cam('module', [-0.42, 0.42, 0.62], [-0.165, 0.08, 0.19], { k: 2.4, dy: 0.05 });
  K.cam('die', [-0.3, 0.5, 0.42], [-0.165, 0.08, 0.19], { k: 2.6, dy: 0.06 });
  K.cam('hbm', [-0.2, 0.42, 0.45], [-0.165, 0.08, 0.19], { k: 2.6, dy: 0.06 });
  K.cam('vrm', [-0.5, 0.35, 0.4], [-0.165, 0.08, 0.19], { k: 2.0, dy: 0.06 });
  K.cam('nvsw', [0.35, 0.3, 0.2], [0, 0.03, -0.13], { k: 1.1 });
  K.light({ r: 0.42, c: [0, 0.05, 0] });
  return { posterE: 0.5, steps: [{ e: 0 }, { e: 0.5 }, { e: 1 }, { e: 1 }, { e: 1 }, { e: 1 }, { e: 0 }, { cam: 'home', e: 0 }] };
});
