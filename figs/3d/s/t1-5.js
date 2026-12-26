// NCA-AIIO 1.5 · Platforms by industry: a CUDA-X core plinth in the middle with a GPU package, ringed by six industry plinths: a scanner ring
// and DNA helix (Clara), a robot arm (Isaac), a camera on a pole (Metropolis), a car (DRIVE), a microphone with a waveform (Riva), a shield (Morpheus).
FIG3D.def('t1-5', (K) => {
  const L = K.L;
  K.look({ studio: true, env: 0.95, exposure: 1.0 });
  const C = (p, t, c, x, y, z) => L.card(p, [[t, Math.min(54, Math.floor(820 / t.length)), c]], Math.max(0.16, t.length * 0.026), 0.07, x, y, z);
  L.plinth(0, 0, 0.3, 0.06, 0x76b900); L.gpuPkg('cuda', 0, 0.07, 0, 1.1, {});
  const ids = ['clara', 'isaac', 'metro', 'drive', 'riva', 'morph'], cols = [0x5fb3ff, 0xff8a3d, 0x3fc1c9, 0xe0453a, 0x8f7bff, 0xffc233], R = 0.85, pos = {};
  ids.forEach((id, i) => { const a = Math.PI * (0.95 + i * 0.22); const x = Math.cos(a) * 1.35, z = -Math.sin(a) * 0.85 + 0.05; pos[id] = [x, z]; L.plinth(x, z, 0.2, 0.05, cols[i]);
    K.tube('link', [[0, 0.065, 0], [x * 0.6, 0.065, z * 0.6], [x, 0.065, z]], 0.004, { color: cols[i], emissive: cols[i], emissiveIntensity: 0.3 }, null, { straight: true }); });
  { const [x, z] = pos.clara; const t = K.cyl('clara', 0.11, 0.05, { color: 0xe8ecef, metalness: 0.2 }, x, 0.16, z, null, 'z', 0.11, 32); K.cyl('clara', 0.07, 0.06, { color: 0x14202d }, x, 0.16, z, null, 'z', null, 24);
    for (let i = 0; i < 16; i++) { const a = i * 0.6, y = 0.08 + i * 0.012; K.sphere('clara', 0.008, { color: i % 2 ? 0x5fb3ff : 0xff8a3d }, x + 0.13 + Math.cos(a) * 0.025, y, z + Math.sin(a) * 0.025); } }
  { const [x, z] = pos.isaac; K.cyl('isaac', 0.04, 0.03, { color: 0x3a3f46, metalness: 0.6 }, x, 0.065, z, null, null, null, 20); const g = K.group(x, 0.08, z); g.rotation.y = 0.5;
    const a1 = K.group(0, 0, 0, g); a1.rotation.z = -0.4; K.rbox('isaac', 0.03, 0.16, 0.03, 0.008, { color: 0xff8a3d, metalness: 0.3 }, 0, 0.08, 0, a1); const a2 = K.group(0, 0.16, 0, a1); a2.rotation.z = 1.3; K.rbox('isaac', 0.025, 0.13, 0.025, 0.008, { color: 0xff8a3d, metalness: 0.3 }, 0, 0.065, 0, a2); K.rbox('isaac', 0.04, 0.02, 0.03, 0.004, { color: 0x3a3f46 }, 0, 0.14, 0, a2); }
  { const [x, z] = pos.metro; K.cyl('metro', 0.006, 0.24, 'steel', x, 0.17, z, null, null, null, 8); K.rbox('metro', 0.08, 0.04, 0.05, 0.008, { color: 0xe8ecef }, x + 0.03, 0.29, z); K.cyl('metro', 0.014, 0.01, { color: 0x111 }, x + 0.07, 0.29, z, null, 'x', null, 16); }
  { const [x, z] = pos.drive; K.rbox('drive', 0.24, 0.05, 0.11, 0.02, { color: 0xc8322a, metalness: 0.6, roughness: 0.3 }, x, 0.1, z); K.rbox('drive', 0.13, 0.04, 0.1, 0.015, { color: 0x1b2a38, metalness: 0.5, roughness: 0.1 }, x - 0.01, 0.14, z);
    for (const dx of [-0.08, 0.08]) for (const dz of [-0.055, 0.055]) K.cyl('drive', 0.022, 0.015, { color: 0x111 }, x + dx, 0.075, z + dz, null, 'z', null, 16); K.cyl('drive', 0.012, 0.015, { color: 0x333 }, x - 0.01, 0.17, z, null, null, null, 12); }
  { const [x, z] = pos.riva; K.cyl('riva', 0.006, 0.12, 'steel', x - 0.06, 0.11, z, null, null, null, 8); K.sphere('riva', 0.028, { color: 0x3a3f46, metalness: 0.7 }, x - 0.06, 0.19, z);
    for (let i = 0; i < 9; i++) K.rbox('riva', 0.012, 0.03 + Math.abs(Math.sin(i * 1.3)) * 0.09, 0.012, 0.004, { color: 0x8f7bff, emissive: 0x302070 }, x + i * 0.02 - 0.01, 0.14, z); }
  { const [x, z] = pos.morph; const g = K.group(x, 0.18, z); K.rbox('morph', 0.14, 0.16, 0.03, 0.03, { color: 0xffc233, metalness: 0.5, roughness: 0.3 }, 0, 0, 0, g); K.rbox('morph', 0.06, 0.06, 0.035, 0.01, { color: 0x3a3f46 }, 0, 0.01, 0, g); }
  const name = { clara: 'Clara · healthcare', isaac: 'Isaac · robots', metro: 'Metropolis · video', drive: 'DRIVE · cars', riva: 'Riva · speech', morph: 'Morpheus · security' };
  ids.forEach((id) => { C(id, name[id], '#e8edf2', pos[id][0], 0.4, pos[id][1]); K.pin(id, [pos[id][0] - 0.2, 0.06, pos[id][1] + 0.22]); });
  C('cuda', 'CUDA-X · shared base', '#a6e05a', 0, 0.3, 0); K.pin('cuda', [-0.3, 0.07, 0.3]);
  K.cam('home', [0.0, 1.5, 2.2], [0.0, 0.1, 0.0], { k: 1.0 });
  K.cam('poster', [0.0, 1.4, 2.1], [0.0, 0.1, 0.0], { k: 0.95 });
  K.cam('cuda', [0.2, 0.9, 1.2], [0, 0, 0], { k: 4.0 }); for (const id of ids) K.cam(id, [0.2, 0.6, 1.2], [0, 0, 0], { k: 2.0 });
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, {}, {}] };
});
