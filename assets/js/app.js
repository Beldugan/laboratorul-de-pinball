/* Meniul, comutarea între secțiuni și bucla de animație. */
(function (PB) {
  'use strict';
  var App = PB.App = {};

  App.init = function () {
    var self = this;
    this.canvas = document.getElementById('c');
    this.stage = document.getElementById('stage');
    this.hud = document.getElementById('hud');
    this.panel = document.getElementById('panel');
    this.subnav = document.getElementById('subnav');
    this.side = document.getElementById('side');
    this.renderer = PB.E.createRenderer(this.canvas);
    PB.E.makeMaterials();
    for (var k in PB.E.mat) PB.E.mat[k].__shared = true;
    this.mode = null;
    this.clock = new THREE.Clock();
    PB.applyI18n();

    document.querySelectorAll('.tabs [data-tab]').forEach(function (b) {
      b.addEventListener('click', function () { self.open(b.getAttribute('data-tab')); });
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () { PB.setLang(b.getAttribute('data-lang')); self.reopen(); });
    });
    var mute = document.getElementById('muteBtn'), muted = false;
    mute.addEventListener('click', function () { muted = !muted; PB.setMuted(muted); mute.textContent = muted ? '🔇' : '🔊'; });

    window.addEventListener('resize', function () { self.resize(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden && self.mode && self.mode.paused !== undefined && self.current === 'play') { self.mode.paused = true; } });

    var start = (/[?&]tab=(\w+)/.exec(location.search) || [])[1] || 'train';
    this.open(start);
    this.resize();
    this.loop();
  };

  App.stageRect = function () { return this.stage.getBoundingClientRect(); };

  App.resize = function () {
    var r = this.stage.getBoundingClientRect();
    this.renderer.setSize(r.width, r.height, false);
    if (this.mode && this.mode.camera) { this.mode.camera.aspect = r.width / r.height; this.mode.camera.updateProjectionMatrix(); }
    if (this.mode && this.mode.resize) this.mode.resize(r.width, r.height);
  };

  App.setMode = function (m, arg) {
    if (this.mode && this.mode.dispose) this.mode.dispose();
    PB.stopSpeak();
    this.hud.innerHTML = ''; this.panel.innerHTML = ''; this.side.innerHTML = '';
    this.mode = Object.create(m);
    this.mode.init(this, arg);
    this.resize();
  };

  App.open = function (tab, sub) {
    var self = this;
    this.current = tab; this.currentSub = sub;
    document.querySelectorAll('.tabs [data-tab]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-tab') === tab ? 'true' : 'false'); });
    document.body.setAttribute('data-mode', tab);
    this.subnav.innerHTML = '';
    setTimeout(function () { self.resize(); }, 0);
    if (tab === 'train' || tab === 'hist') {
      var list = tab === 'train' ? PB.Training.list() : PB.History.list();
      sub = sub || list[0].id;
      this.currentSub = sub;
      list.forEach(function (it) {
        var b = document.createElement('button');
        b.innerHTML = it.title; b.setAttribute('aria-selected', it.id === sub ? 'true' : 'false');
        b.onclick = function () { self.open(tab, it.id); };
        self.subnav.appendChild(b);
      });
      this.setMode(tab === 'train' ? PB.Training : PB.History, sub);
    } else if (tab === 'build') {
      this.setMode(PB.Builder);
    } else if (tab === 'play') {
      this.startGame(this.gameLayout || 'astrolab');
    }
  };
  App.reopen = function () { this.open(this.current, this.currentSub); };

  App.startGame = function (id) {
    this.gameLayout = id;
    var layout = id === 'custom' ? PB.loadCustom() : PB.cloneLayout(PB.PRESETS[id] || PB.PRESETS.astrolab);
    if (!layout) layout = PB.cloneLayout(PB.PRESETS.astrolab);
    if (id === 'custom') layout.id = 'custom';
    if (this.current !== 'play') { this.current = 'play'; document.querySelectorAll('.tabs [data-tab]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-tab') === 'play' ? 'true' : 'false'); }); document.body.setAttribute('data-mode', 'play'); this.subnav.innerHTML = ''; var me = this; setTimeout(function () { me.resize(); }, 0); }
    this.setMode(PB.Game, layout);
  };

  App.loop = function () {
    var self = this;
    requestAnimationFrame(function () { self.loop(); });
    var dt = Math.min(this.clock.getDelta(), 0.05);
    if (!this.mode) return;
    try {
      this.mode.update(dt);
      this.mode.render(this.renderer);
    } catch (e) { console.error(e); this.mode = null; }
  };

  window.addEventListener('DOMContentLoaded', function () { App.init(); });
})(window.PB);
