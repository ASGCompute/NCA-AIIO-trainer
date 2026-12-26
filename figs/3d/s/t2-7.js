// NCA-AIIO 2.7 · Rail-optimized fabric: four GPU nodes in a row, four leaf switches above (one per rail), two spine switches on top. GPU k of
// every node is cabled to leaf k in its rail colour, so GPU k to GPU k across nodes is one hop; leaves join through the spines.
FIG3D.def('t2-7', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.022), 0.06, x, y, z);
  L.plinth(0, 0, 0.85, 0.05, 0x76b900);
  const RC = [0xe0453a, 0xffc233, 0x3fc1c9, 0x8f7bff], NX = [-0.54, -0.18, 0.18, 0.54], LXs = [-0.45, -0.15, 0.15, 0.45];
  NX.forEach((x) => { const g = K.group(x, 0.05, 0.2); g.scale.setScalar(0.6); L.gpuServer('node', 0, 0, 0, { u: 4, w: 0.44, d: 0.5 }, g); for (let k = 0; k < 4; k++) K.box('node', 0.03, 0.02, 0.01, { color: RC[k], emissive: RC[k], emissiveIntensity: 0.4 }, x - 0.09 + k * 0.06, 0.12, 0.05); });
  const sw = (p, x, y, z, col) => { K.rbox(p, 0.22, 0.03, 0.16, 0.004, { color: 0x23262a, metalness: 0.6 }, x, y, z); K.box(p, 0.2, 0.006, 0.004, { color: col, emissive: col, emissiveIntensity: 0.5 }, x, y, z + 0.081); };
  LXs.forEach((x, k) => sw('r' + k, x, 0.55, -0.1, RC[k]));
  sw('spine', -0.2, 0.85, -0.25, 0x76b900); sw('spine', 0.2, 0.85, -0.25, 0x76b900);
  const paths = [[], [], [], []], sp = [];
  NX.forEach((x) => { for (let k = 0; k < 4; k++) { const a = [x - 0.09 + k * 0.06, 0.12, 0.04], b = [LXs[k] - 0.06 + (NX.indexOf(x)) * 0.04, 0.54, -0.02]; const pts = [a, [a[0], 0.3, 0.0], [b[0], 0.45, -0.02], b]; K.tube('r' + k, pts, 0.003, { color: RC[k], emissive: RC[k], emissiveIntensity: 0.25 }); paths[k].push(pts); } });
  LXs.forEach((x) => { for (const s of [-0.2, 0.2]) { const pts = [[x, 0.57, -0.12], [x, 0.7, -0.18], [s, 0.83, -0.24]]; K.tube('spine', pts, 0.003, { color: 0x9be12a, emissive: 0x1a3000 }); sp.push(pts); } });
  paths.forEach((p, k) => K.flow('r' + k, RC[k], p, { size: 0.01, gap: 0.04, speed: 0.4 }));
  K.flow('spine', 0x9be12a, sp, { size: 0.01, gap: 0.04, speed: 0.4 });
  C('node', '4 nodes · one 400G port per GPU', '#e8edf2', 0, 0.02, 0.5);
  ['rail 0', 'rail 1', 'rail 2', 'rail 3'].forEach((t, k) => C('r' + k, t, ['#ff8a7a', '#ffd35a', '#7ee0e6', '#c8bfff'][k], LXs[k], 0.63, -0.1));
  C('spine', 'spine · 1:1 fat-tree', '#a6e05a', 0, 0.94, -0.25);
  K.pin('node', [-0.75, 0.1, 0.35]); for (let k = 0; k < 4; k++) K.pin('r' + k, [LXs[k] - 0.1, 0.56, 0.0]); K.pin('spine', [-0.35, 0.86, -0.2]);
  K.cam('home', [0.0, 1.0, 2.0], [0.0, 0.45, 0.0], { k: 1.0 });
  K.cam('poster', [0.0, 0.95, 1.9], [0.0, 0.45, 0.0], { k: 0.95 });
  K.cam('node', [0.0, 0.6, 1.4], [0, 0, 0], { k: 1.2 }); for (let k = 0; k < 4; k++) K.cam('r' + k, [0.0, 0.7, 1.5], [0, 0, 0], { k: 1.2 }); K.cam('spine', [0.0, 0.9, 1.4], [0, 0, 0], { k: 1.3 });
  K.light({ r: 3, c: [0, 0.5, 0] });
  return { posterE: 0, steps: [{}, {}, {}, { cam: 'home' }, {}] };
});
