/* Two Three.js scenes: the container yard in the intro, and the device viewer in the inspector. */
const Scenes = (() => {
  const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches || document.documentElement.hasAttribute('data-still');
  const ease = t => 1 - Math.pow(1 - t, 3), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .7, metalness: .1, ...o });
  const box = (w, h, d, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.castShadow = b.receiveShadow = true; return b; };
  const renderer = canvas => { const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; return r; };

  /* ---------- circuit board: shared texture ---------- */
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pcb = (base = '#0b4468') => canvasTex(1024, 1024, (g, w) => { const R = rnd(77); g.fillStyle = base; g.fillRect(0, 0, w, w);
    g.lineCap = 'round'; g.lineJoin = 'round';
    for (let i = 0; i < 74; i++) { let x = 40 + Math.floor(R() * 60) * 16, y = 40 + Math.floor(R() * 60) * 16; const n = 1 + Math.floor(R() * 5), v = R() > .4, len = 90 + R() * 330, b = (R() > .5 ? 1 : -1) * (30 + R() * 70); g.strokeStyle = R() > .84 ? '#e0a064' : R() > .5 ? '#2f93c4' : '#1c6f9e'; g.lineWidth = 4;
      for (let k = 0; k < n; k++) { const o = k * 11, p = v ? [[x + o, y], [x + o, y + len * .5], [x + o + b, y + len * .5 + Math.abs(b)], [x + o + b, y + len]] : [[x, y + o], [x + len * .5, y + o], [x + len * .5 + Math.abs(b), y + o + b], [x + len, y + o + b]]; g.beginPath(); p.forEach((q, j) => g[j ? 'lineTo' : 'moveTo'](q[0], q[1])); g.stroke(); for (const q of [p[0], p[3]]) { g.fillStyle = '#f0c27a'; g.beginPath(); g.arc(q[0], q[1], 6.5, 0, 7); g.fill(); g.fillStyle = '#04182a'; g.beginPath(); g.arc(q[0], q[1], 2.6, 0, 7); g.fill(); } } }
    g.fillStyle = '#d8ecfa'; g.font = '600 17px "JetBrains Mono", monospace'; for (let i = 0; i < 16; i++) g.fillText(['R', 'C', 'U', 'L'][i % 4] + (10 + Math.floor(R() * 89)), 30 + R() * 930, 40 + R() * 940); });
  const chip = (w, d, label, h = .5) => { const g = new THREE.Group(), top = canvasTex(512, Math.round(512 * d / w), (c, W, H) => { c.fillStyle = '#1b222a'; c.fillRect(0, 0, W, H); c.fillStyle = '#cfdce8'; c.font = `600 ${Math.min(74, H * .3)}px "JetBrains Mono", monospace`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, W / 2, H / 2, W * .84); c.beginPath(); c.arc(36, 36, 13, 0, 7); c.fill(); });
    const body = mat(0x1b222a, { roughness: .55 }), b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [body, body, mat(0xffffff, { map: top, roughness: .5 }), body, body, body]); b.position.y = h / 2 + .06; b.castShadow = true; g.add(b);
    const n = Math.floor(w / .42), pins = new THREE.InstancedMesh(new THREE.BoxGeometry(.16, .1, .5), mat(0xd9e2ea, { metalness: .7, roughness: .3 }), n * 2), m = new THREE.Matrix4(); for (let i = 0; i < n; i++) for (const s of [0, 1]) { m.setPosition((i - (n - 1) / 2) * .42, .08, (s ? 1 : -1) * (d / 2 + .16)); pins.setMatrixAt(i * 2 + s, m); } g.add(pins); return g; };
  const caps = (spots, r = .5, h = 1.5) => { const g = new THREE.Group(), m = new THREE.Matrix4(), a = new THREE.InstancedMesh(new THREE.CylinderGeometry(r, r, h, 22), mat(0x23303c, { metalness: .4, roughness: .35 }), spots.length), t = new THREE.InstancedMesh(new THREE.CylinderGeometry(r * .92, r * .92, .06, 22), mat(0xdfe7ee, { metalness: .75, roughness: .25 }), spots.length); spots.forEach(([x, z], i) => { m.setPosition(x, h / 2, z); a.setMatrixAt(i, m); m.setPosition(x, h + .02, z); t.setMatrixAt(i, m); }); a.castShadow = true; g.add(a, t); return g; };

  /* ---------- the inside of the machine: the camera travels along the board as the page scrolls ---------- */
  function board(canvas) {
    const gl = new THREE.WebGLRenderer({ canvas, antialias: devicePixelRatio < 2 }); gl.setPixelRatio(Math.min(devicePixelRatio, 1.25)); gl.setClearColor(0x06243c);
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(52, 1, .5, 90); scene.fog = new THREE.Fog(0x06243c, 16, 52);
    scene.add(new THREE.HemisphereLight(0xe2f4ff, 0x1d5b86, 2.2)); const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(-8, 14, 6); scene.add(sun);
    const LEN = 190, tex = pcb(); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(3, LEN / 26); const floor = new THREE.Mesh(new THREE.PlaneGeometry(78, LEN), mat(0xffffff, { map: tex, roughness: .6 })); floor.rotation.x = -Math.PI / 2; floor.position.z = -LEN / 2 + 26; scene.add(floor);
    const R = rnd(913), put = (o, x, z, ry = 0) => { o.position.set(x, 0, z); o.rotation.y = ry; scene.add(o); return o; }, fans = [], leds = [];
    /* processor under a metal lid */
    const cpu = new THREE.Group(), lidT = canvasTex(512, 512, (g, w) => { const k = g.createLinearGradient(0, 0, w, w); k.addColorStop(0, '#f2f6f9'); k.addColorStop(.5, '#aebcc8'); k.addColorStop(1, '#dfe7ed'); g.fillStyle = k; g.fillRect(0, 0, w, w); g.fillStyle = '#33424f'; g.textAlign = 'center'; g.font = '700 62px Archivo, Arial'; g.fillText('JABULILE', w / 2, 220); g.font = '600 32px "JetBrains Mono", monospace'; g.fillText('build test ship', w / 2, 285); });
    const base = box(9, .3, 9, mat(0x2a8a5e)); base.position.y = .2; const lid = box(6.6, .6, 6.6, mat(0xffffff, { map: lidT, metalness: .35, roughness: .35 })); lid.position.y = .65; cpu.add(base, lid);
    const fanAt = (x, z, r = 3.4) => { const g = new THREE.Group(), ring = new THREE.Mesh(new THREE.TorusGeometry(r, .35, 10, 44), mat(0x20303d)); ring.rotation.x = Math.PI / 2; const hub = new THREE.Group(), core = new THREE.Mesh(new THREE.CylinderGeometry(r * .27, r * .27, .8, 26), mat(0x35495a)); hub.add(core); for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(r * .7, .08, r * .42), mat(0x5fc3ff, { transparent: true, opacity: .72, emissive: 0x1a6da8 })), h = new THREE.Group(); b.position.x = r * .6; b.rotation.x = .5; h.add(b); h.rotation.y = i / 7 * Math.PI * 2; hub.add(h); } g.add(ring, hub); g.position.set(x, 1.1, z); scene.add(g); fans.push(hub); };
    const ram = z => { for (let k = 0; k < 4; k++) for (const s of [-1, 1]) { const g = new THREE.Group(), pc = box(.22, 3, 12, mat(0x1d7a52)); pc.position.y = 1.9; const slot = box(.7, .7, 13, mat(k % 2 ? 0x2f83c8 : 0x1b222a)); slot.position.y = .35; g.add(pc, slot); for (let i = 0; i < 6; i++) { const c = box(.18, 1.5, 1.4, mat(0x161c22)); c.position.set(-s * .2, 2.1, (i - 2.5) * 1.9); g.add(c); } put(g, s * (9 + k * 1.7), z); } };
    const sink = (x, z) => { const m = new THREE.Matrix4(), f = new THREE.InstancedMesh(new THREE.BoxGeometry(.16, 2.6, 7), mat(0xc2d0dc, { metalness: .55, roughness: .3 }), 15); for (let i = 0; i < 15; i++) { m.setPosition(x + (i - 7) * .46, 1.4, z); f.setMatrixAt(i, m); } scene.add(f); };
    put(cpu, -8.5, -6, .12); fanAt(10, -10); ram(-34); put(chip(7, 4, 'REPO-9', .7), 0, -46); sink(-12, -58); fanAt(11, -62, 4); put(chip(6, 6, 'CERT-17', .7), -11, -84, .1); put(chip(8, 3.4, 'BIOS 7.0'), 10, -92); ram(-112); fanAt(-11, -130, 4); sink(11, -134); put(chip(9, 5, 'ROUTER', .8), 0, -146);
    const spots = []; for (let i = 0; i < 64; i++) spots.push([(R() > .5 ? 1 : -1) * (15 + R() * 16), 14 - R() * 165]); for (let i = 0; i < 16; i++) spots.push([(R() > .5 ? 1 : -1) * (3 + R() * 3), -14 - i * 9.5]); scene.add(caps(spots));
    for (let i = 0; i < 26; i++) { const c = [0x6cf08a, 0xffb13d, 0x7fdcff][i % 3], l = new THREE.Mesh(new THREE.BoxGeometry(.5, .22, .3), new THREE.MeshBasicMaterial({ color: c })); l.position.set((R() - .5) * 34, .15, 8 - i * 6.2); scene.add(l); leds.push(l); }
    const N = 70, pulse = new THREE.InstancedMesh(new THREE.BoxGeometry(.13, .05, 1.7), new THREE.MeshBasicMaterial({ color: 0xa8f0ff }), N), P = Array.from({ length: N }, () => ({ x: Math.round((R() - .5) * 60) * .55, o: R() * 60, v: (R() > .3 ? 1 : -1) * (6 + R() * 12), a: R() > .72 })), M = new THREE.Matrix4(), turn = new THREE.Matrix4().makeRotationY(Math.PI / 2); pulse.frustumCulled = false; scene.add(pulse);
    let W = 0, H = 0, z = 8, raf = 0, last = 0, on = false, t0 = 0;
    const size = () => { W = innerWidth; H = innerHeight; gl.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); };
    const mod = (v, n) => ((v % n) + n) % n;
    function frame(now) { raf = 0; if (!on || document.hidden) return; const t = now / 1000, still = calm(); if (!still) kick(); if (now - last < 24 && !still) return; const dt = Math.min(.06, (now - last) / 1000); last = now;
      if (!t0) t0 = t; z = 12 - mod(still ? 20 : (t - t0) * 5.5, 142);
      cam.position.set(still ? 0 : Math.sin(t * .17) * .8, 8.6, z); cam.lookAt(0, .5, z - 12.5);
      fans.forEach((f, i) => { f.rotation.y = still ? 0 : t * (7 + i); }); leds.forEach((l, i) => { l.visible = still || Math.sin(t * (2 + i % 5) + i) > -.3; });
      P.forEach((p, i) => { const q = mod(p.o + (still ? 0 : t) * p.v, 60) - 48; if (p.a) { M.copy(turn); M.setPosition(q + 18, .06, Math.round((z - 8 - i) / 2) * 2); } else M.makeTranslation(p.x, .06, z + q); pulse.setMatrixAt(i, M); }); pulse.instanceMatrix.needsUpdate = true;
      gl.render(scene, cam); }
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    size(); addEventListener('resize', () => { size(); last = 0; kick(); }); document.addEventListener('visibilitychange', kick); const mo = new MutationObserver(kick); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-still'] });
    return { start() { on = true; t0 = 0; last = 0; size(); kick(); }, stop() { on = false; } };
  }

  /* ---------- container yard ---------- */
  function yard(canvas, repos, { onPick, onHover, onStep }) {
    const gl = renderer(canvas), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 1, 200), world = new THREE.Group();
    scene.add(world);
    const hemi = new THREE.HemisphereLight(0xffffff, 0x6d8fb0, 1.7), sun = new THREE.DirectionalLight(0xfff3dd, 2.6);
    sun.position.set(9, 20, 15); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04;
    Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 19, bottom: -10, far: 60 }); scene.add(hemi, sun);
    const light = () => { hemi.intensity = 1.6; sun.intensity = 2.7; sun.color.set(0xd6eaff); };
    light();

    const L = 6.1, H = 2.5, D = 2.5, ribs = 22;
    const bump = canvasTex(1024, 420, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); for (let i = 0; i < ribs; i++) { const x = (i + .5) * w / ribs, s = w / ribs; const k = g.createLinearGradient(x - s / 2, 0, x + s / 2, 0); k.addColorStop(0, '#000'); k.addColorStop(.25, '#fff'); k.addColorStop(.75, '#fff'); k.addColorStop(1, '#000'); g.fillStyle = k; g.fillRect(x - s / 2, 24, s, h - 48); } });
    const side = r => canvasTex(1024, 420, (g, w, h) => {
      g.fillStyle = r.color; g.fillRect(0, 0, w, h);
      for (let i = 0; i < ribs; i++) { const x = i * w / ribs; g.fillStyle = '#0000001c'; g.fillRect(x, 24, 9, h - 48); g.fillStyle = '#ffffff20'; g.fillRect(x + 13, 24, 6, h - 48); }
      g.fillStyle = '#00000038'; g.fillRect(0, 0, w, 20); g.fillRect(0, h - 22, w, 22); g.fillRect(0, 0, 22, h); g.fillRect(w - 22, 0, 22, h);
      g.fillStyle = r.ink; let s = 150; do { g.font = `800 ${s -= 4}px Archivo, Arial, sans-serif`; } while (g.measureText(r.name).width > w - 110);
      g.textBaseline = 'middle'; g.fillText(r.name, 52, h * .45);
      g.font = '600 40px "JetBrains Mono", Consolas, monospace'; g.fillText(r.short, 54, h * .76);
    });
    const door = r => canvasTex(420, 420, (g, w, h) => {
      g.fillStyle = r.color; g.fillRect(0, 0, w, h); g.fillStyle = '#0000002b'; g.fillRect(0, 0, w, 18); g.fillRect(0, h - 20, w, 20); g.fillRect(w / 2 - 4, 0, 8, h);
      for (const x of [70, 160, 260, 350]) { g.fillStyle = '#00000044'; g.fillRect(x + 5, 20, 11, h - 40); g.fillStyle = '#e9e3ea'; g.fillRect(x, 20, 10, h - 40); g.fillRect(x - 16, h * .58, 42, 14); }
    });

    /* a dark deck with a light edge, floating over a radar floor */
    const add = (color, opacity) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const slab = box(1, .5, 9, mat(0x1b2029, { roughness: .35, metalness: .6 })); slab.position.y = -.25; world.add(slab);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(1, .09, 9.12), new THREE.MeshBasicMaterial({ color: 0xa9d8ff })); edge.position.y = -.3; world.add(edge);
    const lanes = [-3, 3].map(z => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, .02, .07), new THREE.MeshBasicMaterial({ color: 0xff6242 })); m.position.set(0, .012, z); world.add(m); return m; });
    /* the yard stands on the same circuit board */
    const fade = canvasTex(512, 512, (g, w) => { const k = g.createRadialGradient(w / 2, w / 2, 90, w / 2, w / 2, w / 2); k.addColorStop(0, '#fff'); k.addColorStop(1, '#000'); g.fillStyle = k; g.fillRect(0, 0, w, w); }); const ftex = pcb('#0c5180'); ftex.wrapS = ftex.wrapT = THREE.RepeatWrapping; ftex.repeat.set(3, 3);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(84, 84), mat(0xffffff, { map: ftex, alphaMap: fade, transparent: true, roughness: .55 })); floor.receiveShadow = true; floor.rotation.x = -Math.PI / 2; floor.position.y = -1.5; world.add(floor);
    const bits = new THREE.Group(); bits.position.y = -1.5; const cA = chip(6, 3.4, 'JM-2026', .6), cB = chip(5, 5, 'DEVOPS', .7), cC = chip(7, 3, 'KERNEL', .6); cA.position.set(-9, 0, 9.5); cB.position.set(9.5, 0, 10); cC.position.set(1, 0, 13.5); bits.add(cA, cB, cC, caps([[-14, 6], [-15.5, 4], [-14.5, 1], [15, 6], [16.5, 3], [15.5, 0], [-3.5, 9], [4.5, 9], [-15, 12]], .6, 1.9)); world.add(bits);
    const waves = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.985, 1, 96), add(0x8fcbff, .5)); m.rotation.x = -Math.PI / 2; m.position.y = -1.48; world.add(m); return m; });
    const N = 150, dust = new Float32Array(N * 3); for (let i = 0; i < N; i++) { dust[i * 3] = (Math.sin(i * 12.9) * 43758.5 % 1) * 19; dust[i * 3 + 1] = Math.abs(Math.sin(i * 78.2) * 9631.7 % 1) * 17 - 1; dust[i * 3 + 2] = (Math.sin(i * 39.4) * 5371.3 % 1) * 12; }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dust, 3)); world.add(new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xbfe2ff, size: .09, transparent: true, opacity: .75, depthWrite: false })));
    const drones = [0xff6242, 0xa9d8ff, 0xffffff].map((c, i) => { const g = new THREE.Group(), body = box(.62, .16, .42, mat(0x2b303c, { metalness: .6, roughness: .3 })); g.add(body); const eye = new THREE.Mesh(new THREE.SphereGeometry(.1, 12, 8), new THREE.MeshBasicMaterial({ color: c })); eye.position.set(0, -.05, .24); g.add(eye); for (const x of [-.5, .5]) for (const z of [-.36, .36]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.26, .26, .02, 20), add(0xcfe6ff, .45)); r.position.set(x, .13, z); g.add(r); const arm = box(.06, .06, .5, body.material); arm.position.set(x * .6, .04, z * .6); arm.rotation.y = Math.atan2(x, z); g.add(arm); } const cone = new THREE.Mesh(new THREE.ConeGeometry(.55, 2.2, 24, 1, true), add(c, .13)); cone.position.y = -1.2; g.add(cone); world.add(g); g.userData.i = i; return g; });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(.9, 2.5, 1, 28, 1, true), add(0xa9d8ff, .11)); world.add(beam);

    const boxes = repos.map((r, i) => {
      const s = new THREE.MeshStandardMaterial({ map: side(r), bumpMap: bump, bumpScale: 4, roughness: .62, metalness: .15 }), d = mat(0xffffff, { map: door(r) }), t = mat(r.color, { roughness: .8 });
      const m = new THREE.Mesh(new THREE.BoxGeometry(L, H, D), [d, d, t, t, s, s]); m.castShadow = m.receiveShadow = true; m.userData.i = i; world.add(m); const rim = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({ color: 0xcfe9ff, transparent: true, opacity: .3 })); m.add(rim);
      return { m, rim, out: 0, at: 0 };
    });

    const steel = mat(0x17131a, { metalness: .3, roughness: .5 }), paint = mat(0xe2392a, { roughness: .5 });
    const crane = new THREE.Group(), legs = [], beams = [], trolley = new THREE.Group(), cables = [];
    for (const sx of [-1, 1]) { for (const z of [-3, 3]) { const l = box(.42, 1, .42, paint); legs.push([l, sx, z]); const w = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .5, 20), steel); w.rotation.z = Math.PI / 2; w.castShadow = true; legs.push([w, sx, z, 1]); crane.add(l, w); } const b = box(.42, .42, 6.4, paint); legs.push([b, sx, 0, 2]); crane.add(b); }
    for (const z of [-1.1, 1.1]) { const b = box(1, .55, .4, paint); beams.push([b, z]); crane.add(b); }
    trolley.add(box(1.8, .5, 2.8, steel)); const cab = box(1, 1, 1, mat(0xf3eff4)); cab.position.set(1.2, -.65, 1.9); trolley.add(cab);
    const glass = box(.8, .55, .1, mat(0x2f7fc6, { roughness: .15 })); glass.position.set(1.2, -.6, 2.4); trolley.add(glass);
    const spread = box(5.2, .22, 1.9, mat(0xf7c531)); for (const x of [-2, 2]) for (const z of [-.7, .7]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 1, 6), steel); cables.push([c, x, z]); crane.add(c); }
    crane.add(trolley, spread); world.add(crane);

    let cols = 0, top = 0, W = 1, Hpx = 1, dist = 40;
    const slot = i => { const rows = Math.ceil(repos.length / cols), row = rows - 1 - Math.floor(i / cols), col = i % cols; const inRow = Math.min(cols, repos.length - Math.floor(i / cols) * cols); return [(col - (cols - 1) / 2) * (L + .18), row * (H + .03) + H / 2, inRow, row]; };
    function layout() {
      W = canvas.clientWidth; Hpx = canvas.clientHeight; if (!W || !Hpx) return; gl.setSize(W, Hpx, false); cam.aspect = W / Hpx;
      /* on wide screens the yard sits in the right-hand part of a full-width canvas */
      const eff = W > 820 ? W * .64 : W, asp = eff / Hpx; cam.setViewOffset(W, Hpx, -(W - eff) / 2, W > 820 ? -Hpx * .03 : 0, W, Hpx);
      const n = eff < 480 ? 2 : 3;
      if (n !== cols) { cols = n; const rows = Math.ceil(repos.length / n), span = n * (L + .18), sw = span + 5.2; top = rows * (H + .03) + 3.1;
        boxes.forEach((b, i) => { /* a short last row sits on top, so every box is supported */ const j = n === 2 ? (i === 0 ? 0 : i + 1) : i; const [x, y] = slot(j); b.x = n === 2 && i === 0 ? -(L + .18) / 2 : x; b.y = y; b.row = Math.round((y - H / 2) / (H + .03)); b.col = x; });
        slab.scale.x = sw; edge.scale.x = sw + .12; lanes.forEach(l => l.scale.x = sw - 1);
        for (const [o, sx, z, k] of legs) { o.position.set(sx * (span / 2 + 1.2), k === 1 ? .42 : k === 2 ? top - .3 : top / 2, z); if (!k) o.scale.y = top; }
        for (const [b, z] of beams) { b.scale.x = span + 3.4; b.position.set(0, top + .2, z); } trolley.position.y = top + .7;
        const vf = Math.tan(cam.fov * Math.PI / 360); dist = Math.max((top + 4.4) / 2 / vf, sw * 1.06 / 2 / vf / asp) + 3; }
      else { const span = cols * (L + .18), vf = Math.tan(cam.fov * Math.PI / 360); dist = Math.max((top + 4.4) / 2 / vf, (span + 5.2) * 1.06 / 2 / vf / asp) + 3; }
      cam.updateProjectionMatrix();
    }
    layout();
    const order = boxes.map((_, i) => i).sort((a, b) => boxes[a].row - boxes[b].row || boxes[a].x - boxes[b].x), first = cols, GAP = .42, FALL = .75;
    let t0 = null, seen = -1, hover = -1, yaw = .42, ty = .42, pitch = .3, tp = .3, tx = 0, hook = 0, drag = null, moved = 0, visible = true, last = 0, raf = 0;
    const ray = new THREE.Raycaster(), v = new THREE.Vector2();

    function frame(now) {
      raf = 0; if (!visible || document.hidden) return; const still = calm(), t = now / 1000, dt = Math.min(.05, t - last || .016); last = t; if (t0 === null) t0 = t + .35;
      const T = still ? 99 : t - t0; let active = null;
      order.forEach((i, k) => { const b = boxes[i], s = (k - first) * GAP, p = k < first ? 1 : clamp((T - s) / FALL, 0, 1), e = ease(p);
        if (p > 0 && p < 1) active = b; if (p > .6 && k > seen) { seen = k; onStep?.(i, k + 1); }
        b.out += ((hover === i ? 1 : 0) - b.out) * Math.min(1, dt * 9);
        b.m.visible = p > 0; const y = b.y + (1 - e) * (top - b.y - 1.6); b.now = y; b.m.position.set(b.x, y + b.out * .08, b.out * 1.15); b.rim.material.opacity = .3 + b.out * .7; });
      waves.forEach((w, i) => { const p = still ? .3 + i * .25 : (t * .16 + i / 3) % 1; w.scale.setScalar(8 + p * 20); w.material.opacity = .5 * (1 - p); });
      world.children.forEach(o => { if (o.isPoints && !still) o.rotation.y = t * .02; });
      drones.forEach((d, i) => { const a = (still ? 1 : t * (.26 + i * .05)) + i * 2.1, r = cols * 3.2 + 2.2 + i * .5; d.position.set(Math.cos(a) * r, top * (.42 + i * .24) + Math.sin(a * 3) * .4, Math.sin(a) * (5.4 + i * .5)); d.rotation.set(.12, -a, Math.sin(a * 2) * .12); });
      const aim = active || boxes[hover]; tx = aim ? aim.x : still ? 0 : Math.sin(t * .22) * (cols - 1) * 2.9;
      trolley.position.x += (tx - trolley.position.x) * Math.min(1, dt * (active ? 14 : 3));
      const target = active ? active.now + H / 2 + .12 : top - 1.4; hook += (target - hook) * Math.min(1, dt * (active ? 30 : 3)); spread.position.set(trolley.position.x, hook, 0);
      const drop = Math.max(.4, hook - .1); beam.scale.y = drop; beam.position.set(trolley.position.x, drop / 2, 0);
      for (const [c, x, z] of cables) { const len = top + .5 - hook; c.scale.y = len; c.position.set(trolley.position.x + x * .4, hook + len / 2, z); }
      yaw += (ty + (still || drag ? 0 : Math.sin(t * .3) * .05) - yaw) * Math.min(1, dt * 5); pitch += (tp - pitch) * Math.min(1, dt * 5);
      const cy = top / 2 - .5; cam.position.set(Math.sin(yaw) * Math.cos(pitch) * dist, cy + Math.sin(pitch) * dist, Math.cos(yaw) * Math.cos(pitch) * dist); cam.lookAt(0, cy, 0);
      gl.render(scene, cam); if (!still) kick();
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const at = e => { const r = canvas.getBoundingClientRect(); v.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(v, cam); const h = ray.intersectObjects(boxes.map(b => b.m).filter(m => m.visible))[0]; return h ? h.object.userData.i : -1; };
    const setHover = (i, e) => { if (i !== hover) { hover = i; canvas.style.cursor = i < 0 ? 'grab' : 'pointer'; } onHover?.(i, e); kick(); };
    canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, yaw: ty, p: tp }; moved = 0; if (e.pointerType === 'mouse') canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => { if (drag) { moved = Math.max(moved, Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y)); ty = clamp(drag.yaw - (e.clientX - drag.x) * .005, -1.1, 1.1); if (e.pointerType === 'mouse') tp = clamp(drag.p + (e.clientY - drag.y) * .003, .08, .75); kick(); } else setHover(at(e), e); });
    const end = () => { drag = null; }; canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('pointerup', e => { const i = at(e), tap = moved < 7; end(); if (tap && i >= 0) onPick(i); });
    canvas.addEventListener('pointerleave', () => { if (!drag) setHover(-1); });
    const ro = new ResizeObserver(() => { layout(); kick(); }); ro.observe(canvas);
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) { last = 0; kick(); } }); io.observe(canvas);
    document.addEventListener('visibilitychange', () => { last = 0; kick(); });
    const relight = kick;
    const mo = new MutationObserver(relight); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-still'] });
    kick(); return { kick };
  }

  /* ---------- phone and laptop you can turn ---------- */
  function rounded(w, h, r) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; }
  const slabGeo = (w, h, d, r, b = .06) => { const g = new THREE.ExtrudeGeometry(rounded(w - b * 2, h - b * 2, r), { depth: d - b * 2, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 4, curveSegments: 16 }); g.translate(0, 0, -(d - b * 2) / 2); return g; };
  const screenGeo = (w, h, r) => { const g = new THREE.ShapeGeometry(rounded(w, h, r), 16), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); return g; };

  function device(canvas) {
    const gl = renderer(canvas), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, .1, 100), loader = new THREE.TextureLoader(), cache = {};
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7f8c, 1.8)); const key = new THREE.DirectionalLight(0xffffff, 3); key.position.set(5, 8, 9); scene.add(key); const rim = new THREE.DirectionalLight(0x9fd0ff, 3); rim.position.set(-8, 3, -6); scene.add(rim);
    const root = new THREE.Group(); scene.add(root);
    const metal = mat(0x2a262d, { metalness: .65, roughness: .32 }), silver = mat(0xbdb5bf, { metalness: .55, roughness: .38 }), ink = mat(0x0d0b0f, { roughness: .3 }), skin = mat(0x2f7fc6, { roughness: .45 });
    const glow = () => new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    /* phone */
    const phone = new THREE.Group(), pw = 3.1, ph = 6.55, ps = glow();
    phone.add(new THREE.Mesh(slabGeo(pw, ph, .36, .42), metal)); const face = new THREE.Mesh(screenGeo(pw - .08, ph - .08, .44), ink); face.position.z = .183; phone.add(face);
    const pS = new THREE.Mesh(screenGeo(pw - .24, (pw - .24) * 19.6 / 9, .36), ps); pS.position.z = .19; phone.add(pS);
    const back = new THREE.Mesh(screenGeo(pw - .1, ph - .1, .44), skin); back.rotation.y = Math.PI; back.position.z = -.184; phone.add(back);
    const isle = new THREE.Mesh(slabGeo(1.25, 1.3, .14, .28, .04), skin); isle.position.set(.72, 2.35, -.22); phone.add(isle);
    for (const [x, y] of [[.45, 2.62], [.45, 2.06], [1.0, 2.34]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .1, 28), ink); l.rotation.x = Math.PI / 2; l.position.set(x, y, -.32); phone.add(l); }
    for (const [x, y, h] of [[1.56, .9, .8], [-1.56, 1.3, .5], [-1.56, .6, .5]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.06, h, .12), metal); b.position.set(x, y, 0); phone.add(b); }
    /* laptop */
    const lap = new THREE.Group(), lid = new THREE.Group(), ls = glow(), base = new THREE.Mesh(slabGeo(8.6, 5.7, .26, .3), silver); base.rotation.x = -Math.PI / 2; lap.add(base);
    const keys = canvasTex(860, 570, (g, w, h) => { g.fillStyle = '#b9b1bb'; g.fillRect(0, 0, w, h); g.fillStyle = '#17131a'; for (let r = 0; r < 5; r++) for (let c = 0; c < 14; c++) { if (r === 4 && c > 3 && c < 9) { if (c === 4) g.fillRect(70 + c * 52, 40 + r * 52, 254, 44); continue; } g.fillRect(70 + c * 52, 40 + r * 52, 44, 44); } g.fillStyle = '#a49ba6'; g.fillRect(290, 340, 280, 190); });
    const deck = new THREE.Mesh(screenGeo(8.4, 5.5, .28), mat(0xffffff, { map: keys, roughness: .5 })); deck.rotation.x = -Math.PI / 2; deck.position.y = .135; lap.add(deck);
    lid.position.set(0, .16, -2.8); const shell = new THREE.Mesh(slabGeo(8.6, 5.6, .16, .3, .04), silver); shell.position.y = 2.8; lid.add(shell);
    const bez = new THREE.Mesh(screenGeo(8.45, 5.45, .28), ink); bez.position.set(0, 2.8, .085); lid.add(bez); const lS = new THREE.Mesh(screenGeo(8.1, 5.06, .1), ls); lS.position.set(0, 2.84, .092); lid.add(lS); lap.add(lid);
    lap.position.y = -2.1; const lapW = new THREE.Group(); lapW.add(lap);
    root.add(phone, lapW);

    let kind = 'phone', yaw = 0, pitch = 0, ty = 0, tp = 0, spin = 0, open = 1, topen = 1, pending = null, drag = null, on = false, raf = 0, last = 0;
    const load = src => cache[src] ||= new Promise(ok => loader.load(src, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; ok(t); }, undefined, () => ok(null)));
    const fit = (t, a) => { const i = t.image.width / t.image.height; if (i < a) { t.repeat.set(1, i / a); t.offset.set(0, 1 - i / a); } else { t.repeat.set(a / i, 1); t.offset.set((1 - a / i) / 2, 0); } };
    const put = t => { if (!t) return; const m = kind === 'phone' ? ps : ls; fit(t, kind === 'phone' ? 9 / 19.6 : 8.1 / 5.06); m.map = t; m.needsUpdate = true; };
    const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; gl.setSize(w, h, false); cam.aspect = w / h; const f = Math.tan(cam.fov * Math.PI / 360), [gw, gh] = kind === 'phone' ? [4.6, 7.4] : [11, 7.6]; cam.position.set(0, .2, Math.max(gh / 2 / f, gw / 2 / f / cam.aspect)); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix(); };
    function frame(now) {
      raf = 0; if (!on) return; const t = now / 1000, dt = Math.min(.05, t - last || .016), still = calm(), k = still ? 1 : Math.min(1, dt * 7); last = t;
      if (!drag) { ty *= 1 - Math.min(1, dt * .9); tp *= 1 - Math.min(1, dt * .9); }
      yaw += (ty + (still ? -.2 : kind === 'phone' ? -.32 + Math.sin(t * .7) * .22 : -.3 + Math.sin(t * .6) * .14) - yaw) * k; pitch += (tp + (kind === 'phone' ? .06 : .16) - pitch) * k;
      if (spin > 0) { const p = spin; spin = Math.max(0, spin - dt * 1.7); if (p >= .5 && spin < .5 && pending) { put(pending); pending = null; } }
      const s = spin > 0 ? (1 - (spin < .5 ? 2 * spin * spin : 1 - 2 * (1 - spin) * (1 - spin))) * Math.PI * 2 : 0;
      open += (topen - open) * (still ? 1 : Math.min(1, dt * 4)); lid.rotation.x = Math.PI / 2 - open * (Math.PI / 2 + .3);
      root.rotation.set(pitch, yaw + (kind === 'phone' ? s : 0), 0); root.position.y = still ? 0 : Math.sin(t * 1.1) * .06;
      gl.render(scene, cam); if (!still || drag) raf = requestAnimationFrame(frame);
    }
    const kick = () => { if (!raf && on) raf = requestAnimationFrame(frame); };
    canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, a: ty, b: tp }; canvas.setPointerCapture(e.pointerId); kick(); });
    canvas.addEventListener('pointermove', e => { if (drag) { ty = drag.a + (e.clientX - drag.x) * .011; tp = clamp(drag.b + (e.clientY - drag.y) * .006, -.7, .9); kick(); } });
    for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { drag = null; ty = Math.atan2(Math.sin(ty), Math.cos(ty)); yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); });
    const ro = new ResizeObserver(() => { size(); kick(); }); ro.observe(canvas);
    return {
      async show(k, color, src) { kind = k; phone.visible = k === 'phone'; lapW.visible = k !== 'phone'; skin.color.set(color); on = true; last = 0; ty = tp = 0; spin = 0; pending = null; yaw = calm() ? 0 : k === 'phone' ? -2.6 : -.7; open = calm() ? 1 : 0; const m = k === 'phone' ? ps : ls; m.map = null; m.color.set(0xffffff); size(); kick(); put(await load(src)); kick(); },
      async screen(src) { const t = await load(src); if (kind === 'phone' && !calm()) { pending = t; spin = 1; } else put(t); kick(); },
      nudge(d) { ty += d; kick(); }, stop() { on = false; }
    };
  }
  return { yard, device, board, calm };
})();
