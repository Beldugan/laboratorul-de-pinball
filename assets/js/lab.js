/* Ajutoare comune pentru scenele 3D de antrenament și de istorie: laborator, cameră cu rotire, banc de lucru, obiecte, panouri. */
(function (PB) {
  'use strict';
  var E = PB.E;
  var Lab = PB.Lab = {};

  Lab.scene = function (app, opts) {
    opts = opts || {};
    var scene = new THREE.Scene();
    scene.background = new THREE.Color(opts.bg || 0x0c0f16);
    scene.fog = new THREE.Fog(opts.bg || 0x0c0f16, 25, 60);
    var L = E.addLights(scene, { key: opts.key || 1.35, kx: opts.kx !== undefined ? opts.kx : -8, ky: opts.ky || 16, kz: opts.kz !== undefined ? opts.kz : 6, fill: 0.35 });
    L.key.shadow.camera.near = 4; L.key.shadow.camera.far = 50;
    var cam = new THREE.PerspectiveCamera(opts.fov || 38, 16 / 9, 0.05, 120);
    cam.position.fromArray(opts.cam || [0, 9, 10]);
    var controls = new THREE.OrbitControls(cam, app.canvas);
    controls.target.fromArray(opts.target || [0, 0, 0]);
    controls.enableDamping = true; controls.dampingFactor = 0.08;
    controls.maxPolarAngle = opts.maxPolar || Math.PI * 0.47;
    controls.minDistance = opts.minDist || 3; controls.maxDistance = opts.maxDist || 30;
    controls.enablePan = opts.pan !== false;
    controls.update();
    // podeaua încăperii
    var floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ color: opts.floor || 0x15130f, roughness: 0.95 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = opts.floorY !== undefined ? opts.floorY : -3.2; floor.receiveShadow = true; scene.add(floor);
    return { scene: scene, camera: cam, controls: controls, lights: L, app: app };
  };

  /* banc de lucru din lemn lăcuit */
  Lab.bench = function (ctx, w, d, y, opts) {
    opts = opts || {};
    var g = new THREE.Group();
    var top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.25, d), opts.mat || new THREE.MeshPhysicalMaterial({ map: E.woodTex('#7a4a26', '#2e1709', 41), roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.35 }));
    top.position.y = (y || 0) - 0.125; top.receiveShadow = true; top.castShadow = true; g.add(top);
    var legMat = new THREE.MeshPhysicalMaterial({ color: 0x2a1a0e, roughness: 0.5, clearcoat: 0.6 });
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      var leg = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3, 0.3), legMat);
      leg.position.set(s[0] * (w / 2 - 0.4), (y || 0) - 1.75, s[1] * (d / 2 - 0.4)); leg.castShadow = true; g.add(leg);
    });
    ctx.scene.add(g);
    return g;
  };

  Lab.ball = function (r, scene) {
    var m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), E.mat.ball);
    m.castShadow = true; if (scene) scene.add(m);
    return m;
  };

  Lab.colorBall = function (r, color) {
    var m = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), new THREE.MeshPhysicalMaterial({ color: color, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.03 }));
    m.castShadow = true; return m;
  };

  /* raportor transparent (semicerc cu grade) – în planul XZ, cu 0° pe direcția normalei */
  Lab.protractor = function (radius) {
    var tex = E.canvasTex(512, 512, function (g, w, h) {
      var c = w / 2;
      g.clearRect(0, 0, w, h);
      g.fillStyle = 'rgba(200,230,255,0.28)'; g.beginPath(); g.arc(c, c, c - 4, Math.PI, 0); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 3; g.beginPath(); g.arc(c, c, c - 4, Math.PI, 0); g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.9)'; g.font = 'bold 26px sans-serif'; g.textAlign = 'center';
      for (var d = 0; d <= 180; d += 2) {
        var a = Math.PI + d / 180 * Math.PI, L = d % 10 === 0 ? 34 : (d % 5 === 0 ? 22 : 12);
        g.lineWidth = d % 10 === 0 ? 3 : 1.5;
        g.beginPath(); g.moveTo(c + Math.cos(a) * (c - 6), c + Math.sin(a) * (c - 6)); g.lineTo(c + Math.cos(a) * (c - 6 - L), c + Math.sin(a) * (c - 6 - L)); g.stroke();
        if (d % 30 === 0) { var lab = Math.abs(90 - d); g.fillText(lab + '°', c + Math.cos(a) * (c - 64), c + Math.sin(a) * (c - 64) + 9); }
      }
      g.beginPath(); g.moveTo(c, c); g.lineTo(c, 10); g.setLineDash([10, 8]); g.stroke();
    });
    var m = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2, radius * 2), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI / 2;
    m.renderOrder = 10;
    return m;
  };

  /* tampon de pinball simplificat (aceeași familie de materiale ca pe masă) */
  Lab.bumper = function (themeId) {
    var T = PB.THEMES[themeId || 'astrolab'], M = E.mat, g = new THREE.Group();
    var metal = T.metal === 'steel' ? M.steel : M.brass;
    var base = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.6, 0.05, 32), new THREE.MeshStandardMaterial({ color: 0x141414 })); base.position.y = 0.025; g.add(base);
    var bodyMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(T.capBody).multiplyScalar(0.6), emissive: new THREE.Color(T.capBody), emissiveIntensity: 0.5, roughness: 0.25, clearcoat: 1 });
    var body = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.46, 0.26, 32), bodyMat); body.position.y = 0.18; g.add(body);
    var skirt = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.04, 10, 40), metal); skirt.rotation.x = Math.PI / 2; skirt.position.y = 0.07; g.add(skirt);
    var ring = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.53, 0.06, 40), metal); ring.position.y = 0.33; g.add(ring);
    var cap = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.52, 0.12, 40), [new THREE.MeshPhysicalMaterial({ color: T.cap }), new THREE.MeshPhysicalMaterial({ map: PB.Art.cap(themeId || 'astrolab'), clearcoat: 1 }), new THREE.MeshPhysicalMaterial({ color: T.cap })]);
    cap.position.y = 0.42; g.add(cap);
    g.traverse(function (o) { if (o.isMesh) o.castShadow = true; });
    g.userData.body = bodyMat; g.userData.cap = cap;
    return g;
  };

  /* --------- interfața: panouri peste scenă --------- */
  /* casetele de text și comenzile stau în coloana din stânga scenei */
  function host(app) { return app.side || app.hud; }
  Lab.overlay = function (app, html) {
    var d = document.createElement('div'); d.className = 't-overlay'; d.innerHTML = html; host(app).appendChild(d); return d;
  };
  Lab.controlsBar = function (app, html) {
    var d = document.createElement('div'); d.className = 't-controls'; d.innerHTML = html; host(app).appendChild(d); return d;
  };
  Lab.readButtons = function (app, getText) {
    var d = document.createElement('div'); d.className = 't-read';
    d.innerHTML = '<button class="btn">' + PB.t('readMe') + '</button><button class="btn">' + PB.t('stop') + '</button>';
    d.children[0].onclick = function () { PB.speak(getText()); };
    d.children[1].onclick = function () { PB.stopSpeak(); };
    host(app).insertBefore(d, host(app).firstChild); return d;
  };

  /* verificarea unui răspuns numeric */
  Lab.quiz = function (container, question, answer, tol, explain) {
    var d = document.createElement('p'); d.className = 'quiz';
    d.innerHTML = '✏️ ' + question + '<br><input type="number"> <button class="btn">' + PB.t('check') + '</button> <span></span>';
    var inp = d.querySelector('input'), out = d.querySelector('span');
    d.querySelector('button').onclick = function () {
      var v = parseFloat(String(inp.value).replace(',', '.'));
      var ok = Math.abs(v - answer) <= (tol || 0.5);
      out.innerHTML = ok ? '<span class="ok">' + PB.t('correct') + '</span> ' + (explain || '') : '<span class="no">' + PB.t('almost') + '</span>';
      ok ? PB.sfx.good() : PB.sfx.bad();
    };
    container.appendChild(d);
    return d;
  };
  Lab.choice = function (container, question, options, correctIdx, explain) {
    var d = document.createElement('p'); d.className = 'quiz';
    d.innerHTML = '❓ ' + question + '<br>' + options.map(function (o, i) { return '<button class="btn" data-i="' + i + '">' + o + '</button>'; }).join(' ') + ' <span></span>';
    var out = d.querySelector('span');
    d.querySelectorAll('[data-i]').forEach(function (b) {
      b.onclick = function () {
        var ok = +b.getAttribute('data-i') === correctIdx;
        out.innerHTML = ok ? '<span class="ok">' + PB.t('correct') + '</span> ' + (explain || '') : '<span class="no">' + PB.t('almost') + '</span>';
        ok ? PB.sfx.good() : PB.sfx.bad();
      };
    });
    container.appendChild(d);
  };

  /* modul generic pentru o listă de scene */
  Lab.makeMode = function (defs) {
    return {
      list: function () { return defs.map(function (d) { return { id: d.id, title: d.title() }; }); },
      init: function (app, id) {
        this.app = app;
        var def = defs.filter(function (d) { return d.id === id; })[0] || defs[0];
        this.def = Object.create(def);
        this.def.app = app;
        this.def.build(app);
        this.camera = this.def.ctx.camera;
      },
      update: function (dt) { this.def.ctx.controls.update(); if (this.def.update) this.def.update(dt); },
      render: function (r) { r.render(this.def.ctx.scene, this.def.ctx.camera); },
      /* când scena e mai îngustă decât 16:9, lărgim unghiul camerei ca tot ce se vedea în 16:9 să încapă */
      resize: function (w, h) {
        var cam = this.def.ctx.camera; if (!h) return;
        if (this.fov0 === undefined) this.fov0 = cam.fov;
        var a = w / h, t = Math.tan(this.fov0 * Math.PI / 360) * Math.pow(Math.max(1, (16 / 9) / a), 0.65);
        cam.fov = Math.min(80, Math.atan(t) * 360 / Math.PI);
        cam.aspect = a; cam.updateProjectionMatrix();
      },
      dispose: function () {
        if (this.def.dispose) this.def.dispose();
        this.def.ctx.controls.dispose();
        E.disposeScene(this.def.ctx.scene);
      }
    };
  };
})(window.PB);
