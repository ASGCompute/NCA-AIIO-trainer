// ASG-AF 8.3 · Products together: a stage with the agent in the middle; ASG Pay plinth (left), Agent Cloud plinth (back), ASG Card plinth
// (right); x402/MPP ring around the agent; below the stage a slab of GPU racks = compute, the foundation.
FIG3D.def('agentic-8-3', (K) => {
  const L = K.L, THREE = K.THREE;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const B = 0.32;
  K.rbox('compute', 2.6, 0.06, 1.6, 0.03, { color: 0x2a3440, metalness: 0.4, roughness: 0.45 }, 0, 0.03, 0, null);
  for (let i = 0; i < 8; i++) { const g = K.group(-1.05 + i * 0.3, 0.06, -0.55); g.scale.setScalar(0.12); L.rack('compute', 0, 0, 0, { fill: 'gpu', n: 4, door: false }, g); }
  L.card('compute', [['compute: GPUs · clusters · data centers', 26, '#e8edf2']], 0.7, 0.05, 0, 0.18, 0.82, null, {});
  K.rbox('stage', 1.9, 0.03, 1.0, 0.02, { color: 0x3a3f46, metalness: 0.3, roughness: 0.4, transparent: true, opacity: 0.92 }, 0, B, 0.15);
  const T = B + 0.015;
  L.agent('protocols', 0, T, 0.25, null, 0x6a35e8, 0.08);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.008, 8, 60), K.mat({ color: 0xffc233, metalness: 0.6, roughness: 0.3 }, 'protocols')); ring.rotation.x = Math.PI / 2; ring.position.set(0, T + 0.02, 0.25); ring.userData.part = 'protocols'; K.scene.add(ring);
  L.card('protocols', [['x402 · MPP', 30, '#ffc233']], 0.18, 0.05, 0, T + 0.3, 0.25);
  const PX = -0.7, CX = 0.7, CLz = -0.2;
  L.service('pay', 'ASG Pay', 0x2775ca, PX, T, 0.35, null, { w: 0.22, h: 0.14, d: 0.16 }); L.coins('pay', 2, PX + 0.15, T, 0.45, null, 0x2775ca);
  L.service('cloud', 'Agent Cloud', 0xff6a13, 0, T, CLz, null, { w: 0.34, h: 0.18, d: 0.18 });
  L.service('card', 'ASG Card', 0xc0c5cc, CX, T, 0.35, null, { w: 0.22, h: 0.14, d: 0.16 });
  L.card('pay', [['money in', 28, '#8fc0ff']], 0.18, 0.04, PX, T + 0.3, 0.35); L.card('cloud', [['work & spend', 28, '#ffb07a']], 0.22, 0.04, 0, T + 0.34, CLz); L.card('card', [['way out to cards', 26, '#e8edf2']], 0.26, 0.04, CX, T + 0.3, 0.35);
  K.flow('in', 0x2775ca, [[[PX + 0.12, T + 0.08, 0.35], [-0.1, T + 0.08, 0.27]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('work', 0xff6a13, [[[0, T + 0.12, 0.15], [0, T + 0.12, CLz + 0.1]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('out', 0xe8edf2, [[[0.1, T + 0.08, 0.27], [CX - 0.12, T + 0.08, 0.35]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('up', 0x7bd389, [[-0.6, 0.6], [0.6, 0.6]].map(([x]) => [[x, 0.1, -0.35], [x * 0.3, B - 0.01, -0.1]]), { size: 0.014, gap: 0.05, speed: 0.35 });
  K.pin('pay', [PX - 0.25, T + 0.3, 0.35]); K.pin('cloud', [0.3, T + 0.38, CLz]); K.pin('card', [CX + 0.25, T + 0.3, 0.35]); K.pin('protocols', [0.25, T + 0.35, 0.3]); K.pin('compute', [-1.2, 0.2, 0.4]);
  K.cam('home', [0.3, 1.8, 2.6], [0.0, 0.3, 0.05], { k: 1.0 });
  K.cam('poster', [0.5, 1.7, 2.5], [0.0, 0.3, 0.05], { k: 1.0 });
  K.cam('pay', [PX, 0.9, 1.4], [PX, T + 0.1, 0.35], { k: 2.2 }); K.cam('cloud', [0, 1.0, 1.2], [0, T + 0.1, CLz], { k: 2.2 }); K.cam('card', [CX, 0.9, 1.4], [CX, T + 0.1, 0.35], { k: 2.2 });
  K.cam('protocols', [0, 1.0, 1.4], [0, T + 0.1, 0.2], { k: 2.4 }); K.cam('compute', [0.4, 0.4, 2.3], [0, 0.18, -0.2], { k: 0.9 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
