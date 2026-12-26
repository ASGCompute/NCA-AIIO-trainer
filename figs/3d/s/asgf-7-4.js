// ASG-CF 7.4 · First meeting and getting started: five plinths along a path (discovery table with question cards, Optify screen,
// a folder of notes handed to the team, a laptop with a video call, a written proposal) and in front a "price now?" plinth with a public benchmark card.
FIG3D.def('asgf-7-4', (K) => {
  const L = K.L, THREE = K.THREE, rr = L.rr;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const ids = ['discovery', 'optify', 'handoff', 'call', 'proposal'], cols = [0xffc233, 0xffc233, 0x5fb3ff, 0x5fb3ff, 0x7bd389];
  const S = ids.map((id, i) => [-1.7 + i * 0.85, -0.25 + (i % 2 ? -0.25 : 0.1)]);
  S.forEach(([x, z], i) => L.plinth(x, z, 0.38, P, cols[i]));
  const person = (part, x, z, ry, shirt, skin) => { const G = K.group(x, P, z); G.rotation.y = ry; K.cyl(part, 0.04, 0.24, { color: shirt, roughness: 0.6 }, 0, 0.12, 0, G, null, 0.05, 18); const h = new THREE.Mesh(new THREE.SphereGeometry(0.035, 18, 14), K.mat({ color: skin, roughness: 0.6 }, part)); h.position.set(0, 0.29, 0); h.userData.part = part; G.add(h); };
  const screenTex = (draw) => K.tex((c, W, H) => { c.fillStyle = '#0d1014'; c.fillRect(0, 0, W, H); draw(c, W, H); }, 384, 260);
  const F = (w, sz) => `${w} ${sz}px Inter, Arial, sans-serif`;

  // 1 · discovery: a small table, two people, question cards
  { const [x, z] = S[0];
    K.cyl('discovery', 0.16, 0.02, { color: 0xd9dcd8, roughness: 0.6 }, x, P + 0.2, z, null, null, null, 32); K.cyl('discovery', 0.015, 0.2, 'steel', x, P + 0.1, z, null, null, null, 10);
    person('discovery', x - 0.24, z, Math.PI / 2, 0x2f6fbf, 0xe0b48f); person('discovery', x + 0.24, z, -Math.PI / 2, 0x3a3f46, 0xb07a52);
    ['task?', 'model?', 'GPUs?', 'when?'].forEach((q, i) => { const a = i / 4 * Math.PI * 2 + 0.4; L.card('discovery', [[q, 64, '#ffc233']], 0.14, 0.06, x + Math.cos(a) * 0.12, P + 0.5 + (i % 2) * 0.06, z + Math.sin(a) * 0.12, null, { ry: -a + Math.PI / 2 }); }); }
  // 2 · Optify screen
  { const [x, z] = S[1], G = K.group(x, P, z);
    const t = screenTex((c, W, H) => { c.fillStyle = '#ffc233'; c.font = F(800, 40); c.fillText('Optify', 20, 50); c.fillStyle = '#9aa4b2'; c.font = F(600, 26); c.fillText('model → VRAM → GPUs', 20, 96); c.fillStyle = '#5fb3ff'; c.font = F(800, 44); c.fillText('≈ 2 × GPU', 20, 170); c.fillStyle = '#7bd389'; c.font = F(700, 28); c.fillText('estimate', 20, 220); });
    K.cyl('optify', 0.012, 0.25, 'steel', 0, 0.125, 0, G, null, null, 8);
    K.box('optify', 0.42, 0.28, 0.014, K.mat({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.35, emissiveMap: t }, 'optify', { map: t }), 0, 0.39, 0, G); }
  // 3 · hand-off: a folder of notes going to the team
  { const [x, z] = S[2], G = K.group(x, P, z); G.rotation.y = 0.3;
    const notes = K.tex((c, W, H) => { c.fillStyle = '#f5f3ec'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a2d31'; c.font = F(800, 30); c.fillText('NOTES', 20, 44); c.font = F(600, 22); ['inference', 'model: open 70B', '~16 GPUs', '12 months', 'start: Q2'].forEach((l, i) => c.fillText('• ' + l, 20, 84 + i * 34)); }, 256, 280);
    K.box('handoff', 0.2, 0.012, 0.24, K.mat({ color: 0xd9b26a, roughness: 0.7 }, 'handoff'), 0, 0.006, 0, G);
    const pg = K.box('handoff', 0.18, 0.004, 0.22, K.mat({ color: 0xffffff, roughness: 0.7 }, 'handoff', { map: notes }), 0, 0.016, 0, G); pg.rotation.x = 0;
    person('handoff', 0.2, -0.2, -0.6, 0xff6a13, 0xf0cfae); person('handoff', 0.05, -0.28, -0.3, 0x2f6fbf, 0xe0b48f);
    L.card('handoff', [['team', 60, '#5fb3ff']], 0.14, 0.06, 0.14, 0.42, -0.24, G); }
  // 4 · short call on a laptop
  { const [x, z] = S[3], G = K.group(x, P, z); G.rotation.y = -0.2;
    const bm = K.mat({ color: 0x9aa0a7, metalness: 0.8, roughness: 0.3 }, 'call');
    K.rbox('call', 0.3, 0.012, 0.2, 0.004, bm, 0, 0.006, 0.05, G);
    const t = screenTex((c, W, H) => { for (let i = 0; i < 4; i++) { const xx = 14 + (i % 2) * (W / 2), yy = 14 + Math.floor(i / 2) * (H / 2 - 10); rr(c, xx, yy, W / 2 - 24, H / 2 - 30, 12, '#1e2630'); c.fillStyle = ['#e0b48f', '#b07a52', '#f0cfae', '#e0b48f'][i]; c.beginPath(); c.arc(xx + (W / 2 - 24) / 2, yy + 44, 24, 0, 7); c.fill(); } c.fillStyle = '#7bd389'; c.font = F(700, 22); c.fillText('asgcompute.com', 16, H - 12); });
    const lid = K.group(0, 0.012, -0.05, G); lid.rotation.x = -0.25;
    K.box('call', 0.3, 0.2, 0.006, [bm, bm, bm, bm, K.mat({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.35, emissiveMap: t }, 'call', { map: t }), bm], 0, 0.1, 0, lid); }
  // 5 · written proposal
  { const [x, z] = S[4], G = K.group(x, P, z); G.rotation.y = -0.3;
    const doc = K.tex((c, W, H) => { c.fillStyle = '#f5f3ec'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a2d31'; c.font = F(800, 32); c.fillText('PROPOSAL', 22, 52); c.fillStyle = '#9aa0a7'; for (let i = 0; i < 7; i++) c.fillRect(22, 84 + i * 28, W - 44 - (i % 3) * 40, 10); c.fillStyle = '#ff6a13'; c.beginPath(); c.arc(W - 60, H - 60, 34, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = F(800, 30); c.textAlign = 'center'; c.fillText('✓', W - 60, H - 50); }, 256, 340);
    const st = K.group(0, 0, 0, G); st.rotation.x = -0.35;
    K.box('proposal', 0.24, 0.32, 0.006, K.mat({ color: 0xffffff, roughness: 0.7 }, 'proposal', { map: doc }), 0, 0.2, 0, st);
    K.box('proposal', 0.26, 0.012, 0.12, { color: 0x3a3f46, metalness: 0.5, roughness: 0.4 }, 0, 0.006, 0.02, G); }
  K.flow('path', 0xff8a3d, [S.map(([x, z], i) => [x, P + 0.36, z])], { size: 0.016, gap: 0.07, speed: 0.35 });

  // ---------- "price now?" ----------
  const QX = 0.0, QZ = 0.95;
  L.plinth(QX, QZ, 0.5, P, 0xe0453a);
  person('pressure', QX - 0.25, QZ, 0.9, 0x3a3f46, 0xb07a52);
  L.card('pressure', [['price now?', 60, '#ff7a6a']], 0.26, 0.08, QX - 0.25, P + 0.42, QZ);
  L.card('pressure', [['public benchmark', 42, '#9aa4b2'], ['median $/GPU-h', 50, '#e8edf2']], 0.34, 0.13, QX + 0.15, P + 0.35, QZ - 0.05, null, { ry: -0.3 });
  L.card('pressure', [['exact offer → team', 44, '#7bd389']], 0.36, 0.07, QX + 0.15, P + 0.15, QZ + 0.08, null, { ry: -0.3 });

  const pinY = [0.78, 0.72, 0.55, 0.45, 0.55];
  S.forEach(([x, z], i) => K.pin(ids[i], [x, P + pinY[i], z]));
  K.pin('pressure', [QX, P + 0.62, QZ]);
  K.cam('home', [0.0, 2.6, 4.0], [0.0, 0.3, 0.2], { k: 1.0 });
  K.cam('poster', [0.3, 3.6, 3.0], [0.0, 0.3, 0.2], { k: 0.98 });
  S.forEach(([x, z], i) => K.cam(ids[i], [x * 0.6 + 0.1, 1.1, z + 1.5], [x, 0.3, z], { k: 2.0 }));
  K.cam('pressure', [0.4, 1.0, 2.3], [QX, 0.3, QZ], { k: 1.6 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
