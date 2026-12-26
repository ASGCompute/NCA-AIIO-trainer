// ASG-AF 9.3 · Practicum: a night-to-morning timeline of six plinths: task (moon + 200 requests table), ASG Pay top-up link, Agent Cloud
// (inference + sandbox), a per-call 402 loop with receipts, a budget gauge with an approval hand, and the morning check (sun + log).
FIG3D.def('agentic-9-3', (K) => {
  const L = K.L, F = L.F, THREE = K.THREE;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const S = [[-1.5, -0.35], [-0.75, -0.55], [0.0, -0.35], [0.75, -0.55], [1.5, -0.35], [0.0, 0.55]], cols = [0x3a4a7a, 0x2775ca, 0xff6a13, 0xffc233, 0x7bd389, 0xffd27a];
  S.forEach(([x, z], i) => L.plinth(x, z, i === 5 ? 0.42 : 0.3, P, cols[i]));
  { const [x, z] = S[0]; const moon = new THREE.Mesh(new THREE.SphereGeometry(0.06, 24, 16), K.mat({ color: 0xe8e4d0, emissive: 0x555040, roughness: 0.8 }, 'task')); moon.material.userData.keep = true; moon.position.set(x - 0.12, P + 0.32, z); moon.userData.part = 'task'; K.scene.add(moon);
    L.doc('task', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = F(800, 22); c.fillText('200 req / night', 10, 30); c.strokeStyle = '#9aa4b2'; for (let r = 0; r < 6; r++) for (let k = 0; k < 3; k++) c.strokeRect(10 + k * 44, 50 + r * 24, 44, 24); }, 0.15, 0.19, x + 0.05, P, z, null, { ry: 0.2 }); }
  { const [x, z] = S[1]; L.screen('topup', (c, W, H) => { c.fillStyle = '#e8edf2'; c.font = F(800, 24); c.fillText('ASG Pay', 16, 36); L.rr(c, 16, 56, W - 32, 40, 10, '#2775ca'); c.fillStyle = '#fff'; c.font = F(700, 20); c.fillText('fund link', 28, 84); }, 0.2, 0.14, x, P, z, null, { stand: 0.06, W: 260, H: 180 }); }
  { const [x, z] = S[2]; L.service('work', 'Inference', 0xff6a13, x - 0.1, P, z, null, { w: 0.18, h: 0.12, d: 0.16 }); L.service('work', 'Sandbox', 0x5fb3ff, x + 0.12, P, z + 0.05, null, { w: 0.18, h: 0.1, d: 0.16 }); }
  { const [x, z] = S[3]; const pts = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2; pts.push([x + Math.cos(a) * 0.18, P + 0.1, z + Math.sin(a) * 0.12]); } K.tube('paycall', pts, 0.005, { color: 0xffc233, roughness: 0.4 });
    ['402', 'quote', 'pay', 'receipt'].forEach((t, i) => { const a = i / 4 * Math.PI * 2 + 0.4; L.card('paycall', [[t, 34, '#ffc233']], 0.14, 0.05, x + Math.cos(a) * 0.2, P + 0.16, z + Math.sin(a) * 0.13); }); }
  { const [x, z] = S[4]; const g = K.group(x, P, z); K.rbox('limits', 0.24, 0.05, 0.05, 0.01, { color: 0x2a3440 }, 0, 0.18, 0, g); K.rbox('limits', 0.15, 0.04, 0.052, 0.01, { color: 0x7bd389, emissive: 0x1a3a1a }, -0.04, 0.18, 0, g); K.cyl('limits', 0.006, 0.16, 'steel', 0, 0.08, 0, g, null, null, 8);
    L.card('limits', [['$5 / night · $0.05 / step', 22, '#7bd389']], 0.32, 0.05, 0, 0.26, 0, g); L.person('limits', x + 0.16, P, z + 0.06, -0.5, 0x2f6fbf, 0xe0b48f, null, 0.6); }
  { const [x, z] = S[5]; const sun = new THREE.Mesh(new THREE.SphereGeometry(0.07, 24, 16), K.mat({ color: 0xffc233, emissive: 0xaa6a00, roughness: 0.5 }, 'morning')); sun.material.userData.keep = true; sun.position.set(x - 0.22, P + 0.3, z); sun.userData.part = 'morning'; K.scene.add(sun);
    L.doc('morning', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = F(800, 22); c.fillText('Morning check', 10, 30); c.font = F(600, 16); ['200 receipts ✓', 'spent $3.10', 'no approvals', 'log OK'].forEach((l, i) => c.fillText(l, 10, 62 + i * 26)); }, 0.17, 0.21, x + 0.05, P, z, null, {});
    L.card('morning', [['one diagram + 5–7 sentences', 24, '#ffd27a']], 0.42, 0.05, x, P + 0.05, z + 0.38, null, { rx: -1.0 }); }
  const fl = (id, a, b, col) => K.flow(id, col, [[[S[a][0], P + 0.22, S[a][1]], [S[b][0], P + 0.22, S[b][1]]]], { size: 0.014, gap: 0.055, speed: 0.4 });
  fl('f1', 1, 2, 0x2775ca); fl('f2', 2, 3, 0xff6a13); fl('f3', 3, 4, 0xffc233); K.flow('f4', 0x7bd389, [[[S[4][0], P + 0.15, S[4][1] + 0.2], [S[5][0] + 0.3, P + 0.15, S[5][1]]]], { size: 0.014, gap: 0.055, speed: 0.4 });
  const ids = ['task', 'topup', 'work', 'paycall', 'limits', 'morning'];
  ids.forEach((id, i) => K.pin(id, [S[i][0], P + 0.38, S[i][1]]));
  K.cam('home', [0.0, 2.2, 3.1], [0.0, 0.15, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 2.1, 3.0], [0.0, 0.15, 0.0], { k: 1.0 });
  ids.forEach((id, i) => K.cam(id, [S[i][0] * 0.8, 0.9, S[i][1] + 1.3], [S[i][0], 0.18, S[i][1]], { k: 2.8 }));
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
