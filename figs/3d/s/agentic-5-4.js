// ASG-AF 5.4 · Wallets and ramps: top row two wallet plinths (key in the owner's hand vs key in a company vault); bottom a ramp path
// card/bank → on-ramp booth with a KYC check → agent wallet with USDC → off-ramp back to dollars.
FIG3D.def('agentic-5-4', (K) => {
  const L = K.L, F = L.F, THREE = K.THREE;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const P = 0.05;
  const key = (part, x, y, z, s = 1) => { const g = K.group(x, y, z); g.scale.setScalar(s); g.rotation.z = 0.5; const km = K.mat({ color: 0xffc233, metalness: 0.9, roughness: 0.25 }, part); const r = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.01, 10, 24), km); r.userData.part = part; g.add(r); K.box(part, 0.1, 0.015, 0.01, km, 0.065, 0, 0, g); K.box(part, 0.015, 0.03, 0.01, km, 0.1, -0.015, 0, g); };
  const AX = -0.9, AZ = -0.5, BX = 0.6, BZ = -0.5;
  L.plinth(AX, AZ, 0.4, P, 0xb48cff); L.plinth(BX, BZ, 0.4, P, 0x5fb3ff);
  L.person('noncust', AX - 0.15, P, AZ, 0.4, 0x2f6fbf, 0xe0b48f); key('noncust', AX + 0.05, P + 0.22, AZ + 0.02);
  L.card('noncust', [['your key · your risk', 32, '#b48cff']], 0.32, 0.06, AX, P + 0.42, AZ);
  K.rbox('cust', 0.26, 0.22, 0.2, 0.02, { color: 0x3a3f46, metalness: 0.7, roughness: 0.35 }, BX, P + 0.11, BZ);
  K.cyl('cust', 0.05, 0.02, { color: 0xc0c5cc, metalness: 0.9, roughness: 0.2 }, BX, P + 0.11, BZ + 0.11, null, 'z', null, 24); key('cust', BX + 0.2, P + 0.15, BZ + 0.12, 0.8);
  L.card('cust', [['company keeps key', 32, '#5fb3ff'], ['recoverable · trust', 28, '#9aa4b2']], 0.32, 0.1, BX, P + 0.42, BZ);
  // ramp path
  const R = [[-1.5, 0.45], [-0.55, 0.6], [0.4, 0.5], [1.4, 0.4]]; const cols = [0x9aa4b2, 0xffc233, 0x2775ca, 0x7bd389];
  R.forEach(([x, z], i) => L.plinth(x, z, 0.3, P, cols[i]));
  { const [x, z] = R[0]; const g = K.group(x - 0.06, P + 0.12, z); g.rotation.x = -0.5; K.rbox('onramp', 0.17, 0.01, 0.11, 0.012, { color: 0x2f6fbf, metalness: 0.5, roughness: 0.3 }, 0, 0, 0, g);
    K.rbox('onramp', 0.12, 0.08, 0.04, 0.008, { color: 0x6f9b6a, roughness: 0.7 }, x + 0.12, P + 0.04, z); L.card('onramp', [['card · bank', 36, '#e8edf2']], 0.22, 0.05, x, P + 0.3, z); }
  { const [x, z] = R[1]; L.service('kyc', 'on-ramp', 0xffc233, x, P, z, null, { w: 0.24, h: 0.16, d: 0.2 }); L.card('kyc', [['KYC ✓', 40, '#7bd389']], 0.14, 0.05, x + 0.2, P + 0.1, z + 0.1, null, { ry: -0.5 }); }
  { const [x, z] = R[2]; L.agent('onramp', x - 0.1, P, z, null, 0x6a35e8, 0.05); L.coins('onramp', 3, x + 0.12, P, z, null, 0x2775ca); L.card('onramp', [['agent wallet · USDC', 30, '#8fc0ff']], 0.3, 0.05, x, P + 0.3, z); }
  { const [x, z] = R[3]; K.box('offramp', 0.16, 0.08, 0.005, { color: 0x6f9b6a, roughness: 0.7 }, x, P + 0.1, z); L.card('offramp', [['$', 60, '#1d3a1a']], 0.06, 0.05, x, P + 0.1, z + 0.004, null, { bg: '#8fbf88', edge: '#8fbf88' }); L.card('offramp', [['off-ramp → $', 34, '#7bd389']], 0.22, 0.05, x, P + 0.25, z); }
  K.flow('in', 0xffc233, [R.slice(0, 3).map(([x, z]) => [x, P + 0.2, z])], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.flow('out', 0x7bd389, [[[R[2][0] + 0.1, P + 0.15, R[2][1]], [R[3][0] - 0.1, P + 0.15, R[3][1]]]], { size: 0.016, gap: 0.06, speed: 0.4 });
  K.pin('noncust', [AX - 0.3, P + 0.35, AZ]); K.pin('cust', [BX + 0.3, P + 0.35, BZ]); K.pin('onramp', [R[0][0] - 0.25, P + 0.3, R[0][1]]); K.pin('kyc', [R[1][0], P + 0.42, R[1][1]]); K.pin('offramp', [R[3][0] + 0.22, P + 0.3, R[3][1]]);
  K.cam('home', [0.0, 2.2, 3.2], [0.0, 0.15, 0.05], { k: 1.0 });
  K.cam('poster', [0.3, 2.1, 3.1], [0.0, 0.15, 0.05], { k: 1.0 });
  K.cam('noncust', [AX, 0.9, 1.0], [AX, 0.2, AZ], { k: 2.0 }); K.cam('cust', [BX, 0.9, 1.0], [BX, 0.2, BZ], { k: 2.0 });
  K.cam('onramp', [-0.6, 1.1, 2.0], [-0.55, 0.15, 0.5], { k: 1.0 }); K.cam('kyc', [R[1][0], 0.9, 1.8], [R[1][0], 0.15, R[1][1]], { k: 2.0 }); K.cam('offramp', [R[3][0], 0.9, 1.8], [R[3][0], 0.15, R[3][1]], { k: 3.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
