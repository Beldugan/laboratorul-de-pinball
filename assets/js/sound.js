/* Sunete generate în browser (fără fișiere audio) și „Citește-mi”. */
(function (PB) {
  'use strict';
  var ctx = null, master = null, muted = false;
  function ac() {
    if (!ctx) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctx = new C();
      master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, dur, type, vol, slideTo, delay) {
    var c = ac(); if (!c || muted) return;
    var t0 = c.currentTime + (delay || 0);
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.3, t0 + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }
  function noise(dur, vol, freq, q, delay) {
    var c = ac(); if (!c || muted) return;
    var t0 = c.currentTime + (delay || 0);
    var n = Math.floor(c.sampleRate * dur);
    var buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    var s = c.createBufferSource(); s.buffer = buf;
    var f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq || 1200; f.Q.value = q || 1;
    var g = c.createGain(); g.gain.value = vol || 0.3;
    s.connect(f); f.connect(g); g.connect(master);
    s.start(t0);
  }
  PB.sfx = {
    bumper: function () { tone(880, 0.12, 'square', 0.12); tone(1320, 0.18, 'sine', 0.15, 0, 0.02); },
    sling: function () { noise(0.06, 0.4, 2200, 2); tone(520, 0.08, 'triangle', 0.15); },
    flipper: function () { noise(0.05, 0.35, 900, 1.5); },
    flipperHit: function (s) { noise(0.04, Math.min(0.5, 0.1 + s / 40), 600, 1); },
    wall: function (s) { if (s > 1.5) noise(0.03, Math.min(0.35, s / 60), 3000, 3); },
    rubber: function (s) { tone(240, 0.06, 'sine', Math.min(0.3, s / 40)); },
    target: function () { tone(660, 0.1, 'square', 0.1); tone(990, 0.16, 'square', 0.08, 0, 0.08); },
    allTargets: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.18, 'square', 0.1, 0, i * 0.1); }); },
    ramp: function () { tone(400, 0.6, 'sawtooth', 0.06, 1600); },
    rampDone: function () { [784, 988, 1175, 1568].forEach(function (f, i) { tone(f, 0.2, 'triangle', 0.15, 0, i * 0.08); }); },
    plunger: function (p) { noise(0.12, 0.3 + p * 0.3, 500, 0.8); },
    drain: function () { tone(330, 0.5, 'sawtooth', 0.12, 80); },
    gameOver: function () { [392, 330, 262, 196].forEach(function (f, i) { tone(f, 0.3, 'triangle', 0.15, 0, i * 0.22); }); },
    save: function () { tone(660, 0.12, 'sine', 0.2); tone(880, 0.2, 'sine', 0.2, 0, 0.1); },
    bell: function (k) { var f = 1200 + (k || 0) * 90; tone(f, 1.2, 'sine', 0.25); tone(f * 2.76, 0.6, 'sine', 0.06); },
    splash: function () { noise(0.25, 0.25, 700, 0.6); },
    click: function () { noise(0.02, 0.3, 4000, 4); },
    cue: function () { tone(180, 0.05, 'triangle', 0.4); noise(0.03, 0.4, 2500, 2); },
    clack: function () { tone(1600, 0.04, 'square', 0.12); },
    good: function () { tone(784, 0.12, 'sine', 0.2); tone(1047, 0.2, 'sine', 0.2, 0, 0.1); },
    bad: function () { tone(220, 0.25, 'sine', 0.2, 160); },
    unlock: function () { ac(); }
  };
  PB.setMuted = function (m) { muted = m; };

  /* Citește-mi (sinteză vocală a browserului) */
  PB.speak = function (text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, ' '));
    u.lang = PB.lang === 'ro' ? 'ro-RO' : 'en-GB';
    u.rate = 0.95;
    var vs = window.speechSynthesis.getVoices();
    for (var i = 0; i < vs.length; i++) if (vs[i].lang && vs[i].lang.indexOf(PB.lang === 'ro' ? 'ro' : 'en-GB') === 0) { u.voice = vs[i]; break; }
    window.speechSynthesis.speak(u);
  };
  PB.stopSpeak = function () { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); };
})(window.PB);
