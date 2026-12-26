// DC-AI 2.1 · Rack power: two overhead busways (A and B) with tap-off boxes and drops into an NVL72-class rack; power shelves top and
// bottom with green LEDs; a copper vertical busbar at the back; on the floor, the conversion chain MV → transformer → UPS → PDU → shelf → DC/DC.
FIG3D.def('dcai-2-1', (K) => {
  const L = K.L, S = 0.36;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 2.6, 0.04, 1.6, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const g = K.group(-0.3, 0.04, -0.15); g.scale.setScalar(S); L.rack('rack', 0, 0, 0, { fill: 'gpu', n: 4, frame: 'black' }, g);
  const H = 2.0 * S, W = 0.6 * S, D = 1.1 * S, X = -0.3, Z = -0.15;
  // power shelves (front overlay)
  for (const y of [H - 0.06, 0.08]) { K.rbox('shelf', W - 0.02, 0.035, 0.02, 0.004, { color: 0x2a2d31, metalness: 0.5 }, X, y, Z + D / 2 + 0.012); for (let i = 0; i < 6; i++) K.cyl('shelf', 0.003, 0.003, { color: 0x7bd389, emissive: 0x7bd389, emissiveIntensity: 0.8 }, X - W / 2 + 0.02 + i * 0.033, y, Z + D / 2 + 0.024, null, 'z', null, 8); }
  // busbar (back)
  K.rbox('busbar', 0.03, H - 0.1, 0.012, 0.003, { color: 0xc9783a, metalness: 0.85, roughness: 0.3 }, X, H / 2, Z - D / 2 - 0.012);
  // busways A/B
  const bw = { color: 0xc0c5cc, metalness: 0.8, roughness: 0.3 };
  for (const [dz, c] of [[-0.08, 0x5fb3ff], [0.08, 0xff8a3d]]) { K.rbox('busway', 1.6, 0.05, 0.06, 0.008, bw, 0.0, H + 0.2, Z + dz); K.rbox('busway', 0.07, 0.05, 0.05, 0.006, { color: c }, X, H + 0.15, Z + dz); K.tube('busway', [[X, H + 0.125, Z + dz], [X, H + 0.02, Z + dz]], 0.008, { color: 0x111111 }, null, { straight: true }); }
  // chain on the floor
  const steps = ['MV', 'transformer', 'UPS', 'PDU', 'shelf AC/DC', 'DC/DC'], loss = [];
  steps.forEach((t, i) => { const x = 0.15 + i * 0.18, z = 0.45; K.rbox('chain', 0.12, 0.06, 0.1, 0.01, { color: i === 0 ? 0x6a7580 : 0xd9dcd8, metalness: 0.3 }, x, 0.07, z); L.card('chain', [[t, Math.min(48, Math.floor(820 / t.length)), '#e8edf2']], 0.16, 0.05, x, 0.16, z); });
  K.flow('a', 0x5fb3ff, [[[-0.8, H + 0.23, Z - 0.08], [X, H + 0.23, Z - 0.08]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('b', 0xff8a3d, [[[-0.8, H + 0.23, Z + 0.08], [X, H + 0.23, Z + 0.08]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('ac', 0xffc233, [[[X, H + 0.12, Z - 0.08], [X, H + 0.02, Z - 0.08]], [[X, H + 0.12, Z + 0.08], [X, H + 0.02, Z + 0.08]]], { size: 0.012, gap: 0.03, speed: 0.4 });
  K.flow('dc', 0x7bd389, [[[X, H - 0.06, Z - D / 2 - 0.025], [X, 0.08, Z - D / 2 - 0.025]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  K.flow('chain', 0xffc233, [[[0.1, 0.12, 0.45], [1.1, 0.12, 0.45]]], { size: 0.012, gap: 0.05, speed: 0.45 });
  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z, null, o);
  C('busway', 'busway A / B · tap-offs', '#e8edf2', 0.45, H + 0.3, Z); C('shelf', '415/480 V AC → 48–54 V DC', '#7bd389', X + 0.45, H - 0.06, Z + D / 2);
  C('busbar', 'vertical busbar → 12 V', '#ffb07a', X, H / 2, Z - D / 2 - 0.04, { ry: Math.PI });
  K.pin('busway', [0.85, H + 0.34, Z]); K.pin('shelf', [X + 0.8, H - 0.02, Z + D / 2]); K.pin('busbar', [X - 0.1, H / 2 + 0.06, Z - D / 2 - 0.05]); C('chain', 'each stage loses 0.x–few %', '#ff8a3d', 0.6, 0.26, 0.45); K.pin('chain', [0.15, 0.3, 0.45]);
  K.cam('home', [0.6, 1.2, 2.2], [0.1, 0.4, 0.0], { k: 1.0 });
  K.cam('poster', [0.8, 1.1, 2.1], [0.1, 0.4, 0.0], { k: 1.0 });
  K.cam('busway', [0.5, 1.2, 1.4], [0, 0, 0], { k: 1.1 }); K.cam('shelf', [0.6, 0.7, 1.4], [0, 0, 0], { k: 1.3 });
  K.cam('busbar', [0.4, 0.8, -1.4], [0, 0, 0], { k: 1.4 }); K.cam('chain', [0.2, 0.8, 1.4], [0, 0, 0], { k: 1.1 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
