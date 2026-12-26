// ASG-AF 1.2 · The agent loop: an agent orb in the centre, four stations on a ring (goal, plan, action, observation) with a flow
// running round, and a "limit" gauge with a stop sign at the side.
FIG3D.def('agentic-1-2', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05, R = 0.85;
  L.plinth(0, 0, 1.15, P, 0xb48cff);
  L.agent('loop', 0, P, 0, null, 0x6a35e8, 0.11);
  const st = [['goal', 0xffc233, Math.PI / 2], ['plan', 0x5fb3ff, 0], ['act', 0xff8a3d, -Math.PI / 2], ['observe', 0x7bd389, Math.PI]];
  const pos = {};
  st.forEach(([id, col, a]) => { const x = Math.cos(a) * R, z = -Math.sin(a) * R; pos[id] = [x, z]; K.cyl(id, 0.16, 0.03, { color: 0x1d2228, roughness: 0.6 }, x, P + 0.015, z, null, null, null, 40);
    const m = K.mat({ color: col, emissive: col, emissiveIntensity: 0.35 }, id); m.userData.keep = true; K.cyl(id, 0.165, 0.01, m, x, P + 0.032, z, null, null, null, 40); });
  // goal: a flag + card
  { const [x, z] = pos.goal; K.cyl('goal', 0.006, 0.3, 'steel', x, P + 0.18, z, null, null, null, 8); K.box('goal', 0.12, 0.07, 0.004, { color: 0xffc233, roughness: 0.5 }, x + 0.06, P + 0.29, z);
    L.card('goal', [['GPU × 2 h + train', 40, '#ffc233']], 0.34, 0.07, x, P + 0.42, z); }
  // plan: a checklist doc
  { const [x, z] = pos.plan; L.doc('plan', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = F(800, 26); c.fillText('PLAN', 16, 36); c.font = F(600, 20); ['1 check prices', '2 pick offer', '3 pay', '4 start job'].forEach((l, i) => c.fillText(l, 16, 76 + i * 34)); }, 0.18, 0.22, x, P + 0.03, z, null, { ry: -Math.PI / 2 + 0.3 }); }
  // act: a server with a lit button
  { const [x, z] = pos.act; L.service('act', 'call tool', 0xff8a3d, x, P + 0.03, z, null, { w: 0.24, h: 0.14, d: 0.2 }); }
  // observe: a log screen
  { const [x, z] = pos.observe; L.screen('observe', (c, W, H) => { c.font = F(600, 24); [['$ check_prices', '#9aa4b2'], ['H100 $2.9/h ✓', '#7bd389'], ['$ start_job', '#9aa4b2'], ['error: quota', '#ff7a6a'], ['retry… ok ✓', '#7bd389']].forEach(([l, col], i) => { c.fillStyle = col; c.fillText(l, 20, 40 + i * 40); }); }, 0.26, 0.2, x, P + 0.03, z, null, { ry: Math.PI / 2 - 0.3, stand: 0.08 }); }
  // loop flow around the ring (goal → plan → act → observe → goal)
  const ring = []; for (let i = 0; i <= 48; i++) { const a = Math.PI / 2 - (i / 48) * Math.PI * 2; ring.push([Math.cos(a) * (R - 0.02), P + 0.1, -Math.sin(a) * (R - 0.02)]); }
  K.flow('loop', 0xffc233, [ring], { size: 0.018, gap: 0.08, speed: 0.4 });
  // limit: a gauge + stop sign beside the ring
  { const x = 1.55, z = 0.55; L.plinth(x, z, 0.32, P, 0xe0453a);
    K.cyl('limit', 0.008, 0.36, 'steel', x - 0.08, P + 0.18, z, null, null, null, 8);
    const g = K.group(x - 0.08, P + 0.4, z); const oct = new K.THREE.Mesh(new K.THREE.CylinderGeometry(0.08, 0.08, 0.01, 8), K.mat({ color: 0xe0453a, roughness: 0.5 }, 'limit')); oct.rotation.x = Math.PI / 2; oct.rotation.y = Math.PI / 8; oct.userData.part = 'limit'; g.add(oct);
    L.card('limit', [['STOP', 60, '#ffffff']], 0.11, 0.04, 0, 0, 0.007, g, { bg: '#e0453a', edge: '#e0453a' });
    L.card('limit', [['budget $5', 44, '#e8edf2'], ['steps ≤ 20', 40, '#9aa4b2']], 0.26, 0.13, x + 0.12, P + 0.2, z + 0.05, null, { ry: -0.4 }); }
  K.pin('goal', [pos.goal[0] - 0.25, P + 0.4, pos.goal[1]]); K.pin('plan', [pos.plan[0] + 0.05, P + 0.4, pos.plan[1]]);
  K.pin('act', [pos.act[0] - 0.2, P + 0.35, pos.act[1]]); K.pin('observe', [pos.observe[0], P + 0.42, pos.observe[1]]); K.pin('limit', [1.55, P + 0.62, 0.55]);
  K.cam('home', [0.3, 2.6, 3.4], [0.15, 0.2, 0.1], { k: 1.0 });
  K.cam('poster', [0.4, 2.6, 3.3], [0.15, 0.2, 0.1], { k: 1.0 });
  for (const id of ['goal', 'plan', 'act', 'observe']) { const [x, z] = pos[id]; K.cam(id, [x * 1.6, 1.0, z * 1.6 + 0.6], [x, 0.25, z], { k: 2.8 }); }
  K.cam('limit', [1.2, 1.0, 2.0], [1.5, 0.25, 0.55], { k: 1.8 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
