/* Desenul terenului (playfield) și al capacelor, pentru fiecare temă. Coordonate masă: x ∈ [-7.75, 7.75], z ∈ [-4.45, 4.5]. */
(function (PB) {
  'use strict';
  var A = PB.Art = {};
  var X0 = -7.75, X1 = 7.75, Z0 = -4.45, Z1 = 4.5;
  A.bounds = { X0: X0, X1: X1, Z0: Z0, Z1: Z1 };
  var W = 2048, H = Math.round(W * (Z1 - Z0) / (X1 - X0));
  function U(x) { return (x - X0) / (X1 - X0) * W; }
  function V(z) { return (z - Z0) / (Z1 - Z0) * H; }
  function S(d) { return d / (X1 - X0) * W; }
  A.U = U; A.V = V; A.S = S;

  function star(g, x, y, r1, r2, n, rot) {
    g.beginPath();
    for (var i = 0; i < n * 2; i++) {
      var a = rot + i * Math.PI / n, r = i % 2 ? r2 : r1;
      g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    g.closePath();
  }
  A.star = star;

  function grain(g, alpha, seed) {
    var R = PB.E.rnd(seed || 9);
    g.save(); g.globalAlpha = alpha;
    for (var i = 0; i < 260; i++) {
      var y = R() * H, amp = 3 + R() * 9, f = 0.002 + R() * 0.006;
      g.strokeStyle = R() > 0.5 ? '#000' : '#fff'; g.lineWidth = 0.5 + R() * 2;
      g.beginPath();
      for (var x = 0; x <= W; x += 16) g.lineTo(x, y + Math.sin(x * f + i) * amp);
      g.stroke();
    }
    g.restore();
  }

  function vignette(g) {
    var gr = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.62);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.55)');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  }

  function ring(g, x, y, r, w, col) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke(); }
  function ticks(g, x, y, r, len, n, col, w) {
    g.strokeStyle = col; g.lineWidth = w || 1.5;
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2, l = (i % 5 === 0) ? len * 1.8 : len;
      g.beginPath(); g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.lineTo(x + Math.cos(a) * (r - l), y + Math.sin(a) * (r - l)); g.stroke();
    }
  }

  function drawAstrolab(g, T) {
    var bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#101c33'); bg.addColorStop(1, T.bg);
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    grain(g, 0.05, 4);
    var R = PB.E.rnd(21);
    // constelații
    g.fillStyle = T.line; g.strokeStyle = T.line2; g.lineWidth = 1.2;
    for (var c = 0; c < 9; c++) {
      var cx = R() * W, cy = R() * H, pts = [];
      for (var k = 0; k < 4 + Math.floor(R() * 3); k++) pts.push([cx + (R() - 0.5) * 260, cy + (R() - 0.5) * 180]);
      g.globalAlpha = 0.5; g.beginPath(); pts.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.stroke();
      g.globalAlpha = 0.9; pts.forEach(function (p) { star(g, p[0], p[1], 7, 2.5, 4, 0); g.fill(); });
    }
    g.globalAlpha = 1;
    for (var s = 0; s < 260; s++) { g.globalAlpha = 0.2 + R() * 0.6; g.fillRect(R() * W, R() * H, 2, 2); }
    g.globalAlpha = 1;
    // marele astrolab din centru
    var x = U(0.2), y = V(-0.55), r = S(2.55);
    ring(g, x, y, r, 6, T.line); ring(g, x, y, r * 0.93, 2, T.line); ticks(g, x, y, r * 0.93, 12, 120, T.line, 1.4);
    ring(g, x, y, r * 0.78, 3, T.line); ring(g, x, y, r * 0.55, 2, T.line2); ring(g, x, y, r * 0.3, 2, T.line2);
    g.save(); g.translate(x, y); g.rotate(-0.5); g.strokeStyle = T.line; g.lineWidth = S(0.09);
    g.beginPath(); g.ellipse(0, 0, r * 0.82, r * 0.45, 0, 0, Math.PI * 2); g.stroke();
    g.lineWidth = 2; g.beginPath(); g.ellipse(0, 0, r * 0.82 - S(0.06), r * 0.45 - S(0.06), 0, 0, Math.PI * 2); g.stroke();
    // diviziunile zodiacului pe elipsă
    for (var zi = 0; zi < 48; zi++) { var a = zi / 48 * Math.PI * 2; g.beginPath(); g.moveTo(Math.cos(a) * r * 0.79, Math.sin(a) * r * 0.42); g.lineTo(Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.48); g.stroke(); }
    g.restore();
    g.strokeStyle = T.line; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x - r * 1.12, y); g.lineTo(x + r * 1.12, y); g.moveTo(x, y - r * 1.12); g.lineTo(x, y + r * 1.12); g.stroke();
    g.fillStyle = T.line; star(g, x, y, r * 0.42, r * 0.07, 8, -Math.PI / 2); g.fill();
    g.fillStyle = '#0d1729'; star(g, x, y, r * 0.2, r * 0.05, 8, -Math.PI / 2 + Math.PI / 8); g.fill();
    // alidada
    g.save(); g.translate(x, y); g.rotate(0.62); g.fillStyle = T.line; g.globalAlpha = 0.9;
    g.fillRect(-r * 0.95, -S(0.08), r * 1.9, S(0.16)); g.globalAlpha = 1; g.restore();
    g.fillStyle = T.line; g.beginPath(); g.arc(x, y, S(0.12), 0, 7); g.fill();
    // fazele lunii, sus
    for (var m = 0; m < 7; m++) {
      var mx = U(-2.1 + m * 0.72), my = V(-3.95), mr = S(0.22 + (3 - Math.abs(3 - m)) * 0.025);
      var mg = g.createRadialGradient(mx - mr * 0.3, my - mr * 0.3, 2, mx, my, mr);
      mg.addColorStop(0, '#f2ead6'); mg.addColorStop(1, '#a89c80');
      g.fillStyle = mg; g.beginPath(); g.arc(mx, my, mr, 0, 7); g.fill();
      var ph = (m - 3) / 3;
      if (m !== 3) { g.fillStyle = 'rgba(13,23,41,0.92)'; g.beginPath(); g.ellipse(mx + ph * mr * 1.1, my, mr * (1 - Math.abs(ph) * 0.35), mr * 1.02, 0, 0, 7); g.fill(); }
    }
    // sextant (stânga) și glob (dreapta), desen cu linii
    g.strokeStyle = T.line; g.lineWidth = 2.2;
    var sx = U(-4.6), sy = V(0.85), sr = S(1.0);
    g.beginPath(); g.moveTo(sx, sy - sr); g.lineTo(sx - sr * 0.55, sy + sr * 0.2); g.moveTo(sx, sy - sr); g.lineTo(sx + sr * 0.55, sy + sr * 0.2); g.stroke();
    g.beginPath(); g.arc(sx, sy - sr, sr * 1.2, Math.PI * 0.38, Math.PI * 0.62); g.stroke();
    ticks(g, sx, sy - sr, sr * 1.2, 8, 60, T.line, 1); g.beginPath(); g.moveTo(sx, sy - sr); g.lineTo(sx + sr * 0.25, sy + sr * 0.15); g.stroke();
    g.strokeRect(sx + sr * 0.15, sy - sr * 0.35, sr * 0.5, sr * 0.14);
    var gx = U(4.4), gy = V(0.55), gr2 = S(0.75);
    ring(g, gx, gy, gr2, 2.2, T.line);
    for (var lo = -2; lo <= 2; lo++) { g.beginPath(); g.ellipse(gx, gy, Math.abs(lo) * gr2 / 2.6 + 1, gr2, 0, 0, 7); g.stroke(); }
    for (var la = -2; la <= 2; la++) { g.beginPath(); g.moveTo(gx - gr2 * Math.cos(la * 0.5), gy + la * gr2 * 0.4); g.lineTo(gx + gr2 * Math.cos(la * 0.5), gy + la * gr2 * 0.4); g.stroke(); }
    g.beginPath(); g.arc(gx, gy, gr2 * 1.15, Math.PI * 0.6, Math.PI * 2.4); g.stroke();
    g.beginPath(); g.moveTo(gx, gy + gr2 * 1.15); g.lineTo(gx, gy + gr2 * 1.5); g.moveTo(gx - gr2 * 0.5, gy + gr2 * 1.55); g.lineTo(gx + gr2 * 0.5, gy + gr2 * 1.55); g.stroke();
    // nori
    g.globalAlpha = 0.35; g.lineWidth = 1.6;
    [[-3.3, 1.6], [5.6, 1.4], [5.2, -0.9]].forEach(function (p) {
      var cx = U(p[0]), cy = V(p[1]); g.beginPath();
      g.arc(cx, cy, S(0.25), Math.PI, 0); g.arc(cx + S(0.32), cy - S(0.05), S(0.3), Math.PI, 0); g.arc(cx + S(0.65), cy, S(0.22), Math.PI, 0); g.stroke();
    });
    g.globalAlpha = 1;
    // cercuri decorative în colțuri
    ring(g, U(-7.2), V(4.0), S(1.4), 1.5, T.line2); ring(g, U(7.2), V(4.0), S(1.4), 1.5, T.line2);
    ring(g, U(-4.6), V(-2.6), S(1.95), 1.5, T.line2);
    vignette(g);
  }

  function drawSonar(g, T) {
    g.fillStyle = T.bg; g.fillRect(0, 0, W, H);
    grain(g, 0.06, 12);
    // curbe de nivel ale fundului mării
    var R = PB.E.rnd(5);
    g.strokeStyle = T.line; g.lineWidth = 1.5;
    for (var k = 0; k < 26; k++) {
      var y0 = R() * H, a = 20 + R() * 60, f = 0.002 + R() * 0.004, ph = R() * 6;
      g.globalAlpha = 0.18 + R() * 0.25; g.beginPath();
      for (var x = 0; x <= W; x += 10) g.lineTo(x, y0 + Math.sin(x * f + ph) * a + Math.sin(x * f * 2.7 + ph) * a * 0.3);
      g.stroke();
    }
    g.globalAlpha = 1;
    // ecranul sonarului
    var x = U(0), y = V(-0.7), r = S(2.4);
    var sg = g.createRadialGradient(x, y, 0, x, y, r); sg.addColorStop(0, '#0c3e3c'); sg.addColorStop(1, '#082b2b');
    g.fillStyle = sg; g.beginPath(); g.ellipse(x, y, r * 1.08, r, 0, 0, 7); g.fill();
    g.strokeStyle = T.line; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, r * 1.08, r, 0, 0, 7); g.stroke();
    for (var i = 1; i <= 5; i++) { g.lineWidth = 1.4; g.beginPath(); g.ellipse(x, y, r * 1.08 * i / 6, r * i / 6, 0, 0, 7); g.stroke(); }
    g.beginPath(); g.moveTo(x - r * 1.1, y); g.lineTo(x + r * 1.1, y); g.moveTo(x, y - r); g.lineTo(x, y + r); g.stroke();
    g.save(); g.translate(x, y); g.scale(1.08, 1); ticks(g, 0, 0, r, 10, 120, T.line, 1.2); g.restore();
    // ecouri pe ecran
    g.fillStyle = '#7fe3c9'; g.globalAlpha = 0.6;
    for (var e = 0; e < 70; e++) { var aa = R() * 6.28, rr = r * (0.3 + R() * 0.6); g.fillRect(x + Math.cos(aa) * rr * 1.08, y + Math.sin(aa) * rr, 3, 3); }
    g.globalAlpha = 1;
    // submarinul (desen cu linii)
    var sx = U(0.3), sy = V(2.0), L = S(2.0);
    g.strokeStyle = T.line; g.lineWidth = 2.2;
    g.beginPath(); g.ellipse(sx, sy, L * 0.55, L * 0.17, 0, 0, 7); g.stroke();
    for (var b = -4; b <= 4; b++) { g.beginPath(); g.moveTo(sx + b * L * 0.1, sy - L * 0.16); g.lineTo(sx + b * L * 0.1, sy + L * 0.16); g.stroke(); }
    g.strokeRect(sx - L * 0.12, sy - L * 0.32, L * 0.24, L * 0.16);
    g.beginPath(); g.moveTo(sx - L * 0.05, sy - L * 0.32); g.lineTo(sx - L * 0.05, sy - L * 0.45); g.stroke();
    for (var w = 0; w < 3; w++) { g.beginPath(); g.arc(sx - L * 0.5 + w * L * 0.04, sy - L * 0.02, L * 0.035, 0, 7); g.stroke(); }
    g.beginPath(); g.moveTo(sx - L * 0.35, sy + L * 0.15); g.lineTo(sx - L * 0.5, sy + L * 0.35); g.lineTo(sx - L * 0.6, sy + L * 0.32);
    g.moveTo(sx - L * 0.2, sy + L * 0.16); g.lineTo(sx - L * 0.28, sy + L * 0.38); g.lineTo(sx - L * 0.38, sy + L * 0.37); g.stroke();
    // vulcanul submarin
    var vx = U(-3.0), vy = V(1.9);
    g.beginPath(); g.moveTo(vx - S(1.0), vy + S(0.5));
    [-0.7, -0.45, -0.2, 0.05, 0.3, 0.55].forEach(function (d, i) { g.lineTo(vx + S(d), vy - S(i % 2 ? 0.9 : 0.4)); });
    g.lineTo(vx + S(0.9), vy + S(0.5)); g.stroke();
    g.globalAlpha = 0.4; for (var p = 0; p < 6; p++) { g.beginPath(); g.arc(vx - S(0.2) + Math.sin(p) * 10, vy - S(1.1) - p * 16, 10 + p * 4, 0, 7); g.stroke(); }
    g.globalAlpha = 1;
    // cercuri în jurul tampoanelor
    ring(g, U(-4.6), V(-2.6), S(1.9), 1.5, T.line); ring(g, U(-4.6), V(-2.6), S(2.05), 1, T.line2);
    vignette(g);
  }

  function drawRaliu(g, T) {
    g.fillStyle = T.bg; g.fillRect(0, 0, W, H);
    grain(g, 0.04, 2);
    var R = PB.E.rnd(17);
    for (var i = 0; i < 5000; i++) { g.fillStyle = R() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.05)'; g.fillRect(R() * W, R() * H, 2, 2); }
    function stripe(pts, w, col) {
      g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'butt'; g.beginPath();
      g.moveTo(U(pts[0][0]), V(pts[0][1]));
      for (var k = 1; k < pts.length; k += 3) g.bezierCurveTo(U(pts[k][0]), V(pts[k][1]), U(pts[k + 1][0]), V(pts[k + 1][1]), U(pts[k + 2][0]), V(pts[k + 2][1]));
      g.stroke();
    }
    var mainS = [[1.6, -4.5], [-0.8, -2.0], [-1.6, -0.2], [-0.4, 1.4], [0.6, 2.6], [0.6, 3.6], [0.0, 4.6]];
    stripe(mainS, S(0.45), T.line2);
    stripe(mainS.map(function (p) { return [p[0] + 0.42, p[1]]; }), S(0.38), T.line);
    // dunga ondulată de sus
    var top = [[-3.2, -3.6], [-2.6, -4.6], [-2.0, -4.6], [-1.6, -3.7], [-1.2, -2.9], [-0.6, -4.6], [0, -4.0], [0.5, -3.3], [1.1, -4.6], [1.6, -3.9]];
    stripe(top, S(0.16), T.line2); stripe(top.map(function (p) { return [p[0], p[1] + 0.2]; }), S(0.14), T.line);
    // marginile
    stripe([[-7.7, -2.6], [-6.6, -1.0], [-6.6, 0.5], [-7.0, 2.2]], S(0.22), T.line);
    stripe([[6.9, -1.6], [6.0, 0], [6.4, 1.5], [6.9, 2.6]], S(0.22), T.line);
    // steag în carouri lângă rampă
    var fx = U(4.1), fy = V(-3.0), q = S(0.12);
    for (var a = 0; a < 2; a++) for (var b = 0; b < 8; b++) { g.fillStyle = (a + b) % 2 ? '#111' : '#eee'; g.fillRect(fx + a * q, fy + b * q, q, q); }
    vignette(g);
  }

  var cache = {};
  A.playfield = function (themeId) {
    if (cache[themeId]) return cache[themeId];
    var T = PB.THEMES[themeId];
    var tex = PB.E.canvasTex(W, H, function (g) {
      if (themeId === 'sonar') drawSonar(g, T); else if (themeId === 'raliu') drawRaliu(g, T); else drawAstrolab(g, T);
      // locașurile luminilor (inserturi) – cercuri mai închise
    });
    tex.__keep = true;
    cache[themeId] = tex;
    return tex;
  };

  /* capacul tamponului */
  A.cap = function (themeId) {
    var k = 'cap' + themeId; if (cache[k]) return cache[k];
    var T = PB.THEMES[themeId];
    cache[k] = PB.E.canvasTex(256, 256, function (g, w, h) {
      var c = w / 2;
      var gr = g.createRadialGradient(c - 30, c - 30, 10, c, c, c);
      gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.25, T.cap); gr.addColorStop(1, T.cap);
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = T.capArt; g.fillStyle = T.capArt;
      if (themeId === 'sonar') { // manometru
        ring(g, c, c, c * 0.85, 6, T.capArt); ticks(g, c, c, c * 0.8, 10, 40, T.capArt, 2);
        g.font = 'bold 22px serif'; g.textAlign = 'center';
        for (var i = 0; i <= 8; i++) { var a = Math.PI * 0.75 + i / 8 * Math.PI * 1.5; g.fillText(String(i * 10), c + Math.cos(a) * c * 0.55, c + Math.sin(a) * c * 0.55 + 8); }
        g.lineWidth = 6; g.beginPath(); g.moveTo(c, c); g.lineTo(c + c * 0.6, c - c * 0.35); g.stroke();
        g.beginPath(); g.arc(c, c, 12, 0, 7); g.fill();
      } else if (themeId === 'raliu') { // jantă cu spițe
        ring(g, c, c, c * 0.88, 10, T.capArt);
        g.lineWidth = 12; for (var s = 0; s < 10; s++) { var b = s / 10 * Math.PI * 2; g.beginPath(); g.moveTo(c + Math.cos(b) * 26, c + Math.sin(b) * 26); g.lineTo(c + Math.cos(b) * c * 0.84, c + Math.sin(b) * c * 0.84); g.stroke(); }
        g.beginPath(); g.arc(c, c, 26, 0, 7); g.fill();
      } else { // roza vânturilor
        ring(g, c, c, c * 0.9, 4, T.capArt); ring(g, c, c, c * 0.78, 2, T.capArt);
        star(g, c, c, c * 0.85, c * 0.12, 4, -Math.PI / 2); g.fill();
        star(g, c, c, c * 0.55, c * 0.1, 4, -Math.PI / 4); g.fill();
        g.fillStyle = T.cap; g.beginPath(); g.arc(c, c, 10, 0, 7); g.fill();
      }
    });
    return cache[k];
  };

  /* fața țintelor */
  A.targetFace = function (themeId) {
    var k = 'tf' + themeId; if (cache[k]) return cache[k];
    var T = PB.THEMES[themeId];
    cache[k] = PB.E.canvasTex(256, 140, function (g, w, h) {
      g.fillStyle = T.target; g.fillRect(0, 0, w, h);
      g.strokeStyle = T.targetArt; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16);
      g.fillStyle = T.targetArt;
      if (themeId === 'raliu') { g.beginPath(); g.moveTo(10, h - 10); g.lineTo(w * 0.55, 10); g.lineTo(w * 0.8, 10); g.lineTo(w * 0.25, h - 10); g.fill(); }
      else if (themeId === 'sonar') { ring(g, w / 2, h / 2, 40, 8, T.targetArt); ring(g, w / 2, h / 2, 18, 8, T.targetArt); }
      else { star(g, w / 2, h / 2, 48, 9, 4, -Math.PI / 2); g.fill(); }
    });
    return cache[k];
  };

  /* emblema de pe praștii */
  A.emblem = function (themeId) {
    var k = 'em' + themeId; if (cache[k]) return cache[k];
    var T = PB.THEMES[themeId];
    cache[k] = PB.E.canvasTex(256, 256, function (g, w, h) {
      var c = w / 2;
      var bgr = g.createRadialGradient(c, c * 1.2, 10, c, c, w * 0.75);
      bgr.addColorStop(0, themeId === 'raliu' ? '#f3e9d6' : '#5a3412'); bgr.addColorStop(1, themeId === 'raliu' ? '#c9bba0' : '#1a0e05');
      g.fillStyle = bgr; g.fillRect(0, 0, w, h);
      if (themeId === 'raliu') {
        g.fillStyle = T.line; g.beginPath(); g.moveTo(40, 200); g.lineTo(200, 60); g.lineTo(200, 200); g.closePath(); g.fill();
        g.fillStyle = T.line2; g.beginPath(); g.moveTo(90, 190); g.lineTo(185, 105); g.lineTo(185, 190); g.closePath(); g.fill();
      } else {
        var gr = g.createRadialGradient(c, c, 4, c, c, 110); gr.addColorStop(0, '#fff3c4'); gr.addColorStop(0.4, '#ffb347'); gr.addColorStop(1, 'rgba(255,140,40,0)');
        g.fillStyle = gr; g.beginPath(); g.arc(c, c, 110, 0, 7); g.fill();
        g.strokeStyle = '#ffe2a0'; g.lineWidth = 3;
        for (var i = 0; i < 24; i++) { var a = i / 24 * Math.PI * 2, r2 = i % 2 ? 70 : 100; g.beginPath(); g.moveTo(c + Math.cos(a) * 28, c + Math.sin(a) * 28); g.lineTo(c + Math.cos(a) * r2, c + Math.sin(a) * r2); g.stroke(); }
        if (themeId === 'astrolab') { g.fillStyle = '#c99a4a'; g.beginPath(); g.arc(c, c, 30, 0, 7); g.fill(); g.fillStyle = '#5a3a14'; g.beginPath(); g.arc(c - 10, c - 5, 4, 0, 7); g.arc(c + 10, c - 5, 4, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = '#5a3a14'; g.beginPath(); g.arc(c, c + 4, 12, 0.2, Math.PI - 0.2); g.stroke(); }
      }
    });
    return cache[k];
  };
})(window.PB);
