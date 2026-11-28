/* Limba RO / EN. Fiecare modul își adaugă textele cu PB.addStrings({ro:{...}, en:{...}}). */
window.PB = window.PB || {};
(function (PB) {
  'use strict';
  var store = { ro: {}, en: {} };
  var listeners = [];
  var saved = null;
  try { saved = localStorage.getItem('pb_lang'); } catch (e) {}
  var q = /[?&]lang=(ro|en)/.exec(location.search);
  PB.lang = q ? q[1] : (saved === 'en' ? 'en' : 'ro');

  PB.addStrings = function (obj) {
    ['ro', 'en'].forEach(function (l) {
      if (!obj[l]) return;
      for (var k in obj[l]) store[l][k] = obj[l][k];
    });
  };

  PB.t = function (key, vars) {
    var s = store[PB.lang][key];
    if (s === undefined) s = store.ro[key];
    if (s === undefined) return key;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, v) { return vars[v] !== undefined ? vars[v] : m; });
    return s;
  };

  /* număr cu virgulă în română, cu punct în engleză */
  PB.num = function (x, dec) {
    var s = Number(x).toFixed(dec === undefined ? 1 : dec);
    return PB.lang === 'ro' ? s.replace('.', ',') : s;
  };

  PB.applyI18n = function (root) {
    (root || document).querySelectorAll('[data-i18n]').forEach(function (el) {
      el.innerHTML = PB.t(el.getAttribute('data-i18n'));
    });
    (root || document).querySelectorAll('[data-i18n-title]').forEach(function (el) {
      el.title = PB.t(el.getAttribute('data-i18n-title'));
    });
    document.documentElement.lang = PB.lang;
  };

  PB.setLang = function (l) {
    PB.lang = l;
    try { localStorage.setItem('pb_lang', l); } catch (e) {}
    PB.applyI18n();
    listeners.forEach(function (f) { try { f(l); } catch (e) { console.error(e); } });
  };
  PB.onLang = function (f) { listeners.push(f); };

  PB.addStrings({
    ro: {
      appTitle: '🎯 Laboratorul de pinball',
      appSub: 'Ricoșeuri, unghiuri și energie: antrenează-te, construiește-ți masa și joacă!',
      tabTrain: '🎓 1. Antrenament',
      tabHist: '📜 2. Din istorie',
      tabBuild: '🛠️ 3. Atelierul',
      tabPlay: '🕹️ 4. Joacă',
      readMe: '🔊 Citește-mi',
      stop: '⏹ Stop',
      play: '▶ Pornește',
      replay: '↻ De la capăt',
      check: 'Verifică',
      next: 'Următorul →',
      stars: 'stele',
      correct: 'Corect! ⭐',
      almost: 'Aproape! Mai încearcă.',
      degrees: '°',
      loading: 'Se pregătește masa…'
    },
    en: {
      appTitle: '🎯 The Pinball Lab',
      appSub: 'Bounces, angles and energy: train, build your own table and play!',
      tabTrain: '🎓 1. Training',
      tabHist: '📜 2. From history',
      tabBuild: '🛠️ 3. Workshop',
      tabPlay: '🕹️ 4. Play',
      readMe: '🔊 Read to me',
      stop: '⏹ Stop',
      play: '▶ Start',
      replay: '↻ Again',
      check: 'Check',
      next: 'Next →',
      stars: 'stars',
      correct: 'Correct! ⭐',
      almost: 'Nearly! Try again.',
      degrees: '°',
      loading: 'Setting up the table…'
    }
  });
})(window.PB);
