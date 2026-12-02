/*
 * BIOLAB — engine.js
 * Moteur d'animation "par étapes" : chaque scène définit une liste d'étapes ;
 * chaque étape contient un état numérique complet. Le moteur interpole entre
 * deux étapes (requestAnimationFrame uniquement PENDANT une transition : aucune
 * boucle ne tourne au repos) et gère lecture, pause, reprise, recommencer,
 * précédent, suivant et vitesse.
 */
(function (B) {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';

  function svgEl(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    if (attrs) for (var k in attrs) {
      var v = attrs[k];
      // les couleurs "var(--x)" passent par le style (thèmes clair/sombre)
      if (typeof v === 'string' && v.indexOf('var(') === 0) e.style.setProperty(k, v);
      else e.setAttribute(k, v);
    }
    if (parent) parent.appendChild(e);
    return e;
  }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function mix(a, b, t) {
    var o = {};
    for (var k in b) o[k] = (k in a) ? a[k] + (b[k] - a[k]) * t : b[k];
    return o;
  }
  function copy(o) { var c = {}; for (var k in o) c[k] = o[k]; return c; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ------------------------------------------------------------------ *
   *  Couche "chromatides" partagée par la mitose et la méiose           *
   * ------------------------------------------------------------------ */
  function ChromatidLayer(svg, defs) {
    var self = this;
    this.defs = defs;
    this.g = svgEl('g', {}, svg);
    this.items = defs.map(function (d) {
      var g = svgEl('g', {}, self.g);
      var it = { d: d, g: g };
      it.main = svgEl('path', { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', stroke: d.color }, g);
      it.mainStripe = d.stripe ? svgEl('path', { fill: 'none', 'stroke-linecap': 'butt', stroke: 'var(--stripe)', 'stroke-dasharray': '3 3.5' }, g) : null;
      it.tail = svgEl('path', { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', stroke: d.color2 || d.color }, g);
      it.tailStripe = (d.color2 && d.stripe2) ? svgEl('path', { fill: 'none', stroke: 'var(--stripe)', 'stroke-dasharray': '3 3.5' }, g) : null;
      it.cen = svgEl('circle', { r: 0, fill: 'var(--centro)', stroke: 'var(--cell-stroke)', 'stroke-width': 1 }, g);
      return it;
    });
  }
  function pts(it, st, s0, s1, n) {
    var d = it.d, id = d.id;
    var cond = st.cond, k = st.bend || 0;
    var X = st[id + '.x'], Y = st[id + '.y'], th = (st[id + '.r'] || 0) * Math.PI / 180;
    var L = d.len * (1 + 0.32 * (1 - cond));
    var amp = 5 * (1 - cond), cs = Math.cos(th), sn = Math.sin(th), out = [];
    for (var j = 0; j <= n; j++) {
      var s = s0 + (s1 - s0) * j / n, t = (s - 0.5) * L;
      var u = amp * Math.sin(6.2832 * 2.2 * s + d.phase) + t * Math.sin(0.7 * k);
      var v = (t + (d.dir * Math.abs(t) - t) * k) * Math.cos(0.7 * k);
      out.push((X + u * cs - v * sn).toFixed(1) + ',' + (Y + u * sn + v * cs).toFixed(1));
    }
    return 'M' + out.join('L');
  }
  ChromatidLayer.prototype.render = function (st) {
    var w = (2.4 + 6 * st.cond).toFixed(2);
    for (var i = 0; i < this.items.length; i++) {
      var it = this.items[i], id = it.d.id, o = st[id + '.o'], f = st[id + '.f'] || 0;
      if (o < 0.01) { it.g.setAttribute('visibility', 'hidden'); continue; }
      it.g.setAttribute('visibility', 'visible');
      it.g.setAttribute('opacity', o.toFixed(2));
      var hasTail = f > 0.02;
      it.main.setAttribute('d', pts(it, st, 0, 1 - f, 14));
      it.main.setAttribute('stroke-width', w);
      if (it.mainStripe) {
        it.mainStripe.setAttribute('d', pts(it, st, 0, 1 - f, 14));
        it.mainStripe.setAttribute('stroke-width', Math.max(1, 0.28 * w).toFixed(2));
        it.mainStripe.setAttribute('opacity', (0.85 * st.cond).toFixed(2));
      }
      if (hasTail) {
        it.tail.setAttribute('visibility', 'visible');
        it.tail.setAttribute('d', pts(it, st, 1 - f, 1, 6));
        it.tail.setAttribute('stroke-width', w);
        if (it.tailStripe) {
          it.tailStripe.setAttribute('d', pts(it, st, 1 - f, 1, 6));
          it.tailStripe.setAttribute('stroke-width', Math.max(1, 0.28 * w).toFixed(2));
          it.tailStripe.setAttribute('opacity', (0.85 * st.cond).toFixed(2));
        }
      } else {
        it.tail.setAttribute('visibility', 'hidden');
        if (it.tailStripe) it.tailStripe.setAttribute('opacity', 0);
      }
      it.cen.setAttribute('cx', st[id + '.x']); it.cen.setAttribute('cy', st[id + '.y']);
      it.cen.setAttribute('r', (4.4 * st.cond).toFixed(2));
    }
  };

  /* ------------------------------------------------------------------ *
   *  Lecteur d'animation (interface + moteur de transitions)            *
   * ------------------------------------------------------------------ */
  /**
   * def = { viewBox:[w,h], steps:[{name,text,events[],count,state,meta}],
   *         build(svg) -> render(state, meta), model:'texte', legend:'html' }
   * opts = { speed, reduceMotion:()=>bool, onStep(i), onFinish() }
   */
  function createPlayer(host, def, opts) {
    opts = opts || {};
    var steps = def.steps, last = steps.length - 1;
    var idx = 0, cur = copy(steps[0].state), from = null, to = null, t = 1;
    var tweening = false, frozen = false, mode = 'idle', raf = 0, timer = 0, lastTs = 0;
    var speed = opts.speed || 1, started = false, destroyed = false;

    host.innerHTML =
      '<div class="player">' +
      '<div class="fig"><svg viewBox="0 0 ' + def.viewBox[0] + ' ' + def.viewBox[1] + '" role="img" aria-label="' + esc(def.label || 'Animation') + '"></svg></div>' +
      '<div class="controls" role="group" aria-label="Commandes de l\'animation">' +
      '<button class="btn icon" data-a="restart" aria-label="Recommencer" title="Recommencer">↺</button>' +
      '<button class="btn icon" data-a="prev" aria-label="Étape précédente" title="Étape précédente">⏮</button>' +
      '<button class="btn primary play" data-a="play"><span class="pi">▶</span> <span class="pl">Lecture</span></button>' +
      '<button class="btn icon" data-a="next" aria-label="Étape suivante" title="Étape suivante">⏭</button>' +
      '</div>' +
      '<div class="speedrow" role="group" aria-label="Vitesse"><span class="lab">Vitesse</span>' +
      '<button class="chip" data-s="0.5" aria-pressed="false">Lente</button>' +
      '<button class="chip" data-s="1" aria-pressed="false">Normale</button>' +
      '<button class="chip" data-s="2" aria-pressed="false">Rapide</button></div>' +
      '<div class="stepdots" role="group" aria-label="Aller à une étape"></div>' +
      '<div class="count"></div>' +
      '<div class="info card" aria-live="polite"><div class="stepno"></div><h3 class="sname"></h3><p class="stext"></p><ul class="events"></ul></div>' +
      (def.model ? '<p class="note model">' + def.model + '</p>' : '') +
      (def.legend ? '<div class="legend">' + def.legend + '</div>' : '') +
      '</div>';

    var svg = host.querySelector('svg');
    var render = def.build(svg);
    var dots = host.querySelector('.stepdots');
    steps.forEach(function (s, i) {
      var b = document.createElement('button');
      b.className = 'dot'; b.textContent = i + 1;
      b.setAttribute('aria-label', 'Étape ' + (i + 1) + ' : ' + s.name);
      b.dataset.i = i; dots.appendChild(b);
    });
    var elPlay = host.querySelector('.play'), elPI = host.querySelector('.pi'), elPL = host.querySelector('.pl');

    function reduce() { return opts.reduceMotion ? opts.reduceMotion() : false; }
    function curMeta() { return steps[idx].meta || {}; }

    function paintInfo() {
      var s = steps[idx];
      host.querySelector('.stepno').textContent = 'Étape ' + (idx + 1) + ' / ' + steps.length;
      host.querySelector('.sname').textContent = s.name;
      host.querySelector('.stext').textContent = s.text;
      host.querySelector('.events').innerHTML = (s.events || []).map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('');
      host.querySelector('.count').innerHTML = s.count ? '<strong>Dans la cellule :</strong> ' + esc(s.count) : '';
      Array.prototype.forEach.call(dots.children, function (b, i) {
        b.classList.toggle('on', i === idx); b.classList.toggle('done', i < idx);
        b.setAttribute('aria-current', i === idx ? 'step' : 'false');
      });
      host.querySelector('[data-a=prev]').disabled = idx === 0;
      host.querySelector('[data-a=next]').disabled = idx === last;
      paintPlay();
      var cd = dots.children[idx];
      if (cd && dots.scrollTo) {
        var left = cd.offsetLeft - dots.clientWidth / 2 + cd.clientWidth / 2;
        dots.scrollTo({ left: left, behavior: reduce() ? 'auto' : 'smooth' });
      }
    }
    function paintPlay() {
      var playing = mode === 'playing';
      elPI.textContent = playing ? '⏸' : '▶';
      elPL.textContent = playing ? 'Pause' : (started && (frozen || (mode === 'paused')) ? 'Reprendre' : 'Lecture');
      elPlay.setAttribute('aria-pressed', playing ? 'true' : 'false');
      Array.prototype.forEach.call(host.querySelectorAll('[data-s]'), function (b) {
        b.setAttribute('aria-pressed', String(parseFloat(b.dataset.s) === speed));
      });
    }

    function stopLoop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    function clearTimer() { if (timer) { clearTimeout(timer); timer = 0; } }

    function tick(ts) {
      raf = 0;
      if (destroyed || !tweening || frozen) return;
      var dt = Math.min((ts - lastTs) / 1000, 0.1); lastTs = ts;
      t = Math.min(1, t + dt * speed / 1.15);
      cur = mix(from, to, ease(t));
      render(cur, curMeta());
      if (t >= 1) { tweening = false; cur = copy(to); render(cur, curMeta()); arrived(); }
      else raf = requestAnimationFrame(tick);
    }
    function arrived() {
      if (mode === 'playing') {
        if (idx < last) { clearTimer(); timer = setTimeout(function () { go(idx + 1, true); }, 1700 / speed); }
        else { mode = 'idle'; paintPlay(); if (opts.onFinish) opts.onFinish(); }
      }
    }
    function go(i, keepMode) {
      i = Math.max(0, Math.min(last, i));
      clearTimer(); stopLoop();
      idx = i; frozen = false;
      if (!keepMode && mode === 'playing') mode = 'paused';
      paintInfo();
      if (opts.onStep) opts.onStep(i);
      if (reduce()) {
        tweening = false; cur = copy(steps[i].state); render(cur, curMeta()); arrived();
      } else {
        from = copy(cur); to = steps[i].state; t = 0; tweening = true; lastTs = performance.now();
        raf = requestAnimationFrame(tick);
      }
    }
    function play() {
      started = true;
      if (mode === 'playing') return;
      mode = 'playing';
      if (frozen) { frozen = false; lastTs = performance.now(); raf = requestAnimationFrame(tick); }
      else if (tweening) { /* la transition suit son cours */ }
      else if (idx >= last) { go(0, true); }
      else { go(idx + 1, true); }
      paintPlay();
    }
    function pause() {
      if (mode !== 'playing') return;
      mode = 'paused'; clearTimer();
      if (tweening) { frozen = true; stopLoop(); }
      paintPlay();
    }
    function restart() { mode = 'idle'; started = false; go(0, true); paintPlay(); }

    host.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || destroyed) return;
      if (b.dataset.s) { speed = parseFloat(b.dataset.s); if (opts.onSpeed) opts.onSpeed(speed); paintPlay(); return; }
      if (b.classList.contains('dot')) { go(parseInt(b.dataset.i, 10)); return; }
      var a = b.dataset.a;
      if (a === 'play') { mode === 'playing' ? pause() : play(); }
      else if (a === 'next') go(idx + 1);
      else if (a === 'prev') go(idx - 1);
      else if (a === 'restart') restart();
    });
    function onVis() { if (document.hidden) pause(); }
    document.addEventListener('visibilitychange', onVis);

    // état initial (sans transition)
    render(cur, curMeta()); paintInfo();

    return {
      destroy: function () { destroyed = true; clearTimer(); stopLoop(); document.removeEventListener('visibilitychange', onVis); host.innerHTML = ''; },
      // accès pour les tests
      _api: { go: go, play: play, pause: pause, restart: restart,
        get: function () { return { idx: idx, mode: mode, tweening: tweening, frozen: frozen, speed: speed, last: last, cur: cur, t: t }; } }
    };
  }

  /** Dessine une étape figée (vignette) d'une scène, sans lecteur. */
  function snapshot(def, i, cls) {
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + def.viewBox[0] + ' ' + def.viewBox[1]);
    svg.setAttribute('class', cls || 'snap'); svg.setAttribute('role', 'img');
    var render = def.build(svg);
    render(def.steps[i].state, def.steps[i].meta || {});
    return svg;
  }

  B.engine = { svgEl: svgEl, lerp: lerp, ease: ease, mix: mix, copy: copy, esc: esc,
    ChromatidLayer: ChromatidLayer, createPlayer: createPlayer, snapshot: snapshot };
})(window.BIOLAB = window.BIOLAB || {});
