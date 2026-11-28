/* Atelierul: Eva își așază piesele pe masă și verifică, cu raza de test, ricoșeurile, unghiurile și energia. */
(function (PB) {
  'use strict';
  var E = PB.E;
  var MAX_ITEMS = 18;

  PB.addStrings({
    ro: {
      bTitle: 'Atelierul de pinball',
      bSelect: '✋ Mută / rotește', bBumper: '🔴 Tampon (dă energie)', bPost: '⚪ Stâlp de cauciuc', bTarget: '🎯 Țintă', bDeflector: '➖ Deflector de cauciuc', bDelete: '🗑️ Șterge',
      bRotL: '⟲', bRotR: '⟳',
      bTipAdd: 'Click pe masă ca să pui piesa. Roșu = acolo nu se poate.',
      bTipSel: 'Click pe o piesă și trage-o. Rotița mouse-ului sau Q / E o rotesc. Delete o șterge.',
      bTipDel: 'Click pe piesa pe care vrei s-o ștergi.',
      bTooMany: 'Ai pus deja {n} piese – ajunge! Șterge una ca să pui alta.',
      bForbidden: 'Aici nu se poate: e prea aproape de palete, de rampă sau de perete.',
      bPresets: 'Mese gata făcute:', bTheme: 'Tema:', bSave: '💾 Salvează masa mea', bPlay: '▶ Joacă pe masa mea', bSaved: 'Masa ta a fost salvată!',
      bClear: '🧹 Golește masa',
      bRay: '🔦 Raza de test', bRayFrom: 'Pornește din:', bFromL: 'paleta stângă', bFromR: 'paleta dreaptă', bFromC: 'culoarul de lansare',
      bRayAngle: 'Direcția', bRayInfo: 'Drumul bilei calculat',
      bRayExplain: 'Raza arată drumul bilei <b>fără gravitație</b>, ca pe o masă de biliard: la fiecare lovitură, <b>unghiul de impact = unghiul de ricoșeu</b> (măsurate față de normală, linia punctată). Energia scade la fiecare lovitură, în afară de tampoane și praștii, care o împing înapoi.',
      bNr: 'Nr.', bWhat: 'Lovește', bAngle: 'Unghi', bKeep: 'Păstrează', bLeft: 'Energie rămasă',
      bNoHits: 'Raza nu lovește nimic.',
      bMatTitle: 'Cât din energie păstrează bila la fiecare lovitură',
      bMatNote: 'Energia păstrată = e × e, unde e este „cât de elastic” e materialul (de la 0 la 1). Tampoanele și praștiile au un arc electric care împinge bila: ea iese mai repede decât a venit.',
      bCount: 'Piese: {n} / {m}',
      bCalc: '✏️ Calculează tu: bila pleacă cu 100% energie și lovește un stâlp de cauciuc (64%), apoi un perete (30%). Câtă energie îi rămâne?',
      bCalcHint: 'Indiciu: 64% din 100 = 64; apoi 30% din 64 = ?'
    },
    en: {
      bTitle: 'The pinball workshop',
      bSelect: '✋ Move / rotate', bBumper: '🔴 Bumper (adds energy)', bPost: '⚪ Rubber post', bTarget: '🎯 Target', bDeflector: '➖ Rubber deflector', bDelete: '🗑️ Delete',
      bRotL: '⟲', bRotR: '⟳',
      bTipAdd: 'Click on the table to place the piece. Red = not allowed there.',
      bTipSel: 'Click a piece and drag it. The mouse wheel or Q / E rotate it. Delete removes it.',
      bTipDel: 'Click the piece you want to delete.',
      bTooMany: 'You already have {n} pieces – that is enough! Delete one to add another.',
      bForbidden: 'Not allowed here: too close to the flippers, the ramp or a wall.',
      bPresets: 'Ready-made tables:', bTheme: 'Theme:', bSave: '💾 Save my table', bPlay: '▶ Play my table', bSaved: 'Your table is saved!',
      bClear: '🧹 Clear the table',
      bRay: '🔦 Test ray', bRayFrom: 'Starts from:', bFromL: 'left flipper', bFromR: 'right flipper', bFromC: 'launch lane',
      bRayAngle: 'Direction', bRayInfo: 'Calculated ball path',
      bRayExplain: 'The ray shows the ball\'s path <b>without gravity</b>, like on a snooker table: at every hit, <b>angle of impact = angle of bounce</b> (measured from the normal, the dotted line). Energy drops at every hit, except at bumpers and slingshots, which kick the ball back.',
      bNr: 'No.', bWhat: 'Hits', bAngle: 'Angle', bKeep: 'Keeps', bLeft: 'Energy left',
      bNoHits: 'The ray does not hit anything.',
      bMatTitle: 'How much energy the ball keeps at each hit',
      bMatNote: 'Energy kept = e × e, where e is how "bouncy" the material is (from 0 to 1). Bumpers and slingshots have an electric kicker that pushes the ball: it leaves faster than it arrived.',
      bCount: 'Pieces: {n} / {m}',
      bCalc: '✏️ Work it out: the ball starts with 100% energy, hits a rubber post (64%), then a wall (30%). How much energy is left?',
      bCalcHint: 'Hint: 64% of 100 = 64; then 30% of 64 = ?'
    }
  });

  var B = PB.Builder = {};

  B.init = function (app) {
    var self = this;
    this.app = app;
    var saved = PB.loadCustom();
    this.layout = saved ? saved : PB.cloneLayout(PB.PRESETS.astrolab);
    this.layout.id = 'custom';
    this.tool = 'select';
    this.ray = { on: true, from: 'L', angle: 62 };
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x07080b);
    E.addLights(this.scene, { key: 1.5, kx: -22, ky: 17, kz: -4 });
    this.camera = PB.tableCamera(16 / 9);
    this.buildTable();
    this.buildHud();
    this.buildPanel();
    var c = app.canvas;
    this.onDown = function (e) { self.pointer(e, 'down'); };
    this.onMove = function (e) { self.pointer(e, 'move'); };
    this.onUp = function (e) { self.pointer(e, 'up'); };
    this.onWheel = function (e) { if (self.sel) { e.preventDefault(); self.rotateSel(e.deltaY > 0 ? 7.5 : -7.5); } };
    this.onKey = function (e) {
      if (e.target && /INPUT|SELECT/.test(e.target.tagName)) return;
      if (!self.sel) return;
      if (e.code === 'KeyQ') self.rotateSel(-7.5);
      else if (e.code === 'KeyE') self.rotateSel(7.5);
      else if (e.code === 'Delete' || e.code === 'Backspace') { e.preventDefault(); self.deleteItem(self.sel); }
    };
    c.addEventListener('pointerdown', this.onDown);
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);
    c.addEventListener('wheel', this.onWheel, { passive: false });
    window.addEventListener('keydown', this.onKey);
    // marcajul de sub cursor
    this.ghost = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.52, 40), new THREE.MeshBasicMaterial({ color: 0x47d6bd, transparent: true, opacity: 0.8, depthTest: false }));
    this.ghost.rotation.x = -Math.PI / 2; this.ghost.renderOrder = 30; this.ghost.visible = false;
    this.selRing = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.68, 48), new THREE.MeshBasicMaterial({ color: 0xe0b45e, depthTest: false, transparent: true }));
    this.selRing.rotation.x = -Math.PI / 2; this.selRing.renderOrder = 30; this.selRing.visible = false;
    this.table.root.add(this.ghost); this.table.root.add(this.selRing);
    this.updateRay();
  };

  B.buildTable = function () {
    if (this.table) {
      this.table.root.remove(this.ghost); this.table.root.remove(this.selRing);
      this.table.dispose();
    }
    this.table = new PB.Table(this.scene, this.layout, this.layout.theme, { edit: true });
    this.table.world.ball.active = true;
    this.rayGroup = new THREE.Group(); this.table.root.add(this.rayGroup);
    if (this.ghost) { this.table.root.add(this.ghost); this.table.root.add(this.selRing); }
    this.sel = null; this._cubeDone = 0;
    // paletele ridicate pentru raza de test: le ținem în poziția de lovire
    this.table.flipL.angle = this.table.flipL.rest; this.table.flipR.angle = this.table.flipR.rest;
  };

  B.buildHud = function () {
    var self = this, hud = this.app.hud;
    var tools = [['select', 'bSelect'], ['bumper', 'bBumper'], ['post', 'bPost'], ['target', 'bTarget'], ['deflector', 'bDeflector'], ['delete', 'bDelete']];
    hud.innerHTML = '<div class="b-palette">' + tools.map(function (t) { return '<button data-tool="' + t[0] + '">' + PB.t(t[1]) + '</button>'; }).join('') +
      '<div style="display:flex;gap:6px"><button data-rot="-15" style="min-width:0;flex:1">⟲ Q</button><button data-rot="15" style="min-width:0;flex:1">⟳ E</button></div>' +
      '<div class="b-count" id="bCount" style="font-size:.8rem;color:#a9b2c3;padding:2px 4px"></div></div>' +
      '<div class="b-info" id="bInfo"></div><div class="b-tip" id="bTip"></div>';
    hud.querySelectorAll('[data-tool]').forEach(function (b) { b.onclick = function () { self.setTool(b.getAttribute('data-tool')); }; });
    hud.querySelectorAll('[data-rot]').forEach(function (b) { b.onclick = function () { self.rotateSel(+b.getAttribute('data-rot')); }; });
    this.el = { info: hud.querySelector('#bInfo'), tip: hud.querySelector('#bTip'), count: hud.querySelector('#bCount') };
    this.setTool('select');
  };

  B.buildPanel = function () {
    var self = this, p = this.app.panel;
    var themeOpts = Object.keys(PB.THEMES).map(function (k) { return '<option value="' + k + '">' + PB.THEMES[k].name[PB.lang] + '</option>'; }).join('');
    p.innerHTML =
      '<div class="row wrap">' +
      '<b>' + PB.t('bPresets') + '</b>' +
      ['astrolab', 'sonar', 'empty'].map(function (k) { return '<button class="btn" data-preset="' + k + '">' + PB.PRESETS[k].name[PB.lang] + '</button>'; }).join('') +
      '<label>' + PB.t('bTheme') + ' <select id="bTheme">' + themeOpts + '</select></label>' +
      '<button class="btn" id="bSaveBtn">' + PB.t('bSave') + '</button>' +
      '<button class="btn primary" id="bPlayBtn">' + PB.t('bPlay') + '</button>' +
      '</div>' +
      '<div class="row wrap" style="margin-top:8px">' +
      '<label class="chk"><input type="checkbox" id="bRayChk" checked> <b>' + PB.t('bRay') + '</b></label>' +
      '<label>' + PB.t('bRayFrom') + ' <select id="bFrom"><option value="L">' + PB.t('bFromL') + '</option><option value="R">' + PB.t('bFromR') + '</option><option value="C">' + PB.t('bFromC') + '</option></select></label>' +
      '<label>' + PB.t('bRayAngle') + ' <input type="range" id="bAng" min="5" max="175" value="62"> <span class="t-big" id="bAngV">62°</span></label>' +
      '</div>' +
      '<div class="cols" style="margin-top:10px"><div class="card"><p>' + PB.t('bRayExplain') + '</p>' +
      '<p class="quiz">' + PB.t('bCalc') + '<br><input type="number" id="bCalcIn" min="0" max="100"> % <button class="btn" id="bCalcBtn">' + PB.t('check') + '</button> <span id="bCalcRes"></span></p></div>' +
      '<div class="card"><h3>' + PB.t('bMatTitle') + '</h3><table id="bMat" style="width:100%"></table><p class="hint">' + PB.t('bMatNote') + '</p></div></div>';
    p.querySelectorAll('[data-preset]').forEach(function (b) {
      b.onclick = function () {
        self.layout = PB.cloneLayout(PB.PRESETS[b.getAttribute('data-preset')]); self.layout.id = 'custom';
        p.querySelector('#bTheme').value = self.layout.theme;
        self.buildTable(); self.updateRay(); self.updateCount();
      };
    });
    var th = p.querySelector('#bTheme'); th.value = this.layout.theme;
    th.onchange = function () { self.layout.theme = th.value; self.buildTable(); self.updateRay(); };
    p.querySelector('#bSaveBtn').onclick = function () { PB.saveCustom(self.layout); self.flashTip(PB.t('bSaved')); PB.sfx.good(); };
    p.querySelector('#bPlayBtn').onclick = function () { PB.saveCustom(self.layout); self.app.startGame('custom'); };
    p.querySelector('#bRayChk').onchange = function (e) { self.ray.on = e.target.checked; self.updateRay(); };
    p.querySelector('#bFrom').onchange = function (e) {
      self.ray.from = e.target.value;
      var a = p.querySelector('#bAng');
      var def = { L: 62, R: 118, C: 90 }[self.ray.from]; a.value = def; self.ray.angle = def; p.querySelector('#bAngV').textContent = def + '°';
      self.updateRay();
    };
    p.querySelector('#bAng').oninput = function (e) { self.ray.angle = +e.target.value; p.querySelector('#bAngV').textContent = e.target.value + '°'; self.updateRay(); };
    p.querySelector('#bCalcBtn').onclick = function () {
      var v = parseFloat(String(p.querySelector('#bCalcIn').value).replace(',', '.'));
      var ok = Math.abs(v - 19.2) <= 0.6 || Math.abs(v - 19) < 0.01;
      p.querySelector('#bCalcRes').innerHTML = ok ? '<span class="ok">' + PB.t('correct') + ' 64 × 0,30 = 19,2%</span>' : '<span class="no">' + PB.t('almost') + '</span> <span class="hint">' + PB.t('bCalcHint') + '</span>';
      ok ? PB.sfx.good() : PB.sfx.bad();
    };
    // tabelul materialelor
    var rows = [['k_wall', 0.5], ['k_post', 0.8], ['k_deflector', 0.78], ['k_target', 0.45], ['k_flipper', 0.5], ['k_bumper', -1], ['k_sling', -1]];
    p.querySelector('#bMat').innerHTML = '<tr><th style="text-align:left">' + (PB.lang === 'ro' ? 'Piesa' : 'Piece') + '</th><th>e</th><th>' + PB.t('bKeep') + '</th></tr>' + rows.map(function (r) {
      return '<tr><td>' + PB.t(r[0]) + '</td><td style="text-align:center">' + (r[1] < 0 ? '—' : PB.num(r[1], 2)) + '</td><td style="text-align:center" class="' + (r[1] < 0 ? 'up' : 'down') + '">' +
        (r[1] < 0 ? (PB.lang === 'ro' ? 'primește energie' : 'gains energy') : Math.round(r[1] * r[1] * 100) + '%') + '</td></tr>';
    }).join('');
    this.updateCount();
  };

  B.updateCount = function () { if (this.el) this.el.count.textContent = PB.t('bCount', { n: this.layout.items.length, m: MAX_ITEMS }); };

  B.setTool = function (t) {
    this.tool = t;
    this.app.hud.querySelectorAll('[data-tool]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tool') === t); });
    this.el.tip.textContent = PB.t(t === 'select' ? 'bTipSel' : t === 'delete' ? 'bTipDel' : 'bTipAdd');
    if (t !== 'select') this.select(null);
    if (this.ghost) this.ghost.visible = false;
  };

  B.flashTip = function (txt) {
    var self = this;
    this.el.tip.innerHTML = '<b style="color:#ffd36b">' + txt + '</b>';
    clearTimeout(this._tipT);
    this._tipT = setTimeout(function () { self.setTool(self.tool); }, 2200);
  };

  /* poziția mouse-ului pe masă (în coordonatele mesei) */
  B.pick = function (e) {
    var r = this.app.canvas.getBoundingClientRect();
    var ndc = new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    if (ndc.x < -1 || ndc.x > 1 || ndc.y < -1 || ndc.y > 1) return null;
    var rc = new THREE.Raycaster(); rc.setFromCamera(ndc, this.camera);
    var root = this.table.root; root.updateMatrixWorld();
    var n = new THREE.Vector3(0, 1, 0).applyQuaternion(root.quaternion);
    var plane = new THREE.Plane().setFromNormalAndCoplanarPoint(n, root.position);
    var hit = new THREE.Vector3();
    if (!rc.ray.intersectPlane(plane, hit)) return null;
    var local = root.worldToLocal(hit.clone());
    return { x: local.x, z: local.z };
  };

  B.itemRadius = function (it) {
    if (it.type === 'bumper') return 0.55;
    if (it.type === 'post') return 0.2;
    if (it.type === 'target') return 0.32;
    return 0.78;
  };

  B.findItem = function (p) {
    var best = null, bd = 1e9;
    this.table.items.forEach(function (o) {
      var d = Math.hypot(o.data.x - p.x, o.data.z - p.z);
      var lim = o.data.type === 'deflector' ? 0.8 : o.data.type === 'bumper' ? 0.6 : 0.4;
      if (d < lim && d < bd) { bd = d; best = o; }
    });
    return best;
  };

  B.select = function (o) {
    this.sel = o;
    if (o) { this.selRing.visible = true; this.selRing.position.set(o.data.x, 0.02, o.data.z); var s = this.itemRadius(o.data) / 0.6; this.selRing.scale.set(s, s, s); }
    else this.selRing.visible = false;
  };

  B.overlaps = function (x, z, rad, ignore) {
    var self = this;
    return this.layout.items.some(function (it) {
      if (it === ignore) return false;
      var r2 = self.itemRadius(it);
      return Math.hypot(it.x - x, it.z - z) < rad + r2 + 0.12;
    });
  };

  B.pointer = function (e, kind) {
    var p = this.pick(e);
    if (kind === 'move') {
      if (this.drag && this.sel && p) {
        var it = this.sel.data, rad = this.itemRadius(it);
        var nx = p.x - this.drag.dx, nz = p.z - this.drag.dz;
        var bad = PB.TableGeom.forbidden(nx, nz, rad) || this.overlaps(nx, nz, rad, it);
        if (!bad) { this.setItemPos(this.sel, nx, nz); this.updateRay(); }
        return;
      }
      if (this.tool !== 'select' && this.tool !== 'delete' && p) {
        var spec = { type: this.tool };
        var r = this.itemRadius(spec);
        var bad2 = PB.TableGeom.forbidden(p.x, p.z, r) || this.overlaps(p.x, p.z, r) || this.layout.items.length >= MAX_ITEMS;
        this.ghost.visible = true; this.ghost.position.set(p.x, 0.03, p.z);
        var sc = r / 0.5; this.ghost.scale.set(sc, sc, sc);
        this.ghost.material.color.set(bad2 ? 0xff5040 : 0x47d6bd);
      } else this.ghost.visible = false;
      return;
    }
    if (kind === 'up') { if (this.drag) { this.drag = null; this.table.moveItem(this.sel, this.sel.data.x, this.sel.data.z); this.reselect(); this.updateRay(); } return; }
    if (kind !== 'down' || !p || e.button !== 0) return;
    PB.sfx.unlock();
    if (this.tool === 'select') {
      var o = this.findItem(p);
      this.select(o);
      if (o) this.drag = { dx: p.x - o.data.x, dz: p.z - o.data.z };
    } else if (this.tool === 'delete') {
      var d = this.findItem(p); if (d) this.deleteItem(d);
    } else {
      if (this.layout.items.length >= MAX_ITEMS) { this.flashTip(PB.t('bTooMany', { n: MAX_ITEMS })); PB.sfx.bad(); return; }
      var rr = this.itemRadius({ type: this.tool });
      if (PB.TableGeom.forbidden(p.x, p.z, rr) || this.overlaps(p.x, p.z, rr)) { this.flashTip(PB.t('bForbidden')); PB.sfx.bad(); return; }
      var item = { type: this.tool, x: +p.x.toFixed(2), z: +p.z.toFixed(2) };
      if (this.tool === 'target') item.rot = 0;
      if (this.tool === 'deflector') item.rot = -0.5;
      this.layout.items.push(item);
      var obj = this.table.addItem(item);
      PB.sfx.clack();
      this.updateRay(); this.updateCount();
      this.setTool('select'); this.select(obj);
    }
  };

  B.reselect = function () {
    var data = this.sel && this.sel.data;
    var o = null;
    this.table.items.forEach(function (it) { if (it.data === data) o = it; });
    this.select(o);
  };

  /* mută o piesă în timp real (fără reconstrucție) */
  B.setItemPos = function (o, x, z) {
    var dx = x - o.data.x, dz = z - o.data.z;
    o.data.x = x; o.data.z = z;
    o.group.position.set(x, 0, z);
    o.shapes.forEach(function (s) {
      if (s.type === 'circle') { s.x += dx; s.z += dz; }
      else { s.ax += dx; s.bx += dx; s.az += dz; s.bz += dz; }
    });
    this.selRing.position.set(x, 0.02, z);
  };

  B.rotateSel = function (deg) {
    var o = this.sel; if (!o || (o.data.type !== 'target' && o.data.type !== 'deflector')) return;
    var nr = (o.data.rot || 0) + E.rad(deg);
    this.sel = this.table.moveItem(o, o.data.x, o.data.z, nr);
    this.reselect(); this.updateRay(); PB.sfx.click();
  };

  B.deleteItem = function (o) {
    var i = this.layout.items.indexOf(o.data); if (i >= 0) this.layout.items.splice(i, 1);
    this.table.removeItem(o);
    if (this.sel === o) this.select(null);
    PB.sfx.click(); this.updateRay(); this.updateCount();
  };

  /* ---------------- raza de test ---------------- */
  B.rayStart = function () {
    var t = this.table, G = PB.TableGeom;
    if (this.ray.from === 'C') return { x: 4.2, z: -4.0 }; // ieșirea din culoar, sus
    var f = this.ray.from === 'L' ? t.flipL : t.flipR;
    // punctul de pe paletă de unde pleacă bila (spre vârf), deasupra suprafeței
    var a = f.rest, px = f.px + Math.cos(a) * f.len * 0.72, pz = f.pz + Math.sin(a) * f.len * 0.72;
    var nx = Math.sin(a), nz = -Math.cos(a); if (nz > 0) { nx = -nx; nz = -nz; }
    return { x: px + nx * 0.36, z: pz + nz * 0.36 };
  };

  B.updateRay = function () {
    var g = this.rayGroup, t = this.table, self = this;
    while (g.children.length) { var c = g.children.pop(); if (c.geometry) c.geometry.dispose(); if (c.material) { if (c.material.map) c.material.map.dispose(); c.material.dispose(); } }
    if (!this.ray.on) { this.el.info.style.display = 'none'; return; }
    this.el.info.style.display = '';
    var s = this.ray.from === 'C' ? { x: 4.6, z: -4.0 } : this.rayStart();
    var ang = E.rad(this.ray.angle);
    var dx = Math.cos(ang), dz = -Math.sin(ang);
    if (this.ray.from === 'C') { dx = Math.cos(Math.PI - ang); dz = Math.sin(ang); }
    // paletele în repaus, fără bila din culoar
    var res = t.world.traceRay(s.x, s.z, dx, dz, 6, 60);
    var Y = 0.3;
    var pts = res.pts.map(function (p) { return new THREE.Vector3(p.x, Y, p.z); });
    // segment cu segment, culoarea scade cu energia
    for (var i = 0; i < pts.length - 1; i++) {
      var en = i === 0 ? 1 : res.hits[i - 1].energy;
      var col = new THREE.Color().setHSL(0.13 * Math.min(1, en) + 0.0, 1, 0.55);
      var tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(pts[i], pts[i + 1]), 4, 0.045, 6, false),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.35 + 0.6 * Math.min(1, en), depthTest: false }));
      tube.renderOrder = 25; g.add(tube);
    }
    var start = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, depthTest: false }));
    start.position.copy(pts[0]); start.renderOrder = 26; g.add(start);
    res.hits.forEach(function (h, k) {
      var p = new THREE.Vector3(h.x, Y, h.z);
      g.add(E.dashed([p.clone().add(new THREE.Vector3(-h.nx * 0.7, 0, -h.nz * 0.7)), p.clone().add(new THREE.Vector3(h.nx * 0.9, 0, h.nz * 0.9))], 0xffffff, 0.08));
      var lab = E.textSprite((k + 1) + ': ' + Math.round(E.deg(h.angle)) + '°', { height: 0.34, color: '#ffe9b0' });
      lab.position.set(h.x + h.nx * 0.55, Y + 0.25, h.z + h.nz * 0.55); g.add(lab);
      var dot = new THREE.Mesh(new THREE.CircleGeometry(0.08, 16), new THREE.MeshBasicMaterial({ color: 0xffd36b, depthTest: false }));
      dot.rotation.x = -Math.PI / 2; dot.position.copy(p); dot.renderOrder = 27; g.add(dot);
    });
    // tabelul din dreapta
    var html = '<h4>🔦 ' + PB.t('bRayInfo') + '</h4>';
    if (!res.hits.length) html += '<p>' + PB.t('bNoHits') + '</p>';
    else {
      html += '<table><tr><th>' + PB.t('bNr') + '</th><th>' + PB.t('bWhat') + '</th><th>' + PB.t('bAngle') + '</th><th>' + PB.t('bKeep') + '</th><th>' + PB.t('bLeft') + '</th></tr>';
      res.hits.forEach(function (h, k) {
        var keep = h.step;
        html += '<tr><td>' + (k + 1) + '</td><td>' + PB.t('k_' + h.kind) + '</td><td>' + Math.round(E.deg(h.angle)) + '° → ' + Math.round(E.deg(h.angle)) + '°</td><td class="' + (keep > 1 ? 'up' : 'down') + '">' +
          (keep > 1 ? '+' + Math.round((keep - 1) * 100) + '%' : Math.round(keep * 100) + '%') + '</td><td><b>' + Math.round(h.energy * 100) + '%</b></td></tr>';
      });
      html += '</table>';
    }
    this.el.info.innerHTML = html;
  };

  B.update = function (dt) {
    this.table.t += dt;
    var t = this.table;
    t.flipMeshL.rotation.y = -t.flipL.angle; t.flipMeshR.rotation.y = -t.flipR.angle;
    t.inserts.forEach(function (o) { o.mat.emissiveIntensity = 0.12 + 0.5 * (0.5 + 0.5 * Math.sin(t.t * 2 + o.mesh.position.x)); });
    var b = t.world.ball;
    t.ballMesh.position.set(b.x, PB.TableGeom.BR, b.z);
    t.ballLight.position.set(b.x + 0.25, 0.97, b.z + 0.35);
    if (t.cubeCam && !this._cubeDone) { this._cubeDone = (this._cubeDone || 0) + 1; t.ballMesh.visible = false; t.cubeCam.position.copy(t.ballMesh.getWorldPosition(new THREE.Vector3())); t.cubeCam.update(this.app.renderer, this.scene); t.ballMesh.visible = true; }
  };

  B.render = function (r) { r.render(this.scene, this.camera); };

  B.dispose = function () {
    var c = this.app.canvas;
    c.removeEventListener('pointerdown', this.onDown);
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    c.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('keydown', this.onKey);
    this.table.dispose();
    E.disposeScene(this.scene);
  };
})(window.PB);
