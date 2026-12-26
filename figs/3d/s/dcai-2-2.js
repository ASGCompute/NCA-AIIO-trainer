// DC-AI 2.2 · 800 VDC: the back row is today's AC chain (transformer, UPS, PDU, a rack whose power shelves need a heavy copper busbar at 54 V);
// the front row is 800 VDC: a solid-state transformer at the perimeter, one slim two-wire busway, racks with only DC/DC inside.
FIG3D.def('dcai-2-2', (K) => {
  const L = K.L, S = 0.13;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  K.rbox('floor', 3.0, 0.04, 1.6, 0.02, { color: 0x2a2d31, metalness: 0.2, roughness: 0.8 }, 0, 0.02, 0);
  const G = (x, z, s = S) => { const g = K.group(x, 0.04, z); g.scale.setScalar(s); return g; };
  const ZB = -0.35, ZF = 0.35;
  // back row: AC chain
  L.transformer('ac', 0, 0, 0, 1, G(-1.1, ZB, 0.11)); L.cabinets('ac', 0, 0, 0, 3, 'ups', { w: 0.6, h: 2.0, d: 0.8 }, G(-0.6, ZB)); L.cabinets('ac', 0, 0, 0, 1, 'swg', { w: 0.6, h: 2.0, d: 0.7 }, G(-0.2, ZB));
  L.rack('cu', 0, 0, 0, { fill: 'gpu', n: 4, frame: 'black' }, G(0.25, ZB));
  for (const y of [0.24, 0.07]) K.rbox('cu', 0.075, 0.025, 0.012, 0.003, { color: 0x2a2d31 }, 0.25, y, ZB + 0.08);
  // heavy copper bars next to the rack
  for (let i = 0; i < 5; i++) K.rbox('cu', 0.035, 0.012, 0.32, 0.003, { color: 0xc9783a, metalness: 0.9, roughness: 0.28 }, 0.5, 0.05 + i * 0.014, ZB);
  K.tube('ac', [[-1.1, 0.2, ZB], [-1.1, 0.33, ZB], [0.25, 0.33, ZB], [0.25, 0.3, ZB]], 0.006, { color: 0x111111 }, null, { straight: true });
  // front row: 800 VDC
  { const g = G(-1.0, ZF, 0.12); K.rbox('sst', 1.6, 1.8, 1.2, 0.08, { color: 0xe4e6e3, metalness: 0.3, roughness: 0.4 }, 0, 0.9, 0, g); for (let i = 0; i < 8; i++) K.box('sst', 0.04, 1.0, 0.06, { color: 0x3a3f46 }, 0.81, 0.9, -0.42 + i * 0.12, g); L.card('sst', [['SST', 60, '#ffc233']], 0.6, 0.25, 0, 1.2, 0.61, g); K.rbox('sst', 1.7, 0.1, 1.3, 0.04, { color: 0x3a3d41 }, 0, 1.85, 0, g); }
  K.rbox('dc', 1.4, 0.02, 0.03, 0.006, { color: 0xc0c5cc, metalness: 0.8, roughness: 0.3 }, -0.15, 0.34, ZF); for (const dz of [-0.006, 0.006]) K.cyl('dc', 0.003, 1.4, { color: dz < 0 ? 0xe0453a : 0x111111 }, -0.15, 0.352, ZF + dz, null, 'x', null, 6);
  for (let i = 0; i < 3; i++) { const x = 0.05 + i * 0.09; L.rack('rack', 0, 0, 0, { fill: 'gpu', n: 5, frame: 'black' }, G(x, ZF)); K.tube('rack', [[x, 0.34, ZF], [x, 0.29, ZF]], 0.004, { color: 0xe0453a }, null, { straight: true }); }
  K.flow('ac', 0xffc233, [[[-1.2, 0.36, ZB], [0.25, 0.36, ZB]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  K.flow('cu', 0xffb07a, [[[0.5, 0.15, ZB - 0.15], [0.5, 0.15, ZB + 0.15]]], { size: 0.012, gap: 0.04, speed: 0.3 });
  K.flow('sst', 0xffc233, [[[-1.45, 0.15, ZF], [-1.1, 0.15, ZF]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  K.flow('dc', 0x7bd389, [[[-0.85, 0.37, ZF], [0.55, 0.37, ZF]]], { size: 0.016, gap: 0.05, speed: 0.55 });
  K.flow('rack', 0x7bd389, [[0, 1, 2].map((i) => [0.05 + i * 0.09, 0.33, ZF + 0.03])], { size: 0.012, gap: 0.04, speed: 0.3 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('ac', 'AC: transformer → UPS → PDU → shelves', '#e8edf2', -0.55, 0.45, ZB); C('cu', '54 V · heavy copper', '#ffb07a', 0.5, 0.28, ZB + 0.08);
  C('sst', 'SST at the perimeter', '#ffc233', -1.0, 0.33, ZF); C('dc', '800 VDC · 2 wires', '#7bd389', -0.35, 0.45, ZF); C('rack', 'only DC/DC in the rack', '#7bd389', 0.15, 0.45, ZF + 0.08);
  K.pin('ac', [-1.1, 0.5, ZB]); K.pin('cu', [0.75, 0.32, ZB + 0.08]); K.pin('sst', [-1.3, 0.38, ZF]); K.pin('dc', [-0.6, 0.5, ZF]); K.pin('rack', [0.45, 0.5, ZF + 0.08]);
  K.cam('home', [0.1, 1.4, 2.4], [-0.25, 0.15, 0.0], { k: 1.0 });
  K.cam('poster', [0.4, 1.3, 2.3], [-0.25, 0.15, 0.0], { k: 1.0 });
  for (const k of ['ac', 'cu', 'sst', 'dc', 'rack']) K.cam(k, [0.2, 0.8, 1.4], [0, 0, 0], { k: k === 'cu' ? 1.8 : 1.2 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
