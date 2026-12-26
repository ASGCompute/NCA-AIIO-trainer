// DC-AI 5.2 · A row in an AI hall: NVL72 GPU racks on liquid, network racks in the middle, a CDU at the row end, busway on the top level with
// a tap-off to every rack, coolant pipes on a drip tray below it, and an air-cooled storage zone with a CRAH behind.
FIG3D.def('dcai-5-2', (K) => {
  const L = K.L, S = 0.14, W = 0.09;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 1.9, 0.04, 1.3, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const xs = []; for (let i = 0; i < 7; i++) xs.push(-0.45 + i * W);
  xs.forEach((x, i) => { const g = K.group(x, 0.04, 0.2); g.scale.setScalar(S); L.rack(i === 3 ? 'net' : 'gpu', 0, 0, 0, i === 3 ? { fill: 'servers', frame: 'black' } : { fill: 'gpu', n: 5, frame: 'black' }, g); });
  K.rbox('net', 0.085, 0.006, 0.17, 0.003, { color: 0x3fc1c9, emissive: 0x0a3030 }, xs[3], 0.045, 0.2);
  const CX = xs[6] + 0.11; L.cabinets('cdu', 0, 0, 0, 1, 'ups', { w: 0.9, h: 2.0, d: 1.0, base: '#cfe0ef' }, (() => { const g = K.group(CX, 0.04, 0.2); g.scale.setScalar(S); return g; })());
  const X0 = xs[0] - 0.06, X1 = CX + 0.06, XL = X1 - X0, XM = (X0 + X1) / 2;
  // pipes on drip tray (lower), busway (upper)
  K.rbox('pipe', XL, 0.008, 0.08, 0.003, { color: 0x9aa4b2, metalness: 0.7 }, XM, 0.38, 0.15);
  K.cyl('pipe', 0.01, XL, { color: 0x3a8fd6, metalness: 0.4 }, XM, 0.395, 0.13, null, 'x', null, 12); K.cyl('pipe', 0.01, XL, { color: 0xd6453a, metalness: 0.4 }, XM, 0.395, 0.17, null, 'x', null, 12);
  xs.forEach((x, i) => { if (i !== 3) K.cyl('pipe', 0.004, 0.05, { color: 0x3a8fd6 }, x, 0.355, 0.13, null, null, null, 6); });
  for (const px of [X0 - 0.03, X1 + 0.03]) K.cyl('bus', 0.007, 0.52, 'steel', px, 0.3, 0.26, null, null, null, 8);
  K.rbox('bus', XL + 0.06, 0.03, 0.04, 0.004, { color: 0xc9783a, metalness: 0.7, roughness: 0.35 }, XM, 0.52, 0.26);
  xs.forEach((x) => { K.rbox('bus', 0.03, 0.03, 0.025, 0.003, { color: 0x3a3f46 }, x, 0.49, 0.26); K.cyl('bus', 0.003, 0.17, { color: 0x111111 }, x, 0.39, 0.26, null, null, null, 6); });
  // storage zone behind
  for (let i = 0; i < 4; i++) { const g = K.group(-0.3 + i * W, 0.04, -0.35); g.scale.setScalar(S); L.rack('air', 0, 0, 0, { fill: 'servers', door: true }, g); }
  L.cabinets('air', 0, 0, 0, 1, 'ups', { w: 0.9, h: 2.0, d: 0.9, base: '#d7e4ee' }, (() => { const g = K.group(0.2, 0.04, -0.35); g.scale.setScalar(S); return g; })());
  K.flow('gpu', 0xff6a3d, [[[xs[0], 0.2, 0.12], [xs[0], 0.37, 0.17]], [[xs[5], 0.2, 0.12], [xs[5], 0.37, 0.17]]], { size: 0.01, gap: 0.03, speed: 0.35 });
  K.flow('net', 0x3fc1c9, [[[xs[3], 0.3, 0.3], [xs[0], 0.3, 0.3]], [[xs[3], 0.3, 0.3], [xs[6], 0.3, 0.3]]], { size: 0.01, gap: 0.04, speed: 0.4 });
  K.flow('cdu', 0x5fb3ff, [[[CX, 0.4, 0.13], [X0, 0.41, 0.13]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('bus', 0xffc233, xs.map((x) => [[x, 0.5, 0.29], [x, 0.32, 0.29]]), { size: 0.009, gap: 0.03, speed: 0.35 });
  K.flow('pipe', 0xd6453a, [[[X0, 0.41, 0.17], [CX, 0.41, 0.17]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('air', 0x9fb8d8, [[[0.2, 0.2, -0.28], [-0.3, 0.2, -0.28]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.1, t.length * 0.016), 0.043, x, y, z);
  C('gpu', 'NVL72 · ~130 kW · ~1.4 t', '#ff8a3d', xs[1] - 0.04, 0.1, 0.33); C('net', 'network mid-row', '#3fc1c9', xs[4] + 0.07, 0.1, 0.33); C('cdu', 'CDU · N+1', '#8fc0ff', CX, 0.34, 0.3);
  C('bus', 'busway · tap-offs A/B', '#ffc233', XM - 0.1, 0.6, 0.27); C('pipe', 'pipes + drip tray', '#ff8a7a', XM + 0.2, 0.45, 0.32); C('air', 'storage · air 10–30 kW', '#9fb8d8', -0.1, 0.36, -0.35);
  K.pin('gpu', [xs[0] - 0.16, 0.14, 0.33]); K.pin('net', [xs[3], 0.3, 0.32]); K.pin('cdu', [CX + 0.02, 0.4, 0.33]); K.pin('bus', [X0 - 0.06, 0.6, 0.26]); K.pin('pipe', [XM + 0.03, 0.48, 0.32]); K.pin('air', [-0.4, 0.4, -0.35]);
  K.cam('home', [0.3, 1.2, 1.9], [0.0, 0.25, 0.0], { k: 1.0 });
  K.cam('poster', [0.4, 1.1, 1.8], [0.0, 0.25, 0.0], { k: 0.95 });
  for (const k of ['gpu', 'bus', 'pipe']) K.cam(k, [0.25, 0.7, 1.3], [0, 0, 0], { k: 1.3 }); K.cam('net', [0.25, 0.7, 1.3], [0, 0, 0], { k: 2.4 }); K.cam('cdu', [0.6, 0.7, 1.2], [0, 0, 0], { k: 2.2 }); K.cam('air', [0.2, 1.4, 0.7], [0, 0, 0], { k: 1.5 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
