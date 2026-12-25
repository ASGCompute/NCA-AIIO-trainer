// Shared 3D parts for the figure scenes (engine.js): chips, servers, racks, power and cooling plant, buildings.
// Sizes are in metres. Each builder takes the part (node id) it belongs to, so a tap or a step lights the whole object.
window.FIG3D_LIB = function (K) {
  const { THREE } = K;
  const T = {};
  const once = (k, fn) => T[k] || (T[k] = fn());
  const rr = (g, x, y, w, h, r, fill, stroke, lw = 2) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); } };
  const grad = (g, H, a, b) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, a); gr.addColorStop(1, b); return gr; };
  const vents = (g, x0, x1, y0, y1, col, p = 9, r = 2.6) => { g.fillStyle = col; for (let x = x0; x < x1; x += p) for (let y = y0; y < y1; y += p) { g.beginPath(); g.arc(x, y + ((x / p) % 2) * (p / 2), r, 0, 7); g.fill(); } };
  const L = {};
  L.rr = rr; L.vents = vents;
  // ---- textures ----
  L.tGpuServer = () => once('gsrv', () => K.tex((g, W, H) => {
    g.fillStyle = grad(g, H, '#e3e6e8', '#c4c9cd'); g.fillRect(0, 0, W, H);
    vents(g, 30, W * 0.62, 22, H - 70, '#8d949b', 11, 3.4);
    for (let i = 0; i < 8; i++) rr(g, W * 0.66 + i * 36, 30, 28, H - 120, 4, '#3a3e43');
    for (let i = 0; i < 6; i++) { rr(g, 30 + i * 80, H - 52, 70, 34, 4, '#b5babf', '#8a9096'); rr(g, 36 + i * 80, H - 46, 58, 22, 3, '#1b1d20'); }
    g.fillStyle = '#35d07f'; g.beginPath(); g.arc(W - 30, H - 34, 6, 0, 7); g.fill();
  }, 1024, 400));
  L.tServer1U = () => once('s1u', () => K.tex((g, W, H) => {
    g.fillStyle = grad(g, H, '#2f3338', '#23262a'); g.fillRect(0, 0, W, H);
    for (let r = 0; r < 4; r++) { const y = r * H / 4; g.fillStyle = r % 2 ? '#2b2f34' : '#30353a'; g.fillRect(0, y + 1, W, H / 4 - 2); vents(g, 40, W * 0.55, y + 8, y + H / 4 - 6, '#15171a', 8, 2.2); for (let i = 0; i < 6; i++) rr(g, W * 0.6 + i * 44, y + 6, 36, H / 4 - 12, 3, '#1a1c1f', '#4a4f55'); g.fillStyle = r === 2 ? '#ffb020' : '#35d07f'; g.fillRect(W - 40, y + H / 8 - 3, 10, 6); }
  }, 512, 256));
  L.tRackDoor = () => once('door', () => K.tex((g, W, H) => {
    g.fillStyle = '#1c1f23'; g.fillRect(0, 0, W, H);
    vents(g, 18, W - 14, 30, H - 30, '#3a3f46', 9, 3);
    g.fillStyle = '#ff6a13'; g.fillRect(W / 2 - 30, 10, 60, 6);
  }, 256, 768));
  L.tRackBack = () => once('back', () => K.tex((g, W, H) => {
    g.fillStyle = '#181a1d'; g.fillRect(0, 0, W, H);
    for (const x of [14, W - 34]) { rr(g, x, 20, 20, H - 40, 4, '#c8462f'); g.fillStyle = '#1a1a1a'; for (let y = 34; y < H - 30; y += 22) g.fillRect(x + 5, y, 10, 10); }
    for (let i = 0; i < 9; i++) { const x = 52 + i * 17; g.strokeStyle = i % 3 ? '#2a5fa8' : '#3b3f45'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, 10); g.bezierCurveTo(x + 8, H * 0.3, x - 6, H * 0.7, x + 4, H - 10); g.stroke(); }
  }, 256, 768));
  L.tPanel = (col = '#d9dcd8', line = '#b7bbb7') => once('panel' + col, () => K.tex((g, W, H) => {
    g.fillStyle = col; g.fillRect(0, 0, W, H); g.strokeStyle = line; g.lineWidth = 3;
    for (let x = 0; x < W; x += W / 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke();
  }, 512, 256, { repeat: [1, 1] }));
  L.tCabinet = (base = '#e6e8e6', kind = 'ups') => once('cab' + base + kind, () => K.tex((g, W, H) => {
    g.fillStyle = grad(g, H, base, '#c8ccc9'); g.fillRect(0, 0, W, H);
    for (let i = 0; i < 3; i++) rr(g, 10 + i * (W - 20) / 3, 10, (W - 20) / 3 - 8, H - 20, 6, null, '#9aa0a4', 3);
    if (kind === 'ups') { rr(g, 30, 40, 90, 60, 6, '#152230'); g.fillStyle = '#35d07f'; g.fillRect(40, 60, 40, 6); g.fillRect(40, 76, 60, 6); }
    if (kind === 'batt') for (let r = 0; r < 6; r++) for (let i = 0; i < 3; i++) rr(g, 22 + i * (W - 20) / 3, 30 + r * (H - 60) / 6, (W - 20) / 3 - 30, (H - 60) / 6 - 10, 3, '#2b3a4a');
    if (kind === 'swg') for (let i = 0; i < 3; i++) { const x = 18 + i * (W - 20) / 3; rr(g, x + 10, 40, 60, 40, 4, '#29313a'); g.fillStyle = i === 1 ? '#d04a3a' : '#35d07f'; g.beginPath(); g.arc(x + 100, 60, 8, 0, 7); g.fill(); rr(g, x + 20, H * 0.55, (W - 20) / 3 - 50, 18, 4, '#7b8288'); }
    vents(g, 20, W - 20, H - 60, H - 16, '#9aa0a4', 10, 2.6);
  }, 512, 512));
  L.tGrid = (c1 = '#5f7f4a', c2 = '#587644') => once('grass' + c1, () => K.tex((g, W, H) => { g.fillStyle = c1; g.fillRect(0, 0, W, H); for (let i = 0; i < 1600; i++) { g.fillStyle = Math.random() < 0.5 ? c2 : '#6a8a52'; g.fillRect(Math.random() * W, Math.random() * H, 3, 3); } }, 256, 256, { repeat: [6, 6] }));
  // ---- parts ----
  // GPU package seen from above: substrate, one or two dies, HBM stacks along the sides
  L.gpuPkg = (part, x, y, z, s = 1, o = {}, parent) => {
    const G = K.group(x, y, z, parent);
    K.box(part, 0.09 * s, 0.003 * s, 0.075 * s, 'substrate', 0, 0.0015 * s, 0, G);
    K.box(part, 0.07 * s, 0.0015 * s, 0.056 * s, o.interposer || 'dark', 0, 0.0035 * s, 0, G);
    const dies = o.dies || 2;
    for (let i = 0; i < dies; i++) K.box(part, (dies === 2 ? 0.026 : 0.04) * s, 0.0022 * s, 0.044 * s, 'die', dies === 2 ? (i ? 0.0145 : -0.0145) * s : 0, 0.0052 * s, 0, G);
    const hn = o.hbm ?? 4;
    for (const hx of [-0.0355, 0.0355]) for (let j = 0; j < hn; j++) K.box(part, 0.009 * s, 0.003 * s, 0.011 * s, 'hbm', hx * s, 0.0057 * s, (-0.0195 + j * 0.013) * s * (4 / Math.max(4, hn)), G);
    return G;
  };
  // an 8-GPU server (HGX-style) of height hU rack units, front textured; returns the group
  L.gpuServer = (part, x, y, z, o = {}, parent) => {
    const w = o.w || 0.44, h = (o.u || 8) * 0.0445, d = o.d || 0.9;
    const G = K.group(x, y, z, parent);
    K.boxF(part, w, h, d, 'alu', L.tGpuServer(), 0, h / 2, 0, G);
    return G;
  };
  // a rack: frame, side panels, stacked equipment (front textured), optional door. Front faces +z.
  L.rack = (part, x, y, z, o = {}, parent) => {
    const W = o.w || 0.6, H = o.h || 2.0, D = o.d || 1.1, G = K.group(x, y, z, parent);
    if (o.ry) G.rotation.y = o.ry;
    const fr = o.frame || 'frame';
    K.box(part, W, 0.05, D, fr, 0, H - 0.025, 0, G); K.box(part, W, 0.06, D, fr, 0, 0.03, 0, G);
    for (const sx of [-1, 1]) K.box(part, 0.012, H - 0.1, D, o.side || 'dark', sx * (W / 2 - 0.006), H / 2, 0, G);
    K.boxF(part, W - 0.03, H - 0.12, 0.01, 'black', L.tRackBack(), 0, H / 2, -D / 2 + 0.01, G, 5);
    const fill = o.fill || 'servers';
    if (fill === 'servers') K.boxF(part, W - 0.04, H - 0.14, D - 0.08, 'dark', L.tServer1U(), 0, H / 2, 0.0, G);
    else if (fill === 'gpu') { const n = o.n || 4; for (let i = 0; i < n; i++) L.gpuServer(part, 0, 0.1 + i * 0.37, 0, { w: W - 0.05, d: D - 0.1, u: 8 }, G); }
    if (o.door) K.boxF(part, W - 0.01, H - 0.08, 0.02, 'black', L.tRackDoor(), 0, H / 2, D / 2, G);
    return G;
  };
  // a plain building block with panel walls and a flat roof
  L.building = (part, x, z, w, d, h, o = {}, parent) => {
    const G = K.group(x, 0, z, parent);
    const wall = K.mat(o.wall || 'white', part, { map: L.tPanel(o.panel || '#e4e6e3', o.line || '#c3c7c3') });
    K.box(part, w, h, d, [wall, wall, K.mat('concrete', part), K.mat('concrete', part), wall, wall], 0, h / 2, 0, G);
    K.box(part, w + 0.02, 0.03, d + 0.02, 'frame', 0, h + 0.015, 0, G);
    if (o.stripe !== false) K.box(part, w + 0.004, h * 0.06, d + 0.004, o.stripe || 'orange', 0, h * 0.86, 0, G);
    return G;
  };
  L.drycooler = (part, x, y, z, s = 1, parent) => {
    const G = K.group(x, y, z, parent);
    K.box(part, 1.0 * s, 0.35 * s, 0.45 * s, 'side', 0, 0.3 * s, 0, G);
    for (const sx of [-0.25, 0.25]) { K.cyl(part, 0.17 * s, 0.03 * s, 'black', sx * s, 0.49 * s, 0, G); const f = K.cyl(part, 0.15 * s, 0.01 * s, 'dark', sx * s, 0.51 * s, 0, G); K.anim((t, dt) => (f.rotation.y += dt * 6)); }
    for (const sx of [-0.45, 0.45]) for (const sz of [-0.18, 0.18]) K.box(part, 0.03 * s, 0.14 * s, 0.03 * s, 'steel', sx * s, 0.07 * s, sz * s, G);
    return G;
  };
  L.genset = (part, x, y, z, s = 1, parent, ry = 0) => {
    const G = K.group(x, y, z, parent); G.rotation.y = ry;
    K.boxF(part, 1.4 * s, 0.6 * s, 0.55 * s, 'yellow', K.tex((g, W, H) => { g.fillStyle = '#e8b520'; g.fillRect(0, 0, W, H); vents(g, 20, W * 0.4, 20, H - 20, '#9b7810', 12, 4); vents(g, W * 0.6, W - 20, 20, H - 20, '#9b7810', 12, 4); rr(g, W * 0.44, 30, W * 0.12, H - 60, 6, '#3a3e43'); }, 512, 220), 0, 0.33 * s, 0, G);
    K.box(part, 1.45 * s, 0.05 * s, 0.6 * s, 'dark', 0, 0.025 * s, 0, G);
    K.cyl(part, 0.05 * s, 0.25 * s, 'steel', 0.5 * s, 0.75 * s, 0, G);
    return G;
  };
  L.transformer = (part, x, y, z, s = 1, parent) => {
    const G = K.group(x, y, z, parent);
    K.box(part, 0.8 * s, 0.75 * s, 0.6 * s, { color: 0x6f7a6c, metalness: 0.4, roughness: 0.55 }, 0, 0.45 * s, 0, G);
    for (let i = 0; i < 7; i++) { K.box(part, 0.02 * s, 0.6 * s, 0.18 * s, { color: 0x67715f, metalness: 0.4, roughness: 0.55 }, (-0.33 + i * 0.11) * s, 0.43 * s, 0.39 * s, G); K.box(part, 0.02 * s, 0.6 * s, 0.18 * s, { color: 0x67715f, metalness: 0.4, roughness: 0.55 }, (-0.33 + i * 0.11) * s, 0.43 * s, -0.39 * s, G); }
    for (const sx of [-0.25, 0, 0.25]) { K.cyl(part, 0.035 * s, 0.28 * s, 'white', sx * s, 0.96 * s, -0.1 * s, G); for (let k = 0; k < 4; k++) K.cyl(part, 0.06 * s, 0.015 * s, 'white', sx * s, (0.86 + k * 0.06) * s, -0.1 * s, G); }
    K.box(part, 0.84 * s, 0.08 * s, 0.64 * s, 'dark', 0, 0.04 * s, 0, G);
    return G;
  };
  L.cabinets = (part, x, y, z, n, kind, o = {}, parent) => {
    const G = K.group(x, y, z, parent); if (o.ry) G.rotation.y = o.ry;
    const w = o.w || 0.6, h = o.h || 1.9, d = o.d || 0.8, t = L.tCabinet(o.base || '#e6e8e6', kind);
    for (let i = 0; i < n; i++) K.boxF(part, w - 0.01, h, d, o.mat || 'side', t, (i - (n - 1) / 2) * w, h / 2, 0, G);
    return G;
  };
  L.tree = (x, z, s = 1, parent) => {
    const G = K.group(x, 0, z, parent);
    K.cyl(null, 0.04 * s, 0.35 * s, { color: 0x5b4632, roughness: 0.9 }, 0, 0.17 * s, 0, G, null, null, 8);
    const m = { color: 0x4f7a3c, roughness: 0.95 };
    K.sphere(null, 0.22 * s, m, 0, 0.5 * s, 0, G); K.sphere(null, 0.16 * s, m, 0.1 * s, 0.62 * s, 0.05 * s, G);
    return G;
  };
  L.pylon = (part, x, z, h = 2.4, parent) => {
    const G = K.group(x, 0, z, parent), m = 'steel';
    const f = h * 0.075;
    for (const [a, b] of [[-f, -f], [f, -f], [-f, f], [f, f]]) K.tube(part, [[a, 0, b], [a * 0.25, h, b * 0.25]], h * 0.008, m, G, { straight: true, seg: 2, radial: 6 });
    for (const y of [h * 0.72, h * 0.92]) K.box(part, h * 0.42, h * 0.012, h * 0.016, m, 0, y, 0, G);
    return G;
  };
  return L;
};
