// DC-BUILD 1.1 · Tier I–IV as four plinths, each a miniature power train (transformer → UPS → rack row), growing in redundancy:
// I one path, II spare UPS + genset on one path, III a second (passive) path, IV two active paths in separate fire-rated rooms.
FIG3D.def('dcb-1-1', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05, S = 0.11;
  const X = [-1.5, -0.5, 0.5, 1.5], cols = [0x9aa4b2, 0x5fb3ff, 0xffc233, 0x7bd389], ids = ['t1', 't2', 't3', 't4'];
  X.forEach((x, i) => L.plinth(x, 0, 0.46, P + i * 0.03, cols[i]));
  const train = (part, x, z, y, o = {}) => { const g = K.group(x, y, z); g.scale.setScalar(S);
    L.transformer(part, -2.6, 0, 0, 0.9, g); L.cabinets(part, -1.0, 0, 0, o.ups || 1, 'ups', { w: 0.6, h: 1.9, d: 0.8 }, g);
    if (o.gen) L.genset(part, -1.4, 0, 1.6, 0.9, g);
    L.rack(part, 0.9, 0, 0, { fill: 'gpu', n: 4, door: true, ry: -Math.PI / 2 }, g); L.rack(part, 1.6, 0, 0, { fill: 'gpu', n: 4, door: true, ry: -Math.PI / 2 }, g);
    K.box(part, 3.6, 0.06, 0.06, o.passive ? { color: 0x8a9096, roughness: 0.6 } : { color: 0xffc233, emissive: 0x553300 }, -0.6, 2.2, 0, g); return g; };
  const Y = (i) => P + i * 0.03;
  train('t1', X[0] - 0.05, 0, Y(0));
  train('t2', X[1] - 0.05, -0.08, Y(1), { ups: 2, gen: true });
  train('t3', X[2] - 0.05, -0.18, Y(2), { ups: 2 }); train('t3', X[2] - 0.05, 0.18, Y(2), { ups: 1, passive: true });
  train('t4', X[3] - 0.05, -0.2, Y(3), { ups: 2 }); train('t4', X[3] - 0.05, 0.2, Y(3), { ups: 2 });
  K.rbox('t4', 0.8, 0.12, 0.02, 0.004, { color: 0xc94a3a, metalness: 0.1, roughness: 0.6, transparent: true, opacity: 0.6 }, X[3] - 0.05, Y(3) + 0.06, 0);
  const lab = [['Tier I', 'one path'], ['Tier II', '+ spare parts'], ['Tier III', 'maintain live'], ['Tier IV', 'fault tolerant']];
  X.forEach((x, i) => L.card(ids[i], [[lab[i][0], 40, '#e8edf2'], [lab[i][1], 26, '#9aa4b2']], 0.3, 0.1, x, Y(i) + 0.42, -0.1));
  K.flow('p1', 0xffc233, [[[X[0] - 0.35, Y(0) + 0.27, 0], [X[0] + 0.15, Y(0) + 0.27, 0]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  K.flow('p2', 0xffc233, [[[X[1] - 0.35, Y(1) + 0.27, -0.08], [X[1] + 0.15, Y(1) + 0.27, -0.08]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  K.flow('p3a', 0xffc233, [[[X[2] - 0.35, Y(2) + 0.27, -0.18], [X[2] + 0.15, Y(2) + 0.27, -0.18]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  K.flow('p3b', 0x9aa4b2, [[[X[2] - 0.35, Y(2) + 0.27, 0.18], [X[2] + 0.15, Y(2) + 0.27, 0.18]]], { size: 0.01, gap: 0.06, speed: 0.2 });
  K.flow('p4a', 0xffc233, [[[X[3] - 0.35, Y(3) + 0.27, -0.2], [X[3] + 0.15, Y(3) + 0.27, -0.2]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  K.flow('p4b', 0xffc233, [[[X[3] - 0.35, Y(3) + 0.27, 0.2], [X[3] + 0.15, Y(3) + 0.27, 0.2]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  L.card('cert', [['Uptime Tier · TIA-942 Rated 1–4 · EN 50600 class 1–4', 24, '#e8edf2']], 0.9, 0.06, 0, P + 0.06, 0.75, null, { rx: -1.0 });
  X.forEach((x, i) => K.pin(ids[i], [x, Y(i) + 0.55, -0.1])); K.pin('cert', [0.5, P + 0.15, 0.75]);
  K.cam('home', [0.0, 1.8, 2.9], [0.0, 0.15, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 1.7, 2.8], [0.0, 0.15, 0.0], { k: 1.0 });
  X.forEach((x, i) => K.cam(ids[i], [x + 0.3, 0.8, 1.2], [x, 0.2, 0], { k: 1.3 }));
  K.cam('cert', [0, 1.0, 2.0], [0, 0.08, 0.75], { k: 1.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
