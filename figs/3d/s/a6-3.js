// NCA-AMAD 6.3 · Deployment across environments: one container crate shipped to a data-center rack, a cloud and an edge store; a Kubernetes
// node with GPU Operator and NIM Operator badges; an air-gapped site behind a fence with a local cache; a Terraform/Helm sheet; a mesh ring.
FIG3D.def('a6-3', (K) => {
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
  K.rbox('ctr', 0.22, 0.12, 0.12, 0.01, { color: 0x76b900, roughness: 0.4 }, -0.95, P + 0.06, 0.0); for (let i = 0; i < 5; i++) K.box('ctr', 0.004, 0.11, 0.122, { color: 0x4f7d00 }, -1.04 + i * 0.045, P + 0.06, 0.0);
  L.rack('ctr', -0.45, P, -0.45, { w: 0.18, h: 0.36, d: 0.24, n: 6 });
  const cl = K.group(0.0, P + 0.32, -0.5); [[0, 0, 0.08], [0.08, 0.02, 0.06], [-0.08, 0.01, 0.06], [0.03, 0.05, 0.06]].forEach(([x, y, r]) => K.sphere('ctr', r, { color: 0xe8edf2, roughness: 0.6 }, x, y, 0, cl));
  // edge store: small house + tiny server
  K.rbox('hybrid', 0.2, 0.12, 0.16, 0.01, { color: 0xd9d4c8, roughness: 0.7 }, 0.55, P + 0.06, -0.45); const roof = K.cyl('hybrid', 0.16, 0.08, { color: 0xb04a2a, roughness: 0.6 }, 0.55, P + 0.16, -0.45, null, null, 0.001, 4); roof.rotation.y = Math.PI / 4;
  K.flow('ship', 0xa6e05a, [arc([-0.9, P + 0.12, -0.05], [-0.45, P + 0.4, -0.35], 0.1), arc([-0.9, P + 0.12, -0.05], [0.0, P + 0.28, -0.45], 0.15), arc([-0.9, P + 0.12, -0.05], [0.5, P + 0.14, -0.4], 0.2)], { size: 0.011, gap: 0.05, speed: 0.35 });
  K.flow('edge', 0xffb07a, [arc([-0.4, P + 0.3, -0.4], [0.5, P + 0.16, -0.42], 0.15)], { size: 0.01, gap: 0.05, speed: 0.3 });
  // Kubernetes node with operator badges
  L.gpuServer('gpuop', -0.25, P, 0.2, { u: 3, w: 0.4, d: 0.3 });
  K.rbox('gpuop', 0.14, 0.04, 0.012, 0.006, { color: 0x76b900, emissive: 0x76b900, emissiveIntensity: 0.4 }, -0.34, P + 0.17, 0.36); K.rbox('nimop', 0.14, 0.04, 0.012, 0.006, { color: 0x5fb3ff, emissive: 0x5fb3ff, emissiveIntensity: 0.4 }, -0.16, P + 0.17, 0.36);
  K.cyl('nimop', 0.07, 0.008, { color: 0x326ce5, metalness: 0.4, emissive: 0x326ce5, emissiveIntensity: 0.3 }, -0.25, P + 0.14, 0.2, null, null, null, 7);
  // air-gapped: fence + server + cache
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; K.cyl('air', 0.005, 0.14, 'steel', 0.6 + Math.cos(a) * 0.22, P + 0.07, 0.3 + Math.sin(a) * 0.18, null, null, null, 6); }
  K.cyl('air', 0.22, 0.004, { color: 0xff6a6a, transparent: true, opacity: 0.3 }, 0.6, P + 0.13, 0.3, null, null, null, 40);
  disc('air', 0.6, 0.3, 0.07, 2, 0xffd23a);
  // IaC sheet + mesh ring
  L.doc('iac', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = '600 15px monospace'; ['resource "gpu" {', '  count = 8', '}', 'helm install nim', '  --values prod'].forEach((t, i) => c.fillText(t, 10, 30 + i * 30)); }, 0.14, 0.17, 0.15, P, 0.5, null, { ry: -0.2 });
  const ring = []; for (let i = 0; i <= 32; i++) { const a = i / 32 * Math.PI * 2; ring.push([0.15 + Math.cos(a) * 0.12, P + 0.02, 0.5 + Math.sin(a) * 0.08]); } wire('iac', ring, 0x7bd389);
  C('ctr', 'one image runs the same everywhere', '#a6e05a', -0.95, P + 0.22, 0.0);
  C('gpuop', 'GPU Operator', '#a6e05a', -0.36, P + 0.25, 0.4);
  C('nimop', 'NIM Operator', '#8fc0ff', -0.12, P + 0.31, 0.4);
  C('air', 'air-gapped · local cache', '#ff8a8a', 0.6, P + 0.26, 0.3);
  C('hybrid', 'train central · infer at the edge', '#ffb07a', 0.55, P + 0.3, -0.45);
  C('iac', 'Terraform + Helm · mesh (mTLS)', '#e8edf2', 0.15, P + 0.03, 0.7);
  K.pin('ctr', [-1.1, P + 0.06, 0.15]); K.pin('gpuop', [-0.5, P + 0.06, 0.4]); K.pin('nimop', [0.0, P + 0.06, 0.38]); K.pin('air', [0.88, P + 0.06, 0.35]); K.pin('hybrid', [0.8, P + 0.06, -0.35]); K.pin('iac', [-0.05, P + 0.06, 0.62]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.12, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.02, 0.0], { k: 1.12 });
  cams(['ctr'], 1.0); cams(['gpuop', 'nimop'], 2.2); cams(['air'], 2.0); cams(['hybrid'], 2.0); cams(['iac'], 2.0);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}] };
});
