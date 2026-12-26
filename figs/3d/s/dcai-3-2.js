// DC-AI 3.2 · The liquid loop: a cold plate on a GPU (blown up on a plinth), a row of liquid-cooled AI racks with supply/return manifolds,
// the TCS loop to an in-row CDU, the FWS loop from the CDU up to dry coolers on the roof deck, and a CRAH taking the residual air heat.
FIG3D.def('dcai-3-2', (K) => {
  const L = K.L, S = 0.13;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 3.0, 0.04, 1.6, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const blue = { color: 0x3a8fd6, metalness: 0.3, roughness: 0.4 }, red = { color: 0xd6453a, metalness: 0.3, roughness: 0.4 }, cu = { color: 0xc9783a, metalness: 0.85, roughness: 0.3 };
  // cold plate hero
  L.plinth(-1.1, 0.45, 0.22, 0.05, 0x5fb3ff); K.rbox('plate', 0.26, 0.02, 0.2, 0.006, { color: 0x1b3a2a }, -1.1, 0.07, 0.45); L.gpuPkg('plate', -1.1, 0.08, 0.45, 0.7, {});
  K.rbox('plate', 0.15, 0.03, 0.15, 0.008, cu, -1.1, 0.115, 0.45); K.tube('plate', [[-1.14, 0.13, 0.45], [-1.14, 0.2, 0.45]], 0.008, blue); K.tube('plate', [[-1.06, 0.13, 0.45], [-1.06, 0.2, 0.45]], 0.008, red);
  // racks
  const xs = [-0.5, -0.41, -0.32, -0.23];
  xs.forEach((x) => { const g = K.group(x, 0.04, -0.2); g.scale.setScalar(S); L.rack('rack', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black' }, g); });
  K.cyl('tcs', 0.01, 0.5, blue, -0.36, 0.33, -0.3, null, 'x', null, 12); K.cyl('tcs', 0.01, 0.5, red, -0.36, 0.36, -0.32, null, 'x', null, 12);
  // CDU
  L.cabinets('cdu', 0, 0, 0, 1, 'ups', { w: 0.8, h: 2.0, d: 1.0, base: '#cfe0ef' }, (() => { const g = K.group(-0.05, 0.04, -0.2); g.scale.setScalar(S); return g; })());
  K.tube('tcs', [[-0.11, 0.33, -0.3], [-0.05, 0.33, -0.3], [-0.05, 0.27, -0.3]], 0.01, blue); K.tube('tcs', [[-0.11, 0.36, -0.32], [-0.02, 0.36, -0.32], [-0.02, 0.27, -0.32]], 0.01, red);
  // FWS to roof deck dry coolers
  K.rbox('dry', 0.9, 0.03, 0.6, 0.008, { color: 0x6a6762, roughness: 0.8 }, 0.8, 0.55, -0.2);
  for (const [x, z] of [[0.4, -0.45], [1.2, -0.45], [0.4, 0.05], [1.2, 0.05]]) K.cyl('dry', 0.006, 0.52, 'steel', x, 0.28, z, null, null, null, 6);
  for (let i = 0; i < 2; i++) { const g = K.group(0.8, 0.565, -0.35 + i * 0.3); g.scale.setScalar(0.13); L.drycooler('dry', 0, 0, 0, 2.4, g); }
  K.tube('fws', [[-0.05, 0.3, -0.12], [-0.05, 0.45, -0.12], [0.6, 0.45, -0.12], [0.6, 0.6, -0.12]], 0.012, { color: 0x2f6fbf, metalness: 0.4 }); K.tube('fws', [[0.0, 0.3, -0.1], [0.0, 0.48, -0.1], [0.65, 0.48, -0.1], [0.65, 0.6, -0.1]], 0.012, { color: 0xc9483a, metalness: 0.4 });
  // CRAH
  L.cabinets('crah', 0, 0, 0, 1, 'ups', { w: 0.9, h: 2.0, d: 0.9, base: '#d7e4ee' }, (() => { const g = K.group(-0.4, 0.04, 0.4); g.scale.setScalar(S); return g; })());
  K.flow('plate', 0x5fb3ff, [[[-1.14, 0.22, 0.45], [-1.14, 0.12, 0.45], [-1.06, 0.12, 0.45], [-1.06, 0.22, 0.45]]], { size: 0.01, gap: 0.03, speed: 0.3 });
  K.flow('rack', 0xff6a3d, xs.map((x) => [[x, 0.2, -0.28], [x, 0.36, -0.32]]), { size: 0.01, gap: 0.03, speed: 0.35 });
  K.flow('tcs', 0x5fb3ff, [[[-0.05, 0.3, -0.3], [-0.6, 0.3, -0.3]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('cdu', 0xffc233, [[[-0.08, 0.15, -0.12], [-0.02, 0.15, -0.12]]], { size: 0.012, gap: 0.03, speed: 0.3 });
  K.flow('fws', 0xff6a3d, [[[0.0, 0.5, -0.1], [0.65, 0.5, -0.1], [0.65, 0.62, -0.1]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('dry', 0xffa15a, [[[0.8, 0.72, -0.35], [0.8, 0.9, -0.35]], [[0.8, 0.72, -0.05], [0.8, 0.9, -0.05]]], { size: 0.014, gap: 0.04, speed: 0.35 });
  K.flow('crah', 0x9fb8d8, [[[-0.35, 0.25, -0.05], [-0.4, 0.2, 0.32]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.1, t.length * 0.016), 0.043, x, y, z);
  C('plate', 'cold plate on GPU', '#8fc0ff', -1.1, 0.3, 0.45); C('rack', 'manifolds in the rack', '#ff8a3d', -0.36, 0.44, -0.2); C('tcs', 'TCS loop', '#8fc0ff', -0.36, 0.06, 0.0);
  C('cdu', 'CDU · heat exchanger · pumps', '#ffc233', 0.05, 0.31, -0.05); C('fws', 'FWS · facility water', '#ff8a3d', 0.3, 0.42, 0.0); C('dry', 'dry coolers', '#ffa15a', 0.8, 0.95, -0.2); C('crah', 'CRAH · residual air', '#9fb8d8', -0.4, 0.33, 0.47);
  K.pin('plate', [-1.32, 0.34, 0.45]); K.pin('rack', [-0.55, 0.48, -0.2]); K.pin('tcs', [-0.5, 0.1, 0.0]); K.pin('cdu', [-0.15, 0.35, -0.05]); K.pin('fws', [0.12, 0.46, 0.0]); K.pin('dry', [1.1, 0.99, -0.2]); K.pin('crah', [-0.63, 0.37, 0.47]);
  K.cam('home', [0.1, 1.5, 2.4], [-0.1, 0.3, 0.0], { k: 1.0 });
  K.cam('poster', [0.1, 1.4, 2.3], [-0.2, 0.3, 0.0], { k: 0.92 });
  for (const k of ['plate', 'rack', 'tcs', 'cdu', 'fws', 'dry', 'crah']) K.cam(k, [0.2, 0.8, 1.4], [0, 0, 0], { k: 1.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, {}] };
});
