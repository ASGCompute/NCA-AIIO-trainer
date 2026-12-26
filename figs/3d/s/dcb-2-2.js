// DC-BUILD 2.2 · Building and structure: a cutaway data hall (back wall + slab, front open) with heavy AI racks straight on the slab,
// two tiers of cable trays and a busway overhead, a height marker; on the right the delivery path: truck dock, ramp, big door, freight lift.
FIG3D.def('dcb-2-2', (K) => {
  const L = K.L, S = 0.16;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const W = 1.8, D = 1.0, H = 0.62;
  K.rbox('slab', W, 0.06, D, 0.01, { color: 0xb9b7b1, roughness: 0.9 }, -0.4, 0.03, 0);
  K.box('slab', W, H, 0.03, { color: 0xd9dcd8, roughness: 0.7 }, -0.4, 0.06 + H / 2, -D / 2);
  K.box('slab', 0.03, H, D, { color: 0xd9dcd8, roughness: 0.7 }, -0.4 - W / 2, 0.06 + H / 2, 0);
  for (let i = 0; i < 5; i++) { const g = K.group(-1.05 + i * 0.25, 0.06, -0.1); g.scale.setScalar(S); L.rack('floor', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, g); }
  L.card('floor', [['≈ 1.4 t per AI rack', 28, '#ffc233'], ['12 kPa · point loads', 24, '#9aa4b2']], 0.34, 0.09, -0.55, 0.12, 0.38, null, { rx: -0.7 });
  L.card('slab', [['concrete slab · no raised floor', 26, '#e8edf2']], 0.46, 0.05, -0.4, 0.07, 0.52, null, { rx: -1.2 });
  // trays + busway
  for (const y of [0.45, 0.53]) K.rbox('height', 1.4, 0.015, 0.14, 0.004, { color: 0xffc233, metalness: 0.6, roughness: 0.35 }, -0.55, y, -0.1);
  K.rbox('height', 1.4, 0.04, 0.05, 0.006, { color: 0xc0c5cc, metalness: 0.8, roughness: 0.3 }, -0.55, 0.4, 0.12);
  K.cyl('height', 0.012, 1.4, { color: 0x2f6fbf, metalness: 0.4, roughness: 0.4 }, -0.55, 0.58, 0.05, null, 'x', null, 14);
  K.cyl('height', 0.004, H - 0.04, { color: 0xff6a13 }, -1.25, 0.06 + H / 2, 0.3, null, null, null, 8);
  L.card('height', [['≥ 3 m clear', 30, '#ff8a3d']], 0.18, 0.05, -1.25, 0.06 + H / 2, 0.32);
  // delivery path
  const DX = 0.95; K.rbox('delivery', 0.7, 0.06, 1.0, 0.01, { color: 0x8d8a84, roughness: 0.9 }, DX, 0.03, 0);
  { const g = K.group(DX + 0.15, 0.06, 0.35); g.rotation.z = 0.15; K.box('delivery', 0.4, 0.015, 0.25, { color: 0x6a6762, roughness: 0.8 }, 0, 0, 0, g); }
  K.rbox('delivery', 0.05, 0.36, 0.28, 0.008, { color: 0x3a3f46, metalness: 0.5, roughness: 0.4 }, 0.5, 0.24, -0.05);
  K.box('delivery', 0.02, 0.32, 0.22, { color: 0x6b7a88, metalness: 0.6, roughness: 0.3 }, 0.52, 0.22, -0.05);
  K.rbox('delivery', 0.26, 0.5, 0.26, 0.01, { color: 0x9aa4b2, metalness: 0.6, roughness: 0.35 }, DX + 0.15, 0.31, -0.32);
  K.rbox('delivery', 0.08, 0.14, 0.06, 0.01, { color: 0x8a6a3a, roughness: 0.7 }, DX + 0.12, 0.13, 0.3);
  L.card('delivery', [['dock → ramp → door ≥1.2×2.7 m → lift', 22, '#e8edf2']], 0.56, 0.05, DX, 0.6, 0.1);
  K.flow('path', 0xffc233, [[[DX + 0.3, 0.12, 0.45], [DX, 0.12, 0.1], [0.55, 0.12, -0.05], [0.0, 0.12, -0.1]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.pin('floor', [-0.9, 0.45, 0.3]); K.pin('slab', [0.2, 0.15, 0.5]); K.pin('height', [-1.25, 0.7, 0.3]); K.pin('delivery', [DX + 0.3, 0.7, 0.1]);
  K.cam('home', [0.4, 1.4, 2.3], [-0.1, 0.25, 0.0], { k: 1.0 });
  K.cam('poster', [0.6, 1.3, 2.2], [-0.1, 0.25, 0.0], { k: 1.0 });
  K.cam('floor', [-0.4, 0.7, 1.4], [-0.6, 0.2, 0], { k: 1.0 }); K.cam('slab', [-0.2, 1.0, 1.7], [-0.4, 0.1, 0.1], { k: 1.0 });
  K.cam('height', [-0.3, 0.6, 1.5], [-0.6, 0.4, 0], { k: 1.0 }); K.cam('delivery', [1.3, 0.9, 1.3], [0.85, 0.2, 0], { k: 1.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
