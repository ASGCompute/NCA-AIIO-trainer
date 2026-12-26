// DC-BUILD 5.2 · Fiber and copper on a bench: an aqua OM4 run with a ~100 m mark, a yellow OS2 run to a far campus building,
// a big MPO connector with 12 coloured fibers, a blue Cat6A run 90 + 10 m, and an inspection scope over a dirty end face.
FIG3D.def('dcb-5-2', (K) => {
  const L = K.L, F = L.F, THREE = K.THREE;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 3.0, 0.04, 1.6, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const jack = (c) => ({ color: c, roughness: 0.45, metalness: 0.05 });
  // multimode
  { const pts = []; for (let i = 0; i <= 30; i++) { const t = i / 30; pts.push([-1.3 + t * 0.9, 0.07 + 0.02 * Math.sin(t * 9), -0.45 + 0.05 * Math.sin(t * 5)]); } K.tube('mm', pts, 0.012, jack(0x2fc6c9)); }
  for (const x of [-1.3, -0.4]) K.rbox('mm', 0.05, 0.03, 0.03, 0.005, { color: 0x9aa4b2, metalness: 0.6 }, x, 0.07, -0.45);
  // singlemode to a far building
  { const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push([-0.25 + t * 1.25, 0.06, -0.55 + 0.08 * Math.sin(t * 6)]); } K.tube('sm', pts, 0.012, jack(0xf2c400)); }
  { const g = K.group(1.15, 0.04, -0.55); g.scale.setScalar(0.12); L.building('sm', 0, 0, 2.2, 1.6, 1.2, { roof: false }, g); }
  // MPO connector
  { const g = K.group(0.2, 0.04, 0.25); K.rbox('mpo', 0.22, 0.07, 0.1, 0.015, { color: 0x2fc6c9, roughness: 0.45 }, 0, 0.05, 0, g); K.rbox('mpo', 0.06, 0.05, 0.08, 0.01, { color: 0x1b1d20 }, 0.14, 0.05, 0, g);
    const cols = [0x2f6fbf, 0xff8a3d, 0x37b34a, 0x8a5a2b, 0x9aa4b2, 0xffffff, 0xe0453a, 0x111111, 0xf2d400, 0x8a3ad6, 0xff7fb0, 0x2fc6c9];
    cols.forEach((c, i) => K.sphere('mpo', 0.006, { color: c, emissive: c, emissiveIntensity: 0.25 }, 0.172, 0.05, -0.033 + i * 0.006, g));
    K.tube('mpo', [[-0.11, 0.05, 0], [-0.4, 0.05, 0.05], [-0.6, 0.05, -0.1]], 0.016, jack(0x2fc6c9), g); }
  // copper Cat6A 90 + 10
  { K.tube('cu', [[-1.35, 0.06, 0.5], [-0.45, 0.06, 0.5]], 0.01, jack(0x2f6fbf), null, { straight: true }); K.tube('cu', [[-0.45, 0.06, 0.5], [-0.35, 0.09, 0.42]], 0.008, jack(0x8fc0ff));
    K.rbox('cu', 0.9, 0.006, 0.01, 0.002, { color: 0x2f6fbf, emissive: 0x112244 }, -0.9, 0.02, 0.58); K.rbox('cu', 0.1, 0.006, 0.01, 0.002, { color: 0xff8a3d, emissive: 0x442211 }, -0.4, 0.02, 0.58);
    K.rbox('cu', 0.05, 0.04, 0.04, 0.006, { color: 0xd9dcd8 }, -1.36, 0.06, 0.5); }
  // inspection
  const IX = 1.0, IZ = 0.35;
  K.cyl('clean', 0.08, 0.02, { color: 0x1b1d20 }, IX, 0.05, IZ, null, null, null, 32);
  K.cyl('clean', 0.035, 0.18, { color: 0x3a3f46, metalness: 0.5 }, IX - 0.15, 0.12, IZ, null, null, null, 20);
  L.screen('clean', (c, W, H) => { c.fillStyle = '#111'; c.fillRect(0, 0, W, H); c.fillStyle = '#d9d2b8'; c.beginPath(); c.arc(W / 2, H / 2, H * 0.42, 0, 7); c.fill(); c.fillStyle = '#f7f3e3'; c.beginPath(); c.arc(W / 2, H / 2, H * 0.1, 0, 7); c.fill(); c.fillStyle = '#4a3b2a'; [[0.42, 0.4, 9], [0.58, 0.62, 6], [0.47, 0.58, 4], [0.6, 0.38, 7]].forEach(([x, y, r]) => { c.beginPath(); c.arc(W * x, H * y, r * 2, 0, 7); c.fill(); }); c.fillStyle = '#ff7a6a'; c.font = F(800, 34); c.fillText('FAIL', 20, 46); }, 0.26, 0.2, IX + 0.05, 0.04, IZ - 0.08, null, { stand: 0.1, ry: -0.2 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('mm', 'OM4 · ~100 m', '#2fc6c9', -0.85, 0.2, -0.45); C('sm', 'OS2 · km', '#f2c400', 0.5, 0.2, -0.6); C('mpo', 'MPO · 12 fibers', '#e8edf2', 0.2, 0.24, 0.25);
  C('cu', 'Cat6A · 90 + 10 m', '#8fc0ff', -0.85, 0.18, 0.5); C('clean', 'inspect · clean · inspect', '#7bd389', IX, 0.48, IZ - 0.08);
  K.pin('mm', [-1.2, 0.32, -0.45]); K.pin('sm', [0.75, 0.32, -0.6]); K.pin('mpo', [-0.05, 0.36, 0.25]); K.pin('cu', [-1.25, 0.30, 0.5]); K.pin('clean', [IX - 0.3, 0.5, IZ - 0.08]);
  K.cam('home', [0.1, 1.6, 2.4], [0.0, 0.1, 0.0], { k: 1.0 });
  K.cam('poster', [0.4, 1.5, 2.3], [0.0, 0.1, 0.0], { k: 1.0 });
  for (const k of ['mm', 'sm', 'mpo', 'cu', 'clean']) K.cam(k, [0.2, 0.9, 1.4], [0, 0, 0], { k: k === 'mpo' ? 1.6 : 1.25 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
