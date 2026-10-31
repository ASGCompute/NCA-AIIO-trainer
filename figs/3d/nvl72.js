// 3D GB200 NVL72 rack, loaded on first open (three.js r128, MIT, vendored next to this file).
// Opens over the app like the figure viewer: orbit, a 12-step process with camera moves, a tray that comes apart,
// coolant, power and NVLink packets. Presentation follows the studio cards of NVIDIA's open SimReady asset library.
(function () {
  let cur = null, skipPop = false;
  const X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const ARROW = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  function close(viaHistory) {
    if (!cur) return;
    const c = cur; cur = null;
    try { c.cleanup && c.cleanup(); } catch (e) {}
    document.removeEventListener('keydown', c.onKey, true);
    c.root.remove(); document.documentElement.style.overflow = '';
    if (c.opener && c.opener.isConnected) c.opener.focus({ preventScroll: true });
    if (!viaHistory && history.state && history.state.n3) { skipPop = true; history.back(); }
  }
  function open(opts = {}) {
    if (cur) close();
    const root = document.createElement('div');
    root.className = 'n3'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', tr('Стойка GB200 NVL72 в 3D'));
    root.innerHTML = `<div class="n3-in">
      <div class="n3-top"><button class="n3-x" data-n3close aria-label="${tr('Закрыть')}">${X}</button>
        <div class="n3-name"><span class="n3-eye">aiio-path / 2.2</span><h2>NVL72 Rack</h2></div>
        <div class="n3-count" data-n3="count">0001 <span>/ 0012</span></div></div>
      <div class="n3-frame" data-n3="stage">
        <canvas data-n3="cv" aria-label="${tr('3D-модель стойки GB200 NVL72')}"></canvas>
        <div class="n3-pins" data-n3="pins"></div>
        <div class="n3-load" data-n3="load">loading_asset…</div>
        <button class="n3-reset" data-n3="reset" type="button">${tr('Общий вид')}</button>
        <div class="n3-asset" data-n3="asset">gb200_nvl72_rack_a01</div>
        <div class="n3-hint" data-n3="hint">drag · pinch · tap</div>
      </div>
      <div class="n3-box">
        <div class="n3-ctl">
          <button class="n3-btn play" data-n3="play" type="button" aria-label="${tr('Запустить процесс')}"></button>
          <button class="n3-btn" data-n3="prev" type="button" aria-label="${tr('Назад')}">${ARROW('M15 6l-6 6 6 6')}</button>
          <input data-n3="rng" type="range" min="0" max="11" step="1" value="0" aria-label="${tr('Шаг')}">
          <button class="n3-btn" data-n3="next" type="button" aria-label="${tr('Дальше')}">${ARROW('M9 6l6 6-6 6')}</button>
        </div>
        <p class="n3-say" data-n3="say" aria-live="polite"></p>
      </div>
      <div class="n3-box n3-read" aria-live="polite"><b data-n3="rb"></b><span data-n3="rs"></span>
        <div class="n3-ex"><label>${tr('Разборка лотка')}<input data-n3="exr" type="range" min="0" max="100" step="1" value="0"></label><output data-n3="exo">0%</output></div></div>
      <div class="n3-chips" data-n3="chips" role="group" aria-label="${tr('Детали')}"></div>
      <p class="n3-note">${tr('Модель упрощена и построена по открытым спецификациям GB200 NVL72. Это не официальная модель NVIDIA. Подача — по образцу открытой библиотеки 3D-ассетов NVIDIA SimReady.')}</p>
    </div>`;
    document.body.appendChild(root);
    document.documentElement.style.overflow = 'hidden';
    const c = cur = { root, opener: document.activeElement };
    try { history.pushState({ n3: 1 }, ''); } catch (e) {}
    c.onKey = (e) => { if (cur === c && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
    document.addEventListener('keydown', c.onKey, true);
    root.querySelector('[data-n3close]').addEventListener('click', () => close());
    root.querySelector('[data-n3close]').focus({ preventScroll: true });
    try { c.cleanup = init(root); if (opts.onSeen) opts.onSeen(); }
    catch (e) { root.querySelector('[data-n3="load"]').textContent = tr('Не удалось запустить 3D на этом устройстве.'); }
  }
  const webgl = () => { try { const cv = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (cv.getContext('webgl') || cv.getContext('experimental-webgl'))); } catch (e) { return false; } };

  function init(root) {
  const $ = (id) => root.querySelector('[data-n3="' + id + '"]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- parts, readouts and the process ----------
  const PARTS = [
    ['rack', tr('Стойка NVL72'), tr('72 GPU + 36 CPU · ~120 кВт · ~1,4 т · 48U · GB300: Blackwell Ultra, 288 ГБ HBM3e на GPU')],
    ['tray', tr('Вычислительный лоток'), tr('18 лотков по 1U · в каждом 2 суперчипа GB200 = 2 Grace + 4 Blackwell')],
    ['liquid', tr('Жидкостное охлаждение'), tr('Cold plates на каждом чипе · быстросъёмные разъёмы · коллекторы сзади · CDU')],
    ['gpu', tr('GPU Blackwell'), tr('Два кристалла в одном корпусе · 8 стеков HBM3e · 186 ГБ (GB200), 288 ГБ (GB300)')],
    ['cpu', tr('CPU Grace'), tr('72 ядра Arm Neoverse V2 · 480 ГБ LPDDR5X · NVLink-C2C с GPU: 900 ГБ/с')],
    ['nvsw', tr('Лотки NVLink Switch'), tr('9 лотков по 2 чипа NVLink Switch · 1,8 ТБ/с на GPU · 130 ТБ/с на стойку')],
    ['spine', tr('Медный NVLink-spine'), tr('Тысячи медных пар сзади стойки: все 72 GPU со всеми, без оптики и трансиверов')],
    ['power', tr('Питание'), tr('Силовые полки по 33 кВт сверху и снизу · общая шина 54 В DC сзади')],
    ['net', tr('Сеть наружу'), tr('Свой порт на каждый GPU: 400G ConnectX-7 (GB200), 800G ConnectX-8 (GB300) · BlueField-3')],
  ];
  const ASSET = { rack: 'gb200_nvl72_rack_a01', tray: 'compute_tray_1u_gb200_b01', liquid: 'coldplate_loop_qd_a01', gpu: 'blackwell_b200_package_a01', cpu: 'grace_cpu_lpddr5x_a01', nvsw: 'nvlink_switch_tray_a01', spine: 'nvlink_copper_spine_a01', power: 'power_shelf_33kw_busbar_a01', net: 'connectx_osfp_uplink_a01' };
  const STEPS = [
    { sel: 'rack', e: 0, cam: 'front', flow: [], t: tr('Это GB200 NVL72: одна стойка, 72 GPU Blackwell и 36 CPU Grace, связанные NVLink в один домен. Около 120 кВт, ~1,4 тонны, охлаждение только жидкостью.') },
    { sel: 'tray', e: 0.36, cam: 'tray', flow: [], t: tr('В стойке 18 вычислительных лотков по 1U. Выдвигаем один на рельсах — внутри два суперчипа GB200.') },
    { sel: 'liquid', e: 0.56, cam: 'trayTop', flow: [], t: tr('Снимаем крышку. Каждый суперчип — 1 Grace и 2 Blackwell на одной плате. Сверху на чипах стоят медные cold plates со шлангами.') },
    { sel: 'liquid', e: 0.8, cam: 'trayTop', flow: [], t: tr('Поднимаем пластины: по шлангам к каждому чипу идёт жидкость. Сзади лоток подключается к коллекторам стойки быстросъёмными разъёмами без капель.') },
    { sel: 'gpu', e: 1, cam: 'gpu', flow: [], t: tr('Под пластиной — GPU Blackwell: два кристалла в одном корпусе работают как один GPU, по бокам 8 стеков HBM3e — 186 ГБ в GB200, 288 ГБ в GB300.') },
    { sel: 'cpu', e: 1, cam: 'gpu', flow: [], t: tr('Рядом CPU Grace: 72 ядра Arm и 480 ГБ памяти LPDDR5X. С двумя своими GPU он связан NVLink-C2C на 900 ГБ/с.') },
    { sel: 'nvsw', e: 0, cam: 'switch', flow: [], t: tr('Задвигаем лоток. В середине стойки 9 лотков NVLink Switch, по 2 чипа в каждом: 1,8 ТБ/с на каждый GPU, 130 ТБ/с на стойку.') },
    { sel: 'spine', e: 0, cam: 'rear', flow: ['spine'], t: tr('Сзади — медный NVLink-spine: тысячи пар проводов соединяют все лотки со всеми коммутаторами. Без оптики: медь дешевле и не тратит энергию на трансиверы.') },
    { sel: 'liquid', e: 0, cam: 'rear34', flow: ['liquid'], t: tr('Там же коллекторы: холодная жидкость идёт вниз к лоткам, горячая поднимается и уходит в CDU, а тот отдаёт тепло контуру здания.') },
    { sel: 'power', e: 0, cam: 'power', flow: ['power'], t: tr('Питание: силовые полки по 33 кВт сверху и снизу. Ток идёт по медной шине 54 В постоянного тока вдоль задней стенки.') },
    { sel: 'net', e: 0, cam: 'net', flow: ['net'], t: tr('Наружу у каждого GPU свой порт: 400G ConnectX-7 в GB200, 800G ConnectX-8 в GB300. Через них стойки собираются в SuperPOD.') },
    { sel: null, e: 0, cam: 'front', flow: ['spine', 'liquid'], t: tr('Итог: в DGX H100 NVLink-домен — 8 GPU в сервере, здесь — 72 GPU в стойке. Tensor parallelism помещается в стойку, и она работает как один огромный GPU.') },
  ];

  // ---------- renderer, studio, camera ----------
  const stage = $('stage'), cv = $('cv');
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.physicallyCorrectLights = true;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 60);

  // a soft studio for reflections: a white room with two big light panels
  (function env() {
    const pm = new THREE.PMREMGenerator(renderer), room = new THREE.Scene();
    const box = new THREE.Mesh(new THREE.BoxGeometry(10, 6, 10), new THREE.MeshBasicMaterial({ color: 0xbfc3c2, side: THREE.BackSide }));
    room.add(box);
    const panel = (w, h, x, y, z, ry, c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.y = ry; room.add(m); return m; };
    panel(4, 2.4, 0, 2.2, 4.9, Math.PI, 0xffffff).material.color.multiplyScalar(5);
    panel(3, 2, -4.9, 1.6, 0, Math.PI / 2, 0xffffff).material.color.multiplyScalar(3);
    const top = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), new THREE.MeshBasicMaterial({ color: 0xffffff })); top.position.y = 2.95; top.rotation.x = Math.PI / 2; top.material.color.multiplyScalar(2.5); room.add(top);
    scene.environment = pm.fromScene(room, 0.04).texture;
  })();
  scene.add(new THREE.HemisphereLight(0xffffff, 0xe9e9e4, 0.35));
  const key = new THREE.DirectionalLight(0xffffff, 3.1);
  key.position.set(2.6, 4.2, 3.0); key.castShadow = true;
  key.shadow.mapSize.set(innerWidth > 700 ? 4096 : 2048, innerWidth > 700 ? 4096 : 2048); key.shadow.radius = 4; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -1.6, right: 1.6, top: 2.6, bottom: -0.6, near: 0.5, far: 9 });
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xeaf3ff, 0.55); rim.position.set(-3, 2.5, -2.5); scene.add(rim);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: 0.2 }));
  // a soft contact shadow under the rack and the CDU, like a studio product shot
  (function contact() {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    const gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(0,0,0,0.42)'); gr.addColorStop(0.55, 'rgba(0,0,0,0.12)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.0), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(0.25, 0.002, -0.05); scene.add(m);
  })();
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  const controls = new THREE.OrbitControls(camera, cv);
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.08, minDistance: 0.35, maxDistance: 6, maxPolarAngle: Math.PI * 0.49, enablePan: true, screenSpacePanning: true });

  // ---------- materials and helpers ----------
  const GROUP = {}; PARTS.forEach(([id]) => (GROUP[id] = []));
  const MATS = {};
  const mat = (group, keyName, p) => { const id = group + '|' + keyName; if (!MATS[id]) { MATS[id] = new THREE.MeshStandardMaterial(Object.assign({ envMapIntensity: 1 }, p)); MATS[id].userData.group = group; } return MATS[id]; };
  const P = {
    alu: { color: 0xc2c6ca, metalness: 0.7, roughness: 0.36 },
    frame: { color: 0x2c3035, metalness: 0.55, roughness: 0.42 },
    dark: { color: 0x3a3e44, metalness: 0.5, roughness: 0.45 },
    black: { color: 0x17191c, metalness: 0.2, roughness: 0.55 },
    pcb: { color: 0x1c2b22, metalness: 0.15, roughness: 0.6 },
    substrate: { color: 0x3d3428, metalness: 0.2, roughness: 0.5 },
    die: { color: 0x15161a, metalness: 0.55, roughness: 0.22 },
    hbm: { color: 0x9aa0a6, metalness: 0.7, roughness: 0.3 },
    ihs: { color: 0xc8ccd0, metalness: 0.9, roughness: 0.25 },
    copper: { color: 0xb5683a, metalness: 1, roughness: 0.32 },
    steel: { color: 0xb9bdc1, metalness: 0.9, roughness: 0.28 },
    rubber: { color: 0x1b1c1e, metalness: 0, roughness: 0.75 },
    blue: { color: 0x2f74d0, metalness: 0.3, roughness: 0.4 },
    red: { color: 0xd04a3a, metalness: 0.3, roughness: 0.4 },
    side: { color: 0xdfe1df, metalness: 0.3, roughness: 0.52 },
  };
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  function add(mesh, group, parent) {
    mesh.castShadow = true; mesh.receiveShadow = true; mesh.userData.group = group;
    if (group && GROUP[group]) GROUP[group].push(mesh);
    (parent || scene).add(mesh); return mesh;
  }
  function box(w, h, d, m, x, y, z, group, parent) { const mesh = new THREE.Mesh(BOX, m); mesh.scale.set(w, h, d); mesh.position.set(x, y, z); return add(mesh, group, parent); }
  function cyl(r, h, m, x, y, z, group, parent, axis) { const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 24), m); mesh.position.set(x, y, z); if (axis === 'z') mesh.rotation.x = Math.PI / 2; if (axis === 'x') mesh.rotation.z = Math.PI / 2; return add(mesh, group, parent); }
  function tube(points, r, m, group, parent) { const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))); const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, r, 10, false), m); return add(mesh, group, parent); }

  // front panels are drawn once on canvas: ports, drive bays, vents, LEDs
  const TEX = {};
  function frontTex(kind) {
    if (TEX[kind]) return TEX[kind];
    const W = 1024, H = 100, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    const rr = (x, y, w, h, r, fill, stroke) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = 2; g.stroke(); } };
    const grad = (a, b) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, a); gr.addColorStop(1, b); return gr; };
    const vents = (x0, x1, col) => { g.fillStyle = col; for (let x = x0; x < x1; x += 9) for (let y = 16; y < H - 14; y += 9) { g.beginPath(); g.arc(x, y + ((x / 9) % 2) * 4, 2.6, 0, 7); g.fill(); } };
    if (kind === 'compute') {
      g.fillStyle = grad('#e9ebec', '#cfd3d6'); g.fillRect(0, 0, W, H);
      rr(8, 10, 34, 80, 6, '#c3c7cb'); rr(W - 42, 10, 34, 80, 6, '#c3c7cb');
      for (let i = 0; i < 8; i++) { rr(60 + i * 34, 14, 26, 72, 4, '#3a3e43'); rr(64 + i * 34, 20, 18, 52, 3, '#c9cdd1'); g.fillStyle = i < 6 ? '#76b900' : '#9aa0a6'; g.beginPath(); g.arc(73 + i * 34, 80, 2.6, 0, 7); g.fill(); }
      vents(345, 470, '#9aa0a6');
      for (let i = 0; i < 4; i++) { rr(490 + i * 74, 22, 64, 56, 5, '#b9bec4', '#8d939a'); rr(498 + i * 74, 32, 48, 36, 3, '#1a1c1f'); }
      rr(800, 26, 46, 48, 5, '#b9bec4', '#8d939a'); rr(806, 34, 34, 32, 3, '#1a1c1f'); rr(852, 30, 34, 40, 4, '#2a2d31');
      vents(900, 960, '#9aa0a6'); g.fillStyle = '#76b900'; g.beginPath(); g.arc(972, 30, 5, 0, 7); g.fill(); g.fillStyle = '#3d8bd9'; g.beginPath(); g.arc(972, 70, 5, 0, 7); g.fill();
    } else if (kind === 'nvsw') {
      g.fillStyle = grad('#4a4f56', '#33373c'); g.fillRect(0, 0, W, H);
      rr(8, 10, 34, 80, 6, '#5d636b'); rr(W - 42, 10, 34, 80, 6, '#5d636b');
      vents(60, W - 140, '#22252a');
      rr(W - 128, 28, 70, 44, 5, '#2a2d31'); g.fillStyle = '#76b900'; g.beginPath(); g.arc(W - 70, 50, 5, 0, 7); g.fill();
    } else if (kind === 'power') {
      g.fillStyle = grad('#dfe2e4', '#c7cbce'); g.fillRect(0, 0, W, H);
      for (let i = 0; i < 6; i++) { const x = 20 + i * 166; rr(x, 8, 156, 84, 6, '#eceeef', '#a9aeb3'); vents(x + 14, x + 108, '#a2a7ac'); rr(x + 116, 22, 26, 56, 5, '#6b7178'); g.fillStyle = '#76b900'; g.beginPath(); g.arc(x + 129, 16, 4, 0, 7); g.fill(); }
    } else if (kind === 'blank') {
      g.fillStyle = grad('#3a3e43', '#2a2d31'); g.fillRect(0, 0, W, H); vents(40, W - 40, '#1c1e21');
    } else if (kind === 'tor') {
      g.fillStyle = grad('#3b3f45', '#2b2e33'); g.fillRect(0, 0, W, H);
      for (let i = 0; i < 24; i++) for (let j = 0; j < 2; j++) rr(70 + i * 34, 16 + j * 38, 28, 28, 3, '#15171a', '#5d636b');
      g.fillStyle = '#76b900'; for (let i = 0; i < 24; i++) g.fillRect(76 + i * 34, 48, 6, 3);
    }
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; TEX[kind] = t; return t;
  }
  function chassis(kind, group, y, h, parent) {
    const bodyM = kind === 'nvsw' || kind === 'tor' ? mat(group, 'dark', P.dark) : mat(group, 'alu', P.alu);
    const front = mat(group, 'front-' + kind, { map: frontTex(kind), metalness: 0.35, roughness: 0.45 });
    const mesh = new THREE.Mesh(BOX, [bodyM, bodyM, bodyM, bodyM, front, bodyM]);
    mesh.scale.set(0.442, h, kind === 'blank' ? 0.006 : 0.8); mesh.position.set(0, y, kind === 'blank' ? 0.432 : 0.035);
    return add(mesh, group, parent);
  }

  // ---------- the rack ----------
  const U = 0.04445, Y0 = 0.12, RW = 0.6, RD = 1.07, RH = 2.06;
  const yU = (u) => Y0 + u * U + U / 2;
  const fr = mat('rack', 'frame', P.frame), sideM = mat('rack', 'side', P.side);
  for (const x of [-RW / 2 + 0.02, RW / 2 - 0.02]) for (const z of [-RD / 2 + 0.02, RD / 2 - 0.02]) box(0.04, RH - 0.1, 0.04, fr, x, (RH - 0.1) / 2 + 0.08, z, 'rack');
  box(RW, 0.05, RD, fr, 0, RH - 0.025, 0, 'rack');
  box(RW, 0.06, RD, fr, 0, 0.08, 0, 'rack');
  for (const x of [-0.235, 0.235]) for (const z of [0.44, -0.40]) box(0.012, RH - 0.2, 0.03, mat('rack', 'rail', P.steel), x, RH / 2, z, 'rack');
  box(0.008, RH - 0.14, RD - 0.06, sideM, -RW / 2 + 0.004, RH / 2 + 0.01, 0, 'rack');
  for (const x of [-0.24, 0.24]) for (const z of [-0.45, 0.45]) { cyl(0.028, 0.04, mat('rack', 'wheel', P.black), x, 0.03, z, 'rack', null, 'x'); }
  // slot plan, bottom to top
  const plan = [];
  const push = (kind, n) => { for (let i = 0; i < n; i++) plan.push(kind); };
  push('power', 3); push('blank', 1); push('compute', 8); push('nvsw', 9); push('compute', 10); push('blank', 1); push('power', 3); push('blank', 4); push('tor', 1); push('blank', 1);
  const HERO_U = plan.indexOf('compute', 21) + 5;
  const tz = { compute: 'tray', nvsw: 'nvsw', power: 'power', tor: 'net', blank: 'blank' };
  plan.forEach((kind, u) => { if (u === HERO_U) return; chassis(kind, tz[kind], yU(u), U - 0.003); });
  const yHero = yU(HERO_U);

  // ---------- the hero tray (slides out, lid off, cold plates up, packages up) ----------
  const hero = new THREE.Group(); hero.position.set(0, yHero, 0.035); scene.add(hero);
  const H2 = (U - 0.003) / 2, trayAlu = mat('tray', 'alu', P.alu);
  box(0.442, 0.0025, 0.8, trayAlu, 0, -H2 + 0.00125, 0, 'tray', hero);
  for (const x of [-0.22, 0.22]) box(0.0025, U - 0.006, 0.8, trayAlu, x, 0, 0, 'tray', hero);
  box(0.442, U - 0.003, 0.006, [trayAlu, trayAlu, trayAlu, trayAlu, mat('tray', 'front-compute', { map: frontTex('compute'), metalness: 0.35, roughness: 0.45 }), trayAlu], 0, 0, 0.397, 'tray', hero);
  box(0.442, 0.012, 0.004, trayAlu, 0, -H2 + 0.006, -0.398, 'tray', hero);
  const lid = new THREE.Group(); hero.add(lid);
  const lidM = mat('tray', 'lid', Object.assign({ transparent: true, opacity: 1 }, P.alu));
  box(0.442, 0.0018, 0.8, lidM, 0, H2 - 0.0009, 0, 'tray', lid);
  const yb = -H2 + 0.0025;
  box(0.43, 0.0016, 0.66, mat('tray', 'pcb', P.pcb), 0, yb + 0.0008, -0.05, 'tray', hero);
  // fans behind the front panel, OSFP cages, BlueField cards
  for (let i = 0; i < 8; i++) { const x = -0.19 + i * 0.054; box(0.048, U - 0.012, 0.03, mat('tray', 'fan', P.black), x, 0, 0.33, 'tray', hero); cyl(0.013, 0.031, mat('tray', 'hub', P.dark), x, 0, 0.33, 'tray', hero, 'z'); }
  for (let i = 0; i < 4; i++) box(0.024, 0.014, 0.075, mat('net', 'osfp', P.steel), 0.035 + i * 0.033, yb + 0.009, 0.35, 'net', hero);
  for (const x of [-0.19, 0.19]) { box(0.06, 0.0016, 0.1, mat('net', 'bf', P.pcb), x, yb + 0.012, 0.36, 'net', hero); box(0.03, 0.005, 0.03, mat('net', 'bfchip', P.die), x, yb + 0.0155, 0.35, 'net', hero); }
  // two GB200 superchips
  const coldG = new THREE.Group(); hero.add(coldG);
  const pkgs = [], graces = [];
  const copper = mat('liquid', 'copper', P.copper), hose = mat('liquid', 'hose', P.rubber), qdB = mat('liquid', 'qdb', P.blue), qdR = mat('liquid', 'qdr', P.red);
  qdB.userData.keep = qdR.userData.keep = true;
  for (const sx of [-0.105, 0.105]) {
    box(0.19, 0.0022, 0.44, mat('tray', 'scpcb', P.pcb), sx, yb + 0.0027, -0.05, 'tray', hero);
    const yt = yb + 0.0038;
    // Grace with its LPDDR5X around it
    const gr = new THREE.Group(); gr.position.set(sx, yt, -0.2); hero.add(gr); graces.push(gr);
    box(0.056, 0.002, 0.056, mat('cpu', 'sub', P.substrate), 0, 0.001, 0, 'cpu', gr);
    box(0.044, 0.003, 0.044, mat('cpu', 'ihs', P.ihs), 0, 0.0035, 0, 'cpu', gr);
    for (const [dx, dz] of [[-0.042, -0.018], [-0.042, 0.018], [0.042, -0.018], [0.042, 0.018]]) box(0.014, 0.0016, 0.024, mat('cpu', 'lpddr', P.black), dx, 0.0008, dz, 'cpu', gr);
    // two dual-die Blackwell packages with eight HBM3e stacks
    for (const gz of [-0.075, 0.075]) {
      const pk = new THREE.Group(); pk.position.set(sx, yt, gz); hero.add(pk); pkgs.push(pk);
      box(0.09, 0.0025, 0.078, mat('gpu', 'sub', P.substrate), 0, 0.00125, 0, 'gpu', pk);
      for (const dx of [-0.0155, 0.0155]) box(0.028, 0.0014, 0.046, mat('gpu', 'die', P.die), dx, 0.0032, 0, 'gpu', pk);
      for (const hx of [-0.038, 0.038]) for (const hz of [-0.027, -0.009, 0.009, 0.027]) box(0.009, 0.0022, 0.015, mat('gpu', 'hbm', P.hbm), hx, 0.0036, hz, 'gpu', pk);
      // its cold plate and two hoses to the rear quick-disconnects
      const ph = 0.0085, py = yt + 0.0047 + ph / 2;
      box(0.094, ph, 0.082, copper, sx, py, gz, 'liquid', coldG);
      for (let f = 0; f < 6; f++) box(0.08, 0.0012, 0.004, mat('liquid', 'fin', P.steel), sx, py + ph / 2 + 0.0006, gz - 0.03 + f * 0.012, 'liquid', coldG);
      for (const [hx, m] of [[-0.022, qdB], [0.022, qdR]]) {
        cyl(0.0055, 0.006, m, sx + hx, py + ph / 2 + 0.003, gz + 0.03, 'liquid', coldG);
        tube([[sx + hx, py + ph / 2 + 0.005, gz + 0.03], [sx + hx, py + ph / 2 + 0.009, gz + 0.045], [sx + hx * 1.6, yb + 0.03, gz + 0.06], [sx * 1.5 + hx, yb + 0.03, -0.3], [sx * 1.6 + hx, yb + 0.02, -0.385]], 0.0042, hose, 'liquid', coldG);
      }
    }
    const cp = 0.007, cpy = yt + 0.005 + cp / 2;
    box(0.05, cp, 0.05, copper, sx, cpy, -0.2, 'liquid', coldG);
    for (const [hx, m] of [[-0.012, qdB], [0.012, qdR]]) { cyl(0.0045, 0.005, m, sx + hx, cpy + cp / 2 + 0.0025, -0.2, 'liquid', coldG); tube([[sx + hx, cpy + cp / 2 + 0.004, -0.2], [sx + hx, cpy + cp / 2 + 0.008, -0.23], [sx * 1.55 + hx, yb + 0.022, -0.33], [sx * 1.6 + hx, yb + 0.02, -0.385]], 0.0036, hose, 'liquid', coldG); }
    // rear: tray-side NVLink connectors and the quick-disconnects
    for (const dx of [-0.035, 0.035]) box(0.06, 0.026, 0.014, mat('spine', 'conn', P.black), sx + dx * 0.4, yb + 0.014, -0.39, 'spine', hero);
    for (const [hx, m] of [[-0.018, qdB], [0.018, qdR]]) cyl(0.007, 0.022, m, sx * 1.6 + hx, yb + 0.02, -0.395, 'liquid', hero, 'z');
  }
  box(0.04, 0.02, 0.012, copper.clone(), 0, yb + 0.012, -0.395, 'power', hero);

  // ---------- the rear: copper spine, manifolds, busbar ----------
  const zR = -0.475, yLo = yU(4) - U / 2, yHi = yU(30) + U / 2;
  const spineTex = (function () { const c = document.createElement('canvas'); c.width = 128; c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#2a2420'; g.fillRect(0, 0, 128, 512); for (let x = 2; x < 128; x += 5) { const gr = g.createLinearGradient(x, 0, x + 4, 0); gr.addColorStop(0, '#7a4a2a'); gr.addColorStop(.5, '#e0a070'); gr.addColorStop(1, '#6b3f22'); g.fillStyle = gr; g.fillRect(x, 0, 3.4, 512); } g.fillStyle = '#1a1c1f'; g.fillRect(0, 0, 128, 10); g.fillRect(0, 502, 128, 10); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 3); return t; })();
  const spineM = mat('spine', 'cable', { map: spineTex, metalness: 0.6, roughness: 0.4 });
  const spineX = [-0.16, -0.08, 0.0, 0.08];
  for (const x of spineX) { box(0.066, yHi - yLo, 0.05, spineM, x, (yLo + yHi) / 2, zR, 'spine'); box(0.072, 0.02, 0.056, mat('spine', 'cap', P.black), x, yHi + 0.01, zR, 'spine'); box(0.072, 0.02, 0.056, mat('spine', 'cap', P.black), x, yLo - 0.01, zR, 'spine'); }
  const busY0 = Y0, busY1 = yU(33) + U / 2;
  box(0.03, busY1 - busY0, 0.012, mat('power', 'bus', P.copper), 0.175, (busY0 + busY1) / 2, -0.505, 'power');
  const manX = [-0.245, 0.245], manZ = -0.47;
  const supM = mat('liquid', 'sup', { color: 0x3f86e0, metalness: 0.55, roughness: 0.32 }), retM = mat('liquid', 'ret', { color: 0xe0584a, metalness: 0.55, roughness: 0.32 });
  supM.userData.keep = retM.userData.keep = true;
  const manTop = yU(31), manBot = Y0 + 0.02;
  cyl(0.017, manTop - manBot, supM, manX[0], (manTop + manBot) / 2, manZ, 'liquid');
  cyl(0.017, manTop - manBot, retM, manX[1], (manTop + manBot) / 2, manZ, 'liquid');
  plan.forEach((kind, u) => { if (kind !== 'compute' && kind !== 'nvsw') return; for (const [x, m] of [[manX[0], qdB], [manX[1], qdR]]) cyl(0.006, 0.075, m, x, yU(u), -0.43, 'liquid', null, 'z'); });
  // facility pipes into the floor
  for (const [x, m] of [[manX[0], supM], [manX[1], retM]]) { cyl(0.019, 0.02, m, x, manBot - 0.005, manZ, 'liquid'); }
  // CDU on the floor beside the rack, piped to the manifold tops
  const cdu = new THREE.Group(); cdu.position.set(0.82, 0, -0.45); scene.add(cdu);
  box(0.42, 1.2, 0.8, mat('liquid', 'cdu', P.side), 0, 0.62, 0, 'liquid', cdu);
  box(0.43, 0.9, 0.006, [sideM, sideM, sideM, sideM, mat('liquid', 'cdufront', { map: frontTex('blank'), metalness: 0.3, roughness: 0.5 }), sideM], 0, 0.62, 0.403, 'liquid', cdu);
  tube([[0.72, 1.22, -0.55], [0.72, 1.55, -0.62], [0.3, 1.66, -0.66], [manX[0], 1.66, -0.66], [manX[0], manTop + 0.07, -0.56], [manX[0], manTop - 0.01, manZ]], 0.017, supM, 'liquid');
  tube([[0.9, 1.22, -0.55], [0.9, 1.6, -0.66], [0.6, 1.74, -0.7], [manX[1], 1.74, -0.68], [manX[1], manTop + 0.09, -0.56], [manX[1], manTop - 0.01, manZ]], 0.017, retM, 'liquid');

  // ---------- scale-out cables: tray fronts → cable manager → up and out ----------
  const cableM = mat('net', 'cable', { color: 0x202326, metalness: 0.1, roughness: 0.6 });
  box(0.02, yHi - yLo + 0.25, 0.04, mat('net', 'mgr', P.black), 0.268, (yLo + yHi) / 2 + 0.1, 0.47, 'net');
  [5, 9, 23, 27, 29].forEach((u, i) => tube([[0.06 + i * 0.03, yU(u), 0.44], [0.12 + i * 0.03, yU(u), 0.5], [0.26, yU(u) + 0.03, 0.49], [0.268, RH - 0.1, 0.48], [0.25, RH + 0.12, 0.4]], 0.006, cableM, 'net'));

  // ---------- flows: little glowing packets along the paths of a step ----------
  const FLOWS = {
    spine: { color: 0x76b900, paths: spineX.map((x, i) => (i % 2 ? [[x, yLo, zR - 0.03], [x, yHi, zR - 0.03]] : [[x, yHi, zR - 0.03], [x, yLo, zR - 0.03]])) },
    liquid: { color: 0x3d9bff, paths: [[[manX[0], manTop, manZ - 0.022], [manX[0], manBot + 0.04, manZ - 0.022]]], color2: 0xff5a45, paths2: [[[manX[1], manBot + 0.04, manZ - 0.022], [manX[1], manTop, manZ - 0.022]]] },
    power: { color: 0xffb627, paths: [[[0.175, busY0 + 0.02, -0.495], [0.175, (busY0 + busY1) / 2, -0.495]], [[0.175, busY1 - 0.02, -0.495], [0.175, (busY0 + busY1) / 2, -0.495]]] },
    net: { color: 0x76b900, paths: [[[0.268, yLo, 0.5], [0.268, RH - 0.1, 0.5], [0.25, RH + 0.12, 0.42]]] },
  };
  const DOT = new THREE.SphereGeometry(0.009, 12, 10);
  const flowObjs = [];
  function buildFlow(name) {
    const f = FLOWS[name]; const out = [];
    const mk = (paths, color) => paths.forEach((pts) => {
      const curve = new THREE.CurvePath(); for (let i = 1; i < pts.length; i++) curve.add(new THREE.LineCurve3(new THREE.Vector3(...pts[i - 1]), new THREE.Vector3(...pts[i])));
      const n = Math.max(4, Math.round(curve.getLength() / 0.12)), m = new THREE.MeshBasicMaterial({ color });
      const inst = new THREE.InstancedMesh(DOT, m, n); inst.userData = { curve, n }; inst.frustumCulled = false; scene.add(inst); out.push(inst);
    });
    mk(f.paths, f.color); if (f.paths2) mk(f.paths2, f.color2);
    return out;
  }
  const FLOWMESH = {}; Object.keys(FLOWS).forEach((k) => { FLOWMESH[k] = buildFlow(k); FLOWMESH[k].forEach((o) => (o.visible = false)); flowObjs.push(...FLOWMESH[k]); });
  let flowOn = [];
  function setFlows(list) { flowOn = list; Object.keys(FLOWMESH).forEach((k) => FLOWMESH[k].forEach((o) => (o.visible = list.includes(k)))); }
  const tmpM = new THREE.Matrix4(), tmpV = new THREE.Vector3();
  function tickFlows(t) {
    for (const k of flowOn) for (const inst of FLOWMESH[k]) { const { curve, n } = inst.userData; for (let i = 0; i < n; i++) { const s = ((t * 0.18) / curve.getLength() + i / n) % 1; curve.getPointAt(s, tmpV); tmpM.makeTranslation(tmpV.x, tmpV.y, tmpV.z); inst.setMatrixAt(i, tmpM); } inst.instanceMatrix.needsUpdate = true; }
  }

  // ---------- explode (springs) ----------
  let eCur = 0, eGoal = 0, eVel = 0;
  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function applyExplode(e) {
    hero.position.z = 0.035 + 0.62 * ss(0, 0.4, e);
    const l = ss(0.38, 0.56, e); lid.position.y = 0.2 * l; lidM.opacity = 1 - 0.85 * l; lid.visible = l < 0.99; lidM.depthWrite = l < 0.05;
    coldG.position.y = 0.11 * ss(0.55, 0.8, e);
    const p = ss(0.8, 1, e); pkgs.forEach((g) => (g.position.y = -H2 + 0.0063 + 0.04 * p)); graces.forEach((g) => (g.position.y = -H2 + 0.0063 + 0.02 * p));
    $('exo').textContent = Math.round(e * 100) + '%';
  }
  pkgs.forEach((g) => (g.position.y = -H2 + 0.0063)); graces.forEach((g) => (g.position.y = -H2 + 0.0063));

  // ---------- selection highlight ----------
  let sel = null;
  const GREEN = new THREE.Color(0x76b900);
  function highlight(id) {
    Object.values(MATS).forEach((m) => { const on = id && id !== 'rack' && m.userData.group === id && !m.userData.keep; m.emissive = on ? GREEN : new THREE.Color(0); m.emissiveIntensity = on ? 0.2 : 0; });
  }
  function select(id, fromStep) {
    sel = id; highlight(id);
    const part = PARTS.find((p) => p[0] === id);
    $('rb').textContent = part ? part[1] : tr('Вся стойка');
    $('asset').textContent = ASSET[id] || ASSET.rack;
    $('rs').textContent = part ? part[2] : tr('Нажмите на деталь, номер или шаг процесса');
    root.querySelectorAll('[data-part]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.part === id)));
    if (!fromStep) { pause(); setFlows(id === 'spine' ? ['spine'] : id === 'liquid' ? ['liquid'] : id === 'power' ? ['power'] : id === 'net' ? ['net'] : []); }
  }

  // ---------- camera presets and tweening ----------
  const CAM = {
    front: [[2.55, 1.7, 3.9], [0.22, 1.02, -0.05]],
    tray: [[1.15, yHero + 0.55, 1.95], [0, yHero, 0.62]],
    trayTop: [[0.5, yHero + 0.85, 1.45], [0, yHero, 0.62]],
    gpu: [[0.32, yHero + 0.5, 1.12], [0.0, yHero, 0.62]],
    switch: [[1.1, 1.05, 1.85], [0, yU(16), 0.3]],
    rear: [[-1.15, 1.45, -2.9], [0, 1.0, -0.45]],
    rear34: [[-1.75, 1.6, -2.0], [0.05, 1.1, -0.47]],
    power: [[1.0, 0.75, -1.9], [0.05, 0.55, -0.4]],
    net: [[1.35, 1.95, 1.75], [0.12, 1.45, 0.4]],
  };
  let tween = null;
  function fly(name) {
    const [p, t] = CAM[name], q1 = new THREE.Vector3(...t), p1 = new THREE.Vector3(...p);
    const a = camera.aspect; if (a < 1) p1.sub(q1).multiplyScalar(Math.pow(1 / a, 0.75)).add(q1);
    tween = { t0: performance.now(), d: reduce ? 1 : 1150, p0: camera.position.clone(), q0: controls.target.clone(), p1, q1 };
  }
  controls.addEventListener('start', () => { tween = null; });
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  // ---------- pins ----------
  const ANCHOR = {
    rack: () => new THREE.Vector3(0.3, RH - 0.02, 0.53),
    tray: () => new THREE.Vector3(0.18, yHero + 0.03, hero.position.z + 0.4),
    liquid: () => (eCur > 0.5 ? new THREE.Vector3(-0.105, yHero + coldG.position.y + 0.01, hero.position.z - 0.075) : new THREE.Vector3(manX[0], 1.25, manZ)),
    gpu: () => new THREE.Vector3(-0.105, yHero - H2 + 0.012 + 0.04 * ss(0.8, 1, eCur), hero.position.z + 0.075),
    cpu: () => new THREE.Vector3(0.105, yHero - H2 + 0.012, hero.position.z - 0.2),
    nvsw: () => new THREE.Vector3(0.12, yU(16), 0.44),
    spine: () => new THREE.Vector3(-0.08, 1.2, zR - 0.03),
    power: () => new THREE.Vector3(0.1, yU(1), 0.44),
    net: () => new THREE.Vector3(0.268, yU(30), 0.5),
  };
  const FACE = { rack: [0, 0, 1], tray: [0.3, 0.5, 1], liquid: [0, 0, -1], gpu: [0, 1, 0], cpu: [0, 1, 0], nvsw: [0.3, 0, 1], spine: [0, 0, -1], power: [0.3, 0, 1], net: [0.5, 0, 1] };
  const pinHost = $('pins');
  PARTS.forEach(([id, name], i) => { const b = document.createElement('button'); b.className = 'pin'; b.type = 'button'; b.dataset.part = id; b.setAttribute('aria-label', name); b.innerHTML = `<i>${i + 1}</i>`; pinHost.appendChild(b); });
  const pv = new THREE.Vector3();
  function placePins() {
    const W = stage.clientWidth, H = stage.clientHeight, pts = [];
    for (const b of pinHost.children) {
      pv.copy(ANCHOR[b.dataset.part]()); const camDir = pv.clone().sub(camera.position); pv.project(camera);
      const f = b.dataset.part === 'liquid' && eCur > 0.5 ? [0, 1, 0] : FACE[b.dataset.part];
      const facing = camDir.x * f[0] + camDir.y * f[1] + camDir.z * f[2] < 0;
      const vis = facing && pv.z < 1 && Math.abs(pv.x) < 1.02 && Math.abs(pv.y) < 1.02;
      pts.push({ b, x: (pv.x * 0.5 + 0.5) * W, y: (-pv.y * 0.5 + 0.5) * H, vis, d: camDir.length() });
    }
    for (let it = 0; it < 30; it++) for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { const a = pts[i], c = pts[j]; const dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy); if (d < 26 && d > 0.01) { const k = (26 - d) / 2 / d; a.x -= dx * k; a.y -= dy * k; c.x += dx * k; c.y += dy * k; } }
    for (const p of pts) { p.b.style.display = p.vis ? '' : 'none'; p.b.style.left = p.x.toFixed(1) + 'px'; p.b.style.top = p.y.toFixed(1) + 'px'; p.b.classList.toggle('dim', !!sel && p.b.dataset.part !== sel); }
  }

  // ---------- UI: chips, player, explode slider ----------
  const chips = $('chips');
  PARTS.forEach(([id, name], i) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.part = id; b.setAttribute('aria-pressed', 'false'); b.innerHTML = `<i>${i + 1}</i>${name}`; chips.appendChild(b); });
  root.addEventListener('click', (e) => { const b = e.target.closest('[data-part]'); if (b) select(sel === b.dataset.part ? null : b.dataset.part); });
  const PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>', PAUSE = '<svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>';
  let step = 0, playing = false, timer = 0;
  function go(i) {
    step = Math.max(0, Math.min(STEPS.length - 1, i)); const s = STEPS[step];
    eGoal = s.e; $('exr').value = Math.round(s.e * 100);
    select(s.sel, true); setFlows(s.flow); fly(s.cam);
    $('say').textContent = s.t; $('rng').value = step;
    $('count').innerHTML = `${String(step + 1).padStart(4, '0')} <span>/ ${String(STEPS.length).padStart(4, '0')}</span>`;
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(() => { if (!playing) return; if (step >= STEPS.length - 1) return pause(); go(step + 1); schedule(); }, Math.min(9000, 2600 + STEPS[step].t.length * 38)); }
  function play() { playing = true; $('play').innerHTML = PAUSE; $('play').setAttribute('aria-label', tr('Пауза')); if (step >= STEPS.length - 1) go(0); else go(step); schedule(); }
  function pause() { playing = false; clearTimeout(timer); $('play').innerHTML = PLAY; $('play').setAttribute('aria-label', tr('Запустить процесс')); }
  $('play').innerHTML = PLAY;
  $('play').onclick = () => (playing ? pause() : play());
  $('prev').onclick = () => { pause(); go(step - 1); };
  $('next').onclick = () => { pause(); go(step + 1); };
  $('rng').oninput = (e) => { pause(); go(+e.target.value); };
  $('exr').oninput = (e) => { pause(); eGoal = +e.target.value / 100; };
  $('reset').onclick = () => { pause(); eGoal = 0; $('exr').value = 0; select(null, true); setFlows([]); fly('front'); };

  // tap a part in 3D
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null;
  cv.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; $('hint').hidden = true; });
  cv.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const r = cv.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(scene.children, true).find((h) => h.object.userData.group && h.object.visible && !(h.object === ground));
    if (hit) select(hit.object.userData.group); else select(null);
  });

  // ---------- size, loop ----------
  function resize() { const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < 0.9 ? 36 : 30; camera.updateProjectionMatrix(); }
  const ro = new ResizeObserver(resize); ro.observe(stage); resize();
  camera.position.set(...CAM.front[0]); controls.target.set(...CAM.front[1]);
  let last = performance.now();
  let alive = true, frame = 0;
  function loop(now) {
    if (!alive) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (reduce) eCur = eGoal; else { eVel += ((eGoal - eCur) * 70 - eVel * 15) * dt; eCur += eVel * dt; if (Math.abs(eGoal - eCur) < 0.0005 && Math.abs(eVel) < 0.001) { eCur = eGoal; eVel = 0; } }
    applyExplode(eCur);
    if (tween) { const k = Math.min(1, (now - tween.t0) / tween.d), q = ease(k); camera.position.lerpVectors(tween.p0, tween.p1, q); controls.target.lerpVectors(tween.q0, tween.q1, q); if (k >= 1) tween = null; }
    controls.update();
    if (!reduce) tickFlows(now / 1000); else tickFlows(0);
    renderer.render(scene, camera);
    placePins();
    frame = requestAnimationFrame(loop);
  }
  $('load').hidden = true;
  go(0); tween.d = 1; tween.t0 = 0;
  frame = requestAnimationFrame(loop);
  return () => {
    alive = false; cancelAnimationFrame(frame); pause(); ro.disconnect(); controls.dispose();
    scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    Object.values(MATS).forEach((m) => m.dispose()); Object.values(TEX).forEach((t) => t.dispose());
    renderer.dispose(); if (renderer.forceContextLoss) renderer.forceContextLoss();
  };

  }
  window.NVL3D = { open, close, webgl, isOpen: () => !!cur, popped: () => { if (skipPop) { skipPop = false; return true; } if (!cur) return false; close(true); return true; } };
})();
