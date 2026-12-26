// 3D figure engine: any figure whose index entry has d3:1 opens here instead of the flat viewer.
// The scene (geometry, cameras, pins, flows, how it comes apart) lives in figs/3d/s/<id>.js and calls FIG3D.def(id, build).
// Part names, readouts and the step texts come from the course's FIGS index, so they are translated like every other figure.
// Orbit with a finger, pinch to zoom, tap a part; a step player flies the camera through the process; "Check yourself"
// asks for parts by name. three.js r128 (MIT) and OrbitControls are vendored next to this file and loaded on first use.
(function () {
  const SCENES = {}, loading = {};
  let cur = null, skipPop = false;
  const X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const ARROW = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>', PAUSE = '<svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>';
  const QUIZ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>';
  const ROT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 4 0 0 0 15.5 2.8M21 12a9 4 0 0 0-15.5-2.8"/><path d="M18 18l.6-3.3-3.3-.4M6 6l-.6 3.3 3.3.4"/></svg>';
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const ZIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M7.5 10.5h6M10.5 7.5v6"/></svg>';
  const ZOUT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M7.5 10.5h6"/></svg>';
  const fmt = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
  const load = (id) => loading[id] || (loading[id] = new Promise((ok, no) => {
    if (SCENES[id]) return ok();
    const s = document.createElement('script'); s.src = (window.FIG3D.base || '') + 'figs/3d/s/' + id + '.js'; s.onload = () => (SCENES[id] ? ok() : no(new Error('scene'))); s.onerror = () => { delete loading[id]; no(new Error('load')); }; document.head.appendChild(s);
  }));
  const webgl = () => { try { const cv = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (cv.getContext('webgl') || cv.getContext('experimental-webgl'))); } catch (e) { return false; } };

  function close(viaHistory) {
    if (!cur) return;
    const c = cur; cur = null;
    try { c.cleanup && c.cleanup(); } catch (e) {}
    document.removeEventListener('keydown', c.onKey, true);
    c.root.remove(); document.documentElement.style.overflow = '';
    if (c.opener && c.opener.isConnected) c.opener.focus({ preventScroll: true });
    if (!viaHistory && history.state && history.state.f3) { skipPop = true; history.back(); }
    if (c.opts.onClose) c.opts.onClose(c.id);
  }

  async function open(id, opts = {}) {
    const F = typeof FIGS !== 'undefined' && FIGS[id];
    if (!F) return;
    if (cur) close();
    const root = document.createElement('div');
    root.className = 'f3' + (opts.poster ? ' f3-poster' : '');
    if (opts.accent) root.style.setProperty('--accent', opts.accent);
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', F.title);
    root.innerHTML = `<div class="f3-in">
      <div class="f3-top"><button class="f3-x" data-f3close aria-label="${tr('Закрыть')}">${X}</button>
        <div class="f3-name"><span class="f3-eye">${esc(opts.code || 'ASG Academy')} · ${esc(F.t)}</span><h2>${esc(F.title)}</h2></div>
        <div class="f3-count" data-f3="count"></div></div>
      <div class="f3-frame" data-f3="stage">
        <canvas data-f3="cv" aria-label="${esc(tr('3D-модель: {0}', F.title))}"></canvas>
        <div class="f3-pins" data-f3="pins"></div>
        <div class="f3-load" data-f3="load">${tr('Схема загружается…')}</div>
        <div class="f3-tools"><button class="f3-tool" data-f3="quiz" type="button" aria-label="${tr('Проверь себя')}">${QUIZ}<span>${tr('Проверь себя')}</span></button><button class="f3-tool" data-f3="reset" type="button">${tr('Общий вид')}</button></div>
        <div class="f3-ask" data-f3="ask" hidden></div>
        <div class="f3-zoom" role="group" aria-label="${tr('Масштаб')}"><button type="button" data-f3="zin" aria-label="${tr('Приблизить')}">${ZIN}</button><button type="button" data-f3="zout" aria-label="${tr('Отдалить')}">${ZOUT}</button></div>
        <div class="f3-hint" data-f3="hint">${ROT}<span>${tr('Крутите пальцем, сводите для зума')}</span></div>
      </div>
      <div class="f3-box">
        <div class="f3-ctl">
          <button class="f3-btn play" data-f3="play" type="button" aria-label="${tr('Запустить процесс')}">${PLAY}</button>
          <button class="f3-btn" data-f3="prev" type="button" aria-label="${tr('Назад')}">${ARROW('M15 6l-6 6 6 6')}</button>
          <input data-f3="rng" type="range" min="0" max="${Math.max(0, F.steps.length - 1)}" step="1" value="0" aria-label="${tr('Шаг')}">
          <button class="f3-btn" data-f3="next" type="button" aria-label="${tr('Дальше')}">${ARROW('M9 6l6 6-6 6')}</button>
        </div>
        <p class="f3-say" data-f3="say" aria-live="polite"></p>
      </div>
      <div class="f3-box f3-read" aria-live="polite"><b data-f3="rb"></b><span data-f3="rs"></span>
        <div class="f3-ex" data-f3="exw" hidden><label>${tr('Разобрать')}<input data-f3="exr" type="range" min="0" max="100" step="1" value="0"></label><output data-f3="exo">0%</output></div></div>
      <div class="f3-chips" data-f3="chips" role="group" aria-label="${tr('Детали')}"></div>
      <p class="f3-cap">${fmt(F.cap)}</p>
      <p class="f3-note" data-f3="note">${tr('Упрощённая 3D-модель ASG Academy по открытым данным. Пропорции и числа — для учёбы, не для проекта.')}</p>
    </div>`;
    document.body.appendChild(root);
    document.documentElement.style.overflow = 'hidden';
    const c = cur = { id, root, opts, opener: document.activeElement };
    try { history.pushState({ f3: 1 }, ''); } catch (e) {}
    c.onKey = (e) => { if (cur !== c) return; if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } else if (c.key) c.key(e); };
    document.addEventListener('keydown', c.onKey, true);
    root.querySelector('[data-f3close]').addEventListener('click', () => close());
    root.querySelector('[data-f3close]').focus({ preventScroll: true });
    const failed = (msg) => { const l = root.querySelector('[data-f3="load"]'); l.hidden = false; l.textContent = msg; };
    try { await load(id); } catch (e) { return failed(tr('Не удалось загрузить схему. Проверьте интернет и попробуйте ещё раз.')); }
    if (cur !== c) return;
    if (!webgl()) return failed(tr('Не удалось запустить 3D на этом устройстве.'));
    try { c.cleanup = init(c, F, SCENES[id]); if (opts.onSeen) opts.onSeen(id); }
    catch (e) { console.error(e); failed(tr('Не удалось запустить 3D на этом устройстве.')); }
  }

  function init(c, F, build) {
    const { root, opts } = c;
    const $ = (k) => root.querySelector('[data-f3="' + k + '"]');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const NODES = F.nodes.map(([id, name, read]) => ({ id, name, read }));
    const stage = $('stage'), cv = $('cv');
    const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!opts.poster });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, opts.poster ? 2 : 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.88;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.physicallyCorrectLights = true;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.02, 400);
    const disposables = [];

    // a photo-studio room for reflections: dim walls, big soft boxes above and at the sides, a bright strip for metal edges
    (function env() {
      const pm = new THREE.PMREMGenerator(renderer), room = new THREE.Scene();
      room.add(new THREE.Mesh(new THREE.BoxGeometry(12, 7, 12), new THREE.MeshBasicMaterial({ color: 0x5d6166, side: THREE.BackSide })));
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.MeshBasicMaterial({ color: 0x2b2d30 })); floor.rotation.x = -Math.PI / 2; floor.position.y = -3.4; room.add(floor);
      const panel = (w, h, x, y, z, rx, ry, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })); m.material.color.multiplyScalar(k); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); room.add(m); };
      panel(4, 4, 0.8, 3.4, 0.8, Math.PI / 2, 0, 2.2);
      panel(3.2, 2.4, 0, 1.6, 5.9, 0, Math.PI, 4.5);
      panel(2.6, 3.6, -5.9, 1.2, 0.8, 0, Math.PI / 2, 2.6);
      panel(0.5, 5, 5.9, 0.8, -1.5, 0, -Math.PI / 2, 6);
      panel(6, 0.35, 0, 2.2, -5.9, 0, 0, 5);
      scene.environment = pm.fromScene(room, 0.03).texture; pm.dispose();
    })();
    scene.add(new THREE.HemisphereLight(0xffffff, 0xdfe6ee, 0.45));
    const key = new THREE.DirectionalLight(0xffffff, 3.0); key.castShadow = true;
    key.shadow.mapSize.set(innerWidth > 700 ? 4096 : 2048, innerWidth > 700 ? 4096 : 2048); key.shadow.radius = 4; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
    scene.add(key, key.target);
    const rim = new THREE.DirectionalLight(0xeaf3ff, 0.6); scene.add(rim);

    // ---------- kit for scene files ----------
    const GROUP = {}; NODES.forEach((n) => (GROUP[n.id] = []));
    const MATS = {}, TEX = [], def0 = {};
    const P = {
      alu: { color: 0xc2c6ca, metalness: 0.7, roughness: 0.36 }, frame: { color: 0x2c3035, metalness: 0.55, roughness: 0.42 },
      dark: { color: 0x3a3e44, metalness: 0.5, roughness: 0.45 }, black: { color: 0x17191c, metalness: 0.2, roughness: 0.55 },
      pcb: { color: 0x1c2b22, metalness: 0.15, roughness: 0.6 }, substrate: { color: 0x3d3428, metalness: 0.2, roughness: 0.5 },
      die: { color: 0x15161a, metalness: 0.55, roughness: 0.22 }, hbm: { color: 0x9aa0a6, metalness: 0.7, roughness: 0.3 },
      ihs: { color: 0xc8ccd0, metalness: 0.9, roughness: 0.25 }, copper: { color: 0xb5683a, metalness: 1, roughness: 0.32 },
      steel: { color: 0xb9bdc1, metalness: 0.9, roughness: 0.28 }, rubber: { color: 0x1b1c1e, metalness: 0, roughness: 0.75 },
      blue: { color: 0x2f74d0, metalness: 0.3, roughness: 0.4 }, red: { color: 0xd04a3a, metalness: 0.3, roughness: 0.4 },
      side: { color: 0xdfe1df, metalness: 0.3, roughness: 0.52 }, white: { color: 0xf1f2f0, metalness: 0.1, roughness: 0.6 },
      concrete: { color: 0xb8b6b0, metalness: 0, roughness: 0.92 }, asphalt: { color: 0x3b3d40, metalness: 0, roughness: 0.95 },
      grass: { color: 0x5f7f4a, metalness: 0, roughness: 1 }, glass: { color: 0x9cc4e4, metalness: 0.2, roughness: 0.08, transparent: true, opacity: 0.35 },
      yellow: { color: 0xe8b520, metalness: 0.3, roughness: 0.45 }, orange: { color: 0xff6a13, metalness: 0.2, roughness: 0.45 },
      green: { color: 0x76b900, metalness: 0.2, roughness: 0.45 }, gold: { color: 0xc9a24a, metalness: 1, roughness: 0.3 },
      battery: { color: 0x2b3a4a, metalness: 0.3, roughness: 0.5 }, gravel: { color: 0x8c8a84, metalness: 0, roughness: 1 },
    };
    const mat = (k, group, over) => {
      const id = (group || '') + '|' + (typeof k === 'object' ? JSON.stringify(k) : k) + (over ? JSON.stringify(over, (kk, v) => (v && v.isTexture ? v.uuid : v)) : '');
      if (!MATS[id]) { const base = typeof k === 'object' ? k : P[k] || { color: k }; MATS[id] = new THREE.MeshStandardMaterial(Object.assign({ envMapIntensity: def0.env || 0.7 }, base, over || {})); if (def0.studio) MATS[id].color.convertSRGBToLinear(); MATS[id].userData.group = group; MATS[id].userData.base = MATS[id].emissive.clone(); }
      return MATS[id];
    };
    const BOX = new THREE.BoxGeometry(1, 1, 1); disposables.push(BOX);
    const RBX = {};
    // rounded box: a segmented box whose vertices are pulled onto an inner box grown by r
    function roundedBox(w, h, d, r, s = 3) {
      const N = 2 * s + 1, geo = new THREE.BoxGeometry(1, 1, 1, N, N, N), pos = geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv;
      const hs = [w / 2, h / 2, d / 2], v = new THREE.Vector3(), inner = new THREE.Vector3(), n = new THREE.Vector3();
      const remap = (t, half) => { const k = Math.round((t + 0.5) * N); if (k <= s) return -half + r * (k / s); if (k >= N - s) return half - r * ((N - k) / s); return -half + r + (2 * half - 2 * r) * ((k - s) / (N - 2 * s)); };
      for (let i = 0; i < pos.count; i++) {
        v.set(remap(pos.getX(i), hs[0]), remap(pos.getY(i), hs[1]), remap(pos.getZ(i), hs[2]));
        // keep the texture spread over the whole face: uv from the remapped position, laid out as BoxGeometry does per face
        { const q = [v.x / w, v.y / h, v.z / d], ax = Math.abs(nor.getX(i)) > 0.5 ? 0 : Math.abs(nor.getY(i)) > 0.5 ? 1 : 2, sg = [nor.getX(i), nor.getY(i), nor.getZ(i)][ax] > 0 ? 1 : -1;
          const P = ax === 0 ? [2, 1, -sg, -1] : ax === 1 ? [0, 2, 1, sg] : [0, 1, sg, -1];
          uv.setXY(i, q[P[0]] * P[2] + 0.5, 0.5 - q[P[1]] * P[3]); }
        inner.set(Math.max(-hs[0] + r, Math.min(hs[0] - r, v.x)), Math.max(-hs[1] + r, Math.min(hs[1] - r, v.y)), Math.max(-hs[2] + r, Math.min(hs[2] - r, v.z)));
        n.copy(v).sub(inner); if (n.lengthSq() < 1e-14) n.set(nor.getX(i), nor.getY(i), nor.getZ(i)); n.normalize();
        v.copy(inner).addScaledVector(n, r); pos.setXYZ(i, v.x, v.y, v.z); nor.setXYZ(i, n.x, n.y, n.z);
      }
      disposables.push(geo); return geo;
    }
    let aoTex = null;
    const AOT = () => aoTex || (aoTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 8, 64, 64, 64); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.55, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); TEX.push(t); return t; })());
    const CYLS = {};
    const resolve = (m, g) => (Array.isArray(m) ? m.map((x) => resolve(x, g)) : m instanceof THREE.Material ? m : mat(m, g));
    function add(mesh, g, parent) {
      mesh.castShadow = true; mesh.receiveShadow = true; mesh.userData.group = g;
      if (g && GROUP[g]) GROUP[g].push(mesh);
      (parent || scene).add(mesh); return mesh;
    }
    const K = {
      THREE, scene, camera, renderer, P, mat, tr,
      accent: new THREE.Color(opts.accent || '#ff6a13'),
      group(x = 0, y = 0, z = 0, parent) { const g = new THREE.Group(); g.position.set(x, y, z); (parent || scene).add(g); return g; },
      box(g, w, h, d, m, x, y, z, parent, rot) { const mesh = new THREE.Mesh(BOX, resolve(m, g)); mesh.scale.set(w, h, d); mesh.position.set(x, y, z); if (rot) mesh.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0); return add(mesh, g, parent); },
      cyl(g, r, h, m, x, y, z, parent, axis, r2, seg = 24) {
        const k = [r, r2 ?? r, h, seg].join(); const geo = CYLS[k] || (CYLS[k] = new THREE.CylinderGeometry(r2 ?? r, r, h, seg));
        const mesh = new THREE.Mesh(geo, resolve(m, g)); mesh.position.set(x, y, z);
        if (axis === 'z') mesh.rotation.x = Math.PI / 2; if (axis === 'x') mesh.rotation.z = Math.PI / 2; return add(mesh, g, parent);
      },
      // many equal boxes as one draw call: list of [x,y,z] centres
      inst(g, w, h, d, m, list, parent) {
        const mesh = new THREE.InstancedMesh(BOX, resolve(m, g), list.length), M = new THREE.Matrix4();
        list.forEach((p, i) => { M.makeScale(w, h, d).setPosition(p[0], p[1], p[2]); mesh.setMatrixAt(i, M); });
        return add(mesh, g, parent);
      },
      // a box with rounded edges (radius r): edges catch highlights like real machined or folded parts
      rbox(g, w, h, d, r, m, x, y, z, parent, rot) {
        r = Math.min(r, w / 2, h / 2, d / 2) * 0.999;
        const k = [w, h, d, r].map((v) => v.toFixed(5)).join();
        const geo = RBX[k] || (RBX[k] = roundedBox(w, h, d, r));
        const mesh = new THREE.Mesh(geo, resolve(m, g)); mesh.position.set(x, y, z); if (rot) mesh.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0); return add(mesh, g, parent);
      },
      // a soft dark patch under an object, like the light blocked near a surface (ambient occlusion)
      ao(w, d, x, y, z, a = 0.55, parent) {
        const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: AOT(), transparent: true, opacity: a, depthWrite: false, color: 0x000000, polygonOffset: true, polygonOffsetFactor: -2 }));
        mesh.rotation.x = -Math.PI / 2; mesh.position.set(x, y, z); mesh.userData.ground = true; mesh.renderOrder = 1; (parent || scene).add(mesh); disposables.push(mesh.geometry, mesh.material); return mesh;
      },
      sphere(g, r, m, x, y, z, parent) { const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), resolve(m, g)); mesh.position.set(x, y, z); return add(mesh, g, parent); },
      tube(g, pts, r, m, parent, opt = {}) {
        const v = pts.map((p) => new THREE.Vector3(...p));
        const curve = opt.straight ? (() => { const cp = new THREE.CurvePath(); for (let i = 1; i < v.length; i++) cp.add(new THREE.LineCurve3(v[i - 1], v[i])); return cp; })() : new THREE.CatmullRomCurve3(v, false, 'catmullrom', opt.tension ?? 0.5);
        const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, opt.seg || Math.max(24, v.length * 12), r, opt.radial || 10, false), resolve(m, g)); return add(mesh, g, parent);
      },
      // a pipe made of straight runs with rounded elbows: cleaner than a spline for building services
      pipe(g, pts, r, m, parent) {
        const v = pts.map((p) => new THREE.Vector3(...p)), cp = new THREE.CurvePath(), rr = r * 3;
        let a = v[0].clone();
        for (let i = 1; i < v.length; i++) {
          const b = v[i];
          if (i < v.length - 1) {
            const n1 = b.clone().sub(v[i - 1]).normalize(), n2 = v[i + 1].clone().sub(b).normalize();
            const p1 = b.clone().addScaledVector(n1, -Math.min(rr, b.distanceTo(v[i - 1]) / 2)), p2 = b.clone().addScaledVector(n2, Math.min(rr, b.distanceTo(v[i + 1]) / 2));
            cp.add(new THREE.LineCurve3(a, p1)); cp.add(new THREE.QuadraticBezierCurve3(p1, b.clone(), p2)); a = p2;
          } else cp.add(new THREE.LineCurve3(a, b));
        }
        const mesh = new THREE.Mesh(new THREE.TubeGeometry(cp, Math.max(32, v.length * 16), r, 12, false), resolve(m, g)); return add(mesh, g, parent);
      },
      // extruded flat shape (x,z outline) of height h, sitting at y
      slab(g, outline, h, m, y = 0, parent) {
        const s = new THREE.Shape(outline.map(([x, z]) => new THREE.Vector2(x, -z)));
        const geo = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }); geo.rotateX(-Math.PI / 2); geo.translate(0, y, 0);
        return add(new THREE.Mesh(geo, resolve(m, g)), g, parent);
      },
      // canvas texture drawn once: fn(ctx, W, H)
      tex(fn, W = 512, H = 128, opt = {}) {
        const cnv = document.createElement('canvas'); cnv.width = W; cnv.height = H; const g = cnv.getContext('2d'); fn(g, W, H);
        const t = new THREE.CanvasTexture(cnv); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; if (opt.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...opt.repeat); }
        TEX.push(t); return t;
      },
      // a box whose front (+z) face carries a texture
      boxF(g, w, h, d, m, front, x, y, z, parent, face = 4) {
        const base = mat(m, g), f = mat(m, g, { map: front, color: 0xffffff }), ms = [base, base, base, base, base, base]; ms[face] = f;
        return K.box(g, w, h, d, ms, x, y, z, parent);
      },
      // things that come apart: obj moves by vec while the explode value runs from a to b
      ex(obj, vec, a = 0, b = 1) { EXP.push({ obj, base: obj.position.clone(), vec: new THREE.Vector3(...vec), a, b }); hasEx = true; },
      // glowing packets along polylines, shown by steps that list the flow name
      flow(name, color, paths, o = {}) { FLOWS[name] = { color, paths, speed: o.speed || 0.18, size: o.size || 0.009, gap: o.gap || 0.12 }; },
      // where a part's numbered pin sits; face = the normal it is seen from (hidden when facing away)
      pin(node, at, face) { ANCHOR[node] = { at, face }; },
      cam(name, pos, target, o = {}) { CAM[name] = [pos, target, o]; },
      anim(fn) { ANIM.push(fn); },
      light(o) { Object.assign(LIGHT, o); },
      // look of the scene: env (reflection strength), exposure, studio (product-shot backdrop instead of the blueprint sheet)
      look(o) { Object.assign(def0, o); },
      ss: (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); },
    };
    const EXP = [], FLOWS = {}, ANCHOR = {}, CAM = {}, ANIM = [], LIGHT = { r: 2 };
    let hasEx = false;
    K.L = window.FIG3D_LIB ? FIG3D_LIB(K) : {};
    const def = build(K) || {};
    if (def0.exposure) renderer.toneMappingExposure = def0.exposure;
    if (def0.studio) root.classList.add('f3-studio');
    if (def0.key) key.intensity = def0.key;
    const STEPD = def.steps || [];

    // lights, shadow box and ground sized to the scene
    const R = LIGHT.r, ctr = new THREE.Vector3(...(LIGHT.c || [0, 0, 0]));
    key.position.copy(ctr).add(new THREE.Vector3(1.3 * R, 2.1 * R, 1.5 * R)); key.target.position.copy(ctr);
    Object.assign(key.shadow.camera, { left: -R * 1.3, right: R * 1.3, top: R * 1.3, bottom: -R * 1.3, near: 0.1, far: R * 6 }); key.shadow.camera.updateProjectionMatrix();
    rim.position.copy(ctr).add(new THREE.Vector3(-1.5 * R, 1.2 * R, -1.3 * R));
    if (def.ground !== false) {
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(R * 12, R * 12), new THREE.ShadowMaterial({ opacity: 0.22 }));
      ground.rotation.x = -Math.PI / 2; ground.position.y = LIGHT.y0 || 0; ground.receiveShadow = true; ground.userData.ground = true; scene.add(ground); disposables.push(ground.geometry, ground.material);
    }
    const controls = new THREE.OrbitControls(camera, cv);
    Object.assign(controls, { enableDamping: true, dampingFactor: 0.08, minDistance: R * 0.18, maxDistance: R * 5, maxPolarAngle: def.below ? Math.PI : Math.PI * 0.495, enablePan: true, screenSpacePanning: true, rotateSpeed: 0.9 });
    if (!CAM.home) CAM.home = [[ctr.x + R * 1.6, ctr.y + R * 1.1, ctr.z + R * 2.2], [ctr.x, ctr.y, ctr.z]];

    // ---------- flows ----------
    const DOTS = {}, FLOWMESH = {};
    Object.entries(FLOWS).forEach(([name, f]) => {
      const geo = DOTS[f.size] || (DOTS[f.size] = new THREE.SphereGeometry(f.size, 12, 10));
      const m = new THREE.MeshBasicMaterial({ color: f.color, toneMapped: false });
      FLOWMESH[name] = f.paths.map((pts) => {
        const curve = new THREE.CurvePath(); for (let i = 1; i < pts.length; i++) curve.add(new THREE.LineCurve3(new THREE.Vector3(...pts[i - 1]), new THREE.Vector3(...pts[i])));
        const n = Math.max(3, Math.round(curve.getLength() / f.gap)), inst = new THREE.InstancedMesh(geo, m, n);
        inst.userData = { curve, n, speed: f.speed, flow: 1 }; inst.frustumCulled = false; inst.visible = false; scene.add(inst); return inst;
      });
      disposables.push(m);
    });
    Object.values(DOTS).forEach((g) => disposables.push(g));
    let flowOn = [];
    const setFlows = (list) => { flowOn = (list || []).filter((k) => FLOWMESH[k]); Object.entries(FLOWMESH).forEach(([k, arr]) => arr.forEach((o) => (o.visible = flowOn.includes(k)))); dirty = true; };
    const tmpM = new THREE.Matrix4(), tmpV = new THREE.Vector3();
    function tickFlows(t) {
      for (const k of flowOn) for (const inst of FLOWMESH[k]) { const { curve, n, speed } = inst.userData, L = curve.getLength(); for (let i = 0; i < n; i++) { const s = ((t * speed) / L + i / n) % 1; tmpV.copy(curve.getPointAt(s)); tmpM.makeTranslation(tmpV.x, tmpV.y, tmpV.z); inst.setMatrixAt(i, tmpM); } inst.instanceMatrix.needsUpdate = true; }
    }

    // ---------- explode ----------
    let eCur = 0, eGoal = 0, eVel = 0;
    function applyExplode(e) { for (const x of EXP) x.obj.position.copy(x.base).addScaledVector(x.vec, K.ss(x.a, x.b, e)); $('exo').textContent = Math.round(e * 100) + '%'; if (def.onExplode) def.onExplode(e); }
    $('exw').hidden = !hasEx;

    // ---------- selection ----------
    let sel = null;
    const ACC = K.accent.clone();
    function highlight(id) {
      Object.values(MATS).forEach((m) => { const on = id && (def0.studio ? def.tint === true : def.tint !== false) && m.userData.group === id && !m.userData.keep; m.emissive.copy(on ? ACC : m.userData.base); m.emissiveIntensity = on ? 0.04 : 1; });
      dirty = true;
    }
    const nodeOf = (id) => NODES.find((n) => n.id === id);
    function select(id, fromStep) {
      sel = id || null; highlight(sel);
      const n = sel && nodeOf(sel);
      $('rb').textContent = n ? n.name : F.title;
      $('rs').innerHTML = n ? fmt(n.read) : esc(tr('Нажмите на деталь, номер или шаг процесса'));
      root.querySelectorAll('[data-part]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.part === sel)));
      if (!fromStep) { pause(); setFlows(sel ? flowsOf(sel) : []); if (sel && CAM[sel] && !quiz) fly(sel); }
    }
    // flows that belong to a part: the ones its steps show, or a flow with the same name
    const flowsOf = (id) => { if (FLOWS[id]) return [id]; const st = F.steps.find((s) => s[0] === id && s[2] && s[2].length); return st ? st[2] : []; };

    // ---------- camera ----------
    let tween = null;
    // a camera entry gives the viewing direction; the distance and centre are fitted to the part (or to the whole model)
    const allMeshes = () => Object.values(GROUP).flat();
    const tmpB = new THREE.Box3(), tmpS = new THREE.Sphere(), IM = new THREE.Matrix4(), IV = new THREE.Vector3();
    function boxOf(meshes) {
      scene.updateMatrixWorld(true); const box = new THREE.Box3();
      for (const m of meshes) {
        if (!m.visible) continue;
        if (m.isInstancedMesh) { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, IM); tmpB.copy(m.geometry.boundingBox).applyMatrix4(IM).applyMatrix4(m.matrixWorld); box.union(tmpB); } }
        else box.expandByObject(m);
      }
      return box;
    }
    function fitCam(name) {
      const v = CAM[name] || CAM.home, o = v[2] || {}; const p = new THREE.Vector3(...v[0]), t = new THREE.Vector3(...v[1]);
      if (o.fit === false) return [p, t];
      const box = boxOf(name === 'home' || name === 'poster' || !GROUP[name] ? allMeshes() : GROUP[name]);
      if (box.isEmpty()) return [p, t];
      box.getBoundingSphere(tmpS);
      const dir = p.clone().sub(t).normalize(), vf = THREE.MathUtils.degToRad(camera.fov / 2), hf = Math.atan(Math.tan(vf) * camera.aspect);
      const dist = Math.max(tmpS.radius * 1.02 / Math.sin(Math.min(vf, hf)), (o.min || 0)) * (o.k || (name === 'home' || name === 'poster' ? 1 : 1.35));
      const c = tmpS.center.clone(); if (o.dy) c.y += o.dy;
      return [c.clone().addScaledVector(dir, dist), c];
    }
    // the camera is fitted to where the parts will be once the model has finished coming apart (eGoal)
    function fly(name, d) {
      let p1, q1;
      if (hasEx && eGoal !== eCur) { applyExplode(eGoal); [p1, q1] = fitCam(name); applyExplode(eCur); } else [p1, q1] = fitCam(name);
      tween = { t0: performance.now(), d: reduce ? 1 : d ?? 1150, p0: camera.position.clone(), q0: controls.target.clone(), p1, q1 };
    }
    controls.addEventListener('start', () => { tween = null; $('hint').hidden = true; spin = false; });
    // zoom buttons: move the camera along its line to the target, within the same limits as the pinch
    const zoomBy = (k) => { const off = camera.position.clone().sub(controls.target), r = Math.min(controls.maxDistance, Math.max(controls.minDistance, off.length() * k)); spin = false; $('hint').hidden = true;
      tween = { t0: performance.now(), d: 320, p0: camera.position.clone(), p1: controls.target.clone().add(off.setLength(r)), q0: controls.target.clone(), q1: controls.target.clone() }; dirty = true; };
    $('zin').addEventListener('click', () => zoomBy(1 / 1.5)); $('zout').addEventListener('click', () => zoomBy(1.5));
    // two-finger pinch that starts on a pin or label: those sit above the canvas, so OrbitControls never sees the touches; zoom here instead
    { const st = $('stage'); let pz = null; const gap = (e) => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      st.addEventListener('touchstart', (e) => { if (e.touches.length === 2 && [...e.touches].some((t) => t.target !== cv)) { pz = { d: gap(e), r: camera.position.distanceTo(controls.target) }; tween = null; spin = false; $('hint').hidden = true; } }, { passive: true });
      st.addEventListener('touchmove', (e) => { if (!pz || e.touches.length !== 2) return; e.preventDefault(); const r = Math.min(controls.maxDistance, Math.max(controls.minDistance, pz.r * pz.d / Math.max(1, gap(e)))); camera.position.sub(controls.target).setLength(r).add(controls.target); dirty = true; }, { passive: false });
      st.addEventListener('touchend', (e) => { if (e.touches.length < 2) pz = null; }, { passive: true }); st.addEventListener('touchcancel', () => { pz = null; }, { passive: true }); }
    controls.addEventListener('change', () => (dirty = true));
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

    // ---------- pins and chips ----------
    const pinHost = $('pins'), chips = $('chips');
    NODES.forEach((n, i) => {
      if (ANCHOR[n.id]) { const b = document.createElement('button'); b.className = 'pin'; b.type = 'button'; b.dataset.part = n.id; b.setAttribute('aria-label', n.name); b.innerHTML = `<i>${i + 1}</i><em>${esc(n.name)}</em>`; pinHost.appendChild(b); }
      const ch = document.createElement('button'); ch.type = 'button'; ch.dataset.part = n.id; ch.setAttribute('aria-pressed', 'false'); ch.innerHTML = `<i>${i + 1}</i>${esc(n.name)}`; chips.appendChild(ch);
    });
    const pv = new THREE.Vector3(), cd = new THREE.Vector3();
    const anchorAt = (a) => { const v = typeof a.at === 'function' ? a.at(eCur) : a.at; return Array.isArray(v) ? pv.set(v[0], v[1], v[2]) : pv.copy(v); };
    function placePins() {
      const W = stage.clientWidth, H = stage.clientHeight, pts = [];
      for (const b of pinHost.children) {
        const a = ANCHOR[b.dataset.part]; anchorAt(a); cd.copy(pv).sub(camera.position);
        const f = typeof a.face === 'function' ? a.face(eCur) : a.face;
        const facing = !f || cd.x * f[0] + cd.y * f[1] + cd.z * f[2] < 0;
        pv.project(camera);
        const vis = facing && pv.z < 1 && Math.abs(pv.x) < 1.02 && Math.abs(pv.y) < 1.02;
        pts.push({ b, x: (pv.x * 0.5 + 0.5) * W, y: (-pv.y * 0.5 + 0.5) * H, vis });
      }
      for (let it = 0; it < 24; it++) for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { const p = pts[i], q = pts[j]; if (!p.vis || !q.vis) continue; const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy); if (d < 26 && d > 0.01) { const k = (26 - d) / 2 / d; p.x -= dx * k; p.y -= dy * k; q.x += dx * k; q.y += dy * k; } }
      for (const p of pts) { p.b.style.display = p.vis ? '' : 'none'; p.b.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`; p.b.classList.toggle('dim', !!sel && p.b.dataset.part !== sel); p.b.classList.toggle('left', p.x > W * 0.62); }
    }

    // ---------- step player ----------
    let step = 0, playing = false, timer = 0;
    const N = F.steps.length;
    function go(i) {
      if (!N) return;
      step = Math.max(0, Math.min(N - 1, i)); const [node, ex, flow, text] = F.steps[step], d = STEPD[step] || {};
      const e = d.e ?? (ex === 1 ? 1 : ex === 0 ? 0 : eGoal); eGoal = e; $('exr').value = Math.round(e * 100);
      select(node || null, true); setFlows(flow); fly(d.cam || (node && CAM[node] ? node : 'home'));
      $('say').innerHTML = fmt(text); $('rng').value = step;
      $('count').innerHTML = `${String(step + 1).padStart(2, '0')} <span>/ ${String(N).padStart(2, '0')}</span>`;
    }
    function schedule() { clearTimeout(timer); timer = setTimeout(() => { if (!playing) return; if (step >= N - 1) return pause(); go(step + 1); schedule(); }, Math.min(9500, 2800 + F.steps[step][3].length * 40)); }
    function play() { playing = true; $('play').innerHTML = PAUSE; $('play').setAttribute('aria-label', tr('Пауза')); go(step >= N - 1 ? 0 : step); schedule(); }
    function pause() { playing = false; clearTimeout(timer); $('play').innerHTML = PLAY; $('play').setAttribute('aria-label', tr('Запустить процесс')); }
    $('play').onclick = () => (playing ? pause() : play());
    $('prev').onclick = () => { pause(); go(step - 1); };
    $('next').onclick = () => { pause(); go(step + 1); };
    $('rng').oninput = (e) => { pause(); go(+e.target.value); };
    $('exr').oninput = (e) => { pause(); eGoal = +e.target.value / 100; };
    $('reset').onclick = () => { pause(); endQuiz(); eGoal = 0; $('exr').value = 0; select(null, true); setFlows([]); fly('home'); };
    c.key = (e) => { if (e.target.closest && e.target.closest('input')) return; if (e.key === 'ArrowRight') { pause(); go(step + 1); } else if (e.key === 'ArrowLeft') { pause(); go(step - 1); } };

    // ---------- check yourself: find the part by name ----------
    let quiz = null;
    const ask = $('ask');
    function endQuiz() { if (!quiz) return; clearTimeout(quiz.t); quiz = null; ask.hidden = true; root.classList.remove('f3-quizzing'); }
    function askNext() {
      if (quiz.i >= quiz.list.length) {
        const ok = quiz.ok, n = quiz.list.length; ask.innerHTML = `<b>${tr('{0} из {1} с первой попытки', ok, n)}</b><button type="button" data-f3q="again">${tr('Ещё раз')}</button>`;
        if (opts.onQuiz) opts.onQuiz(c.id, ok, n); quiz.done = true; return;
      }
      quiz.miss = 0; const n = nodeOf(quiz.list[quiz.i]);
      ask.innerHTML = `<span>${tr('Найди на модели')} · ${quiz.i + 1}/${quiz.list.length}</span><b>${esc(n.name)}</b><button type="button" data-f3q="stop">${tr('Хватит')}</button>`;
    }
    function startQuiz() {
      pause(); select(null, true); setFlows([]);
      const list = NODES.filter((n) => GROUP[n.id].length).map((n) => n.id).sort(() => Math.random() - 0.5).slice(0, 6);
      if (!list.length) return;
      quiz = { list, i: 0, ok: 0 }; ask.hidden = false; root.classList.add('f3-quizzing'); askNext();
    }
    function answer(id) {
      if (!quiz || quiz.done || !id) return;
      const want = quiz.list[quiz.i];
      if (id === want) { if (!quiz.miss) quiz.ok++; select(id, true); ask.classList.remove('no'); ask.classList.add('yes'); quiz.i++; quiz.t = setTimeout(() => { ask.classList.remove('yes'); if (quiz) { select(null, true); askNext(); } }, 900); }
      else { quiz.miss++; ask.classList.remove('no'); void ask.offsetWidth; ask.classList.add('no'); if (quiz.miss >= 2) { select(want, true); fly(CAM[want] ? want : 'home'); } }
    }
    $('quiz').onclick = () => (quiz ? endQuiz() : startQuiz());
    ask.addEventListener('click', (e) => { const b = e.target.closest('[data-f3q]'); if (!b) return; if (b.dataset.f3q === 'again') startQuiz(); else endQuiz(); });
    root.addEventListener('click', (e) => { const b = e.target.closest('[data-part]'); if (!b) return; if (quiz) return answer(b.dataset.part); select(sel === b.dataset.part ? null : b.dataset.part); });

    // tap a part in 3D
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null;
    cv.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
    cv.addEventListener('pointerup', (e) => {
      if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
      const r = cv.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(scene.children, true).find((h) => h.object.visible && !h.object.userData.ground && !h.object.userData.flow && h.object.userData.group && GROUP[h.object.userData.group]);
      const g = hit ? hit.object.userData.group : null;
      if (quiz) return answer(g);
      select(g && g !== sel ? g : null);
    });

    // ---------- size, idle spin, render loop (renders only when something changes) ----------
    let dirty = true, spin = !reduce && !opts.poster;
    function resize() { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < 0.9 ? 36 : 30; camera.updateProjectionMatrix(); dirty = true; }
    const ro = new ResizeObserver(resize); ro.observe(stage); resize();
    { const [p, t] = fitCam('home'); camera.position.copy(p); controls.target.copy(t); }
    let last = performance.now(), alive = true, frame = 0, visible = true;
    const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; }); io.observe(stage);
    function loop(now) {
      if (!alive) return;
      frame = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!visible || document.hidden) return;
      if (eCur !== eGoal || eVel) { if (reduce) eCur = eGoal; else { eVel += ((eGoal - eCur) * 70 - eVel * 15) * dt; eCur += eVel * dt; if (Math.abs(eGoal - eCur) < 0.0005 && Math.abs(eVel) < 0.001) { eCur = eGoal; eVel = 0; } } applyExplode(eCur); dirty = true; }
      if (tween) { const k = Math.min(1, (now - tween.t0) / tween.d), q = ease(k); camera.position.lerpVectors(tween.p0, tween.p1, q); controls.target.lerpVectors(tween.q0, tween.q1, q); if (k >= 1) tween = null; dirty = true; }
      if (spin && !tween && !sel && !playing) { const o = camera.position.clone().sub(controls.target); o.applyAxisAngle(new THREE.Vector3(0, 1, 0), dt * 0.12); camera.position.copy(controls.target).add(o); dirty = true; }
      controls.update();
      if (flowOn.length) { tickFlows(reduce ? 0 : now / 1000); dirty = true; }
      if (ANIM.length && !reduce) { for (const f of ANIM) f(now / 1000, dt, eCur); dirty = true; }
      if (!dirty) return;
      dirty = false;
      renderer.render(scene, camera);
      placePins();
    }
    $('load').hidden = true;
    applyExplode(0);
    if (opts.node && nodeOf(opts.node)) { select(opts.node, true); setFlows(flowsOf(opts.node)); fly(CAM[opts.node] ? opts.node : 'home', 1); spin = false; $('say').textContent = tr('Нажмите «Запустить процесс», чтобы увидеть по шагам, как это работает.'); $('count').innerHTML = `01 <span>/ ${String(N).padStart(2, '0')}</span>`; }
    else if (opts.poster) { select(null, true); $('count').textContent = ''; }
    else { go(0); tween.d = 1; }
    if (opts.poster) { eCur = eGoal = def.posterE || 0; applyExplode(eCur); { const [p, t] = fitCam(CAM.poster ? 'poster' : 'home'); camera.position.copy(p); controls.target.copy(t); } controls.update(); tween = null; }
    frame = requestAnimationFrame(loop);
    c.dbg = { camera, controls, fitCam, GROUP };
    c.render = () => { controls.update(); renderer.render(scene, camera); placePins(); };
    return () => {
      alive = false; cancelAnimationFrame(frame); pause(); endQuiz(); ro.disconnect(); io.disconnect(); controls.dispose();
      scene.traverse((o) => { if (o.geometry && o.geometry !== BOX) o.geometry.dispose(); });
      Object.values(CYLS).forEach((g) => g.dispose()); disposables.forEach((d) => d.dispose && d.dispose());
      Object.values(MATS).forEach((m) => m.dispose()); TEX.forEach((t) => t.dispose());
      if (scene.environment) scene.environment.dispose();
      renderer.dispose(); if (renderer.forceContextLoss) renderer.forceContextLoss();
    };
  }

  window.FIG3D = {
    def: (id, build) => { SCENES[id] = build; },
    open, close, webgl, isOpen: () => !!cur,
    render: () => cur && cur.render && cur.render(),
    _dbg: () => cur && cur.dbg,
    popped: () => { if (skipPop) { skipPop = false; return true; } if (!cur) return false; close(true); return true; },
  };
})();
