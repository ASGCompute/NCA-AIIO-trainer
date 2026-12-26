// NCA-AIIO 2.10 · A BlueField DPU in a server: a motherboard with the host CPU, a glass trust wall, and a large PCIe card carrying network
// ports, an Arm core cluster and hardware accelerator blocks (crypto, storage, switch). Traffic enters the ports and is handled on the card.
FIG3D.def('t2-10', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.14, t.length * 0.024), 0.065, x, y, z);
  L.plinth(0, 0, 0.8, 0.05, 0x76b900);
  K.rbox('host', 0.6, 0.012, 0.5, 0.004, { color: 0x1b3a2a, roughness: 0.6 }, -0.35, 0.06, 0); K.rbox('host', 0.14, 0.02, 0.14, 0.004, { color: 0x9aa4b2, metalness: 0.85, roughness: 0.25 }, -0.45, 0.075, 0);
  for (let i = 0; i < 6; i++) K.box('host', 0.012, 0.04, 0.22, { color: 0x2a2e34 }, -0.3 + i * 0.02, 0.085, 0);
  K.box('wall', 0.008, 0.36, 0.6, { color: 0xffc233, transparent: true, opacity: 0.25, roughness: 0.05 }, -0.02, 0.23, 0);
  K.rbox('dpu', 0.55, 0.014, 0.3, 0.004, { color: 0x1b3a2a, roughness: 0.6 }, 0.34, 0.14, 0); K.box('dpu', 0.3, 0.006, 0.012, { color: 0xd9a520, metalness: 0.9 }, 0.3, 0.13, -0.15);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) K.rbox('arm', 0.03, 0.012, 0.03, 0.003, { color: 0x5fb3ff, metalness: 0.5 }, 0.17 + i * 0.036, 0.155, -0.07 + j * 0.036);
  [['IPsec/TLS', 0xff8a3d], ['NVMe-oF', 0x8f7bff], ['eSwitch', 0x3fc1c9]].forEach(([t, c], i) => K.rbox('accel', 0.09, 0.02, 0.06, 0.004, { color: c, metalness: 0.4, emissive: c, emissiveIntensity: 0.15 }, 0.42, 0.158, -0.08 + i * 0.08));
  for (const dz of [-0.06, 0.06]) K.rbox('ports', 0.05, 0.035, 0.05, 0.004, { color: 0xc0c5cc, metalness: 0.85 }, 0.63, 0.165, dz);
  K.flow('ports', 0x3fc1c9, [[[0.85, 0.17, -0.06], [0.63, 0.17, -0.06], [0.42, 0.18, 0.0], [0.24, 0.18, 0.0]], [[0.85, 0.17, 0.06], [0.63, 0.17, 0.06], [0.42, 0.18, 0.08]]], { size: 0.012, gap: 0.04, speed: 0.4 });
  C('ports', 'up to 400 Gb/s', '#7ee0e6', 0.7, 0.3, 0.1); C('arm', '16 Arm cores · control plane', '#8fc0ff', 0.2, 0.32, -0.12); C('accel', 'crypto · storage · switch in HW', '#ffb07a', 0.45, 0.42, 0.0);
  C('wall', 'trust boundary', '#ffd35a', -0.02, 0.47, 0); C('host', 'host CPU · freed for apps', '#a6e05a', -0.4, 0.22, 0.15);
  K.pin('ports', [0.75, 0.18, 0.2]); K.pin('arm', [0.1, 0.17, 0.15]); K.pin('accel', [0.52, 0.18, 0.15]); K.pin('wall', [-0.02, 0.4, 0.3]); K.pin('host', [-0.6, 0.08, 0.25]); K.pin('dpu', [0.3, 0.15, 0.2]); K.cam('dpu', [0.2, 0.8, 1.1], [0, 0, 0], { k: 1.8 });
  K.cam('home', [0.1, 1.0, 1.7], [0.0, 0.15, 0.0], { k: 1.0 });
  K.cam('poster', [0.1, 0.95, 1.6], [0.0, 0.15, 0.0], { k: 0.95 });
  K.cam('ports', [0.2, 0.8, 1.0], [0, 0, 0], { k: 2.0 }); for (const k of ['arm', 'accel']) K.cam(k, [0.2, 0.8, 1.0], [0, 0, 0], { k: 1.3 }); K.cam('wall', [0.3, 0.7, 1.3], [0, 0, 0], { k: 1.6 }); K.cam('host', [0.1, 0.8, 1.1], [0, 0, 0], { k: 1.8 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}] };
});
