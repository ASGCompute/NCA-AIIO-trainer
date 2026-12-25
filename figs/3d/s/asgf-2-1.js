// ASG-CF 2.1 · CPU and GPU packages side by side (magnified), lids off, plus FP16/FP8/FP4 bars of the same eight numbers.
FIG3D.def('asgf-2-1', (K) => {
  const THREE = K.THREE;
  // ---------- CPU: substrate, lid, a die with 16 big cores and a cache band ----------
  const cx = -0.58, cz = -0.12;
  const C = K.group(cx, 0, cz);
  K.box('cpu', 0.62, 0.03, 0.62, 'pcb', 0, 0.015, 0, C);
  K.inst('cpu', 0.012, 0.004, 0.012, 'gold', (() => { const a = []; for (let i = 0; i < 12; i++) for (const s of [-1, 1]) { a.push([-0.27 + i * 0.049, 0.032, s * 0.29]); a.push([s * 0.29, 0.032, -0.27 + i * 0.049]); } return a; })(), C);
  K.box('cpu', 0.36, 0.012, 0.3, 'dark', 0, 0.036, 0, C);
  const cores = [];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { const x = -0.135 + i * 0.09, z = (r < 2 ? -0.105 : 0.06) + (r % 2) * 0.05; cores.push([x, 0.047, z]); }
  K.inst('cpu', 0.075, 0.012, 0.04, { color: 0x2a3d5a, metalness: 0.5, roughness: 0.3 }, cores, C);
  const cacheTex = K.tex((g, W, H) => { g.fillStyle = '#4a4433'; g.fillRect(0, 0, W, H); g.fillStyle = '#7a6e4c'; for (let x = 4; x < W; x += 10) for (let y = 4; y < H; y += 10) g.fillRect(x, y, 6, 6); }, 256, 64);
  K.box('cache', 0.34, 0.01, 0.05, K.mat('gold', 'cache', { map: cacheTex, color: 0xffffff, metalness: 0.4, roughness: 0.4 }), 0, 0.047, -0.025, C);
  const lid = K.group(0, 0, 0, C);
  K.box('cpu', 0.44, 0.02, 0.44, 'ihs', 0, 0.06, 0, lid);
  K.box('cpu', 0.46, 0.012, 0.46, 'ihs', 0, 0.042, 0, lid);
  K.ex(lid, [0, 0.2, -0.5], 0, 1);
  // ---------- GPU: big substrate, interposer, one large die of SM tiles, HBM stacks along the sides ----------
  const gx = 0.42, gz = -0.12;
  const Gp = K.group(gx, 0, gz);
  K.box('gpu', 0.86, 0.03, 0.7, 'substrate', 0, 0.015, 0, Gp);
  K.box('gpu', 0.66, 0.008, 0.46, 'dark', 0, 0.034, 0, Gp);
  K.box('gpu', 0.36, 0.008, 0.4, 'die', 0, 0.042, 0, Gp);
  const sm = [], tc = [];
  for (let r = 0; r < 10; r++) for (let i = 0; i < 8; i++) {
    const x = -0.155 + i * 0.0443, z = -0.175 + r * 0.039; sm.push([x, 0.0485, z]);
    for (const [dx, dz] of [[-0.009, -0.007], [0.009, -0.007], [-0.009, 0.007], [0.009, 0.007]]) tc.push([x + dx, 0.0535, z + dz]);
  }
  K.inst('gpu', 0.039, 0.006, 0.034, { color: 0x2c4f3e, metalness: 0.45, roughness: 0.32 }, sm, Gp);
  K.inst('tc', 0.008, 0.003, 0.0065, { color: 0x6fa81e, metalness: 0.3, roughness: 0.4 }, tc, Gp);
  const hbm = [];
  for (const sx of [-1, 1]) for (let j = 0; j < 3; j++) for (let l = 0; l < 8; l++) hbm.push([sx * 0.255, 0.041 + l * 0.0045, -0.14 + j * 0.14]);
  K.inst('hbm', 0.1, 0.0036, 0.11, 'hbm', hbm, Gp);
  for (const sx of [-1, 1]) for (let j = 0; j < 3; j++) K.box('hbm', 0.1, 0.004, 0.11, 'dark', sx * 0.255, 0.041 + 8 * 0.0045, -0.14 + j * 0.14, Gp);
  // ---------- precision: the same eight numbers in FP16, FP8, FP4 ----------
  const fpTray = K.group(-0.5, 0, 0.62);
  const shades = [0xe8590c, 0xf07a2a, 0xf59a55];
  [2, 1, 0.5].forEach((w, row) => {
    const z = row * 0.13, u = 0.06;
    K.box('fp', 1.0, 0.01, 0.1, 'dark', 0.5, 0.005, z, fpTray);
    const list = []; for (let i = 0; i < 8; i++) list.push([0.02 + (i + 0.5) * u * w * 1.0, 0.035, z]);
    const tag = K.tex((g, W, H) => { g.fillStyle = '#0c2a4d'; g.fillRect(0, 0, W, H); g.fillStyle = '#eaf4ff'; g.font = '700 64px Inter, Arial, sans-serif'; g.textBaseline = 'middle'; g.fillText(['FP16', 'FP8', 'FP4'][row], 16, H / 2 + 2); }, 256, 96);
    K.box('fp', 0.2, 0.012, 0.075, K.mat('dark', 'fp', { map: tag, color: 0xffffff }), -0.13, 0.012, z, fpTray);
    K.inst('fp', u * w - 0.006, 0.05, 0.07, { color: shades[row], metalness: 0.1, roughness: 0.5, envMapIntensity: 0.3 }, list, fpTray);
  });
  // ---------- flows: CPU works core by core, GPU feeds all SMs from HBM at once ----------
  const P = (g, x, y, z) => [g.position.x + x, y, g.position.z + z];
  const snake = []; [[0, 1, 2, 3], [7, 6, 5, 4], [8, 9, 10, 11], [15, 14, 13, 12]].forEach((row) => row.forEach((k) => snake.push(P(C, cores[k][0], 0.065, cores[k][2]))));
  K.flow('serial', 0x58b6ff, [snake], { size: 0.009, gap: 0.6, speed: 0.12 });
  const par = [];
  for (const sx of [-1, 1]) for (let j = 0; j < 3; j++) par.push([P(Gp, sx * 0.25, 0.13, -0.14 + j * 0.14), P(Gp, sx * 0.2, 0.07, -0.14 + j * 0.14), P(Gp, sx * 0.02, 0.06, -0.14 + j * 0.14)]);
  for (let r = 0; r < 5; r++) par.push([P(Gp, -0.17, 0.065, -0.16 + r * 0.08), P(Gp, 0.17, 0.065, -0.16 + r * 0.08)]);
  K.flow('par', 0x9be12a, par, { size: 0.008, gap: 0.05, speed: 0.16 });

  K.pin('cpu', (e) => [cx - 0.13, 0.08 + 0.42 * K.ss(0, 1, e) * 0 + 0.02, cz + 0.06]);
  K.pin('cache', [cx, 0.08, cz - 0.025]);
  K.pin('gpu', [gx - 0.08, 0.08, gz + 0.12]);
  K.pin('tc', [gx + 0.09, 0.08, gz - 0.1]);
  K.pin('hbm', [gx + 0.255, 0.09, gz + 0.14]);
  K.pin('fp', [0.05, 0.1, 0.88]);
  K.cam('home', [0.35, 1.75, 2.45], [-0.08, 0.02, 0.2]);
  K.cam('poster', [0.3, 1.7, 2.35], [-0.08, 0.02, 0.2]);
  K.cam('cpu', [cx + 0.3, 0.75, cz + 0.85], [cx, 0.05, cz]);
  K.cam('cache', [cx + 0.15, 0.55, cz + 0.6], [cx, 0.05, cz]);
  K.cam('gpu', [gx + 0.3, 0.85, gz + 0.95], [gx, 0.05, gz]);
  K.cam('tc', [gx + 0.12, 0.42, gz + 0.38], [gx, 0.05, gz - 0.02]);
  K.cam('hbm', [gx + 0.75, 0.5, gz + 0.6], [gx + 0.15, 0.06, gz]);
  K.cam('fp', [0.0, 0.85, 1.75], [0.0, 0.03, 0.75]);
  K.light({ r: 1.1, c: [0, 0, 0.1] });
  return { posterE: 1, steps: [{ e: 1 }, { e: 1 }, { e: 1 }, { e: 1 }, { e: 1 }, { e: 0 }, { cam: 'home', e: 1 }] };
});
