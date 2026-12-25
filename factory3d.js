// AI Factory in 3D (three.js r128, already shipped in figs/3d for the NVL72 drawing and cached offline).
// A real-time scene: dusk light, soft shadows, procedural textures (no image downloads), every stage placed
// where it stands on a real campus: grid line → substation → building → power and cooling plant → white space.
// FAC3D.mount(el, n, { vendor, fresh }) draws stage count n; returns { set(n, fresh), dispose() }.
(function () {
  'use strict';
  const T = () => window.THREE;
  const R = (a, b, s) => { s = Math.sin(s * 12.9898 + 78.233) * 43758.5453; return a + (s - Math.floor(s)) * (b - a); };

  // ── procedural textures ──
  const tex = {};
  function canvasTex(key, w, h, draw, rep) {
    if (tex[key]) return tex[key];
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new (T().CanvasTexture)(c); t.encoding = T().sRGBEncoding; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = T().RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
    return (tex[key] = t);
  }
  function noise(g, w, h, base, spread, n, size, seed) {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { const x = R(0, w, i + seed), y = R(0, h, i * 3.1 + seed), s = R(size * 0.4, size, i * 7.7 + seed), l = R(-spread, spread, i * 1.3 + seed); g.fillStyle = l > 0 ? `rgba(255,255,255,${l})` : `rgba(0,0,0,${-l})`; g.fillRect(x, y, s, s); }
  }
  const grass = () => canvasTex('grass', 256, 256, (g, w, h) => { noise(g, w, h, '#55603c', 0.10, 2600, 3, 1); for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${R(70, 120, i)},${R(80, 110, i + 1)},${R(40, 60, i + 2)},.18)`; g.beginPath(); g.arc(R(0, w, i + 21), R(0, h, i + 22), R(10, 40, i + 23), 0, 7); g.fill(); } for (let i = 0; i < 900; i++) { g.strokeStyle = `rgba(${R(60, 110, i)},${R(90, 130, i + 2)},${R(30, 50, i + 4)},.6)`; const x = R(0, w, i + 9), y = R(0, h, i + 11); g.beginPath(); g.moveTo(x, y); g.lineTo(x + R(-1, 1, i), y - R(2, 4, i + 5)); g.stroke(); } }, [24, 24]);
  const soil = () => canvasTex('soil', 256, 256, (g, w, h) => { noise(g, w, h, '#76644c', 0.10, 3500, 5, 2); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${R(40, 90, i)},${R(30, 70, i + 1)},${R(20, 50, i + 2)},.18)`; g.beginPath(); g.arc(R(0, w, i + 5), R(0, h, i + 6), R(3, 14, i + 7), 0, 7); g.fill(); } noise(g, w, h, 'rgba(0,0,0,0)', 0.18, 1500, 2, 9); }, [5, 3.5]);
  const gravel = () => canvasTex('gravel', 256, 256, (g, w, h) => noise(g, w, h, '#8d8a84', 0.22, 5000, 3, 3), [5, 5]);
  const asphalt = () => canvasTex('asphalt', 256, 64, (g, w, h) => { noise(g, w, h, '#2d2e30', 0.08, 2500, 2, 4); g.fillStyle = '#e8e2cf'; for (let x = 8; x < w; x += 48) g.fillRect(x, h / 2 - 1.5, 26, 3); g.fillStyle = 'rgba(232,226,207,.8)'; g.fillRect(0, 4, w, 2); g.fillRect(0, h - 6, w, 2); }, [8, 1]);
  const concrete = () => canvasTex('concrete', 256, 256, (g, w, h) => { noise(g, w, h, '#9a968e', 0.07, 2500, 4, 5); g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 1.5; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.moveTo(0, i * h / 4); g.lineTo(w, i * h / 4); g.stroke(); } }, [4, 3]);
  const panel = () => canvasTex('panel', 256, 256, (g, w, h) => { g.fillStyle = '#c9c6bf'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 16) { g.fillStyle = 'rgba(0,0,0,.10)'; g.fillRect(x, 0, 2, h); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x + 3, 0, 2, h); } g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, h / 2, w, 2); }, [6, 1]);
  const darkPanel = () => canvasTex('dpanel', 256, 256, (g, w, h) => { g.fillStyle = '#3b3d40'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 16) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x, 0, 2, h); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(x + 3, 0, 2, h); } }, [6, 1]);
  const corrugated = () => canvasTex('corr', 128, 128, (g, w, h) => { for (let x = 0; x < w; x += 8) { g.fillStyle = '#d9d2c4'; g.fillRect(x, 0, 4, h); g.fillStyle = '#b3ab9c'; g.fillRect(x + 4, 0, 4, h); } }, [3, 1]);
  const floorTiles = () => canvasTex('floor', 256, 256, (g, w, h) => { g.fillStyle = '#b8b6b0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8c8a84'; g.lineWidth = 2; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * w / 8, 0); g.lineTo(i * w / 8, h); g.moveTo(0, i * h / 8); g.lineTo(w, i * h / 8); g.stroke(); } g.fillStyle = 'rgba(0,0,0,.15)'; [[1, 1], [5, 2], [3, 6]].forEach(([a, b]) => { for (let k = 0; k < 6; k++) for (let j = 0; j < 4; j++) g.fillRect(a * w / 8 + 4 + k * 4, b * h / 8 + 6 + j * 6, 2, 2); }); }, [10, 7]);
  // Rack fronts: blank (empty rack), GPU servers, storage
  function rackFront(kind, led) {
    return canvasTex('rack-' + kind + led, 64, 192, (g, w, h) => {
      g.fillStyle = '#111214'; g.fillRect(0, 0, w, h); g.fillStyle = '#1d1f22'; g.fillRect(2, 2, w - 4, h - 4);
      if (kind === 'empty') { for (let y = 8; y < h - 8; y += 12) { g.fillStyle = '#26282c'; g.fillRect(6, y, w - 12, 10); } return; }
      const unit = kind === 'gpu' ? 30 : 14;
      for (let y = 8, i = 0; y < h - unit; y += unit + 3, i++) {
        g.fillStyle = '#2b2e33'; g.fillRect(5, y, w - 10, unit);
        g.fillStyle = '#181a1d'; for (let x = 8; x < w - 16; x += 4) g.fillRect(x, y + 3, 2, unit - 6);
        g.fillStyle = led; g.fillRect(w - 14, y + 4, 6, 4); g.fillStyle = i % 3 ? led : '#ffb020'; g.fillRect(w - 14, y + 10, 6, 4);
        if (kind === 'gpu') { g.fillStyle = led; g.globalAlpha = 0.6; g.fillRect(8, y + unit - 5, w - 24, 3); g.globalAlpha = 1; }
      }
    });
  }
  function rackEmissive(kind, led) {
    return canvasTex('rackE-' + kind + led, 64, 192, (g, w, h) => {
      g.fillStyle = '#000'; g.fillRect(0, 0, w, h); if (kind === 'empty') return;
      const unit = kind === 'gpu' ? 30 : 14;
      for (let y = 8, i = 0; y < h - unit; y += unit + 3, i++) { g.fillStyle = led; g.fillRect(w - 14, y + 4, 6, 4); g.fillStyle = i % 3 ? led : '#ffb020'; g.fillRect(w - 14, y + 10, 6, 4); if (kind === 'gpu') { g.fillStyle = led; g.globalAlpha = 0.8; g.fillRect(8, y + unit - 5, w - 24, 3); g.globalAlpha = 1; } }
    });
  }
  function labelTex(text, color) {
    return canvasTex('lbl-' + text + color, 512, 96, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(8,8,8,.8)'; g.fillRect(0, 0, w, h); g.strokeStyle = color; g.lineWidth = 4; g.strokeRect(2, 2, w - 4, h - 4); g.fillStyle = color; let fs = 40; do { g.font = `700 ${fs}px "DejaVu Sans Mono", ui-monospace, monospace`; fs -= 2; } while (fs > 18 && g.measureText(text).width > w - 44); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 2); });
  }
  function skyTex() {
    return canvasTex('sky', 16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0d1420'); gr.addColorStop(0.55, '#33405a'); gr.addColorStop(0.82, '#b9764d'); gr.addColorStop(1, '#e2a066'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  }

  // ── materials ──
  let M;
  function mats(vendor) {
    const S = T().MeshStandardMaterial, led = vendor === 'AMD' ? '#ff4b52' : vendor === 'NVIDIA' ? '#8fd400' : '#ff8a45';
    return {
      led,
      grass: new S({ map: grass(), roughness: 1 }), soil: new S({ map: soil(), roughness: 1 }), gravel: new S({ map: gravel(), roughness: 1 }),
      asphalt: new S({ map: asphalt(), roughness: 0.9 }), concrete: new S({ map: concrete(), roughness: 0.95 }), slab: new S({ color: '#8f8b84', roughness: 0.9 }),
      panel: new S({ map: panel(), roughness: 0.7, metalness: 0.1 }), dpanel: new S({ map: darkPanel(), roughness: 0.6, metalness: 0.2 }),
      steel: new S({ color: '#6d7278', roughness: 0.45, metalness: 0.7 }), galv: new S({ color: '#a7abae', roughness: 0.5, metalness: 0.6 }),
      orange: new S({ color: '#FF6A13', roughness: 0.5 }), ember: new S({ color: '#B84400', roughness: 0.6 }),
      cabin: new S({ map: corrugated(), color: '#e0e0e0', roughness: 0.6, metalness: 0.2 }), cabinO: new S({ map: corrugated(), color: '#ff8a45', roughness: 0.6, metalness: 0.2 }),
      transformer: new S({ color: '#7f8a86', roughness: 0.5, metalness: 0.4 }), porcelain: new S({ color: '#6b4636', roughness: 0.3 }),
      floor: new S({ map: floorTiles(), roughness: 0.7 }), rackBody: new S({ color: '#141518', roughness: 0.5, metalness: 0.5 }),
      gen: new S({ color: '#e8b52a', roughness: 0.55, metalness: 0.2 }), genGrey: new S({ map: corrugated(), color: '#9aa0a3', roughness: 0.6, metalness: 0.3 }),
      chiller: new S({ color: '#d7dad8', roughness: 0.5, metalness: 0.4 }), fan: new S({ color: '#2a2c2f', roughness: 0.6, metalness: 0.3 }),
      pipeCold: new S({ color: '#2f8fd8', roughness: 0.35, metalness: 0.5 }), pipeHot: new S({ color: '#d9662b', roughness: 0.35, metalness: 0.5 }),
      tray: new S({ color: '#f0b323', roughness: 0.5, metalness: 0.4 }), fibre: new S({ color: '#ffd23f', emissive: '#ffb000', emissiveIntensity: 0.4 }),
      ups: new S({ color: '#d4d2cc', roughness: 0.6 }), dark: new S({ color: '#202225', roughness: 0.7 }),
      glass: new S({ color: '#9fb7c9', roughness: 0.1, metalness: 0.8, transparent: true, opacity: 0.35 }),
      window: new S({ color: '#ffcf8a', emissive: '#ffb45e', emissiveIntensity: 1.1 }), screen: new S({ color: '#163c2a', emissive: '#3DD68C', emissiveIntensity: 0.9 }),
      cut: new S({ color: '#FF6A13', roughness: 0.6, emissive: '#5a2000', emissiveIntensity: 0.3 }), tree: new S({ color: '#2f4a26', roughness: 1 }), tree2: new S({ color: '#3b5a2b', roughness: 1 }), trunk: new S({ color: '#4a3524', roughness: 1 }),
      cone: new S({ color: '#ff6a13', roughness: 0.6 }), white: new S({ color: '#f1efe8', roughness: 0.7 }),  hedge: new S({ color: '#3f5f2c', roughness: 1 }),
      glass: new S({ color: '#1d2a33', roughness: 0.15, metalness: 0.6 }), tyre: new S({ color: '#151515', roughness: 0.9 }), lamp: new S({ color: '#fff1c9', emissive: '#ffd27a', emissiveIntensity: 1.4 }),
      paint: new S({ color: '#f1efe8', roughness: 0.8 }),
    };
  }

  // ── geometry helpers ──
  function box(g, w, h, d, m, x, y, z, opts = {}) {
    const mesh = new (T().Mesh)(new (T().BoxGeometry)(w, h, d), m);
    mesh.position.set(x, y + h / 2, z); mesh.castShadow = opts.cast !== false; mesh.receiveShadow = true;
    if (opts.ry) mesh.rotation.y = opts.ry;
    g.add(mesh); return mesh;
  }
  function cyl(g, r1, r2, h, m, x, y, z, seg = 12, rot) {
    const mesh = new (T().Mesh)(new (T().CylinderGeometry)(r1, r2, h, seg), m);
    mesh.position.set(x, y + h / 2, z); mesh.castShadow = true; mesh.receiveShadow = true;
    if (rot) { mesh.rotation.set(rot[0], rot[1], rot[2]); mesh.position.set(x, y, z); }
    g.add(mesh); return mesh;
  }
  function plane(g, w, d, m, x, y, z) {
    const mesh = new (T().Mesh)(new (T().PlaneGeometry)(w, d), m);
    mesh.rotation.x = -Math.PI / 2; mesh.position.set(x, y, z); mesh.receiveShadow = true; g.add(mesh); return mesh;
  }
  // A beam between two points
  function beam(g, a, b, r, m, seg = 6) {
    const A = new (T().Vector3)(...a), B = new (T().Vector3)(...b), len = A.distanceTo(B);
    const mesh = new (T().Mesh)(new (T().CylinderGeometry)(r, r, len, seg), m);
    mesh.position.copy(A).add(B).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new (T().Vector3)(0, 1, 0), B.clone().sub(A).normalize());
    mesh.castShadow = true; g.add(mesh); return mesh;
  }
  function pipe(g, pts, r, m) {
    const curve = new (T().CatmullRomCurve3)(pts.map(p => new (T().Vector3)(...p)), false, 'catmullrom', 0.05);
    const mesh = new (T().Mesh)(new (T().TubeGeometry)(curve, pts.length * 12, r, 8, false), m);
    mesh.castShadow = true; g.add(mesh); return mesh;
  }
  // Sagging power cable between two points
  function cable(g, a, b, sag, m) {
    const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(Math.PI * t) * sag, a[2] + (b[2] - a[2]) * t]); }
    return pipe(g, pts, 0.035, m);
  }
  function tree(g, x, z, s) {
    cyl(g, 0.12 * s, 0.16 * s, 1.0 * s, M.trunk, x, 0, z, 6);
    const c1 = new (T().Mesh)(new (T().ConeGeometry)(1.0 * s, 2.2 * s, 7), R(0, 1, x * z) > 0.5 ? M.tree : M.tree2); c1.position.set(x, 1.9 * s, z); c1.castShadow = true; g.add(c1);
    const c2 = new (T().Mesh)(new (T().ConeGeometry)(0.75 * s, 1.7 * s, 7), M.tree2); c2.position.set(x, 2.8 * s, z); c2.castShadow = true; g.add(c2);
  }

  // ── campus layout (x right, z toward the viewer, metres-ish, compressed like a model) ──
  const A = { x0: -15, x1: 5, z0: -9, z1: 4, h: 6 };       // data hall A
  const B = { x0: 9, x1: 21, z0: 4, z1: 13, h: 6 };        // data hall B (expansion)
  const ROWS_A = [-6.6, -3.0, 0.6];                         // rack rows in hall A (z of the rack front)

  // Data hall: slab, back walls (cutaway towards the viewer), steel frame, roof trusses, orange section cut.
  function hall(g, H, floor) {
    const w = H.x1 - H.x0, d = H.z1 - H.z0, cx = (H.x0 + H.x1) / 2, cz = (H.z0 + H.z1) / 2;
    box(g, w + 0.6, 0.4, d + 0.6, M.slab, cx, 0, cz);
    box(g, w, H.h, 0.3, M.panel, cx, 0.4, H.z0 + 0.15);                 // back wall
    box(g, 0.3, H.h, d, M.panel, H.x0 + 0.15, 0.4, cz);                 // left wall
    box(g, w, 1.1, 0.3, M.dpanel, cx, 0.4, H.z1 - 0.15);                // front wall cut low
    box(g, 0.3, 1.1, d, M.dpanel, H.x1 - 0.15, 0.4, cz);                // right wall cut low
    box(g, w, 0.08, 0.32, M.cut, cx, 1.5, H.z1 - 0.15, { cast: false }); box(g, 0.32, 0.08, d, M.cut, H.x1 - 0.15, 1.5, cz, { cast: false });
    for (let x = H.x0; x <= H.x1 + 0.01; x += w / 4) { box(g, 0.35, H.h, 0.35, M.steel, x, 0.4, H.z1); box(g, 0.35, H.h, 0.35, M.steel, x, 0.4, H.z0); }
    for (let z = H.z0; z <= H.z1 + 0.01; z += d / 3) { box(g, 0.35, H.h, 0.35, M.steel, H.x1, 0.4, z); box(g, 0.35, H.h, 0.35, M.steel, H.x0, 0.4, z); }
    const top = H.h + 0.4;
    box(g, w, 0.35, 0.35, M.steel, cx, top, H.z1); box(g, 0.35, 0.35, d, M.steel, H.x1, top, cz); box(g, w, 0.35, 0.35, M.steel, cx, top, H.z0); box(g, 0.35, 0.35, d, M.steel, H.x0, top, cz);
    for (let x = H.x0 + w / 4; x < H.x1 - 0.1; x += w / 4) { box(g, 0.25, 0.5, d, M.steel, x, top, cz); }   // roof trusses
    // a strip of roof at the back so the building reads as a building
    box(g, w + 0.4, 0.25, 2.2, M.dpanel, cx, top + 0.5, H.z0 + 1.1);
    if (floor) plane(g, w - 0.6, d - 0.6, M.floor, cx, 0.42, cz);
  }
  function rackRow(g, x0, n, z, kind, anim) {
    const led = M.led, w = 0.8, d = 1.3, h = 2.7;
    const front = new (T().MeshStandardMaterial)({ map: rackFront(kind, led), emissiveMap: kind === 'empty' ? null : rackEmissive(kind, led), emissive: kind === 'empty' ? '#000' : '#ffffff', emissiveIntensity: kind === 'empty' ? 0 : 1.2, roughness: 0.5, metalness: 0.4 });
    const mats6 = [M.rackBody, M.rackBody, M.rackBody, M.rackBody, front, M.rackBody];
    for (let i = 0; i < n; i++) {
      const m = new (T().Mesh)(new (T().BoxGeometry)(w, h, d), mats6); m.position.set(x0 + i * (w + 0.04), 0.42 + h / 2, z - d / 2); m.castShadow = true; m.receiveShadow = true; g.add(m);
    }
    if (kind !== 'empty') {
      const glow = new (T().MeshBasicMaterial)({ color: led });
      const strip = new (T().Mesh)(new (T().BoxGeometry)(n * (w + 0.04), 0.14, 0.14), glow); strip.position.set(x0 + (n - 1) * (w + 0.04) / 2, 0.42 + h + 0.05, z + 0.02); g.add(strip);
      const halo = new (T().Mesh)(new (T().PlaneGeometry)(n * (w + 0.04), 1.6), new (T().MeshBasicMaterial)({ color: led, transparent: true, opacity: 0.28, depthWrite: false })); halo.rotation.x = -Math.PI / 2; halo.position.set(strip.position.x, 0.45, z + 0.8); g.add(halo);
      if (anim) anim.push(t => { front.emissiveIntensity = 1.0 + 0.35 * Math.sin(t * 3 + z); halo.material.opacity = 0.24 + 0.08 * Math.sin(t * 2 + z); });
    }
    // hot-aisle containment roof over the pair of rows
    return front;
  }

  // ── stage builders: each adds its parts to its own group so a new stage can animate in ──
  function buildStage(k, g, ctx) {
    const { anim, vendor, n } = ctx;
    switch (k) {
      case 0: { // plot: fence, site road, cabin, stakes, cones
        const fence = new (T().MeshStandardMaterial)({ color: '#9aa3a8', transparent: true, opacity: 0.35, side: T().DoubleSide, roughness: 0.6, metalness: 0.5 });
        const F = [[-25, -17], [25, -17], [25, 17], [-25, 17]];
        for (let i = 0; i < 4; i++) {
          const [ax, az] = F[i], [bx, bz] = F[(i + 1) % 4], len = Math.hypot(bx - ax, bz - az), steps = Math.round(len / 3);
          for (let s = 0; s <= steps; s++) { if (i === 2 && s > steps * 0.3 && s < steps * 0.46) continue; cyl(g, 0.06, 0.06, 2, M.galv, ax + (bx - ax) * s / steps, 0, az + (bz - az) * s / steps, 6); }
          const pl = new (T().Mesh)(new (T().PlaneGeometry)(len, 1.9), fence); pl.position.set((ax + bx) / 2, 1, (az + bz) / 2); pl.rotation.y = -Math.atan2(bz - az, bx - ax); g.add(pl);
        }
        if (n < 16) { box(g, 6, 2.5, 2.4, M.cabinO, 17.5, 0, 14.5); box(g, 0.9, 1.8, 0.05, M.dark, 16, 0.3, 15.72, { cast: false }); box(g, 1.6, 0.8, 0.05, M.window, 18.6, 1.1, 15.72, { cast: false }); }
        if (n < 4) [[A.x0, A.z0], [A.x1, A.z0], [A.x1, A.z1], [A.x0, A.z1]].forEach(([x, z]) => { cyl(g, 0.05, 0.05, 1.2, M.white, x, 0, z, 5); box(g, 0.3, 0.1, 0.02, M.orange, x, 1.0, z + 0.05, { cast: false }); });
        [[-4, 14], [-2.5, 14.6], [-1, 14]].forEach(([x, z]) => { const c = new (T().Mesh)(new (T().ConeGeometry)(0.25, 0.7, 10), M.cone); c.position.set(x, 0.35, z); c.castShadow = true; g.add(c); });
        break;
      }
      case 1: { // substation with transformers, gantry and a lattice pylon bringing the line in
        plane(g, 12, 9, M.gravel, 16, 0.04, -11.5);
        [[13.2, -12], [17.2, -12]].forEach(([x, z]) => {
          box(g, 2.4, 2.2, 1.8, M.transformer, x, 0, z);
          for (let i = 0; i < 7; i++) box(g, 0.06, 1.7, 0.5, M.transformer, x - 1.05 + i * 0.35, 0.2, z + 1.15);
          for (let i = 0; i < 3; i++) { cyl(g, 0.09, 0.12, 0.9, M.porcelain, x - 0.7 + i * 0.7, 2.2, z - 0.3, 8); }
          box(g, 2.6, 0.2, 2.0, M.concrete, x, 0, z);
        });
        // gantry
        [[11.5, -14], [19, -14]].forEach(([x, z]) => beam(g, [x, 0, z], [x, 5, z], 0.12, M.galv)); beam(g, [11.5, 5, -14], [19, 5, -14], 0.12, M.galv);
        // lattice pylon
        const px = 22.5, pz = -15.5, H = 12, legs = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
        legs.forEach(([a, b]) => beam(g, [px + a * 1.2, 0, pz + b * 1.2], [px + a * 0.25, H, pz + b * 0.25], 0.07, M.galv, 4));
        for (let y = 1.5; y < H; y += 2) { const s = 1.2 - (y / H) * 0.95; legs.forEach(([a, b], i) => { const [c, d] = legs[(i + 1) % 4]; beam(g, [px + a * s, y, pz + b * s], [px + c * s, y + 1.6, pz + d * s], 0.035, M.galv, 4); }); }
        [9, 11].forEach(y => beam(g, [px - 3, y, pz], [px + 3, y, pz], 0.08, M.galv, 4));
        [-3, 3].forEach(dx => { cable(g, [px + dx, 9, pz], [40, 11, -40], 1.8, M.dark); });
        [-2.5, 2.5].forEach(dx => cable(g, [px + dx, 11, pz], [40, 13, -42], 1.8, M.dark));
        [-3, 3].forEach((dx, i) => cable(g, [px + dx, 9, pz], [i ? 19 : 11.5, 5, -14], 1.0, M.dark));
        break;
      }
      case 2: hall(g, A, false); break;
      case 3: plane(g, A.x1 - A.x0 - 0.6, A.z1 - A.z0 - 0.6, M.floor, (A.x0 + A.x1) / 2, 0.42, (A.z0 + A.z1) / 2); break;
      case 4: { // UPS and battery room along the back wall (grey space)
        for (let i = 0; i < 6; i++) box(g, 0.9, 2.0, 0.9, M.ups, A.x0 + 1.2 + i * 1.0, 0.42, A.z0 + 1.0);
        for (let i = 0; i < 6; i++) box(g, 0.08, 0.3, 0.02, i % 2 ? M.screen : M.window, A.x0 + 1.2 + i * 1.0, 1.7, A.z0 + 1.46, { cast: false });
        break;
      }
      case 5: { // generators with exhaust stacks and a fuel tank
        [-7.5, -3.5, 0.5].forEach(z => { box(g, 3.4, 2.6, 2.4, M.genGrey, -20.5, 0, z); cyl(g, 0.22, 0.22, 1.4, M.steel, -19.6, 2.6, z - 0.5, 10); box(g, 3.6, 0.2, 2.6, M.concrete, -20.5, 0, z); });
        cyl(g, 0.9, 0.9, 4.5, M.white, -20.5, 0.9, 5, 16, [0, 0, Math.PI / 2]);
        break;
      }
      case 6: { // dry coolers / chillers on a pad, fans spin
        box(g, 11, 0.3, 6, M.concrete, 16, 0, -1.5);
        [12.5, 16, 19.5].forEach(x => {
          box(g, 2.8, 1.8, 5, M.chiller, x, 0.3, -1.5);
          [-1.4, 0, 1.4].forEach(dz => { const r = new (T().Mesh)(new (T().CylinderGeometry)(0.6, 0.6, 0.1, 16), M.dark); r.position.set(x, 2.15, -1.5 + dz); g.add(r);
            const f = new (T().Group)(); for (let b = 0; b < 4; b++) { const bl = new (T().Mesh)(new (T().BoxGeometry)(1.0, 0.03, 0.18), M.fan); bl.rotation.y = b * Math.PI / 4; f.add(bl); } f.position.set(x, 2.22, -1.5 + dz); g.add(f); anim.push(t => { f.rotation.y = t * 6 + dz; }); });
        });
        break;
      }
      case 7: { // CDUs inside, supply and return pipes from the coolers into the hall
        ROWS_A.forEach(z => box(g, 1.2, 2.3, 1.3, M.chiller, A.x1 - 2.6, 0.42, z - 0.65));
        for (let x = 5.5; x <= 11.5; x += 2) { beam(g, [x, 0, 1.1], [x, 1.9, 1.1], 0.06, M.galv, 4); beam(g, [x, 0, 1.6], [x, 1.9, 1.6], 0.06, M.galv, 4); box(g, 0.1, 0.08, 0.9, M.galv, x, 1.9, 1.35); }
        pipe(g, [[12.5, 1.2, 1.1], [9, 1.2, 1.1], [6.5, 1.2, 1.1], [4.2, 1.2, 1.1], [4.2, 1.2, -6.8]], 0.16, M.pipeCold);
        pipe(g, [[12.5, 1.6, 1.6], [9, 1.6, 1.6], [6.8, 1.6, 1.6], [4.6, 1.6, 1.6], [4.6, 1.6, -6.8]], 0.16, M.pipeHot);
        break;
      }
      case 8: ROWS_A.forEach(z => rackRow(g, A.x0 + 3.2, 10, z, n > 10 && z === ROWS_A[0] || n > 16 ? 'gpu' : 'empty', anim)); break;
      case 9: { // overhead cable trays and the spine run, fibre glows
        ROWS_A.forEach(z => { box(g, 8.6, 0.1, 0.6, M.tray, A.x0 + 7.4, 3.5, z - 0.65, { cast: false }); box(g, 8.6, 0.06, 0.14, M.fibre, A.x0 + 7.4, 3.6, z - 0.65, { cast: false }); });
        box(g, 0.6, 0.1, 8.4, M.tray, A.x0 + 2.6, 3.5, -3.2, { cast: false });
        break;
      }
      case 10: break; // first GPU row is drawn by the rack stage (its front switches to servers)
      case 11: rackRow(g, A.x0 + 7.6, 5, A.z0 + 2.3, 'storage', null); break;
      case 12: case 13: { // software layers float over the hall
        const layers = k === 12 ? (vendor === 'AMD' ? ['amdgpu · ROCm', 'HIP · RCCL · PyTorch'] : vendor === 'NVIDIA' ? ['Driver · CUDA', 'CUDA-X · NCCL · PyTorch'] : ['Driver · CUDA / ROCm', 'NCCL / RCCL · PyTorch']) : ['Slurm · Kubernetes'];
        layers.forEach((txt, i) => {
          const y = 8.2 + (k === 12 ? i : 2) * 2.4;
          const m = new (T().MeshBasicMaterial)({ map: labelTex(txt, i === 0 && k === 12 ? '#FF6A13' : '#F4F0E8'), transparent: true, opacity: 0.92, side: T().DoubleSide, depthWrite: false, depthTest: false });
          const p = new (T().Mesh)(new (T().PlaneGeometry)(8.5, 1.6), m); p.renderOrder = 10; p.position.set(-5, y, -11); p.rotation.x = -0.2; g.add(p);
          anim.push(t => { p.position.y = y + Math.sin(t * 1.2 + i) * 0.12; });
        });
        break;
      }
      case 14: { // operations centre with glowing windows
        box(g, 8, 3.2, 4.5, M.panel, -16, 0, 12); box(g, 8.4, 0.3, 4.9, M.dpanel, -16, 3.2, 12);
        for (let i = 0; i < 5; i++) box(g, 1.1, 1.1, 0.05, M.window, -19.2 + i * 1.6, 1.3, 14.27, { cast: false });
        cyl(g, 0.05, 0.05, 2, M.galv, -13, 3.5, 11, 6); const d = new (T().Mesh)(new (T().SphereGeometry)(0.5, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.white); d.position.set(-13, 5.3, 11); d.rotation.x = Math.PI * 0.75; g.add(d);
        break;
      }
      case 15: { // online: a light column from the hall
        const m = new (T().MeshBasicMaterial)({ color: '#FF6A13', transparent: true, opacity: 0.18, depthWrite: false });
        const c = new (T().Mesh)(new (T().CylinderGeometry)(0.5, 1.6, 14, 24, 1, true), m); c.position.set(-5, 13, -2.5); g.add(c);
        anim.push(t => { m.opacity = 0.14 + 0.08 * Math.sin(t * 2); });
        break;
      }
      case 16: break; // rows 2–3 switch to servers in the rack stage
      case 17: { hall(g, B, true); [6.6, 9.4].forEach(z => rackRow(g, B.x0 + 1.0, 12, z, 'gpu', anim)); rackRow(g, B.x0 + 1.0, 12, 12.2, n > 18 ? 'gpu' : 'empty', anim); break; }
      case 18: { // second transformer and a second cooler pad between hall A and the road
        box(g, 2.4, 2.2, 1.8, M.transformer, 21.2, 0, -12); for (let i = 0; i < 7; i++) box(g, 0.06, 1.7, 0.5, M.transformer, 20.15 + i * 0.35, 0.2, -10.85);
        box(g, 12, 0.3, 4, M.concrete, -5, 0, 9.5);
        [-9, -5, -1].forEach(x => { box(g, 3, 1.6, 3, M.chiller, x, 0.3, 9.5); [-0.7, 0.7].forEach(dz => { const f = new (T().Group)(); for (let b = 0; b < 4; b++) { const bl = new (T().Mesh)(new (T().BoxGeometry)(0.9, 0.03, 0.16), M.fan); bl.rotation.y = b * Math.PI / 4; f.add(bl); } f.position.set(x, 1.96, 9.5 + dz); g.add(f); anim.push(t => { f.rotation.y = t * 6 + x; }); }); });
        break; }
      case 19: { // fibre trench to customers with light pulses
        const m = new (T().MeshBasicMaterial)({ color: '#FF6A13' });
        const dots = []; for (let i = 0; i < 8; i++) { const s = new (T().Mesh)(new (T().SphereGeometry)(0.18, 8, 6), m); g.add(s); dots.push(s); }
        box(g, 0.4, 0.05, 13, M.ember, 7.6, 0.02, 10.5, { cast: false }); box(g, 1.2, 0.5, 1.2, M.concrete, 7.6, 0, 17.6);
        anim.push(t => dots.forEach((s, i) => { const u = ((t * 0.35 + i / dots.length) % 1); s.position.set(7.6, 0.25, 4 + u * 13.5); }));
        break;
      }
    }
  }

  // ── vehicles and the life of the site ──
  const CARS = ['#c9ccd0', '#2b3a4a', '#8a1f1f', '#f1efe8', '#3a3d41', '#556b7a', '#b9a27a'];
  function wheels(g, xs, w, r) { xs.forEach(x => [-1, 1].forEach(sd => cyl(g, r, r, 0.22, M.tyre, x, r, sd * w / 2, 10, [Math.PI / 2, 0, 0]))); }
  function car(color) { // faces +x
    const g = new (T().Group)(); const body = new (T().MeshStandardMaterial)({ color, roughness: 0.35, metalness: 0.5 });
    box(g, 2.1, 0.55, 0.95, body, 0, 0.22, 0); box(g, 1.15, 0.42, 0.86, M.glass, -0.1, 0.77, 0); wheels(g, [-0.68, 0.68], 0.9, 0.2); return g;
  }
  function truck(kind) { // semi with a white box trailer, or a yellow dump truck
    const g = new (T().Group)(), cabM = kind === 'dump' ? M.gen : M.orange;
    box(g, 1.2, 1.3, 1.15, cabM, 1.9, 0.35, 0); box(g, 0.05, 0.5, 0.95, M.glass, 2.51, 1.0, 0, { cast: false });
    if (kind === 'dump') { box(g, 2.6, 0.9, 1.2, M.gen, 0, 0.55, 0); box(g, 2.4, 0.25, 1.0, M.soil, 0, 1.4, 0, { cast: false }); wheels(g, [1.9, 0.5, -0.8], 1.1, 0.3); }
    else { box(g, 4.4, 1.5, 1.2, M.white, -0.9, 0.45, 0); box(g, 4.4, 0.18, 1.22, M.orange, -0.9, 1.4, 0, { cast: false }); wheels(g, [1.9, -2.2, -2.8], 1.1, 0.3); }
    return g;
  }
  // Moves an object along a path: loop = drive on, otherwise drive in, wait, back out, wait.
  function drive(anim, o, pts, speed, opt = {}) {
    const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const total = L[L.length - 1], wait = opt.wait || 0, run = total / speed, cyc = opt.loop ? run : 2 * run + 2 * wait;
    const at = d => { let i = 1; while (i < L.length - 1 && L[i] < d) i++; const a = pts[i - 1], b = pts[i], u = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[1] - a[1], b[0] - a[0])]; };
    const put = d => { const [x, z, h] = at(Math.max(0, Math.min(total, d))); o.position.set(x, 0, z); o.rotation.y = -h; };
    anim.push(t => {
      let c = ((t + (opt.offset || 0)) % cyc + cyc) % cyc;
      if (opt.loop) return put(c * speed);
      if (c < run) put(c * speed); else if ((c -= run) < wait) put(total); else if ((c -= wait) < run) put(total - c * speed); else put(0);
    });
    put(0);
  }
  function site(g, n, anim) {
    const paved = n >= 10;
    // entry road from the public road through the gate, then along the front of hall A
    plane(g, 3, 15.5, paved ? M.asphalt : M.gravel, 4.5, 0.028, 13.25).material = paved ? new (T().MeshStandardMaterial)({ color: '#36383b', roughness: 0.9 }) : M.gravel;
    if (n >= 2) plane(g, 23, 2.6, paved ? new (T().MeshStandardMaterial)({ color: '#36383b', roughness: 0.9 }) : M.gravel, -5.5, 0.029, 5.4);
    if (paved) { for (let z = 7; z < 20; z += 2.2) box(g, 0.12, 0.01, 1.1, M.paint, 4.5, 0.03, z, { cast: false }); for (let x = -16; x < 5; x += 2.2) box(g, 1.1, 0.01, 0.12, M.paint, x, 0.031, 5.4, { cast: false }); }
    // traffic on the public road, always
    [[0, 20.1, 9, 10.5], [5, 21.9, 8, 13], [2, 20.1, 9, 4], [3, 21.9, 8, 20]].forEach(([i, z, sp, off]) => {
      const v = car(CARS[i]); g.add(v);
      const p = z < 21 ? [[-95, z], [95, z]] : [[95, z], [-95, z]]; drive(anim, v, p, sp, { loop: true, offset: off });
    });
    // construction: a dump truck runs soil out of the site, an excavator digs the foundations
    if (n >= 1 && n <= 9) { const d = truck('dump'); g.add(d); drive(anim, d, [[-60, 20.1], [2.5, 20.1], [4.5, 18], [4.5, 7.5], [-6, 6.8]], 6, { wait: 3, offset: 9 }); }
    if (n >= 1 && n <= 4) {
      const ex = new (T().Group)(); ex.position.set(-9, 0, 7.2); g.add(ex);
      box(ex, 2.4, 0.45, 1.6, M.tyre, 0, 0, 0); const top = new (T().Group)(); top.position.y = 0.5; ex.add(top);
      box(top, 1.9, 1.0, 1.5, M.gen, -0.3, 0, 0); box(top, 0.8, 0.8, 0.7, M.glass, 0.35, 1.0, 0.3);
      const arm = new (T().Group)(); arm.position.set(0.6, 1.0, -0.3); top.add(arm); box(arm, 2.6, 0.3, 0.3, M.gen, 1.3, 0, 0);
      const stick = new (T().Group)(); stick.position.set(2.6, 0.15, 0); arm.add(stick); box(stick, 0.25, 1.9, 0.25, M.gen, 0, -1.9, 0); box(stick, 0.6, 0.45, 0.6, M.dark, 0.15, -2.2, 0);
      anim.push(t => { top.rotation.y = -1.2 + Math.sin(t * 0.5) * 0.9; arm.rotation.z = 0.35 + Math.sin(t * 1.0) * 0.25; stick.rotation.z = -0.3 + Math.sin(t * 1.0 + 1) * 0.3; });
      // spoil heap
      const heap = new (T().Mesh)(new (T().ConeGeometry)(2.2, 1.4, 9), M.soil); heap.position.set(-13, 0.7, 7.8); heap.castShadow = true; g.add(heap);
    }
    if (!paved) return;
    // gatehouse with a barrier that lifts for the truck
    box(g, 2.2, 2.4, 1.8, M.panel, 8.1, 0, 16); box(g, 2.5, 0.2, 2.1, M.dpanel, 8.1, 2.4, 16); box(g, 0.05, 0.8, 1.2, M.window, 6.97, 1.2, 16, { cast: false });
    const bar = new (T().Group)(); bar.position.set(6.3, 0.95, 16.6); g.add(bar); box(bar, 3.4, 0.09, 0.09, M.orange, -1.7, 0, 0, { cast: false });
    // a semi brings servers to the loading dock at the hall front
    box(g, 3.2, 0.9, 1.4, M.concrete, 1.8, 0, 4.7); box(g, 3.6, 0.15, 2.2, M.dpanel, 1.8, 3.2, 5.0); box(g, 2.4, 2.2, 0.06, M.dark, 1.8, 0.9, 4.02, { cast: false });
    const tr = truck('semi'); g.add(tr); drive(anim, tr, [[-60, 20.1], [2.6, 20.1], [4.5, 18], [4.5, 11], [3.2, 8.6], [1.8, 6.4]], 5.5, { wait: 5, offset: 11 });
    anim.push(() => { const z = tr.position.z, x = tr.position.x; bar.rotation.z = (x > 2 && z > 13 && z < 20) ? -1.35 : 0; });
    // staff parking: more cars as the campus comes alive
    if (n >= 9) {
      const pk = new (T().MeshStandardMaterial)({ color: '#3a3c3f', roughness: 0.9 }); plane(g, 12, 3.8, pk, -5, 0.03, 14.6);
      for (let i = 0; i <= 5; i++) box(g, 0.08, 0.01, 2.6, M.paint, -11 + i * 2.4, 0.033, 14.8, { cast: false });
      const cnt = Math.min(5, 1 + Math.floor((n - 8) / 2));
      for (let i = 0; i < cnt; i++) { const c = car(CARS[(i * 3 + 1) % CARS.length]); c.position.set(-9.8 + [0, 2, 4, 1, 3][i] * 2.4, 0, 14.9); c.rotation.y = Math.PI / 2; g.add(c); }
      plane(g, 2, 1.6, pk, 2, 0.031, 14.6);
    }
    // street lights along the roads
    [[-14, 7], [-6, 7], [2, 7], [6.4, 11], [6.4, 15], [-11.6, 16.8], [0.6, 16.8]].forEach(([x, z]) => { cyl(g, 0.06, 0.08, 3.6, M.steel, x, 0, z, 6); box(g, 0.6, 0.12, 0.25, M.lamp, x - 0.2, 3.6, z, { cast: false }); });
    // landscaping once the campus is live: hedges along the fence, round trees by the parking
    if (n >= 15) {
      [[-14.5, 16.3, 18], [16, 16.3, 16]].forEach(([x, z, w]) => box(g, w, 0.7, 0.6, M.hedge, x, 0, z));
      [[-12.6, 13.4], [1.6, 12.8], [-23, 12], [-23, -2], [-23, -12], [23, -6]].forEach(([x, z]) => { cyl(g, 0.1, 0.12, 1.2, M.trunk, x, 0, z, 6); const c = new (T().Mesh)(new (T().SphereGeometry)(0.9, 10, 8), M.tree); c.position.set(x, 1.9, z); c.castShadow = true; g.add(c); });
    }
  }

  function makeScene(n, opts) {
    const THREE = T(), scene = new THREE.Scene(), anim = [];
    scene.background = skyTex(); scene.fog = new THREE.Fog('#7a6050', 90, 190);
    const hemi = new THREE.HemisphereLight('#a9b8d6', '#3b3224', 0.42); scene.add(hemi);
    const sun = new THREE.DirectionalLight('#ffc98f', 2.3); sun.position.set(-52, 30, 22); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); const sc = sun.shadow.camera; sc.left = -38; sc.right = 38; sc.top = 30; sc.bottom = -30; sc.near = 1; sc.far = 140; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
    scene.add(sun); scene.add(sun.target);
    const fill = new THREE.DirectionalLight('#8fb0ff', 0.35); fill.position.set(30, 20, -20); scene.add(fill);
    // ground: grass field, construction soil inside the plot, public road in front
    const ground = new THREE.Group(); scene.add(ground);
    plane(ground, 260, 260, M.grass, 0, 0, 0);
    plane(ground, 50, 34, n >= 15 ? M.grass : M.soil, 0, 0.02, 0);
    site(ground, n, anim);
    const road = plane(ground, 200, 4.5, M.asphalt, 0, 0.03, 21); road.material.map.repeat.set(30, 1);
    // trees around the site and beyond, deterministic
    for (let i = 0; i < 46; i++) { const a = R(0, Math.PI * 2, i + 3), r = R(30, 70, i + 7), x = Math.cos(a) * r * 1.2, z = Math.sin(a) * r; if (z > 17 && z < 25) continue; if (x > 18 && z < -10) continue; tree(ground, x, z, R(1.1, 1.9, i)); }
    [[-28, 6], [-27, -6], [-29, 14], [28, 8], [29, -2], [-6, -22], [6, -23], [-14, -21]].forEach(([x, z], i) => tree(ground, x, z, 1.4 + (i % 3) * 0.25));
    // "AI FACTORY" sign board on the empty plot
    if (n === 0) { cyl(ground, 0.07, 0.07, 2.4, M.steel, -3, 0, 13, 6); cyl(ground, 0.07, 0.07, 2.4, M.steel, 1, 0, 13, 6); const sm = new THREE.MeshStandardMaterial({ map: labelTex('AI FACTORY · SOON', '#FF6A13'), roughness: 0.6 }); const sb = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.0, 0.1), [M.dark, M.dark, M.dark, M.dark, sm, M.dark]); sb.position.set(-1, 2.3, 13); sb.castShadow = true; ground.add(sb); }
    const groups = [];
    for (let k = 0; k < n; k++) { const g = new THREE.Group(); g.userData.stage = k; buildStage(k, g, { anim, vendor: opts.vendor, n }); scene.add(g); groups[k] = g; }
    // The next stage stands faintly in place, like a blueprint of what the next lesson pays for.
    if (opts.ghost !== false && n < 20) {
      const g = new THREE.Group(); g.userData.stage = n; buildStage(n, g, { anim: [], vendor: opts.vendor, n: n + 1 });
      const gm = new THREE.MeshBasicMaterial({ color: '#FF6A13', transparent: true, opacity: 0.16, depthWrite: false });
      const ge = new THREE.LineBasicMaterial({ color: '#FF8A45', transparent: true, opacity: 0.55 });
      const add = [];
      g.traverse(o => { if (o.isMesh) { o.material = gm; o.castShadow = false; o.receiveShadow = false; if (o.geometry.type === 'BoxGeometry') add.push([o, new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry), ge)]); } });
      add.forEach(([o, l]) => o.add(l));
      anim.push(t => { gm.opacity = 0.12 + 0.07 * Math.sin(t * 2.2); });
      scene.add(g); groups[n] = g;
    }
    if (opts.hot && n > 10) { const hl = new THREE.PointLight('#ff3b2f', 3, 18, 2); hl.position.set(-5, 3.5, -3); scene.add(hl); anim.push(t => { hl.intensity = 2 + 2 * Math.sin(t * 4); }); }
    // Tower crane while the building and plant go up
    if (n >= 2 && n <= 9) {
      const g = new THREE.Group(), x = 8, z = -12, H = 18;
      for (let y = 0; y < H; y += 1.5) { [[-0.6, -0.6], [0.6, -0.6], [0.6, 0.6], [-0.6, 0.6]].forEach(([a, b]) => beam(g, [x + a, y, z + b], [x + a, y + 1.5, z + b], 0.06, M.orange, 4)); beam(g, [x - 0.6, y, z - 0.6], [x + 0.6, y + 1.5, z + 0.6], 0.03, M.orange, 4); }
      const jib = new THREE.Group(); jib.position.set(x, H, z); g.add(jib);
      const jb = new THREE.Mesh(new THREE.BoxGeometry(24, 0.8, 0.8), M.orange); jb.position.set(-8, 0.4, 0); jb.castShadow = true; jib.add(jb);
      const cw = new THREE.Mesh(new THREE.BoxGeometry(2, 1.4, 1.4), M.concrete); cw.position.set(3.5, 0, 0); jib.add(cw);
      const hook = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 10, 4), M.dark); hook.position.set(-14, -5, 0); jib.add(hook);
      const load = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.8, 1.0), M.ember); load.position.set(-14, -10.2, 0); load.castShadow = true; jib.add(load);
      jib.rotation.y = 0.6; anim.push(t => { jib.rotation.y = 0.6 + Math.sin(t * 0.25) * 0.35; });
      scene.add(g);
    }
    return { scene, anim, groups };
  }

  function mount(el, n, opts = {}) {
    const THREE = T(); if (!THREE) return null;
    M = M && M.vendor === opts.vendor ? M : Object.assign(mats(opts.vendor), { vendor: opts.vendor });
    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: !!opts.still });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.98;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(renderer.domElement); renderer.domElement.className = 'fac3d';
    const camera = new THREE.PerspectiveCamera(30, 1, 1, 400);
    let cur = makeScene(n, opts), t0 = performance.now(), raf = 0, visible = true, dropT = -1, dropG = null;
    const size = () => { const w = el.clientWidth || 400, h = Math.round(w * 0.78); renderer.setSize(w, h, false); renderer.domElement.style.width = '100%'; renderer.domElement.style.height = 'auto'; camera.aspect = w / h; camera.updateProjectionMatrix(); };
    // Frame the whole plot at the start, the building and plant while they go up, the whole campus once it grows.
    // The camera looks at what the newest stage built: the substation, the hall interior, the coolers...
    const FOCUS = { 0: [1.12, 0, 1], 1: [0.62, 15, -10], 2: [0.78, -5, -2], 3: [0.55, -5, -2.5], 4: [0.55, -8, -5], 5: [0.6, -18, -2], 6: [0.6, 15, -2], 7: [0.62, 0, -1.5], 8: [0.5, -5, -3], 9: [0.5, -5, -3], 10: [0.46, -5, -3.5], 11: [0.5, -5, -4], 12: [0.62, -5, 0], 13: [0.62, -5, 0], 14: [0.6, -15, 10], 15: [0.95, -3, -1], 16: [0.5, -5, -3], 17: [0.8, 14, 6], 18: [1.2, 2, 1], 19: [1.25, 2, 1] };
    const aim = () => { const f = opts.overview || n === 0 ? (n < 17 ? [1.08, 0, -1] : [1.25, 2, 1]) : FOCUS[Math.min(19, n - 1)]; const [k, tx, tz] = n === 0 ? FOCUS[0] : f; camera.position.set(tx + 36 * k, 52 * k, tz + 50 * k); camera.lookAt(tx, 0, tz); };
    size(); aim();
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function frame(now) {
      const t = (now - t0) / 1000;
      if (!reduce) cur.anim.forEach(f => f(t));
      if (dropG) { const u = Math.min(1, (now - dropT) / 900), e = 1 - Math.pow(1 - u, 3); dropG.position.y = (1 - e) * 14; dropG.scale.setScalar(0.85 + 0.15 * e); if (u >= 1) dropG = null; }
      renderer.render(cur.scene, camera);
      if (!opts.still && visible && el.isConnected) raf = requestAnimationFrame(frame); else raf = 0;
    }
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => { const v = es[0].isIntersecting; visible = v; if (v && !raf) raf = requestAnimationFrame(frame); }) : null;
    if (io) io.observe(el);
    const ro = 'ResizeObserver' in window ? new ResizeObserver(size) : null; if (ro) ro.observe(el);
    // Tap a part of the campus to read about its stage.
    const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
    renderer.domElement.addEventListener('click', e => {
      if (!opts.onPick) return; const r = renderer.domElement.getBoundingClientRect();
      ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ptr, camera);
      const hit = ray.intersectObjects(cur.groups.filter(Boolean), true)[0]; if (!hit) return;
      let o = hit.object; while (o && o.userData.stage === undefined) o = o.parent; if (o) opts.onPick(o.userData.stage);
    });
    raf = requestAnimationFrame(frame);
    function dispose() { cancelAnimationFrame(raf); if (io) io.disconnect(); if (ro) ro.disconnect(); cur.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); renderer.dispose(); renderer.domElement.remove(); }
    return {
      resume() { size(); if (!raf) raf = requestAnimationFrame(frame); },
      set(m, fresh, o2) { if (o2) Object.assign(opts, o2); cur.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); n = m; cur = makeScene(m, opts); aim(); if (fresh >= 0 && cur.groups[fresh]) { dropG = cur.groups[fresh]; dropT = performance.now(); } if (!raf) raf = requestAnimationFrame(frame); },
      dispose, canvas: renderer.domElement,
    };
  }
  window.FAC3D = { mount };
})();
