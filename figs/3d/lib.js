// Shared 3D parts for the figure scenes (engine.js): chips, servers, racks, power and cooling plant, buildings.
// Sizes are in metres. Each builder takes the part (node id) it belongs to, so a tap or a step lights the whole object.
// Photoreal level: rounded edges (K.rbox), bump-mapped surfaces drawn on canvases, real sub-parts (fins, louvres, handles, bushings).
window.FIG3D_LIB = function (K) {
  const { THREE } = K;
  const T = {};
  const once = (k, fn) => T[k] || (T[k] = fn());
  let seed = 3; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const rr = (g, x, y, w, h, r, fill, stroke, lw = 2) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } };
  const grad = (g, H, a, b) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, a); gr.addColorStop(1, b); return gr; };
  const vents = (g, x0, x1, y0, y1, col, p = 9, r = 2.6) => { g.fillStyle = col; for (let x = x0; x < x1; x += p) for (let y = y0; y < y1; y += p) { g.beginPath(); g.arc(x, y + ((x / p) % 2) * (p / 2), r, 0, 7); g.fill(); } };
  const hex = (g, x0, x1, y0, y1, col, p = 7, r = 2.4) => { g.fillStyle = col; let row = 0; for (let y = y0; y < y1; y += p * 0.87, row++) for (let x = x0 + (row % 2) * p / 2; x < x1; x += p) { g.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 3 * k + Math.PI / 6; g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } g.fill(); } };
  const noise = (g, W, H, n, cols, s = 2) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[(rnd() * cols.length) | 0]; g.fillRect(rnd() * W, rnd() * H, s, s); } };
  const L = {};
  L.rr = rr; L.vents = vents; L.hex = hex;
  const M = (k, part, over) => K.mat(k, part, over);
  const tm = (part, map, base = {}, extra = {}) => K.mat(Object.assign({ color: 0xffffff, metalness: 0.3, roughness: 0.5 }, base), part, Object.assign({ map }, extra));

  // ---- textures ----
  // front of an 8U GPU server: drive bays on top, a wall of fan grilles below, handles and LEDs
  L.tGpuServer = () => once('gsrv', () => K.tex((g, W, H) => {
    g.fillStyle = grad(g, H, '#2b2e33', '#1d1f23'); g.fillRect(0, 0, W, H);
    for (let i = 0; i < 12; i++) { rr(g, 40 + i * 78, 18, 70, 70, 5, '#34383e', '#4a4f56'); g.fillStyle = '#121315'; g.fillRect(48 + i * 78, 26, 54, 54); g.fillStyle = i % 5 === 3 ? '#f0a020' : '#38d07a'; g.fillRect(104 + i * 78, 30, 3, 8); }
    for (let i = 0; i < 6; i++) { const x = 30 + i * 160; rr(g, x, 104, 150, H - 130, 8, '#191b1e', '#3a3e44'); g.strokeStyle = '#30343a'; g.lineWidth = 2; for (let k = 1; k < 7; k++) { g.beginPath(); g.arc(x + 75, 104 + (H - 130) / 2, k * 10, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(x + 5, 104 + (H - 130) / 2); g.lineTo(x + 145, 104 + (H - 130) / 2); g.moveTo(x + 75, 109); g.lineTo(x + 75, H - 31); g.stroke(); }
    rr(g, 4, 10, 18, H - 20, 4, '#5b6067'); rr(g, W - 22, 10, 18, H - 20, 4, '#5b6067');
  }, 1024, 400));
  L.tServer1U = () => once('s1u', () => K.tex((g, W, H) => {
    g.fillStyle = '#1e2024'; g.fillRect(0, 0, W, H);
    for (let r = 0; r < 4; r++) { const y = r * H / 4; g.fillStyle = r % 2 ? '#25282c' : '#2a2d32'; g.fillRect(0, y + 1, W, H / 4 - 2); hex(g, 30, W * 0.52, y + 8, y + H / 4 - 6, '#0e0f11', 7, 2.4); for (let i = 0; i < 6; i++) rr(g, W * 0.56 + i * 36, y + 6, 30, H / 4 - 12, 3, '#141517', '#3d4147'); g.fillStyle = r === 2 ? '#ffb020' : '#35d07f'; g.fillRect(W - 30, y + H / 8 - 3, 8, 5); rr(g, 6, y + 6, 12, H / 4 - 12, 3, '#555a61'); }
  }, 512, 256));
  // perforated rack door: hex holes, a handle, the bump map is the same pattern
  const doorDraw = (bump) => (g, W, H) => { g.fillStyle = bump ? '#fff' : '#1a1c20'; g.fillRect(0, 0, W, H); hex(g, 16, W - 14, 26, H - 26, bump ? '#000' : '#070809', 8, 3.0); if (!bump) { rr(g, W - 30, H * 0.42, 12, H * 0.16, 5, '#7a8088'); g.fillStyle = '#ff6a13'; g.fillRect(W / 2 - 26, 8, 52, 5); } };
  L.tRackDoor = () => once('door', () => K.tex(doorDraw(false), 256, 768));
  L.tRackDoorB = () => once('doorb', () => K.tex(doorDraw(true), 256, 768));
  L.tRackBack = () => once('back', () => K.tex((g, W, H) => {
    g.fillStyle = '#141518'; g.fillRect(0, 0, W, H);
    for (const x of [14, W - 34]) { rr(g, x, 20, 20, H - 40, 4, '#b8402c'); g.fillStyle = '#101010'; for (let y = 34; y < H - 30; y += 22) g.fillRect(x + 5, y, 10, 10); }
    for (let i = 0; i < 9; i++) { const x = 52 + i * 17; g.strokeStyle = i % 3 ? '#2a5fa8' : '#3b3f45'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, 10); g.bezierCurveTo(x + 8, H * 0.3, x - 6, H * 0.7, x + 4, H - 10); g.stroke(); }
  }, 256, 768));
  // insulated metal wall panel: vertical ribs, light weathering; bump keeps the ribs
  const panelDraw = (col, line, bump) => (g, W, H) => { g.fillStyle = bump ? '#888' : col; g.fillRect(0, 0, W, H); for (let x = 0; x < W; x += W / 16) { g.fillStyle = bump ? '#fff' : 'rgba(255,255,255,.35)'; g.fillRect(x, 0, 3, H); g.fillStyle = bump ? '#000' : line; g.fillRect(x + 3, 0, 2, H); } if (!bump) { g.fillStyle = 'rgba(0,0,0,.05)'; for (let i = 0; i < 40; i++) g.fillRect(rnd() * W, H * 0.85 + rnd() * H * 0.15, 30, 2); } };
  L.tPanel = (col = '#d9dcd8', line = '#b7bbb7') => once('panel' + col, () => K.tex(panelDraw(col, line, false), 512, 256, { repeat: [1, 1] }));
  L.tPanelB = () => once('panelb', () => K.tex(panelDraw('', '', true), 512, 256, { repeat: [1, 1] }));
  L.tCabinet = (base = '#e6e8e6', kind = 'ups') => once('cab' + base + kind, () => K.tex((g, W, H) => {
    g.fillStyle = grad(g, H, base, '#c4c8c6'); g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2; g.strokeRect(8, 8, W - 16, H - 16);
    rr(g, W - 34, H * 0.45, 12, 60, 5, '#6d737a');
    if (kind === 'ups') { rr(g, 40, 50, 150, 96, 8, '#0e1a26', '#5a6168', 3); g.fillStyle = '#35d07f'; g.fillRect(54, 72, 70, 8); g.fillRect(54, 92, 100, 8); g.fillRect(54, 112, 46, 8); g.fillStyle = '#9aa1a7'; g.font = '600 18px Inter, sans-serif'; g.fillText('UPS', 40, 180); }
    if (kind === 'batt') for (let r = 0; r < 6; r++) for (let i = 0; i < 2; i++) { rr(g, 30 + i * (W - 60) / 2, 40 + r * (H - 80) / 6, (W - 60) / 2 - 20, (H - 80) / 6 - 14, 4, '#26313c', '#3d4a57'); g.fillStyle = '#c33'; g.fillRect(40 + i * (W - 60) / 2, 46 + r * (H - 80) / 6, 10, 6); }
    if (kind === 'swg') for (let i = 0; i < 4; i++) { const y = 40 + i * (H - 120) / 4; rr(g, 30, y, W - 90, (H - 120) / 4 - 16, 4, null, 'rgba(0,0,0,.4)', 2); rr(g, 50, y + 18, 70, 46, 4, '#29313a'); g.fillStyle = i === 1 ? '#d04a3a' : '#35d07f'; g.beginPath(); g.arc(150, y + 40, 8, 0, 7); g.fill(); g.fillStyle = '#e8b520'; g.fillRect(180, y + 30, 40, 18); }
    vents(g, 30, W - 40, H - 60, H - 20, 'rgba(0,0,0,.45)', 10, 2.6);
  }, 512, 768));
  L.tGrid = (c1 = '#3e5a2c', c2 = '#36502a') => once('grass' + c1, () => K.tex((g, W, H) => { g.fillStyle = c1; g.fillRect(0, 0, W, H); noise(g, W, H, 14000, [c2, '#4b6a36', '#2f4524', '#567540', '#44602f'], 2); for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(30,45,20,.18)'; g.beginPath(); g.arc(rnd() * W, rnd() * H, 6 + rnd() * 14, 0, 7); g.fill(); } }, 256, 256, { repeat: [8, 8] }));
  L.tConcrete = () => once('conc', () => K.tex((g, W, H) => { g.fillStyle = '#b9b7b1'; g.fillRect(0, 0, W, H); noise(g, W, H, 7000, ['#aeaca6', '#c4c2bc', '#a5a39d', '#bdbbb5'], 2); g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 2; for (let x = 0; x <= W; x += W / 4) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(W, x); g.stroke(); } }, 256, 256, { repeat: [4, 4] }));
  L.tAsphalt = () => once('asph', () => K.tex((g, W, H) => { g.fillStyle = '#3a3c3f'; g.fillRect(0, 0, W, H); noise(g, W, H, 9000, ['#2f3134', '#45474b', '#35373a', '#505256'], 2); }, 256, 256, { repeat: [6, 6] }));
  L.tGravel = () => once('grav', () => K.tex((g, W, H) => { g.fillStyle = '#8d8a84'; g.fillRect(0, 0, W, H); noise(g, W, H, 6000, ['#77746e', '#a29f99', '#6a6762', '#b2afa9'], 3); }, 256, 256, { repeat: [4, 4] }));
  L.ground = (part, w, d, x, z, kind = 'grass', y = -0.02, h = 0.04) => K.box(part, w, h, d, M({ color: 0xffffff, metalness: 0, roughness: 0.95 }, part, { map: kind === 'grass' ? L.tGrid() : kind === 'asphalt' ? L.tAsphalt() : kind === 'gravel' ? L.tGravel() : L.tConcrete() }), x, y, z);
  // ---- parts ----
  // GPU package seen from above: substrate, one or two dies, HBM stacks along the sides
  L.gpuPkg = (part, x, y, z, s = 1, o = {}, parent) => {
    const G = K.group(x, y, z, parent);
    K.rbox(part, 0.09 * s, 0.003 * s, 0.075 * s, 0.0008 * s, { color: 0x1a2a20, roughness: 0.5 }, 0, 0.0015 * s, 0, G);
    K.rbox(part, 0.07 * s, 0.0015 * s, 0.056 * s, 0.0004 * s, o.interposer || { color: 0x3a3c40, metalness: 0.6, roughness: 0.3 }, 0, 0.0035 * s, 0, G);
    const dies = o.dies || 2;
    for (let i = 0; i < dies; i++) K.rbox(part, (dies === 2 ? 0.026 : 0.04) * s, 0.0022 * s, 0.044 * s, 0.0004 * s, { color: 0x0a0b0e, metalness: 0.3, roughness: 0.15 }, dies === 2 ? (i ? 0.0145 : -0.0145) * s : 0, 0.0052 * s, 0, G);
    const hn = o.hbm ?? 4;
    for (const hx of [-0.0355, 0.0355]) for (let j = 0; j < hn; j++) K.rbox(part, 0.009 * s, 0.003 * s, 0.011 * s, 0.0004 * s, { color: 0x24262b, metalness: 0.4, roughness: 0.18 }, hx * s, 0.0057 * s, (-0.0195 + j * 0.013) * s * (4 / Math.max(4, hn)), G);
    return G;
  };
  // an 8-GPU server (HGX-style) of height u rack units: front of drive bays and fan grilles, handles
  L.gpuServer = (part, x, y, z, o = {}, parent) => {
    const w = o.w || 0.44, h = (o.u || 8) * 0.0445, d = o.d || 0.9;
    const G = K.group(x, y, z, parent);
    K.rbox(part, w, h - 0.003, d, 0.004, [M('frame', part), M('frame', part), M('frame', part), M('frame', part), tm(part, L.tGpuServer(), { metalness: 0.4, roughness: 0.45 }), M('frame', part)], 0, h / 2, 0, G);
    for (const sx of [-1, 1]) K.rbox(part, 0.016, h * 0.7, 0.02, 0.006, { color: 0x6b7178, metalness: 0.8, roughness: 0.3 }, sx * (w / 2 - 0.012), h / 2, d / 2 + 0.008, G);
    return G;
  };
  // an 8-GPU server with its lid off, seen from above: chassis tray, fan wall at the front (+z), baseboard,
  // 8 GPU heatsinks (2 rows of 4) and 4 low NVSwitch heatsinks between them. Returns positions for pins and flows.
  // o.gpuPart(i) / o.gpuTop(i) let a scene give one GPU its own part or top colour (jobs, MIG, a hot GPU).
  L.finSink = (part, w, h, d, x, y, z, parent, o = {}) => {
    const G = K.group(x, y, z, parent), nf = o.fins || Math.max(12, Math.round(w / 0.0024));
    K.rbox(part, w, 0.006, d, 0.0012, o.base || { color: 0xc2764a, metalness: 1, roughness: 0.26 }, 0, 0.003, 0, G);
    const fins = []; for (let i = 0; i < nf; i++) fins.push([-w / 2 + 0.0008 + i * ((w - 0.0016) / (nf - 1)), 0.006 + h / 2, 0]);
    K.inst(part, 0.00045, h, d - 0.003, o.fin || { color: 0xc6cacf, metalness: 0.95, roughness: 0.34 }, fins, G);
    if (o.top) K.rbox(part, w * 0.98, 0.0016, d * 0.98, 0.0008, o.top, 0, 0.0068 + h, 0, G);
    return G;
  };
  L.gpuServerOpen = (part, x, y, z, o = {}, parent) => {
    const w = o.w || 0.44, h = o.h || 0.12, d = o.d || 0.8, G = K.group(x, y, z, parent);
    const steel = { color: 0x8e949b, metalness: 0.85, roughness: 0.38 };
    K.rbox(part, w, 0.004, d, 0.002, steel, 0, 0.002, 0, G);
    for (const sx of [-1, 1]) K.rbox(part, 0.003, h, d, 0.001, steel, sx * (w / 2 - 0.0015), h / 2, 0, G);
    K.rbox(part, w - 0.006, h - 0.01, 0.06, 0.004, [M('frame', part), M('frame', part), M('frame', part), M('frame', part), tm(part, L.tGpuServer(), { metalness: 0.4, roughness: 0.45 }), M('frame', part)], 0, (h - 0.01) / 2 + 0.004, d / 2 - 0.03, G);
    K.rbox(part, w - 0.03, 0.003, d * 0.62, 0.001, { color: 0x173022, roughness: 0.5 }, 0, 0.0055, -d * 0.16, G);
    const gpus = [], sws = [], gx = [-0.15, -0.05, 0.05, 0.15], gz = [-d * 0.36, -d * 0.04];
    gz.forEach((zz, r) => gx.forEach((xx, c) => {
      const i = r * 4 + c, gp = (o.gpuPart && o.gpuPart(i)) || part;
      L.finSink(gp, 0.088, o.sinkH || 0.07, 0.13, xx, 0.007, zz, G, { top: o.gpuTop && o.gpuTop(i) });
      gpus.push([x + xx, y + 0.08, z + zz]);
    }));
    for (let k = 0; k < 4; k++) { const sx = -0.15 + k * 0.1, sz = -d * 0.2; L.finSink(o.swPart || part, 0.07, 0.018, 0.05, sx, 0.007, sz, G, { fins: 18 }); sws.push([x + sx, y + 0.03, z + sz]); }
    // CPU area with DIMM rows between the GPUs and the fans
    const cp = o.cpuPart || part; for (const sx of [-1, 1]) { L.finSink(cp, 0.08, 0.03, 0.08, sx * 0.1, 0.007, d * 0.2, G, { fins: 22 }); for (let k = 0; k < 6; k++) K.rbox(cp, 0.004, 0.03, 0.1, 0.001, { color: 0x1c1e22, metalness: 0.3, roughness: 0.5 }, sx * (0.16 + (k % 3) * 0.008) * (k < 3 ? 1 : 0.38), 0.022, d * 0.2, G); }
    return { G, gpus, sws };
  };
  // a rack: rounded frame, side panels, equipment (front textured), optional perforated door, casters. Front faces +z.
  L.rack = (part, x, y, z, o = {}, parent) => {
    const W = o.w || 0.6, H = o.h || 2.0, D = o.d || 1.1, G = K.group(x, y, z, parent);
    if (o.ry) G.rotation.y = o.ry;
    const fr = o.frame === 'black' ? { color: 0x16171a, metalness: 0.5, roughness: 0.45 } : { color: 0x24272b, metalness: 0.55, roughness: 0.42 };
    K.rbox(part, W, 0.05, D, 0.008, fr, 0, H - 0.025, 0, G); K.rbox(part, W, 0.06, D, 0.008, fr, 0, 0.05, 0, G);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) K.cyl(part, 0.018, 0.03, 'black', sx * (W / 2 - 0.05), 0.015, sz * (D / 2 - 0.06), G, null, null, 14);
    for (const sx of [-1, 1]) K.rbox(part, 0.014, H - 0.1, D, 0.005, o.side === 'black' ? { color: 0x141518, metalness: 0.4, roughness: 0.5 } : fr, sx * (W / 2 - 0.007), H / 2, 0, G);
    for (const sx of [-1, 1]) K.rbox(part, 0.03, H - 0.1, 0.02, 0.004, { color: 0x3a3e44, metalness: 0.7, roughness: 0.35 }, sx * (W / 2 - 0.03), H / 2, D / 2 - 0.04, G);
    K.boxF(part, W - 0.03, H - 0.12, 0.01, 'black', L.tRackBack(), 0, H / 2, -D / 2 + 0.01, G, 5);
    const fill = o.fill || 'servers';
    if (fill === 'servers') K.boxF(part, W - 0.06, H - 0.16, D - 0.1, 'dark', L.tServer1U(), 0, H / 2, -0.02, G);
    else if (fill === 'gpu') { const n = o.n || 4; for (let i = 0; i < n; i++) L.gpuServer(part, 0, 0.1 + i * 0.37, -0.02, { w: W - 0.08, d: D - 0.14, u: 8 }, G); }
    if (o.door) { const dm = K.mat({ color: 0xffffff, metalness: 0.5, roughness: 0.45 }, part, { map: L.tRackDoor(), bumpMap: L.tRackDoorB(), bumpScale: 0.004 }); K.rbox(part, W - 0.01, H - 0.08, 0.02, 0.006, [M(fr, part), M(fr, part), M(fr, part), M(fr, part), dm, M(fr, part)], 0, H / 2, D / 2, G); }
    return G;
  };
  // a building block with ribbed wall panels, a parapet and a flat roof with a few roof units
  L.building = (part, x, z, w, d, h, o = {}, parent) => {
    const G = K.group(x, 0, z, parent);
    const wall = K.mat({ color: 0xffffff, metalness: 0.2, roughness: 0.55 }, part, { map: L.tPanel(o.panel || '#e4e6e3', o.line || '#c3c7c3'), bumpMap: L.tPanelB(), bumpScale: 0.01 });
    K.box(part, w, h, d, [wall, wall, M({ color: 0x9c9a95, roughness: 0.9 }, part), M('concrete', part), wall, wall], 0, h / 2, 0, G);
    K.rbox(part, w + 0.03, 0.05, d + 0.03, 0.01, { color: 0x3a3d41, metalness: 0.5, roughness: 0.4 }, 0, h + 0.025, 0, G);
    if (o.stripe !== false) K.box(part, w + 0.004, h * 0.06, d + 0.004, o.stripe || 'orange', 0, h * 0.86, 0, G);
    if (o.roof !== false) for (let i = 0; i < Math.max(1, Math.round(w / 1.6)); i++) K.rbox(part, 0.28, 0.16, 0.22, 0.02, { color: 0xbfc3c4, metalness: 0.5, roughness: 0.4 }, -w / 2 + 0.4 + i * 1.6, h + 0.13, -d / 4, G);
    return G;
  };
  // fan: dark ring, blades that spin, a wire guard on top
  const fan = (part, r, x, y, z, parent) => {
    K.cyl(part, r, r * 0.25, { color: 0x1b1c1f, metalness: 0.4, roughness: 0.5 }, x, y, z, parent, null, null, 28);
    const hub = K.group(x, y + r * 0.08, z, parent);
    for (let k = 0; k < 5; k++) { const b = K.box(part, r * 0.85, r * 0.02, r * 0.28, { color: 0x2a2c30, metalness: 0.5, roughness: 0.45 }, Math.cos(k * 1.2566) * r * 0.45, 0, Math.sin(k * 1.2566) * r * 0.45, hub); b.rotation.y = -k * 1.2566; b.rotation.x = 0.3; }
    K.cyl(part, r * 0.18, r * 0.12, 'steel', 0, 0.002, 0, hub, null, null, 16);
    K.anim((t, dt) => (hub.rotation.y += dt * 6));
    const guard = once('guard', () => K.tex((g, W, H) => { g.clearRect(0, 0, W, H); g.strokeStyle = '#9aa0a6'; g.lineWidth = 3; for (let k = 1; k < 9; k++) { g.beginPath(); g.arc(W / 2, H / 2, k * W / 18, 0, 7); g.stroke(); } for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(W / 2 + Math.cos(k * 0.785) * W / 2, H / 2 + Math.sin(k * 0.785) * H / 2); g.lineTo(W / 2 - Math.cos(k * 0.785) * W / 2, H / 2 - Math.sin(k * 0.785) * H / 2); g.stroke(); } }, 256, 256));
    const gm = K.mat({ color: 0xffffff, metalness: 0.8, roughness: 0.35, transparent: true, alphaTest: 0.3 }, part, { map: guard });
    K.cyl(part, r * 0.98, 0.002, [M('dark', part), gm, M('dark', part)], x, y + r * 0.14, z, parent, null, null, 28);
  };
  L.fan = fan;
  // dry cooler: casing with finned coil sides, two fans with guards on top, legs
  L.drycooler = (part, x, y, z, s = 1, parent) => {
    const G = K.group(x, y, z, parent);
    const coil = once('coil', () => K.tex((g, W, H) => { g.fillStyle = '#7d858c'; g.fillRect(0, 0, W, H); for (let x2 = 0; x2 < W; x2 += 3) { g.fillStyle = x2 % 6 ? '#9aa2a9' : '#5f676e'; g.fillRect(x2, 0, 1, H); } g.fillStyle = 'rgba(180,120,70,.5)'; for (let y2 = 10; y2 < H; y2 += 18) g.fillRect(0, y2, W, 3); }, 256, 128));
    const cm = tm(part, coil, { metalness: 0.7, roughness: 0.4 });
    const sd = M({ color: 0xd9dcd9, metalness: 0.4, roughness: 0.45 }, part);
    K.rbox(part, 1.0 * s, 0.35 * s, 0.45 * s, 0.015 * s, [sd, sd, sd, sd, cm, cm], 0, 0.3 * s, 0, G);
    for (const sx of [-0.25, 0.25]) fan(part, 0.17 * s, sx * s, 0.49 * s, 0, G);
    for (const sx of [-0.45, 0.45]) for (const sz of [-0.18, 0.18]) K.rbox(part, 0.035 * s, 0.14 * s, 0.035 * s, 0.006 * s, 'steel', sx * s, 0.07 * s, sz * s, G);
    return G;
  };
  // diesel generator in a sound enclosure: ribbed walls, louvres, doors with handles, exhaust stack with a rain cap, fuel tank base
  L.genset = (part, x, y, z, s = 1, parent, ry = 0) => {
    const G = K.group(x, y, z, parent); G.rotation.y = ry;
    const encl = once('encl', () => K.tex((g, W, H) => { g.fillStyle = '#e1ad1c'; g.fillRect(0, 0, W, H); for (let i = 0; i < 4; i++) { const x0 = 20 + i * (W - 40) / 4; rr(g, x0 + 6, 18, (W - 40) / 4 - 12, H - 36, 4, null, 'rgba(0,0,0,.35)', 3); rr(g, x0 + (W - 40) / 4 - 34, H / 2 - 20, 10, 40, 3, '#3b3f45'); } for (const x0 of [26, W - 26 - (W - 40) / 4 + 12]) for (let y2 = 34; y2 < H - 40; y2 += 10) { g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(x0 + 14, y2, (W - 40) / 4 - 40, 4); } }, 512, 220));
    const em = K.mat({ color: 0xffffff, metalness: 0.35, roughness: 0.45 }, part, { map: encl });
    const ye = M({ color: 0xe1ad1c, metalness: 0.35, roughness: 0.45 }, part);
    K.rbox(part, 1.4 * s, 0.56 * s, 0.55 * s, 0.02 * s, [ye, ye, ye, ye, em, em], 0, 0.36 * s, 0, G);
    K.rbox(part, 1.44 * s, 0.03 * s, 0.58 * s, 0.01 * s, ye, 0, 0.655 * s, 0, G);
    K.rbox(part, 1.46 * s, 0.08 * s, 0.6 * s, 0.01 * s, { color: 0x2a2c30, metalness: 0.5, roughness: 0.5 }, 0, 0.04 * s, 0, G);
    K.cyl(part, 0.045 * s, 0.32 * s, { color: 0x6b6e72, metalness: 0.8, roughness: 0.45 }, 0.5 * s, 0.82 * s, 0, G, null, null, 18);
    K.cyl(part, 0.06 * s, 0.015 * s, { color: 0x4a4d51, metalness: 0.8, roughness: 0.4 }, 0.5 * s, 0.98 * s, 0, G, null, null, 18);
    return G;
  };
  // horizontal fuel tank on saddles with end domes and a fill neck
  L.tank = (part, x, y, z, len = 1.4, r = 0.28, parent) => {
    const G = K.group(x, y, z, parent), m = { color: 0x8f9a92, metalness: 0.55, roughness: 0.42 };
    K.cyl(part, r, len, m, 0, r + 0.08, 0, G, 'x', null, 32);
    for (const sx of [-1, 1]) { const d = K.sphere(part, r, m, sx * len / 2, r + 0.08, 0, G); d.scale.set(0.35, 1, 1); K.rbox(part, 0.08, r + 0.08, r * 1.6, 0.01, { color: 0x2a2c30, metalness: 0.5, roughness: 0.5 }, sx * len * 0.33, (r + 0.08) / 2, 0, G); }
    K.cyl(part, 0.05, 0.1, 'steel', len * 0.2, 2 * r + 0.12, 0, G, null, null, 14);
    return G;
  };
  // oil-filled substation transformer: tank, banks of radiator fins, porcelain bushings with sheds, conservator tank, base rails
  L.transformer = (part, x, y, z, s = 1, parent) => {
    const G = K.group(x, y, z, parent);
    const tank = { color: 0x707a6e, metalness: 0.45, roughness: 0.5 };
    K.rbox(part, 0.78 * s, 0.72 * s, 0.56 * s, 0.03 * s, tank, 0, 0.44 * s, 0, G);
    K.rbox(part, 0.84 * s, 0.04 * s, 0.62 * s, 0.01 * s, tank, 0, 0.82 * s, 0, G);
    for (const sz of [-1, 1]) { const fins = []; for (let i = 0; i < 12; i++) fins.push([(-0.33 + i * 0.06) * s, 0.43 * s, sz * 0.38 * s]); K.inst(part, 0.012 * s, 0.6 * s, 0.17 * s, tank, fins, G); K.rbox(part, 0.74 * s, 0.03 * s, 0.03 * s, 0.01 * s, tank, 0, 0.75 * s, sz * 0.3 * s, G); K.rbox(part, 0.74 * s, 0.03 * s, 0.03 * s, 0.01 * s, tank, 0, 0.12 * s, sz * 0.3 * s, G); }
    const por = { color: 0x8a4a32, metalness: 0.1, roughness: 0.25 };
    for (const sx of [-0.25, 0, 0.25]) { K.cyl(part, 0.03 * s, 0.3 * s, por, sx * s, 0.98 * s, -0.08 * s, G, null, null, 16); for (let k = 0; k < 5; k++) K.cyl(part, 0.055 * s, 0.014 * s, por, sx * s, (0.87 + k * 0.05) * s, -0.08 * s, G, null, null, 18); K.cyl(part, 0.018 * s, 0.05 * s, 'steel', sx * s, 1.15 * s, -0.08 * s, G, null, null, 12); }
    for (const sx of [-0.2, 0, 0.2]) { K.cyl(part, 0.022 * s, 0.14 * s, por, sx * s, 0.92 * s, 0.16 * s, G, null, null, 14); for (let k = 0; k < 3; k++) K.cyl(part, 0.04 * s, 0.01 * s, por, sx * s, (0.88 + k * 0.035) * s, 0.16 * s, G, null, null, 16); }
    K.cyl(part, 0.09 * s, 0.6 * s, tank, -0.05 * s, 1.08 * s, 0.24 * s, G, 'x', null, 20);
    for (const sx of [-1, 1]) K.rbox(part, 0.05 * s, 0.18 * s, 0.04 * s, 0.01 * s, tank, sx * 0.22 * s, 0.94 * s, 0.24 * s, G);
    for (const sz of [-1, 1]) K.rbox(part, 0.9 * s, 0.07 * s, 0.07 * s, 0.01 * s, { color: 0x2a2c30, metalness: 0.5, roughness: 0.5 }, 0, 0.035 * s, sz * 0.22 * s, G);
    return G;
  };
  // a lineup of electrical cabinets: rounded doors with seams, handles, louvres, displays (texture by kind)
  L.cabinets = (part, x, y, z, n, kind, o = {}, parent) => {
    const G = K.group(x, y, z, parent); if (o.ry) G.rotation.y = o.ry;
    const w = o.w || 0.6, h = o.h || 1.9, d = o.d || 0.8, t = L.tCabinet(o.base || '#e6e8e6', kind);
    const body = M({ color: 0xdfe1df, metalness: 0.35, roughness: 0.5 }, part), front = tm(part, t, { metalness: 0.35, roughness: 0.5 });
    for (let i = 0; i < n; i++) { const cx = (i - (n - 1) / 2) * w; K.rbox(part, w - 0.012, h, d, 0.012, [body, body, body, body, front, body], cx, h / 2, 0, G); K.rbox(part, w - 0.004, 0.08, d + 0.004, 0.01, { color: 0x2a2c30, metalness: 0.4, roughness: 0.5 }, cx, 0.04, 0, G); }
    return G;
  };
  L.tree = (x, z, s = 1, parent) => {
    const G = K.group(x, 0, z, parent);
    K.cyl(null, 0.035 * s, 0.4 * s, { color: 0x5b4632, roughness: 0.9 }, 0, 0.2 * s, 0, G, null, 0.05 * s, 8);
    const greens = [0x4b7337, 0x557f3e, 0x416832];
    for (let k = 0; k < 6; k++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry((0.13 + rnd() * 0.08) * s, 1), K.mat({ color: greens[k % 3], roughness: 0.95, flatShading: true })); m.position.set((rnd() - 0.5) * 0.24 * s, (0.48 + rnd() * 0.22) * s, (rnd() - 0.5) * 0.24 * s); m.castShadow = m.receiveShadow = true; G.add(m); }
    return G;
  };
  // lattice transmission tower: four legs, cross bracing, two cross-arms with insulator strings
  L.pylon = (part, x, z, h = 2.4, parent) => {
    const G = K.group(x, 0, z, parent), m = { color: 0xa9aeb2, metalness: 0.85, roughness: 0.4 };
    const f = h * 0.09, top = h * 0.022, r = h * 0.007;
    const corners = [[-f, -f], [f, -f], [f, f], [-f, f]];
    const at = (a, b, t) => [a + (a * top / f - a) * t, h * t, b + (b * top / f - b) * t];
    corners.forEach(([a, b]) => K.tube(part, [at(a, b, 0), at(a, b, 1)], r, m, G, { straight: true, seg: 2, radial: 6 }));
    for (let k = 0; k < 6; k++) { const t0 = k / 6 * 0.86, t1 = (k + 1) / 6 * 0.86; for (let i = 0; i < 4; i++) { const [a, b] = corners[i], [c, d] = corners[(i + 1) % 4]; K.tube(part, [at(a, b, t0), at(c, d, t1)], r * 0.55, m, G, { straight: true, seg: 2, radial: 5 }); K.tube(part, [at(c, d, t0), at(a, b, t1)], r * 0.55, m, G, { straight: true, seg: 2, radial: 5 }); } }
    const por = { color: 0x8a4a32, metalness: 0.1, roughness: 0.3 };
    for (const y of [h * 0.74, h * 0.92]) { const half = y > h * 0.8 ? h * 0.16 : h * 0.22; K.tube(part, [[-half, y, 0], [half, y, 0]], r * 1.1, m, G, { straight: true, seg: 2, radial: 6 }); for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) K.cyl(part, h * 0.012, h * 0.008, por, sx * half * 0.92, y - h * 0.02 - k * h * 0.012, 0, G, null, null, 10); }
    return G;
  };
  // a dark label card with centred lines of text: lines = [[text, px, colour], ...]
  L.card = (part, lines, w, h, x, y, z, parent, o = {}) => {
    const t = K.tex((c, W, H) => {
      L.rr(c, 3, 3, W - 6, H - 6, 18, o.bg || '#101418'); c.strokeStyle = o.edge || '#3a414b'; c.lineWidth = 4; c.stroke();
      lines.forEach(([txt, sz, col], i) => { c.fillStyle = col || '#e8edf2'; c.font = `800 ${sz}px Inter, Arial, sans-serif`; c.textAlign = 'center'; c.fillText(txt, W / 2, (H / (lines.length + 1)) * (i + 1) + sz * 0.35); });
    }, 512, Math.round(512 * h / w));
    const m = K.mat({ color: 0xffffff, roughness: 0.45, emissive: 0xffffff, emissiveIntensity: 0.25, emissiveMap: t }, part, { map: t });
    const G = K.group(x, y, z, parent); if (o.ry) G.rotation.y = o.ry; if (o.rx) G.rotation.x = o.rx;
    const b = K.mat({ color: 0x1b1d20, metalness: 0.5, roughness: 0.4 }, part);
    K.box(part, w, h, 0.012, [b, b, b, b, m, b], 0, 0, 0, G); return G;
  };
  // a round dark plinth with a glowing coloured ring, for diagrams of ideas and processes
  L.plinth = (x, z, r, h = 0.05, col = 0xff6a13) => {
    K.cyl(null, r, h, K.mat({ color: 0x14202d, metalness: 0.1, roughness: 0.85, envMapIntensity: 0.25 }), x, h / 2, z, null, null, r - 0.02, 64);
    const m = K.mat({ color: col, emissive: col, emissiveIntensity: 0.35, roughness: 0.4 }); m.userData.keep = true;
    const t = new THREE.Mesh(new THREE.TorusGeometry(r - 0.005, 0.007, 8, 72), m); t.rotation.x = Math.PI / 2; t.position.set(x, h, z); K.scene.add(t); return h;
  };
  // a stack of coins (value bar), height ~ n coins
  L.coins = (part, n, x, y, z, parent, col = 0xd9a520) => { const m = K.mat({ color: col, metalness: 0.85, roughness: 0.3 }, part); for (let i = 0; i < n; i++) K.cyl(part, 0.05, 0.014, m, x + (i % 2) * 0.002, y + 0.007 + i * 0.015, z, parent, null, null, 28); };
  // ---- helpers for process diagrams (agents, payments) ----
  L.F = (w, sz) => `${w} ${sz}px Inter, Arial, sans-serif`;
  // an AI agent: a glossy violet orb on a short stand with a thin halo ring; returns the orb mesh (animate it if you like)
  L.agent = (part, x, y, z, parent, col = 0x6a35e8, r = 0.08) => {
    const G = K.group(x, y, z, parent);
    K.cyl(part, r * 0.55, r * 0.35, { color: 0x2a2d31, metalness: 0.7, roughness: 0.3 }, 0, r * 0.175, 0, G, null, r * 0.7, 32);
    const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 3), K.mat({ color: col, roughness: 0.3, metalness: 0.15, emissive: col, emissiveIntensity: 0.12 }, part)); orb.material.userData.keep = true;
    orb.position.set(0, r * 0.35 + r * 1.05, 0); orb.userData.part = part; G.add(orb);
    const hm = K.mat({ color: col, emissive: col, emissiveIntensity: 0.5, roughness: 0.4 }, part); hm.userData.keep = true;
    const halo = new THREE.Mesh(new THREE.TorusGeometry(r * 1.45, r * 0.06, 8, 48), hm); halo.rotation.x = Math.PI / 2.4; halo.position.copy(orb.position); halo.userData.part = part; G.add(halo);
    K.anim((t) => { orb.position.y = r * 1.4 + Math.sin(t * 1.6 + x) * r * 0.12; halo.position.y = orb.position.y; halo.rotation.z = t * 0.6; });
    return orb;
  };
  // a simple person figure (body + head)
  L.person = (part, x, y, z, ry = 0, shirt = 0x2f6fbf, skin = 0xe0b48f, parent, s = 1) => {
    const G = K.group(x, y, z, parent); G.rotation.y = ry; G.scale.setScalar(s);
    K.cyl(part, 0.04, 0.24, { color: shirt, roughness: 0.6 }, 0, 0.12, 0, G, null, 0.05, 18);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.035, 18, 14), K.mat({ color: skin, roughness: 0.6 }, part)); h.position.set(0, 0.29, 0); h.userData.part = part; G.add(h); return G;
  };
  // a glowing screen (canvas drawn by draw(c,W,H)) on a thin stand; o.ry, o.stand (height), o.W/o.H canvas size
  L.screen = (part, draw, w, h, x, y, z, parent, o = {}) => {
    const W = o.W || 512, H = o.H || Math.round(512 * h / w);
    const t = K.tex((c) => { c.fillStyle = o.bg || '#0d1014'; c.fillRect(0, 0, W, H); draw(c, W, H); }, W, H);
    const G = K.group(x, y, z, parent); if (o.ry) G.rotation.y = o.ry;
    const st = o.stand ?? 0.15; if (st > 0) K.cyl(part, 0.01, st, 'steel', 0, st / 2, 0, G, null, null, 8);
    const b = K.mat({ color: 0x1b1d20, metalness: 0.6, roughness: 0.35 }, part);
    K.box(part, w + 0.016, h + 0.016, 0.014, [b, b, b, b, K.mat({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.35, emissiveMap: t }, part, { map: t }), b], 0, st + h / 2, 0, G); return G;
  };
  // a sheet of paper (canvas) leaning on a small dark stand
  L.doc = (part, draw, w, h, x, y, z, parent, o = {}) => {
    const W = o.W || 256, H = o.H || Math.round(256 * h / w);
    const t = K.tex((c) => { c.fillStyle = '#f5f3ec'; c.fillRect(0, 0, W, H); draw(c, W, H); }, W, H);
    const G = K.group(x, y, z, parent); if (o.ry) G.rotation.y = o.ry; const S = K.group(0, 0, 0, G); S.rotation.x = -0.3;
    K.box(part, w, h, 0.006, K.mat({ color: 0xffffff, roughness: 0.7 }, part, { map: t }), 0, h / 2 + 0.02, 0, S);
    K.box(part, w + 0.02, 0.012, 0.1, { color: 0x3a3f46, metalness: 0.5, roughness: 0.4 }, 0, 0.006, 0.03, G); return G;
  };
  // a small server box (service), with a coloured front strip and a label card above
  L.service = (part, label, col, x, y, z, parent, o = {}) => {
    const G = K.group(x, y, z, parent); if (o.ry) G.rotation.y = o.ry; const w = o.w || 0.3, h = o.h || 0.2, d = o.d || 0.26;
    K.rbox(part, w, h, d, 0.012, { color: 0x24272b, metalness: 0.55, roughness: 0.4 }, 0, h / 2, 0, G);
    const m = K.mat({ color: col, emissive: col, emissiveIntensity: 0.4, roughness: 0.4 }, part); m.userData.keep = true;
    for (let i = 0; i < 3; i++) K.box(part, w * 0.8, 0.008, 0.004, m, 0, h * (0.3 + i * 0.22), d / 2 + 0.002, G);
    if (label) L.card(part, [[label, 54, '#' + col.toString(16).padStart(6, '0')]], Math.max(0.2, label.length * 0.026), 0.07, 0, h + 0.07, 0, G);
    return G;
  };
  return L;
};
