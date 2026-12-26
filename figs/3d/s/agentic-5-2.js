// ASG-AF 5.2 · Wallet, key, signature, gas: a ring of small computer nodes holding a chain of blocks (the shared ledger); a wallet with a
// gold private key signing a transfer; a gas coin and a "final ✓" block; a no-chargeback sign.
FIG3D.def('agentic-5-2', (K) => {
  const L = K.L, F = L.F, THREE = K.THREE;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const BX = 0.0, BZ = -0.35; L.plinth(BX, BZ, 0.85, P, 0x5fb3ff);
  // chain of blocks
  for (let i = 0; i < 6; i++) { const x = BX - 0.55 + i * 0.22; K.rbox('ledger', 0.15, 0.1, 0.15, 0.015, { color: i === 5 ? 0x7bd389 : 0x2a3440, metalness: 0.4, roughness: 0.4 }, x, P + 0.12, BZ);
    if (i) K.cyl('ledger', 0.008, 0.07, 'steel', x - 0.11, P + 0.12, BZ, null, 'x', null, 8); }
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; K.rbox('ledger', 0.06, 0.04, 0.05, 0.006, { color: 0x3a3f46, metalness: 0.5, roughness: 0.4 }, BX + Math.cos(a) * 0.72, P + 0.02, BZ + Math.sin(a) * 0.5); }
  L.card('ledger', [['shared ledger · no rewrite', 34, '#5fb3ff']], 0.46, 0.06, BX - 0.2, P + 0.32, BZ - 0.1);
  L.card('gas', [['final ✓', 40, '#7bd389']], 0.14, 0.05, BX + 0.55, P + 0.26, BZ);
  // wallet + key
  const WX = -1.35, WZ = 0.45; L.plinth(WX, WZ, 0.45, P, 0xffc233);
  K.rbox('wallet', 0.26, 0.16, 0.06, 0.03, { color: 0x6b4a2b, roughness: 0.7 }, WX - 0.1, P + 0.08, WZ);
  L.card('wallet', [['0x7a…c3', 40, '#e8edf2']], 0.2, 0.05, WX - 0.1, P + 0.08, WZ + 0.035);
  { const g = K.group(WX + 0.18, P + 0.16, WZ + 0.05); g.rotation.z = 0.5; const km = K.mat({ color: 0xffc233, metalness: 0.9, roughness: 0.25 }, 'key');
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.012, 12, 28), km); r.userData.part = 'key'; g.add(r); K.box('key', 0.12, 0.018, 0.012, km, 0.08, 0, 0, g); K.box('key', 0.018, 0.035, 0.012, km, 0.12, -0.02, 0, g); }
  L.card('key', [['private key → sign', 34, '#ffc233']], 0.3, 0.05, WX + 0.12, P + 0.36, WZ);
  L.card('wallet', [['wallet', 40, '#e8edf2']], 0.14, 0.05, WX - 0.1, P + 0.25, WZ);
  // transfer flow → gas coin → chain
  const GX = 0.1, GZ = 0.65; L.plinth(GX, GZ, 0.3, P, 0xff8a3d);
  L.coins('gas', 1, GX, P, GZ, null, 0xc0c5cc); L.card('gas', [['gas ≈ $0.001', 36, '#ff8a3d']], 0.24, 0.05, GX, P + 0.15, GZ);
  K.flow('tx', 0xffc233, [[[WX + 0.2, P + 0.2, WZ], [GX - 0.1, P + 0.18, GZ], [BX + 0.55, P + 0.18, BZ + 0.1]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  // no chargeback sign
  const NX = 1.4, NZ = 0.5; L.plinth(NX, NZ, 0.32, P, 0xe0453a);
  K.cyl('nochargeback', 0.008, 0.28, 'steel', NX, P + 0.14, NZ, null, null, null, 8);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.014, 10, 36), K.mat({ color: 0xe0453a, roughness: 0.4 }, 'nochargeback')); ring.position.set(NX, P + 0.36, NZ); ring.userData.part = 'nochargeback'; K.scene.add(ring);
  const bar = K.box('nochargeback', 0.15, 0.016, 0.014, { color: 0xe0453a }, NX, P + 0.36, NZ); bar.rotation.z = -0.78;
  L.card('nochargeback', [['↩ chargeback', 30, '#e8edf2']], 0.14, 0.04, NX, P + 0.36, NZ - 0.01);
  L.card('nochargeback', [['no refund', 36, '#ff7a6a']], 0.2, 0.05, NX, P + 0.5, NZ);
  K.pin('ledger', [BX - 0.75, P + 0.3, BZ]); K.pin('wallet', [WX - 0.35, P + 0.3, WZ]); K.pin('key', [WX + 0.35, P + 0.45, WZ]); K.pin('gas', [GX + 0.25, P + 0.25, GZ]); K.pin('nochargeback', [NX + 0.2, P + 0.6, NZ]);
  K.cam('home', [0.0, 2.2, 3.2], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('poster', [0.3, 2.1, 3.1], [0.0, 0.2, 0.1], { k: 1.0 });
  K.cam('ledger', [0.0, 1.1, 1.3], [BX, 0.15, BZ], { k: 1.1 }); K.cam('wallet', [WX, 0.9, 1.8], [WX, 0.15, WZ], { k: 3.0 }); K.cam('key', [WX + 0.2, 0.8, 1.5], [WX + 0.1, 0.2, WZ], { k: 3.5 });
  K.cam('gas', [0.4, 1.0, 1.9], [0.25, 0.15, 0.2], { k: 1.0 }); K.cam('nochargeback', [NX - 0.2, 0.9, 1.8], [NX, 0.3, NZ], { k: 2.2 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
