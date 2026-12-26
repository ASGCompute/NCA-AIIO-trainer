// ASG-AF 7.5 · Risks of tokenized assets: a token coin on a central pedestal with five risk stations around it: law (scales),
// holder rights (document), liquidity (empty market stall), the asset (GPU with a utilization dial), technology (broken key / bug).
FIG3D.def('agentic-7-5', (K) => {
  const L = K.L, THREE = K.THREE;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  L.plinth(0, 0, 0.35, P, 0xffc233);
  K.cyl('center', 0.13, 0.03, { color: 0xffc233, metalness: 0.85, roughness: 0.25 }, 0, P + 0.2, 0, null, 'z', null, 48);
  L.card('center', [['token', 40, '#2a2d31']], 0.14, 0.05, 0, P + 0.2, 0.016, null, { bg: '#ffc233', edge: '#ffc233' });
  L.card('center', [['changes the form, not the risk', 24, '#e8edf2']], 0.46, 0.05, 0, P + 0.42, 0);
  const pos = (i) => { const a = Math.PI / 2 + Math.PI / 5 + i * 2 * Math.PI / 5; return [Math.cos(a) * 1.25, -Math.sin(a) * 0.75 + 0.05]; };
  const col = [0x5fb3ff, 0xb48cff, 0xff8a3d, 0x7bd389, 0xe0453a]; const ids = ['law', 'rights', 'liquidity', 'asset', 'tech'];
  ids.forEach((id, i) => { const [x, z] = pos(i); L.plinth(x, z, 0.28, P, col[i]); });
  { const [x, z] = pos(0); const g = K.group(x, P, z); K.cyl('law', 0.008, 0.24, 'steel', 0, 0.12, 0, g, null, null, 8); K.box('law', 0.26, 0.01, 0.01, { color: 0xc0c5cc, metalness: 0.9, roughness: 0.2 }, 0, 0.24, 0, g).rotation.z = 0.12;
    for (const [dx, dy] of [[-0.12, 0.18], [0.12, 0.15]]) K.cyl('law', 0.05, 0.008, { color: 0xc9a46a, metalness: 0.8, roughness: 0.3 }, dx, dy, 0, g, null, null, 24);
    L.card('law', [['allowed here ≠ there', 26, '#5fb3ff']], 0.32, 0.05, x, P + 0.36, z); }
  { const [x, z] = pos(1); L.doc('rights', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = L.F(800, 22); c.fillText('Read this,', 12, 32); c.fillText('not the ads', 12, 60); c.font = L.F(500, 14); for (let i = 0; i < 6; i++) c.fillRect(12, 84 + i * 18, W - 30 - (i % 3) * 20, 6); }, 0.16, 0.2, x, P, z, null, { ry: 0.3 });
    L.card('rights', [['issuance documents', 26, '#b48cff']], 0.3, 0.05, x, P + 0.34, z); }
  { const [x, z] = pos(2); const g = K.group(x, P, z); for (const dx of [-0.1, 0.1]) K.cyl('liquidity', 0.007, 0.2, 'steel', dx, 0.1, 0, g, null, null, 8); K.rbox('liquidity', 0.26, 0.015, 0.14, 0.005, { color: 0xff8a3d, roughness: 0.5 }, 0, 0.21, 0, g); K.rbox('liquidity', 0.22, 0.05, 0.1, 0.006, { color: 0x6b4a2b, roughness: 0.6 }, 0, 0.06, 0, g);
    L.card('liquidity', [['no buyer?', 30, '#ff8a3d']], 0.2, 0.05, x, P + 0.34, z); }
  { const [x, z] = pos(3); L.gpuPkg('asset', x - 0.05, P + 0.02, z, 2.2, { dies: 2, hbm: 4 });
    L.card('asset', [['utilization · price · operator', 22, '#7bd389']], 0.38, 0.05, x, P + 0.25, z); }
  { const [x, z] = pos(4); const g = K.group(x, P + 0.1, z); g.rotation.z = 0.5; const km = K.mat({ color: 0xc9a46a, metalness: 0.9, roughness: 0.3 }, 'tech');
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.011, 10, 24), km); r.userData.part = 'tech'; g.add(r); K.box('tech', 0.05, 0.016, 0.012, km, 0.06, 0, 0, g); K.box('tech', 0.04, 0.016, 0.012, km, 0.13, -0.012, 0, g).rotation.z = -0.4;
    L.card('tech', [['bug · lost key', 30, '#ff7a6a']], 0.24, 0.05, x, P + 0.32, z); }
  ids.forEach((id, i) => { const [x, z] = pos(i); K.pin(id, [x, P + 0.46, z]); });
  K.cam('home', [0.0, 2.2, 2.8], [0.0, 0.15, 0.1], { k: 1.0 });
  K.cam('poster', [0.25, 2.1, 2.7], [0.0, 0.15, 0.1], { k: 1.0 });
  ids.forEach((id, i) => { const [x, z] = pos(i); K.cam(id, [x * 0.8, 0.9, z + 1.3], [x, 0.2, z], { k: 1.7 }); });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
