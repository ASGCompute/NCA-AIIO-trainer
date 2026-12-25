// ASG-CF 2.2 · HGX H100 8-GPU board: eight H100 SXM5 modules under heatsinks, four NVSwitch chips; one heatsink lifts, its module rises.
// Proportions follow NVIDIA's public photos and specs of the HGX H100 board and the H100 SXM5 module (simplified, not an official model).
FIG3D.def('asgf-2-2', (K) => {
  const THREE = K.THREE, L = K.L;
  const BW = 0.44, BD = 0.6;
  // ---------- baseboard ----------
  const pcbTex = K.tex((g, W, H) => { g.fillStyle = '#16241c'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(190,160,90,.22)'; g.lineWidth = 1; for (let i = 0; i < 260; i++) { const x = Math.random() * W, y = Math.random() * H; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (Math.random() < 0.5 ? 40 : 0), y + (Math.random() < 0.5 ? 0 : 40)); g.stroke(); } }, 512, 512);
  K.box('board', BW, 0.004, BD, K.mat('pcb', 'board', { map: pcbTex, color: 0xffffff }), 0, 0.002, 0);
  const comps = []; for (let i = 0; i < 260; i++) { const x = (Math.random() - 0.5) * (BW - 0.02), z = (Math.random() - 0.5) * (BD - 0.02); if (Math.abs(z - 0.115) < 0.13 || Math.abs(z + 0.13) < 0.05) continue; comps.push([x, 0.0055, z]); }
  K.inst('board', 0.004, 0.003, 0.0025, { color: 0x6b5a45, roughness: 0.6 }, comps);
  // rear: host connectors along the back edge
  for (let i = 0; i < 6; i++) K.box('board', 0.06, 0.012, 0.012, 'black', -0.18 + i * 0.072, 0.01, -0.285);
  for (let i = 0; i < 2; i++) K.box('board', 0.05, 0.016, 0.02, { color: 0x1b1c1e }, -0.12 + i * 0.24, 0.012, 0.29);

  // ---------- one H100 SXM5 module (builds into a group) ----------
  const finTex = K.tex((g, W, H) => { g.fillStyle = '#b9bfc5'; g.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 6) { const gr = g.createLinearGradient(x, 0, x + 4, 0); gr.addColorStop(0, '#8d949b'); gr.addColorStop(0.5, '#dfe3e6'); gr.addColorStop(1, '#8d949b'); g.fillStyle = gr; g.fillRect(x, 0, 4, H); } }, 256, 128);
  const finTop = K.tex((g, W, H) => { g.fillStyle = '#3b4046'; g.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 6) { g.fillStyle = '#c4c9ce'; g.fillRect(x, 0, 2.4, H); } }, 256, 256);
  const MW = 0.098, MD = 0.082;
  function module(parent, hero) {
    const m = K.group(0, 0, 0, parent);
    const pid = hero ? 'module' : 'board';
    K.box(pid, MW, 0.0018, MD, 'pcb', 0, 0.0009, 0, m);
    // mezzanine connectors underneath
    for (const z of [-0.026, 0.026]) K.box(pid, 0.04, 0.005, 0.009, 'black', 0, -0.0025, z, m);
    // stiffener, substrate, interposer
    K.box(pid, 0.062, 0.0012, 0.058, 'steel', 0, 0.0024, 0, m);
    K.box(hero ? 'die' : pid, 0.054, 0.0025, 0.05, 'substrate', 0, 0.0031, 0, m);
    K.box(hero ? 'die' : pid, 0.046, 0.001, 0.036, 'dark', 0, 0.0048, 0, m);
    K.box(hero ? 'die' : pid, 0.026, 0.0012, 0.031, 'die', 0, 0.0059, 0, m);
    for (const sx of [-1, 1]) for (let j = 0; j < 3; j++) K.box(hero ? 'hbm' : pid, 0.0085, 0.0013, 0.0105, sx > 0 && j === 2 ? { color: 0x55595e, metalness: 0.5, roughness: 0.5 } : 'hbm', sx * 0.0185, 0.006, -0.0115 + j * 0.0115, m);
    // power stages: inductors in two columns, small caps around
    const ind = [], cap = [];
    for (const sx of [-1, 1]) for (let j = 0; j < 8; j++) ind.push([sx * 0.041, 0.0045, -0.033 + j * 0.0094]);
    for (let j = 0; j < 10; j++) { ind.push([-0.025 + j * 0.0055, 0.0045, 0.036]); }
    for (let i = 0; i < 60; i++) cap.push([(Math.random() - 0.5) * 0.09, 0.0024, (Math.random() < 0.5 ? -1 : 1) * (0.031 + Math.random() * 0.008)]);
    K.inst(hero ? 'vrm' : pid, 0.0055, 0.0055, 0.0055, { color: 0x4a4d52, metalness: 0.6, roughness: 0.4 }, ind, m);
    K.inst(hero ? 'vrm' : pid, 0.0018, 0.0012, 0.001, { color: 0xc9a24a, metalness: 0.8, roughness: 0.3 }, cap, m);
    for (const [x, z] of [[-0.045, -0.037], [0.045, -0.037], [-0.045, 0.037], [0.045, 0.037]]) K.cyl(pid, 0.002, 0.002, 'gold', x, 0.0019, z, m, null, null, 12);
    return m;
  }
  function heatsink(parent, pid) {
    const h = K.group(0, 0, 0, parent);
    K.box(pid, MW - 0.002, 0.008, MD + 0.03, 'copper', 0, 0.004, 0, h);
    const fm = K.mat('alu', pid, { map: finTex, color: 0xffffff }), ft = K.mat('alu', pid, { map: finTop, color: 0xffffff }), fe = K.mat('alu', pid);
    K.box(pid, MW - 0.002, 0.1, MD + 0.03, [fm, fm, ft, fe, fe, fe], 0, 0.058, 0, h);
    for (const [x, z] of [[-0.044, -0.05], [0.044, -0.05], [-0.044, 0.05], [0.044, 0.05]]) K.cyl(pid, 0.003, 0.012, 'steel', x, 0.112, z, h, null, null, 10);
    return h;
  }
  // eight GPUs: two rows of four, fins along the airflow (front → back)
  const XS = [-0.165, -0.055, 0.055, 0.165], ZS = [0.19, 0.045];
  let heroSink = null, heroMod = null;
  const pos = [];
  ZS.forEach((z, r) => XS.forEach((x, i) => {
    const hero = r === 0 && i === 0;
    const slot = K.group(x, 0.004, z);
    for (const zz of [-0.026, 0.026]) K.box('board', 0.042, 0.004, 0.011, { color: 0x222326 }, 0, 0.002, zz, slot);
    const mg = K.group(0, 0.009, 0, slot); module(mg, hero);
    const hg = K.group(0, 0.0072, 0, mg); heatsink(hg, hero ? 'sink' : 'board');
    if (hero) { heroSink = hg; heroMod = mg; }
    pos.push([x, z]);
  }));
  K.ex(heroSink, [0, 0.19, 0], 0, 0.5);
  K.ex(heroMod, [0, 0.07, 0.0], 0.5, 1);
  // four NVSwitch chips with low heatsinks
  const SX = [-0.165, -0.055, 0.055, 0.165], SZ = -0.135;
  SX.forEach((x) => {
    const g = K.group(x, 0.004, SZ);
    K.box('nvsw', 0.05, 0.003, 0.05, 'substrate', 0, 0.0015, 0, g);
    K.box('nvsw', 0.032, 0.0015, 0.032, 'die', 0, 0.0035, 0, g);
    const fm = K.mat('alu', 'nvsw', { map: finTex, color: 0xffffff }), ft = K.mat('alu', 'nvsw', { map: finTop, color: 0xffffff });
    K.box('nvsw', 0.07, 0.004, 0.08, 'copper', 0, 0.006, 0, g);
    K.box('nvsw', 0.07, 0.045, 0.08, [fm, fm, ft, K.mat('alu', 'nvsw'), K.mat('alu', 'nvsw'), K.mat('alu', 'nvsw')], 0, 0.0305, 0, g);
  });
  // NVLink: every GPU runs to every switch
  const paths = [];
  pos.forEach(([x, z]) => SX.forEach((sx, k) => { if ((k + Math.round(x * 10)) % 2) return; paths.push([[x, 0.0065, z - 0.05], [x + (sx - x) * 0.3, 0.0065, z - 0.07], [sx, 0.0065, SZ + 0.045]]); }));
  K.flow('nvlink', 0x9be12a, paths, { size: 0.003, gap: 0.03, speed: 0.08 });

  K.pin('board', [0.21, 0.02, -0.27]);
  K.pin('sink', (e) => [-0.165, 0.13 + 0.19 * K.ss(0, 0.5, e), 0.19]);
  K.pin('module', (e) => [-0.12, 0.016 + 0.07 * K.ss(0.5, 1, e), 0.215]);
  K.pin('die', (e) => [-0.165, 0.02 + 0.07 * K.ss(0.5, 1, e), 0.19]);
  K.pin('hbm', (e) => [-0.165 + 0.0185, 0.02 + 0.07 * K.ss(0.5, 1, e), 0.19 + 0.0115]);
  K.pin('vrm', (e) => [-0.165 - 0.041, 0.02 + 0.07 * K.ss(0.5, 1, e), 0.19 + 0.02]);
  K.pin('nvsw', [0.055, 0.06, SZ]);
  K.cam('home', [0.5, 0.55, 0.75], [0, 0.03, 0.02], { k: 0.8 });
  K.cam('poster', [0.5, 0.5, 0.75], [0, 0.03, 0.02], { k: 1.0 });
  K.cam('board', [0.5, 0.55, 0.75], [0, 0.03, 0.02], { k: 0.8 });
  K.cam('sink', [-0.45, 0.45, 0.7], [-0.165, 0.12, 0.19], { k: 3.2, dy: 0.08 });
  K.cam('module', [-0.42, 0.42, 0.62], [-0.165, 0.08, 0.19], { k: 2.4, dy: 0.05 });
  K.cam('die', [-0.3, 0.5, 0.42], [-0.165, 0.08, 0.19], { k: 2.6, dy: 0.06 });
  K.cam('hbm', [-0.2, 0.42, 0.45], [-0.165, 0.08, 0.19], { k: 2.6, dy: 0.06 });
  K.cam('vrm', [-0.5, 0.35, 0.4], [-0.165, 0.08, 0.19], { k: 2.0, dy: 0.06 });
  K.cam('nvsw', [0.35, 0.3, 0.2], [0, 0.03, -0.13], { k: 1.1 });
  K.light({ r: 0.42, c: [0, 0.05, 0] });
  return { posterE: 0.5, steps: [{ e: 0 }, { e: 0.5 }, { e: 1 }, { e: 1 }, { e: 1 }, { e: 1 }, { e: 0 }, { cam: 'home', e: 0 }] };
});
