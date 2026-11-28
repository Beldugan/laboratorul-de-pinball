/* Zona de antrenament: 4 scene 3D despre ricoșeu, unghiul de impact, pierderea de energie și paletă. */
(function (PB) {
  'use strict';
  var E = PB.E, Lab = PB.Lab;

  PB.addStrings({
    ro: {
      t1: '↗️ Ricoșeul', t2: '🔴 Tamponul rotund', t3: '⚡ Energia care se pierde', t4: '🦶 Paleta',
      launch: '▶ Lansează', angleFromNormal: 'Unghiul față de normală',
      // T1
      t1Title: 'Ricoșeul: unghiul de impact = unghiul de ricoșeu',
      t1Text: 'Linia punctată roșie arată încotro ochește tunul. Bila pleacă spre perete. Linia punctată albastră este <b>normala</b>: o linie perpendiculară pe perete, exact în punctul unde lovește bila. Unghiul cu care bila vine față de normală (<b>unghiul de impact</b>) este egal cu unghiul cu care pleacă (<b>unghiul de ricoșeu</b>).',
      t1Real: 'Perete real (cauciuc)', t1Chal: '🎯 Provocarea cupei', t1Mirror: '🪞 Trucul oglinzii',
      t1RealNote: 'La un perete real, bila pierde o parte din viteza care intră în perete. De aceea pleacă puțin mai „culcată”: ricoșeul e mai mare decât impactul, iar energia scade.',
      t1ChalText: 'Alege unghiul ca bila să intre în cupă după un singur ricoșeu. Ai 3 încercări pentru o stea.',
      t1MirrorText: 'Trucul oglinzii: imaginează-ți cupa „în spatele” peretelui, ca într-o oglindă. Ochește drept spre cupa din oglindă: bila lovește peretele exact unde trebuie!',
      t1Hit: 'Impact {a}° → ricoșeu {b}° · energie păstrată {e}%',
      t1In: 'Bravo, în cupă! ⭐', t1Miss: 'Pe lângă. Mai încearcă (încercarea {n} din 3).', t1Lost: 'Încercările s-au terminat. Apasă din nou pe Provocare pentru o cupă nouă.',
      t1Q: 'Bila lovește un perete ideal la 25° față de normală. La ce unghi pleacă?',
      t1Panel: '<h3>Unde vezi ricoșeul</h3><p>Biliardul, fotbalul (mingea care ricoșează din bară), lumina într-o oglindă, sunetul care face ecou, chiar și radarul și sonarul: toate urmează aceeași regulă.</p><p class="formula">unghiul de impact = unghiul de ricoșeu</p><p>La pinball, pereții, stâlpii și paletele sunt „oglinzile” bilei.</p>',
      // T2
      t2Title: 'Tamponul rotund: unde e normala?',
      t2Text: 'La un obiect rotund, <b>normala trece mereu prin centrul lui</b>. Dacă bila lovește tamponul pe lângă mijloc, normala e înclinată și bila ricoșează lateral. Tamponul are și un arc electric: împinge bila, așa că ea pleacă <b>mai repede</b> decât a venit.',
      t2Offset: 'Unde lovește (stânga ← → dreapta)',
      t2Hit: 'Impact {a}° → ricoșeu {b}° · viteză {v1} → {v2} m/s · energie {e}%',
      t2Q: 'Bila lovește tamponul exact în mijloc. Încotro pleacă?', t2Back: 'înapoi, pe unde a venit', t2Left: 'spre stânga', t2Right: 'spre dreapta',
      t2Explain: 'Normala trece prin centru și e chiar pe drumul bilei: unghiul de impact e 0°, deci și ricoșeul e 0°.',
      t2Panel: '<h3>De ce tampoanele sunt rotunde</h3><p>Pentru că trimit bila în direcții diferite după cum le atinge: un mic pas la stânga sau la dreapta schimbă mult ricoșeul. De aceea, între trei tampoane, bila pare că „dansează”.</p><p class="formula">energie păstrată = (viteza după ÷ viteza înainte)²</p><p>La un tampon rezultatul e mai mare de 100%: energia vine de la arcul electric din interior.</p>',
      // T3
      t3Title: 'Energia care se pierde la fiecare lovitură',
      t3Text: 'Patru bile identice cad de la <b>1 metru</b> pe materiale diferite. Cât de sus sare bila arată câtă energie a păstrat: dacă sare 72 cm, a păstrat 72% din energie. Restul s-a transformat în căldură, sunet și deformare.',
      t3Drop: '▶ Dă drumul bilelor', t3Slow: 'Încetinitor',
      t3Mats: 'oțel|cauciuc de pinball|lemn|burete', t3Bounce: 'Săritura',
      t3Q: 'Pe cauciuc, bila sare întâi 72 cm (păstrează 72%). Cât sare la a doua săritură? (cm)',
      t3Explain: '72% din 72 cm ≈ 52 cm.',
      t3Panel: '<h3>Regula energiei</h3><p>La fiecare lovitură, bila păstrează <b>aceeași parte</b> din energie. Pe cauciucul de pinball: 100 → 72 → 52 → 37 cm…</p><p class="formula">înălțimea următoare = înălțimea de acum × energia păstrată</p><p>De aceea, pe masa de pinball, cauciucurile fac bila să sară, iar pereții de lemn o „liniștesc”.</p>',
      // T4
      t4Title: 'Paleta: unde lovești contează',
      t4Text: 'Bila se rostogolește pe paletă de la ax spre vârf. Alege în ce moment apeși. Vârful paletei se mișcă cel mai repede (<b>viteza = viteza de rotire × distanța de la ax</b>), dar direcția în care pleacă bila se schimbă și ea.',
      t4Where: 'Apăs când bila e la', t4Shot: '▶ Lovește!',
      t4Res: 'Bila a plecat cu {v} m/s, la {a}° față de verticală, spre {side}.',
      t4Left: 'stânga', t4Right: 'dreapta', t4Center: 'centru',
      t4Q: 'Vârful paletei e la 7,5 cm de ax, iar paleta se rotește cu 26 de radiani pe secundă. Cu ce viteză se mișcă vârful? (m/s, cu o zecimală)',
      t4Explain: '26 × 0,075 m ≈ 2,0 m/s.',
      t4Panel: '<h3>Truc de jucător</h3><p>Dacă apeși <b>devreme</b> (bila e aproape de ax), bila pleacă spre partea opusă a mesei. Dacă apeși <b>târziu</b> (bila e spre vârf), pleacă mai spre mijloc și mai repede. Jucătorii buni prind bila pe paletă („cradle”), așteaptă, și abia apoi ochesc.</p>'
    },
    en: {
      t1: '↗️ The bounce', t2: '🔴 The round bumper', t3: '⚡ Energy that gets lost', t4: '🦶 The flipper',
      launch: '▶ Launch', angleFromNormal: 'Angle from the normal',
      t1Title: 'The bounce: angle of impact = angle of bounce',
      t1Text: 'The red dotted line shows where the cannon is aiming. The ball rolls towards the wall. The blue dotted line is the <b>normal</b>: a line at right angles to the wall, exactly where the ball hits. The angle the ball arrives at, measured from the normal (<b>angle of impact</b>), equals the angle it leaves at (<b>angle of bounce</b>).',
      t1Real: 'Real wall (rubber)', t1Chal: '🎯 Cup challenge', t1Mirror: '🪞 Mirror trick',
      t1RealNote: 'At a real wall the ball loses part of the speed going into the wall. That is why it leaves a little "flatter": the bounce angle is bigger than the impact angle, and energy drops.',
      t1ChalText: 'Choose the angle so the ball drops into the cup after one bounce. You have 3 tries for a star.',
      t1MirrorText: 'The mirror trick: imagine the cup "behind" the wall, as in a mirror. Aim straight at the mirror cup: the ball hits the wall exactly where it should!',
      t1Hit: 'Impact {a}° → bounce {b}° · energy kept {e}%',
      t1In: 'Well done, in the cup! ⭐', t1Miss: 'Missed. Try again (try {n} of 3).', t1Lost: 'No tries left. Press Challenge again for a new cup.',
      t1Q: 'The ball hits a perfect wall at 25° from the normal. At what angle does it leave?',
      t1Panel: '<h3>Where you see bounces</h3><p>Snooker, football (the ball bouncing off the post), light in a mirror, sound making an echo, even radar and sonar: they all follow the same rule.</p><p class="formula">angle of impact = angle of bounce</p><p>In pinball, the walls, posts and flippers are the ball\'s "mirrors".</p>',
      t2Title: 'The round bumper: where is the normal?',
      t2Text: 'For a round object, <b>the normal always goes through its centre</b>. If the ball hits the bumper off-centre, the normal is tilted and the ball bounces sideways. The bumper also has an electric kicker: it pushes the ball, so it leaves <b>faster</b> than it arrived.',
      t2Offset: 'Where it hits (left ← → right)',
      t2Hit: 'Impact {a}° → bounce {b}° · speed {v1} → {v2} m/s · energy {e}%',
      t2Q: 'The ball hits the bumper exactly in the middle. Where does it go?', t2Back: 'straight back', t2Left: 'to the left', t2Right: 'to the right',
      t2Explain: 'The normal goes through the centre and lies right on the ball\'s path: the impact angle is 0°, so the bounce is 0° too.',
      t2Panel: '<h3>Why bumpers are round</h3><p>Because they send the ball in different directions depending on where it touches: a tiny step left or right changes the bounce a lot. That is why, between three bumpers, the ball seems to "dance".</p><p class="formula">energy kept = (speed after ÷ speed before)²</p><p>At a bumper the result is more than 100%: the energy comes from the electric kicker inside.</p>',
      t3Title: 'Energy lost at every hit',
      t3Text: 'Four identical balls fall from <b>1 metre</b> onto different materials. How high the ball bounces shows how much energy it kept: if it bounces 72 cm, it kept 72% of its energy. The rest turned into heat, sound and squashing.',
      t3Drop: '▶ Drop the balls', t3Slow: 'Slow motion',
      t3Mats: 'steel|pinball rubber|wood|sponge', t3Bounce: 'Bounce',
      t3Q: 'On rubber the ball first bounces 72 cm (it keeps 72%). How high is the second bounce? (cm)',
      t3Explain: '72% of 72 cm ≈ 52 cm.',
      t3Panel: '<h3>The energy rule</h3><p>At every hit the ball keeps <b>the same share</b> of its energy. On pinball rubber: 100 → 72 → 52 → 37 cm…</p><p class="formula">next height = height now × energy kept</p><p>That is why, on a pinball table, rubbers make the ball bounce, while wooden walls "calm it down".</p>',
      t4Title: 'The flipper: where you hit matters',
      t4Text: 'The ball rolls along the flipper from the pivot to the tip. Choose when to press. The tip moves fastest (<b>speed = turning speed × distance from the pivot</b>), but the direction the ball leaves in changes too.',
      t4Where: 'I press when the ball is at', t4Shot: '▶ Flip!',
      t4Res: 'The ball left at {v} m/s, {a}° from straight up, towards the {side}.',
      t4Left: 'left', t4Right: 'right', t4Center: 'centre',
      t4Q: 'The flipper tip is 7.5 cm from the pivot and the flipper turns at 26 radians per second. How fast does the tip move? (m/s, one decimal)',
      t4Explain: '26 × 0.075 m ≈ 2.0 m/s.',
      t4Panel: '<h3>Player\'s trick</h3><p>If you press <b>early</b> (the ball is near the pivot), the ball goes to the opposite side of the table. If you press <b>late</b> (the ball is near the tip), it goes more towards the middle and faster. Good players catch the ball on the flipper (a "cradle"), wait, and only then aim.</p>'
    }
  });

  /* ================= T1: ricoșeul pe perete ================= */
  var T1 = {
    id: 'bounce', title: function () { return PB.t('t1'); },
    build: function (app) {
      var self = this;
      var ctx = this.ctx = Lab.scene(app, { cam: [0.5, 9.5, 9.2], target: [0, 0, -0.3] });
      var S = ctx.scene;
      Lab.bench(ctx, 12, 8, 0);
      // placa de joc (lemn deschis, lăcuit)
      var board = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.12, 6.4), new THREE.MeshPhysicalMaterial({ map: E.woodTex('#c69c6d', '#7a5330', 17), roughness: 0.45, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.4 }));
      board.position.y = 0.06; board.receiveShadow = true; S.add(board);
      this.Y = 0.12;
      this.wallZ = -2.6; this.R = 0.2;
      // peretele: șină de oțel + bandă de cauciuc
      var rail = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.45, 0.25), E.mat.steel); rail.position.set(0, this.Y + 0.22, this.wallZ - 0.2); rail.castShadow = true; S.add(rail);
      var rub = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.22, 0.08), new THREE.MeshPhysicalMaterial({ color: 0x1a1a1a, roughness: 0.6 })); rub.position.set(0, this.Y + 0.15, this.wallZ - 0.04); S.add(rub);
      // tunul de lansare (alamă)
      this.L = { x: -3.2, z: 2.2 };
      var launcher = this.launcher = new THREE.Group();
      var base = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.12, 32), E.mat.darkBrass); base.position.y = 0.06; launcher.add(base);
      var tube = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.9, 24, 1, true), E.mat.brass); tube.rotation.x = Math.PI / 2; tube.position.set(0, 0.28, -0.25); launcher.add(tube);
      var ring = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.035, 10, 24), E.mat.brass); ring.position.set(0, 0.28, -0.7); launcher.add(ring);
      launcher.position.set(this.L.x, this.Y, this.L.z); S.add(launcher);
      launcher.traverse(function (o) { if (o.isMesh) o.castShadow = true; });
      this.ball = Lab.ball(this.R, S);
      this.ball.position.set(this.L.x, this.Y + this.R, this.L.z);
      // cupa (pentru provocare)
      var cup = this.cup = new THREE.Group();
      var cr = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.05, 12, 40), E.mat.brass); cr.rotation.x = Math.PI / 2; cup.add(cr);
      var hole = new THREE.Mesh(new THREE.CircleGeometry(0.33, 32), new THREE.MeshBasicMaterial({ color: 0x050505 })); hole.rotation.x = -Math.PI / 2; hole.position.y = 0.005; cup.add(hole);
      cup.position.y = this.Y + 0.01; cup.visible = false; S.add(cup);
      this.ghost = cup.clone(); this.ghost.traverse(function (o) { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.35; } }); S.add(this.ghost); this.ghost.visible = false;
      this.marks = new THREE.Group(); S.add(this.marks);
      this.angle = 35; this.real = false; this.mode = 'free'; this.tries = 0; this.anim = null;
      // interfața
      this.over = Lab.overlay(app, '<h4>' + PB.t('t1Title') + '</h4><p>' + PB.t('t1Text') + '</p><p id="t1Res" class="t-big" style="text-align:left;min-width:0"></p>');
      this.bar = Lab.controlsBar(app,
        '<label>' + PB.t('angleFromNormal') + ' <input type="range" id="t1Ang" min="5" max="75" value="35"> <span class="t-big" id="t1AngV">35°</span></label>' +
        '<button class="btn primary" id="t1Go">' + PB.t('launch') + '</button>' +
        '<label class="chk"><input type="checkbox" id="t1Real"> ' + PB.t('t1Real') + '</label>' +
        '<button class="btn teal" id="t1Chal">' + PB.t('t1Chal') + '</button>' +
        '<button class="btn" id="t1Mir" style="display:none">' + PB.t('t1Mirror') + '</button>');
      Lab.readButtons(app, function () { return PB.t('t1Title') + '. ' + PB.t('t1Text') + (self.mode === 'chal' ? ' ' + PB.t('t1ChalText') : ''); });
      var h = app.side;
      h.querySelector('#t1Ang').oninput = function (e) { self.angle = +e.target.value; h.querySelector('#t1AngV').textContent = self.angle + '°'; self.aim(); };
      h.querySelector('#t1Go').onclick = function () { PB.sfx.unlock(); self.fire(); };
      h.querySelector('#t1Real').onchange = function (e) { self.real = e.target.checked; self.aim(); if (self.real) self.over.querySelector('#t1Res').innerHTML = '<span style="font-size:.85rem">' + PB.t('t1RealNote') + '</span>'; };
      h.querySelector('#t1Chal').onclick = function () { self.challenge(); };
      h.querySelector('#t1Mir').onclick = function () { self.showMirror(); };
      this.resEl = this.over.querySelector('#t1Res');
      // panoul de sub scenă
      app.panel.innerHTML = '<div class="cols"><div class="card">' + PB.t('t1Panel') + '</div><div class="card" id="t1Quiz"></div></div>';
      Lab.quiz(app.panel.querySelector('#t1Quiz'), PB.t('t1Q'), 25, 0.5, '');
      this.aim();
    },
    dir: function () { var a = E.rad(this.angle); return { x: Math.sin(a), z: -Math.cos(a) }; },
    path: function () {
      var d = this.dir(), L = this.L, zc = this.wallZ + this.R;
      var t = (L.z - zc) / -d.z, P = { x: L.x + d.x * t, z: zc };
      var e = this.real ? 0.8 : 1;
      var out = { x: d.x, z: -d.z * e }, ol = Math.hypot(out.x, out.z);
      var energy = (out.x * out.x + out.z * out.z);
      out.x /= ol; out.z /= ol;
      var aOut = E.deg(Math.atan2(out.x, out.z));
      return { P: P, d: d, out: out, aOut: aOut, energy: energy, speedK: ol };
    },
    clearMarks: function () { var m = this.marks; while (m.children.length) { var c = m.children.pop(); if (c.geometry) c.geometry.dispose(); } },
    aim: function () {
      this.launcher.rotation.y = -E.rad(this.angle);
      this.clearMarks();
      var p = this.path(), Y = this.Y + 0.03, P = p.P;
      // linia de ochire (punctată)
      this.marks.add(E.dashed([new THREE.Vector3(this.L.x, Y, this.L.z), new THREE.Vector3(P.x, Y, P.z)], 0xc81e1e, 0.16, 0.04));
    },
    drawImpact: function (p) {
      var Y = this.Y + 0.02, P = p.P, m = this.marks;
      var prot = Lab.protractor(1.25); prot.position.set(P.x, Y + 0.005, P.z + 0.0); m.add(prot);
      prot.rotation.z = Math.PI; // 0° pe normală, deschis spre masă
      m.add(E.dashed([new THREE.Vector3(P.x, Y + 0.01, P.z), new THREE.Vector3(P.x, Y + 0.01, P.z + 2.0)], 0x1d3fbf, 0.14, 0.04));
      var aIn = this.angle, aOut = p.aOut;
      // arcele unghiurilor (de la normală spre direcția de venire și cea de plecare)
      var base = Math.PI / 2; // direcția +z
      m.add(E.angleArc(P.x, P.z, Y + 0.02, base, base + E.rad(aIn), 0.95, 0x1d3fbf));
      m.add(E.angleArc(P.x, P.z, Y + 0.02, base, base - E.rad(aOut), 0.8, 0x0f7a35));
      var l1 = E.textSprite(Math.round(aIn) + '°', { height: 0.42, color: '#9fd0ff' }); l1.position.set(P.x - Math.sin(E.rad(aIn / 2)) * 1.35, Y + 0.35, P.z + Math.cos(E.rad(aIn / 2)) * 1.35); m.add(l1);
      var l2 = E.textSprite(Math.round(aOut) + '°', { height: 0.42, color: '#a8f0bb' }); l2.position.set(P.x + Math.sin(E.rad(aOut / 2)) * 1.2, Y + 0.35, P.z + Math.cos(E.rad(aOut / 2)) * 1.2); m.add(l2);
    },
    fire: function () {
      this.aim();
      var p = this.path();
      this.anim = { t: 0, p: p, phase: 0, pos: { x: this.L.x, z: this.L.z }, v: 4.2, trail: [new THREE.Vector3(this.L.x, this.Y + 0.03, this.L.z)] };
      this.resEl.innerHTML = '';
    },
    challenge: function () {
      this.mode = 'chal'; this.tries = 0;
      var opts = [15, 20, 25, 30, 35, 40], th = opts[Math.floor(Math.random() * opts.length)];
      var d = this.L.z - (this.wallZ + this.R);
      this.cupX = this.L.x + 2 * d * Math.tan(E.rad(th));
      this.cup.position.set(this.cupX, this.Y + 0.01, this.L.z); this.cup.visible = true;
      this.ghost.position.set(this.cupX, this.Y + 0.01, 2 * (this.wallZ + this.R) - this.L.z); this.ghost.visible = false;
      this.app.side.querySelector('#t1Mir').style.display = '';
      this.resEl.innerHTML = '<span style="font-size:.9rem">' + PB.t('t1ChalText') + '</span>';
      if (this.mirrorLine) { this.ctx.scene.remove(this.mirrorLine); this.mirrorLine = null; }
    },
    showMirror: function () {
      this.ghost.visible = true;
      if (this.mirrorLine) this.ctx.scene.remove(this.mirrorLine);
      var Y = this.Y + 0.04;
      this.mirrorLine = E.dashed([new THREE.Vector3(this.L.x, Y, this.L.z), new THREE.Vector3(this.ghost.position.x, Y, this.ghost.position.z)], 0x6d28d9, 0.16, 0.04);
      this.ctx.scene.add(this.mirrorLine);
      this.resEl.innerHTML = '<span style="font-size:.9rem">' + PB.t('t1MirrorText') + '</span>';
    },
    update: function (dt) {
      var a = this.anim; if (!a) return;
      var step = a.v * dt, p = a.p;
      if (a.phase === 0) {
        a.pos.x += p.d.x * step; a.pos.z += p.d.z * step;
        if (a.pos.z <= p.P.z) {
          a.pos.x = p.P.x; a.pos.z = p.P.z; a.phase = 1; a.v *= p.speedK;
          PB.sfx.wall(8); this.drawImpact(p);
          this.resEl.innerHTML = PB.t('t1Hit', { a: Math.round(this.angle), b: Math.round(p.aOut), e: Math.round(p.energy * 100) });
        }
      } else {
        a.pos.x += p.out.x * step; a.pos.z += p.out.z * step;
        if (this.mode === 'chal' && Math.abs(a.pos.z - this.L.z) < 0.1) {
          var ok = Math.abs(a.pos.x - this.cupX) < 0.3;
          this.tries++;
          if (ok) { this.resEl.innerHTML = '<span class="ok">' + PB.t('t1In') + '</span>'; PB.sfx.good(); this.ball.position.y = this.Y - 0.1; this.anim = null; this.mode = 'free'; return; }
          this.resEl.innerHTML = '<span class="no">' + (this.tries >= 3 ? PB.t('t1Lost') : PB.t('t1Miss', { n: this.tries + 1 })) + '</span>';
          PB.sfx.bad();
          if (this.tries >= 3) { this.mode = 'free'; this.cup.visible = false; }
          this.anim = null; this.ball.position.set(this.L.x, this.Y + this.R, this.L.z); return;
        }
        if (Math.abs(a.pos.x) > 5.1 || a.pos.z > 3.1) { this.anim = null; var self = this; setTimeout(function () { if (!self.anim) self.ball.position.set(self.L.x, self.Y + self.R, self.L.z); }, 900); }
      }
      this.ball.position.set(a.pos.x, this.Y + this.R, a.pos.z);
      this.ball.rotation.z -= step / this.R;
      a.trail.push(new THREE.Vector3(a.pos.x, this.Y + 0.03, a.pos.z));
      if (a.trail.length % 6 === 0) {
        if (this.trailLine) { this.marks.remove(this.trailLine); this.trailLine.geometry.dispose(); }
        this.trailLine = E.ribbon(a.trail.filter(function (p, i) { return i % 3 === 0; }).concat([a.trail[a.trail.length - 1]]), 0xd9480f, 0.035); this.marks.add(this.trailLine);
      }
    }
  };

  /* ================= T2: tamponul rotund ================= */
  var T2 = {
    id: 'bumper', title: function () { return PB.t('t2'); },
    build: function (app) {
      var self = this;
      var ctx = this.ctx = Lab.scene(app, { cam: [0, 7.5, 6.2], target: [0, 0, 0.2], minDist: 2 });
      var S = ctx.scene;
      Lab.bench(ctx, 9, 7, 0);
      var board = new THREE.Mesh(new THREE.BoxGeometry(8, 0.12, 6), new THREE.MeshPhysicalMaterial({ map: PB.Art.playfield('astrolab'), roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.4 }));
      board.position.y = 0.06; board.receiveShadow = true; S.add(board);
      this.Y = 0.12; this.R = 0.22; this.BR = 0.52;
      this.bumper = Lab.bumper('astrolab'); this.bumper.position.set(0, this.Y, -0.6); S.add(this.bumper);
      this.C = { x: 0, z: -0.6 };
      this.ball = Lab.ball(this.R, S);
      this.marks = new THREE.Group(); S.add(this.marks);
      this.offset = 0.35; this.anim = null; this.flash = 0;
      this.over = Lab.overlay(app, '<h4>' + PB.t('t2Title') + '</h4><p>' + PB.t('t2Text') + '</p><p id="t2Res" class="t-big" style="text-align:left;min-width:0;font-size:.95rem"></p>');
      Lab.controlsBar(app, '<label>' + PB.t('t2Offset') + ' <input type="range" id="t2Off" min="-90" max="90" value="35"> <span class="t-big" id="t2OffV"></span></label><button class="btn primary" id="t2Go">' + PB.t('launch') + '</button>');
      Lab.readButtons(app, function () { return PB.t('t2Title') + '. ' + PB.t('t2Text'); });
      var h = app.side;
      h.querySelector('#t2Off').oninput = function (e) { self.offset = +e.target.value / 100; self.reset(); };
      h.querySelector('#t2Go').onclick = function () { PB.sfx.unlock(); self.fire(); };
      this.resEl = this.over.querySelector('#t2Res');
      app.panel.innerHTML = '<div class="cols"><div class="card">' + PB.t('t2Panel') + '</div><div class="card" id="t2Quiz"></div></div>';
      Lab.choice(app.panel.querySelector('#t2Quiz'), PB.t('t2Q'), [PB.t('t2Back'), PB.t('t2Left'), PB.t('t2Right')], 0, PB.t('t2Explain'));
      this.reset();
    },
    geo: function () {
      var rr = this.BR + this.R, x0 = this.C.x + this.offset * rr;
      var dz = Math.sqrt(Math.max(0, rr * rr - (x0 - this.C.x) * (x0 - this.C.x)));
      var P = { x: x0, z: this.C.z + dz };
      var n = { x: (P.x - this.C.x) / rr, z: (P.z - this.C.z) / rr };
      var v = { x: 0, z: -1 }, vin = 3.0;
      var vn = v.x * n.x + v.z * n.z;
      var tx = v.x - vn * n.x, tz = v.z - vn * n.z;
      var vnOut = Math.max(0.6 * -vn * vin, 3.4) / vin;          // arcul tamponului
      var out = { x: tx + vnOut * n.x, z: tz + vnOut * n.z }, ol = Math.hypot(out.x, out.z);
      var aIn = E.deg(Math.acos(Math.min(1, -vn)));
      var aOut = E.deg(Math.acos(Math.min(1, (out.x * n.x + out.z * n.z) / ol)));
      return { P: P, n: n, out: { x: out.x / ol, z: out.z / ol }, vin: vin, vout: ol * vin, aIn: aIn, aOut: aOut };
    },
    clearMarks: function () { var m = this.marks; while (m.children.length) { var c = m.children.pop(); if (c.geometry) c.geometry.dispose(); } },
    reset: function () {
      var g = this.geo();
      this.app.side.querySelector('#t2OffV').textContent = Math.round(g.aIn) + '°';
      this.ball.position.set(g.P.x, this.Y + this.R, 2.6);
      this.anim = null; this.clearMarks();
      var Y = this.Y + 0.03;
      this.marks.add(E.dashed([new THREE.Vector3(g.P.x, Y, 2.6), new THREE.Vector3(g.P.x, Y, g.P.z)], 0x6fb8ff, 0.1));
    },
    fire: function () { this.reset(); this.anim = { phase: 0, g: this.geo(), z: 2.6, t: 0 }; this.resEl.innerHTML = ''; },
    drawImpact: function (g) {
      var Y = this.Y + 0.6, m = this.marks, P = g.P, C = this.C;
      // normala: din centru prin punctul de contact
      m.add(E.dashed([new THREE.Vector3(C.x, Y, C.z), new THREE.Vector3(P.x + g.n.x * 1.6, Y, P.z + g.n.z * 1.6)], 0xffffff, 0.08));
      m.add(E.arrow(new THREE.Vector3(P.x, Y, P.z + 1.4), new THREE.Vector3(0, 0, -1), 1.3, 0x6fb8ff));
      m.add(E.arrow(new THREE.Vector3(P.x, Y, P.z), new THREE.Vector3(g.out.x, 0, g.out.z), 1.3 * g.vout / g.vin, 0x6fdc8c));
      var nA = Math.atan2(g.n.z, g.n.x);
      m.add(E.angleArc(P.x, P.z, Y, nA, Math.PI / 2, 0.7, 0x6fb8ff));
      m.add(E.angleArc(P.x, P.z, Y, nA, Math.atan2(g.out.z, g.out.x), 0.55, 0x6fdc8c));
      var lab = E.textSprite(Math.round(g.aIn) + '° → ' + Math.round(g.aOut) + '°', { height: 0.36 });
      lab.position.set(P.x + g.n.x * 1.9, Y + 0.3, P.z + g.n.z * 1.9); m.add(lab);
    },
    update: function (dt) {
      var a = this.anim;
      if (this.flash > 0) { this.flash -= dt; }
      this.bumper.userData.body.emissiveIntensity = 0.5 + Math.max(0, this.flash) * 12;
      this.bumper.userData.cap.position.y = 0.42 - Math.max(0, this.flash) * 0.3;
      if (!a) return;
      var g = a.g;
      if (a.phase === 0) {
        a.z -= g.vin * dt * 0.9;
        if (a.z <= g.P.z) {
          a.z = g.P.z; a.phase = 1; a.x = g.P.x; this.flash = 0.18; PB.sfx.bumper(); this.drawImpact(g);
          var e = (g.vout * g.vout) / (g.vin * g.vin);
          this.resEl.innerHTML = PB.t('t2Hit', { a: Math.round(g.aIn), b: Math.round(g.aOut), v1: PB.num(g.vin * 0.5), v2: PB.num(g.vout * 0.5), e: Math.round(e * 100) });
        }
        this.ball.position.set(g.P.x, this.Y + this.R, a.z);
      } else {
        a.t += dt;
        a.x += g.out.x * g.vout * dt * 0.9; a.z += g.out.z * g.vout * dt * 0.9;
        this.ball.position.set(a.x, this.Y + this.R, a.z);
        if (Math.abs(a.x) > 4.2 || a.z > 3.2 || a.z < -3.2 || a.t > 3) this.anim = null;
      }
    }
  };

  /* ================= T3: energia care se pierde ================= */
  var T3 = {
    id: 'energy', title: function () { return PB.t('t3'); },
    build: function (app) {
      var self = this;
      var ctx = this.ctx = Lab.scene(app, { cam: [0, 1.95, 5.5], target: [-0.1, 0.6, 0], maxPolar: Math.PI * 0.62, fov: 40, minDist: 1.5 });
      var S = ctx.scene;
      Lab.bench(ctx, 8, 3, 0);
      // rigla de 1 m (fundal)
      var RH = 1.25;
      var rulerTex = E.canvasTex(256, 2048, function (g, w, h) {
        g.fillStyle = '#efe4c8'; g.fillRect(0, 0, w, h);
        g.fillStyle = '#222'; g.font = 'bold 54px sans-serif';
        for (var cm = 0; cm <= 100; cm++) {
          var y = h * (1 - (0.14 + cm / 100) / RH);
          var L = cm % 10 === 0 ? 120 : cm % 5 === 0 ? 80 : 40;
          g.fillRect(0, y - 2, L, cm % 10 === 0 ? 6 : 3);
          if (cm % 10 === 0) g.fillText(String(cm), 130, y + 18);
        }
      });
      var ruler = new THREE.Mesh(new THREE.BoxGeometry(0.35, RH, 0.04), [E.mat.lightWood, E.mat.lightWood, E.mat.lightWood, E.mat.lightWood, new THREE.MeshStandardMaterial({ map: rulerTex, roughness: 0.6 }), E.mat.lightWood]);
      ruler.position.set(-3.35, RH / 2, -0.6); ruler.castShadow = true; S.add(ruler);
      // panou de fundal (tablă de laborator)
      var back = new THREE.Mesh(new THREE.PlaneGeometry(8, 3), new THREE.MeshStandardMaterial({ color: 0x1b2a2a, roughness: 0.9 })); back.position.set(0, 1.5, -1.2); back.receiveShadow = true; S.add(back);
      for (var k = 0; k <= 10; k++) {
        var ln = new THREE.Mesh(new THREE.PlaneGeometry(7.4, k % 5 === 0 ? 0.012 : 0.005), new THREE.MeshBasicMaterial({ color: 0x6f8a86 }));
        ln.position.set(0.2, 0.14 + k * 0.1, -1.19); S.add(ln);
      }
      // cele 4 materiale
      var names = PB.t('t3Mats').split('|');
      var sponge = E.canvasTex(256, 256, function (g, w, h) { g.fillStyle = '#e8c43a'; g.fillRect(0, 0, w, h); var R = E.rnd(4); for (var i = 0; i < 900; i++) { g.fillStyle = 'rgba(120,90,10,' + (0.2 + R() * 0.5) + ')'; g.beginPath(); g.arc(R() * w, R() * h, 1 + R() * 4, 0, 7); g.fill(); } });
      var mats = [
        { e: 0.9, mat: new THREE.MeshPhysicalMaterial({ color: 0xc8ccd2, metalness: 1, roughness: 0.15 }), col: '#cfd6e2' },
        { e: Math.sqrt(0.72), mat: new THREE.MeshPhysicalMaterial({ color: 0x161616, roughness: 0.55, clearcoat: 0.3 }), col: '#ffb36b' },
        { e: 0.6, mat: new THREE.MeshPhysicalMaterial({ map: E.woodTex('#b98a56', '#6a4523', 8), roughness: 0.5, clearcoat: 0.6 }), col: '#e0b45e' },
        { e: 0.25, mat: new THREE.MeshStandardMaterial({ map: sponge, roughness: 1 }), col: '#f2d34b' }
      ];
      // e pentru oțel: energia păstrată 81%
      this.cols = mats.map(function (m, i) {
        var x = -1.9 + i * 1.45;
        var pad = new THREE.Mesh(new THREE.BoxGeometry(0.95, i === 3 ? 0.22 : 0.14, 0.8), m.mat); pad.position.set(x, (i === 3 ? 0.11 : 0.07), 0); pad.castShadow = true; pad.receiveShadow = true; S.add(pad);
        var ball = Lab.ball(0.07, S);
        var lab = E.textSprite(names[i] + '\n' + Math.round(m.e * m.e * 100) + '%', { height: 0.22, color: m.col });
        lab.position.set(x, -0.05, 0.6); S.add(lab);
        var marks = new THREE.Group(); S.add(marks);
        var top = (i === 3 ? 0.22 : 0.14);
        return { x: x, e: m.e, ball: ball, top: top, y: 1.0 + top + 0.07, v: 0, peaks: [], marks: marks, col: m.col, rising: false };
      });
      this.running = false; this.slow = 0.5;
      this.reset();
      this.over = Lab.overlay(app, '<h4>' + PB.t('t3Title') + '</h4><p>' + PB.t('t3Text') + '</p><div id="t3Tab"></div>');
      Lab.controlsBar(app, '<button class="btn primary" id="t3Go">' + PB.t('t3Drop') + '</button><label>' + PB.t('t3Slow') + ' <input type="range" id="t3Slow" min="15" max="100" value="50"></label>');
      Lab.readButtons(app, function () { return PB.t('t3Title') + '. ' + PB.t('t3Text'); });
      app.side.querySelector('#t3Go').onclick = function () { PB.sfx.unlock(); self.reset(); self.running = true; };
      app.side.querySelector('#t3Slow').oninput = function (e) { self.slow = e.target.value / 100; };
      this.tab = this.over.querySelector('#t3Tab');
      app.panel.innerHTML = '<div class="cols"><div class="card">' + PB.t('t3Panel') + '</div><div class="card" id="t3Quiz"></div></div>';
      Lab.quiz(app.panel.querySelector('#t3Quiz'), PB.t('t3Q'), 52, 2, PB.t('t3Explain'));
      this.renderTab();
    },
    reset: function () {
      this.cols.forEach(function (c) {
        c.y = 1.0 + c.top + 0.07; c.v = 0; c.peaks = []; c.rising = false;
        c.ball.position.set(c.x, c.y, 0);
        while (c.marks.children.length) { var m = c.marks.children.pop(); if (m.material && m.material.map) m.material.map.dispose(); }
      });
      this.running = false;
      if (this.tab) this.renderTab();
    },
    renderTab: function () {
      var names = PB.t('t3Mats').split('|');
      var html = '<table style="font-family:Consolas,monospace;font-size:.82rem" cellpadding="3"><tr><th></th><th>1</th><th>2</th><th>3</th></tr>';
      this.cols.forEach(function (c, i) {
        html += '<tr><td style="color:' + c.col + '">' + names[i] + '</td>' + [0, 1, 2].map(function (k) { return '<td>' + (c.peaks[k] !== undefined ? Math.round(c.peaks[k] * 100) + ' cm' : '–') + '</td>'; }).join('') + '</tr>';
      });
      html += '</table><p class="hint" style="margin:4px 0 0">' + PB.t('t3Bounce') + ' 1, 2, 3 (cm)</p>';
      this.tab.innerHTML = html;
    },
    update: function (dt) {
      if (!this.running) return;
      var g = 9.81, self = this, sdt = dt * this.slow, changed = false;
      this.cols.forEach(function (c) {
        var floorY = c.top + 0.07;
        c.v -= g * sdt; c.y += c.v * sdt;
        if (c.y <= floorY) {
          c.y = floorY;
          if (Math.abs(c.v) > 0.3) {
            c.v = -c.v * c.e; c.rising = true;
            c.nextPeak = (c.v * c.v) / (2 * g);   // înălțimea exactă a săriturii
            var s = Math.abs(c.v); if (s > 1) (c.e > 0.8 ? PB.sfx.clack() : c.e > 0.5 ? PB.sfx.rubber(s * 6) : null);
          } else c.v = 0;
        }
        if (c.rising && c.v <= 0) {
          c.rising = false;
          var h = c.nextPeak !== undefined ? c.nextPeak : c.y - floorY;
          if (c.peaks.length < 3 && h > 0.005) {
            c.peaks.push(h); changed = true;
            var mk = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.006, 0.006), new THREE.MeshBasicMaterial({ color: new THREE.Color(c.col) }));
            mk.position.set(c.x, floorY + h, 0.12); c.marks.add(mk);
            var lab = E.textSprite(Math.round(h * 100) + ' cm', { height: 0.1, color: c.col, bg: 'rgba(0,0,0,0.6)' });
            lab.position.set(c.x + 0.42, floorY + h, 0.12); c.marks.add(lab);
          }
        }
        c.ball.position.y = c.y;
      });
      if (changed) this.renderTab();
    }
  };

  /* ================= T4: paleta ================= */
  var T4 = {
    id: 'flipper', title: function () { return PB.t('t4'); },
    build: function (app) {
      var self = this;
      var ctx = this.ctx = Lab.scene(app, { cam: [0.6, 8.2, 5.6], target: [0.4, 0, -0.6], minDist: 2 });
      var S = ctx.scene;
      Lab.bench(ctx, 10, 8, 0);
      var tableGroup = new THREE.Group(); tableGroup.rotation.x = PB.TableGeom.SLOPE; tableGroup.position.y = 0.42; S.add(tableGroup);
      var board = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.12, 6.8), new THREE.MeshPhysicalMaterial({ map: PB.Art.playfield('sonar'), roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.4 }));
      board.position.set(0.4, -0.06, -0.8); board.receiveShadow = true; tableGroup.add(board);
      this.tg = tableGroup;
      // lume fizică: o paletă stângă și ghidajul din care vine bila
      var w = this.world = new PB.World();
      var f = this.flip = new PB.Flipper(-2.0, 1.6, 2.3, 30 * Math.PI / 180, -25 * Math.PI / 180, 'L');
      w.addFlipper(f);
      w.addSeg(-4.6, -0.2, -2.25, 1.42, 0.05, { e: 0.4, kind: 'guide' });
      // paleta 3D (refolosim construcția de pe masă)
      var fake = { root: tableGroup, T: PB.THEMES.sonar };
      this.flipMesh = PB.Table.prototype.buildFlipperMesh.call(fake, f);
      // ghidajul de sârmă
      var c = new THREE.CatmullRomCurve3([new THREE.Vector3(-4.6, 0.22, -0.2), new THREE.Vector3(-2.25, 0.22, 1.42)]);
      tableGroup.add(new THREE.Mesh(new THREE.TubeGeometry(c, 12, 0.04, 8), E.mat.chrome));
      this.ball = Lab.ball(0.22); tableGroup.add(this.ball);
      this.marks = new THREE.Group(); tableGroup.add(this.marks);
      // marcaje pe paletă: 25%, 50%, 75%
      this.frac = 0.6;
      this.over = Lab.overlay(app, '<h4>' + PB.t('t4Title') + '</h4><p>' + PB.t('t4Text') + '</p><p id="t4Res" class="t-big" style="text-align:left;min-width:0;font-size:.95rem"></p>');
      Lab.controlsBar(app, '<label>' + PB.t('t4Where') + ' <input type="range" id="t4F" min="10" max="95" value="60"> <span class="t-big" id="t4FV">60%</span></label><button class="btn primary" id="t4Go">' + PB.t('t4Shot') + '</button>');
      Lab.readButtons(app, function () { return PB.t('t4Title') + '. ' + PB.t('t4Text'); });
      app.side.querySelector('#t4F').oninput = function (e) { self.frac = e.target.value / 100; app.side.querySelector('#t4FV').textContent = e.target.value + '%'; self.showMarker(); };
      app.side.querySelector('#t4Go').onclick = function () { PB.sfx.unlock(); self.fire(); };
      this.resEl = this.over.querySelector('#t4Res');
      app.panel.innerHTML = '<div class="cols"><div class="card">' + PB.t('t4Panel') + '</div><div class="card" id="t4Quiz"></div></div>';
      Lab.quiz(app.panel.querySelector('#t4Quiz'), PB.t('t4Q'), 2.0, 0.1, PB.t('t4Explain'));
      this.resetBall(); this.showMarker();
    },
    clearMarks: function () { var m = this.marks; while (m.children.length) { var c = m.children.pop(); if (c.geometry) c.geometry.dispose(); } },
    showMarker: function () {
      this.clearMarks();
      var f = this.flip, a = f.rest, d = f.len * this.frac;
      var px = f.px + Math.cos(a) * d, pz = f.pz + Math.sin(a) * d;
      var ring = new THREE.Mesh(new THREE.RingGeometry(0.26, 0.32, 32), new THREE.MeshBasicMaterial({ color: 0xffd36b, depthTest: false, transparent: true }));
      ring.rotation.x = -Math.PI / 2; ring.position.set(px - Math.sin(a) * 0.34, 0.4, pz - Math.cos(a) * 0.34 * -1 - 0.34); ring.renderOrder = 20;
      var nx = Math.sin(a), nz = -Math.cos(a);
      ring.position.set(px + nx * 0.34, 0.42, pz + nz * 0.34);
      this.marks.add(ring);
      var lab = E.textSprite('r = ' + PB.num(this.frac * 7.5, 1) + ' cm', { height: 0.3 });
      lab.position.set(px + nx * 0.9, 0.7, pz + nz * 0.9); this.marks.add(lab);
    },
    resetBall: function () {
      var b = this.world.ball;
      b.x = -4.25; b.z = -0.25; b.vx = 0.6; b.vz = 0.4; b.active = true; b.mode = 'table';
      this.flip.pressed = false; this.flip.angle = this.flip.rest;
      this.state = 'idle';
      this.ball.position.set(b.x, 0.22, b.z);
    },
    fire: function () {
      this.resetBall(); this.showMarker();
      this.state = 'roll'; this.t = 0; this.trail = []; this.measured = false;
      this.resEl.innerHTML = '';
    },
    update: function (dt) {
      var w = this.world, b = w.ball, f = this.flip;
      if (this.state !== 'idle') {
        var n = Math.round(Math.min(dt, 0.05) * 480 * 0.6);
        for (var i = 0; i < n; i++) {
          w.step(1 / 480);
          if (this.state === 'roll') {
            var q = PB.closestOnSeg(b.x, b.z, f.px, f.pz, f.tip().x, f.tip().z);
            if (q.t >= this.frac && Math.hypot(b.x - q.x, b.z - q.z) < 0.5) { f.pressed = true; this.state = 'fly'; this.t = 0; PB.sfx.flipper(); }
            if (b.z > 4) { this.state = 'idle'; }
          } else if (this.state === 'fly') {
            this.t += 1 / 480;
            if (this.t > 0.07 && !this.measured) {
              this.measured = true;
              var sp = Math.hypot(b.vx, b.vz), ang = E.deg(Math.atan2(b.vx, -b.vz));
              var side = Math.abs(ang) < 8 ? PB.t('t4Center') : ang > 0 ? PB.t('t4Right') : PB.t('t4Left');
              this.resEl.innerHTML = PB.t('t4Res', { v: PB.num(sp * 0.12, 1), a: Math.round(Math.abs(ang)), side: side });
            }
            if (this.t > 1.6 || b.z < -4.3 || Math.abs(b.x) > 4.7) { this.state = 'idle'; f.pressed = false; }
          }
        }
        this.ball.position.set(b.x, 0.22, b.z);
        if (this.state === 'fly') {
          this.trail.push(new THREE.Vector3(b.x, 0.25, b.z));
          if (this.trail.length > 2 && this.trail.length % 3 === 0) {
            if (this.trailLine) { this.marks.remove(this.trailLine); this.trailLine.geometry.dispose(); }
            this.trailLine = E.line(this.trail, 0x6fdc8c); this.marks.add(this.trailLine);
          }
        }
      }
      if (this.state === 'idle' && f.pressed) f.pressed = false;
      this.flipMesh.rotation.y = -f.angle;
      if (this.state === 'idle') { f.angle += (f.rest - f.angle) * Math.min(1, dt * 10); }
    }
  };

  PB.Training = Lab.makeMode([T1, T2, T3, T4]);
})(window.PB);
