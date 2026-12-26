// NCA-AIIO 2.1+ · From Hopper to Vera Rubin and Feynman: six plinths rising along a timeline, each with a magnified GPU package: one die with
// HBM (Hopper), two dies (Blackwell), two dies with taller HBM stacks (Blackwell Ultra), two dies with HBM4 and a CPU beside (Vera Rubin),
// four dies (Rubin Ultra, planned) and a glass outline for Feynman (announced). Own drawing, not to scale.
FIG3D.def('t2-1b', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  const ids = ['hopper', 'blackwell', 'bultra', 'rubin', 'rultra', 'feynman'], yr = ['2022', '2024', '2025', '2026', '2027 · planned', '2028 · announced'];
  const name = ['Hopper', 'Blackwell', 'Blackwell Ultra', 'Vera Rubin', 'Rubin Ultra', 'Feynman'], P = {};
  K.rbox('time', 3.4, 0.01, 0.04, 0.004, { color: 0x76b900, emissive: 0x1a3000 }, 0, 0.005, 0.5);
  ids.forEach((id, i) => { const x = -1.45 + i * 0.58, h = 0.05 + i * 0.05; P[id] = [x, h]; K.cyl(null, 0.25, h, { color: 0x14202d, roughness: 0.8 }, x, h / 2, 0, null, null, 0.23, 48); K.cyl(null, 0.252, 0.008, { color: 0x76b900, emissive: 0x76b900, emissiveIntensity: 0.6 }, x, h - 0.006, 0, null, null, null, 48); });
  const sub = { color: 0x1b3a2a, roughness: 0.6 }, die = { color: 0x2a3340, metalness: 0.85, roughness: 0.22 }, hbm = (hh) => ({ color: 0x3a3f46, metalness: 0.6, roughness: 0.35 });
  const pkg = (id, dies, stacks, sh, cpu, ghost) => { const [x, y] = P[id]; const w = 0.14 + dies * 0.05, M = ghost ? { color: 0xbfe0ff, transparent: true, opacity: 0.25, roughness: 0.05 } : null;
    K.rbox(id, w + 0.1, 0.012, 0.24, 0.004, M || sub, x, y + 0.006, 0);
    const dw = 0.07, cols = dies > 2 ? 2 : dies, rows = dies > 2 ? 2 : 1;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) K.rbox(id, dw, 0.012, dies > 2 ? 0.06 : 0.11, 0.003, M || die, x - (cols - 1) * dw / 2 - 0.004 * (cols - 1) + c * (dw + 0.008), y + 0.018, rows > 1 ? -0.035 + r * 0.07 : 0);
    for (let k = 0; k < stacks; k++) { const side = k % 2 ? 1 : -1, j = Math.floor(k / 2), n = Math.ceil(stacks / 2); K.rbox(id, 0.03, sh, 0.035, 0.003, M || hbm(), x + side * (w / 2 + 0.01), y + 0.012 + sh / 2, -0.08 + j * (0.16 / Math.max(1, n - 1))); }
    if (cpu) K.rbox(id, 0.06, 0.012, 0.08, 0.003, { color: 0x5fb3ff, metalness: 0.6 }, x, y + 0.018, 0.17); };
  pkg('hopper', 1, 6, 0.02); pkg('blackwell', 2, 8, 0.024); pkg('bultra', 2, 8, 0.036); pkg('rubin', 2, 8, 0.04, true); pkg('rultra', 4, 16, 0.04); pkg('feynman', 2, 8, 0.03, false, true);
  ids.forEach((id, i) => { C(id, name[i] + ' · ' + yr[i], i < 4 ? '#a6e05a' : '#c0c5cc', P[id][0], P[id][1] + 0.22, 0); K.pin(id, [P[id][0] - 0.2, P[id][1] + 0.02, 0.26]); });
  K.cam('home', [0.0, 1.2, 2.4], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('poster', [0.0, 1.1, 2.3], [0.0, 0.2, 0.1], { k: 0.95 });
  for (const id of ids) K.cam(id, [0.15, 0.7, 1.0], [0, 0, 0], { k: 2.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, {}] };
});
