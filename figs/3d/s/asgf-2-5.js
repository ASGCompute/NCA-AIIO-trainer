// ASG-CF 2.5 · Comparing nodes: an open 8-GPU server whose parts light up step by step (GPUs, NVSwitch, NICs, CPUs/RAM, PSUs),
// a petaflops card (precision and sparsity) and an nvidia-smi screen fed by the GPUs. Own drawing, simplified.
FIG3D.def('asgf-2-5', (K) => {
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const L = K.L, rr = L.rr, D = 0.8;
  const srv = L.gpuServerOpen('srv', 0, 0, 0, { d: D, gpuPart: () => 'gpu', swPart: 'nvswitch', cpuPart: 'cpu' });
  K.ao(0.62, 1.0, 0, 0.001, 0, 0.75);

  // ---------- rear: 8 OSFP network ports and 4 power supplies ----------
  const osfp = K.tex((g, W, H) => { g.fillStyle = '#9aa0a7'; g.fillRect(0, 0, W, H); g.fillStyle = '#060607'; g.fillRect(6, 6, W - 12, H - 12); g.fillStyle = '#38d07a'; g.fillRect(W - 12, 2, 8, 3); }, 64, 48);
  const om = K.mat({ color: 0xffffff, metalness: 0.7, roughness: 0.32 }, 'net', { map: osfp });
  for (let k = 0; k < 8; k++) K.box('net', 0.034, 0.024, 0.05, om, -0.14 + k * 0.04, 0.09, -D / 2 - 0.02);
  K.rbox('net', 0.34, 0.034, 0.012, 0.003, { color: 0x2a2c30, metalness: 0.6, roughness: 0.4 }, 0, 0.09, -D / 2 - 0.002);
  const psuT = K.tex((g, W, H) => { g.fillStyle = '#2a2d31'; g.fillRect(0, 0, W, H); L.hex(g, 8, W * 0.7, 6, H - 6, '#0f1012', 6, 2); rr(g, W * 0.76, 8, W * 0.18, H - 16, 4, '#7b8189'); g.fillStyle = '#38d07a'; g.fillRect(W * 0.72, H / 2 - 3, 6, 6); }, 256, 64);
  const pb = K.mat({ color: 0x2a2c30, metalness: 0.6, roughness: 0.4 }, 'psu'), pf = K.mat({ color: 0xffffff, metalness: 0.4, roughness: 0.45 }, 'psu', { map: psuT });
  for (let k = 0; k < 4; k++) K.box('psu', 0.1, 0.036, 0.06, [pb, pb, pb, pb, pb, pf], -0.165 + k * 0.11, 0.03, -D / 2 - 0.025);

  // ---------- screens ----------
  const screen = (part, tex, x, y, z, w, h, ry) => {
    const G = K.group(x, y, z); G.rotation.y = ry;
    const b = K.mat({ color: 0x1b1d20, metalness: 0.6, roughness: 0.4 }, part);
    K.box(part, w, h, 0.016, [b, b, b, b, K.mat({ color: 0xffffff, roughness: 0.4, metalness: 0.1, emissive: 0xffffff, emissiveIntensity: 0.35, emissiveMap: tex }, part, { map: tex }), b], 0, 0, 0, G);
    K.rbox(part, 0.025, y - h / 2, 0.025, 0.005, { color: 0x2b2e33, metalness: 0.7, roughness: 0.35 }, 0, -(y - h / 2) / 2 - h / 2, -0.025, G);
    K.rbox(part, 0.16, 0.01, 0.13, 0.004, { color: 0x2b2e33, metalness: 0.7, roughness: 0.35 }, 0, -y + 0.005, -0.025, G);
    K.ao(0.25, 0.22, x, 0.001, z, 0.5);
  };
  const smiT = K.tex((g, W, H) => {
    g.fillStyle = '#0b0d10'; g.fillRect(0, 0, W, H); g.font = '600 19px monospace';
    g.fillStyle = '#7fd67f'; g.fillText('$ nvidia-smi', 16, 30);
    g.fillStyle = '#9aa4b2'; g.fillText('GPU  Name        Temp  Power   Memory-Usage       Util', 16, 64);
    g.fillStyle = '#3a414b'; g.fillRect(16, 74, W - 32, 2);
    for (let i = 0; i < 8; i++) { const y = 100 + i * 34, t = 64 + (i * 7) % 9, p = 640 + (i * 37) % 60, m = 61 + (i * 5) % 12; g.fillStyle = '#e8edf2'; g.fillText(`${i}    H100 SXM    ${t}C   ${p}W   ${m}GiB / 80GiB`, 16, y); g.fillStyle = '#2a3038'; g.fillRect(W - 140, y - 16, 110, 18); g.fillStyle = '#76d275'; g.fillRect(W - 140, y - 16, 110 * (0.9 + (i % 3) * 0.03), 18); g.fillStyle = '#0b0d10'; g.fillText(`${92 + i % 7}%`, W - 112, y); }
  }, 720, 400);
  const pfT = K.tex((g, W, H) => {
    g.fillStyle = '#0d1014'; g.fillRect(0, 0, W, H); g.fillStyle = '#9aa4b2'; g.font = '700 26px Inter, Arial, sans-serif'; g.fillText('PFLOPS: precision & sparsity', 20, 40);
    const bars = [['FP16', 1, '#5fb3ff'], ['FP8', 2, '#7bd389'], ['FP4', 4, '#ffc233']], base = H - 50, unit = 56;
    bars.forEach(([lab, v, c], i) => { const x = 50 + i * 150, h = v * unit; g.fillStyle = c; g.fillRect(x, base - h, 80, h); g.strokeStyle = c; g.setLineDash([8, 6]); g.lineWidth = 3; g.strokeRect(x, base - 2 * h, 80, h); g.setLineDash([]); g.fillStyle = '#e8edf2'; g.font = '700 24px Inter, Arial'; g.fillText(lab, x + 10, base + 32); g.fillText(v + '×', x + 22, base - h + 30); });
    g.fillStyle = '#9aa4b2'; g.font = '500 20px Inter, Arial'; g.fillText('dashed = with sparsity ×2', 20, 76);
  }, 512, 400);
  const SM = [0.58, 0.24, 0.12], PF = [0.52, 0.24, -0.38];
  screen('smi', smiT, SM[0], SM[1], SM[2], 0.36, 0.2, -0.55);
  screen('pflops', pfT, PF[0], PF[1], PF[2], 0.26, 0.2, -0.35);

  // ---------- flows: readings from every GPU to the nvidia-smi screen ----------
  const smi = [];
  srv.gpus.forEach((p) => { const a = [p[0], 0.09, p[2]], b = [SM[0] - 0.12, SM[1] - 0.06, SM[2] + 0.02], m = [(a[0] + b[0]) / 2, 0.22, (a[2] + b[2]) / 2]; smi.push([a, [a[0], 0.16, a[2]], m, b]); });
  K.flow('smi', 0x7fd67f, smi, { size: 0.005, gap: 0.05, speed: 0.25 });

  const g = srv.gpus, s = srv.sws;
  K.pin('gpu', [g[1][0], 0.09, g[1][2]]);
  K.pin('nvswitch', [s[1][0], 0.04, s[1][2]]);
  K.pin('net', [0.12, 0.12, -D / 2 - 0.03]);
  K.pin('cpu', [-0.1, 0.05, D * 0.2]);
  K.pin('psu', [-0.165, 0.05, -D / 2 - 0.05]);
  K.pin('pflops', [PF[0], PF[1] + 0.13, PF[2]]);
  K.pin('smi', [SM[0], SM[1] + 0.13, SM[2]]);
  K.cam('home', [-0.55, 0.95, 1.35], [0.12, 0.08, -0.08], { k: 0.92 });
  K.cam('poster', [-0.6, 0.9, 1.3], [0.12, 0.08, -0.08], { k: 0.95 });
  K.cam('gpu', [-0.35, 0.75, 0.6], [0, 0.07, -0.15], { k: 1.3 });
  K.cam('nvswitch', [-0.3, 0.7, 0.5], [0, 0.05, -0.16], { k: 2.4 });
  K.cam('net', [-0.4, 0.45, -1.0], [0, 0.07, -0.4], { k: 1.6 });
  K.cam('cpu', [-0.35, 0.6, 0.75], [0, 0.04, 0.16], { k: 1.8 });
  K.cam('psu', [0.35, 0.35, -1.0], [0, 0.04, -0.42], { k: 1.6 });
  K.cam('pflops', [0.05, 0.4, 0.5], [PF[0], PF[1], PF[2]], { k: 1.5 });
  K.cam('smi', [0.05, 0.4, 0.8], [SM[0], SM[1], SM[2]], { k: 1.4 });
  K.light({ r: 1.0, c: [0.1, 0.1, 0] });
  return { posterE: 0, steps: [{ cam: 'home' }, {}, {}, {}, {}, {}, {}, {}, {}] };
});
