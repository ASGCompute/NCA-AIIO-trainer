// ASG-CF 3.4 · Sharing GPUs: 4 open 8-GPU servers; heatsink tops coloured by owner (Slurm job, Kubernetes pods, MIG slices, a hot GPU),
// a scheduler head node with a queue screen, and a DCGM monitor screen. Own drawing, simplified.
FIG3D.def('asgf-3-4', (K) => {
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const L = K.L, rr = L.rr;
  const SX = [-0.75, -0.25, 0.25, 0.75], SD = 0.8;
  const C = { slurm: 0xff6a13, k8s: 0x38a0ff, mig: 0x52c77a, dcgm: 0xff3b3b, free: 0x6b7178 };
  const own = (s, i) => (s < 2 ? 'slurm' : s === 2 ? (i < 6 ? 'k8s' : 'free') : i === 0 ? 'mig' : i === 5 ? 'dcgm' : i === 1 || i === 2 ? 'k8s' : 'free');
  const servers = SX.map((x, s) => {
    const o = L.gpuServerOpen('srv', x, 0, 0, {
      d: SD,
      gpuPart: (i) => { const w = own(s, i); return w === 'free' ? 'srv' : w; },
      gpuTop: (i) => { const w = own(s, i); return w === 'mig' ? null : { color: C[w], metalness: 0, roughness: 0.55, emissive: 0x000000 }; },
    });
    K.ao(0.6, 1.0, x, 0.001, 0, 0.7);
    return o;
  });
  // MIG: seven slices on top of one GPU
  const mg = servers[3].gpus[0];
  for (let k = 0; k < 7; k++) K.rbox('mig', 0.0105, 0.012, 0.124, 0.002, { color: C.mig, metalness: 0, roughness: 0.55, emissive: 0x000000 }, mg[0] - 0.039 + k * 0.013, 0.084, mg[2]);

  // ---------- screens on stands: scheduler queue and DCGM ----------
  const screen = (part, tex, x, y, z, w, h, ry = 0) => {
    const G = K.group(x, y, z); G.rotation.y = ry;
    const b = K.mat({ color: 0x1b1d20, metalness: 0.6, roughness: 0.4 }, part);
    K.box(part, w, h, 0.02, [b, b, b, b, K.mat({ color: 0xffffff, roughness: 0.4, metalness: 0.1, emissive: 0xffffff, emissiveIntensity: 0.35, emissiveMap: tex }, part, { map: tex }), b], 0, 0, 0, G);
    K.rbox(part, 0.03, y - h / 2, 0.03, 0.006, { color: 0x2b2e33, metalness: 0.7, roughness: 0.35 }, 0, -(y - h / 2) / 2 - h / 2, -0.03, G);
    K.rbox(part, 0.2, 0.012, 0.16, 0.004, { color: 0x2b2e33, metalness: 0.7, roughness: 0.35 }, 0, -y + 0.006, -0.03, G);
    K.ao(0.3, 0.25, x, 0.001, z, 0.5);
  };
  const qTex = K.tex((g, W, H) => {
    g.fillStyle = '#0d1014'; g.fillRect(0, 0, W, H); g.fillStyle = '#9aa4b2'; g.font = '700 30px monospace'; g.fillText('QUEUE', 24, 46);
    const rows = [['#ff6a13', 'train-llm    16 GPU  RUN'], ['#38a0ff', 'chat-api      8 GPU  RUN'], ['#52c77a', 'notebook    1/7 GPU  RUN'], ['#8a929c', 'finetune     32 GPU  WAIT'], ['#8a929c', 'eval-set      4 GPU  WAIT']];
    rows.forEach(([c, t], i) => { const y = 78 + i * 46; g.fillStyle = c; g.fillRect(24, y, 10, 30); g.fillStyle = '#e8edf2'; g.font = '600 26px monospace'; g.fillText(t, 46, y + 24); });
  }, 512, 320);
  const dTex = K.tex((g, W, H) => {
    g.fillStyle = '#0d1014'; g.fillRect(0, 0, W, H); g.fillStyle = '#9aa4b2'; g.font = '700 28px monospace'; g.fillText('GPU TEMP °C', 24, 44);
    g.strokeStyle = '#2a3038'; g.lineWidth = 1; for (let y = 70; y < H - 20; y += 40) { g.beginPath(); g.moveTo(20, y); g.lineTo(W - 20, y); g.stroke(); }
    for (let k = 0; k < 8; k++) { g.strokeStyle = k === 5 ? '#ff3b3b' : '#5fb3ff'; g.lineWidth = k === 5 ? 4 : 2; g.beginPath(); for (let x = 20; x < W - 20; x += 8) { const t = (x - 20) / (W - 40), base = k === 5 ? 210 - t * 140 : 220 - k * 4 + Math.sin(x * 0.07 + k) * 5; const y = Math.max(76, base); x === 20 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
    g.fillStyle = '#ff3b3b'; g.font = '700 24px monospace'; g.fillText('GPU5 89°C  THROTTLE', 24, H - 24);
  }, 512, 320);
  const HX = -0.2, HY = 0.55, HZ = -0.85, DX = 0.95, DY = 0.5, DZ = -0.7;
  screen('sched', qTex, HX, HY, HZ, 0.46, 0.29);
  screen('dcgm', dTex, DX, DY, DZ, 0.42, 0.26, -0.35);

  // ---------- flows ----------
  const arc = (a, b, h) => { const m = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + h, (a[2] + b[2]) / 2]; return [a, [a[0] + (m[0] - a[0]) * 0.5, (a[1] + m[1]) / 2 + h * 0.3, a[2] + (m[2] - a[2]) * 0.5], m, [m[0] + (b[0] - m[0]) * 0.5, (m[1] + b[1]) / 2 + h * 0.3, m[2] + (b[2] - m[2]) * 0.5], b]; };
  const gtop = (s, i) => { const p = servers[s].gpus[i]; return [p[0], 0.09, p[2]]; };
  const head = [HX, HY - 0.16, HZ + 0.02], mon = [DX - 0.05, DY - 0.15, DZ + 0.05];
  const jobs = [], pods = [], met = [];
  for (let s = 0; s < 2; s++) for (let i = 0; i < 8; i++) jobs.push(arc(head, gtop(s, i), 0.15));
  [[2, 0], [2, 1], [2, 2], [2, 3], [2, 4], [2, 5], [3, 1], [3, 2]].forEach(([s, i]) => pods.push(arc(head, gtop(s, i), 0.15)));
  [[0, 2], [1, 5], [2, 1], [2, 4], [3, 0], [3, 5], [3, 1], [3, 6]].forEach(([s, i]) => met.push(arc(gtop(s, i), mon, 0.12)));
  K.flow('jobs', C.slurm, jobs, { size: 0.007, gap: 0.08, speed: 0.3 });
  K.flow('pods', C.k8s, pods, { size: 0.007, gap: 0.08, speed: 0.3 });
  K.flow('metrics', 0xff8080, met, { size: 0.006, gap: 0.07, speed: 0.25 });

  K.pin('sched', [HX + 0.18, HY + 0.17, HZ]);
  K.pin('slurm', gtop(0, 4));
  K.pin('k8s', gtop(2, 5));
  K.pin('mig', [mg[0], 0.09, mg[2]]);
  K.pin('dcgm', gtop(3, 5));
  K.cam('home', [0.4, 1.5, 2.3], [0, 0.15, -0.25], { k: 0.92 });
  K.cam('poster', [0.5, 1.45, 2.2], [0, 0.15, -0.25], { k: 0.94 });
  K.cam('sched', [0.3, 1.3, 1.8], [-0.1, 0.25, -0.4], { k: 1.5 });
  K.cam('slurm', [-0.3, 1.0, 1.3], [-0.5, 0.06, -0.1], { k: 1.25 });
  K.cam('k8s', [0.5, 1.0, 1.2], [0.4, 0.06, -0.1], { k: 1.4 });
  K.cam('mig', [0.95, 0.5, 0.55], [0.6, 0.07, -0.3], { k: 3.5 });
  K.cam('dcgm', [1.3, 0.9, 1.4], [0.85, 0.25, -0.4], { k: 1.0 });
  K.light({ r: 1.6, c: [0, 0.1, -0.2] });
  return { posterE: 0, steps: [{ cam: 'home' }, {}, {}, {}, {}, {}, {}, { cam: 'home' }] };
});
