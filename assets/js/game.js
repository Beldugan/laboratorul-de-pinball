/* Jocul de pinball: tastatură, scor, 3 bile, analiza fiecărei lovituri (unghiuri, viteze, energie). */
(function (PB) {
  'use strict';
  var E = PB.E;
  var STEP = 1 / 480;
  var VSCALE = 0.12;            // unități/s → m/s afișați

  PB.addStrings({
    ro: {
      gScore: 'SCOR', gBall: 'BILA', gBest: 'RECORD', gPower: 'ARC',
      gKeys: '<b>←</b> paleta stângă · <b>→</b> paleta dreaptă · ține <b>Spațiu</b> și dă drumul = lansezi · <b>A</b> analiză · <b>S</b> încetinitor · <b>P</b> pauză · <b>N</b> joc nou',
      gReady: 'Ține apăsat SPAȚIU ca să tragi arcul, apoi dă-i drumul!',
      gPaused: 'PAUZĂ – apasă P',
      gOver: 'SFÂRȘITUL JOCULUI', gOverSub: 'Scor: {s} · apasă N pentru un joc nou',
      gRamp: 'RAMPA! +5000', gRampFail: 'Prea încet pentru rampă…',
      gAllTargets: 'TOATE ȚINTELE! +2500', gSaved: 'BILĂ SALVATĂ!', gBallN: 'BILA {n}', gNewBest: 'RECORD NOU!',
      gAnalysis: 'Analiza loviturilor', gAnaOn: 'Analiză: pornită (A)', gAnaOff: 'Analiză: oprită (A)',
      gSlow: 'Încetinitor (S)', gTable: 'Masa:',
      gLast: 'Ultima lovitură',
      gColWhat: 'Ce a lovit', gColIn: 'Impact', gColOut: 'Ricoșeu', gColV: 'Viteză (m/s)', gColE: 'Energie',
      gHint: 'Unghiurile se măsoară față de <b>normală</b> – linia perpendiculară pe suprafață în punctul de contact. Energia păstrată = (viteza după ÷ viteza înainte)².',
      gEnergyMore: 'a primit energie', gEnergyLess: 'a pierdut {p}%',
      gWhyAngle: 'Ricoșeul iese puțin mai „culcat” decât impactul: peretele frânează mai mult partea din viteză care intră în el decât cea care alunecă pe lângă.',
      k_wall: 'perete', k_guide: 'ghidaj', k_bumper: 'tampon', k_sling: 'praștie', k_rubber: 'cauciuc', k_flipper: 'paletă', k_target: 'țintă',
      k_post: 'stâlp', k_deflector: 'deflector', k_gate: 'poartă', k_plunger: 'arc',
      gSave: 'Salvare bilă (8 s)', gSaveOn: 'Salvarea bilei: pornită'
    },
    en: {
      gScore: 'SCORE', gBall: 'BALL', gBest: 'BEST', gPower: 'SPRING',
      gKeys: '<b>←</b> left flipper · <b>→</b> right flipper · hold <b>Space</b> and release = launch · <b>A</b> analysis · <b>S</b> slow motion · <b>P</b> pause · <b>N</b> new game',
      gReady: 'Hold SPACE to pull the spring, then let go!',
      gPaused: 'PAUSED – press P',
      gOver: 'GAME OVER', gOverSub: 'Score: {s} · press N for a new game',
      gRamp: 'RAMP! +5000', gRampFail: 'Too slow for the ramp…',
      gAllTargets: 'ALL TARGETS! +2500', gSaved: 'BALL SAVED!', gBallN: 'BALL {n}', gNewBest: 'NEW BEST!',
      gAnalysis: 'Hit analysis', gAnaOn: 'Analysis: on (A)', gAnaOff: 'Analysis: off (A)',
      gSlow: 'Slow motion (S)', gTable: 'Table:',
      gLast: 'Last hit',
      gColWhat: 'What it hit', gColIn: 'Impact', gColOut: 'Bounce', gColV: 'Speed (m/s)', gColE: 'Energy',
      gHint: 'Angles are measured from the <b>normal</b> – the line at right angles to the surface at the contact point. Energy kept = (speed after ÷ speed before)².',
      gEnergyMore: 'gained energy', gEnergyLess: 'lost {p}%',
      gWhyAngle: 'The bounce comes out a little "flatter" than the impact: the wall slows down the part of the speed going into it more than the part sliding along it.',
      k_wall: 'wall', k_guide: 'guide rail', k_bumper: 'bumper', k_sling: 'slingshot', k_rubber: 'rubber', k_flipper: 'flipper', k_target: 'target',
      k_post: 'post', k_deflector: 'deflector', k_gate: 'gate', k_plunger: 'plunger',
      gSave: 'Ball save (8 s)', gSaveOn: 'Ball save: on'
    }
  });

  var Game = PB.Game = {};

  Game.init = function (app, layout) {
    var self = this;
    this.app = app;
    this.layout = layout;
    var scene = this.scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07080b);
    var L = E.addLights(scene, { key: 1.5, kx: -22, ky: 17, kz: -4 });
    L.key.shadow.camera.near = 10; L.key.shadow.camera.far = 50;
    this.table = new PB.Table(scene, layout, layout.theme);
    this.camera = PB.tableCamera(16 / 9);
    this.world = this.table.world;
    this.acc = 0;
    this.paused = false; this.slow = false; this.analysis = true;
    this.ballSaveOn = true;
    this.hits = [];
    this.labels = [];
    this.best = 0; try { this.best = +localStorage.getItem('pb_best_' + layout.id) || 0; } catch (e) {}
    this.buildHud();
    this.world.onHit = function (h) { self.onHit(h); };
    this.table.onRampEnter = function () { self.table.enterRamp(); PB.sfx.ramp(); };
    this.table.onRampDone = function () { self.addScore(5000); self.message(PB.t('gRamp')); PB.sfx.rampDone(); self.rampCount++; self.updateRampLights(); };
    this.table.onRampFail = function () { self.message(PB.t('gRampFail'), 1.2); };
    this.keys = {};
    this.onKeyDown = function (e) { self.key(e, true); };
    this.onKeyUp = function (e) { self.key(e, false); };
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    this.newGame();
    return this;
  };

  Game.buildHud = function () {
    var hud = this.app.hud, self = this;
    var side = this.app.side;
    side.innerHTML =
      '<div class="g-top">' +
      '<div class="g-box"><span>' + PB.t('gScore') + '</span><b id="gScore">0</b></div>' +
      '<div class="g-box"><span>' + PB.t('gBall') + '</span><b id="gBall">1/3</b></div>' +
      '<div class="g-box"><span>' + PB.t('gBest') + '</span><b id="gBest">0</b></div>' +
      '</div>' +
      '<div class="g-ana" id="gAna"><h4>🔍 ' + PB.t('gAnalysis') + '</h4><div id="gLast" class="g-last"></div>' +
      '<table><thead><tr><th>' + PB.t('gColWhat') + '</th><th>' + PB.t('gColIn') + '</th><th>' + PB.t('gColOut') + '</th><th>' + PB.t('gColV') + '</th><th>' + PB.t('gColE') + '</th></tr></thead><tbody id="gRows"></tbody></table></div>';
    hud.innerHTML =
      '<div class="g-msg" id="gMsg"></div>' +
      '<div class="g-power"><span>' + PB.t('gPower') + '</span><div><i id="gPow"></i></div></div>' +
      '<div class="g-labels" id="gLabels"></div>' +
      '<div class="g-touch"><button data-k="L">◀</button><button data-k="SP">⤒</button><button data-k="R">▶</button></div>';
    var q = function (sel) { return hud.querySelector(sel) || side.querySelector(sel); };
    this.el = {
      score: q('#gScore'), ball: q('#gBall'), best: q('#gBest'),
      msg: q('#gMsg'), pow: q('#gPow'), ana: q('#gAna'),
      last: q('#gLast'), rows: q('#gRows'), labels: q('#gLabels')
    };
    this.el.best.textContent = this.best;
    hud.querySelectorAll('.g-touch button').forEach(function (b) {
      var k = b.getAttribute('data-k');
      var down = function (e) { e.preventDefault(); self.input(k, true); };
      var up = function (e) { e.preventDefault(); self.input(k, false); };
      b.addEventListener('pointerdown', down); b.addEventListener('pointerup', up); b.addEventListener('pointerleave', up);
    });
    var p = this.app.panel;
    p.innerHTML =
      '<div class="row wrap">' +
      '<label>' + PB.t('gTable') + ' <select id="gSel"></select></label>' +
      '<button class="btn" id="gNew">↻ N</button>' +
      '<button class="btn" id="gAnaBtn"></button>' +
      '<button class="btn" id="gSlowBtn">🐢 ' + PB.t('gSlow') + '</button>' +
      '<label class="chk"><input type="checkbox" id="gSaveChk" checked> ' + PB.t('gSave') + '</label>' +
      '</div>' +
      '<p class="keys">' + PB.t('gKeys') + '</p>' +
      '<p class="hint">' + PB.t('gHint') + '</p>';
    var sel = p.querySelector('#gSel');
    var opts = [['astrolab', PB.PRESETS.astrolab.name[PB.lang]], ['sonar', PB.PRESETS.sonar.name[PB.lang]]];
    if (PB.loadCustom()) opts.push(['custom', PB.lang === 'ro' ? 'Masa mea (din Atelier)' : 'My table (from the Workshop)']);
    opts.forEach(function (o) { var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; sel.appendChild(op); });
    sel.value = this.layout.id === 'custom' ? 'custom' : this.layout.id;
    sel.onchange = function () { self.app.startGame(sel.value); };
    p.querySelector('#gNew').onclick = function () { self.newGame(); };
    var ab = p.querySelector('#gAnaBtn');
    var setAna = function () { ab.textContent = '🔍 ' + (self.analysis ? PB.t('gAnaOn') : PB.t('gAnaOff')); self.el.ana.style.display = self.analysis ? '' : 'none'; };
    ab.onclick = function () { self.analysis = !self.analysis; setAna(); ab.blur(); };
    setAna(); this.setAna = setAna;
    var sb = p.querySelector('#gSlowBtn');
    sb.onclick = function () { self.slow = !self.slow; sb.classList.toggle('on', self.slow); sb.blur(); };
    this.slowBtn = sb;
    p.querySelector('#gSaveChk').onchange = function (e) { self.ballSaveOn = e.target.checked; e.target.blur(); };
  };

  Game.input = function (k, down) {
    PB.sfx.unlock();
    if (this.over && down && k !== 'N') return;
    if (k === 'L') { if (down && !this.table.flipL.pressed) PB.sfx.flipper(); this.table.flipL.pressed = down; }
    if (k === 'R') { if (down && !this.table.flipR.pressed) PB.sfx.flipper(); this.table.flipR.pressed = down; }
    if (k === 'SP') {
      if (down) this.charging = true;
      else if (this.charging) { this.charging = false; this.launch(); }
    }
  };

  Game.key = function (e, down) {
    var k = e.code;
    if (['ArrowLeft', 'ArrowRight', 'Space', 'ArrowUp', 'ArrowDown'].indexOf(k) >= 0) {
      e.preventDefault();
      var ae = document.activeElement;   // un buton sau o listă rămase selectate nu trebuie să „fure” tastele
      if (ae && ae !== document.body && /BUTTON|SELECT|INPUT/.test(ae.tagName)) ae.blur();
    }
    if (e.repeat) return;
    if (k === 'ArrowLeft' || k === 'KeyZ') this.input('L', down);
    else if (k === 'ArrowRight' || k === 'Slash' || k === 'KeyM') this.input('R', down);
    else if (k === 'Space') this.input('SP', down);
    else if (down && k === 'KeyP') { this.paused = !this.paused; this.message(this.paused ? PB.t('gPaused') : '', this.paused ? 999 : 0.01); }
    else if (down && k === 'KeyA') { this.analysis = !this.analysis; this.setAna(); }
    else if (down && k === 'KeyS') { this.slow = !this.slow; this.slowBtn.classList.toggle('on', this.slow); }
    else if (down && k === 'KeyN') this.newGame();
  };

  Game.newGame = function () {
    this.score = 0; this.ballNo = 1; this.over = false; this.rampCount = 0;
    this.table.resetTargets();
    this.el.score.textContent = '0';
    this.el.ball.textContent = '1/3';
    this.hits = []; this.renderHits();
    this.serve();
    this.updateRampLights();
  };

  Game.serve = function () {
    this.table.placeBallInLane();
    this.state = 'ready';
    this.saveT = 0;
    this.message(PB.t('gReady'), 3);
    this.el.ball.textContent = this.ballNo + '/3';
  };

  Game.launch = function () {
    var b = this.world.ball, p = this.table.plungerPull;
    this.table.plungerPull = 0;
    if (b.active && b.x > PB.TableGeom.LANE_X0 && b.z > 3.4) {
      // vârful arcului revine imediat în poziția de repaus; bila pleacă de deasupra lui (altfel ar rămâne sub el)
      var tip = this.table.plungerTip; tip.az = tip.bz = 4.3;
      b.z = Math.min(b.z, 4.3 - 0.27);
      b.vz = -(5.5 + 17 * p); b.vx = 0;
      PB.sfx.plunger(p);
      if (this.state === 'ready') { this.state = 'play'; this.saveT = this.ballSaveOn ? 8 : 0; this.message('', 0.01); }
    } else PB.sfx.plunger(0.1);
  };

  Game.addScore = function (n) {
    this.score += n;
    this.el.score.textContent = this.score.toLocaleString(PB.lang === 'ro' ? 'ro-RO' : 'en-GB');
  };

  Game.message = function (txt, dur) {
    this.el.msg.innerHTML = txt;
    this.el.msg.classList.toggle('show', !!txt);
    this.msgT = dur || 1.8;
  };

  Game.updateRampLights = function () {
    var n = this.rampCount % 4;
    this.table.rampInserts.forEach(function (o, i) { o.on = i < n ? 1 : 0; o.blink = i === n ? 7 : 0; });
  };

  Game.onHit = function (h) {
    var sh = h.shape, t = this.table;
    // sunete
    if (h.kind === 'bumper') PB.sfx.bumper();
    else if (h.kind === 'sling') PB.sfx.sling();
    else if (h.kind === 'target') PB.sfx.target();
    else if (h.kind === 'flipper') PB.sfx.flipperHit(h.impact);
    else if (h.kind === 'post' || h.kind === 'deflector' || h.kind === 'rubber') PB.sfx.rubber(h.impact);
    else PB.sfx.wall(h.impact);
    // puncte și efecte
    if (this.state === 'play' && !this.over) {
      if (sh.score && !sh.noScore) this.addScore(sh.score);
      if (h.kind === 'target' && !(sh.fx && sh.fx.down)) {
        t.hitFx(sh);
        var all = this.world.shapes.filter(function (s) { return s.kind === 'target'; });
        if (all.length && all.every(function (s) { return s.fx.down; })) {
          var self = this;
          this.addScore(2500); this.message(PB.t('gAllTargets')); PB.sfx.allTargets();
          t.centerInserts.forEach(function (o) { o.blink = 9; });
          setTimeout(function () { t.resetTargets(); t.centerInserts.forEach(function (o) { o.blink = 0; o.on = 0; }); }, 1800);
        }
      } else t.hitFx(sh);
    } else t.hitFx(sh);
    if (h.kind === 'bumper') { var bi = t.bumperInserts[Math.floor(Math.random() * t.bumperInserts.length)]; bi.on = 1; setTimeout(function () { bi.on = 0; }, 250); }
    // analiza
    if (h.kind === 'plunger' || h.kind === 'gate') return;
    if ((h.kind === 'wall' || h.kind === 'guide') && h.impact < 1.8) return;   // atingerile ușoare de-a lungul pereților nu sunt lovituri
    var rec = {
      kind: h.kind, aIn: E.deg(h.angleIn), aOut: E.deg(h.angleOut), vIn: h.vIn * VSCALE, vOut: h.vOut * VSCALE,
      energy: h.energy, x: h.x, z: h.z, nx: h.nx, nz: h.nz
    };
    this.hits.unshift(rec); if (this.hits.length > 7) this.hits.pop();
    if (this.analysis) { this.renderHits(); this.floatLabel(rec); }
  };

  Game.energyText = function (e) {
    var p = Math.round(e * 100);
    return p + '%';
  };

  Game.renderHits = function () {
    var self = this;
    if (!this.el) return;
    var h = this.hits[0];
    if (h) {
      var lost = Math.round((1 - h.energy) * 100);
      this.el.last.innerHTML = '<b>' + PB.t('gLast') + ':</b> ' + PB.t('k_' + h.kind) + ' · ' + PB.t('gColIn').toLowerCase() + ' <b>' + Math.round(h.aIn) + '°</b> → ' +
        PB.t('gColOut').toLowerCase() + ' <b>' + Math.round(h.aOut) + '°</b> · ' + PB.num(h.vIn) + ' → ' + PB.num(h.vOut) + ' m/s · ' +
        '<b class="' + (h.energy > 1 ? 'up' : 'down') + '">' + (h.energy > 1 ? PB.t('gEnergyMore') : PB.t('gEnergyLess', { p: lost })) + '</b>';
    } else this.el.last.innerHTML = '';
    this.el.rows.innerHTML = this.hits.map(function (r) {
      return '<tr><td>' + PB.t('k_' + r.kind) + '</td><td>' + Math.round(r.aIn) + '°</td><td>' + Math.round(r.aOut) + '°</td><td>' +
        PB.num(r.vIn) + ' → ' + PB.num(r.vOut) + '</td><td class="' + (r.energy > 1 ? 'up' : 'down') + '">' + self.energyText(r.energy) + '</td></tr>';
    }).join('');
  };

  Game.floatLabel = function (r) {
    var div = document.createElement('div');
    div.className = 'g-float ' + (r.energy > 1 ? 'up' : 'down');
    div.innerHTML = Math.round(r.aIn) + '° → ' + Math.round(r.aOut) + '°<br>' + Math.round(r.energy * 100) + '%';
    this.el.labels.appendChild(div);
    var lab = { div: div, x: r.x, z: r.z, t: 1.3 };
    this.labels.push(lab);
    if (this.labels.length > 6) { var old = this.labels.shift(); old.div.remove(); }
  };

  Game.update = function (dt) {
    var w = this.world, t = this.table, b = w.ball, G = PB.TableGeom;
    if (this.msgT > 0) { this.msgT -= dt; if (this.msgT <= 0 && !this.paused) this.el.msg.classList.remove('show'); }
    if (this.charging) t.plungerPull = Math.min(1, t.plungerPull + dt * 1.1);
    this.el.pow.style.width = Math.round(t.plungerPull * 100) + '%';
    if (!this.paused) {
      var sim = Math.min(dt, 1 / 20) * (this.slow ? 0.3 : 1);
      this.acc += sim;
      var n = 0;
      while (this.acc >= STEP && n < 60) {
        if (b.mode === 'ramp') { w.time += STEP; w.flippers.forEach(function (f) { f.update(STEP); }); t.rampStep(STEP); }
        else w.step(STEP);
        this.acc -= STEP; n++;
      }
      // scurgerea
      if (b.active && b.mode === 'table' && b.z > t.drainZ && b.x < G.LANE_X0) {
        b.active = false; t.sinking = 0.001;
        this.drainX = b.x;
      }
      if (t.sinking > 0) {
        t.sinking += dt * 1.6;
        b.x += (0 - b.x) * Math.min(1, dt * 6); b.z += (4.85 - b.z) * Math.min(1, dt * 6);
        if (t.sinking > 0.9) { t.sinking = 0; this.ballLost(); }
      }
      // bila blocată (aproape imposibil, dar sigur)
      if (b.active && b.mode === 'table' && !b.inLane && Math.hypot(b.vx, b.vz) < 0.05) {
        this.stuckT = (this.stuckT || 0) + dt;
        if (this.stuckT > 3) { b.vx = (Math.random() - 0.5) * 3; b.vz = -2; this.stuckT = 0; }
      } else this.stuckT = 0;
      b.inLane = b.x > G.LANE_X0 && b.z > -2.3;
      if (this.saveT > 0 && this.state === 'play') this.saveT -= dt;
      t.saveInsert.blink = (this.saveT > 0 && this.state === 'play') ? 8 : 0;
      t.saveInsert.on = 0;
      // lumini laterale (val de lumină)
      var ph = Math.floor(t.t * 4) % 3;
      t.sideInserts.forEach(function (o, i) { o.on = (i % 3) === ph ? 0.6 : 0; });
    }
    t.update(dt, this.app.renderer);
    // etichetele plutitoare
    var cam = this.camera, rect = this.app.stageRect();
    for (var i = this.labels.length - 1; i >= 0; i--) {
      var L = this.labels[i];
      L.t -= dt;
      if (L.t <= 0) { L.div.remove(); this.labels.splice(i, 1); continue; }
      var v = t.toWorld(L.x, L.z, 0.6).project(cam);
      L.div.style.left = ((v.x + 1) / 2 * rect.width) + 'px';
      L.div.style.top = ((1 - v.y) / 2 * rect.height - (1.3 - L.t) * 30) + 'px';
      L.div.style.opacity = Math.min(1, L.t * 2);
    }
  };

  Game.ballLost = function () {
    if (this.saveT > 0 && this.ballSaveOn) {
      this.message(PB.t('gSaved')); PB.sfx.save();
      this.table.placeBallInLane(); this.state = 'ready'; this.saveT = 0;
      return;
    }
    PB.sfx.drain();
    if (this.ballNo >= 3) {
      this.over = true; this.state = 'over';
      var nb = this.score > this.best;
      if (nb) { this.best = this.score; try { localStorage.setItem('pb_best_' + this.layout.id, String(this.best)); } catch (e) {} this.el.best.textContent = this.best; }
      this.message('<b>' + PB.t('gOver') + '</b><br>' + PB.t('gOverSub', { s: this.score }) + (nb ? '<br>⭐ ' + PB.t('gNewBest') : ''), 999);
      PB.sfx.gameOver();
      return;
    }
    this.ballNo++;
    this.message(PB.t('gBallN', { n: this.ballNo }), 1.5);
    this.serve();
  };

  Game.render = function (r) { r.render(this.scene, this.camera); };

  Game.dispose = function () {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    this.table.dispose();
    E.disposeScene(this.scene);
  };
})(window.PB);
