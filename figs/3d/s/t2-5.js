// NCA-AIIO 2.5 · A cluster in one rack, open at the front: GPU nodes at the bottom, storage nodes, head and login nodes, and four switches at the
// top; green compute-fabric cables, a blue storage-fabric cable, black in-band Ethernet and red out-of-band BMC cables. Own drawing.
FIG3D.def('t2-5', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.12, t.length * 0.018), 0.05, x, y, z);
  L.plinth(0, 0, 0.55, 0.05, 0x76b900);
  const W = 0.5, D = 0.6, U = 0.0445 * 0.7, X0 = 0.05, Y0 = 0.07;
  const fr = { color: 0x1b1d20, metalness: 0.6, roughness: 0.4 };
  for (const dx of [-W / 2, W / 2]) for (const dz of [-D / 2, D / 2]) K.box('rack', 0.02, 42 * U + 0.04, 0.02, fr, X0 + dx, Y0 + 21 * U, dz);
  K.box('rack', W + 0.02, 0.02, D + 0.02, fr, X0, Y0 + 42 * U + 0.03, 0);
  const unit = (part, u, h, col, led) => { K.rbox(part, W - 0.04, h * U - 0.004, D - 0.06, 0.004, { color: col, metalness: 0.5, roughness: 0.4 }, X0, Y0 + (u + h / 2) * U, 0); if (led) K.box(part, 0.02, 0.006, 0.004, { color: led, emissive: led }, X0 + W / 2 - 0.05, Y0 + (u + h / 2) * U, D / 2 - 0.028); return Y0 + (u + h / 2) * U; };
  const yc = []; for (let i = 0; i < 4; i++) yc.push(unit('compute', 1 + i * 6, 6, 0x2a2e34, 0x76b900));
  for (let i = 0; i < 4; i++) for (let k = 0; k < 8; k++) K.box('compute', 0.035, 6 * U - 0.01, 0.004, { color: 0x3a4048, metalness: 0.6 }, X0 - 0.18 + k * 0.045, yc[i], D / 2 - 0.028);
  const ys = [unit('storage', 26, 2, 0x3a3f46, 0x5fb3ff), unit('storage', 28, 2, 0x3a3f46, 0x5fb3ff)];
  const yh = unit('head', 31, 1, 0x4a4f56, 0xffc233), yl = unit('login', 32, 1, 0x4a4f56, 0xffffff);
  const sw = { cfab: unit('cfab', 37, 1, 0x1b2a1b, 0x76b900), sfab: unit('sfab', 38, 1, 0x1b2230, 0x5fb3ff), inband: unit('inband', 39, 1, 0x222222, 0xcccccc), oob: unit('oob', 40, 1, 0x2a1b1b, 0xe0453a) };
  const FZ = D / 2 - 0.02, cab = (part, y0, y1, x, col) => { K.tube(part, [[x, y0, FZ], [x, y0, FZ + 0.05], [x, y1, FZ + 0.05], [x, y1, FZ]], 0.0035, { color: col, roughness: 0.6 }); return [[x, y0, FZ + 0.05], [x, y1, FZ + 0.05]]; };
  const P = { cfab: [], sfab: [], inband: [], oob: [] };
  yc.forEach((y, i) => { P.cfab.push(cab('cfab', y, sw.cfab, X0 - 0.2 + i * 0.03, 0x76b900)); P.oob.push(cab('oob', y, sw.oob, X0 + 0.17 + i * 0.012, 0xe0453a)); P.inband.push(cab('inband', y, sw.inband, X0 + 0.1 + i * 0.01, 0x222222)); });
  ys.forEach((y, i) => P.sfab.push(cab('sfab', y, sw.sfab, X0 - 0.05 + i * 0.02, 0x3a8fd6)));
  P.sfab.push(cab('sfab', yc[3], sw.sfab, X0 - 0.08, 0x3a8fd6)); P.inband.push(cab('inband', yh, sw.inband, X0 + 0.14, 0x222222)); P.inband.push(cab('inband', yl, sw.inband, X0 + 0.145, 0x222222));
  for (const k of Object.keys(P)) K.flow(k, { cfab: 0x9be12a, sfab: 0x5fb3ff, inband: 0xe8edf2, oob: 0xff6a5a }[k], P[k], { size: 0.008, gap: 0.04, speed: 0.35 });
  const LX = X0 - W / 2 - 0.13;
  C('compute', 'GPU nodes · 400G per GPU', '#a6e05a', LX, yc[1], 0.2); C('storage', 'storage · datasets + checkpoints', '#8fc0ff', LX, ys[0], 0.2); C('head', 'head · BCM, scheduler', '#ffd35a', LX, yh + 0.02, 0.2);
  C('login', 'login · sbatch', '#e8edf2', LX, yl + 0.06, 0.2); C('cfab', 'compute fabric', '#a6e05a', X0 + W / 2 + 0.2, sw.cfab - 0.06, 0.2); C('sfab', 'storage fabric', '#8fc0ff', X0 + W / 2 + 0.2, sw.sfab - 0.01, 0.2);
  C('inband', 'in-band Ethernet', '#e8edf2', X0 + W / 2 + 0.2, sw.inband + 0.04, 0.2); C('oob', 'OOB · BMC', '#ff8a7a', X0 + W / 2 + 0.2, sw.oob + 0.09, 0.2);
  K.pin('compute', [X0 - 0.15, yc[1], FZ + 0.06]); K.pin('storage', [X0 - 0.15, ys[0], FZ + 0.06]); K.pin('head', [X0 - 0.15, yh, FZ + 0.06]); K.pin('login', [X0 - 0.15, yl + 0.01, FZ + 0.06]);
  K.pin('cfab', [X0 + 0.2, sw.cfab, FZ + 0.06]); K.pin('sfab', [X0 + 0.2, sw.sfab, FZ + 0.06]); K.pin('inband', [X0 + 0.2, sw.inband, FZ + 0.06]); K.pin('oob', [X0 + 0.2, sw.oob, FZ + 0.06]);
  K.cam('home', [0.3, 1.0, 2.0], [0.05, 0.75, 0.2], { k: 1.0 });
  K.cam('poster', [0.4, 0.95, 1.9], [0.05, 0.75, 0.2], { k: 0.95 });
  for (const k of ['compute', 'storage', 'head', 'login', 'cfab', 'sfab', 'inband', 'oob']) K.cam(k, [0.1, 0.4, 1.3], [0, 0, 0], { k: 1.7 });
  K.light({ r: 3, c: [0, 0.6, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, { cam: 'home' }] };
});
