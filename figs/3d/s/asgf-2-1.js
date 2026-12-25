// ASG-CF 2.1 · A server CPU and a data-center GPU package side by side (magnified), CPU lid lifted, plus FP16/FP8/FP4 blocks of the same eight numbers.
// Own drawing: dies are drawn like die photos (cores and cache on the CPU, a grid of SMs with tensor cores on the GPU), not copies of a real chip.
FIG3D.def('asgf-2-1', (K) => {
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const rnd = (() => { let s = 11; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
  // ---------- textures ----------
  const subTex = (base) => K.tex((g, W, H) => { g.fillStyle = base; g.fillRect(0, 0, W, H); for (let i = 0; i < 500; i++) { g.strokeStyle = 'rgba(120,150,110,.18)'; g.lineWidth = 1; const x = rnd() * W, y = rnd() * H; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() < 0.5 ? 30 : 0), y + (rnd() < 0.5 ? 0 : 30)); g.stroke(); } }, 512, 512);
  const coreTex = K.tex((g, W, H) => {
    g.fillStyle = '#20262f'; g.fillRect(0, 0, W, H);
    const blk = [['#3a4a63', 0.04, 0.08, 0.42, 0.4], ['#2e5b52', 0.5, 0.08, 0.46, 0.25], ['#5a4f3a', 0.5, 0.36, 0.46, 0.12], ['#47385a', 0.04, 0.52, 0.92, 0.18], ['#6b6248', 0.04, 0.74, 0.92, 0.2]];
    blk.forEach(([c, x, y, w, h]) => { g.fillStyle = c; g.fillRect(x * W, y * H, w * W, h * H); });
    g.fillStyle = 'rgba(255,255,255,.08)'; for (let x = 0.06; x < 0.96; x += 0.04) g.fillRect(x * W, 0.76 * H, 0.025 * W, 0.16 * H);
  }, 256, 128);
  const cacheTex = K.tex((g, W, H) => { g.fillStyle = '#4c4531'; g.fillRect(0, 0, W, H); g.fillStyle = '#7b6e4b'; for (let x = 3; x < W; x += 8) for (let y = 3; y < H; y += 8) g.fillRect(x, y, 5, 5); g.fillStyle = 'rgba(0,0,0,.35)'; for (let x = 0; x < W; x += 64) g.fillRect(x, 0, 3, H); }, 512, 64);
  const smTex = K.tex((g, W, H) => {
    g.fillStyle = '#1c2a24'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#2f4f63'; g.fillRect(W * 0.06, H * 0.06, W * 0.88, H * 0.18);
    g.fillStyle = '#2e4a3c'; for (const [x, y] of [[0.06, 0.3], [0.52, 0.3], [0.06, 0.62], [0.52, 0.62]]) g.fillRect(x * W, y * H, W * 0.42, H * 0.28);
    g.fillStyle = 'rgba(255,255,255,.06)'; for (let x = 0.08; x < 0.92; x += 0.05) g.fillRect(x * W, 0.08 * H, 0.03 * W, 0.14 * H);
  }, 128, 128);
  const tcTex = K.tex((g, W, H) => { g.fillStyle = '#3a5f22'; g.fillRect(0, 0, W, H); g.fillStyle = '#5f9a2c'; for (let x = 2; x < W; x += 6) for (let y = 2; y < H; y += 6) g.fillRect(x, y, 3, 3); }, 64, 64);
  const ihsTex = K.tex((g, W, H) => { g.fillStyle = '#b8bcc0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 300; i++) { g.strokeStyle = `rgba(${rnd() < 0.5 ? 255 : 0},${rnd() < 0.5 ? 255 : 0},${rnd() < 0.5 ? 255 : 0},0.03)`; g.beginPath(); g.arc(W / 2, H / 2, rnd() * W * 0.7, 0, 7); g.stroke(); } g.fillStyle = 'rgba(40,44,50,.55)'; g.font = '600 26px monospace'; g.fillText('SERVER CPU', 40, 70); g.font = '500 18px monospace'; g.fillText('64C  2.4GHz', 40, 100); g.fillText('X0  A1  8347', 40, 126); }, 512, 512);
  const capM = K.mat({ color: 0x8a6f4e, roughness: 0.5 }), capDark = K.mat({ color: 0x2c2e33, roughness: 0.45, metalness: 0.3 });
  const dieM = (map) => K.mat({ color: 0xffffff, metalness: 0.35, roughness: 0.14, envMapIntensity: 0.6 }, null, { map });

  // ---------- CPU: green substrate, caps, die of 16 cores and a cache band, nickel lid (IHS) ----------
  const cx = -0.58, cz = -0.12;
  const C = K.group(cx, 0, cz);
  K.ao(0.8, 0.8, 0, 0.0005, 0, 0.6, C);
  K.rbox('cpu', 0.62, 0.028, 0.62, 0.006, K.mat({ color: 0xffffff, roughness: 0.5, metalness: 0.05 }, 'cpu', { map: subTex('#24452f') }), 0, 0.014, 0, C);
  const cc = []; for (let i = 0; i < 22; i++) for (const s of [-1, 1]) for (const k of [0, 1]) { const t = -0.252 + i * 0.024, o = s * (0.262 + k * 0.016); cc.push([t, 0.031, o]); cc.push([o, 0.031, t]); }
  K.inst('cpu', 0.012, 0.006, 0.007, capM, cc, C);
  K.rbox('cpu', 0.36, 0.008, 0.3, 0.002, { color: 0x2b2e33, metalness: 0.4, roughness: 0.4 }, 0, 0.032, 0, C);
  const cores = [];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { const x = -0.135 + i * 0.09, z = (r < 2 ? -0.105 : 0.06) + (r % 2) * 0.05; cores.push([x, 0.0375, z]); }
  K.inst('cpu', 0.084, 0.003, 0.046, dieM(coreTex), cores, C);
  K.rbox('cache', 0.34, 0.003, 0.05, 0.001, dieM(cacheTex), 0, 0.0375, -0.025, C);
  const lid = K.group(0, 0, 0, C);
  K.rbox('cpu', 0.46, 0.012, 0.46, 0.008, K.mat({ color: 0xffffff, metalness: 1, roughness: 0.28 }, 'cpu', { map: ihsTex }), 0, 0.044, 0, lid);
  K.rbox('cpu', 0.42, 0.02, 0.42, 0.01, K.mat({ color: 0xffffff, metalness: 1, roughness: 0.25 }, 'cpu', { map: ihsTex }), 0, 0.06, 0, lid);
  K.ex(lid, [0, 0.2, -0.5], 0, 1);

  // ---------- GPU: big substrate, caps, interposer, one die of SM tiles with tensor cores, HBM stacks along the sides ----------
  const gx = 0.42, gz = -0.12;
  const Gp = K.group(gx, 0, gz);
  K.ao(1.05, 0.9, 0, 0.0005, 0, 0.6, Gp);
  K.rbox('gpu', 0.86, 0.028, 0.7, 0.006, K.mat({ color: 0xffffff, roughness: 0.5, metalness: 0.05 }, 'gpu', { map: subTex('#142a1d') }), 0, 0.014, 0, Gp);
  const gc = []; for (const s of [-1, 1]) for (const k of [0, 1, 2]) { for (let i = 0; i < 30; i++) gc.push([-0.39 + i * 0.027, 0.031, s * (0.27 + k * 0.022)]); for (let i = 0; i < 17; i++) gc.push([s * (0.355 + k * 0.016), 0.031, -0.21 + i * 0.026]); }
  K.inst('gpu', 0.012, 0.006, 0.007, capDark, gc, Gp);
  K.rbox('gpu', 0.66, 0.008, 0.46, 0.002, { color: 0x3a3d42, metalness: 0.6, roughness: 0.32 }, 0, 0.032, 0, Gp);
  K.rbox('gpu', 0.37, 0.006, 0.41, 0.002, { color: 0x0b0c10, metalness: 0.3, roughness: 0.15 }, 0, 0.039, 0, Gp);
  const sm = [], tc = [];
  for (let r = 0; r < 10; r++) for (let i = 0; i < 8; i++) {
    const x = -0.155 + i * 0.0443, z = -0.175 + r * 0.039; sm.push([x, 0.0425, z]);
    for (const [dx, dz] of [[-0.0095, -0.0035], [0.0095, -0.0035], [-0.0095, 0.009], [0.0095, 0.009]]) tc.push([x + dx, 0.0442, z + dz]);
  }
  K.inst('gpu', 0.041, 0.0012, 0.036, dieM(smTex), sm, Gp);
  K.inst('tc', 0.0165, 0.0006, 0.0105, K.mat({ color: 0xffffff, metalness: 0.3, roughness: 0.3 }, 'tc', { map: tcTex }), tc, Gp);
  // HBM: each stack is 8 memory dies on a base die, with a dark silicon top
  for (const sx of [-1, 1]) for (let j = 0; j < 3; j++) {
    const x = sx * 0.255, z = -0.14 + j * 0.14;
    K.rbox('hbm', 0.104, 0.004, 0.114, 0.001, { color: 0x4a4d52, metalness: 0.6, roughness: 0.35 }, x, 0.038, z, Gp);
    for (let l = 0; l < 8; l++) K.box('hbm', 0.1, 0.0032, 0.11, l % 2 ? { color: 0x8d9196, metalness: 0.75, roughness: 0.28 } : { color: 0x6d7076, metalness: 0.75, roughness: 0.3 }, x, 0.0418 + l * 0.0036, z, Gp);
    K.rbox('hbm', 0.1, 0.0035, 0.11, 0.0008, { color: 0x0e0f13, metalness: 0.3, roughness: 0.14 }, x, 0.0418 + 8 * 0.0036, z, Gp);
  }

  // ---------- precision: the same eight numbers in FP16, FP8, FP4, as blocks in a machined tray ----------
  const fpTray = K.group(-0.5, 0, 0.62);
  const shades = [0xe8590c, 0xf07a2a, 0xf5a066];
  [2, 1, 0.5].forEach((w, row) => {
    const z = row * 0.13, u = 0.06;
    K.rbox('fp', 1.02, 0.014, 0.1, 0.004, { color: 0x2a2d32, metalness: 0.8, roughness: 0.35 }, 0.5, 0.007, z, fpTray);
    K.box('fp', 0.99, 0.002, 0.08, { color: 0x15171a, roughness: 0.6 }, 0.5, 0.0145, z, fpTray);
    const tag = K.tex((g, W, H) => { g.fillStyle = '#17191d'; g.fillRect(0, 0, W, H); g.fillStyle = '#f2f4f6'; g.font = '700 60px Inter, Arial, sans-serif'; g.textBaseline = 'middle'; g.fillText(['FP16', 'FP8', 'FP4'][row], 18, H / 2 + 2); }, 256, 96);
    K.box('fp', 0.2, 0.014, 0.075, [K.mat('dark', 'fp'), K.mat('dark', 'fp'), K.mat({ color: 0xffffff, roughness: 0.5 }, 'fp', { map: tag }), K.mat('dark', 'fp'), K.mat('dark', 'fp'), K.mat('dark', 'fp')], -0.13, 0.008, z, fpTray);
    for (let i = 0; i < 8; i++) K.rbox('fp', u * w - 0.006, 0.045, 0.07, Math.min(0.006, (u * w - 0.006) / 3), { color: shades[row], metalness: 0.05, roughness: 0.32 }, 0.02 + (i + 0.5) * u * w, 0.038, z, fpTray);
  });

  // ---------- flows: CPU works core by core, GPU feeds all SMs from HBM at once ----------
  const P = (g, x, y, z) => [g.position.x + x, y, g.position.z + z];
  const snake = []; [[0, 1, 2, 3], [7, 6, 5, 4], [8, 9, 10, 11], [15, 14, 13, 12]].forEach((row) => row.forEach((k) => snake.push(P(C, cores[k][0], 0.055, cores[k][2]))));
  K.flow('serial', 0x58b6ff, [snake], { size: 0.009, gap: 0.6, speed: 0.12 });
  const par = [];
  for (const sx of [-1, 1]) for (let j = 0; j < 3; j++) par.push([P(Gp, sx * 0.25, 0.12, -0.14 + j * 0.14), P(Gp, sx * 0.2, 0.06, -0.14 + j * 0.14), P(Gp, sx * 0.02, 0.05, -0.14 + j * 0.14)]);
  for (let r = 0; r < 5; r++) par.push([P(Gp, -0.17, 0.052, -0.16 + r * 0.08), P(Gp, 0.17, 0.052, -0.16 + r * 0.08)]);
  K.flow('par', 0x9be12a, par, { size: 0.008, gap: 0.05, speed: 0.16 });

  K.pin('cpu', [cx - 0.13, 0.07, cz + 0.06]);
  K.pin('cache', [cx, 0.06, cz - 0.025]);
  K.pin('gpu', [gx - 0.08, 0.06, gz + 0.12]);
  K.pin('tc', [gx + 0.09, 0.06, gz - 0.1]);
  K.pin('hbm', [gx + 0.255, 0.08, gz + 0.14]);
  K.pin('fp', [0.05, 0.1, 0.88]);
  K.cam('home', [0.35, 1.6, 2.45], [-0.08, 0.02, 0.2]);
  K.cam('poster', [0.45, 1.25, 2.3], [-0.08, 0.02, 0.2], { k: 0.8 });
  K.cam('cpu', [cx + 0.3, 0.75, cz + 0.85], [cx, 0.05, cz]);
  K.cam('cache', [cx + 0.15, 0.55, cz + 0.6], [cx, 0.05, cz]);
  K.cam('gpu', [gx + 0.3, 0.85, gz + 0.95], [gx, 0.05, gz]);
  K.cam('tc', [gx + 0.12, 0.42, gz + 0.38], [gx, 0.05, gz - 0.02]);
  K.cam('hbm', [gx + 0.75, 0.4, gz + 0.6], [gx + 0.15, 0.06, gz]);
  K.cam('fp', [0.0, 0.75, 1.75], [0.0, 0.03, 0.75]);
  K.light({ r: 1.1, c: [0, 0, 0.1] });
  return { posterE: 1, steps: [{ e: 1 }, { e: 1 }, { e: 1 }, { e: 1 }, { e: 1 }, { e: 0 }, { cam: 'home', e: 1 }] };
});
