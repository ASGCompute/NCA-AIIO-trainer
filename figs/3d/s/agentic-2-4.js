// ASG-AF 2.4 · Practice: the path phone (AI tutor screen) → assistant → ASG Academy MCP server (tools list) → lesson/quiz cards,
// and a side plinth showing the same plug reaching a GPU cloud and a payment service.
FIG3D.def('agentic-2-4', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const S = { app: [-1.5, 0.0], assistant: [-0.5, -0.3], server: [0.55, 0.0], tools: [1.5, -0.3] };
  L.plinth(...S.app, 0.36, P, 0xff8a3d); L.plinth(...S.assistant, 0.36, P, 0xb48cff); L.plinth(...S.server, 0.4, P, 0x5fb3ff); L.plinth(...S.tools, 0.4, P, 0x7bd389);
  // phone
  { const [x, z] = S.app; const g = K.group(x, P, z); g.rotation.x = 0; g.rotation.y = 0.2;
    K.rbox('app', 0.17, 0.34, 0.016, 0.02, { color: 0x1b1d20, metalness: 0.6, roughness: 0.3 }, 0, 0.2, 0, g);
    const t = K.tex((c, W, H) => { c.fillStyle = '#0d1014'; c.fillRect(0, 0, W, H); c.fillStyle = '#e8edf2'; c.font = F(800, 26); c.fillText('AI tutor', 20, 50); ['Claude', 'ChatGPT', 'Gemini', 'Grok'].forEach((b, i) => { L.rr(c, 20, 80 + i * 70, W - 40, 54, 14, i ? '#1e2630' : '#ff6a13'); c.fillStyle = '#fff'; c.font = F(700, 24); c.fillText(b, 40, 116 + i * 70); }); }, 256, 512);
    K.box('app', 0.15, 0.31, 0.002, K.mat({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.35, emissiveMap: t }, 'app', { map: t }), 0, 0.2, 0.009, g); }
  // assistant
  { const [x, z] = S.assistant; L.agent('assistant', x, P, z, null, 0x6a35e8, 0.08); L.card('assistant', [['"teach me"', 44, '#e8edf2']], 0.24, 0.06, x, P + 0.38, z); }
  // server with a tools list screen
  { const [x, z] = S.server; L.service('server', 'ASG Academy MCP', 0x5fb3ff, x, P, z, null, { w: 0.3, h: 0.18, d: 0.24 });
    L.screen('server', (c, W, H) => { c.fillStyle = '#5fb3ff'; c.font = F(800, 26); c.fillText('tools/list', 20, 40); c.fillStyle = '#e8edf2'; c.font = F(600, 22); ['start_learning', 'get_lesson', 'get_quiz', 'check_answer', 'get_progress'].forEach((l, i) => c.fillText('• ' + l, 20, 80 + i * 32)); }, 0.26, 0.2, x + 0.25, P, z + 0.1, null, { ry: -0.5, stand: 0.06 }); }
  // tools: lesson card + quiz card
  { const [x, z] = S.tools;
    L.doc('tools', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = F(800, 24); c.fillText('LESSON 2.1', 16, 36); c.fillStyle = '#9aa0a7'; for (let i = 0; i < 6; i++) c.fillRect(16, 60 + i * 24, W - 32 - (i % 3) * 30, 9); }, 0.17, 0.21, x - 0.12, P, z, null, { ry: 0.2 });
    L.screen('tools', (c, W, H) => { c.fillStyle = '#e8edf2'; c.font = F(700, 24); c.fillText('Q: What is a host?', 20, 40); ['A  the app with the model', 'B  a cable', 'C  a GPU'].forEach((l, i) => { L.rr(c, 20, 60 + i * 56, W - 40, 44, 10, i ? '#1e2630' : '#2f9e5b'); c.fillStyle = '#fff'; c.font = F(600, 20); c.fillText(l, 36, 89 + i * 56); }); }, 0.24, 0.2, x + 0.14, P, z + 0.05, null, { ry: -0.3, stand: 0.06 }); }
  const pts = Object.values(S).map(([x, z]) => [x, P + 0.45, z]);
  K.flow('path', 0xff8a3d, [pts.slice(0, 3)], { size: 0.016, gap: 0.07, speed: 0.4 });
  K.flow('list', 0x5fb3ff, [[[S.server[0] - 0.1, P + 0.3, S.server[1]], [S.assistant[0] + 0.1, P + 0.35, S.assistant[1]]]], { size: 0.012, gap: 0.04, speed: 0.35 });
  K.flow('call', 0x7bd389, [[[S.assistant[0] + 0.1, P + 0.25, S.assistant[1] + 0.05], [S.server[0], P + 0.25, S.server[1] + 0.1], [S.tools[0] - 0.1, P + 0.25, S.tools[1] + 0.05]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  // anywhere: same plug to a GPU cloud and a payment service
  const WX = 0.0, WZ = 0.8; L.plinth(WX, WZ, 0.5, P, 0x9aa4b2);
  L.agent('anywhere', WX - 0.25, P, WZ, null, 0x6a35e8, 0.05);
  L.service('anywhere', 'GPU cloud', 0xffc233, WX + 0.15, P, WZ - 0.15, null, { w: 0.2, h: 0.12, d: 0.16 }); L.service('anywhere', 'payments', 0x7bd389, WX + 0.2, P, WZ + 0.18, null, { w: 0.2, h: 0.12, d: 0.16 });
  K.pin('app', [S.app[0] - 0.25, P + 0.45, S.app[1]]); K.pin('assistant', [S.assistant[0] - 0.25, P + 0.3, S.assistant[1]]); K.pin('server', [S.server[0] - 0.25, P + 0.4, S.server[1]]);
  K.pin('tools', [S.tools[0] + 0.25, P + 0.4, S.tools[1]]); K.pin('anywhere', [WX - 0.45, P + 0.3, WZ]);
  K.cam('home', [0.0, 2.3, 3.5], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('poster', [0.3, 2.2, 3.4], [0.0, 0.2, 0.1], { k: 1.0 });
  for (const id of ['app', 'assistant', 'server', 'tools']) K.cam(id, [S[id][0] * 0.7, 1.0, S[id][1] + 1.5], [S[id][0], 0.22, S[id][1]], { k: id === 'assistant' ? 2.4 : 1.8 });
  K.cam('anywhere', [WX, 1.0, WZ + 1.4], [WX, 0.15, WZ], { k: 1.6 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
