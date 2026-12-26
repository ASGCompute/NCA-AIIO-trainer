// ASG-CF 1.1 · AI, ML, LLM and tokens: rule tiles vs a pile of examples, a glass model with layers of parameter nodes,
// a three-tier AI ⊃ ML ⊃ LLM stand, token tiles in and out, and a GPU with HBM next to two memory bars. Explainer, own drawing.
FIG3D.def('asgf-1-1', (K) => {
  const L = K.L, THREE = K.THREE, rr = L.rr;
  K.look({ studio: true, env: 0.9, exposure: 1.0 });
  const plinthM = K.mat({ color: 0x14202d, metalness: 0.1, roughness: 0.85, envMapIntensity: 0.25 });
  const ringM = K.mat({ color: 0xff6a13, metalness: 0.2, roughness: 0.4, emissive: 0xff6a13, emissiveIntensity: 0.35 }); ringM.userData.keep = true;
  const plinth = (x, z, r = 0.42, h = 0.05) => { K.cyl(null, r, h, plinthM, x, h / 2, z, null, null, r - 0.02, 48); const m = new THREE.Mesh(new THREE.TorusGeometry(r - 0.005, 0.006, 8, 64), ringM); m.rotation.x = Math.PI / 2; m.position.set(x, h, z); K.scene.add(m); return h; };
  const panel = (part, tex, w, h, x, y, z, ry = 0, rx = 0, parent) => { const g = K.group(x, y, z, parent); g.rotation.set(rx, ry, 0); const e = K.mat({ color: 0x2a2d32, metalness: 0.5, roughness: 0.4 }, part); K.rbox(part, w, h, 0.012, 0.004, [e, e, e, e, K.mat({ color: 0xffffff, roughness: 0.5, metalness: 0.05 }, part, { map: tex }), e], 0, 0, 0, g); return g; };
  const txt = (s, bg, fg = '#111', size = 64, W = 256, H = 128, font = '700') => K.tex((g, w, h) => { rr(g, 2, 2, w - 4, h - 4, 18, bg); g.fillStyle = fg; g.font = `${font} ${size}px Inter, Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, w / 2, h / 2 + 2); }, W, H);

  // ---------- rules: three code tiles linked by arrows ----------
  const RX = -1.75, RZ = 0.25, rh = plinth(RX, RZ, 0.36);
  const code = (s) => K.tex((g, w, h) => { rr(g, 2, 2, w - 4, h - 4, 14, '#1b1f25', '#4b5563', 4); g.fillStyle = '#c792ea'; g.font = '600 34px monospace'; g.fillText(s[0], 18, 50); g.fillStyle = '#e8edf2'; g.fillText(s[1], 18, 96); }, 320, 128);
  [['if', ' price > 10:'], ['  then', ' buy()'], ['else', ' wait()']].forEach((c, i) => panel('rules', code(c), 0.34, 0.135, RX, rh + 0.14 + (2 - i) * 0.17, RZ, 0.35));
  K.cyl('rules', 0.02, 0.5, 'steel', RX, rh + 0.25, RZ - 0.05, null, null, null, 12);

  // ---------- examples: a pile of cards ----------
  const DX = -0.95, DZ = -0.45, dh = plinth(DX, DZ, 0.36);
  const card = (k) => K.tex((g, w, h) => { g.fillStyle = '#f5f3ec'; g.fillRect(0, 0, w, h); const c = ['#5fb3ff', '#7bd389', '#ffc233', '#ff8a65'][k % 4]; g.fillStyle = c; g.fillRect(12, 12, w - 24, h * 0.55); g.fillStyle = '#c8c4b8'; for (let i = 0; i < 3; i++) g.fillRect(12, h * 0.68 + i * 16, w - 40 - i * 30, 8); }, 128, 160);
  for (let i = 0; i < 14; i++) { const g = K.group(DX + Math.sin(i * 2.3) * 0.12, dh + 0.006 + i * 0.008, DZ + Math.cos(i * 1.7) * 0.1); g.rotation.y = i * 0.7; K.box('data', 0.16, 0.004, 0.2, [K.mat({ color: 0xe8e4da }, 'data'), K.mat({ color: 0xe8e4da }, 'data'), K.mat({ color: 0xffffff, roughness: 0.6 }, 'data', { map: card(i) }), K.mat({ color: 0xe8e4da }, 'data'), K.mat({ color: 0xe8e4da }, 'data'), K.mat({ color: 0xe8e4da }, 'data')], 0, 0, 0, g); }

  // ---------- the model: a glass case with four layers of parameter nodes ----------
  const MX = 0.15, MZ = 0.0, mh = plinth(MX, MZ, 0.52, 0.06), MW = 0.8, MH = 0.56, MD = 0.5, MY = mh + 0.02 + MH / 2;
  K.rbox('model', MW + 0.04, 0.02, MD + 0.04, 0.006, { color: 0x2a2d32, metalness: 0.6, roughness: 0.4 }, MX, mh + 0.01, MZ);
  K.rbox('model', MW + 0.04, 0.02, MD + 0.04, 0.006, { color: 0x2a2d32, metalness: 0.6, roughness: 0.4 }, MX, mh + 0.03 + MH, MZ);
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xcfe6ff, metalness: 0, roughness: 0.05, transparent: true, opacity: 0.14, depthWrite: false, envMapIntensity: 1.2 });
  K.box('model', MW, MH, MD, glass, MX, MY, MZ);
  const LAY = [5, 7, 7, 4], nodes = [];
  LAY.forEach((cnt, li) => { const x = MX - 0.3 + li * 0.2; for (let r = 0; r < cnt; r++) for (let c = 0; c < 2; c++) nodes.push([x, MY - (cnt - 1) * 0.035 + r * 0.07, MZ - 0.07 + c * 0.14, li]); });
  const nm = K.mat({ color: 0x9fd3ff, metalness: 0.1, roughness: 0.3, emissive: 0x5fb3ff, emissiveIntensity: 0.6 }, 'model');
  K.inst('model', 0.03, 0.03, 0.03, nm, nodes.map((p) => p.slice(0, 3)));
  const seg = []; for (const a of nodes) for (const b of nodes) if (b[3] === a[3] + 1 && Math.abs(a[2] - b[2]) < 0.01) seg.push(a[0], a[1], a[2], b[0], b[1], b[2]);
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
  const lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x5fb3ff, transparent: true, opacity: 0.28 })); K.scene.add(lines);

  // ---------- AI ⊃ ML ⊃ LLM: a three-tier stand ----------
  const CX = 1.35, CZ = -0.75;
  const tier = [[0.44, 0x2b3a4f, 'AI'], [0.31, 0x35577e, 'ML'], [0.18, 0xff6a13, 'LLM']];
  tier.forEach(([r, c, t], i) => { K.cyl('levels', r, 0.09, { color: c, metalness: 0.2, roughness: 0.5 }, CX, 0.045 + i * 0.09, CZ, null, null, null, 64); panel('levels', txt(t, '#f5f3ec', '#111', 70), 0.15, 0.075, CX + 0.06 * i, 0.05 + i * 0.09, CZ + r + 0.008, 0, 0); });

  // ---------- GPU with HBM and two memory bars ----------
  const GXp = 1.6, GZ = 0.72, gh = plinth(GXp, GZ, 0.4);
  const chip = K.group(GXp - 0.1, gh, GZ); chip.rotation.y = -0.3; L.gpuPkg('memory', 0, 0.005, 0, 2.6, { hbm: 4 }, chip); K.box('memory', 0.27, 0.008, 0.22, 'pcb', 0, 0.004, 0, chip);
  const bar = (h, c, lab, x) => { K.rbox('memory', 0.07, h, 0.07, 0.008, { color: c, metalness: 0.2, roughness: 0.45 }, x, gh + h / 2, GZ - 0.12); panel('memory', txt(lab, '#f5f3ec', '#111', 30, 256, 96), 0.16, 0.06, x, gh + h + 0.05, GZ - 0.12, -0.2); };
  bar(0.22, 0x7bd389, '70 GB · FP8', GXp + 0.12); bar(0.44, 0x5fb3ff, '140 GB · FP16', GXp + 0.26);

  // ---------- tokens: text cut into tiles, in and out ----------
  const TIN = ['Data', ' cent', 'ers', ' need', ' power'], TOUT = [' and', ' cool', 'ing'];
  const tc = ['#ffd7b0', '#c9e4ff', '#d4f2d8', '#f3d4f0', '#fff0b3'];
  const tin = [], tout = [];
  TIN.forEach((t, i) => { const x = -1.45 + i * 0.28; panel('tokens', txt(t, tc[i], '#111', 46, 256, 112, '600'), 0.26, 0.11, x, 0.1, 0.85, 0, -0.5); tin.push([x, 0.12, 0.85]); });
  TOUT.forEach((t, i) => { const x = 0.6 + i * 0.28; panel('tokens', txt(t, tc[(i + 2) % 5], '#111', 46, 256, 112, '600'), 0.26, 0.11, x, 0.1, 1.0, 0, -0.5); tout.push([x, 0.12, 1.0]); });

  // ---------- flows ----------
  const arc = (a, b, h) => { const m = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + h, (a[2] + b[2]) / 2]; return [a, [(a[0] + m[0]) / 2, (a[1] + m[1]) / 2 + h * 0.3, (a[2] + m[2]) / 2], m, [(m[0] + b[0]) / 2, (m[1] + b[1]) / 2 + h * 0.3, (m[2] + b[2]) / 2], b]; };
  const inL = (k) => [MX - 0.4, MY - 0.15 + k * 0.1, MZ + (k % 2 ? 0.08 : -0.08)];
  K.flow('train', 0xffc233, [0, 1, 2, 3].map((k) => arc([DX, dh + 0.15, DZ], inL(k), 0.15)), { size: 0.012, gap: 0.09, speed: 0.35 });
  K.flow('tokens', 0xffa14a, tin.map((p, i) => arc(p, inL(i % 4), 0.12)), { size: 0.012, gap: 0.09, speed: 0.35 });
  K.flow('out', 0x7bd389, tout.map((p, i) => arc([MX + 0.4, MY - 0.1 + i * 0.08, MZ], p, 0.12)), { size: 0.012, gap: 0.09, speed: 0.35 });
  K.flow('load', 0x5fb3ff, [arc([MX + 0.4, MY, MZ + 0.1], [GXp - 0.1, gh + 0.04, GZ], 0.15), arc([MX + 0.4, MY + 0.1, MZ - 0.1], [GXp - 0.1, gh + 0.04, GZ], 0.2)], { size: 0.012, gap: 0.08, speed: 0.35 });

  K.pin('rules', [RX, rh + 0.62, RZ]);
  K.pin('data', [DX, dh + 0.2, DZ]);
  K.pin('model', [MX, mh + MH + 0.1, MZ]);
  K.pin('levels', [CX, 0.32, CZ]);
  K.pin('tokens', [-0.8, 0.2, 0.85]);
  K.pin('memory', [GXp + 0.26, gh + 0.56, GZ - 0.12]);
  K.cam('home', [0.0, 1.8, 3.4], [0.0, 0.3, 0.1], { k: 0.9 });
  K.cam('poster', [0.2, 1.7, 3.3], [0.0, 0.3, 0.1], { k: 0.92 });
  K.cam('rules', [RX + 0.5, 0.8, RZ + 1.2], [RX, 0.4, RZ], { k: 1.4 });
  K.cam('data', [DX + 0.4, 0.9, DZ + 1.2], [DX, 0.15, DZ], { k: 2.2 });
  K.cam('model', [MX + 0.3, 0.9, 1.6], [MX, MY, MZ], { k: 1.25 });
  K.cam('levels', [CX + 0.3, 0.8, CZ + 1.3], [CX, 0.15, CZ], { k: 1.4 });
  K.cam('tokens', [-0.5, 1.7, 4.4], [-0.45, 0.2, 0.6], { fit: false });
  K.cam('memory', [GXp - 0.2, 0.8, GZ + 1.1], [GXp + 0.05, gh + 0.2, GZ], { k: 1.5 });
  K.light({ r: 2.6, c: [0, 0.3, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}, {}, { cam: 'home' }, {}, { cam: 'home' }] };
});
