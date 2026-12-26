// ASG-CF 2.3 · AMD Instinct MI300X platform: eight OAM modules on a universal baseboard, linked directly by Infinity Fabric (no switch chips).
// One heatsink lifts, its module rises to show the chiplet package (4 IOD base dies, 8 XCD compute dies, 8 HBM3 stacks). The ROCm stack floats above.
// Proportions follow AMD's public photos and specs of MI300X and its 8-GPU platform (own drawing, simplified, not an official model).
FIG3D.def('asgf-2-3', (K) => {
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const BW = 0.46, BD = 0.5, rnd = (() => { let s = 13; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
  // ---------- textures and materials ----------
  const pcbDraw = (bump) => (g, W, H) => {
    g.fillStyle = bump ? '#000' : '#101a14'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 900; i++) { const x = rnd() * W, y = rnd() * H, l = 20 + rnd() * 120; g.strokeStyle = bump ? '#777' : 'rgba(32,62,44,.9)'; g.lineWidth = 1 + rnd() * 1.5; g.beginPath(); g.moveTo(x, y); if (rnd() < 0.5) g.lineTo(x + l, y); else g.lineTo(x, y + l); g.stroke(); }
    for (let i = 0; i < 1400; i++) { g.fillStyle = bump ? '#999' : (rnd() < 0.7 ? '#b48a3c' : '#2f5a40'); g.fillRect(rnd() * W, rnd() * H, 2, 2); }
    if (!bump) { g.fillStyle = 'rgba(235,240,235,.7)'; g.font = '600 13px monospace'; for (let i = 0; i < 140; i++) g.fillText(['C', 'R', 'L', 'U'][i % 4] + Math.floor(rnd() * 9000 + 100), rnd() * W, rnd() * H); }
  };
  const pcbMap = K.tex(pcbDraw(false), 1024, 1024), pcbBump = K.tex(pcbDraw(true), 1024, 1024);
  const pcb = (part) => K.mat({ color: 0xc4ccc6, metalness: 0.05, roughness: 0.42 }, part, { map: pcbMap, bumpMap: pcbBump, bumpScale: 0.0006 });
  const silk = K.tex((g, W, H) => { g.clearRect(0, 0, W, H); g.fillStyle = 'rgba(240,244,240,.9)'; g.font = '700 16px Inter, sans-serif'; for (let i = 0; i < 8; i++) g.fillText('OAM' + i, (0.06 + (i % 4) * 0.245) * W, (i < 4 ? 0.95 : 0.5) * H); g.font = '700 15px monospace'; g.fillText('UBB 8x OAM  REV B', 0.05 * W, 0.06 * H); }, 1024, 1100);
  const brushed = K.tex((g, W, H) => { g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, W, H); for (let y = 0; y < H; y++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,0'},${0.04 + rnd() * 0.08})`; g.fillRect(0, y, W, 1); } }, 256, 256);
  const alu = K.mat({ color: 0xd4d8dc, metalness: 0.9, roughness: 0.32 }, null, { roughnessMap: brushed });
  const nickel = K.mat({ color: 0xa9abad, metalness: 1, roughness: 0.3 });
  const copper = K.mat({ color: 0xc2764a, metalness: 1, roughness: 0.26 });
  const mirror = (part, c = 0x08090c) => K.mat({ color: c, metalness: 0.25, roughness: 0.16, envMapIntensity: 0.5 }, part);
  const screwTex = K.tex((g, W, H) => { const gr = g.createRadialGradient(W / 2, H / 2, 2, W / 2, H / 2, W / 2); gr.addColorStop(0, '#e6e8ea'); gr.addColorStop(1, '#8e9398'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.fillStyle = '#2a2d31'; g.fillRect(W * 0.44, H * 0.18, W * 0.12, H * 0.64); g.fillRect(W * 0.18, H * 0.44, W * 0.64, H * 0.12); }, 64, 64);
  const screwM = K.mat({ color: 0xffffff, metalness: 0.9, roughness: 0.3 }, null, { map: screwTex });
  const xcdTex = K.tex((g, W, H) => { g.fillStyle = '#0d0f14'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(70,90,130,.35)'; for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) g.fillRect(6 + c * 15, 6 + r * 23, 12, 19); g.fillStyle = 'rgba(150,130,90,.25)'; g.fillRect(6, H - 12, W - 12, 6); }, 128, 128);
  const conTex = K.tex((g, W, H) => { g.fillStyle = '#141517'; g.fillRect(0, 0, W, H); g.fillStyle = '#050506'; for (let x = 6; x < W - 4; x += 9) for (let y = 6; y < H - 4; y += 9) g.fillRect(x, y, 5, 5); }, 256, 64);
  const label = K.tex((g, W, H) => { g.fillStyle = '#f2f2ee'; g.fillRect(0, 0, W, H); g.fillStyle = '#111'; for (let x = 10; x < W * 0.62; x += 3) if (rnd() < 0.55) g.fillRect(x, 10, 2, H * 0.55); g.font = '600 12px monospace'; g.fillText('S/N 2300' + Math.floor(rnd() * 9e5), 10, H - 10); }, 256, 64);

  // ---------- baseboard ----------
  K.rbox('board', BW, 0.0024, BD, 0.001, pcb('board'), 0, 0.0012, 0);
  K.box('board', BW - 0.01, 0.0001, BD - 0.01, K.mat({ color: 0xffffff, transparent: true, roughness: 0.5, metalness: 0 }, 'board', { map: silk, depthWrite: false }), 0, 0.00246, 0);
  for (const sx of [-1, 1]) K.rbox('board', 0.008, 0.006, BD - 0.02, 0.0015, alu, sx * (BW / 2 - 0.006), 0.0054, 0);
  const conM = K.mat({ color: 0xffffff, roughness: 0.6, metalness: 0.1 }, 'board', { map: conTex });
  for (let i = 0; i < 6; i++) K.rbox('board', 0.062, 0.014, 0.014, 0.0015, [conM, conM, conM, conM, conM, conM], -0.18 + i * 0.072, 0.0094, -BD / 2 + 0.014);
  const comps = []; for (let i = 0; i < 700; i++) { const x = (rnd() - 0.5) * (BW - 0.03), z = (rnd() - 0.5) * (BD - 0.03); if (Math.abs(z - 0.105) < 0.095 || Math.abs(z + 0.105) < 0.095) { if ([-0.165, -0.055, 0.055, 0.165].some((gx) => Math.abs(x - gx) < 0.054)) continue; } comps.push([x, 0.0029, z]); }
  K.inst('board', 0.0016, 0.0009, 0.0009, { color: 0x6d5a44, roughness: 0.55 }, comps);

  // ---------- OAM module ----------
  const MW = 0.102, MD = 0.165;
  function module(parent, hero) {
    const m = K.group(0, 0, 0, parent), pid = hero ? 'oam' : 'board';
    K.rbox(pid, MW, 0.002, MD, 0.001, pcb(pid), 0, 0.001, 0, m);
    for (const z of [-0.05, 0.05]) K.rbox(pid, 0.06, 0.005, 0.012, 0.001, 'black', 0, -0.0025, z, m);
    for (const [x, z] of [[-0.046, -0.077], [0.046, -0.077], [-0.046, 0.077], [0.046, 0.077]]) K.cyl(pid, 0.0028, 0.0003, 'gold', x, 0.0021, z, m, null, null, 16);
    if (!hero) { K.box(pid, 0.075, 0.004, 0.085, { color: 0x0c1610, roughness: 0.5 }, 0, 0.003, 0, m); return m; }
    // stiffener ring and package
    K.rbox(pid, 0.082, 0.0016, 0.004, 0.0006, nickel, 0, 0.0028, 0.045, m); K.rbox(pid, 0.082, 0.0016, 0.004, 0.0006, nickel, 0, 0.0028, -0.045, m);
    K.rbox(pid, 0.004, 0.0016, 0.086, 0.0006, nickel, 0.039, 0.0028, 0, m); K.rbox(pid, 0.004, 0.0016, 0.086, 0.0006, nickel, -0.039, 0.0028, 0, m);
    K.rbox(pid, 0.072, 0.0024, 0.078, 0.0006, { color: 0x0c1610, roughness: 0.5 }, 0, 0.0032, 0, m);
    K.rbox(pid, 0.064, 0.0008, 0.064, 0.0003, { color: 0x3a3c40, metalness: 0.6, roughness: 0.3 }, 0, 0.0048, 0, m);
    // 4 IOD base dies in a 2×2 grid, each carrying 2 XCD compute dies
    for (const ix of [-1, 1]) for (const iz of [-1, 1]) {
      K.rbox('iod', 0.0185, 0.0008, 0.0255, 0.0002, { color: 0x2c2f36, metalness: 0.5, roughness: 0.3 }, ix * 0.0098, 0.0056, iz * 0.0132, m);
      for (const xz of [-1, 1]) K.rbox('xcd', 0.0078, 0.0009, 0.0115, 0.0002, K.mat({ color: 0xffffff, metalness: 0.3, roughness: 0.15, envMapIntensity: 0.5 }, 'xcd', { map: xcdTex }), ix * 0.0098 + xz * 0.0044, 0.0064, iz * 0.0132, m);
    }
    // 8 HBM3 stacks: 4 on each side
    for (const sx of [-1, 1]) for (let j = 0; j < 4; j++) K.rbox('hbm', 0.0095, 0.0016, 0.0122, 0.0003, mirror('hbm', 0x2a2d33), sx * 0.0255, 0.006, -0.0195 + j * 0.013, m);
    // power stages along the long sides and the front
    for (const sx of [-1, 1]) for (let j = 0; j < 12; j++) K.rbox('oam', 0.0055, 0.005, 0.0055, 0.0008, { color: 0x1c1e21, metalness: 0.4, roughness: 0.5 }, sx * 0.045, 0.0045, -0.06 + j * 0.011, m);
    const cap = []; for (let i = 0; i < 160; i++) cap.push([(rnd() - 0.5) * 0.09, 0.0023, (rnd() < 0.5 ? -1 : 1) * (0.052 + rnd() * 0.025)]);
    K.inst('oam', 0.0016, 0.001, 0.0009, { color: 0x6d5a44, roughness: 0.5 }, cap, m);
    K.box('oam', 0.024, 0.0002, 0.007, K.mat({ color: 0xffffff, roughness: 0.7 }, 'oam', { map: label }), 0.02, 0.0021, -0.07, m);
    return m;
  }
  function heatsink(parent, pid, h = 0.09) {
    const g = K.group(0, 0, 0, parent), w = MW - 0.002, d = MD + 0.01, nf = 42;
    K.rbox(pid, w, 0.008, d, 0.0015, copper, 0, 0.004, 0, g);
    const fins = []; for (let i = 0; i < nf; i++) fins.push([-w / 2 + 0.001 + i * ((w - 0.002) / (nf - 1)), 0.008 + h / 2, 0]);
    K.inst(pid, 0.00045, h, d - 0.004, { color: 0xc6cacf, metalness: 0.95, roughness: 0.34 }, fins, g);
    K.rbox(pid, w, 0.002, 0.006, 0.0008, alu, 0, 0.008 + h, d / 2 - 0.006, g); K.rbox(pid, w, 0.002, 0.006, 0.0008, alu, 0, 0.008 + h, -d / 2 + 0.006, g);
    for (let i = 0; i < 5; i++) { const x = -w / 2 + w * (0.12 + i * 0.19); for (const z of [-0.03, 0.03]) K.cyl(pid, 0.0032, h - 0.002, copper, x, 0.008 + h / 2 - 0.001, z, g, null, null, 16); }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const x = sx * (w / 2 + 0.001), z = sz * (d / 2 - 0.006); K.cyl(pid, 0.0028, 0.006, 'steel', x, 0.008, z, g, null, null, 12); K.cyl(pid, 0.0034, 0.0016, screwM, x, 0.0118, z, g, null, null, 18); }
    K.rbox(pid, w * 0.34, 0.0012, d * 0.16, 0.0006, { color: 0x4a4e55, metalness: 0.7, roughness: 0.3 }, 0, 0.0098 + h, 0, g);
    K.box(pid, 0.03, 0.012, 0.0002, K.mat({ color: 0xffffff, roughness: 0.7 }, pid, { map: label }), 0, 0.008 + h * 0.75, d / 2 - 0.0019, g);
    return g;
  }
  const XS = [-0.165, -0.055, 0.055, 0.165], ZS = [0.105, -0.105];
  let heroSink = null, heroMod = null; const pos = [];
  ZS.forEach((z, r) => XS.forEach((x, i) => {
    const hero = r === 0 && i === 0;
    const slot = K.group(x, 0.0024, z);
    for (const zz of [-0.05, 0.05]) K.rbox('board', 0.062, 0.004, 0.013, 0.001, { color: 0x1d1e21, roughness: 0.6 }, 0, 0.002, zz, slot);
    K.ao(MW + 0.03, MD + 0.05, 0, 0.0004, 0, 0.6, slot);
    const mg = K.group(0, 0.0065, 0, slot); module(mg, hero);
    const hg = K.group(0, 0.0074, 0, mg); heatsink(hg, hero ? 'sink' : 'board');
    if (hero) { heroSink = hg; heroMod = mg; }
    pos.push([x, z]);
  }));
  K.ex(heroSink, [0, 0.2, 0], 0, 0.5);
  K.ex(heroMod, [0, 0.07, 0], 0.5, 1);

  // ---------- Infinity Fabric: every GPU to every GPU, arcs over the board ----------
  const paths = [];
  for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) {
    const [x1, z1] = pos[a], [x2, z2] = pos[b], d = Math.hypot(x2 - x1, z2 - z1), hgt = 0.17 + d * 0.22;
    paths.push([[x1, 0.13, z1], [x1 + (x2 - x1) * 0.25, hgt, z1 + (z2 - z1) * 0.25], [(x1 + x2) / 2, hgt + 0.02, (z1 + z2) / 2], [x1 + (x2 - x1) * 0.75, hgt, z1 + (z2 - z1) * 0.75], [x2, 0.13, z2]]);
  }
  K.flow('fabric', 0xff4b52, paths, { size: 0.0035, gap: 0.045, speed: 0.08 });

  // ---------- ROCm stack: three glass-and-metal slabs floating behind the board ----------
  const layers = [['PyTorch · vLLM · JAX', '#f2a65a'], ['ROCm · HIP · libraries', '#ff4b52'], ['amdgpu driver · firmware', '#8e96a0']];
  const SG = K.group(0, 0.26, -0.36);
  layers.forEach(([t, c], i) => {
    const tx = K.tex((g, W, H) => { g.fillStyle = '#16181c'; g.fillRect(0, 0, W, H); g.fillStyle = c; g.fillRect(0, 0, 14, H); g.fillStyle = '#f3f5f7'; g.font = '700 46px Inter, Arial, sans-serif'; g.textBaseline = 'middle'; g.fillText(t, 40, H / 2 + 2); }, 1024, 96);
    const side = K.mat({ color: 0x1e2126, metalness: 0.7, roughness: 0.35 }, 'rocm');
    K.box('rocm', 0.36, 0.022, 0.034, [side, side, side, side, K.mat({ color: 0xffffff, roughness: 0.45, metalness: 0.2 }, 'rocm', { map: tx }), side], 0, (2 - i) * 0.04, 0, SG);
    K.rbox('rocm', 0.362, 0.004, 0.036, 0.0015, { color: new K.THREE.Color(c).getHex(), metalness: 0.3, roughness: 0.4 }, 0, (2 - i) * 0.04 + 0.013, 0, SG);
  });

  K.pin('board', [0.215, 0.02, -0.235]);
  K.pin('sink', (e) => [XS[0], 0.12 + 0.2 * K.ss(0, 0.5, e), ZS[0]]);
  K.pin('oam', (e) => [XS[0] - 0.045, 0.014 + 0.07 * K.ss(0.5, 1, e), ZS[0] + 0.07]);
  K.pin('xcd', (e) => [XS[0] - 0.0142, 0.017 + 0.07 * K.ss(0.5, 1, e), ZS[0] - 0.0132]);
  K.pin('iod', (e) => [XS[0] + 0.0098, 0.016 + 0.07 * K.ss(0.5, 1, e), ZS[0] + 0.022]);
  K.pin('hbm', (e) => [XS[0] + 0.0255, 0.017 + 0.07 * K.ss(0.5, 1, e), ZS[0] + 0.0195]);
  K.pin('fabric', [0, 0.2, 0]);
  K.pin('rocm', [0.15, 0.36, -0.36]);
  K.cam('home', [0.5, 0.55, 0.8], [0, 0.07, -0.03], { k: 0.85 });
  K.cam('poster', [0.12, 0.85, 0.72], [-0.02, 0.06, -0.02], { k: 0.92 });
  K.cam('board', [0.5, 0.5, 0.8], [0, 0.03, 0], { k: 0.85 });
  K.cam('sink', [-0.45, 0.4, 0.72], [XS[0], 0.12, ZS[0]], { k: 2.6, dy: 0.08 });
  K.cam('oam', [-0.35, 0.5, 0.6], [XS[0], 0.08, ZS[0]], { k: 1.9, dy: 0.04 });
  K.cam('xcd', [-0.22, 0.55, 0.42], [XS[0], 0.08, ZS[0]], { k: 3.2, dy: 0.06 });
  K.cam('iod', [-0.15, 0.5, 0.45], [XS[0], 0.08, ZS[0]], { k: 3.2, dy: 0.06 });
  K.cam('hbm', [-0.05, 0.42, 0.5], [XS[0], 0.08, ZS[0]], { k: 3.0, dy: 0.06 });
  K.cam('fabric', [0.45, 0.6, 0.7], [0, 0.1, 0], { k: 0.95 });
  K.cam('rocm', [0.25, 0.45, 0.55], [0, 0.28, -0.36], { k: 1.3 });
  K.light({ r: 0.5, c: [0, 0.1, -0.05] });
  return { posterE: 0.5, steps: [{ e: 0 }, { e: 0.5 }, { e: 1 }, { e: 1 }, { e: 1 }, { e: 1 }, { e: 0 }, { e: 0 }, { cam: 'home', e: 0 }] };
});
