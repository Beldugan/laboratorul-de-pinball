/* Masa de pinball: geometria fixă (pereți, culoarul de lansare, rampa, praștiile, paletele) + piesele așezate de Eva.
   Construiește în același timp scena 3D și lumea fizică. */
(function (PB) {
  'use strict';
  var E = PB.E;
  var SLOPE = 6.5 * Math.PI / 180;
  var BR = 0.22;                          // raza bilei
  var LANE_X0 = 6.95, LANE_X1 = 7.75;     // culoarul de lansare
  var LEFT = -7.75, TOP = -4.45, BOTTOM = 4.5;
  var PLUNGER_REST_Z = 4.3;

  var G = PB.TableGeom = {
    SLOPE: SLOPE, BR: BR, LANE_X0: LANE_X0, LANE_X1: LANE_X1, LEFT: LEFT, TOP: TOP, BOTTOM: BOTTOM,
    flipL: { x: -2.45, z: 3.2 }, flipR: { x: 2.45, z: 3.2 }, flipLen: 2.3,
    slingL: [[-5.6, -0.4], [-5.6, 0.9], [-3.95, 1.65]],
    slingR: [[5.05, -0.4], [5.05, 0.9], [3.75, 1.65]],
    funnelL: [[LEFT, 1.0], [-2.72, 3.0]],
    funnelR: [[LANE_X0, 1.0], [2.72, 3.0]],
    arcTR: { x: 5.9, z: -2.6, r: 1.85 },
    arcTL: { x: -6.2, z: -2.9, r: 1.55 },
    rampPath: [[2.6, -2.3], [2.65, -3.0], [2.95, -3.72], [3.8, -4.08], [5.3, -4.1], [6.2, -3.75], [6.55, -3.0], [6.55, -1.8], [6.45, -0.6], [6.25, 0.55]],
    mouth: [[2.3, -2.3], [2.9, -2.3]],
    ballRest: { x: 7.35, z: 4.05 }
  };

  /* zone în care nu se pot așeza piese */
  G.forbidden = function (x, z, rad) {
    rad = rad || 0.3;
    if (x - rad < LEFT + 0.05 || x + rad > LANE_X0 - 0.05 || z - rad < TOP + 0.05) return true;
    if (z + rad > 2.35) return true;                                   // zona paletelor și a pâlniilor
    if (x > 1.8 && x < 3.4 && z < -1.7) return true;                 // gura rampei
    if (x > 6.05 && z > -0.9) return true;                            // ieșirea rampei
    function inArc(a, quadrant) {
      var dx = x - a.x, dz = z - a.z;
      var inQ = quadrant === 'tr' ? (dx > 0 && dz < 0) : (dx < 0 && dz < 0);
      return inQ && Math.hypot(dx, dz) + rad > a.r - 0.05;
    }
    if (inArc(G.arcTR, 'tr') || inArc(G.arcTL, 'tl')) return true;
    // praștiile
    var sl = [G.slingL, G.slingR];
    for (var i = 0; i < 2; i++) {
      var p = sl[i], minx = Math.min(p[0][0], p[2][0]) - rad, maxx = Math.max(p[0][0], p[2][0]) + rad;
      if (x > minx && x < maxx && z > p[0][1] - rad && z < p[2][1] + rad) return true;
    }
    return false;
  };

  /* drumul rampei: curbă 2D + profil de înălțime */
  function rampCurve() {
    var pts = G.rampPath.map(function (p) { return new THREE.Vector3(p[0], 0, p[1]); });
    var c = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    c.arcLengthDivisions = 400;
    return c;
  }
  function rampHeight(s) {
    if (s < 0.2) { var t = s / 0.2; return 1.0 * (t * t * (3 - 2 * t)); }
    if (s < 0.62) return 1.0;
    if (s < 0.86) return 1.0 - 0.22 * ((s - 0.62) / 0.24);
    return 0.78 - 0.23 * ((s - 0.86) / 0.14);
  }
  G.rampHeight = rampHeight;

  function Table(scene, layout, themeId, opts) {
    opts = opts || {};
    this.scene = scene;
    this.layout = layout;
    this.themeId = themeId || layout.theme || 'astrolab';
    this.T = PB.THEMES[this.themeId];
    this.world = new PB.World();
    this.root = new THREE.Group();
    this.root.rotation.x = SLOPE;            // capătul de sus e mai ridicat
    scene.add(this.root);
    this.items = [];                          // piesele (3D + fizică)
    this.lights = [];
    this.anim = [];
    this.flash = {};
    this.plungerPull = 0;
    this.t = 0;
    this.editMode = !!opts.edit;
    this.buildFixed();
    this.buildItems(layout.items);
    this.buildBall();
  }
  PB.Table = Table;

  Table.prototype.metal = function () { return this.T.metal === 'steel' ? E.mat.steel : E.mat.brass; };

  Table.prototype.toWorld = function (x, z, y) {
    var v = new THREE.Vector3(x, y || 0, z);
    return v.applyMatrix4(this.root.matrixWorld);
  };

  /* ---------------- partea fixă ---------------- */
  Table.prototype.buildFixed = function () {
    var w = this.world, root = this.root, T = this.T, self = this, M = E.mat;
    var b = PB.Art.bounds;

    // terenul (lemn lăcuit cu desen)
    var pfW = b.X1 - b.X0, pfH = b.Z1 - b.Z0;
    var pfMat = new THREE.MeshPhysicalMaterial({ map: PB.Art.playfield(this.themeId), roughness: 0.42, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.5 });
    var pf = new THREE.Mesh(new THREE.PlaneGeometry(pfW, pfH), pfMat);
    pf.rotation.x = -Math.PI / 2;
    pf.position.set((b.X0 + b.X1) / 2, 0, (b.Z0 + b.Z1) / 2);
    pf.receiveShadow = true;
    root.add(pf);
    this.playfieldMesh = pf;

    // ramele de lemn lăcuit
    var woodMat = new THREE.MeshPhysicalMaterial({ map: E.woodTex(T.wood[0], T.wood[1], 31), roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.22 });
    function box(x0, x1, z0, z1, y0, y1, mat) {
      var m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat);
      m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.castShadow = true; m.receiveShadow = true; root.add(m); return m;
    }
    box(-8.45, LEFT, -5.15, 5.35, -0.3, 0.75, woodMat);
    box(LANE_X1, 8.45, -5.15, 5.35, -0.3, 0.75, woodMat);
    box(-8.45, 8.45, -5.15, TOP, -0.3, 0.75, woodMat);
    // șina de oțel periat de pe marginea ramelor
    var metal = this.metal();
    [[LEFT - 0.08, LEFT, TOP - 0.08, 5.35], [LANE_X1, LANE_X1 + 0.08, TOP - 0.08, 5.35]].forEach(function (r) { box(r[0], r[1], r[2], r[3], 0.75, 0.79, M.steel); });
    box(LEFT - 0.08, LANE_X1 + 0.08, TOP - 0.08, TOP, 0.75, 0.79, M.steel);

    // șorțul de jos (placă metalică) cu gaura de scurgere
    var apronMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(T.bg2).multiplyScalar(0.55), metalness: 0.1, roughness: 0.7, clearcoat: 0.25, clearcoatRoughness: 0.35, envMapIntensity: 0.12 });
    var apronShape = new THREE.Shape();
    apronShape.moveTo(LEFT, BOTTOM); apronShape.lineTo(LANE_X0, BOTTOM); apronShape.lineTo(LANE_X0, 5.35); apronShape.lineTo(LEFT, 5.35); apronShape.lineTo(LEFT, BOTTOM);
    var hole = new THREE.Path(); hole.absarc(0, 4.85, 0.42, 0, Math.PI * 2, true); apronShape.holes.push(hole);
    var apronGeo = new THREE.ExtrudeGeometry(apronShape, { depth: 0.08, bevelEnabled: false });
    apronGeo.rotateX(Math.PI / 2); apronGeo.translate(0, 0.08, 0);
    var apron = new THREE.Mesh(apronGeo, apronMat); apron.receiveShadow = true; root.add(apron);
    // ramă de alamă în jurul găurii + interiorul întunecat
    var holeRing = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.06, 12, 48), M.brass);
    holeRing.rotation.x = Math.PI / 2; holeRing.position.set(0, 0.09, 4.85); root.add(holeRing);
    var holeIn = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.6, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0x050505, side: THREE.BackSide }));
    holeIn.position.set(0, -0.2, 4.85); root.add(holeIn);
    for (var gi = -2; gi <= 2; gi++) { var bar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.8), M.steel); bar.position.set(gi * 0.15, -0.1, 4.85); root.add(bar); }
    // piesa dintre palete (spre gaură)
    var gutter = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.4), new THREE.MeshStandardMaterial({ color: 0x0b0b0b, roughness: 0.8 }));
    gutter.rotation.x = -Math.PI / 2; gutter.position.set(0, 0.003, 4.55); root.add(gutter);

    // pereții fizici
    var wallE = 0.5;
    w.addSeg(LEFT, -2.9, LEFT, 1.0, 0.03, { e: wallE, kind: 'wall' });
    w.addSeg(G.arcTL.x, TOP, G.arcTR.x, TOP, 0.03, { e: wallE, kind: 'wall' });
    w.addSeg(LANE_X0, -2.3, LANE_X0, BOTTOM, 0.04, { e: wallE, kind: 'wall' });
    w.addSeg(LANE_X1, -2.6, LANE_X1, BOTTOM, 0.03, { e: wallE, kind: 'wall' });
    // arcele de sus (bandă de oțel periat)
    function arcSegs(a, a0, a1, n) {
      var pts = [];
      for (var i = 0; i <= n; i++) { var t = a0 + (a1 - a0) * i / n; pts.push([a.x + Math.cos(t) * a.r, a.z + Math.sin(t) * a.r]); }
      for (var j = 0; j < n; j++) w.addSeg(pts[j][0], pts[j][1], pts[j + 1][0], pts[j + 1][1], 0.03, { e: wallE, kind: 'wall' });
      return pts;
    }
    var trPts = arcSegs(G.arcTR, 0, -Math.PI / 2, 14);
    var tlPts = arcSegs(G.arcTL, -Math.PI / 2, -Math.PI, 12);
    function band(pts, h, extraOut) {
      // bandă verticală de oțel periat de-a lungul unui drum
      var pos = [], idx = [];
      pts.forEach(function (p, i) { pos.push(p[0], 0, p[1], p[0], h, p[1]); if (i) { var k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); } });
      var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      var uv = []; pts.forEach(function (p, i) { uv.push(i / 3, 0, i / 3, 1); }); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      var m = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: 0xcfd2d6, metalness: 1, roughness: 0.3, roughnessMap: E.brushedTex(), side: THREE.DoubleSide }));
      m.castShadow = true; root.add(m); return m;
    }
    band(trPts, 0.5); band(tlPts, 0.5);
    // colțurile din afara arcelor: lemn
    function cornerFill(a, quad) {
      var s = new THREE.Shape();
      if (quad === 'tr') { s.moveTo(a.x, TOP); s.lineTo(LANE_X1, TOP); s.lineTo(LANE_X1, a.z); for (var i = 0; i <= 16; i++) { var t = 0 - i / 16 * Math.PI / 2; s.lineTo(a.x + Math.cos(t) * a.r, a.z + Math.sin(t) * a.r); } }
      else { s.moveTo(LEFT, a.z); s.lineTo(LEFT, TOP); s.lineTo(a.x, TOP); for (var j = 0; j <= 16; j++) { var u = -Math.PI / 2 - j / 16 * Math.PI / 2; s.lineTo(a.x + Math.cos(u) * a.r, a.z + Math.sin(u) * a.r); } }
      var g = new THREE.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: false }); g.rotateX(Math.PI / 2); g.translate(0, 0.5, 0);
      var m = new THREE.Mesh(g, woodMat); m.castShadow = true; m.receiveShadow = true; root.add(m);
    }
    cornerFill(G.arcTR, 'tr'); cornerFill(G.arcTL, 'tl');

    // peretele interior al culoarului (lemn + capac de oțel)
    box(LANE_X0 - 0.06, LANE_X0 + 0.06, -2.3, BOTTOM, 0, 0.45, woodMat);
    box(LANE_X0 - 0.07, LANE_X0 + 0.07, -2.3, BOTTOM, 0.45, 0.49, M.steel);
    // fundul culoarului, sub arc: lemn
    box(LANE_X0 - 0.06, LANE_X1, BOTTOM, 5.35, 0, 0.3, woodMat);

    // poarta într-un singur sens de la capătul culoarului
    var gdx = LANE_X1 - LANE_X0, gdz = -2.55 - -2.3, gl = Math.hypot(gdx, gdz);
    w.addSeg(LANE_X0, -2.3, LANE_X1, -2.55, 0.03, { e: 0.3, kind: 'gate', oneWay: { x: gdz / gl, z: -gdx / gl } });
    var gate = new THREE.Mesh(new THREE.BoxGeometry(gl, 0.25, 0.03), M.steel);
    gate.position.set((LANE_X0 + LANE_X1) / 2, 0.3, -2.425); gate.rotation.y = Math.atan2(-gdz, gdx); root.add(gate);
    this.gateMesh = gate;

    // ghidajele de sârmă ale culoarului (tuburi de oțel)
    function wire(pts, y, r) {
      var c = new THREE.CatmullRomCurve3(pts.map(function (p) { return new THREE.Vector3(p[0], y, p[1]); }), false, 'catmullrom', 0.1);
      var m = new THREE.Mesh(new THREE.TubeGeometry(c, pts.length * 12, r || 0.035, 8, false), M.chrome); m.castShadow = true; root.add(m); return m;
    }
    wire([[LANE_X1 - 0.05, 4.2], [LANE_X1 - 0.05, -2.5]], 0.42);
    wire(trPts.map(function (p) { return [p[0] - Math.cos(Math.atan2(p[1] - G.arcTR.z, p[0] - G.arcTR.x)) * 0.05, p[1] - Math.sin(Math.atan2(p[1] - G.arcTR.z, p[0] - G.arcTR.x)) * 0.05]; }), 0.55, 0.03);

    // pâlniile spre palete (șine de sârmă + pereți fizici)
    [G.funnelL, G.funnelR].forEach(function (f) {
      w.addSeg(f[0][0], f[0][1], f[1][0], f[1][1], 0.05, { e: 0.4, kind: 'guide' });
      wire(f, 0.22, 0.04); wire(f, 0.4, 0.035);
      for (var k = 0; k <= 3; k++) {
        var t = k / 3, px = f[0][0] + (f[1][0] - f[0][0]) * t, pz = f[0][1] + (f[1][1] - f[0][1]) * t;
        var post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.42, 10), M.chrome); post.position.set(px, 0.21, pz); root.add(post);
      }
    });

    // praștiile
    this.buildSling(G.slingL, true);
    this.buildSling(G.slingR, false);

    // paletele
    var fl = new PB.Flipper(G.flipL.x, G.flipL.z, G.flipLen, 30 * Math.PI / 180, -25 * Math.PI / 180, 'L');
    var fr = new PB.Flipper(G.flipR.x, G.flipR.z, G.flipLen, Math.PI - 30 * Math.PI / 180, Math.PI + 25 * Math.PI / 180, 'R');
    w.addFlipper(fl); w.addFlipper(fr);
    this.flipL = fl; this.flipR = fr;
    this.flipMeshL = this.buildFlipperMesh(fl); this.flipMeshR = this.buildFlipperMesh(fr);

    // arcul de lansare
    this.plungerTip = w.addSeg(LANE_X0 + 0.02, PLUNGER_REST_Z, LANE_X1 - 0.02, PLUNGER_REST_Z, 0.04, { e: 0.15, kind: 'plunger' });
    this.buildPlunger();

    // rampa
    this.buildRamp();

    // senzorul de scurgere
    this.drainZ = 4.62;

    // lumini încastrate (inserturi)
    this.buildInserts();

    // lumini de ambianță pe masă
    var gi1 = new THREE.PointLight(0xffc27a, 0.5, 9, 2); gi1.position.set(-5.5, 1.2, 1.5); root.add(gi1);
    var gi2 = new THREE.PointLight(0xffc27a, 0.5, 9, 2); gi2.position.set(5.0, 1.2, 1.5); root.add(gi2);
      };

  Table.prototype.buildSling = function (p, left) {
    var w = this.world, root = this.root, M = E.mat, T = this.T;
    var a = p[0], bb = p[1], c = p[2];
    // fața care lovește: a -> c
    var kickSeg = w.addSeg(a[0], a[1], c[0], c[1], 0.09, { e: 0.6, kind: 'sling', kick: 9, score: 10 });
    w.addSeg(a[0], a[1], bb[0], bb[1], 0.09, { e: 0.6, kind: 'rubber' });
    w.addSeg(bb[0], bb[1], c[0], c[1], 0.09, { e: 0.6, kind: 'rubber' });
    // stâlpi în colțuri
    var self = this;
    [a, bb, c].forEach(function (q) {
      var post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 12), M.chrome); post.position.set(q[0], 0.25, q[1]); root.add(post);
    });
    // banda de cauciuc din jurul triunghiului
    var cen = [(a[0] + bb[0] + c[0]) / 3, (a[1] + bb[1] + c[1]) / 3];
    var pts = [a, c, bb].map(function (q) { var dx = q[0] - cen[0], dz = q[1] - cen[1], d = Math.hypot(dx, dz); return new THREE.Vector3(q[0] + dx / d * 0.06, 0.2, q[1] + dz / d * 0.06); });
    var curve = new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.02);
    var band = new THREE.Mesh(new THREE.TubeGeometry(curve, 60, 0.05, 8, true), new THREE.MeshPhysicalMaterial({ color: T.rubber === '#1b1b1b' ? 0xeeeeee : 0xf0ece4, roughness: 0.55 }));
    band.castShadow = true; root.add(band);
    // capacul transparent cu emblemă + lumina de sub el
    var s = new THREE.Shape(); s.moveTo(a[0], a[1]); s.lineTo(bb[0], bb[1]); s.lineTo(c[0], c[1]); s.lineTo(a[0], a[1]);
    var geo = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 });
    geo.rotateX(Math.PI / 2); geo.translate(0, 0.5, 0);
    var uv = geo.attributes.uv, pos = geo.attributes.position;
    var span = Math.max(Math.abs(a[0] - c[0]), Math.abs(a[1] - bb[1]), Math.abs(c[1] - a[1])) * 1.15;
    for (var i = 0; i < uv.count; i++) uv.setXY(i, 0.5 + (pos.getX(i) - cen[0]) / span * (left ? 1 : -1), 0.5 - (pos.getZ(i) - cen[1]) / span);
    var capMat = new THREE.MeshPhysicalMaterial({ map: PB.Art.emblem(this.themeId), color: 0xffffff, transparent: true, opacity: 0.92, roughness: 0.08, clearcoat: 1, emissive: 0xff9a3a, emissiveIntensity: 0.25, emissiveMap: PB.Art.emblem(this.themeId) });
    var cap = new THREE.Mesh(geo, capMat); root.add(cap);
    var base = new THREE.Mesh(geo.clone(), new THREE.MeshStandardMaterial({ color: 0x1c140c, roughness: 0.7 })); base.position.y = -0.38; base.receiveShadow = true; root.add(base);
    kickSeg.fx = { cap: capMat, band: band };
  };

  Table.prototype.buildFlipperMesh = function (f) {
    var root = this.root, T = this.T, M = E.mat;
    var L = f.len, r0 = f.r0, r1 = f.r1;
    function shape(off) {
      var s = new THREE.Shape(), R0 = r0 + off, R1 = r1 + off;
      var ang = Math.asin((R0 - R1) / L);
      s.absarc(0, 0, R0, Math.PI / 2 + ang, Math.PI * 1.5 - ang, false);
      s.absarc(L, 0, R1, -Math.PI / 2 - ang, Math.PI / 2 + ang, false);
      s.closePath();
      return s;
    }
    var g = new THREE.Group();
    var plast = new THREE.ExtrudeGeometry(shape(-0.045), { depth: 0.1, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 24 });
    plast.rotateX(Math.PI / 2); plast.translate(0, 0.3, 0);
    var plastMesh = new THREE.Mesh(plast, new THREE.MeshPhysicalMaterial({ color: T.flipper, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 0.5 }));
    plastMesh.castShadow = true; g.add(plastMesh);
    var rub = new THREE.ExtrudeGeometry(shape(0), { depth: 0.18, bevelEnabled: false, curveSegments: 24 });
    rub.rotateX(Math.PI / 2); rub.translate(0, 0.25, 0);
    var rubMesh = new THREE.Mesh(rub, new THREE.MeshPhysicalMaterial({ color: T.rubber, roughness: 0.55 }));
    rubMesh.castShadow = true; g.add(rubMesh);
    var lower = new THREE.ExtrudeGeometry(shape(-0.03), { depth: 0.04, bevelEnabled: false, curveSegments: 24 });
    lower.rotateX(Math.PI / 2); lower.translate(0, 0.04, 0);
    g.add(new THREE.Mesh(lower, new THREE.MeshPhysicalMaterial({ color: T.flipper, roughness: 0.35 })));
    var screw = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.04, 20), M.chrome); screw.position.y = 0.34; g.add(screw);
    var slot = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.02, 0.025), new THREE.MeshStandardMaterial({ color: 0x333333 })); slot.position.y = 0.36; g.add(slot);
    g.position.set(f.px, 0, f.pz);
    root.add(g);
    return g;
  };

  Table.prototype.buildPlunger = function () {
    var root = this.root, M = E.mat;
    var cx = (LANE_X0 + LANE_X1) / 2;
    var grp = new THREE.Group(); root.add(grp);
    var tip = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 20), new THREE.MeshPhysicalMaterial({ color: 0x111111, roughness: 0.5 }));
    tip.rotation.x = Math.PI / 2; tip.position.set(0, 0.2, 0.06); grp.add(tip);
    var rod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.8, 12), M.chrome); rod.rotation.x = Math.PI / 2; rod.position.set(0, 0.2, 0.5); grp.add(rod);
    var knob = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.32, 24), M.chrome); knob.rotation.x = Math.PI / 2; knob.position.set(0, 0.2, 0.95); grp.add(knob);
    var knurl = new THREE.Mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.14, 24, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xb08a40, metalness: 1, roughness: 0.25 }));
    knurl.rotation.x = Math.PI / 2; knurl.position.set(0, 0.2, 0.95); grp.add(knurl);
    grp.position.set(cx, 0, PLUNGER_REST_Z);
    this.plungerGroup = grp;
    // arcul spiral (fix la capăt, se comprimă)
    var springPts = [];
    for (var i = 0; i <= 160; i++) { var t = i / 160; springPts.push(new THREE.Vector3(Math.cos(t * Math.PI * 2 * 9) * 0.12, Math.sin(t * Math.PI * 2 * 9) * 0.12, t)); }
    var spring = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(springPts), 400, 0.022, 6, false), M.chrome);
    spring.position.set(cx, 0.2, PLUNGER_REST_Z + 0.15); root.add(spring);
    this.spring = spring;
    // carcasa
    var housing = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.1, 0.22), M.steel); housing.position.set(cx, 0.36, 4.62); root.add(housing);
  };

  Table.prototype.buildRamp = function () {
    var root = this.root, w = this.world, self = this, M = E.mat;
    var curve = rampCurve();
    this.rampCurve = curve;
    this.rampLen = curve.getLength();
    var N = 140, half = 0.31, wallH = 0.28;
    var pos = [], idx = [], edgeL = [], edgeR = [];
    for (var i = 0; i <= N; i++) {
      var s = i / N, p = curve.getPointAt(s), tg = curve.getTangentAt(s);
      var nx = -tg.z, nz = tg.x, nl = Math.hypot(nx, nz); nx /= nl; nz /= nl;
      var h = rampHeight(s) + 0.01;
      var lt = [p.x + nx * half, h + wallH, p.z + nz * half], lb = [p.x + nx * half, h, p.z + nz * half];
      var rb = [p.x - nx * half, h, p.z - nz * half], rt = [p.x - nx * half, h + wallH, p.z - nz * half];
      pos.push.apply(pos, lt); pos.push.apply(pos, lb); pos.push.apply(pos, rb); pos.push.apply(pos, rt);
      edgeL.push(new THREE.Vector3(lt[0], lt[1], lt[2])); edgeR.push(new THREE.Vector3(rt[0], rt[1], rt[2]));
      if (i) {
        var k = i * 4, j = k - 4;
        for (var q = 0; q < 3; q++) idx.push(j + q, j + q + 1, k + q, j + q + 1, k + q + 1, k + q);
      }
    }
    var g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    var mat = M.clearPlastic.clone();
    var ramp = new THREE.Mesh(g, mat); ramp.renderOrder = 5; root.add(ramp);
    this.rampMesh = ramp;
    // marginile de sus ale rampei (lucesc)
    [edgeL, edgeR].forEach(function (e) {
      var tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(e), 160, 0.025, 6, false),
        new THREE.MeshPhysicalMaterial({ color: 0xdff6ff, transparent: true, opacity: 0.55, roughness: 0.05, clearcoat: 1, depthWrite: false }));
      tube.renderOrder = 6; root.add(tube);
    });
    // stâlpii de susținere (pe partea interioară) – sunt și obstacole fizice
    var postS = [0.1, 0.36, 0.52, 0.72, 0.84, 0.99];
    var postSide = [0, -1, 1, -1, -1, -1];
    postS.forEach(function (s, i) {
      var p = curve.getPointAt(s), tg = curve.getTangentAt(s);
      var nx = -tg.z, nz = tg.x, nl = Math.hypot(nx, nz); nx /= nl; nz /= nl;
      var side = (i === 0) ? [1, -1] : [postSide[i]];
      side.forEach(function (sd) {
        var px = p.x + nx * (half + 0.07) * sd, pz = p.z + nz * (half + 0.07) * sd, h = rampHeight(s);
        var post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, h + 0.3, 10), M.chrome);
        post.position.set(px, (h + 0.3) / 2, pz); post.castShadow = true; root.add(post);
        var nut = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 6), M.chrome); nut.position.set(px, h + 0.3, pz); root.add(nut);
        w.addCircle(px, pz, 0.06, { e: 0.45, kind: 'post', noScore: true });
      });
    });
    // pentru raza de test: gura rampei
    w.addSeg(G.mouth[0][0] + 0.02, G.mouth[0][1] - 0.02, G.mouth[1][0] - 0.02, G.mouth[1][1] - 0.02, 0.01, { kind: 'ramp', rayOnly: true, e: 1, oneWay: { x: 0, z: 1 } });
    // gura rampei: piciorul rampei blochează din spate
    var m0 = G.mouth[0], m1 = G.mouth[1];
    w.addCircle(m0[0], m0[1], 0.07, { e: 0.5, kind: 'post', noScore: true });
    w.addCircle(m1[0], m1[1], 0.07, { e: 0.5, kind: 'post', noScore: true });
    w.addSeg(m0[0], m0[1], 2.38, -3.4, 0.04, { e: 0.45, kind: 'wall' });
    w.addSeg(m1[0], m1[1], 3.0, -3.4, 0.04, { e: 0.45, kind: 'wall' });
    w.addSeg(2.38, -3.4, 3.0, -3.4, 0.04, { e: 0.45, kind: 'wall' });
    // clapetă metalică la intrare
    var flap = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.02, 0.3), M.steel);
    flap.position.set(2.6, 0.03, -2.45); flap.rotation.x = -0.12; root.add(flap);
    // senzorul de intrare
    this.mouthSensor = w.addSensor(m0[0] + 0.05, m0[1], m1[0] - 0.05, m1[1], function (dir) {
      var b = w.ball; if (b.vz < 0 && b.mode === 'table' && self.onRampEnter) self.onRampEnter();
    });
  };

  Table.prototype.buildInserts = function () {
    var root = this.root, T = this.T, self = this;
    this.inserts = [];
    function insert(x, z, shape, color, size, rot) {
      var geo;
      if (shape === 'tri') { var s = new THREE.Shape(); s.moveTo(0, -size); s.lineTo(size * 0.8, size * 0.7); s.lineTo(-size * 0.8, size * 0.7); s.closePath(); geo = new THREE.ShapeGeometry(s); }
      else if (shape === 'rect') geo = new THREE.PlaneGeometry(size * 1.6, size);
      else geo = new THREE.CircleGeometry(size, 28);
      var col = new THREE.Color(color);
      var mat = new THREE.MeshStandardMaterial({ color: col.clone().multiplyScalar(0.12), emissive: col, emissiveIntensity: 0.12, roughness: 0.45, envMapIntensity: 0.25 });
      var m = new THREE.Mesh(geo, mat);
      m.rotation.x = -Math.PI / 2; if (rot) m.rotation.z = rot;
      m.position.set(x, 0.004, z); root.add(m);
      var ringM = new THREE.Mesh(shape === 'circle' ? new THREE.RingGeometry(size, size + 0.03, 28) : new THREE.RingGeometry(size * 1.05, size * 1.12, 3),
        new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.4 }));
      if (shape === 'circle') { ringM.rotation.x = -Math.PI / 2; ringM.position.set(x, 0.0035, z); root.add(ringM); }
      var obj = { mesh: m, mat: mat, on: 0, base: 0.15, blink: 0 };
      self.inserts.push(obj);
      return obj;
    }
    // săgeți spre rampă
    this.rampInserts = [0, 1, 2].map(function (i) { return insert(2.6, -0.5 - i * 0.48, 'tri', T.insert2, 0.17, Math.PI); });
    // săgeți laterale
    this.sideInserts = [];
    [0, 1, 2].forEach(function (i) { self.sideInserts.push(insert(-7.3, 0.5 - i * 0.55, 'tri', T.insert2, 0.15, Math.PI)); });
    [0, 1, 2].forEach(function (i) { self.sideInserts.push(insert(6.55, 0.15 - i * 0.55, 'tri', T.insert2, 0.15, Math.PI)); });
    // rând de lumini în centru (spre palete)
    this.centerInserts = [0, 1, 2, 3].map(function (i) { return insert(-1.2 + i * 0.8, 2.25, 'circle', T.insert, 0.16); });
    // „bila salvată”
    this.saveInsert = insert(0, 3.35, 'circle', '#ff5a3c', 0.2);
    // lumini lângă tampoane
    this.bumperInserts = [[-6.55, -1.2], [-5.4, -0.9], [-2.85, -2.45], [-2.65, -1.4]].map(function (p) { return insert(p[0], p[1], 'circle', T.insert, 0.14); });
  };

  /* ---------------- piesele așezate ---------------- */
  Table.prototype.buildItems = function (items) {
    var self = this;
    (items || []).forEach(function (it, i) { self.addItem(it, i); });
  };

  Table.prototype.addItem = function (it) {
    var w = this.world, root = this.root, T = this.T, M = E.mat, metal = this.metal();
    var spec = PB.ITEM_TYPES[it.type];
    var obj = { data: it, group: new THREE.Group(), shapes: [] };
    obj.group.position.set(it.x, 0, it.z);
    root.add(obj.group);
    var gg = obj.group;
    if (it.type === 'bumper') {
      var base = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.6, 0.05, 32), new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.6 })); base.position.y = 0.025; gg.add(base);
      var bodyMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(T.capBody).multiplyScalar(0.6), emissive: new THREE.Color(T.capBody), emissiveIntensity: 0.35, roughness: 0.25, transmission: 0, clearcoat: 1 });
      var body = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.46, 0.26, 32), bodyMat); body.position.y = 0.18; gg.add(body);
      // nervuri metalice
      for (var r = 0; r < 10; r++) { var a = r / 10 * Math.PI * 2; var rib = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.26, 0.03), metal); rib.position.set(Math.cos(a) * 0.455, 0.18, Math.sin(a) * 0.455); rib.rotation.y = -a; gg.add(rib); }
      var skirt = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.04, 10, 40), metal); skirt.rotation.x = Math.PI / 2; skirt.position.y = 0.07; gg.add(skirt);
      var ringTop = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.53, 0.06, 40), metal); ringTop.position.y = 0.33; gg.add(ringTop);
      var capMats = [new THREE.MeshPhysicalMaterial({ color: T.cap, roughness: 0.3, clearcoat: 1 }), new THREE.MeshPhysicalMaterial({ map: PB.Art.cap(this.themeId), roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.05 }), new THREE.MeshPhysicalMaterial({ color: T.cap })];
      var cap = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.52, 0.12, 40), capMats); cap.position.y = 0.42; gg.add(cap);
      var bezel = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.025, 8, 40), M.chrome); bezel.rotation.x = Math.PI / 2; bezel.position.y = 0.48; gg.add(bezel);
      gg.traverse(function (o) { if (o.isMesh) o.castShadow = true; });
            var sh = w.addCircle(it.x, it.z, spec.r, { e: spec.e, kind: 'bumper', kick: spec.kick, score: spec.score });
      sh.fx = { body: bodyMat, cap: cap, t: 0 };
      obj.shapes.push(sh);
    } else if (it.type === 'post') {
      var post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.48, 14), M.chrome); post.position.y = 0.24; gg.add(post);
      var top = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), M.chrome); top.position.y = 0.48; gg.add(top);
      var rubber = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.055, 12, 28), new THREE.MeshPhysicalMaterial({ color: T.rubber === '#1b1b1b' ? 0x1b1b1b : T.rubber, roughness: 0.5 }));
      rubber.rotation.x = Math.PI / 2; rubber.position.y = 0.2; gg.add(rubber);
      gg.traverse(function (o) { if (o.isMesh) o.castShadow = true; });
      obj.shapes.push(w.addCircle(it.x, it.z, spec.r, { e: spec.e, kind: 'post', score: spec.score }));
    } else if (it.type === 'target') {
      var rot = it.rot || 0, half = spec.len / 2;
      var tg = new THREE.Group(); gg.add(tg); tg.rotation.y = -rot;
      var faceMat = new THREE.MeshPhysicalMaterial({ map: PB.Art.targetFace(this.themeId), roughness: 0.35, clearcoat: 1 });
      var plain = new THREE.MeshPhysicalMaterial({ color: T.target, roughness: 0.4 });
      var plate = new THREE.Mesh(new THREE.BoxGeometry(spec.len, 0.34, 0.06), [plain, plain, plain, plain, faceMat, plain]);
      plate.position.set(0, 0.2, 0); plate.castShadow = true; tg.add(plate);
      var bracket = new THREE.Mesh(new THREE.BoxGeometry(spec.len * 0.9, 0.06, 0.18), metal); bracket.position.set(0, 0.03, -0.06); tg.add(bracket);
      var dx = Math.cos(rot) * half, dz = Math.sin(rot) * half;
      var sh2 = w.addSeg(it.x - dx, it.z - dz, it.x + dx, it.z + dz, 0.05, { e: spec.e, kind: 'target', score: spec.score });
      sh2.fx = { group: tg, down: false, y: 0 };
      obj.shapes.push(sh2);
      // lumina de sub țintă (spre jucător)
      var nx = -Math.sin(rot), nz = Math.cos(rot);
      var ins = new THREE.Mesh(new THREE.CircleGeometry(0.13, 24), new THREE.MeshStandardMaterial({ color: 0x332211, emissive: new THREE.Color(T.insert), emissiveIntensity: 0.1, roughness: 0.25 }));
      ins.rotation.x = -Math.PI / 2; ins.position.set(nx * 0.5, 0.004, nz * 0.5); gg.add(ins);
      sh2.fx.insert = ins.material;
    } else if (it.type === 'deflector') {
      var rot2 = it.rot || 0, h2 = spec.len / 2;
      var dg = new THREE.Group(); gg.add(dg); dg.rotation.y = -rot2;
      [-h2, h2].forEach(function (xx) {
        var p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.48, 12), M.chrome); p.position.set(xx, 0.24, 0); dg.add(p);
      });
      var shp = new THREE.Shape(); shp.absarc(-h2, 0, 0.11, Math.PI / 2, Math.PI * 1.5, false); shp.absarc(h2, 0, 0.11, -Math.PI / 2, Math.PI / 2, false); shp.closePath();
      var inner = new THREE.Path(); inner.absarc(-h2, 0, 0.05, Math.PI / 2, Math.PI * 1.5, false); inner.absarc(h2, 0, 0.05, -Math.PI / 2, Math.PI / 2, false); inner.closePath();
      shp.holes.push(inner);
      var bandGeo = new THREE.ExtrudeGeometry(shp, { depth: 0.12, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, curveSegments: 16 });
      bandGeo.rotateX(Math.PI / 2); bandGeo.translate(0, 0.26, 0);
      var bandM = new THREE.Mesh(bandGeo, new THREE.MeshPhysicalMaterial({ color: T.rubber === '#1b1b1b' ? 0x222222 : T.rubber, roughness: 0.5 })); bandM.castShadow = true; dg.add(bandM);
      var cx = Math.cos(rot2) * h2, cz = Math.sin(rot2) * h2;
      obj.shapes.push(w.addSeg(it.x - cx, it.z - cz, it.x + cx, it.z + cz, 0.1, { e: spec.e, kind: 'deflector', score: spec.score }));
    }
    obj.shapes.forEach(function (s) { s.item = obj; });
    this.items.push(obj);
    return obj;
  };

  Table.prototype.removeItem = function (obj) {
    var w = this.world;
    obj.shapes.forEach(function (s) { var i = w.shapes.indexOf(s); if (i >= 0) w.shapes.splice(i, 1); });
    this.root.remove(obj.group);
    obj.group.traverse(function (o) { if (o.geometry) o.geometry.dispose(); });
    var k = this.items.indexOf(obj); if (k >= 0) this.items.splice(k, 1);
  };

  Table.prototype.moveItem = function (obj, x, z, rot) {
    this.removeItem(obj);
    obj.data.x = x; obj.data.z = z; if (rot !== undefined) obj.data.rot = rot;
    return this.addItem(obj.data);
  };

  /* ---------------- bila ---------------- */
  Table.prototype.buildBall = function () {
    var M = E.mat;
    var useCube = !E.lite;
    var mat = M.ball.clone();
    if (useCube) {
      this.cubeRT = new THREE.WebGLCubeRenderTarget(128, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
      this.cubeRT.texture.encoding = THREE.sRGBEncoding;
      this.cubeCam = new THREE.CubeCamera(0.05, 30, this.cubeRT);
      this.scene.add(this.cubeCam);
      mat.envMap = this.cubeRT.texture;
      mat.envMapIntensity = 1.5;
    }
    var ball = new THREE.Mesh(new THREE.SphereGeometry(BR, 48, 32), mat);
    ball.castShadow = true;
    this.root.add(ball);
    this.ballMesh = ball;
    // lumina care merge cu bila (sclipirea de pe bilă se vede și sub rampă)
    var bl = new THREE.PointLight(0xfff4e0, 0.55, 1.6, 2);
    this.root.add(bl); this.ballLight = bl;
    this.placeBallInLane();
  };

  Table.prototype.placeBallInLane = function () {
    var b = this.world.ball;
    b.x = G.ballRest.x; b.z = G.ballRest.z; b.vx = 0; b.vz = 0; b.active = true; b.mode = 'table'; b.inLane = true;
    this.sinking = 0;
  };

  /* ---------------- rampa: bila urcă și coboară pe ea ---------------- */
  Table.prototype.rampStep = function (dt) {
    var b = this.world.ball, c = this.rampCurve, L = this.rampLen;
    var s = b.rs, p = c.getPointAt(Math.max(0, Math.min(1, s))), tg = c.getTangentAt(Math.max(0, Math.min(1, s)));
    var ds = 0.002, dh = (rampHeight(Math.min(1, s + ds)) - rampHeight(Math.max(0, s - ds))) / (2 * ds * L);
    var a = this.world.g * tg.z - 9.0 * dh;          // panta mesei + urcarea pe rampă
    b.rv += a * dt; b.rv *= (1 - 0.05 * dt);
    b.rs += b.rv * dt / L;
    b.x = p.x; b.z = p.z; b.y = rampHeight(Math.max(0, Math.min(1, b.rs)));
    if (b.rs >= 1) {
      var te = c.getTangentAt(1), pe = c.getPointAt(1);
      b.mode = 'table'; b.drop = rampHeight(1); b.y = 0; b.x = pe.x; b.z = pe.z + 0.05; b.vx = te.x * b.rv; b.vz = te.z * b.rv;
      if (this.onRampDone) this.onRampDone();
    } else if (b.rs <= 0 && b.rv < 0) {
      var t0 = c.getTangentAt(0), p0 = c.getPointAt(0);
      b.mode = 'table'; b.y = 0; b.x = p0.x; b.z = p0.z + 0.08; b.vx = -t0.x * Math.abs(b.rv) * 0.6; b.vz = Math.abs(b.rv) * 0.6;
      if (this.onRampFail) this.onRampFail();
    }
  };
  Table.prototype.enterRamp = function () {
    var b = this.world.ball;
    b.mode = 'ramp'; b.rs = 0.005; b.rv = Math.hypot(b.vx, b.vz) * 0.95; b.y = 0;
  };

  /* ---------------- animații vizuale, în fiecare cadru ---------------- */
  Table.prototype.hitFx = function (sh) {
    if (!sh.fx) return;
    sh.fx.t = 0.18;
    if (sh.kind === 'target' && !sh.fx.down) { sh.fx.down = true; sh.enabled = false; }
  };
  Table.prototype.resetTargets = function () {
    this.world.shapes.forEach(function (s) { if (s.kind === 'target' && s.fx) { s.fx.down = false; s.enabled = true; } });
  };

  Table.prototype.update = function (dt, renderer) {
    this.t += dt;
    var b = this.world.ball, self = this;
    // paletele
    this.flipMeshL.rotation.y = -this.flipL.angle;
    this.flipMeshR.rotation.y = -this.flipR.angle;
    // arcul de lansare
    var pull = this.plungerPull;
    this.plungerGroup.position.z = PLUNGER_REST_Z + pull * 0.4;
    this.spring.scale.z = Math.max(0.15, 1 - pull * 0.8) * 1.0;
    this.plungerTip.az = this.plungerTip.bz = PLUNGER_REST_Z + pull * 0.4;
    // bila
    if (b.drop > 0) { b.dropV = (b.dropV || 0) + 9.8 * dt; b.drop -= b.dropV * dt; if (b.drop <= 0) { b.drop = 0; b.dropV = 0; } }
    var y = (b.mode === 'ramp' ? b.y : (b.drop || 0)) + BR;
    if (this.sinking > 0) y -= this.sinking;
    this.ballMesh.position.set(b.x, y, b.z);
    this.ballMesh.visible = b.active || this.sinking > 0;
    var sp = Math.hypot(b.vx, b.vz);
    if (b.mode === 'table' && sp > 0.01) {
      var axis = new THREE.Vector3(b.vz, 0, -b.vx).normalize();
      this.ballMesh.rotateOnWorldAxis(axis, sp * dt / BR);
    }
    this.ballLight.position.set(b.x + 0.25, y + 0.75, b.z + 0.35);
    // efectele pieselor
    this.world.shapes.forEach(function (s) {
      var f = s.fx; if (!f) return;
      if (f.t > 0) f.t -= dt;
      var k = Math.max(0, f.t || 0) / 0.18;
      if (s.kind === 'bumper') {
                f.body.emissiveIntensity = 0.5 + k * 3.0;
        f.cap.position.y = 0.42 - k * 0.06;
      } else if (s.kind === 'sling') {
        f.cap.emissiveIntensity = 0.25 + k * 1.8;
      } else if (s.kind === 'target') {
        var targetY = f.down ? -0.42 : 0;
        f.y += (targetY - f.y) * Math.min(1, dt * 18);
        f.group.position.y = f.y;
        f.insert.emissiveIntensity = f.down ? 2.2 : 0.1;
      }
    });
    // inserturile
    this.inserts.forEach(function (o) {
      var on = o.on;
      if (o.blink) on = (Math.sin(self.t * o.blink) > 0) ? 1 : 0;
      var target = o.base + on * 2.6;
      o.mat.emissiveIntensity += (target - o.mat.emissiveIntensity) * Math.min(1, dt * 14);
    });
    // reflexia din bilă
    if (this.cubeCam && renderer && b.active) {
      this._cubeT = (this._cubeT || 0) + 1;
      if (this._cubeT % 3 === 0) {
        this.ballMesh.visible = false;
        this.cubeCam.position.copy(this.ballMesh.getWorldPosition(new THREE.Vector3()));
        this.cubeCam.update(renderer, this.scene);
        this.ballMesh.visible = true;
      }
    }
  };

  Table.prototype.dispose = function () {
    this.scene.remove(this.root);
    if (this.cubeCam) { this.scene.remove(this.cubeCam); this.cubeRT.dispose(); }
    this.root.traverse(function (o) {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(function (m) { if (!m.__shared) m.dispose(); });
    });
  };

  /* camera fixă: deasupra mesei, ușor înclinată dinspre jucător; încadrează tot terenul în 16:9 */
  PB.tableCamera = function (aspect) {
    var cam = new THREE.PerspectiveCamera(30, aspect, 0.1, 100);
    cam.position.set(0, 18.3, 7.4);
    cam.lookAt(0, 0, 0.42);
    return cam;
  };
})(window.PB);
