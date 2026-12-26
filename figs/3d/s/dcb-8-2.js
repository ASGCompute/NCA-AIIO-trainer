// DC-BUILD 8.2 · Procedures and maintenance: an engineer at a switchboard with a signed MOP on a stand and the EOP binder; a thermal camera
// view of a hot breaker and a pump with vibration waves; a rack row whose cooling is maxed while power is free (stranded); a DCIM wall screen.
FIG3D.def('dcb-8-2', (K) => {
  const L = K.L, F = L.F, S = 0.13;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 3.0, 0.04, 1.6, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const G = (x, z, s = S, ry = 0) => { const g = K.group(x, 0.04, z); g.scale.setScalar(s); g.rotation.y = ry; return g; };
  // MOP at switchboard
  L.cabinets('swb', 0, 0, 0, 3, 'swg', { w: 0.6, h: 2.0, d: 0.7 }, G(-0.95, -0.35));
  L.person('mop', -0.85, 0.04, -0.05, Math.PI, 0x2a4a7a, 0xe0b48f, null, 0.9);
  L.doc('mop', (c, W, H) => { c.fillStyle = '#111'; c.font = F(900, 34); c.fillText('MOP-114', 14, 42); c.font = F(600, 18); ['1  check load on bus B', '2  open QF-3 · verify', '3  rollback point ↺', '✍ signed: ops · facility'].forEach((l, i) => c.fillText(l, 14, 80 + i * 28)); }, 0.16, 0.2, -1.15, 0.04, 0.05, null, { ry: 0.3 });
  K.rbox('mop', 0.05, 0.13, 0.11, 0.01, { color: 0xe0453a }, -0.6, 0.105, 0.0); L.card('mop', [['EOP', 40, '#ffffff']], 0.08, 0.035, -0.6, 0.12, 0.057, null, { bg: '#e0453a', edge: '#e0453a' });
  // predictive
  L.screen('pdm', (c, W, H) => { const gr = c.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#1a1f5a'); gr.addColorStop(1, '#3a1a5a'); c.fillStyle = gr; c.fillRect(0, 0, W, H); const r = c.createRadialGradient(W * 0.6, H * 0.45, 4, W * 0.6, H * 0.45, 70); r.addColorStop(0, '#fff6b0'); r.addColorStop(0.3, '#ff9a2a'); r.addColorStop(1, 'rgba(255,40,40,0)'); c.fillStyle = r; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.font = F(800, 26); c.fillText('78 °C', W * 0.6 - 30, H * 0.45 + 70); c.font = F(700, 20); c.fillText('IR scan · QF-3', 14, 30); }, 0.24, 0.16, -0.3, 0.04, -0.2, null, { stand: 0.12, ry: -0.2 });
  { const x = -0.2, z = 0.3; K.cyl('pdm', 0.04, 0.09, { color: 0x2f6fbf, metalness: 0.6 }, x, 0.09, z, null, 'x', null, 18); K.rbox('pdm', 0.08, 0.05, 0.06, 0.008, { color: 0x3a3f46 }, x + 0.08, 0.09, z);
    const pts = []; for (let i = 0; i <= 40; i++) pts.push([x - 0.15 + i * 0.0075, 0.22 + 0.025 * Math.sin(i * 1.3) * Math.exp(-((i - 20) ** 2) / 200), z]); K.tube('pdm', pts, 0.004, { color: 0xffc233, emissive: 0x332200 }); }
  // stranded capacity row
  for (let i = 0; i < 5; i++) { const x = 0.25 + i * 0.085; L.rack('strand', 0, 0, 0, { fill: i < 3 ? 'gpu' : 'servers', n: 4, door: false }, G(x, -0.35)); }
  const gx = 0.42; K.rbox('strand', 0.02, 0.12, 0.02, 0.003, { color: 0x2a2d31 }, gx - 0.06, 0.42, -0.25); K.rbox('strand', 0.021, 0.04, 0.021, 0.003, { color: 0x7bd389, emissive: 0x113311 }, gx - 0.06, 0.38, -0.25);
  K.rbox('strand', 0.02, 0.12, 0.02, 0.003, { color: 0x2a2d31 }, gx + 0.06, 0.42, -0.25); K.rbox('strand', 0.021, 0.12, 0.021, 0.003, { color: 0xe0453a, emissive: 0x330000 }, gx + 0.06, 0.42, -0.25);
  L.card('strand', [['power 40 %', 30, '#7bd389']], 0.12, 0.03, gx - 0.06, 0.5, -0.25); L.card('strand', [['cooling 100 %', 30, '#ff7a6a']], 0.14, 0.03, gx + 0.1, 0.5, -0.25);
  // DCIM wall
  L.screen('dcim', (c, W, H) => { c.fillStyle = '#e8edf2'; c.font = F(800, 30); c.fillText('DCIM', 18, 40); const bars = [['power', 0.62, '#7bd389'], ['cooling', 0.94, '#ff7a6a'], ['space', 0.55, '#8fc0ff'], ['network', 0.4, '#ffc233'], ['weight', 0.48, '#cfd6de']]; c.font = F(600, 20); bars.forEach(([n, v, col], i) => { c.fillStyle = '#9aa4b2'; c.fillText(n, 18, 82 + i * 34); c.fillStyle = '#2a2f36'; c.fillRect(130, 66 + i * 34, W - 160, 20); c.fillStyle = col; c.fillRect(130, 66 + i * 34, (W - 160) * v, 20); }); }, 0.46, 0.3, 1.0, 0.04, 0.2, null, { stand: 0.1, ry: -0.5 });
  K.flow('scan', 0xffc233, [[[-0.32, 0.2, -0.2], [-0.75, 0.2, -0.3]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('data', 0x8fc0ff, [[[-0.85, 0.3, -0.35], [0.9, 0.3, 0.15]], [[0.45, 0.3, -0.35], [0.9, 0.3, 0.18]], [[-0.15, 0.2, 0.3], [0.9, 0.25, 0.22]]], { size: 0.012, gap: 0.05, speed: 0.45 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('mop', 'MOP · SOP · EOP', '#e8edf2', -0.95, 0.42, 0.05); C('pdm', 'IR · vibration · oil', '#ffc233', -0.25, 0.42, 0.05); C('strand', 'stranded capacity', '#ff7a6a', 0.42, 0.6, -0.35); C('dcim', 'DCIM', '#8fc0ff', 1.0, 0.56, 0.2);
  K.pin('mop', [-1.25, 0.46, 0.05]); K.pin('pdm', [0.05, 0.46, 0.05]); K.pin('strand', [0.72, 0.64, -0.35]); K.pin('dcim', [1.2, 0.6, 0.2]);
  K.cam('home', [0.2, 1.4, 2.4], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('poster', [0.5, 1.3, 2.3], [0.0, 0.2, 0.0], { k: 1.0 });
  for (const k of ['mop', 'pdm', 'strand', 'dcim']) K.cam(k, [0.2, 0.7, 1.4], [0, 0, 0], { k: 1.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
