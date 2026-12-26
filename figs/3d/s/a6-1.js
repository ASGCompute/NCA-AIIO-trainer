// NCA-AMAD 6.1 · NIM: a container box opened to show the model weights, an inference engine and an API server; weights arrive from an NGC
// cloud into a disk cache; the engine picks a profile for the GPU server below; an app calls the OpenAI-compatible API; health and metrics
// lines go to a Kubernetes/Prometheus panel.
FIG3D.def('a6-1', (K) => {
  const L = K.L, F = L.F, P = 0.05;
  K.look({ studio: true, env: 1.0, exposure: 1.0 });
  const C = (p, t, c, x, y, z, o) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z, null, o);
  const disc = (p, x, z, r, n, col, y0 = P) => { for (let i = 0; i < n; i++) K.cyl(p, r, 0.05, { color: i === n - 1 ? col : 0x3a3f46, metalness: 0.55, roughness: 0.35 }, x, y0 + 0.027 + i * 0.056, z, null, null, null, 40); };
  const arc = (a, b, h, n = 12) => { const o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * h, a[2] + (b[2] - a[2]) * t]); } return o; };
  const wire = (p, pts, col = 0x9aa4b2) => K.tube(p, pts, 0.004, { color: col, roughness: 0.4 });
  const chip = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s);
  const sheet = (p, x, z, col, ry = 0, y0 = P) => { const G = K.group(x, y0, z); G.rotation.y = ry; for (let i = 0; i < 3; i++) K.rbox(p, 0.16, 0.006, 0.2, 0.002, { color: i === 2 ? col : 0xe8edf2, roughness: 0.7 }, i * 0.008, 0.004 + i * 0.008, -i * 0.006, G); return G; };
  const cams = (ids, k = 2.2, d = [0.1, 0.8, 1.2]) => ids.forEach((id) => K.cam(id, d, [0, 0, 0], { k }));
  const arm = (p, x, z, s = 1, col = 0xff8a3d) => { const G = K.group(x, P, z); G.scale.setScalar(s); K.cyl(p, 0.07, 0.04, { color: 0x2a2e34, metalness: 0.7, roughness: 0.3 }, 0, 0.02, 0, G, null, null, 32); const a1 = K.group(0, 0.04, 0, G); a1.rotation.z = 0.35; K.rbox(p, 0.05, 0.26, 0.05, 0.012, { color: col, roughness: 0.4 }, 0, 0.13, 0, a1); const a2 = K.group(0, 0.26, 0, a1); a2.rotation.z = -1.4; K.sphere(p, 0.035, { color: 0x3a3f46, metalness: 0.7 }, 0, 0, 0, a2); K.rbox(p, 0.04, 0.2, 0.04, 0.01, { color: col, roughness: 0.4 }, 0, 0.1, 0, a2); const a3 = K.group(0, 0.2, 0, a2); a3.rotation.z = -0.6; for (const dz of [-0.015, 0.015]) K.rbox(p, 0.01, 0.05, 0.01, 0.003, { color: 0xc0c5cc, metalness: 0.85 }, 0, 0.03, dz, a3); return G; };
  const humanoid = (p, x, z, s = 1, ry = 0) => { const G = K.group(x, P, z); G.rotation.y = ry; G.scale.setScalar(s); const m = { color: 0xe8edf2, metalness: 0.4, roughness: 0.35 }, d = { color: 0x2a2e34, metalness: 0.6, roughness: 0.35 }; for (const sx of [-1, 1]) { K.rbox(p, 0.035, 0.18, 0.04, 0.01, d, sx * 0.035, 0.09, 0, G); K.rbox(p, 0.03, 0.16, 0.035, 0.01, m, sx * 0.085, 0.27, 0, G); } K.rbox(p, 0.13, 0.17, 0.07, 0.02, m, 0, 0.27, 0, G); K.rbox(p, 0.08, 0.08, 0.075, 0.025, d, 0, 0.41, 0, G); K.box(p, 0.06, 0.015, 0.002, { color: 0x5fb3ff, emissive: 0x5fb3ff, emissiveIntensity: 0.8 }, 0, 0.415, 0.038, G); return G; };
  const T = (p, t, col, w, h, x, y, z, bg) => L.card(p, [[t, Math.min(Math.round(512 * h / w * 0.62), Math.floor(900 / t.length)), col]], w, h, x, y, z, null, bg ? { bg, edge: bg } : {});
  L.plinth(0, 0, 1.25, P, 0x76b900);
  const glass = { color: 0x9fd4ff, transparent: true, opacity: 0.16, roughness: 0.05 };
  L.gpuServer('eng', 0.0, P, 0.0, { u: 3, w: 0.5, d: 0.4 });
  const Y = P + 0.14;
  K.box('nim', 0.5, 0.22, 0.36, glass, 0.0, Y + 0.11, 0.0); for (const x of [-0.25, 0.25]) for (const z of [-0.18, 0.18]) K.rbox('nim', 0.012, 0.22, 0.012, 0.003, { color: 0x76b900, metalness: 0.4 }, x, Y + 0.11, z);
  disc('nim', -0.13, 0.0, 0.06, 3, 0xc3a6ff, Y);
  K.rbox('eng', 0.12, 0.06, 0.12, 0.01, { color: 0xff8a3d, roughness: 0.4 }, 0.03, Y + 0.03, 0.0);
  K.rbox('api', 0.08, 0.1, 0.1, 0.01, { color: 0x5fb3ff, roughness: 0.4 }, 0.17, Y + 0.05, 0.0);
  // NGC cloud
  const cl = K.group(-0.85, P + 0.45, -0.3); [[0, 0, 0.09], [0.09, 0.02, 0.07], [-0.09, 0.01, 0.07], [0.03, 0.06, 0.07]].forEach(([x, y, r]) => K.sphere('ngc', r, { color: 0xe8edf2, roughness: 0.6 }, x, y, 0, cl));
  disc('ngc', -0.75, 0.15, 0.08, 2, 0x8a929c);
  K.flow('ngc', 0xa6e05a, [arc([-0.85, P + 0.38, -0.3], [-0.75, P + 0.13, 0.15], 0.05), arc([-0.68, P + 0.1, 0.12], [-0.18, Y + 0.08, 0.0], 0.1)], { size: 0.011, gap: 0.04, speed: 0.35 });
  K.flow('eng', 0xffb07a, [[[0.03, Y + 0.0, 0.0], [0.03, P + 0.12, 0.0]], [[0.03, Y + 0.06, 0.0], [0.03, Y + 0.15, 0.0]]], { size: 0.01, gap: 0.03, speed: 0.4 });
  // app calling the API
  L.screen('api', (c, W, H) => { c.font = '600 22px monospace'; c.fillStyle = '#7bd389'; c.fillText('POST /v1/chat/completions', 14, 40); c.fillStyle = '#e8edf2'; c.fillText('model: "llama-3.1-8b"', 14, 84); c.fillStyle = '#9aa4b2'; c.fillText('base_url: http://nim:8000', 14, 128); }, 0.34, 0.18, 0.8, P, -0.15, null, { stand: 0.08, ry: -0.5 });
  K.flow('api', 0x8fc0ff, [arc([0.65, P + 0.16, -0.1], [0.22, Y + 0.06, 0.0], 0.1), arc([0.22, Y + 0.08, 0.02], [0.65, P + 0.2, -0.08], 0.12)], { size: 0.011, gap: 0.04, speed: 0.35 });
  // ops panel
  L.screen('ops', (c, W, H) => { c.font = F(700, 22); c.fillStyle = '#9aa4b2'; c.fillText('k8s · NIM Operator', 18, 32); [['/v1/health/ready', '#7bd389'], ['/metrics → Prometheus', '#ff9a4d'], ['replicas: 3', '#5fb3ff']].forEach(([t, col], i) => { L.rr(c, 18, 52 + i * 46, 470, 36, 10, '#161b22'); c.fillStyle = col; c.font = '600 20px monospace'; c.fillText(t, 32, 77 + i * 46); }); }, 0.32, 0.2, 0.55, P, 0.5, null, { stand: 0.06, ry: -0.6 });
  K.flow('ops', 0x7bd389, [arc([0.25, P + 0.15, 0.15], [0.45, P + 0.15, 0.45], 0.08)], { size: 0.01, gap: 0.04, speed: 0.3 });
  C('nim', 'NIM container · model + engine + API', '#a6e05a', 0.0, Y + 0.32, 0.0);
  C('ngc', 'weights from NGC → disk cache', '#e8edf2', -0.8, P + 0.6, -0.3);
  C('eng', 'profile for this GPU · TRT-LLM / vLLM / SGLang', '#ffb07a', -0.1, P + 0.08, 0.32);
  C('api', 'OpenAI-compatible API', '#8fc0ff', 0.8, P + 0.38, -0.15);
  C('ops', 'health · metrics · Helm / Operator', '#a6e05a', 0.55, P + 0.38, 0.5);
  K.pin('nim', [-0.3, Y + 0.2, 0.12]); K.pin('ngc', [-1.0, P + 0.06, -0.1]); K.pin('eng', [-0.35, P + 0.06, 0.32]); K.pin('api', [1.0, P + 0.06, -0.05]); K.pin('ops', [0.8, P + 0.06, 0.6]);
  K.cam('home', [0.0, 1.2, 2.1], [0, 0.18, 0.05], { k: 0.95 }); K.cam('poster', [0.05, 1.2, 2.05], [0, 0.02, 0.05], { k: 1.12 });
  cams(['nim'], 1.3); cams(['ngc'], 1.6); cams(['eng'], 1.8); cams(['api'], 1.4); cams(['ops'], 1.8);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
