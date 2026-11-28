/* Din istorie: momente în care ricoșeul, unghiul și energia au contat – animate 3D. */
(function (PB) {
  'use strict';
  var E = PB.E, Lab = PB.Lab;

  PB.addStrings({
    ro: {
      h1: '🔔 Galileo · 1600', h2: '🎱 Coriolis · 1835', h3: '💧 Barnes Wallis · 1942', h4: '🕹️ Pinball · 1947 și 1976',
      // H1
      h1Title: 'Galileo Galilei și planul înclinat',
      h1Text: 'În jurul anului 1600, la Padova, Galileo a lăsat bile să se rostogolească pe un jgheab înclinat. A descoperit că bila nu merge cu viteză constantă: <b>accelerează</b>. În timpi egali, distanțele cresc ca 1, 4, 9, 16, 25 (pătratele numerelor). În muzee, experimentul e reconstituit cu clopoței: bila îi atinge la intervale egale, deși ei sunt tot mai departe unul de altul. Galileo și-a descris experimentele în cartea din 1638.',
      h1Link: '🎯 Legătura cu pinball-ul: masa de pinball e și ea un plan înclinat (aici, 6,5°). De aceea bila coboară tot mai repede spre palete.',
      h1Q: 'După 1 tic, bila a parcurs 1 pas. După 2 ticuri, 4 pași. Câți pași după 3 ticuri?',
      h1Explain: '3 × 3 = 9 pași.',
      // H2
      h2Title: 'Gaspard-Gustave Coriolis și fizica biliardului',
      h2Text: 'În 1835, inginerul francez Gaspard-Gustave Coriolis a publicat o carte întreagă despre fizica biliardului: cum se ciocnesc bilele, cum ricoșează din manta, ce face efectul. Tot el a dat nume, în 1829, „lucrului mecanic” și „energiei cinetice”, adică energiei de mișcare pe care o urmărim și noi la fiecare lovitură.',
      h2Steps: '1. Ochești imaginea bilei roșii „în oglindă”, în spatele mantalei.|2. Bila albă lovește mantaua: unghiul de impact = unghiul de ricoșeu.|3. Lovitură drept în centru: bila albă se oprește, iar cea roșie primește aproape toată energia.|4. Bila roșie intră în buzunar!',
      h2Q: 'La o lovitură cu ricoșeu în manta, unde ochești?',
      h2A: 'direct spre bila roșie|spre imaginea bilei în oglindă, în spatele mantalei|oriunde, contează doar forța',
      h2Explain: 'Trucul oglinzii, la fel ca în antrenament.',
      // H3
      h3Title: 'Barnes Wallis și bilele care sar pe apă',
      h3Text: 'La începutul lui 1942, inginerul englez Barnes Wallis a tras cu o praștie bile de sticlă peste un bazin cu apă din grădina lui, la Effingham. Copiii lui numărau de câte ori sărea fiecare bilă. A aflat că bila sare doar dacă atinge apa sub un unghi mic, de aproximativ 7°. Ideea a fost folosită apoi în al Doilea Război Mondial, iar azi o vezi când arunci pietre „la broscuțe” pe un lac.',
      h3Angle: 'Unghiul cu care atinge apa', h3Go: '▶ Trage cu praștia', h3Count: 'Săriri: {n}', h3Imp: 'atinge apa la {a}°',
      h3Sink: 'Unghi prea mare: bila intră în apă.', h3Skip: 'Unghi mic: bila ricoșează pe apă!',
      h3Q: 'Ca bila să sară pe apă, unghiul cu care atinge apa trebuie să fie…', h3A: 'mic (culcat)|mare (aproape vertical)|nu contează',
      h3Explain: 'La un unghi mic, apa o împinge în sus înainte să se scufunde.',
      // H4
      h4Title: 'Pinball-ul: paletele (1947) și „lovitura anunțată” (1976)',
      h4Text1947: '<b>25 octombrie 1947:</b> firma Gottlieb lansează „Humpty Dumpty”, primul pinball cu palete acționate prin butoane. Le-a inventat Harry Mabs. Erau 6 palete mici, așezate pe margini și îndreptate în afară. Până atunci, jucătorul doar lansa bila și apoi o privea cum cade.',
      h4Text1976: '<b>2 aprilie 1976, New York:</b> pinball-ul era interzis în oraș din 1942, pe motiv că ar fi joc de noroc. Roger Sharpe a venit în fața Consiliului orașului și a anunțat pe ce culoar va intra bila, folosind doar arcul de lansare. Bila a intrat exact acolo. A arătat că pinball-ul cere îndemânare, iar interdicția a fost ridicată.',
      h4b1947: '1947 · primele palete', h4b1976: '1976 · lovitura anunțată', h4Call: '„Bila va intra pe culoarul din mijloc!”', h4Done: 'Exact pe culoarul anunțat! ✔',
      h4Q: 'De ce a contat lovitura lui Roger Sharpe?', h4A: 'a arătat că pinball-ul e un joc de îndemânare|a doborât un record de puncte|a inventat paletele',
      h4Explain: 'Dacă poți anunța unde merge bila, nu e noroc: e calcul și exercițiu.'
    },
    en: {
      h1: '🔔 Galileo · 1600', h2: '🎱 Coriolis · 1835', h3: '💧 Barnes Wallis · 1942', h4: '🕹️ Pinball · 1947 and 1976',
      h1Title: 'Galileo Galilei and the inclined plane',
      h1Text: 'Around 1600, in Padua, Galileo let balls roll down a sloping groove. He discovered that the ball does not go at a steady speed: it <b>speeds up</b>. In equal times, the distances grow like 1, 4, 9, 16, 25 (the square numbers). Museums rebuild the experiment with little bells: the ball reaches them at equal intervals even though they are further and further apart. Galileo described his experiments in his 1638 book.',
      h1Link: '🎯 The pinball link: a pinball table is an inclined plane too (6.5° here). That is why the ball rolls faster and faster towards the flippers.',
      h1Q: 'After 1 tick the ball has gone 1 step. After 2 ticks, 4 steps. How many steps after 3 ticks?',
      h1Explain: '3 × 3 = 9 steps.',
      h2Title: 'Gaspard-Gustave Coriolis and the physics of billiards',
      h2Text: 'In 1835 the French engineer Gaspard-Gustave Coriolis published a whole book on the physics of billiards: how balls collide, how they bounce off the cushion, what spin does. In 1829 he also gave names to "work" and "kinetic energy" – the energy of movement that we follow at every hit.',
      h2Steps: '1. Aim at the red ball\'s "mirror image" behind the cushion.|2. The white ball hits the cushion: angle of impact = angle of bounce.|3. A dead-centre hit: the white ball stops and the red one gets almost all the energy.|4. The red ball drops into the pocket!',
      h2Q: 'For a bank shot off the cushion, where do you aim?',
      h2A: 'straight at the red ball|at the ball\'s mirror image behind the cushion|anywhere, only the force matters',
      h2Explain: 'The mirror trick, just like in training.',
      h3Title: 'Barnes Wallis and the balls that bounce on water',
      h3Text: 'Early in 1942, the English engineer Barnes Wallis used a catapult to fire marbles across a tub of water in his garden at Effingham. His children counted how many times each marble bounced. He found the marble only skips if it touches the water at a small angle, about 7°. The idea was later used in the Second World War, and today you see it when you skim stones on a lake.',
      h3Angle: 'Angle it hits the water at', h3Go: '▶ Fire the catapult', h3Count: 'Bounces: {n}', h3Imp: 'hits the water at {a}°',
      h3Sink: 'Angle too big: the marble goes under.', h3Skip: 'Small angle: the marble skips on the water!',
      h3Q: 'For the marble to skip, the angle at which it touches the water must be…', h3A: 'small (low)|big (nearly vertical)|it does not matter',
      h3Explain: 'At a small angle, the water pushes it up before it can sink.',
      h4Title: 'Pinball: the flippers (1947) and the "called shot" (1976)',
      h4Text1947: '<b>25 October 1947:</b> the Gottlieb company launches "Humpty Dumpty", the first pinball machine with button-controlled flippers. They were invented by Harry Mabs. There were 6 small flippers on the sides, facing outwards. Before that, players could only launch the ball and watch it fall.',
      h4Text1976: '<b>2 April 1976, New York:</b> pinball had been banned in the city since 1942 as a game of chance. Roger Sharpe stood before the City Council and announced which lane the ball would go into, using only the plunger. The ball went exactly there. He showed that pinball takes skill, and the ban was lifted.',
      h4b1947: '1947 · the first flippers', h4b1976: '1976 · the called shot', h4Call: '"The ball will go into the middle lane!"', h4Done: 'Exactly into the called lane! ✔',
      h4Q: 'Why did Roger Sharpe\'s shot matter?', h4A: 'it showed pinball is a game of skill|it broke a points record|it invented flippers',
      h4Explain: 'If you can say where the ball will go, it is not luck: it is calculation and practice.'
    }
  });

  function caption(app) { var d = Lab.overlay(app, ''); return d; }

  /* ================= H1: Galileo ================= */
  var H1 = {
    id: 'galileo', title: function () { return PB.t('h1'); },
    build: function (app) {
      var self = this;
      var ctx = this.ctx = Lab.scene(app, { cam: [2.2, 2.9, 7.0], target: [0.9, 0.95, 0], bg: 0x120e0a, floor: 0x3a2a1a, floorY: -0.02, maxPolar: Math.PI * 0.49 });
      var S = ctx.scene;
      // podea de lemn și perete de piatră
      var floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshPhysicalMaterial({ map: E.woodTex('#6b4a2c', '#2c1b0c', 77), roughness: 0.6, clearcoat: 0.4 }));
      floor.material.map = floor.material.map.clone(); floor.material.map.wrapS = floor.material.map.wrapT = THREE.RepeatWrapping; floor.material.map.repeat.set(4, 12); floor.material.map.needsUpdate = true;
      floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
      var stone = E.canvasTex(512, 512, function (g, w, h) { g.fillStyle = '#7d705e'; g.fillRect(0, 0, w, h); var R = E.rnd(9); for (var y = 0; y < h; y += 64) for (var x = (y / 64) % 2 ? -64 : 0; x < w; x += 128) { var v = 100 + R() * 40; g.fillStyle = 'rgb(' + v + ',' + (v - 10) + ',' + (v - 25) + ')'; g.fillRect(x + 3, y + 3, 122, 58); } }, true, [6, 3]);
      var wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 10), new THREE.MeshStandardMaterial({ map: stone, roughness: 0.95 })); wall.position.set(0, 5, -3); wall.receiveShadow = true; S.add(wall);
      // planul înclinat pe capre
      var L = 8, ang = 4.2 * Math.PI / 180;
      this.L = L; this.ang = ang;
      var plane = new THREE.Group(); plane.position.set(-3.9, 1.35, 0); plane.rotation.z = -ang; S.add(plane);
      this.plane = plane;
      var beam = new THREE.Mesh(new THREE.BoxGeometry(L + 0.6, 0.22, 0.5), new THREE.MeshPhysicalMaterial({ map: E.woodTex('#a77a4a', '#5a3a1c', 12), roughness: 0.45, clearcoat: 0.7 }));
      beam.position.set(L / 2, -0.11, 0); beam.castShadow = true; beam.receiveShadow = true; plane.add(beam);
      [-1, 1].forEach(function (s) { var lip = new THREE.Mesh(new THREE.BoxGeometry(L + 0.6, 0.08, 0.06), beam.material); lip.position.set(L / 2, 0.03, s * 0.12); plane.add(lip); });
      [0.5, L - 0.5].forEach(function (x, i) {
        var h = 1.35 - x * Math.sin(ang) - 0.2;
        var leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, h, 0.9), new THREE.MeshPhysicalMaterial({ color: 0x4a3018, roughness: 0.7 }));
        var wx = -3.9 + x * Math.cos(ang);
        leg.position.set(wx, h / 2, 0); leg.castShadow = true; S.add(leg);
      });
      // clopoțeii la 1, 4, 9, 16, 25 pași
      var unit = (L - 0.6) / 25;
      this.bells = [1, 4, 9, 16, 25].map(function (k, i) {
        var x = 0.3 + k * unit;
        var arch = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.018, 8, 24, Math.PI), E.mat.darkBrass);
        arch.rotation.y = Math.PI / 2; arch.position.set(x, 0.0, 0); plane.add(arch);
        var pts = []; for (var j = 0; j <= 12; j++) { var t = j / 12; pts.push(new THREE.Vector2(0.02 + 0.09 * Math.pow(t, 0.7) + (t > 0.85 ? 0.015 : 0), -t * 0.16)); }
        var bell = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), E.mat.brass);
        var pivot = new THREE.Group(); pivot.position.set(x, 0.32, 0); pivot.add(bell); bell.position.y = -0.02; bell.scale.setScalar(1.6); plane.add(pivot);
        bell.castShadow = true;
        var lab = E.textSprite(String(k), { height: 0.28 }); lab.position.set(x, 0.75, 0); plane.add(lab);
        return { x: x, k: k, pivot: pivot, rung: false, swing: 0 };
      });
      this.unit = unit;
      // pendulul care bate timpul (ticuri egale)
      var stand = new THREE.Group(); stand.position.set(3.2, 0, -1.4); S.add(stand);
      var post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 2.6, 12), E.mat.darkBrass); post.position.y = 1.3; stand.add(post);
      var arm = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.05, 0.05), E.mat.darkBrass); arm.position.set(0.25, 2.6, 0); stand.add(arm);
      var pend = this.pend = new THREE.Group(); pend.position.set(0.5, 2.58, 0); stand.add(pend);
      var rod = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.6, 6), E.mat.steel); rod.position.y = -0.8; pend.add(rod);
      var bob = new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 16), E.mat.brass); bob.position.y = -1.6; bob.castShadow = true; pend.add(bob);
      // bila
      this.ball = Lab.ball(0.1); plane.add(this.ball);
      this.T = 0.9;                                   // timpul dintre clopoței
      this.a = 2 * unit / (this.T * this.T);         // s = a t² / 2 ⇒ 1 pas după T
      this.reset();
      var o = Lab.overlay(app, '<h4>' + PB.t('h1Title') + '</h4><p>' + PB.t('h1Text') + '</p><p style="color:#9fe3d0">' + PB.t('h1Link') + '</p><p id="h1Tick" class="t-big" style="text-align:left"></p>');
      this.tickEl = o.querySelector('#h1Tick');
      Lab.controlsBar(app, '<button class="btn primary" id="h1Go">' + PB.t('play') + '</button>');
      Lab.readButtons(app, function () { return PB.t('h1Title') + '. ' + PB.t('h1Text') + ' ' + PB.t('h1Link'); });
      app.side.querySelector('#h1Go').onclick = function () { PB.sfx.unlock(); self.reset(); self.running = true; };
      app.panel.innerHTML = '<div class="cols"><div class="card"><div class="timeline"><span class="date">~1600</span><span>Padova</span><span class="date">1638</span><span>„Discursuri despre două științe noi”</span></div><p class="formula">distanța ∝ timpul²  →  1, 4, 9, 16, 25</p></div><div class="card" id="h1Quiz"></div></div>';
      if (PB.lang === 'en') app.panel.querySelector('.timeline').innerHTML = '<span class="date">~1600</span><span>Padua</span><span class="date">1638</span><span>"Two New Sciences"</span>';
      Lab.quiz(app.panel.querySelector('#h1Quiz'), PB.t('h1Q'), 9, 0.1, PB.t('h1Explain'));
    },
    reset: function () {
      this.t = 0; this.running = false;
      this.ball.position.set(0.3, 0.1, 0);
      this.bells.forEach(function (b) { b.rung = false; b.swing = 0; });
      if (this.tickEl) this.tickEl.textContent = '';
    },
    update: function (dt) {
      var self = this;
      this.pend.rotation.z = Math.sin((this.t / this.T) * Math.PI) * 0.35 * (this.running ? 1 : 0.2) + (this.running ? 0 : Math.sin(Date.now() / 600) * 0.05);
      this.bells.forEach(function (b) { b.swing *= Math.pow(0.05, dt); b.pivot.rotation.x = Math.sin(Date.now() / 60) * b.swing; });
      if (!this.running) return;
      this.t += dt;
      var s = 0.5 * this.a * this.t * this.t;
      var x = 0.3 + s;
      if (x > this.L - 0.2) { x = this.L - 0.2; this.running = false; }
      this.ball.position.x = x;
      this.ball.rotation.z = -s / 0.1;
      this.bells.forEach(function (b, i) {
        if (!b.rung && x >= b.x) {
          b.rung = true; b.swing = 0.6; PB.sfx.bell(i);
          self.tickEl.textContent = (PB.lang === 'ro' ? 'tic ' : 'tick ') + (i + 1) + ' → ' + b.k + (PB.lang === 'ro' ? (b.k === 1 ? ' pas' : ' pași') : (b.k === 1 ? ' step' : ' steps'));
        }
      });
    }
  };

  /* ================= H2: Coriolis, biliardul ================= */
  var H2 = {
    id: 'coriolis', title: function () { return PB.t('h2'); },
    build: function (app) {
      var self = this;
      var ctx = this.ctx = Lab.scene(app, { cam: [-1.2, 7.2, 7.4], target: [0.4, 0.8, 0.2], bg: 0x100c0a, floor: 0x2c1e14, floorY: -0.02 });
      var S = ctx.scene;
      var Y = this.Y = 0.85, r = this.r = 0.11;
      var W = 4.5, Dp = 2.25;
      // postavul verde
      var felt = E.canvasTex(512, 256, function (g, w, h) { g.fillStyle = '#1f6b3a'; g.fillRect(0, 0, w, h); var R = E.rnd(3); for (var i = 0; i < 9000; i++) { g.fillStyle = R() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.05)'; g.fillRect(R() * w, R() * h, 1.5, 1.5); } });
      var cloth = new THREE.Mesh(new THREE.BoxGeometry(W * 2, 0.1, Dp * 2), new THREE.MeshStandardMaterial({ map: felt, roughness: 0.95 }));
      cloth.position.y = Y - 0.05; cloth.receiveShadow = true; S.add(cloth);
      var maho = new THREE.MeshPhysicalMaterial({ map: E.woodTex('#5a2412', '#200a04', 23), roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.4 });
      var cushMat = new THREE.MeshStandardMaterial({ map: felt, roughness: 0.9, color: 0xcfe8d6 });
      var rails = [[0, -Dp - 0.25, W * 2 + 1, 0.5], [0, Dp + 0.25, W * 2 + 1, 0.5], [-W - 0.25, 0, 0.5, Dp * 2], [W + 0.25, 0, 0.5, Dp * 2]];
      rails.forEach(function (rr) {
        var m = new THREE.Mesh(new THREE.BoxGeometry(rr[2], 0.3, rr[3]), maho); m.position.set(rr[0], Y + 0.05, rr[1]); m.castShadow = true; m.receiveShadow = true; S.add(m);
      });
      [[0, -Dp - 0.04, W * 2 - 0.5, 0.1], [0, Dp + 0.04, W * 2 - 0.5, 0.1], [-W - 0.04, 0, 0.1, Dp * 2 - 0.5], [W + 0.04, 0, 0.1, Dp * 2 - 0.5]].forEach(function (c) {
        var m = new THREE.Mesh(new THREE.BoxGeometry(c[2], 0.12, c[3]), cushMat); m.position.set(c[0], Y + 0.06, c[1]); S.add(m);
      });
      // buzunarele + romburile de sidef
      this.pockets = [[-W, -Dp], [0, -Dp - 0.05], [W, -Dp], [-W, Dp], [0, Dp + 0.05], [W, Dp]];
      this.pockets.forEach(function (p) {
        var hole = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.12, 24), new THREE.MeshBasicMaterial({ color: 0x030303 })); hole.position.set(p[0], Y + 0.01, p[1]); S.add(hole);
        var rim = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 8, 24), E.mat.brass); rim.rotation.x = Math.PI / 2; rim.position.set(p[0], Y + 0.2, p[1]); S.add(rim);
      });
      for (var k = 1; k < 8; k++) if (k !== 4) [-1, 1].forEach(function (s) { var d = new THREE.Mesh(new THREE.CircleGeometry(0.04, 4), new THREE.MeshPhysicalMaterial({ color: 0xf5f0e6, clearcoat: 1 })); d.rotation.x = -Math.PI / 2; d.position.set(-W + k * W / 4, Y + 0.205, s * (Dp + 0.3)); S.add(d); });
      // picioare
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) { var leg = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, Y, 16), maho); leg.position.set(s[0] * (W - 0.2), Y / 2 - 0.1, s[1] * (Dp - 0.1)); leg.castShadow = true; S.add(leg); });
      // lampa de deasupra
      var lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 1.0, 0.5, 32, 1, true), new THREE.MeshPhysicalMaterial({ color: 0x1d4a2a, side: THREE.DoubleSide, roughness: 0.4 })); lamp.position.set(0, 4.2, 0); S.add(lamp);
      var bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), new THREE.MeshBasicMaterial({ color: 0xfff1c9 })); bulb.position.set(0, 4.05, 0); S.add(bulb);
      // geometria loviturii (trucul oglinzii)
      var cz = -Dp + r + 0.06;
      this.P = { x: 0.6, z: cz };
      this.K = { x: W - 0.12, z: Dp - 0.12 };
      var ux = this.K.x - this.P.x, uz = this.K.z - this.P.z, ul = Math.hypot(ux, uz); ux /= ul; uz /= ul;
      this.u = { x: ux, z: uz };
      this.Rp = { x: this.P.x + ux * ul * 0.62, z: this.P.z + uz * ul * 0.62 };
      this.Wp = { x: this.P.x - ux * 4.0, z: this.P.z + uz * 4.0 };
      this.white = Lab.colorBall(r, 0xf6f2e8); S.add(this.white);
      this.red = Lab.colorBall(r, 0xb3141a); S.add(this.red);
      // tacul
      var cue = this.cue = new THREE.Group();
      var shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.05, 4.2, 16), new THREE.MeshPhysicalMaterial({ map: E.woodTex('#d9b27a', '#8a6236', 2), roughness: 0.35, clearcoat: 1 }));
      shaft.rotation.x = Math.PI / 2; shaft.position.z = 2.15; cue.add(shaft);
      var butt = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.2, 16), maho); butt.rotation.x = Math.PI / 2; butt.position.z = 3.7; cue.add(butt);
      var tip = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.04, 12), new THREE.MeshStandardMaterial({ color: 0x3a5a8a })); tip.rotation.x = Math.PI / 2; tip.position.z = 0.03; cue.add(tip);
      cue.traverse(function (o) { if (o.isMesh) o.castShadow = true; });
      S.add(cue);
      this.marks = new THREE.Group(); S.add(this.marks);
      this.reset();
      this.over = Lab.overlay(app, '<h4>' + PB.t('h2Title') + '</h4><p>' + PB.t('h2Text') + '</p><p id="h2Step" style="color:#ffe9b0;font-weight:600"></p>');
      this.stepEl = this.over.querySelector('#h2Step');
      Lab.controlsBar(app, '<button class="btn primary" id="h2Go">' + PB.t('play') + '</button>');
      Lab.readButtons(app, function () { return PB.t('h2Title') + '. ' + PB.t('h2Text'); });
      app.side.querySelector('#h2Go').onclick = function () { PB.sfx.unlock(); self.reset(); self.running = true; self.showMirror(); };
      app.panel.innerHTML = '<div class="cols"><div class="card"><div class="timeline"><span class="date">1829</span><span>' + (PB.lang === 'ro' ? '„lucru mecanic”, „energie cinetică”' : '"work", "kinetic energy"') + '</span><span class="date">1835</span><span>' + (PB.lang === 'ro' ? 'cartea despre biliard' : 'the billiards book') + '</span></div><p class="formula">' + (PB.lang === 'ro' ? 'energia de mișcare' : 'energy of motion') + ' = ½ · m · v²</p></div><div class="card" id="h2Quiz"></div></div>';
      Lab.choice(app.panel.querySelector('#h2Quiz'), PB.t('h2Q'), PB.t('h2A').split('|'), 1, PB.t('h2Explain'));
    },
    showMirror: function () {
      var m = this.marks, Y = this.Y + 0.02;
      while (m.children.length) m.remove(m.children[0]);
      var mir = { x: this.Rp.x, z: 2 * this.P.z - this.Rp.z };
      var ghost = Lab.colorBall(this.r, 0xb3141a); ghost.material.transparent = true; ghost.material.opacity = 0.35; ghost.position.set(mir.x, Y + this.r, mir.z); m.add(ghost);
      m.add(E.dashed([new THREE.Vector3(this.Wp.x, Y, this.Wp.z), new THREE.Vector3(mir.x, Y, mir.z)], 0xd9a8ff, 0.1));
      this.stepEl.textContent = PB.t('h2Steps').split('|')[0];
    },
    reset: function () {
      var Y = this.Y + this.r;
      this.white.position.set(this.Wp.x, Y, this.Wp.z); this.white.visible = true;
      this.red.position.set(this.Rp.x, Y, this.Rp.z); this.red.visible = true;
      this.phase = 0; this.t = 0; this.running = false;
      var dx = this.P.x - this.Wp.x, dz = this.P.z - this.Wp.z, l = Math.hypot(dx, dz);
      this.d1 = { x: dx / l, z: dz / l, L: l };
      this.cue.position.set(this.Wp.x - this.d1.x * 0.2, Y + 0.05, this.Wp.z - this.d1.z * 0.2);
      this.cue.lookAt(this.cue.position.x - this.d1.x, this.cue.position.y + 0.15, this.cue.position.z - this.d1.z);
      if (this.marks) while (this.marks.children.length) this.marks.remove(this.marks.children[0]);
      if (this.stepEl) this.stepEl.textContent = '';
    },
    update: function (dt) {
      if (!this.running) return;
      this.t += dt;
      var Y = this.Y + this.r, sp = 3.2, steps = PB.t('h2Steps').split('|');
      if (this.phase === 0) { // tacul trage înapoi și lovește
        var back = this.t < 0.8 ? -Math.sin(this.t / 0.8 * Math.PI / 2) * 0.5 : -0.5 + (this.t - 0.8) * 6;
        this.cue.position.set(this.Wp.x - this.d1.x * (0.2 - back), Y + 0.05, this.Wp.z - this.d1.z * (0.2 - back));
        if (this.t > 0.8 + 0.5 / 6 + 0.02) { this.phase = 1; this.t = 0; PB.sfx.cue(); this.s = 0; }
      } else if (this.phase === 1) {
        this.s += sp * dt;
        if (this.s >= this.d1.L) {
          this.phase = 2; this.s = 0; PB.sfx.wall(10);
          var P = this.P, Ym = this.Y + 0.03;
          this.marks.add(E.dashed([new THREE.Vector3(P.x, Ym, P.z), new THREE.Vector3(P.x, Ym, P.z + 1.6)], 0xffffff, 0.08));
          var a = E.deg(Math.atan2(Math.abs(this.u.x), this.u.z));
          this.marks.add(E.angleArc(P.x, P.z, Ym, Math.PI / 2, Math.PI / 2 + E.rad(a), 0.8, 0x6fb8ff));
          this.marks.add(E.angleArc(P.x, P.z, Ym, Math.PI / 2, Math.PI / 2 - E.rad(a), 0.65, 0x6fdc8c));
          var lab = E.textSprite(Math.round(a) + '° = ' + Math.round(a) + '°', { height: 0.3 }); lab.position.set(P.x, Ym + 0.4, P.z + 1.1); this.marks.add(lab);
          this.stepEl.textContent = steps[1];
        }
        var p = Math.min(this.s, this.d1.L);
        this.white.position.set(this.Wp.x + this.d1.x * p, Y, this.Wp.z + this.d1.z * p);
        this.white.rotation.x += sp * dt / this.r;
        this.cue.position.x -= this.d1.x * dt * 0.5; this.cue.position.z -= this.d1.z * dt * 0.5;
      } else if (this.phase === 2) {
        var L2 = Math.hypot(this.Rp.x - this.P.x, this.Rp.z - this.P.z) - 2 * this.r;
        this.s += sp * 0.85 * dt;
        if (this.s >= L2) { this.phase = 3; this.s = 0; PB.sfx.clack(); this.stepEl.textContent = steps[2]; }
        var q = Math.min(this.s, L2);
        this.white.position.set(this.P.x + this.u.x * q, Y, this.P.z + this.u.z * q);
      } else if (this.phase === 3) {
        var L3 = Math.hypot(this.K.x - this.Rp.x, this.K.z - this.Rp.z);
        this.s += sp * 0.8 * dt;
        var q2 = Math.min(this.s, L3);
        this.red.position.set(this.Rp.x + this.u.x * q2, Y - (this.s > L3 ? (this.s - L3) * 0.8 : 0), this.Rp.z + this.u.z * q2);
        this.red.rotation.x += sp * dt / this.r;
        if (this.s >= L3 && !this.sunk) { this.sunk = true; PB.sfx.target(); this.stepEl.textContent = steps[3]; }
        if (this.s > L3 + 0.4) { this.red.visible = false; this.running = false; this.sunk = false; }
      }
    }
  };

  /* ================= H3: Barnes Wallis ================= */
  var H3 = {
    id: 'wallis', title: function () { return PB.t('h3'); },
    build: function (app) {
      var self = this;
      var ctx = this.ctx = Lab.scene(app, { cam: [-3.5, 2.6, 5.4], target: [0.5, 0.4, 0], bg: 0x8fb3cf, floor: 0x3d6b2e, floorY: -0.01, key: 1.6, kx: -10, ky: 14, kz: 8 });
      var S = ctx.scene;
      S.fog = new THREE.Fog(0x8fb3cf, 18, 50);
      var grass = E.canvasTex(512, 512, function (g, w, h) { g.fillStyle = '#3f7a30'; g.fillRect(0, 0, w, h); var R = E.rnd(5); for (var i = 0; i < 14000; i++) { var v = R(); g.fillStyle = v > 0.5 ? 'rgba(120,180,70,0.35)' : 'rgba(20,50,15,0.35)'; g.fillRect(R() * w, R() * h, 1.5, 3 + R() * 4); } }, true, [10, 10]);
      var ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ map: grass, roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; S.add(ground);
      // bazinul de lemn
      var TL = 7, TW = 1.6, TH = 0.6;
      this.TL = TL; this.TH = TH;
      var plank = new THREE.MeshPhysicalMaterial({ map: E.woodTex('#8a6a46', '#3e2a14', 55), roughness: 0.8 });
      [[0, -TW / 2, TL + 0.2, 0.1], [0, TW / 2, TL + 0.2, 0.1], [-TL / 2, 0, 0.1, TW], [TL / 2, 0, 0.1, TW]].forEach(function (b) {
        var m = new THREE.Mesh(new THREE.BoxGeometry(b[2], TH, b[3]), plank); m.position.set(b[0] + 0.5, TH / 2, b[1]); m.castShadow = true; m.receiveShadow = true; S.add(m);
      });
      var bottom = new THREE.Mesh(new THREE.PlaneGeometry(TL, TW), new THREE.MeshStandardMaterial({ color: 0x2b3a33 })); bottom.rotation.x = -Math.PI / 2; bottom.position.set(0.5, 0.02, 0); S.add(bottom);
      // apa (suprafață cu valuri)
      var wg = new THREE.PlaneGeometry(TL - 0.05, TW - 0.05, 140, 32); wg.rotateX(-Math.PI / 2);
      this.wg = wg; this.wBase = wg.attributes.position.array.slice();
      var water = new THREE.Mesh(wg, new THREE.MeshPhysicalMaterial({ color: 0x3a7d8c, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.78, clearcoat: 1, envMapIntensity: 1.2 }));
      this.waterY = TH - 0.035;
      water.position.set(0.5, this.waterY, 0); S.add(water);
      this.ripples = [];
      // praștia (lemn în formă de Y + elastic)
      var cat = new THREE.Group(); cat.position.set(-3.25, 0.68 - 1.06, 0); S.add(cat);
      var wood = new THREE.MeshPhysicalMaterial({ color: 0x6b4a2a, roughness: 0.6 });
      var stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.8, 10), wood); stem.position.y = 0.4; cat.add(stem);
      [-1, 1].forEach(function (s) { var fork = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.35, 10), wood); fork.position.set(0, 0.92, s * 0.12); fork.rotation.x = s * 0.45; cat.add(fork); });
      this.band = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 1.06, -0.2), new THREE.Vector3(-0.15, 1.0, 0), new THREE.Vector3(0, 1.06, 0.2)]), 12, 0.012, 6), new THREE.MeshStandardMaterial({ color: 0x8a3a24 }));
      cat.add(this.band); this.cat = cat;
      cat.traverse(function (o) { if (o.isMesh) o.castShadow = true; });
      // bila de sticlă
      this.marble = new THREE.Mesh(new THREE.SphereGeometry(0.06, 32, 20), new THREE.MeshPhysicalMaterial({ color: 0x7fd0ff, roughness: 0.02, metalness: 0, transmission: 0.6, thickness: 0.1, clearcoat: 1, envMapIntensity: 2 }));
      this.marble.castShadow = true; S.add(this.marble);
      // casa din fundal (cărămidă) și un gard
      var brick = E.canvasTex(256, 256, function (g, w, h) { g.fillStyle = '#7a3b2a'; g.fillRect(0, 0, w, h); g.fillStyle = '#c9b8a0'; for (var y = 0; y < h; y += 16) { g.fillRect(0, y, w, 2); for (var x = (y / 16) % 2 ? 0 : 16; x < w; x += 32) g.fillRect(x, y, 2, 16); } }, true, [6, 3]);
      var house = new THREE.Mesh(new THREE.BoxGeometry(10, 4, 4), new THREE.MeshStandardMaterial({ map: brick, roughness: 0.9 })); house.position.set(2, 2, -9); house.receiveShadow = true; S.add(house);
      var roof = new THREE.Mesh(new THREE.ConeGeometry(7.2, 2.2, 4), new THREE.MeshStandardMaterial({ color: 0x4a3a34 })); roof.rotation.y = Math.PI / 4; roof.position.set(2, 5.1, -9); roof.scale.z = 0.55; S.add(roof);
      this.angle = 5; this.count = 0; this.fly = null; this.splashes = [];
      this.labels = new THREE.Group(); S.add(this.labels);
      this.over = Lab.overlay(app, '<h4>' + PB.t('h3Title') + '</h4><p>' + PB.t('h3Text') + '</p><p id="h3Res" class="t-big" style="text-align:left;min-width:0;font-size:1rem"></p>');
      this.resEl = this.over.querySelector('#h3Res');
      Lab.controlsBar(app, '<label>' + PB.t('h3Angle') + ' <input type="range" id="h3A" min="3" max="25" value="5"> <span class="t-big" id="h3AV">5°</span></label><button class="btn primary" id="h3Go">' + PB.t('h3Go') + '</button>');
      Lab.readButtons(app, function () { return PB.t('h3Title') + '. ' + PB.t('h3Text'); });
      app.side.querySelector('#h3A').oninput = function (e) { self.angle = +e.target.value; app.side.querySelector('#h3AV').textContent = self.angle + '°'; };
      app.side.querySelector('#h3Go').onclick = function () { PB.sfx.unlock(); self.fire(); };
      app.panel.innerHTML = '<div class="cols"><div class="card"><div class="timeline"><span class="date">1942</span><span>Effingham, Surrey</span><span>' + (PB.lang === 'ro' ? 'bile de sticlă + praștie + bazin cu apă' : 'marbles + catapult + water tub') + '</span></div><p class="formula">' + (PB.lang === 'ro' ? 'unghi mic → ricoșeu · unghi mare → scufundare' : 'small angle → skip · big angle → sink') + '</p></div><div class="card" id="h3Quiz"></div></div>';
      Lab.choice(app.panel.querySelector('#h3Quiz'), PB.t('h3Q'), PB.t('h3A').split('|'), 0, PB.t('h3Explain'));
      this.resetMarble();
    },
    resetMarble: function () { this.marble.position.set(-3.15, 0.68, 0); this.marble.visible = true; },
    fire: function () {
      while (this.labels.children.length) { var c = this.labels.children.pop(); if (c.material && c.material.map) c.material.map.dispose(); }
      this.count = 0;
      // glisorul alege unghiul cu care bila atinge apa; calculăm lansarea
      var vx = 10, y0 = 0.68, wy = this.waterY + 0.06, h = y0 - wy, g = 9.8;
      var vyImp = vx * Math.tan(E.rad(this.angle)), q = vyImp * vyImp - 2 * g * h;
      var vy0 = q >= 0 ? -Math.sqrt(q) : Math.sqrt(-q);
      this.fly = { x: -3.15, y: y0, vx: vx, vy: vy0, sunk: false, t: 0 };
      this.resEl.innerHTML = PB.t('h3Count', { n: 0 });
      PB.sfx.plunger(0.4);
    },
    ripple: function (x, z, s) { this.ripples.push({ x: x, z: z, t: 0, s: s }); },
    update: function (dt) {
      // valurile apei
      var pos = this.wg.attributes.position, base = this.wBase, t = performance.now() / 1000, self = this;
      this.ripples = this.ripples.filter(function (r) { r.t += dt; return r.t < 3; });
      for (var i = 0; i < pos.count; i++) {
        var x = base[i * 3] + 0.5, z = base[i * 3 + 2];
        var h = Math.sin(x * 3 + t * 1.5) * 0.004 + Math.sin(z * 5 - t * 1.1) * 0.003;
        for (var k = 0; k < this.ripples.length; k++) {
          var r = this.ripples[k], d = Math.hypot(x - r.x, z - r.z), front = r.t * 1.2;
          if (Math.abs(d - front) < 0.25) h += Math.cos((d - front) * 25) * 0.02 * r.s * (1 - r.t / 3) * (1 - Math.abs(d - front) / 0.25);
        }
        pos.array[i * 3 + 1] = h;
      }
      pos.needsUpdate = true; this.wg.computeVertexNormals();
      // stropi
      this.splashes = this.splashes.filter(function (sp) {
        sp.t += dt; sp.vy -= 9.8 * dt; sp.m.position.x += sp.vx * dt; sp.m.position.y += sp.vy * dt; sp.m.position.z += sp.vz * dt;
        if (sp.t > 1 || sp.m.position.y < self.waterY) { self.ctx.scene.remove(sp.m); sp.m.geometry.dispose(); return false; }
        return true;
      });
      var f = this.fly; if (!f) return;
      var sdt = dt * 0.45;
      f.t += sdt;
      if (!f.sunk) {
        f.vy -= 9.8 * sdt; f.x += f.vx * sdt; f.y += f.vy * sdt;
        var wy = this.waterY + 0.06;
        if (f.y <= wy && f.x > -2.95) {
          var imp = E.deg(Math.atan2(-f.vy, f.vx));
          f.y = wy;
          this.ripple(f.x, 0, 1); this.splash(f.x, 6);
          if (this.labels.children.length < 4) { var lab = E.textSprite(Math.round(imp) + '°', { height: 0.16, color: imp < 7.5 ? '#a8f0bb' : '#ffb36b' }); lab.position.set(f.x, wy + 0.35, 0.3); this.labels.add(lab); }
          if (imp < 7.5 && f.vx > 2) {
            f.vy = -f.vy * 0.62; f.vx *= 0.82; this.count++; PB.sfx.splash();
            this.resEl.innerHTML = PB.t('h3Count', { n: this.count }) + ' · <span class="ok">' + PB.t('h3Skip') + '</span>';
          } else {
            f.sunk = true; f.vx *= 0.25; f.vy = -0.4; PB.sfx.splash(); this.splash(f.x, 14);
            this.resEl.innerHTML = PB.t('h3Count', { n: this.count }) + (this.count ? '' : ' · <span class="no">' + PB.t('h3Sink') + '</span>');
          }
        }
        if (f.x > this.TL / 2 + 0.3) { f.sunk = true; f.vx = 0; }
      } else {
        f.x += f.vx * sdt; f.y += f.vy * sdt; f.vx *= 0.97;
        if (f.y < 0.1) { this.fly = null; var s2 = this; setTimeout(function () { s2.resetMarble(); }, 600); }
      }
      if (this.fly) this.marble.position.set(f.x, f.y, 0);
    },
    splash: function (x, n) {
      for (var i = 0; i < n; i++) {
        var m = new THREE.Mesh(new THREE.SphereGeometry(0.012 + Math.random() * 0.015, 6, 4), new THREE.MeshPhysicalMaterial({ color: 0xcfefff, transparent: true, opacity: 0.8, roughness: 0 }));
        m.position.set(x, this.waterY + 0.02, (Math.random() - 0.5) * 0.1);
        this.ctx.scene.add(m);
        this.splashes.push({ m: m, t: 0, vx: (Math.random() - 0.3) * 0.8, vy: 0.8 + Math.random() * 1.2, vz: (Math.random() - 0.5) * 0.8 });
      }
    }
  };

  /* ================= H4: pinball 1947 și 1976 ================= */
  var H4 = {
    id: 'pinball', title: function () { return PB.t('h4'); },
    build: function (app) {
      var self = this;
      var ctx = this.ctx = Lab.scene(app, { cam: [0, 4.8, 4.6], target: [0, 1.6, -0.6], bg: 0x0d0a12, floor: 0x1e1814, floorY: -0.01, maxPolar: Math.PI * 0.49 });
      var S = ctx.scene;
      // dulapul (cabinetul) de lemn, cu picioare și cutia din spate
      var cab = this.cab = new THREE.Group(); S.add(cab);
      var woodM = new THREE.MeshPhysicalMaterial({ map: E.woodTex('#7a4a22', '#2c160a', 61), roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.35 });
      var PW = 2.2, PL = 4.4, top = 1.4;
      this.PW = PW; this.PL = PL;
      var tilt = new THREE.Group(); tilt.position.set(0, top, 0); tilt.rotation.x = 6.5 * Math.PI / 180; cab.add(tilt); this.tilt = tilt;
      var body = new THREE.Mesh(new THREE.BoxGeometry(PW + 0.3, 0.6, PL + 0.3), woodM); body.position.y = -0.3; body.castShadow = true; tilt.add(body);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) { var leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, top - 0.2, 0.12), E.mat.steel); leg.position.set(s[0] * (PW / 2), (top - 0.2) / 2, s[1] * (PL / 2 - 0.1)); leg.castShadow = true; cab.add(leg); });
      var backbox = new THREE.Mesh(new THREE.BoxGeometry(PW + 0.3, 1.5, 0.35), woodM); backbox.position.set(0, top + 0.55 + 0.75, -PL / 2 - 0.1); backbox.castShadow = true; cab.add(backbox);
      this.glassMat = new THREE.MeshStandardMaterial({ emissive: 0xffffff, emissiveIntensity: 0.9, color: 0x000000 });
      var glass = new THREE.Mesh(new THREE.PlaneGeometry(PW, 1.3), this.glassMat); glass.position.set(0, top + 1.3, -PL / 2 + 0.08); cab.add(glass);
      // terenul (desenat pentru fiecare epocă)
      this.pfMat = new THREE.MeshPhysicalMaterial({ roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.4 });
      var pf = new THREE.Mesh(new THREE.PlaneGeometry(PW, PL), this.pfMat); pf.rotation.x = -Math.PI / 2; pf.position.y = 0.002; pf.receiveShadow = true; tilt.add(pf);
      // marginea de sticlă (discretă)
      var glassTop = new THREE.Mesh(new THREE.PlaneGeometry(PW, PL), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.06, roughness: 0, clearcoat: 1, depthWrite: false }));
      glassTop.rotation.x = -Math.PI / 2; glassTop.position.y = 0.25; tilt.add(glassTop);
      this.dyn = new THREE.Group(); tilt.add(this.dyn);
      this.ball = Lab.ball(0.07); tilt.add(this.ball);
      this.era = '1947';
      this.over = Lab.overlay(app, '<h4>' + PB.t('h4Title') + '</h4><p id="h4Txt"></p><p id="h4Res" style="color:#ffe9b0;font-weight:700"></p>');
      Lab.controlsBar(app, '<button class="btn" id="h4a">' + PB.t('h4b1947') + '</button><button class="btn" id="h4b">' + PB.t('h4b1976') + '</button><button class="btn primary" id="h4Go">' + PB.t('play') + '</button>');
      Lab.readButtons(app, function () { return PB.t('h4Title') + '. ' + PB.t(self.era === '1947' ? 'h4Text1947' : 'h4Text1976'); });
      var h = app.side;
      h.querySelector('#h4a').onclick = function () { self.setEra('1947'); };
      h.querySelector('#h4b').onclick = function () { self.setEra('1976'); };
      h.querySelector('#h4Go').onclick = function () { PB.sfx.unlock(); self.play(); };
      app.panel.innerHTML = '<div class="cols"><div class="card"><div class="timeline"><span class="date">1942</span><span>' + (PB.lang === 'ro' ? 'interzis în New York' : 'banned in New York') + '</span><span class="date">1947</span><span>Humpty Dumpty · ' + (PB.lang === 'ro' ? 'primele palete' : 'first flippers') + '</span><span class="date">1976</span><span>Roger Sharpe</span></div></div><div class="card" id="h4Quiz"></div></div>';
      Lab.choice(app.panel.querySelector('#h4Quiz'), PB.t('h4Q'), PB.t('h4A').split('|'), 0, PB.t('h4Explain'));
      this.setEra('1947');
    },
    drawField: function (era) {
      var PW = this.PW, PL = this.PL;
      var tex = E.canvasTex(512, 1024, function (g, w, h) {
        if (era === '1947') {
          var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f1e3c2'); gr.addColorStop(1, '#e2c99a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
          g.strokeStyle = '#b5482e'; g.lineWidth = 6; g.strokeRect(16, 16, w - 32, h - 32);
          g.fillStyle = '#2f5d8a'; g.font = 'bold 44px Georgia'; g.textAlign = 'center'; g.fillText('1947', w / 2, 120);
          for (var i = 0; i < 18; i++) { g.fillStyle = i % 2 ? '#b5482e' : '#2f5d8a'; g.beginPath(); g.arc(80 + (i % 6) * 70, 260 + Math.floor(i / 6) * 220, 14, 0, 7); g.fill(); }
        } else {
          g.fillStyle = '#121a3a'; g.fillRect(0, 0, w, h);
          var R = E.rnd(2); for (var s = 0; s < 300; s++) { g.fillStyle = 'rgba(255,255,255,' + R() * 0.7 + ')'; g.fillRect(R() * w, R() * h, 2, 2); }
          g.strokeStyle = '#ff4fa3'; g.lineWidth = 8; g.beginPath(); g.arc(w / 2, h * 0.55, 160, 0, 7); g.stroke();
          g.fillStyle = '#ffd23f'; g.font = 'bold 50px sans-serif'; g.textAlign = 'center'; g.fillText('1976', w / 2, h * 0.57);
          ['#4fd1ff', '#ffd23f', '#4fd1ff'].forEach(function (c, i) { g.fillStyle = c; g.beginPath(); g.arc(w / 2 + (i - 1) * 110, 230, 22, 0, 7); g.fill(); });
        }
      });
      this.pfMat.map = tex; this.pfMat.needsUpdate = true;
      var bg = E.canvasTex(512, 300, function (g, w, h) {
        var gr = g.createLinearGradient(0, 0, 0, h);
        if (era === '1947') { gr.addColorStop(0, '#2f5d8a'); gr.addColorStop(1, '#162c44'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#ffe9b0'; g.font = 'bold 58px Georgia'; g.textAlign = 'center'; g.fillText('HUMPTY DUMPTY', w / 2, 130); g.font = '34px Georgia'; g.fillText('Gottlieb · 1947', w / 2, 200); }
        else { gr.addColorStop(0, '#3a0d4a'); gr.addColorStop(1, '#0d0a2a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd23f'; g.font = 'bold 56px sans-serif'; g.textAlign = 'center'; g.fillText('NEW YORK · 1976', w / 2, 130); g.fillStyle = '#ff4fa3'; g.font = '36px sans-serif'; g.fillText('THE CALLED SHOT', w / 2, 200); }
      });
      this.glassMat.emissiveMap = bg; this.glassMat.needsUpdate = true;
    },
    clearDyn: function () { var d = this.dyn; while (d.children.length) { var c = d.children.pop(); c.traverse(function (o) { if (o.geometry) o.geometry.dispose(); }); } },
    smallFlipper: function (x, z, dir) {
      var g = new THREE.Group(); g.position.set(x, 0, z);
      var s = new THREE.Shape(); s.absarc(0, 0, 0.06, Math.PI / 2, Math.PI * 1.5, false); s.absarc(0.32, 0, 0.03, -Math.PI / 2, Math.PI / 2, false); s.closePath();
      var geo = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: false }); geo.rotateX(Math.PI / 2); geo.translate(0, 0.07, 0);
      var m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: 0xf2efe6, clearcoat: 1 })); m.castShadow = true;
      var piv = new THREE.Group(); piv.add(m); g.add(piv);
      piv.rotation.y = dir > 0 ? 0.35 : Math.PI - 0.35;
      g.userData = { piv: piv, base: piv.rotation.y, dir: dir };
      this.dyn.add(g);
      return g;
    },
    post: function (x, z, col) {
      var p = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 10), E.mat.chrome); p.position.set(x, 0.06, z); this.dyn.add(p);
      var r = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.018, 8, 16), new THREE.MeshStandardMaterial({ color: col || 0xb5482e })); r.rotation.x = Math.PI / 2; r.position.set(x, 0.05, z); this.dyn.add(r);
    },
    setEra: function (era) {
      this.era = era; this.running = false;
      this.clearDyn(); this.drawField(era);
      this.over.querySelector('#h4Txt').innerHTML = PB.t(era === '1947' ? 'h4Text1947' : 'h4Text1976');
      this.over.querySelector('#h4Res').textContent = '';
      var PW = this.PW, PL = this.PL, self = this;
      // pereții laterali
      [-1, 1].forEach(function (s) { var w = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.15, PL), E.mat.steel); w.position.set(s * PW / 2, 0.075, 0); self.dyn.add(w); });
      if (era === '1947') {
        // 6 palete mici pe margini, îndreptate spre exterior (ca la Humpty Dumpty)
        this.flips = [
          this.smallFlipper(-0.55, -0.9, -1), this.smallFlipper(0.55, -0.9, 1),
          this.smallFlipper(-0.55, 0.3, -1), this.smallFlipper(0.55, 0.3, 1),
          this.smallFlipper(-0.55, 1.4, -1), this.smallFlipper(0.55, 1.4, 1)
        ];
        [[-0.2, -1.6], [0.25, -1.3], [0, -0.3], [-0.3, 0.9], [0.3, 0.9], [0, 1.9]].forEach(function (p) { self.post(p[0], p[1]); });
        this.path = new THREE.CatmullRomCurve3([[0.0, -2.1], [-0.35, -1.25], [-0.62, -0.98], [-0.2, -0.45], [0.48, 0.18], [0.62, 0.32], [0.1, 0.9], [-0.5, 1.32], [-0.62, 1.44], [-0.1, 1.9], [0.15, 2.3]].map(function (p) { return new THREE.Vector3(p[0], 0.07, p[1]); }));
        this.kicks = [{ s: 0.2, f: 0 }, { s: 0.48, f: 3 }, { s: 0.78, f: 4 }];
      } else {
        // culoarul de lansare, 3 culoare sus, 2 palete jos
        var lane = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, PL - 0.6), E.mat.steel); lane.position.set(PW / 2 - 0.22, 0.06, 0.3); this.dyn.add(lane);
        [-0.33, -0.11, 0.11, 0.33].forEach(function (x) { var g = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.1, 0.45), E.mat.chrome); g.position.set(x * 1.0, 0.05, -1.55); self.dyn.add(g); });
        this.laneLights = [-0.22, 0, 0.22].map(function (x) {
          var m = new THREE.Mesh(new THREE.CircleGeometry(0.06, 20), new THREE.MeshStandardMaterial({ color: 0x221a00, emissive: 0xffd23f, emissiveIntensity: 0.15 }));
          m.rotation.x = -Math.PI / 2; m.position.set(x, 0.004, -1.25); self.dyn.add(m); return m;
        });
        var arrow = E.textSprite('⬇', { height: 0.3, bg: false, color: '#ff4fa3' }); arrow.position.set(0, 0.5, -1.95); arrow.visible = false; this.dyn.add(arrow); this.arrow = arrow;
        var plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 10), E.mat.chrome); plunger.rotation.x = Math.PI / 2; plunger.position.set(PW / 2 - 0.11, 0.07, PL / 2 + 0.05); this.dyn.add(plunger); this.plunger = plunger;
        var knob = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), new THREE.MeshPhysicalMaterial({ color: 0xff4fa3, clearcoat: 1 })); knob.position.set(PW / 2 - 0.11, 0.07, PL / 2 + 0.3); this.dyn.add(knob); this.knob = knob;
        this.flips = [this.smallFlipper(-0.55, 1.75, 1), this.smallFlipper(0.55, 1.75, -1)];
        this.flips[0].userData.piv.rotation.y = 0.5; this.flips[1].userData.piv.rotation.y = Math.PI - 0.5;
        var x0 = PW / 2 - 0.11;
        this.path = new THREE.CatmullRomCurve3([[x0, 2.05], [x0, 0.5], [x0, -1.3], [x0 - 0.05, -1.85], [x0 - 0.3, -2.08], [0.35, -2.12], [0.08, -2.0], [0.0, -1.7], [0.0, -1.3], [0.0, -0.9]].map(function (p) { return new THREE.Vector3(p[0], 0.07, p[1]); }));
      }
      this.ball.position.copy(this.path.getPointAt(0));
    },
    play: function () {
      this.setEra(this.era);
      this.running = true; this.t = 0; this.s = 0; this.kicked = {}; this.launched = false; this.lit = false;
      if (this.era === '1976') { this.arrow.visible = true; this.over.querySelector('#h4Res').textContent = PB.t('h4Call'); this.pull = 0; }
    },
    update: function (dt) {
      if (!this.running) return;
      this.t += dt;
      var self = this;
      if (this.era === '1947') {
        this.s = Math.min(1, this.s + dt * 0.16);
        this.kicks.forEach(function (k) {
          var fl = self.flips[k.f];
          var near = Math.abs(self.s - k.s) < 0.035;
          fl.userData.piv.rotation.y = fl.userData.base + (near ? -0.6 * fl.userData.dir : 0);
          if (near && !self.kicked[k.f]) { self.kicked[k.f] = true; PB.sfx.flipper(); }
        });
        this.ball.position.copy(this.path.getPointAt(this.s));
        if (this.s >= 1) { this.running = false; PB.sfx.drain(); }
      } else {
        if (this.t < 1.4) { // tragerea arcului
          this.pull = Math.min(1, this.t / 1.2);
          this.knob.position.z = this.PL / 2 + 0.3 + this.pull * 0.2; this.plunger.position.z = this.PL / 2 + 0.05 + this.pull * 0.2;
          this.arrow.position.y = 0.5 + Math.sin(this.t * 8) * 0.05;
          return;
        }
        if (!this.launched) { this.launched = true; PB.sfx.plunger(0.7); this.knob.position.z = this.PL / 2 + 0.3; this.plunger.position.z = this.PL / 2 + 0.05; }
        var sp = this.s < 0.55 ? 0.55 : 0.32;
        this.s = Math.min(1, this.s + dt * sp);
        this.ball.position.copy(this.path.getPointAt(this.s));
        if (this.s > 0.78 && !this.lit) { this.lit = true; this.laneLights[1].material.emissiveIntensity = 2.5; PB.sfx.rampDone(); this.over.querySelector('#h4Res').textContent = PB.t('h4Done'); this.arrow.visible = false; }
        if (this.s >= 1) { this.running = false; this.launched = false; this.lit = false; }
      }
    }
  };

  PB.History = Lab.makeMode([H1, H2, H3, H4]);
})(window.PB);
