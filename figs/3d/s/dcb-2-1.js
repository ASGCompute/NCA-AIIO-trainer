// DC-BUILD 2.1 · Choosing a site: a grass terrain with the data center building on a plot, a substation with transformers and an HV
// pylon line, two fiber routes entering from opposite sides, a river with a blue floodplain off to one side, a cold-climate weather mast.
FIG3D.def('dcb-2-1', (K) => {
  const L = K.L, THREE = K.THREE;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  L.ground('ground', 3.4, 2.4, 0, 0, 'grass');
  const S = 0.16;
  { const g = K.group(0.1, 0, 0.05); g.scale.setScalar(S); L.building('plot', 0, 0, 5.5, 3.5, 1.6, {}, g); }
  K.box('plot', 1.2, 0.006, 0.85, { color: 0xcfcac0, roughness: 0.9 }, 0.1, 0.003, 0.05);
  L.card('plot', [['data center plot', 30, '#e8edf2']], 0.28, 0.05, 0.1, 0.42, 0.05);
  // substation + HV line
  { const g = K.group(-1.1, 0, -0.65); g.scale.setScalar(S); for (let i = 0; i < 2; i++) L.transformer('power', -0.8 + i * 1.6, 0, 0, 1.0, g); K.box('power', 3.4, 0.02, 2.0, { color: 0x8d8a84, roughness: 0.95 }, 0, 0.01, 0, g); }
  for (let i = 0; i < 3; i++) { const g = K.group(-1.5 + i * 0.45, 0, -1.0); g.scale.setScalar(0.18); L.pylon('queue', 0, 0, 2.4, g); }
  L.card('power', [['substation · MW free?', 28, '#ffc233']], 0.34, 0.05, -1.1, 0.35, -0.65);
  L.card('queue', [['grid queue: years', 28, '#ff7a6a']], 0.3, 0.05, -1.05, 0.55, -1.0);
  K.flow('hv', 0xffc233, [[[-1.5, 0.4, -1.0], [-0.6, 0.4, -1.0], [-1.1, 0.15, -0.65], [-0.35, 0.12, -0.1]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  // fiber routes
  const f1 = [[-1.65, 0.01, 0.6], [-0.9, 0.01, 0.55], [-0.4, 0.01, 0.35]], f2 = [[1.65, 0.01, -0.7], [1.1, 0.01, -0.5], [0.6, 0.01, -0.25]];
  K.tube('fiber', f1, 0.012, { color: 0xff6a13, roughness: 0.5 }); K.tube('fiber', f2, 0.012, { color: 0xb48cff, roughness: 0.5 });
  K.flow('f1', 0xff6a13, [f1.map((p) => [p[0], 0.04, p[2]])], { size: 0.014, gap: 0.05, speed: 0.5 }); K.flow('f2', 0xb48cff, [f2.map((p) => [p[0], 0.04, p[2]])], { size: 0.014, gap: 0.05, speed: 0.5 });
  L.card('fiber', [['fiber route 1 · carrier A', 24, '#ffb07a']], 0.36, 0.05, -1.15, 0.12, 0.7); L.card('fiber', [['route 2 · carrier B', 24, '#c9b0ff']], 0.3, 0.05, 1.25, 0.12, -0.75);
  // river + floodplain
  const rv = []; for (let i = 0; i <= 12; i++) { const t = i / 12; rv.push([0.9 + Math.sin(t * 3) * 0.15, 0.005, -1.15 + t * 2.3]); }
  K.box('flood', 0.75, 0.004, 2.3, { color: 0x5fb3ff, roughness: 0.3, transparent: true, opacity: 0.35 }, 1.25, 0.004, 0);
  K.tube('flood', rv.map((p) => [p[0] + 0.35, p[1], p[2]]), 0.05, { color: 0x2f6fbf, metalness: 0.2, roughness: 0.15 });
  L.card('flood', [['floodplain: no', 30, '#8fc0ff']], 0.26, 0.05, 1.3, 0.15, 0.55);
  // climate mast
  { const x = 0.45, z = 0.75; K.cyl('climate', 0.008, 0.4, 'steel', x, 0.2, z, null, null, null, 8); const g = K.group(x, 0.4, z); for (let k = 0; k < 3; k++) { const c = K.sphere('climate', 0.015, { color: 0xc0c5cc, metalness: 0.7, roughness: 0.3 }, Math.cos(k * 2.09) * 0.05, 0, Math.sin(k * 2.09) * 0.05, g); } K.anim((t, dt) => (g.rotation.y += dt * 3));
    L.card('climate', [['cold hours = free cooling', 24, '#7bd389']], 0.36, 0.05, x, 0.5, z); }
  K.pin('power', [-1.45, 0.35, -0.65]); K.pin('queue', [-0.6, 0.6, -1.0]); K.pin('fiber', [-1.55, 0.2, 0.6]); K.pin('flood', [1.55, 0.2, 0.5]); K.pin('climate', [0.65, 0.55, 0.75]);
  K.cam('home', [0.3, 2.2, 2.8], [0.0, 0.0, 0.0], { k: 1.0 });
  K.cam('poster', [0.6, 2.0, 2.7], [0.0, 0.0, 0.0], { k: 1.0 });
  K.cam('power', [-0.8, 1.0, 0.6], [-1.1, 0.1, -0.65], { k: 1.3 }); K.cam('queue', [-0.6, 1.0, 0.4], [-1.0, 0.25, -0.9], { k: 1.1 }); K.cam('fiber', [0, 1.8, 2.2], [0, 0, 0], { k: 1.0 });
  K.cam('flood', [1.6, 1.4, 1.2], [1.2, 0.0, 0.0], { k: 0.9 }); K.cam('climate', [0.5, 0.8, 1.8], [0.45, 0.3, 0.75], { k: 2.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
