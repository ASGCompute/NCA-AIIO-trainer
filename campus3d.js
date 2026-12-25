// Agentic campus in 3D (three.js r128, the same copy the AI Factory uses, cached offline).
// A round office campus for the people who build and run AI agents: a glass ring of offices around a garden, Agent Cloud
// in the centre, the payment gateway, the tokenization vault, the ASG Pay pavilion and the security centre around it.
// Daylight and white, in ASG colours, so it reads as a different place from the data center at dusk.
// It grows only from XP earned in the Agentic course (campus.js). CAMPUS3D.mount(el, n, opts) draws n built stages;
// returns { set(n, fresh, opts), resume(), dispose(), canvas }, like FAC3D.
(function () {
  'use strict';
  const T = () => window.THREE;
  const R = (a, b, s) => { s = Math.sin(s * 12.9898 + 78.233) * 43758.5453; return a + (s - Math.floor(s)) * (b - a); };
  const PI = Math.PI;

  // ── procedural textures (no downloads) ──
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
  const lawn = () => canvasTex('c-lawn', 256, 256, (g, w, h) => { noise(g, w, h, '#5b7f36', 0.07, 2600, 3, 1); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${R(90, 130, i)},${R(120, 160, i + 1)},${R(50, 70, i + 2)},.16)`; g.beginPath(); g.arc(R(0, w, i + 21), R(0, h, i + 22), R(10, 40, i + 23), 0, 7); g.fill(); } }, [30, 30]);
  const meadow = () => canvasTex('c-meadow', 256, 256, (g, w, h) => { noise(g, w, h, '#66843f', 0.08, 2600, 3, 7); for (let i = 0; i < 80; i++) { g.fillStyle = `rgba(${R(150, 190, i)},${R(150, 175, i + 1)},${R(70, 90, i + 2)},.14)`; g.beginPath(); g.arc(R(0, w, i + 31), R(0, h, i + 32), R(8, 34, i + 33), 0, 7); g.fill(); } }, [40, 40]);
  const stone = () => canvasTex('c-stone', 256, 256, (g, w, h) => { noise(g, w, h, '#d9d4ca', 0.05, 2200, 3, 4); g.strokeStyle = 'rgba(0,0,0,.08)'; g.lineWidth = 1; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * w / 8, 0); g.lineTo(i * w / 8, h); g.moveTo(0, i * h / 8); g.lineTo(w, i * h / 8); g.stroke(); } }, [6, 6]);
  const soil = () => canvasTex('c-soil', 256, 256, (g, w, h) => { noise(g, w, h, '#8f7a5c', 0.09, 3000, 4, 2); }, [8, 8]);
  const asphalt = () => canvasTex('c-asph', 256, 64, (g, w, h) => { noise(g, w, h, '#4a4c4f', 0.06, 2000, 2, 5); g.fillStyle = '#f4f0e8'; for (let x = 8; x < w; x += 48) g.fillRect(x, h / 2 - 1.5, 26, 3); }, [10, 1]);
  // Curved glass facade: white floor slabs, mullions, people and desks behind the glass, a few warm lamps.
  const facade = (inner) => canvasTex('c-fac' + (inner ? 'i' : 'o'), 512, 256, (g, w, h) => {
    const fl = 4, fh = h / fl;
    for (let f = 0; f < fl; f++) {
      const y = f * fh, gr = g.createLinearGradient(0, y, 0, y + fh);
      gr.addColorStop(0, inner ? '#8fb3c9' : '#9cc3dc'); gr.addColorStop(0.6, inner ? '#6e93ab' : '#7aa6c4'); gr.addColorStop(1, '#5d7f96');
      g.fillStyle = gr; g.fillRect(0, y, w, fh);
      // interior: ceiling light strip, desks, people
      g.fillStyle = 'rgba(255,248,230,.55)'; g.fillRect(0, y + fh * 0.16, w, 3);
      for (let i = 0; i < 18; i++) { const x = R(0, w, f * 31 + i + (inner ? 50 : 0)); g.fillStyle = 'rgba(40,48,56,.35)'; g.fillRect(x, y + fh * 0.62, R(16, 34, i + f), fh * 0.08); }
      for (let i = 0; i < 10; i++) { const x = R(0, w, f * 17 + i * 3 + (inner ? 9 : 0)); g.fillStyle = 'rgba(30,34,40,.45)'; g.fillRect(x, y + fh * 0.42, 5, fh * 0.28); g.beginPath(); g.arc(x + 2.5, y + fh * 0.38, 3.2, 0, 7); g.fill(); }
      for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(255,190,120,.35)'; g.fillRect(R(0, w, f * 7 + i * 11), y + fh * 0.2, 40, fh * 0.5); }
      // sky reflection streak
      g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(R(0, w, f + 3), y); g.lineTo(R(0, w, f + 3) + 60, y); g.lineTo(R(0, w, f + 3) + 20, y + fh); g.lineTo(R(0, w, f + 3) - 40, y + fh); g.fill();
      // slab edge
      g.fillStyle = '#f4f2ec'; g.fillRect(0, y + fh - 9, w, 9); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(0, y + fh - 10, w, 1);
    }
    g.fillStyle = 'rgba(244,242,236,.85)'; for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 2, h);
  });
  const facadeE = () => canvasTex('c-facE', 512, 256, (g, w, h) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h); const fh = h / 4;
    for (let f = 0; f < 4; f++) { g.fillStyle = 'rgba(255,236,200,.55)'; g.fillRect(0, f * fh + fh * 0.16, w, 3); for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(255,170,90,.25)'; g.fillRect(R(0, w, f * 7 + i * 11), f * fh + fh * 0.2, 40, fh * 0.5); } }
  });
  const solar = () => canvasTex('c-solar', 128, 128, (g, w, h) => { g.fillStyle = '#1b2a44'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4b6a95'; g.lineWidth = 1; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * w / 8, 0); g.lineTo(i * w / 8, h); g.moveTo(0, i * h / 8); g.lineTo(w, i * h / 8); g.stroke(); } g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(0, 0, w, h / 3); }, [16, 1]);
  const rackFace = () => canvasTex('c-rack', 64, 128, (g, w, h) => { g.fillStyle = '#16171a'; g.fillRect(0, 0, w, h); for (let y = 6; y < h - 10; y += 12) { g.fillStyle = '#2a2c30'; g.fillRect(5, y, w - 10, 9); g.fillStyle = '#FF6A13'; g.fillRect(w - 13, y + 3, 5, 3); } });
  function labelTex(text, fg, bg) {
    return canvasTex('c-lbl-' + text + fg + bg, 512, 112, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; let fs = 54; do { g.font = `800 ${fs}px Inter, "DejaVu Sans", system-ui, sans-serif`; fs -= 2; } while (fs > 18 && g.measureText(text).width > w - 50); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 2); });
  }
  const skyTex = () => canvasTex('c-sky', 16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5f97cf'); gr.addColorStop(0.55, '#a9c9e4'); gr.addColorStop(0.85, '#e9eef0'); gr.addColorStop(1, '#f6efe3'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });

  // ── materials ──
  let M;
  function mats() {
    const S = T().MeshStandardMaterial;
    return {
      lawn: new S({ map: lawn(), roughness: 1 }), meadow: new S({ map: meadow(), roughness: 1 }), soil: new S({ map: soil(), roughness: 1 }),
      stone: new S({ map: stone(), roughness: 0.9 }), asphalt: new S({ map: asphalt(), roughness: 0.9 }), path: new S({ color: '#e6e0d4', roughness: 0.9 }),
      white: new S({ color: '#e4e1da', roughness: 0.6 }), roof: new S({ color: '#cfcbc2', roughness: 0.8 }), ivory: new S({ color: '#F4F0E8', roughness: 0.6 }), concrete: new S({ color: '#6f6a63', roughness: 0.95 }),
      facade: new S({ map: facade(false), emissiveMap: facadeE(), emissive: '#ffffff', emissiveIntensity: 0.35, roughness: 0.18, metalness: 0.35, side: T().DoubleSide }),
      facadeIn: new S({ map: facade(true), emissiveMap: facadeE(), emissive: '#ffffff', emissiveIntensity: 0.35, roughness: 0.18, metalness: 0.35, side: T().DoubleSide }),
      glass: new S({ color: '#bfd8e8', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.32, depthWrite: false, side: T().DoubleSide }),
      orange: new S({ color: '#FF6A13', roughness: 0.45 }), cut: new S({ color: '#FF6A13', roughness: 0.6, emissive: '#5a2000', emissiveIntensity: 0.25 }),
      dark: new S({ color: '#1c1a18', roughness: 0.6 }), steel: new S({ color: '#9aa0a6', roughness: 0.4, metalness: 0.7 }),
      water: new S({ color: '#5b93b5', roughness: 0.08, metalness: 0.3 }), solar: new S({ map: solar(), roughness: 0.25, metalness: 0.5 }),
      gold: new S({ color: '#e2b04a', roughness: 0.3, metalness: 0.85, emissive: '#5a3a00', emissiveIntensity: 0.25 }),
      glow: new S({ color: '#FF6A13', emissive: '#FF5A00', emissiveIntensity: 0.8 }), pulse: new S({ color: '#fff3d6', emissive: '#ffd27a', emissiveIntensity: 1.8 }),
      blue: new S({ color: '#8fd0ff', emissive: '#3aa0ff', emissiveIntensity: 1.2 }), rack: new S({ map: rackFace(), emissiveMap: rackFace(), emissive: '#ffffff', emissiveIntensity: 0.5, roughness: 0.5 }),
      trunk: new S({ color: '#6b5440', roughness: 1 }), leaf: new S({ color: '#4f7a34', roughness: 1 }), leaf2: new S({ color: '#6a9440', roughness: 1 }), leaf3: new S({ color: '#86a84a', roughness: 1 }),
      hedge: new S({ color: '#4a6e30', roughness: 1 }), tyre: new S({ color: '#151515', roughness: 0.9 }), win: new S({ color: '#26313a', roughness: 0.15, metalness: 0.6 }),
      lamp: new S({ color: '#fff1c9', emissive: '#ffd27a', emissiveIntensity: 1.0 }), crane: new S({ color: '#FF6A13', roughness: 0.5 }),
    };
  }

  // ── geometry helpers ──
  function box(g, w, h, d, m, x, y, z, o = {}) {
    const mesh = new (T().Mesh)(new (T().BoxGeometry)(w, h, d), m);
    mesh.position.set(x, y + h / 2, z); mesh.castShadow = o.cast !== false; mesh.receiveShadow = true; if (o.ry) mesh.rotation.y = o.ry;
    g.add(mesh); return mesh;
  }
  function cyl(g, r1, r2, h, m, x, y, z, seg = 16) {
    const mesh = new (T().Mesh)(new (T().CylinderGeometry)(r1, r2, h, seg), m);
    mesh.position.set(x, y + h / 2, z); mesh.castShadow = true; mesh.receiveShadow = true; g.add(mesh); return mesh;
  }
  function disc(g, r, m, x, y, z, seg = 48) {
    const mesh = new (T().Mesh)(new (T().CircleGeometry)(r, seg), m);
    mesh.rotation.x = -PI / 2; mesh.position.set(x, y, z); mesh.receiveShadow = true; g.add(mesh); return mesh;
  }
  function plane(g, w, d, m, x, y, z, ry) {
    const mesh = new (T().Mesh)(new (T().PlaneGeometry)(w, d), m);
    mesh.rotation.x = -PI / 2; if (ry) mesh.rotation.z = ry; mesh.position.set(x, y, z); mesh.receiveShadow = true; g.add(mesh); return mesh;
  }
  // A solid ring sector between radii r0 and r1, from angle a0 to a1, h tall. Angles as on a clock seen from above:
  // 0 faces the viewer (+z), PI/2 is to the right (+x).
  function sector(g, r0, r1, a0, a1, h, m, y, segs = 40) {
    const s = new (T().Shape)(), P = (r, a) => [r * Math.sin(a), -r * Math.cos(a)];
    for (let i = 0; i <= segs; i++) { const a = a0 + (a1 - a0) * i / segs; const p = P(r1, a); i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]); }
    for (let i = segs; i >= 0; i--) { const a = a0 + (a1 - a0) * i / segs; const p = P(r0, a); s.lineTo(p[0], p[1]); }
    const geo = new (T().ExtrudeGeometry)(s, { depth: h, bevelEnabled: false, curveSegments: 1 });
    const mesh = new (T().Mesh)(geo, m); mesh.rotation.x = -PI / 2; mesh.position.y = y; mesh.castShadow = true; mesh.receiveShadow = true; g.add(mesh); return mesh;
  }
  // Curved wall (open cylinder piece) of radius r from a0 to a1.
  function wall(g, r, a0, a1, h, m, y, rep) {
    const geo = new (T().CylinderGeometry)(r, r, h, 48, 1, true, a0, a1 - a0);
    if (rep) { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * rep); }
    const mesh = new (T().Mesh)(geo, m); mesh.position.y = y + h / 2; mesh.castShadow = true; mesh.receiveShadow = true; g.add(mesh); return mesh;
  }
  const at = (r, a) => [r * Math.sin(a), r * Math.cos(a)];
  function tree(g, x, z, s, k) {
    cyl(g, 0.1 * s, 0.14 * s, 1.1 * s, M.trunk, x, 0, z, 6);
    const c = new (T().Mesh)(new (T().IcosahedronGeometry)(0.95 * s, 1), [M.leaf, M.leaf2, M.leaf3][(k || 0) % 3]);
    c.position.set(x, 1.75 * s, z); c.scale.y = 0.9; c.castShadow = true; c.receiveShadow = true; g.add(c);
  }
  function person(g, color) {
    const p = new (T().Group)(), m = new (T().MeshStandardMaterial)({ color, roughness: 0.8 });
    const b = new (T().Mesh)(new (T().CylinderGeometry)(0.13, 0.16, 0.62, 8), m); b.position.y = 0.42; b.castShadow = true; p.add(b);
    const hd = new (T().Mesh)(new (T().SphereGeometry)(0.11, 8, 6), M.ivory); hd.position.y = 0.86; hd.castShadow = true; p.add(hd);
    const l = new (T().Mesh)(new (T().CylinderGeometry)(0.1, 0.08, 0.14, 6), M.dark); l.position.y = 0.07; p.add(l);
    g.add(p); return p;
  }
  function car(color) {
    const g = new (T().Group)(), body = new (T().MeshStandardMaterial)({ color, roughness: 0.35, metalness: 0.5 });
    box(g, 2.0, 0.5, 0.92, body, 0, 0.2, 0); box(g, 1.1, 0.4, 0.84, M.win, -0.1, 0.7, 0);
    [-0.65, 0.65].forEach(x => [-0.46, 0.46].forEach(z => { const w = new (T().Mesh)(new (T().CylinderGeometry)(0.19, 0.19, 0.16, 10), M.tyre); w.rotation.x = PI / 2; w.position.set(x, 0.19, z); g.add(w); }));
    return g;
  }
  function sign(g, text, w, x, y, z, ry, fg = '#1c1a18', bg = '#F4F0E8') {
    const m = new (T().MeshStandardMaterial)({ map: labelTex(text, fg, bg), roughness: 0.6 });
    const b = new (T().Mesh)(new (T().BoxGeometry)(w, w * 112 / 512, 0.08), [M.ivory, M.ivory, M.ivory, M.ivory, m, M.ivory]);
    b.position.set(x, y, z); b.rotation.y = ry || 0; b.castShadow = true; g.add(b); return b;
  }

  // ── layout ──
  const RO = 13, RI = 8.6, FH = 1.35, FL = 4, H = FH * FL;           // the ring: outer/inner radius, floor height, floors
  // Four arcs of the ring, built in this order: back, left, right, then the front closes it (angles in radians, clock-wise from the viewer).
  const ARCS = [[PI * 0.75, PI * 1.25], [PI * 1.25, PI * 1.75], [PI * 0.25, PI * 0.75], [-PI * 0.25, PI * 0.25]];
  const ARC_AT = [1, 2, 3, 5];                                         // stage that builds each arc
  const ROAD_Z = 31;

  function arc(g, k, done, opts) {
    const [a0, a1] = ARCS[k];
    for (let f = 0; f <= FL; f++) {
      const roof = f === FL;
      sector(g, roof ? RI - 0.45 : RI - 0.12, roof ? RO + 0.55 : RO + 0.2, a0, a1, roof ? 0.28 : 0.12, roof ? M.roof : M.white, f * FH);
      if (roof) { wall(g, RO + 0.56, a0, a1, 0.12, M.orange, f * FH + 0.08); }
    }
    wall(g, RO, a0, a1, H, M.facade, 0, 4);
    wall(g, RI, a0, a1, H, M.facadeIn, 0, 3);
    // the roof: a light parapet and, at the end, the solar ring
    if (opts.n >= 11) sector(g, RI + 1.0, RO - 0.7, a0 + 0.02, a1 - 0.02, 0.06, M.solar, H + 0.28);
    // open ends show the section in orange until the neighbouring arc stands
    [a0, a1].forEach(a => {
      const nb = ARCS.findIndex(([b0, b1], j) => j !== k && (Math.abs(b0 - a) < 1e-6 || Math.abs(b1 - a) < 1e-6 || Math.abs(b0 + 2 * PI - a) < 1e-6 || Math.abs(b1 - 2 * PI - a) < 1e-6));
      if (nb >= 0 && opts.n > ARC_AT[nb]) return;
      const [x, z] = at((RO + RI) / 2, a), w = RO - RI + 0.4;
      const cap = box(g, w, H + 0.2, 0.08, M.cut, x, 0, z, { cast: false }); cap.rotation.y = a - PI / 2;
    });
  }

  // Stage k builds part of the campus into group g. opts.n = stages built in this scene.
  function buildStage(k, g, opts) {
    const anim = opts.anim, n = opts.n;
    if (k === 0) {
      // foundation ring and the courtyard soil
      sector(g, RI - 0.3, RO + 0.5, 0, PI * 2, 0.1, M.concrete, 0, 96);
      return;
    }
    const ai = ARC_AT.indexOf(k);
    if (ai >= 0) arc(g, ai, true, opts);
    if (k === 1) {
      // Agent studio: an orange entrance canopy on the back arc's inner side
      const [x, z] = at(RI - 0.9, PI); box(g, 3.6, 0.12, 1.6, M.orange, x, 2.4, z + 0.4); cyl(g, 0.06, 0.06, 2.4, M.steel, x - 1.6, 0, z + 1.0, 6); cyl(g, 0.06, 0.06, 2.4, M.steel, x + 1.6, 0, z + 1.0, 6);
    }
    if (k === 2) {
      // Integration wing: light links (MCP, A2A) between the wings: glowing lines across the courtyard roofline
      const links = new (T().Group)(); g.add(links);
      [[PI * 1.5, PI], [PI * 1.5, PI * 0.5], [PI, PI * 0.5]].forEach(([a, b]) => {
        const [x0, z0] = at(RI + 0.4, a), [x1, z1] = at(RI + 0.4, b), V = T().Vector3;
        const c = new (T().QuadraticBezierCurve3)(new V(x0, H + 0.4, z0), new V((x0 + x1) / 2, H + 4.2, (z0 + z1) / 2), new V(x1, H + 0.4, z1));
        links.add(new (T().Mesh)(new (T().TubeGeometry)(c, 40, 0.05, 6, false), M.glow));
      });
    }
    if (k === 3) {
      // Compute lab: sandboxes and inference pods on the right arc's roof
      const [a0, a1] = ARCS[2];
      for (let i = 0; i < 5; i++) { const a = a0 + (a1 - a0) * (i + 0.5) / 5, [x, z] = at((RO + RI) / 2, a); const p = box(g, 1.1, 0.7, 1.1, M.white, x, H + 0.28, z); p.rotation.y = -a; box(g, 0.5, 0.06, 0.5, M.glow, x, H + 0.98, z, { cast: false }).rotation.y = -a; }
    }
    if (k === 4) {
      // Agent Cloud in the centre: a round glass pavilion with racks, agents fly out of it
      cyl(g, 3.4, 3.4, 0.15, M.stone, 0, 0, 0, 48);
      const roof = cyl(g, 3.6, 3.6, 0.22, M.white, 0, 2.3, 0, 48);
      for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, [x, z] = at(3.3, a); cyl(g, 0.05, 0.05, 2.15, M.steel, x, 0.15, z, 6); }
      const gl = wall(g, 3.1, 0, PI * 2, 2.15, M.glass, 0.15); gl.castShadow = false;
      for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2 + 0.2, [x, z] = at(1.7, a); const r = box(g, 0.55, 1.6, 0.7, M.rack, x, 0.15, z); r.rotation.y = -a; }
      cyl(g, 0.7, 0.7, 0.08, M.glow, 0, 2.52, 0, 32);
      sign(g, 'AGENT CLOUD', 3.4, 0, 0.75, 3.75, 0);
      // the agents: small orange lights travelling from the cloud to the wings and back
      if (n > 4) for (let i = 0; i < 9; i++) {
        const o = new (T().Mesh)(new (T().SphereGeometry)(0.26, 10, 8), M.glow); g.add(o);
        const a = R(0, PI * 2, i + 5), sp = R(0.18, 0.32, i + 9), hi = R(2.6, 5.5, i + 2), ph = R(0, 1, i + 4);
        anim.push(t => { const u = (t * sp + ph) % 1, e = u < 0.5 ? u * 2 : 2 - u * 2, r = 0.6 + e * (RI - 1.2), aa = a + Math.sin(t * 0.2 + i) * 0.3; o.position.set(r * Math.sin(aa), 2.7 + Math.sin(e * PI) * hi, r * Math.cos(aa)); });
      }
    }
    if (k === 5) {
      // Treasury: the front arc closes the ring. A gold canopy marks the entrance where agent wallets are managed.
      const [x, z] = at(RO + 0.6, 0); box(g, 3.2, 0.1, 1.4, M.gold, x, 2.6, z + 0.5); cyl(g, 0.05, 0.05, 2.6, M.steel, x - 1.4, 0, z + 1.1, 6); cyl(g, 0.05, 0.05, 2.6, M.steel, x + 1.4, 0, z + 1.1, 6);
    }
    if (k === 6) {
      // Payment gateway on the entry road: every request that costs money passes here (HTTP 402, x402 and MPP)
      const z = 20.5;
      box(g, 0.7, 4.0, 1.4, M.white, -3.4, 0, z); box(g, 0.7, 4.0, 1.4, M.white, 3.4, 0, z); box(g, 8.2, 0.4, 1.8, M.white, 0, 4.0, z);
      box(g, 6.0, 0.08, 0.1, M.glow, 0, 3.6, z + 0.6, { cast: false });
      sign(g, 'x402 · MPP', 4.8, 0, 4.95, z, 0, '#F4F0E8', '#1c1a18');
      // payments as light pulses from the gate to the cloud and back
      if (n > 6) for (let i = 0; i < 6; i++) {
        const p = new (T().Mesh)(new (T().BoxGeometry)(0.22, 0.12, 0.42), M.pulse); g.add(p); const off = i / 6, xo = (i % 2 ? 0.5 : -0.5);
        anim.push(t => { const u = (t * 0.12 + off) % 1; const zz = i % 2 ? 22 - u * 21 : 1 + u * 21; p.position.set(xo, 0.2 + Math.sin(u * PI) * (zz < RO + 1 && zz > RI - 1 ? 5.6 : 0.4), zz); p.visible = zz < 23; });
      }
    }
    if (k === 7) {
      // Tokenization vault: a glass tower with stacked tokens
      const x = 19.5, z = -8;
      cyl(g, 2.4, 2.4, 0.2, M.stone, x, 0, z, 32);
      for (let i = 0; i < 7; i++) cyl(g, 1.35, 1.35, 0.42, i % 2 ? M.gold : M.white, x, 0.2 + i * 0.95, z, 32);
      const gl = cyl(g, 1.9, 1.9, 7.0, M.glass, x, 0.2, z, 32); gl.castShadow = false;
      cyl(g, 2.0, 2.0, 0.25, M.white, x, 7.2, z, 32);
      const tk = new (T().Mesh)(new (T().CylinderGeometry)(0.8, 0.8, 0.16, 32), M.gold); tk.position.set(x, 8.6, z); tk.rotation.x = PI / 2; tk.castShadow = true; g.add(tk);
      anim.push(t => { tk.rotation.z = 0; tk.rotation.y = t * 0.9; });
      sign(g, 'TOKENS', 2.6, x, 1.0, z + 2.1, 0);
    }
    if (k === 8) {
      // ASG Pay and ASG Card pavilion
      const x = -19, z = 7;
      box(g, 7.0, 3.0, 4.6, M.white, x, 0, z); box(g, 6.6, 2.3, 0.06, M.win, x, 0.2, z + 2.31, { cast: false }); box(g, 7.6, 0.25, 5.2, M.white, x, 3.0, z);
      sign(g, 'ASG PAY', 4.0, x, 3.75, z + 1.6, 0, '#F4F0E8', '#FF6A13');
      // the card, as a sculpture
      const c = new (T().Group)(); c.position.set(x + 5.0, 0, z + 2.6); g.add(c);
      box(c, 0.25, 1.6, 0.25, M.steel, 0, 0, 0); const cd = box(c, 2.4, 1.5, 0.08, M.orange, 0, 1.6, 0); box(c, 0.45, 0.35, 0.1, M.gold, -0.6, 2.4, 0.01, { cast: false }); box(c, 1.6, 0.1, 0.1, M.dark, 0.1, 1.9, 0.01, { cast: false });
      anim.push(t => { c.rotation.y = -0.5 + Math.sin(t * 0.4) * 0.35; });
      void cd;
    }
    if (k === 9) {
      // Security centre at the gate, a hedge ring around the campus and camera posts
      box(g, 3.2, 2.2, 2.4, M.white, 8.0, 0, 21.5); box(g, 0.06, 1.0, 2.0, M.blue, 6.37, 0.9, 21.5, { cast: false }); box(g, 3.6, 0.2, 2.8, M.white, 8.0, 2.2, 21.5);
      const segs = 44;
      for (let i = 0; i < segs; i++) { const a = i / segs * PI * 2; if (Math.abs(Math.sin(a / 2)) < 0.12) continue; const [x, z] = at(24, a); const h = box(g, 3.3, 0.8, 0.7, M.hedge, x, 0, z); h.rotation.y = a; }
      [0.6, 1.9, 3.3, 4.6].forEach(a => { const [x, z] = at(23, a); cyl(g, 0.06, 0.06, 3.0, M.steel, x, 0, z, 6); box(g, 0.4, 0.2, 0.2, M.dark, x, 3.0, z); box(g, 0.08, 0.08, 0.02, M.glow, x, 3.07, z + 0.11, { cast: false }); });
      // a scanning light at the gate
      const beamM = new (T().MeshBasicMaterial)({ color: '#8fd0ff', transparent: true, opacity: 0.18, depthWrite: false });
      const sc = new (T().Mesh)(new (T().BoxGeometry)(6.4, 3.4, 0.05), beamM); sc.position.set(0, 1.9, 20.5); g.add(sc);
      anim.push(t => { beamM.opacity = 0.08 + 0.1 * (0.5 + 0.5 * Math.sin(t * 2.5)); });
    }
    if (k === 10) {
      // Campus live: garden, pond, people, cars, the sign at the entrance
      const pond = new (T().Mesh)(new (T().CircleGeometry)(1.8, 40), M.water); pond.rotation.x = -PI / 2; pond.scale.set(1.6, 1, 1); pond.position.set(-3.2, 0.06, -4.2); g.add(pond);
      for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2 + 0.2, r = 5.9 + (i % 2) * 1.2, [x, z] = at(r, a); if (Math.abs(x - (-3.2)) < 3 && Math.abs(z + 4.2) < 2.4) continue; tree(g, x, z, 0.75 + (i % 3) * 0.1, i); }
      const cols = ['#FF6A13', '#2b3a4a', '#f1efe8', '#6b7a88', '#c94a2a', '#3d5a40', '#1c1a18'];
      for (let i = 0; i < 14; i++) { const p = person(g, cols[i % cols.length]), r = R(4.6, 7.6, i + 3), sp = R(0.03, 0.07, i) * (i % 2 ? 1 : -1), a0 = R(0, PI * 2, i + 8); anim.push(t => { const a = a0 + t * sp; p.position.set(r * Math.sin(a), 0.05, r * Math.cos(a)); p.rotation.y = a + (sp > 0 ? PI / 2 : -PI / 2); }); }
      for (let i = 0; i < 8; i++) { const p = person(g, cols[(i + 3) % cols.length]); p.position.set(R(-6, 6, i + 40), 0.02, R(14.5, 18.5, i + 41)); }
      sign(g, 'AGENTIC CAMPUS', 5.4, -6.5, 0.9, 24.6, 0, '#F4F0E8', '#1c1a18');
      const pc = ['#c9ccd0', '#2b3a4a', '#f1efe8', '#3a3d41', '#556b7a', '#8a1f1f', '#b9a27a', '#f1efe8'];
      for (let i = 0; i < 8; i++) { const c = car(pc[i]); c.position.set(11.2 + (i % 4) * 2.3, 0.02, 15.5 + Math.floor(i / 4) * 4.2); c.rotation.y = PI / 2; g.add(c); }
    }
  }

  function site(g, n, anim) {
    // public road, the entry road to the gate and the plaza in front of the ring
    const road = plane(g, 240, 4.2, M.asphalt, 0, 0.03, ROAD_Z); road.material.map.repeat.set(36, 1);
    plane(g, 3.6, ROAD_Z - RO - 1.6, n >= 6 ? new (T().MeshStandardMaterial)({ color: '#55585b', roughness: 0.9 }) : M.soil, 0, 0.032, (ROAD_Z + RO + 1.6) / 2);
    if (n >= 1) disc(g, RI - 0.6, n >= 6 ? M.lawn : M.soil, 0, 0.02, 0, 64);
    if (n >= 4) { const rp = new (T().Mesh)(new (T().RingGeometry)(4.9, 5.6, 64), M.path); rp.rotation.x = -PI / 2; rp.position.y = 0.04; rp.receiveShadow = true; g.add(rp); }
    if (n >= 6) { const ring = new (T().Mesh)(new (T().RingGeometry)(RO + 1.0, RO + 2.6, 96), M.path); ring.rotation.x = -PI / 2; ring.position.y = 0.035; ring.receiveShadow = true; g.add(ring); }
    if (n >= 8) { plane(g, 9.6, 9.8, new (T().MeshStandardMaterial)({ color: '#55585b', roughness: 0.9 }), 14.65, 0.033, 17.6); for (let i = 0; i <= 4; i++) { box(g, 0.06, 0.01, 2.6, M.ivory, 10.05 + i * 2.3, 0.035, 15.5, { cast: false }); box(g, 0.06, 0.01, 2.6, M.ivory, 10.05 + i * 2.3, 0.035, 19.7, { cast: false }); } plane(g, 12, 1.6, M.path, 6, 0.034, 13.8 + 1.4); }
    // solar canopy over the parking at the end
    if (n >= 11) { for (let i = 0; i < 2; i++) { const z = 15.5 + i * 4.2; [10.4, 18.9].forEach(x => cyl(g, 0.07, 0.07, 2.3, M.steel, x, 0, z, 6)); const p = box(g, 9.6, 0.08, 2.9, M.solar, 14.65, 2.3, z); p.rotation.x = -0.08; } }
    // trees beyond the campus, an orchard on the right once it is live
    for (let i = 0; i < 40; i++) { const a = R(0, PI * 2, i + 3), r = R(30, 62, i + 7), x = Math.cos(a) * r * 1.25, z = Math.sin(a) * r; if (z > ROAD_Z - 4 && z < ROAD_Z + 4) continue; tree(g, x, z, R(1.1, 1.7, i), i); }
    if (n >= 11) for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) tree(g, -26 + i * 2.6, -8 - j * 2.8, 0.7, i + j);
    // crane while the ring goes up
    if (n >= 1 && n <= 5) {
      const c = new (T().Group)(), x = -17, z = -14, Hc = 15; g.add(c);
      for (let y = 0; y < Hc; y += 1.5) box(c, 1.0, 1.5, 1.0, new (T().MeshStandardMaterial)({ color: '#FF6A13', roughness: 0.5, wireframe: true }), x, y, z, { cast: false });
      cyl(c, 0.08, 0.08, Hc, M.crane, x - 0.45, 0, z - 0.45, 4); cyl(c, 0.08, 0.08, Hc, M.crane, x + 0.45, 0, z - 0.45, 4); cyl(c, 0.08, 0.08, Hc, M.crane, x - 0.45, 0, z + 0.45, 4); cyl(c, 0.08, 0.08, Hc, M.crane, x + 0.45, 0, z + 0.45, 4);
      const jib = new (T().Group)(); jib.position.set(x, Hc, z); c.add(jib);
      const jb = new (T().Mesh)(new (T().BoxGeometry)(22, 0.7, 0.7), M.crane); jb.position.set(7, 0.35, 0); jb.castShadow = true; jib.add(jb);
      const cw = new (T().Mesh)(new (T().BoxGeometry)(2, 1.2, 1.2), M.concrete); cw.position.set(-3.5, 0, 0); jib.add(cw);
      const ln = new (T().Mesh)(new (T().CylinderGeometry)(0.02, 0.02, 7, 4), M.dark); ln.position.set(13, -3.5, 0); jib.add(ln);
      const ld = new (T().Mesh)(new (T().BoxGeometry)(1.6, 0.5, 1.6), M.white); ld.position.set(13, -7.2, 0); ld.castShadow = true; jib.add(ld);
      anim.push(t => { jib.rotation.y = -0.4 + Math.sin(t * 0.22) * 0.45; });
    }
    // the empty plot: orange stakes along the future ring and a sign
    if (n === 0) {
      for (let i = 0; i < 36; i++) { const [x, z] = at(RO, i / 36 * PI * 2); cyl(g, 0.06, 0.06, 0.7, M.orange, x, 0, z, 5); }
      for (let i = 0; i < 24; i++) { const [x, z] = at(RI, i / 24 * PI * 2); cyl(g, 0.06, 0.06, 0.5, M.orange, x, 0, z, 5); }
      cyl(g, 0.07, 0.07, 2.2, M.steel, -2.4, 0, 18, 6); cyl(g, 0.07, 0.07, 2.2, M.steel, 2.4, 0, 18, 6);
      sign(g, 'AGENTIC CAMPUS · SOON', 5.4, 0, 2.2, 18, 0, '#F4F0E8', '#1c1a18');
    }
  }

  const STAGES = 11;
  function makeScene(n, opts) {
    const THREE = T(), scene = new THREE.Scene(), anim = [];
    scene.background = skyTex(); scene.fog = new THREE.Fog('#e3ebef', 110, 230);
    scene.add(new THREE.HemisphereLight('#d6e6ff', '#5f6a4c', 0.55));
    const sun = new THREE.DirectionalLight('#fff0d8', 2.0); sun.position.set(-45, 55, 30); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048); const sc = sun.shadow.camera; sc.left = -34; sc.right = 34; sc.top = 34; sc.bottom = -34; sc.near = 1; sc.far = 160; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
    scene.add(sun); scene.add(sun.target);
    const fill = new THREE.DirectionalLight('#cfe0ff', 0.45); fill.position.set(40, 25, -30); scene.add(fill);
    const ground = new THREE.Group(); scene.add(ground);
    plane(ground, 300, 300, M.meadow, 0, 0, 0);
    disc(ground, 25, n >= 6 ? M.lawn : n >= 1 ? M.soil : M.meadow, 0, 0.01, 0, 96);
    site(ground, n, anim);
    const groups = [];
    for (let k = 0; k < n; k++) { const g = new THREE.Group(); g.userData.stage = k; buildStage(k, g, { anim, n }); scene.add(g); groups[k] = g; }
    // The next stage stands faintly in place, like a blueprint of what the next lessons build.
    if (opts.ghost !== false && n < STAGES) {
      const g = new THREE.Group(); g.userData.stage = n; buildStage(n, g, { anim: [], n: n + 1 });
      const gm = new THREE.MeshBasicMaterial({ color: '#FF6A13', transparent: true, opacity: 0.16, depthWrite: false });
      const ge = new THREE.LineBasicMaterial({ color: '#FF8A45', transparent: true, opacity: 0.5 });
      const add = [];
      g.traverse(o => { if (o.isMesh) { o.material = gm; o.castShadow = false; o.receiveShadow = false; if (o.geometry.type === 'BoxGeometry' || o.geometry.type === 'ExtrudeGeometry') add.push([o, new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 30), ge)]); } });
      add.forEach(([o, l]) => o.add(l));
      anim.push(t => { gm.opacity = 0.12 + 0.07 * Math.sin(t * 2.2); });
      scene.add(g); groups[n] = g;
    }
    return { scene, anim, groups };
  }

  // Where the camera looks after each stage: the arc, the centre, the gate, the vault, the pavilion...
  const FOCUS = { 0: [0.95, 0, 0], 1: [0.78, 0, -4], 2: [0.78, -4, -2], 3: [0.78, 4, -2], 4: [0.72, 0, 0], 5: [0.85, 0, 3], 6: [0.95, 0, 9], 7: [0.9, 8, -3], 8: [0.98, -4, 3], 9: [1.0, 0, 6], 10: [1.0, 0, 4], 11: [1.0, 0, 4] };
  function mount(el, n, opts = {}) {
    const THREE = T(); if (!THREE) return null;
    M = M || mats();
    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: !!opts.still });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.8;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(renderer.domElement); renderer.domElement.className = 'fac3d';
    const camera = new THREE.PerspectiveCamera(30, 1, 1, 500);
    let cur = makeScene(n, opts), t0 = performance.now(), raf = 0, visible = true, dropT = -1, dropG = null;
    const size = () => { const w = el.clientWidth || 400, h = Math.round(w * 0.78); renderer.setSize(w, h, false); renderer.domElement.style.width = '100%'; renderer.domElement.style.height = 'auto'; camera.aspect = w / h; camera.updateProjectionMatrix(); };
    const aim = () => { const [k, tx, tz] = opts.cam || (opts.overview ? [1.12, 1, 2] : FOCUS[Math.min(STAGES, n)]); camera.position.set(tx + 36 * k, 34 * k, tz + 54 * k); camera.lookAt(tx, 1.5, tz); };
    size(); aim();
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function frame(now) {
      const t = opts.t !== undefined ? opts.t : (now - t0) / 1000;
      if (!reduce || opts.t !== undefined) cur.anim.forEach(f => f(t));
      if (dropG) { const u = Math.min(1, (now - dropT) / 900), e = 1 - Math.pow(1 - u, 3); dropG.position.y = (1 - e) * 12; dropG.scale.setScalar(0.85 + 0.15 * e); if (u >= 1) dropG = null; }
      renderer.render(cur.scene, camera);
      if (!opts.still && visible && el.isConnected) raf = requestAnimationFrame(frame); else raf = 0;
    }
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); }) : null;
    if (io) io.observe(el);
    const ro = 'ResizeObserver' in window ? new ResizeObserver(size) : null; if (ro) ro.observe(el);
    const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
    renderer.domElement.addEventListener('click', e => {
      if (!opts.onPick) return; const r = renderer.domElement.getBoundingClientRect();
      ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ptr, camera);
      const hit = ray.intersectObjects(cur.groups.filter(Boolean), true)[0]; if (!hit) return;
      let o = hit.object; while (o && o.userData.stage === undefined) o = o.parent; if (o) opts.onPick(o.userData.stage);
    });
    raf = requestAnimationFrame(frame);
    const free = () => cur.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); });
    function dispose() { cancelAnimationFrame(raf); raf = 0; if (io) io.disconnect(); if (ro) ro.disconnect(); free(); renderer.dispose(); renderer.domElement.remove(); }
    return {
      resume() { size(); if (!raf) raf = requestAnimationFrame(frame); },
      set(m, fresh, o2) { if (o2) Object.assign(opts, o2); free(); n = m; cur = makeScene(m, opts); aim(); if (fresh >= 0 && cur.groups[fresh]) { dropG = cur.groups[fresh]; dropT = performance.now(); } if (!raf) raf = requestAnimationFrame(frame); },
      render() { frame(performance.now()); },
      dispose, canvas: renderer.domElement,
    };
  }
  window.CAMPUS3D = { mount, STAGES };
})();
