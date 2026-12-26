// NCA-AIIO 2.9 · Network speeds and hardware: four cable sections of growing thickness for EDR, HDR, NDR and XDR (100 → 800 Gb/s per port),
// a ConnectX-7 adapter card, a Quantum-2 InfiniBand switch with 64 ports, and a Spectrum-X Ethernet switch. Own drawing, not to scale.
FIG3D.def('t2-9', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z);
  L.plinth(-0.55, 0.05, 0.7, 0.05, 0x76b900); L.plinth(0.9, 0.05, 0.55, 0.05, 0x5fb3ff);
  const sp = [['edr', '100G', 0.012], ['hdr', '200G', 0.018], ['ndr', '400G', 0.026], ['xdr', '800G', 0.036]];
  sp.forEach(([id, t, r], i) => { const z = -0.25 + i * 0.17; K.cyl(id, r, 0.5, { color: 0x2a2e34, metalness: 0.3, roughness: 0.5 }, -0.8, 0.1 + r, z, null, 'x', null, 20); for (const dx of [-0.27, 0.27]) K.rbox(id, 0.06, r * 2.4, r * 2.4, 0.004, { color: 0xc0c5cc, metalness: 0.85, roughness: 0.3 }, -0.8 + dx, 0.1 + r, z);
    L.card(id, [[id.toUpperCase() + ' · ' + t + ' ≈ ' + [12.5, 25, 50, 100][i] + ' GB/s', 34, '#a6e05a']], 0.44, 0.055, -0.27, 0.1 + r, z); });
  // ConnectX-7
  K.rbox('cx', 0.3, 0.01, 0.12, 0.003, { color: 0x1b3a2a }, 0.7, 0.1, 0.35); K.rbox('cx', 0.08, 0.02, 0.08, 0.003, { color: 0x9aa4b2, metalness: 0.85 }, 0.68, 0.115, 0.35); for (const dz of [-0.03, 0.03]) K.rbox('cx', 0.04, 0.025, 0.035, 0.003, { color: 0xc0c5cc, metalness: 0.85 }, 0.86, 0.12, 0.35 + dz); K.box('cx', 0.18, 0.004, 0.01, { color: 0xd9a520, metalness: 0.9 }, 0.68, 0.094, 0.29);
  // Quantum-2
  K.rbox('q2', 0.5, 0.045, 0.3, 0.005, { color: 0x23262a, metalness: 0.6 }, 0.9, 0.18, -0.05); for (let r = 0; r < 2; r++) for (let i = 0; i < 16; i++) K.box('q2', 0.022, 0.012, 0.004, { color: 0x111 }, 0.71 + i * 0.025, 0.17 + r * 0.018, 0.101); K.box('q2', 0.46, 0.004, 0.004, { color: 0x76b900, emissive: 0x1a3000 }, 0.9, 0.2, 0.102);
  // Spectrum-X
  K.rbox('spx', 0.5, 0.045, 0.3, 0.005, { color: 0x1b2230, metalness: 0.6 }, 0.9, 0.27, -0.05); for (let i = 0; i < 16; i++) K.box('spx', 0.022, 0.012, 0.004, { color: 0x111 }, 0.71 + i * 0.025, 0.27, 0.101); K.box('spx', 0.46, 0.004, 0.004, { color: 0x5fb3ff, emissive: 0x0a2040 }, 0.9, 0.29, 0.102);
  C('cx', 'ConnectX-7 · RDMA, GPUDirect', '#e8edf2', 0.7, 0.2, 0.42); C('q2', 'Quantum-2 · 64 × 400G IB', '#a6e05a', 1.25, 0.12, 0.15); C('spx', 'Spectrum-X · AI Ethernet', '#8fc0ff', 0.9, 0.42, -0.05);
  sp.forEach(([id], i) => K.pin(id, [-1.15, 0.14, -0.25 + i * 0.17])); K.pin('cx', [0.5, 0.12, 0.4]); K.pin('q2', [0.6, 0.18, 0.12]); K.pin('spx', [0.6, 0.28, 0.12]);
  K.cam('home', [0.0, 1.1, 2.1], [0.15, 0.15, 0.05], { k: 1.0 });
  K.cam('poster', [0.0, 1.0, 2.0], [0.15, 0.15, 0.05], { k: 0.95 });
  for (const [id] of sp) K.cam(id, [0.0, 0.7, 1.0], [0, 0, 0], { k: 1.1 }); K.cam('cx', [0.0, 1.0, 0.7], [0, 0, 0], { k: 2.0 }); K.cam('q2', [0.1, 0.6, 1.2], [0, 0, 0], { k: 1.8 }); K.cam('spx', [0.1, 0.7, 1.2], [0, 0, 0], { k: 1.8 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, {}] };
});
