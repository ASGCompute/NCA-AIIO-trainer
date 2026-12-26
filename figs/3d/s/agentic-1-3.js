// ASG-AF 1.3 · Tools, memory, context: model orb writes a call card → host program box → tool function box → result back;
// a context window as a stack of token bricks with a size limit, and a memory database.
FIG3D.def('agentic-1-3', (K) => {
  const L = K.L, F = L.F;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const M = [-1.3, -0.2], H = [0.0, -0.45], T = [1.3, -0.2], C = [-0.55, 0.75], D = [0.75, 0.75];
  L.plinth(...M, 0.4, P, 0xb48cff); L.plinth(...H, 0.4, P, 0x5fb3ff); L.plinth(...T, 0.4, P, 0xffc233); L.plinth(...C, 0.42, P, 0xff8a3d); L.plinth(...D, 0.36, P, 0x7bd389);
  L.agent('model', M[0], P, M[1], null, 0x6a35e8, 0.09);
  L.card('model', [['call get_weather', 36, '#b48cff'], ['(city = Moscow)', 34, '#e8edf2']], 0.38, 0.12, M[0], P + 0.46, M[1]);
  L.service('host', 'host', 0x5fb3ff, H[0], P, H[1], null, { w: 0.34, h: 0.22 });
  L.screen('tool', (c, W, H) => { c.font = F(700, 30); c.fillStyle = '#ffc233'; c.fillText('get_weather(city)', 20, 50); c.fillStyle = '#9aa4b2'; c.font = F(600, 22); c.fillText('"Current weather', 20, 92); c.fillText(' for a city"', 20, 120); c.fillStyle = '#7bd389'; c.font = F(800, 30); c.fillText('→ −3 °C, snow', 20, 180); }, 0.32, 0.2, T[0], P, T[1], null, { ry: -0.3, stand: 0.1 });
  K.flow('req', 0xb48cff, [[[M[0] + 0.15, P + 0.3, M[1]], [H[0] - 0.2, P + 0.3, H[1]]], [[H[0] + 0.2, P + 0.25, H[1]], [T[0] - 0.2, P + 0.25, T[1]]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.flow('res', 0x7bd389, [[[T[0] - 0.2, P + 0.12, T[1] + 0.1], [H[0], P + 0.12, H[1] + 0.25], [M[0] + 0.2, P + 0.12, M[1] + 0.12]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  // context: stacked token bricks up to a red limit line
  { const [x, z] = C; const cols = [0xffc233, 0x5fb3ff, 0x7bd389, 0xb48cff, 0xff8a3d, 0x9aa4b2];
    for (let i = 0; i < 9; i++) K.rbox('context', 0.36, 0.035, 0.2, 0.006, { color: cols[i % 6], roughness: 0.5 }, x, P + 0.02 + i * 0.038, z);
    const lm = K.mat({ color: 0xe0453a, emissive: 0xe0453a, emissiveIntensity: 0.5 }, 'context'); lm.userData.keep = true;
    K.box('context', 0.46, 0.006, 0.006, lm, x, P + 0.37, z + 0.11);
    L.card('context', [['context window', 36, '#e8edf2'], ['$ per token · limit', 32, '#ff7a6a']], 0.4, 0.12, x, P + 0.5, z - 0.05); }
  // memory: database cylinders
  { const [x, z] = D; for (let i = 0; i < 3; i++) { K.cyl('memory', 0.11, 0.06, { color: 0x2f3a33, metalness: 0.5, roughness: 0.4 }, x, P + 0.035 + i * 0.07, z, null, null, null, 40); const m = K.mat({ color: 0x7bd389, emissive: 0x7bd389, emissiveIntensity: 0.4 }, 'memory'); m.userData.keep = true; K.cyl('memory', 0.112, 0.006, m, x, P + 0.068 + i * 0.07, z, null, null, null, 40); }
    L.card('memory', [['memory · notes', 38, '#7bd389']], 0.3, 0.06, x, P + 0.32, z); }
  K.flow('mem', 0x7bd389, [[[C[0] + 0.2, P + 0.2, C[1]], [D[0] - 0.12, P + 0.15, D[1]]], [[D[0] - 0.12, P + 0.08, D[1] + 0.05], [C[0] + 0.2, P + 0.1, C[1] + 0.05]]], { size: 0.014, gap: 0.05, speed: 0.35 });
  K.pin('model', [M[0] - 0.3, P + 0.3, M[1]]); K.pin('host', [H[0] - 0.25, P + 0.35, H[1]]); K.pin('tool', [T[0] + 0.25, P + 0.4, T[1]]);
  K.pin('context', [C[0] - 0.3, P + 0.3, C[1]]); K.pin('memory', [D[0] + 0.25, P + 0.25, D[1]]);
  K.cam('home', [0.0, 2.4, 3.6], [0.0, 0.25, 0.15], { k: 1.0 });
  K.cam('poster', [0.3, 2.3, 3.5], [0.0, 0.25, 0.15], { k: 1.0 });
  for (const [id, p] of [['model', M], ['host', H], ['tool', T], ['context', C], ['memory', D]]) K.cam(id, [p[0] * 0.6, 1.0, p[1] + 1.5], [p[0], 0.25, p[1]], { k: 1.8 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
