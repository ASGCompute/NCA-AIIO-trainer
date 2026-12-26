// DC-AI 2.3 · Power swings: the back row of columns is cluster power over time, jumping between compute and sync; a pylon and genset at the end
// feel it. Front: a GPU tray with smoothing capacitors, a BESS container, and a row of even columns: the grid sees a steady load.
FIG3D.def('dcai-2-3', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 3.0, 0.04, 1.6, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const N = 22, ZB = -0.35, ZF = 0.02, x0 = -0.9, dx = 0.07;
  for (let i = 0; i < N; i++) { const hi = Math.floor(i / 2) % 2 === 0, h = hi ? 0.45 : 0.16; K.rbox('swing', 0.05, h, 0.05, 0.006, { color: hi ? 0xff6a13 : 0xffa15a, metalness: 0.3, emissive: hi ? 0x331100 : 0 }, x0 + i * dx, 0.04 + h / 2, ZB); }
  for (let i = 0; i < N; i++) { const h = 0.24; K.rbox('flat', 0.05, h, 0.05, 0.006, { color: 0x7bd389, metalness: 0.3 }, x0 + i * dx, 0.04 + h / 2, ZF); }
  // grid at the end
  { const g = K.group(1.0, 0, -0.5); g.scale.setScalar(0.22); L.pylon('grid', 0, 0, 2.4, g); }
  { const g = K.group(1.05, 0.04, -0.1); g.scale.setScalar(0.1); L.genset('grid', 0, 0, 0, 1.3, g); }
  // GPU tray with capacitors
  { const X = -0.95, Z = 0.5; K.rbox('gpu', 0.3, 0.025, 0.2, 0.006, { color: 0x1b3a2a, roughness: 0.5 }, X, 0.06, Z); L.gpuPkg('gpu', X - 0.05, 0.075, Z, 0.5, {});
    for (let i = 0; i < 6; i++) K.cyl('gpu', 0.012, 0.035, { color: 0x2a2d31, metalness: 0.5 }, X + 0.06 + (i % 3) * 0.03, 0.09, Z - 0.04 + Math.floor(i / 3) * 0.05, null, null, null, 14); }
  // BESS
  L.cabinets('bess', 0, 0, 0, 4, 'batt', { w: 0.6, h: 2.2, d: 0.9 }, (() => { const g = K.group(-0.1, 0.04, 0.52); g.scale.setScalar(0.11); return g; })());
  K.flow('swing', 0xff6a13, [[...Array(N).keys()].map((i) => [x0 + i * dx, (Math.floor(i / 2) % 2 === 0 ? 0.5 : 0.21), ZB])], { size: 0.012, gap: 0.04, speed: 0.6 });
  K.flow('grid', 0xff6a13, [[[0.65, 0.4, ZB], [1.0, 0.45, -0.5]]], { size: 0.014, gap: 0.04, speed: 0.6 });
  K.flow('gpu', 0x7bd389, [[[-0.8, 0.12, 0.45], [-0.8, 0.12, ZF + 0.05]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('bess', 0x7bd389, [[[-0.1, 0.2, 0.42], [-0.1, 0.3, ZF + 0.05]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('flat', 0x7bd389, [[[x0, 0.3, ZF], [x0 + (N - 1) * dx, 0.3, ZF], [1.0, 0.45, -0.5]]], { size: 0.012, gap: 0.05, speed: 0.4 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('swing', 'compute ↔ sync · tens of %', '#ff8a3d', -0.15, 0.62, ZB); C('grid', 'grid · gensets', '#e8edf2', 1.0, 0.65, -0.3);
  C('gpu', 'GPU: ramp limits · capacitors', '#7bd389', -0.95, 0.2, 0.62); C('bess', 'BESS · milliseconds', '#7bd389', -0.1, 0.38, 0.62); C('flat', 'steady load · peak −30 %', '#7bd389', -0.15, 0.4, ZF);
  K.pin('swing', [-0.55, 0.66, ZB]); K.pin('grid', [1.25, 0.7, -0.3]); K.pin('gpu', [-1.25, 0.24, 0.62]); K.pin('bess', [-0.35, 0.42, 0.62]); K.pin('flat', [0.2, 0.44, ZF]);
  K.cam('home', [0.1, 1.4, 2.4], [0.0, 0.2, 0.0], { k: 1.0 });
  K.cam('poster', [0.4, 1.3, 2.3], [0.0, 0.2, 0.0], { k: 1.0 });
  for (const k of ['swing', 'grid', 'gpu', 'bess', 'flat']) K.cam(k, [0.2, 0.8, 1.5], [0, 0, 0], { k: k === 'gpu' ? 2.0 : 1.2 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
