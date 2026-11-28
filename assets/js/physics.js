/* Fizica bilei, în planul mesei (x = dreapta, z = spre jucător).
   Fiecare lovitură este măsurată: unghiul de impact, unghiul de ricoșeu, viteza înainte/după și energia păstrată. */
(function (PB) {
  'use strict';

  function World() {
    this.shapes = [];
    this.sensors = [];
    this.flippers = [];
    this.g = 7.2;               // accelerația pe planul înclinat (unități/s²)
    this.ball = { x: 0, z: 0, vx: 0, vz: 0, r: 0.22, active: false, mode: 'table' };
    this.onHit = null;          // function(info)
    this.time = 0;
    this.rollFriction = 0.12;
  }

  /* opts: e (restituție), kind, score, kick (viteză minimă la ieșire), friction, oneWay {x,z}, id, enabled */
  World.prototype.addSeg = function (ax, az, bx, bz, r, opts) {
    var s = Object.assign({ type: 'seg', ax: ax, az: az, bx: bx, bz: bz, r: r || 0.04, e: 0.55, kind: 'wall', enabled: true, friction: 0.04, last: -1 }, opts || {});
    this.shapes.push(s); return s;
  };
  World.prototype.addCircle = function (x, z, r, opts) {
    var s = Object.assign({ type: 'circle', x: x, z: z, r: r, e: 0.6, kind: 'post', enabled: true, friction: 0.03, last: -1 }, opts || {});
    this.shapes.push(s); return s;
  };
  World.prototype.addSensor = function (ax, az, bx, bz, cb, opts) {
    var s = Object.assign({ ax: ax, az: az, bx: bx, bz: bz, cb: cb, enabled: true }, opts || {});
    this.sensors.push(s); return s;
  };
  World.prototype.addFlipper = function (f) { this.flippers.push(f); return f; };

  function Flipper(px, pz, len, rest, up, side) {
    this.px = px; this.pz = pz; this.len = len;
    this.r0 = 0.23; this.r1 = 0.11;
    this.rest = rest; this.up = up; this.angle = rest; this.omega = 0;
    this.pressed = false; this.side = side;
    this.upSpeed = 26; this.downSpeed = 15;
    this.e = 0.5; this.kind = 'flipper'; this.last = -1;
  }
  Flipper.prototype.update = function (dt) {
    var target = this.pressed ? this.up : this.rest;
    var sp = this.pressed ? this.upSpeed : this.downSpeed;
    var d = target - this.angle, step = sp * dt, old = this.angle;
    if (Math.abs(d) <= step) this.angle = target; else this.angle += Math.sign(d) * step;
    this.omega = (this.angle - old) / dt;
  };
  Flipper.prototype.tip = function () {
    return { x: this.px + Math.cos(this.angle) * this.len, z: this.pz + Math.sin(this.angle) * this.len };
  };
  PB.Flipper = Flipper;

  function closestOnSeg(px, pz, ax, az, bx, bz) {
    var dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz;
    var t = L2 > 0 ? ((px - ax) * dx + (pz - az) * dz) / L2 : 0;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    return { x: ax + dx * t, z: az + dz * t, t: t };
  }
  PB.closestOnSeg = closestOnSeg;

  World.prototype.resolve = function (sh, nx, nz, pen, cx, cz, svx, svz) {
    var b = this.ball;
    b.x += nx * pen; b.z += nz * pen;
    svx = svx || 0; svz = svz || 0;
    var rvx = b.vx - svx, rvz = b.vz - svz;
    var vn = rvx * nx + rvz * nz;
    if (vn >= 0) return false;
    var inVx = b.vx, inVz = b.vz;
    var tx = rvx - vn * nx, tz = rvz - vn * nz;
    var impact = -vn;
    var fr = impact > 0.6 ? 1 - (sh.friction || 0) : 1;     // frecarea contează doar la lovituri, nu la rostogolire
    var vnOut = impact > 0.35 ? -sh.e * vn : 0;               // contact de repaus: fără săritură
    if (sh.kick && sh.enabled && impact > 0.9) vnOut = Math.max(vnOut + sh.kick * 0.35, sh.kick);
    b.vx = tx * fr + vnOut * nx + svx;
    b.vz = tz * fr + vnOut * nz + svz;
    // limită de viteză (siguranță)
    var sp = Math.hypot(b.vx, b.vz), MAX = 34;
    if (sp > MAX) { b.vx *= MAX / sp; b.vz *= MAX / sp; }
    var speedIn = Math.hypot(inVx, inVz);
    if (this.onHit && -vn > 0.8 && this.time - (sh.last || -1) > 0.09) {
      sh.last = this.time;
      var speedOut = Math.hypot(b.vx, b.vz);
      var aIn = Math.acos(Math.max(-1, Math.min(1, -(inVx * nx + inVz * nz) / (speedIn || 1))));
      var aOut = Math.acos(Math.max(-1, Math.min(1, (b.vx * nx + b.vz * nz) / (speedOut || 1))));
      this.onHit({
        shape: sh, kind: sh.kind, x: cx, z: cz, nx: nx, nz: nz,
        vIn: speedIn, vOut: speedOut, angleIn: aIn, angleOut: aOut,
        energy: speedIn > 0 ? (speedOut * speedOut) / (speedIn * speedIn) : 1,
        impact: -vn, inV: { x: inVx, z: inVz }, outV: { x: b.vx, z: b.vz }
      });
    }
    return true;
  };

  World.prototype.collide = function () {
    var b = this.ball, R = b.r, i, s;
    for (i = 0; i < this.shapes.length; i++) {
      s = this.shapes[i];
      if (!s.enabled || s.ghost || s.rayOnly) continue;
      if (s.type === 'circle') {
        var dx = b.x - s.x, dz = b.z - s.z, d = Math.hypot(dx, dz), rr = s.r + R;
        if (d < rr && d > 1e-6) {
          var nx = dx / d, nz = dz / d;
          this.resolve(s, nx, nz, rr - d, s.x + nx * s.r, s.z + nz * s.r);
        }
      } else {
        var c = closestOnSeg(b.x, b.z, s.ax, s.az, s.bx, s.bz);
        var ex = b.x - c.x, ez = b.z - c.z, dd = Math.hypot(ex, ez), r2 = s.r + R;
        if (dd < r2 && dd > 1e-6) {
          var mx = ex / dd, mz = ez / dd;
          if (s.oneWay) {
            if (mx * s.oneWay.x + mz * s.oneWay.z < 0) continue;
            if (b.vx * s.oneWay.x + b.vz * s.oneWay.z > 0) continue;
          }
          this.resolve(s, mx, mz, r2 - dd, c.x + mx * s.r, c.z + mz * s.r);
        }
      }
    }
    for (i = 0; i < this.flippers.length; i++) {
      var f = this.flippers[i], tp = f.tip();
      var q = closestOnSeg(b.x, b.z, f.px, f.pz, tp.x, tp.z);
      var fr = f.r0 + (f.r1 - f.r0) * q.t;
      var fx = b.x - q.x, fz = b.z - q.z, fd = Math.hypot(fx, fz);
      if (fd < fr + R && fd > 1e-6) {
        var ux = fx / fd, uz = fz / fd;
        var svx = -f.omega * (q.z - f.pz), svz = f.omega * (q.x - f.px);
        this.resolve(f, ux, uz, fr + R - fd, q.x + ux * fr, q.z + uz * fr, svx, svz);
      }
    }
  };

  World.prototype.checkSensors = function (ox, oz) {
    var b = this.ball;
    for (var i = 0; i < this.sensors.length; i++) {
      var s = this.sensors[i]; if (!s.enabled) continue;
      var dx = s.bx - s.ax, dz = s.bz - s.az;
      var c0 = dx * (oz - s.az) - dz * (ox - s.ax);
      var c1 = dx * (b.z - s.az) - dz * (b.x - s.ax);
      if ((c0 > 0) !== (c1 > 0)) {
        var L2 = dx * dx + dz * dz, t = ((b.x - s.ax) * dx + (b.z - s.az) * dz) / L2;
        if (t >= -0.05 && t <= 1.05) s.cb(c1 > 0 ? 1 : -1, s);
      }
    }
  };

  /* pas fix: dt mic (sub-pași) */
  World.prototype.step = function (dt) {
    this.time += dt;
    for (var i = 0; i < this.flippers.length; i++) this.flippers[i].update(dt);
    var b = this.ball;
    if (!b.active || b.mode !== 'table') return;
    var ox = b.x, oz = b.z;
    b.vz += this.g * dt;
    var damp = 1 - this.rollFriction * dt;
    b.vx *= damp; b.vz *= damp;
    b.x += b.vx * dt; b.z += b.vz * dt;
    this.collide();
    this.checkSensors(ox, oz);
  };

  /* Raza de test: drumul ideal al bilei (fără gravitație), cu ricoșeuri. Întoarce punctele și loviturile. */
  World.prototype.traceRay = function (x, z, dx, dz, maxBounces, maxLen) {
    var R = this.ball.r, pts = [{ x: x, z: z }], hits = [], energy = 1, travelled = 0, lastShape = null;
    var L = Math.hypot(dx, dz); dx /= L; dz /= L;
    var self = this;
    function rayCircle(cx, cz, r) {
      var fx = x - cx, fz = z - cz, b = fx * dx + fz * dz, c = fx * fx + fz * fz - r * r, disc = b * b - c;
      if (disc < 0) return Infinity;
      var t = -b - Math.sqrt(disc);
      return t > 1e-4 ? t : Infinity;
    }
    function raySeg(ax, az, bx, bz) { // linie
      var ex = bx - ax, ez = bz - az, den = dx * ez - dz * ex;
      if (Math.abs(den) < 1e-9) return Infinity;
      var t = ((ax - x) * ez - (az - z) * ex) / den, u = ((ax - x) * dz - (az - z) * dx) / den;
      return (t > 1e-4 && u >= 0 && u <= 1) ? t : Infinity;
    }
    for (var k = 0; k <= (maxBounces || 6); k++) {
      var best = Infinity, bn = null, bs = null;
      for (var i = 0; i < this.shapes.length; i++) {
        var s = this.shapes[i]; if (!s.enabled || s.ghost || s.noRay) continue;
        if (s.type === 'circle') {
          var t = rayCircle(s.x, s.z, s.r + R);
          if (t < best) { var hx = x + dx * t, hz = z + dz * t, d = Math.hypot(hx - s.x, hz - s.z); best = t; bn = { x: (hx - s.x) / d, z: (hz - s.z) / d }; bs = s; }
        } else {
          var rr = s.r + R, sx = s.bx - s.ax, sz = s.bz - s.az, sl = Math.hypot(sx, sz), nx = -sz / sl, nz = sx / sl;
          for (var sg = -1; sg <= 1; sg += 2) {
            var t2 = raySeg(s.ax + nx * rr * sg, s.az + nz * rr * sg, s.bx + nx * rr * sg, s.bz + nz * rr * sg);
            if (t2 < best) {
              var n = { x: nx * sg, z: nz * sg };
              if (n.x * dx + n.z * dz < 0) {
                if (s.oneWay && (n.x * s.oneWay.x + n.z * s.oneWay.z < 0)) continue;
                best = t2; bn = n; bs = s;
              }
            }
          }
          var ends = [[s.ax, s.az], [s.bx, s.bz]];
          for (var e = 0; e < 2; e++) {
            var t3 = rayCircle(ends[e][0], ends[e][1], rr);
            if (t3 < best) { var px = x + dx * t3, pz = z + dz * t3, dd = Math.hypot(px - ends[e][0], pz - ends[e][1]); best = t3; bn = { x: (px - ends[e][0]) / dd, z: (pz - ends[e][1]) / dd }; bs = s; }
          }
        }
      }
      // paletele, în poziția de repaus
      for (var fi = 0; fi < this.flippers.length; fi++) {
        var f = this.flippers[fi], tp = f.tip();
        var fakeS = { ax: f.px, az: f.pz, bx: tp.x, bz: tp.z }, rr2 = (f.r0 + f.r1) / 2 + R;
        var fsx = fakeS.bx - fakeS.ax, fsz = fakeS.bz - fakeS.az, fsl = Math.hypot(fsx, fsz), fnx = -fsz / fsl, fnz = fsx / fsl;
        for (var sg2 = -1; sg2 <= 1; sg2 += 2) {
          var t4 = raySeg(fakeS.ax + fnx * rr2 * sg2, fakeS.az + fnz * rr2 * sg2, fakeS.bx + fnx * rr2 * sg2, fakeS.bz + fnz * rr2 * sg2);
          if (t4 < best && (fnx * sg2 * dx + fnz * sg2 * dz) < 0) { best = t4; bn = { x: fnx * sg2, z: fnz * sg2 }; bs = f; }
        }
      }
      var remain = (maxLen || 60) - travelled;
      if (best === Infinity || best > remain) { pts.push({ x: x + dx * Math.min(remain, 30), z: z + dz * Math.min(remain, 30) }); break; }
      x += dx * best; z += dz * best; travelled += best;
      pts.push({ x: x, z: z });
      var dot = dx * bn.x + dz * bn.z;
      var aIn = Math.acos(Math.min(1, Math.abs(dot)));
      var ndx = dx - 2 * dot * bn.x, ndz = dz - 2 * dot * bn.z;
      var e2 = bs.kind === 'ramp' ? 1 : bs.kick ? 1.6 : bs.e * bs.e;   // tampoanele adaugă energie
      if (bs.kind === 'flipper') e2 = bs.e * bs.e;
      energy *= e2;
      hits.push({ x: x, z: z, nx: bn.x, nz: bn.z, angle: aIn, kind: bs.kind, energy: energy, step: e2, shape: bs });
      dx = ndx; dz = ndz; lastShape = bs;
      if (bs.kind === 'drain' || bs.kind === 'target' || bs.kind === 'ramp') break;
    }
    return { pts: pts, hits: hits };
  };

  PB.World = World;
})(window.PB);
