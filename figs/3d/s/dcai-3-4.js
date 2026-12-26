// DC-AI 3.4 · Heat rejection: an AI hall building with warm facility water rising to dry coolers on the roof, adiabatic spray pads and a small
// trim chiller for the hottest hours, and a hot water main (45–60 °C) to a plate heat exchanger feeding a greenhouse and homes.
FIG3D.def('dcai-3-4', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  L.ground('ground', 3.2, 1.8, 0, 0, 'grass');
  { const g = K.group(-0.6, 0, -0.1); g.scale.setScalar(0.16); L.building('bld', 0, 0, 4.0, 3.0, 1.6, { roof: false }, g); }
  const RY = 0.26 + 0.008;
  for (let i = 0; i < 3; i++) { const g = K.group(-0.95 + i * 0.35, RY, -0.1); g.scale.setScalar(0.13); L.drycooler('dry', 0, 0, 0, 2.2, g); }
  // adiabatic pads + trim chiller
  for (const x of [-0.95, -0.6, -0.25]) K.box('trim', 0.26, 0.05, 0.005, { color: 0xb9d7e8, roughness: 0.8 }, x, RY + 0.05, 0.06);
  K.rbox('trim', 0.18, 0.08, 0.12, 0.01, { color: 0xc8ccd0, metalness: 0.4 }, 0.0, 0.04, 0.35); L.fan('trim', 0.03, -0.03, 0.085, 0.35); L.fan('trim', 0.03, 0.04, 0.085, 0.35);
  // reuse: HX + greenhouse + homes
  const HX = 0.55, HZ = 0.2;
  for (let i = 0; i < 9; i++) K.box('reuse', 0.012, 0.14, 0.1, { color: i % 2 ? 0xc0c5cc : 0x9aa4b2, metalness: 0.8 }, HX - 0.05 + i * 0.013, 0.08, HZ);
  K.tube('reuse', [[-0.28, 0.04, HZ], [HX - 0.07, 0.04, HZ]], 0.012, { color: 0xd6453a, metalness: 0.4 }, null, { straight: true });
  K.box('reuse', 0.4, 0.14, 0.25, { color: 0xd8f0e0, transparent: true, opacity: 0.35, roughness: 0.05 }, 1.05, 0.07, HZ - 0.15);
  for (let i = 0; i < 4; i++) K.rbox('reuse', 0.36, 0.02, 0.03, 0.005, { color: 0x3e8a3a }, 1.05, 0.02, HZ - 0.24 + i * 0.06);
  const house = (x, z) => { K.rbox('reuse', 0.1, 0.07, 0.09, 0.005, { color: 0xe9dcc8 }, x, 0.035, z); for (const sx of [-1, 1]) { const r = K.rbox('reuse', 0.065, 0.007, 0.1, 0.002, { color: 0x9a4a3a }, x + sx * 0.026, 0.088, z); r.rotation.z = -sx * 0.6; } };
  house(0.95, 0.4); house(1.12, 0.4); house(1.29, 0.4);
  K.tube('reuse', [[HX + 0.07, 0.04, HZ], [0.85, 0.04, HZ], [0.85, 0.04, 0.4], [1.3, 0.04, 0.4]], 0.008, { color: 0xd6453a, metalness: 0.4 });
  K.flow('fws', 0xff6a3d, [[[-0.95, 0.05, 0.15], [-0.95, RY + 0.02, 0.15], [-0.95, RY + 0.02, -0.1]]], { size: 0.014, gap: 0.04, speed: 0.4 });
  K.flow('fan', 0xffa15a, [-0.95, -0.6, -0.25].map((x) => [[x, RY + 0.12, -0.1], [x, RY + 0.32, -0.1]]), { size: 0.014, gap: 0.04, speed: 0.35 });
  K.flow('mist', 0x8fd0ff, [-0.95, -0.6, -0.25].map((x) => [[x - 0.1, RY + 0.08, 0.07], [x + 0.1, RY + 0.08, 0.07]]), { size: 0.008, gap: 0.02, speed: 0.3 });
  K.flow('heat', 0xff5a3a, [[[-0.28, 0.06, HZ], [HX - 0.07, 0.06, HZ]], [[HX + 0.07, 0.06, HZ], [0.85, 0.06, HZ], [0.85, 0.06, 0.4], [1.3, 0.06, 0.4]]], { size: 0.014, gap: 0.05, speed: 0.4 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  C('dry', 'dry coolers · WUE ≈ 0', '#ffa15a', -0.6, RY + 0.42, -0.1); C('trim', 'adiabatic · trim chiller', '#8fd0ff', 0.0, 0.2, 0.42); C('reuse', '45–60 °C → heat reuse', '#ff5a3a', 0.85, 0.3, 0.1);
  K.pin('dry', [-0.95, RY + 0.46, -0.1]); K.pin('trim', [-0.3, 0.24, 0.42]); K.pin('reuse', [1.2, 0.34, 0.1]);
  K.cam('home', [0.2, 1.5, 2.3], [0.0, 0.15, 0.05], { k: 1.0 });
  K.cam('poster', [0.5, 1.4, 2.2], [0.0, 0.15, 0.05], { k: 1.0 });
  for (const k of ['dry', 'trim', 'reuse']) K.cam(k, [0.2, 0.9, 1.4], [0, 0, 0], { k: 1.2 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}] };
});
