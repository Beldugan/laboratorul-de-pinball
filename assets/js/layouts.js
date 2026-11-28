/* Temele vizuale (după imaginile de referință) și mesele gata configurate. */
(function (PB) {
  'use strict';
  var D = Math.PI / 180;

  PB.THEMES = {
    astrolab: {
      name: { ro: 'Astrolabul de la miezul nopții', en: 'Midnight Astrolabe' },
      bg: '#0d1729', bg2: '#16223a', line: '#c9a35a', line2: '#8f7340',
      cap: '#efe3c8', capArt: '#2a3550', capBody: '#ffb24a', flipper: '#ecdfc2', rubber: '#7c2026',
      target: '#efe3c8', targetArt: '#7a5a2a', insert: '#ffb347', insert2: '#3fe0c5', metal: 'brass',
      wood: ['#3b2412', '#140a04'], emblem: 'sun'
    },
    sonar: {
      name: { ro: 'Sonarul din adânc', en: 'Deep-Sea Sonar' },
      bg: '#0f3a3b', bg2: '#0b2b2d', line: '#d9b56b', line2: '#7fa79a',
      cap: '#f1e7cf', capArt: '#3a2c18', capBody: '#ffad42', flipper: '#e9b52a', rubber: '#1b1b1b',
      target: '#b48a4a', targetArt: '#2b1d0c', insert: '#ffc35a', insert2: '#ffc35a', metal: 'brass',
      wood: ['#4a2c16', '#1c0e05'], emblem: 'burst'
    },
    raliu: {
      name: { ro: 'Raliul alpin', en: 'Alpine Rally' },
      bg: '#4b4b4d', bg2: '#3e3e40', line: '#b3302b', line2: '#e8dcc4',
      cap: '#b8302b', capArt: '#efe6d6', capBody: '#f2e9d8', flipper: '#ece2cf', rubber: '#d9661f',
      target: '#efe6d6', targetArt: '#b3302b', insert: '#ffd23f', insert2: '#ffd23f', metal: 'steel',
      wood: ['#6b4a2a', '#2c1b0c'], emblem: 'arrow'
    }
  };

  /* Piesele pe care Eva le poate așeza */
  PB.ITEM_TYPES = {
    bumper: { r: 0.52, score: 100, e: 0.6, kick: 12.5 },
    post: { r: 0.17, score: 10, e: 0.8 },
    target: { len: 0.5, score: 500, e: 0.45 },
    deflector: { len: 1.5, score: 20, e: 0.78 }
  };

  function targetsRow(n, x0, x1, z0, z1) {
    var arr = [];
    var rot = Math.atan2(z1 - z0, x1 - x0);
    for (var i = 0; i < n; i++) {
      var t = n === 1 ? 0.5 : i / (n - 1);
      arr.push({ type: 'target', x: +(x0 + (x1 - x0) * t).toFixed(2), z: +(z0 + (z1 - z0) * t).toFixed(2), rot: +rot.toFixed(3) });
    }
    return arr;
  }

  PB.PRESETS = {
    astrolab: {
      id: 'astrolab', theme: 'astrolab',
      name: { ro: 'Astrolabul', en: 'The Astrolabe' },
      desc: { ro: '3 tampoane în stânga sus, 5 ținte sub rampă, centrul liber pentru lovituri în diagonală.', en: '3 bumpers top left, 5 targets under the ramp, a free centre for diagonal shots.' },
      items: [
        { type: 'bumper', x: -5.35, z: -2.85 },
        { type: 'bumper', x: -3.75, z: -3.3 },
        { type: 'bumper', x: -4.15, z: -1.75 }
      ].concat(targetsRow(5, 3.75, 6.15, -2.55, -2.3)).concat([
        { type: 'post', x: -1.55, z: -3.75 },
        { type: 'post', x: -0.35, z: -3.75 },
        { type: 'post', x: 0.85, z: -3.75 }
      ])
    },
    sonar: {
      id: 'sonar', theme: 'sonar',
      name: { ro: 'Sonarul din adânc', en: 'Deep-Sea Sonar' },
      desc: { ro: 'Tampoane în triunghi, 4 ținte, doi deflectori care trimit bila în diagonală.', en: 'Bumpers in a triangle, 4 targets, two deflectors that send the ball diagonally.' },
      items: [
        { type: 'bumper', x: -5.7, z: -2.55 },
        { type: 'bumper', x: -4.25, z: -3.35 },
        { type: 'bumper', x: -3.95, z: -1.95 }
      ].concat(targetsRow(4, 3.85, 6.0, -2.5, -2.3)).concat([
        { type: 'deflector', x: -6.55, z: -0.35, rot: 62 * D },
        { type: 'deflector', x: 1.6, z: -3.55, rot: -18 * D },
        { type: 'post', x: -1.9, z: -3.7 },
        { type: 'post', x: -0.6, z: -3.95 }
      ])
    },
    empty: {
      id: 'empty', theme: 'raliu',
      name: { ro: 'Masă goală', en: 'Empty table' },
      desc: { ro: 'Doar pereții, paletele, rampa și praștiile. Restul îl pui tu.', en: 'Only walls, flippers, ramp and slingshots. You add the rest.' },
      items: []
    }
  };

  PB.cloneLayout = function (l) { return JSON.parse(JSON.stringify(l)); };

  PB.loadCustom = function () {
    try { var s = localStorage.getItem('pb_custom'); if (s) return JSON.parse(s); } catch (e) {}
    return null;
  };
  PB.saveCustom = function (l) { try { localStorage.setItem('pb_custom', JSON.stringify(l)); } catch (e) {} };
})(window.PB);
