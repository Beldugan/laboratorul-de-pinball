/* Motorul 3D comun: renderer, mediu de reflexie, texturi procedurale (lemn, oțel periat), materiale, etichete. */
(function (PB) {
  'use strict';
  var E = PB.E = {};
  var lite = /[?&]lite/.test(location.search);
  E.lite = lite;

  E.createRenderer = function (canvas) {
    var r = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, lite ? 1 : 2));
    r.outputEncoding = THREE.sRGBEncoding;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 0.92;
    r.shadowMap.enabled = !lite;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    E.renderer = r;
    var pm = new THREE.PMREMGenerator(r);
    E.envMap = pm.fromScene(E.studioEnv(), 0.04).texture;
    return r;
  };

  /* Mediul de reflexie: o încăpere întunecată cu benzi de lumină caldă așezate astfel încât
     reflexiile lor pe masă să cadă în afara cadrului, iar bila și metalele să aibă ce reflecta. */
  E.studioEnv = function () {
    var s = new THREE.Scene();
    var room = new THREE.Mesh(new THREE.SphereGeometry(40, 32, 16), new THREE.MeshBasicMaterial({ color: 0x15161b, side: THREE.BackSide }));
    s.add(room);
    var floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshBasicMaterial({ color: 0x0a0a0c }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -6; s.add(floor);
    function panel(w, h, x, y, z, col, k) {
      var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
    }
    panel(26, 3, 0, 11, -14, 0xffe2b8, 9);    // banda de deasupra capătului mesei
    panel(3, 16, -16, 7, -1, 0xfff1dc, 5);    // stânga
    panel(3, 16, 16, 7, -1, 0xdce8ff, 4);     // dreapta
    panel(20, 8, 0, 22, 3, 0xffffff, 0.9);    // tavan, slab
    panel(10, 2, 0, 4, 16, 0xffd9a8, 2.2);    // în spatele jucătorului, jos
    return s;
  };

  /* ---------- texturi procedurale ---------- */
  function canvasTex(w, h, draw, srgb, repeat) {
    var c = document.createElement('canvas'); c.width = w; c.height = h;
    var g = c.getContext('2d'); draw(g, w, h);
    var t = new THREE.CanvasTexture(c);
    if (srgb !== false) t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 8;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
    return t;
  }
  E.canvasTex = canvasTex;

  function rnd(seed) { var s = seed || 1; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  E.rnd = rnd;

  var cache = {};
  E.woodTex = function (base, dark, seed) {
    var k = 'wood' + base + dark + seed; if (cache[k]) return cache[k];
    var R = rnd(seed || 7);
    cache[k] = canvasTex(1024, 256, function (g, w, h) {
      g.fillStyle = base; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 140; i++) {
        var y = R() * h, a = 0.05 + R() * 0.18, amp = 2 + R() * 8, f = 0.002 + R() * 0.01;
        g.strokeStyle = dark; g.globalAlpha = a; g.lineWidth = 0.6 + R() * 2.5;
        g.beginPath();
        for (var x = 0; x <= w; x += 8) g.lineTo(x, y + Math.sin(x * f + i) * amp + Math.sin(x * f * 3.1) * amp * 0.3);
        g.stroke();
      }
      g.globalAlpha = 1;
      for (var j = 0; j < 5; j++) { // noduri
        var cx = R() * w, cy = R() * h, rr = 6 + R() * 14;
        var gr = g.createRadialGradient(cx, cy, 1, cx, cy, rr * 2.5);
        gr.addColorStop(0, dark); gr.addColorStop(1, 'rgba(0,0,0,0)');
        g.globalAlpha = 0.12; g.fillStyle = gr; g.beginPath(); g.ellipse(cx, cy, rr * 1.8, rr * 0.6, 0, 0, 7); g.fill();
      }
      g.globalAlpha = 1;
    });
    return cache[k];
  };

  E.brushedTex = function () {
    if (cache.brushed) return cache.brushed;
    var R = rnd(3);
    cache.brushed = canvasTex(512, 64, function (g, w, h) {
      g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 900; i++) {
        var y = R() * h, v = Math.floor(100 + R() * 80);
        g.strokeStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; g.globalAlpha = 0.25; g.lineWidth = R() * 1.2;
        g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + (R() - 0.5) * 2); g.stroke();
      }
    }, false, [4, 1]);
    return cache.brushed;
  };

  /* ---------- materiale ---------- */
  E.mat = {};
  E.makeMaterials = function () {
    var m = E.mat;
    m.steel = new THREE.MeshPhysicalMaterial({ color: 0xd8dade, metalness: 1, roughness: 0.32, roughnessMap: E.brushedTex(), envMapIntensity: 1.2 });
    m.chrome = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0.06, envMapIntensity: 1.6 });
    m.brass = new THREE.MeshPhysicalMaterial({ color: 0xc9a25a, metalness: 1, roughness: 0.3, roughnessMap: E.brushedTex(), envMapIntensity: 1.2 });
    m.darkBrass = new THREE.MeshPhysicalMaterial({ color: 0x8c6a35, metalness: 1, roughness: 0.42, envMapIntensity: 1 });
    m.rubberBlack = new THREE.MeshPhysicalMaterial({ color: 0x151515, roughness: 0.6, metalness: 0, clearcoat: 0.2 });
    m.rubberWhite = new THREE.MeshPhysicalMaterial({ color: 0xe8e4da, roughness: 0.55, metalness: 0 });
    m.lacquerWood = new THREE.MeshPhysicalMaterial({ map: E.woodTex('#6b3b1c', '#2b1508', 11), roughness: 0.45, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.3 });
    m.lightWood = new THREE.MeshPhysicalMaterial({ map: E.woodTex('#b98a56', '#6a4523', 5), roughness: 0.5, clearcoat: 0.8, clearcoatRoughness: 0.1 });
    m.clearPlastic = new THREE.MeshPhysicalMaterial({ color: 0xeefaff, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.2, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 2.2 });
    m.ball = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 1, roughness: 0.035, envMapIntensity: 1.9, clearcoat: 1 });
    m.dark = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.9 });
    return m;
  };

  E.addLights = function (scene, opts) {
    opts = opts || {};
    scene.environment = E.envMap;
    var hemi = new THREE.HemisphereLight(0xfff2dc, 0x1a1410, 0.28);
    scene.add(hemi);
    var key = new THREE.SpotLight(0xfff0d6, opts.key || 1.4, 60, Math.PI / 5, 0.6, 1);
    key.position.set(opts.kx !== undefined ? opts.kx : -4, opts.ky || 18, opts.kz !== undefined ? opts.kz : 8);
    key.target.position.set(0, 0, 0);
    key.castShadow = !lite;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.bias = -0.0004;
    key.shadow.radius = 4;
    scene.add(key); scene.add(key.target);
    var fill = new THREE.DirectionalLight(0xdfe8ff, opts.fill !== undefined ? opts.fill : 0.35);
    fill.position.set(20, 15, -2); scene.add(fill);
    return { hemi: hemi, key: key, fill: fill };
  };

  /* ---------- etichete text (sprite 3D) ---------- */
  E.textSprite = function (text, opts) {
    opts = opts || {};
    var fs = opts.size || 48, pad = 14;
    var c = document.createElement('canvas'), g = c.getContext('2d');
    g.font = 'bold ' + fs + 'px "Segoe UI", system-ui, sans-serif';
    var lines = String(text).split('\n');
    var w = 0; lines.forEach(function (l) { w = Math.max(w, g.measureText(l).width); });
    c.width = Math.ceil(w + pad * 2); c.height = Math.ceil(lines.length * fs * 1.2 + pad * 2);
    g.font = 'bold ' + fs + 'px "Segoe UI", system-ui, sans-serif';
    if (opts.bg !== false) {
      g.fillStyle = opts.bg || 'rgba(10,14,24,0.78)';
      var r = 16; g.beginPath(); g.moveTo(r, 0); g.arcTo(c.width, 0, c.width, c.height, r); g.arcTo(c.width, c.height, 0, c.height, r);
      g.arcTo(0, c.height, 0, 0, r); g.arcTo(0, 0, c.width, 0, r); g.fill();
    }
    g.fillStyle = opts.color || '#ffe9b0'; g.textBaseline = 'top';
    lines.forEach(function (l, i) { g.fillText(l, pad, pad + i * fs * 1.2); });
    var t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding;
    var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: opts.depthTest !== undefined ? opts.depthTest : false, transparent: true }));
    var hgt = opts.height || 0.5;
    s.scale.set(hgt * c.width / c.height, hgt, 1);
    s.renderOrder = 20;
    return s;
  };

  /* linie punctată 3D, groasă (liniile WebGL obișnuite au doar 1 pixel și nu se văd bine) */
  var dashGeo = null;
  E.dashed = function (pts, color, dash, radius) {
    dash = dash || 0.15; radius = radius || 0.022;
    if (!dashGeo) { dashGeo = new THREE.CylinderGeometry(1, 1, 1, 8, 1); dashGeo.rotateX(Math.PI / 2); }
    var g = new THREE.Group();
    var mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color || 0xffffff).convertSRGBToLinear(), depthTest: false, transparent: true, toneMapped: false });
    var gap = dash * 0.7;
    for (var k = 0; k < pts.length - 1; k++) {
      var a = pts[k], b = pts[k + 1], d = b.clone().sub(a), L = d.length(); d.normalize();
      for (var t = 0; t < L; t += dash + gap) {
        var len = Math.min(dash, L - t);
        var m = new THREE.Mesh(dashGeo, mat);
        m.position.copy(a).addScaledVector(d, t + len / 2);
        m.lookAt(m.position.clone().add(d));
        m.scale.set(radius, radius, len);
        m.renderOrder = 15; g.add(m);
      }
    }
    return g;
  };
  E.line = function (pts, color, opacity) {
    var g = new THREE.BufferGeometry().setFromPoints(pts);
    var l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: color || 0xffffff, depthTest: false, transparent: true, opacity: opacity || 1 }));
    l.renderOrder = 15; return l;
  };
  /* arc de unghi (în planul XZ, la înălțimea y) */
  E.angleArc = function (cx, cz, y, a0, a1, r, color) {
    var pts = [], n = 24;
    for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; pts.push(new THREE.Vector3(cx + Math.cos(a) * r, y, cz + Math.sin(a) * r)); }
    var c = new THREE.CatmullRomCurve3(pts);
    var mesh = new THREE.Mesh(new THREE.TubeGeometry(c, 32, Math.max(0.012, r * 0.03), 6, false), new THREE.MeshBasicMaterial({ color: new THREE.Color(color || 0xffd36b).convertSRGBToLinear(), depthTest: false, transparent: true, toneMapped: false }));
    mesh.renderOrder = 16;
    return mesh;
  };
  /* tub gros pentru săgeți / traiectorii */
  E.ribbon = function (pts, color, w) {
    var curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0);
    var m = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(8, pts.length * 4), w || 0.03, 6, false),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color || 0xffd36b).convertSRGBToLinear(), transparent: true, opacity: 0.95, depthTest: false, toneMapped: false }));
    m.renderOrder = 14; return m;
  };
  E.arrow = function (from, dir, len, color) {
    var a = new THREE.ArrowHelper(dir.clone().normalize(), from, len, color, Math.min(0.35, len * 0.3), Math.min(0.2, len * 0.18));
    a.traverse(function (o) { if (o.material) { o.material.depthTest = false; o.material.transparent = true; } o.renderOrder = 16; });
    return a;
  };

  E.disposeScene = function (scene) {
    scene.traverse(function (o) {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        var ms = Array.isArray(o.material) ? o.material : [o.material];
        ms.forEach(function (m) { if (m.map && !m.map.__keep) m.map.dispose(); if (!m.__shared) m.dispose(); });
      }
    });
  };

  E.clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
  E.deg = function (r) { return r * 180 / Math.PI; };
  E.rad = function (d) { return d * Math.PI / 180; };
})(window.PB);
