// ASG-AF 1.1 · Model, chatbot, agent: three plinths (a model chip predicting the next word, a person with a chat screen,
// an agent orb with a ring of tool tiles) and a "world" plinth where the agent's actions land (order, email, running job).
FIG3D.def('agentic-1-1', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const S = { llm: [-1.5, -0.1], chatbot: [-0.5, -0.35], agent: [0.55, -0.1], world: [1.55, 0.35] };
  L.plinth(...S.llm, 0.38, P, 0x9aa4b2); L.plinth(...S.chatbot, 0.38, P, 0x5fb3ff); L.plinth(...S.agent, 0.48, P, 0xb48cff); L.plinth(...S.world, 0.4, P, 0x7bd389);
  // model: a chip with "the cat sat on the ___" → "mat"
  { const [x, z] = S.llm; L.gpuPkg('llm', x, P, z, 2.6, { dies: 1, hbm: 0 });
    L.card('llm', [['the cat sat on the …', 34, '#9aa4b2'], ['→ mat', 52, '#e8edf2']], 0.4, 0.14, x, P + 0.3, z); }
  // chatbot: a person and a chat screen with bubbles
  { const [x, z] = S.chatbot; L.person('chatbot', x - 0.18, P, z + 0.05, 0.6, 0x3a3f46, 0xb07a52);
    L.screen('chatbot', (c, W, H) => { L.rr(c, 20, 20, 300, 60, 18, '#2a3240'); c.fillStyle = '#e8edf2'; c.font = F(600, 26); c.fillText('What is a GPU?', 40, 60);
      L.rr(c, 170, 100, 320, 110, 18, '#1f5c99'); c.fillStyle = '#fff'; c.font = F(600, 24); c.fillText('A chip that does many', 190, 140); c.fillText('maths ops in parallel…', 190, 176); }, 0.42, 0.28, x + 0.12, P, z, null, { ry: -0.3, stand: 0.1 }); }
  // agent: orb + ring of tool tiles
  const [ax, az] = S.agent; L.agent('agent', ax, P, az, null, 0x6a35e8, 0.09);
  const tools = [['search', '#5fb3ff'], ['code', '#ffc233'], ['mail', '#e8edf2'], ['DB', '#7bd389'], ['pay', '#ff8a3d']];
  const TP = tools.map(([t, col], i) => { const a = Math.PI * (0.15 + i * 0.175) + Math.PI; const x = ax + Math.cos(a) * 0.36, z = az - Math.sin(a) * 0.3 + 0.05;
    L.card('tools', [[t, 60, col]], 0.15, 0.075, x, P + 0.1, z, null, { ry: -(x - ax) * 1.2 }); return [x, P + 0.12, z]; });
  K.flow('call', 0xb48cff, TP.map((p) => [[ax, P + 0.24, az], p]), { size: 0.012, gap: 0.05, speed: 0.4 });
  // world: an order box, an envelope, a running job screen
  { const [x, z] = S.world;
    K.rbox('world', 0.16, 0.12, 0.16, 0.01, { color: 0xc9a46a, roughness: 0.8 }, x - 0.15, P + 0.06, z + 0.05);
    K.box('world', 0.17, 0.02, 0.03, { color: 0x8a6a3a, roughness: 0.8 }, x - 0.15, P + 0.12, z + 0.05);
    K.box('world', 0.16, 0.004, 0.11, { color: 0xf5f3ec, roughness: 0.7 }, x + 0.08, P + 0.005, z + 0.18);
    L.screen('world', (c, W, H) => { c.fillStyle = '#7bd389'; c.font = F(800, 34); c.fillText('job: running ✓', 24, 60); c.fillStyle = '#9aa4b2'; c.font = F(600, 24); ['epoch 1/3', 'loss 1.82', 'GPU 98 %'].forEach((l, i) => c.fillText(l, 24, 110 + i * 36)); }, 0.26, 0.17, x + 0.12, P, z - 0.1, null, { ry: -0.4, stand: 0.08 }); }
  K.flow('chat', 0x5fb3ff, [[[S.chatbot[0] - 0.15, P + 0.3, S.chatbot[1] + 0.05], [S.chatbot[0] + 0.05, P + 0.32, S.chatbot[1]]]], { size: 0.012, gap: 0.04, speed: 0.3 });
  K.flow('act', 0x7bd389, [[[ax + 0.1, P + 0.25, az], [S.world[0] - 0.3, P + 0.25, S.world[1] - 0.1], [S.world[0] - 0.15, P + 0.18, S.world[1] + 0.05]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.pin('llm', [S.llm[0] - 0.25, P + 0.45, S.llm[1]]); K.pin('chatbot', [S.chatbot[0] - 0.2, P + 0.45, S.chatbot[1]]);
  K.pin('agent', [ax + 0.2, P + 0.34, az]); K.pin('tools', [ax - 0.4, P + 0.25, az + 0.15]); K.pin('world', [S.world[0] + 0.1, P + 0.45, S.world[1] - 0.1]);
  K.cam('home', [0.0, 2.4, 3.8], [0.0, 0.25, 0.0], { k: 1.0 });
  K.cam('poster', [0.3, 2.3, 3.6], [0.0, 0.25, 0.0], { k: 1.0 });
  for (const id of ['llm', 'chatbot', 'world']) K.cam(id, [S[id][0] * 0.7, 1.0, S[id][1] + 1.5], [S[id][0], 0.25, S[id][1]], { k: 1.8 });
  K.cam('agent', [ax * 0.6, 1.1, az + 1.6], [ax, 0.25, az], { k: 5.5 });
  K.cam('tools', [ax * 0.6, 1.2, az + 1.5], [ax, 0.2, az], { k: 1.3 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
