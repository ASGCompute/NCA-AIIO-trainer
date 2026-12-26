// DC-BUILD 3.4 · Protection, grounding, quality: a switchboard with a cascade of breakers (a fault at one rack trips only its breaker),
// a copper bonding mesh under racks tied to the main ground bar, an arc-flash label + PPE figure, and a distorted waveform with a filter.
FIG3D.def('dcb-3-4', (K) => {
  const L = K.L, F = L.F, S = 0.13;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 3.0, 0.04, 1.6, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const G = (x, z, ry = 0) => { const g = K.group(x, 0.04, z); g.scale.setScalar(S); g.rotation.y = ry; return g; };
  L.cabinets('selective', 0, 0, 0, 3, 'swg', { w: 0.6, h: 2.0, d: 0.7 }, G(-0.9, -0.4));
  for (let i = 0; i < 4; i++) L.rack('bonding', 0, 0, 0, { fill: 'gpu', n: 4, door: true }, G(0.1 + i * 0.1, -0.4));
  // breaker tree
  const tr = [[-0.9, 0.42, -0.2], [-0.9, 0.36, 0.05]]; K.rbox('selective', 0.06, 0.08, 0.04, 0.008, { color: 0x2a2d31 }, -0.9, 0.44, -0.18);
  for (let i = 0; i < 4; i++) { const x = 0.1 + i * 0.1, tripped = i === 2; K.rbox('selective', 0.04, 0.06, 0.03, 0.006, { color: tripped ? 0xe0453a : 0x2a2d31, emissive: tripped ? 0x551111 : 0 }, x, 0.4, -0.18); }
  K.tube('selective', [[-0.9, 0.44, -0.18], [-0.9, 0.48, -0.18], [0.4, 0.48, -0.18]], 0.004, { color: 0xc9783a, metalness: 0.8, roughness: 0.3 }, null, { straight: true });
  K.flow('fault', 0xe0453a, [[[-0.9, 0.48, -0.15], [0.3, 0.48, -0.15], [0.3, 0.3, -0.3]]], { size: 0.012, gap: 0.05, speed: 0.5 });
  // bonding mesh
  const mm = { color: 0xc9783a, metalness: 0.85, roughness: 0.3 }; for (let i = 0; i <= 5; i++) { K.cyl('bonding', 0.003, 0.7, mm, -0.05 + i * 0.12, 0.045, -0.4, null, 'z', null, 6); }
  for (let j = 0; j <= 4; j++) K.cyl('bonding', 0.003, 0.6, mm, 0.25, 0.045, -0.7 + j * 0.15, null, 'x', null, 6);
  K.rbox('bonding', 0.2, 0.03, 0.03, 0.005, mm, 0.25, 0.08, 0.05);
  // arc flash
  const AX = -0.9, AZ = 0.45; L.person('arc', AX + 0.25, 0.04, AZ, -0.6, 0x2a4a7a, 0xe0b48f, null, 0.9);
  L.doc('arc', (c, W, H) => { c.fillStyle = '#ff8a00'; c.fillRect(0, 0, W, 50); c.fillStyle = '#111'; c.font = F(900, 30); c.fillText('⚠ WARNING', 12, 36); c.font = F(700, 18); ['Arc flash hazard', 'incident energy', 'PPE category 2'].forEach((l, i) => c.fillText(l, 12, 80 + i * 28)); }, 0.16, 0.2, AX - 0.1, 0.04, AZ, null, { ry: 0.2 });
  // harmonics
  const HX = 0.95, HZ = 0.45; { const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 60 * Math.PI * 4; pts.push([HX - 0.35 + i / 60 * 0.7, 0.25 + 0.08 * (Math.sin(t) + 0.35 * Math.sin(3 * t) + 0.2 * Math.sin(5 * t)), HZ]); } K.tube('harmonics', pts, 0.005, { color: 0xff7a6a, emissive: 0x441111 });
    const p2 = []; for (let i = 0; i <= 60; i++) { const t = i / 60 * Math.PI * 4; p2.push([HX - 0.35 + i / 60 * 0.7, 0.12 + 0.06 * Math.sin(t), HZ + 0.05]); } K.tube('harmonics', p2, 0.005, { color: 0x7bd389, emissive: 0x113311 }); }
  L.cabinets('harmonics', 0, 0, 0, 1, 'swg', { w: 0.6, h: 1.6, d: 0.5, base: '#cfe6d4' }, G(HX + 0.5, HZ));
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('selective', 'only nearest breaker trips', '#ff7a6a', -0.3, 0.6, -0.18); C('bonding', 'bonding mesh · TN-S', '#ffb07a', 0.25, 0.08, 0.25);
  C('arc', 'arc flash study + PPE', '#ff8a3d', AX, 0.44, AZ); C('harmonics', 'THD → active filter', '#7bd389', HX, 0.4, HZ);
  K.flow('thd', 0x7bd389, [[[HX + 0.3, 0.2, HZ], [HX + 0.45, 0.2, HZ]]], { size: 0.01, gap: 0.04, speed: 0.3 });
  K.pin('selective', [-1.2, 0.5, -0.4]); K.pin('bonding', [0.7, 0.2, -0.4]); K.pin('arc', [AX - 0.3, 0.4, AZ]); K.pin('harmonics', [HX + 0.4, 0.45, HZ]);
  K.cam('home', [0.2, 1.6, 2.4], [0.0, 0.15, 0.0], { k: 1.0 });
  K.cam('poster', [0.5, 1.5, 2.3], [0.0, 0.15, 0.0], { k: 1.0 });
  K.cam('selective', [0.2, 0.9, 1.2], [0, 0, 0], { k: 1.1 }); K.cam('bonding', [0.3, 1.4, 1.0], [0, 0, 0], { k: 1.3 });
  K.cam('arc', [0.2, 0.7, 1.4], [0, 0, 0], { k: 1.8 }); K.cam('harmonics', [0.1, 0.6, 1.4], [0, 0, 0], { k: 1.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
