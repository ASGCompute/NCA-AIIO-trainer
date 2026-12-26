// NCA-AMAD 8.3 · Lifecycle and MLOps: retrain triggers (drift, new data, schedule) feed a model registry shelf of versioned models; a CI/CD
// pipeline of gates (eval, safety, load test); a canary router sending a small share of traffic to the new version; shadow mode copying live
// traffic to it without answering users; a runbook with rollback.
FIG3D.def('a8-3', (K) => {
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
  L.plinth(0, 0, 1.3, P, 0x76b900);
  [[0xff9a4d, 'drift'], [0x5fb3ff, 'data'], [0xc3a6ff, 'cron']].forEach(([c, t], i) => { K.cyl('trig', 0.035, 0.05, { color: c, roughness: 0.4, emissive: c, emissiveIntensity: 0.25 }, -1.05, P + 0.025, -0.45 + i * 0.12, null, null, null, 24); });
  for (let s = 0; s < 3; s++) K.rbox('reg', 0.36, 0.012, 0.14, 0.003, { color: 0x8a929c, metalness: 0.6 }, -0.65, P + 0.06 + s * 0.1, -0.35);
  for (const dx of [-0.17, 0.17]) K.cyl('reg', 0.006, 0.3, 'steel', -0.65 + dx, P + 0.15, -0.35, null, null, null, 8);
  for (let i = 0; i < 3; i++) for (let s = 0; s < 2; s++) chip('reg', -0.77 + i * 0.12, -0.35, 1.0, P + 0.066 + s * 0.1);
  T('reg', 'v1 · v2 · v3 ✓', '#a6e05a', 0.24, 0.045, -0.65, P + 0.3, -0.35);
  K.flow('trig', 0xffb07a, [arc([-1.0, P + 0.06, -0.35], [-0.8, P + 0.17, -0.35], 0.06)], { size: 0.009, gap: 0.04, speed: 0.3 });
  // CI/CD gates
  const gx = [-0.2, 0.05, 0.3]; gx.forEach((x, i) => { for (const dz of [-0.06, 0.06]) K.rbox('cicd', 0.02, 0.16, 0.02, 0.005, { color: 0x3a3f46, metalness: 0.6 }, x, P + 0.08, -0.4 + dz); K.rbox('cicd', 0.02, 0.02, 0.14, 0.005, { color: 0x7bd389, emissive: 0x7bd389, emissiveIntensity: 0.4 }, x, P + 0.17, -0.4); });
  K.flow('pipe', 0xa6e05a, [[[-0.45, P + 0.08, -0.4], [0.5, P + 0.08, -0.4]]], { size: 0.011, gap: 0.05, speed: 0.4 });
  // canary router + two versions
  K.rbox('canary', 0.1, 0.06, 0.1, 0.01, { color: 0xffd23a, roughness: 0.4 }, -0.45, P + 0.03, 0.3);
  L.service('canary', null, 0x5fb3ff, 0.0, P, 0.15, null, { w: 0.2, h: 0.1, d: 0.14 }); L.service('canary', null, 0x76b900, 0.0, P, 0.45, null, { w: 0.14, h: 0.08, d: 0.1 });
  K.flow('canary', 0x8fc0ff, [arc([-0.4, P + 0.06, 0.28], [-0.1, P + 0.07, 0.15], 0.04)], { size: 0.012, gap: 0.025, speed: 0.4 });
  K.flow('canary', 0xa6e05a, [arc([-0.4, P + 0.06, 0.32], [-0.07, P + 0.06, 0.45], 0.04)], { size: 0.012, gap: 0.12, speed: 0.4 });
  // shadow: copy to a ghost version
  L.service('shadow', null, 0xc3a6ff, 0.5, P, 0.25, null, { w: 0.18, h: 0.1, d: 0.14 }); K.box('shadow', 0.22, 0.13, 0.17, { color: 0xc3a6ff, transparent: true, opacity: 0.15 }, 0.5, P + 0.065, 0.25);
  K.flow('shadow', 0xd6c4ff, [arc([0.1, P + 0.08, 0.15], [0.42, P + 0.08, 0.25], 0.08)], { size: 0.009, gap: 0.04, speed: 0.35 });
  L.doc('book', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = '700 18px sans-serif'; c.fillText('RUNBOOK', 12, 30); c.font = '600 15px sans-serif'; ['1 alert fires', '2 check dashboards', '3 roll back → v2', '4 write postmortem'].forEach((t, i) => c.fillText(t, 12, 64 + i * 32)); }, 0.14, 0.17, 0.95, P, 0.25, null, { ry: -0.4 });
  C('trig', 'retrain triggers', '#ffb07a', -1.05, P + 0.12, -0.2);
  C('reg', 'model registry · versions', '#a6e05a', -0.65, P + 0.4, -0.35);
  C('cicd', 'CI/CD gates · eval, safety, load', '#a6e05a', 0.05, P + 0.3, -0.4);
  C('canary', 'canary · small share first', '#8fc0ff', -0.1, P + 0.22, 0.35);
  C('shadow', 'shadow · copy, no answers', '#d6c4ff', 0.5, P + 0.24, 0.25);
  C('book', 'runbook · rollback', '#e8edf2', 0.95, P + 0.28, 0.25);
  K.pin('trig', [-1.15, P + 0.06, -0.05]); K.pin('reg', [-0.95, P + 0.06, -0.2]); K.pin('cicd', [0.4, P + 0.06, -0.25]); K.pin('canary', [-0.6, P + 0.06, 0.45]); K.pin('shadow', [0.65, P + 0.06, 0.45]); K.pin('book', [1.1, P + 0.06, 0.4]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.12, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.02, 0.0], { k: 1.12 });
  cams(['trig'], 2.4); cams(['reg'], 1.6); cams(['cicd'], 1.6); cams(['canary'], 1.6); cams(['shadow'], 2.2); cams(['book'], 2.4);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
