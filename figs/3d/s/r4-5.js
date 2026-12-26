// ROCM-CA 4.5 · Build and debug: a .hip source sheet entering a hipcc press that stamps a gfx942 code object; a CMake sheet with
// enable_language(HIP); a debugger screen paused at a breakpoint inside a kernel; and a log printer streaming runtime calls (AMD_LOG_LEVEL=4).
FIG3D.def('r4-5', (K) => {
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
  const A = 0xed1c24;
  const amd = (p, x, z, s = 3, y0 = P) => L.gpuPkg(p, x, y0, z, s, { dies: 1, hbm: 4 });
  const cube = (p, x, y, z, s, col, em = 0) => K.rbox(p, s, s, s, s * 0.15, { color: col, roughness: 0.4, emissive: em ? col : 0x000000, emissiveIntensity: em }, x, y, z);
  L.plinth(0, 0, 1.3, P, A);
  L.doc('hipcc', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = '600 15px monospace'; ['__global__ void', ' saxpy(float a,', '  float* x, float* y)', '{ … }'].forEach((t, i) => c.fillText(t, 8, 30 + i * 30)); }, 0.16, 0.16, -1.0, P, -0.25, null, { ry: 0.3 });
  L.service('hipcc', null, A, -0.6, P, -0.3, null, { w: 0.28, h: 0.16, d: 0.2 }); T('hipcc', 'hipcc --offload-arch=gfx942', '#ff8a8a', 0.34, 0.04, -0.6, P + 0.22, -0.3);
  K.rbox('hipcc', 0.12, 0.05, 0.08, 0.008, { color: 0xffd23a, roughness: 0.4 }, -0.25, P + 0.025, -0.3); T('hipcc', 'gfx942', '#101418', 0.1, 0.035, -0.25, P + 0.025, -0.258, '#ffd23a');
  K.flow('build', 0xff8a8a, [arc([-0.92, P + 0.1, -0.27], [-0.74, P + 0.1, -0.3], 0.05), arc([-0.46, P + 0.08, -0.3], [-0.3, P + 0.05, -0.3], 0.05)], { size: 0.01, gap: 0.04, speed: 0.3 });
  L.doc('cmake', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = '600 14px monospace'; ['project(app LANGUAGES', '  CXX HIP)', 'enable_language(HIP)', 'add_executable(app', '  main.hip)'].forEach((t, i) => c.fillText(t, 8, 28 + i * 28)); }, 0.18, 0.17, 0.1, P, -0.35, null, { ry: -0.1 });
  L.screen('gdb', (c, W, H) => { c.font = '600 19px monospace'; c.fillStyle = '#9aa4b2'; c.fillText('(rocgdb) break saxpy', 14, 32); c.fillStyle = '#ff8a8a'; c.fillText('● 12  y[i] = a*x[i] + y[i];', 14, 72); c.fillStyle = '#e8edf2'; c.fillText('(rocgdb) print i', 14, 112); c.fillStyle = '#7bd389'; c.fillText('$1 = 4096', 14, 146); }, 0.38, 0.2, -0.4, P, 0.3, null, { stand: 0.06, ry: 0.2 });
  K.flow('step', 0xff8a8a, [[[-0.55, P + 0.22, 0.34], [-0.25, P + 0.22, 0.34]]], { size: 0.008, gap: 0.03, speed: 0.3 });
  L.service('log', null, 0x7bd389, 0.6, P, 0.2, null, { w: 0.24, h: 0.1, d: 0.18 });
  L.doc('log', (c, W, H) => { c.fillStyle = '#2a2d31'; c.font = '600 14px monospace'; ['hipMalloc', 'hipMemcpy', 'hipLaunchKernel', 'hipDeviceSync'].forEach((t, j) => c.fillText(':3: ' + t + ' ok', 6, 26 + j * 26)); }, 0.18, 0.12, 0.6, P + 0.1, 0.24);
  K.flow('lines', 0x7bd389, [[[0.6, P + 0.12, 0.25], [0.6, P + 0.3, 0.32]]], { size: 0.009, gap: 0.03, speed: 0.3 });
  C('hipcc', 'compile for the right gfx', '#ff8a8a', -0.6, P + 0.03, -0.08);
  C('cmake', 'CMake · enable_language(HIP)', '#e8edf2', 0.1, P + 0.32, -0.35);
  C('gdb', 'rocgdb · breakpoint in a kernel', '#ff8a8a', -0.4, P + 0.03, 0.52);
  C('log', 'AMD_LOG_LEVEL=4', '#7bd389', 0.6, P + 0.03, 0.45);
  K.pin('hipcc', [-0.85, P + 0.06, -0.45]); K.pin('cmake', [0.35, P + 0.06, -0.3]); K.pin('gdb', [-0.7, P + 0.06, 0.45]); K.pin('log', [0.85, P + 0.06, 0.35]);
  K.cam('home', [0.0, 1.3, 2.2], [0, 0.1, 0.0], { k: 0.95 }); K.cam('poster', [0.05, 1.3, 2.15], [0, 0.02, 0.0], { k: 1.12 });
  cams(['hipcc'], 1.4); cams(['cmake'], 2.2); cams(['gdb'], 1.6); cams(['log'], 1.8);
  K.light({ r: 3, c: [0, 0.4, 0] });
  return { posterE: 0, steps: [{}, {}, {}, {}] };
});
