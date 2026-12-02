/*
 * BIOLAB — quiz.js
 * Quiz (entraînement : correction immédiate) et mode examen (corrections à la fin).
 * La sélection des questions et le calcul de la note sont des fonctions pures (testables).
 */
(function (B) {
  'use strict';
  var E = B.engine, esc = E.esc;
  var LEVELS = { 1: 'Facile', 2: 'Moyen', 3: 'Difficile' };
  var KINDS = { qcm: 'QCM', vf: 'Vrai / Faux', comp: 'Compréhension', schema: 'Schéma' };
  var LETTERS = 'ABCD';

  function shuffle(a, rng) {
    a = a.slice(); rng = rng || Math.random;
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function fmt(x) { return String(x).replace('.', ','); }

  /** Choisit les questions : f = {mod, lvl, count}. Renvoie des items {q, order, chosen}. */
  function pick(f, rng, source) {
    var pool = (source || B.quizdata).filter(function (q) { return (!f.mod || f.mod === 'all' || q.m === f.mod) && (!f.lvl || f.lvl === 'all' || q.l === +f.lvl); });
    var chosen = shuffle(pool, rng).slice(0, f.count || 10);
    return chosen.map(function (q) {
      var idx = q.o.map(function (_, i) { return i; });
      return { q: q, order: q.k === 'vf' ? idx : shuffle(idx, rng), chosen: null };
    });
  }
  function isOk(it) { return it.chosen !== null && it.chosen === it.q.a; }
  /** Calcule le résultat d'une série (réponse manquante = faux). */
  function grade(items) {
    var correct = items.filter(isOk).length, total = items.length;
    var pct = total ? Math.round(100 * correct / total) : 0;
    var note = total ? Math.round(correct / total * 20 * 2) / 2 : 0;
    var topics = {};
    items.forEach(function (it) { if (!isOk(it)) topics[it.q.t] = (topics[it.q.t] || 0) + 1; });
    return { correct: correct, total: total, pct: pct, note: note, wrongTopics: topics,
      wrong: items.filter(function (it) { return !isOk(it); }) };
  }

  function mount(host, hooks) {
    hooks = hooks || {};
    var cfg = { mod: 'all', lvl: 'all', mode: 'train', count: 10 };
    var S = null;          // série en cours : {items, i, mode, filters, saved, revealed}
    var MODS = B.content.MODULES;

    function avail() { return pick({ mod: cfg.mod, lvl: cfg.lvl, count: 9999 }).length; }

    /* ---------- écran de configuration ---------- */
    function setup() {
      S = null;
      var n = avail();
      host.innerHTML = '<div class="quiz">' +
        '<div class="card"><h3>Mode</h3><div class="opts-row" role="group" aria-label="Mode">' +
        chip('mode', 'train', 'Entraînement', cfg.mode) + chip('mode', 'exam', 'Examen', cfg.mode) + '</div>' +
        '<p class="small muted">' + (cfg.mode === 'train' ? 'Correction et explication après chaque réponse.' : 'Les corrections ne sont affichées qu\'à la fin ; tu peux changer tes réponses avant de terminer.') + '</p></div>' +
        '<div class="card"><h3>Module</h3><div class="opts-row" role="group" aria-label="Module">' + chip('mod', 'all', 'Tous', cfg.mod) +
        MODS.map(function (m) { return chip('mod', m.id, m.letter + ' · ' + m.title.split(' ')[0], cfg.mod); }).join('') + '</div></div>' +
        '<div class="card"><h3>Difficulté</h3><div class="opts-row" role="group" aria-label="Difficulté">' + chip('lvl', 'all', 'Tous niveaux', String(cfg.lvl)) +
        [1, 2, 3].map(function (l) { return chip('lvl', l, LEVELS[l], String(cfg.lvl)); }).join('') + '</div>' +
        '<h3>Nombre de questions</h3><div class="opts-row" role="group" aria-label="Nombre de questions">' + [5, 10, 15, 20].map(function (c) { return chip('count', c, c, String(cfg.count)); }).join('') + '</div></div>' +
        '<p class="muted small">' + n + ' question' + (n > 1 ? 's' : '') + ' disponible' + (n > 1 ? 's' : '') + ' avec ces choix' + (n && n < cfg.count ? ' (la série sera plus courte)' : '') + '.</p>' +
        '<button class="btn primary block" data-act="start"' + (n ? '' : ' disabled') + '>Commencer</button></div>';
    }
    function chip(key, val, label, cur) { return '<button class="chip" data-cfg="' + key + '" data-val="' + val + '" aria-pressed="' + (String(val) === String(cur)) + '">' + esc(label) + '</button>'; }

    function start(items, filters) {
      if (!items.length) return;
      S = { items: items, i: 0, mode: cfg.mode, filters: filters || { mod: cfg.mod, lvl: cfg.lvl }, saved: false, revealed: false };
      question();
    }

    /* ---------- question ---------- */
    function question() {
      var it = S.items[S.i], q = it.q, last = S.i === S.items.length - 1, exam = S.mode === 'exam';
      var mod = B.content.byId(q.m);
      var html = '<div class="card quizcard"><div class="qhead"><span>Question ' + (S.i + 1) + ' / ' + S.items.length + '</span>' +
        '<span><span class="pill">' + esc(mod.letter + ' · ' + KINDS[q.k]) + '</span> <span class="pill">' + LEVELS[q.l] + '</span></span></div>' +
        '<div class="pbar" aria-hidden="true"><i style="width:' + Math.round(100 * (S.i + (S.revealed ? 1 : 0)) / S.items.length) + '%"></i></div>' +
        '<p class="qtext" id="qtext">' + esc(q.q) + '</p>' + (q.f ? '<div id="qfig" class="fig"></div>' : '') +
        '<div role="group" aria-labelledby="qtext" id="opts">';
      it.order.forEach(function (oi, p) {
        var cls = 'opt', mark = '';
        if (S.revealed) {
          if (oi === q.a) { cls += ' good'; mark = ' ✔'; } else if (it.chosen === oi) { cls += ' bad'; mark = ' ✘'; }
        } else if (it.chosen === oi) cls += ' sel';
        html += '<button class="' + cls + '" data-opt="' + oi + '" aria-pressed="' + (it.chosen === oi) + '"' + (S.revealed ? ' disabled' : '') + '><span class="l">' + LETTERS[p] + '</span><span>' + esc(q.o[oi]) + mark + '</span></button>';
      });
      html += '</div>';
      if (S.revealed) {
        var ok = isOk(it);
        html += '<div class="expl ' + (ok ? 'okk' : 'ko') + '" role="status"><b>' + (ok ? '✔ Bonne réponse.' : '✘ Réponse incorrecte.') + '</b> ' +
          (ok ? '' : 'Bonne réponse : <b>' + esc(q.o[q.a]) + '</b>. ') + esc(q.e) +
          (!ok && it.chosen !== null && q.w && q.w[it.chosen] ? '<br><span class="small">Pourquoi pas « ' + esc(q.o[it.chosen]) + ' » : ' + esc(q.w[it.chosen]) + '</span>' : '') + '</div>';
      }
      html += '<div class="row" style="margin-top:8px">';
      if (exam) {
        html += '<button class="btn" data-act="prev"' + (S.i === 0 ? ' disabled' : '') + '>← Précédente</button>' +
          (last ? '<button class="btn primary" style="flex:1" data-act="finish">Terminer l\'examen</button>' : '<button class="btn primary" style="flex:1" data-act="next">Suivante →</button>');
      } else if (!S.revealed) {
        html += '<button class="btn primary" style="flex:1" data-act="validate"' + (it.chosen === null ? ' disabled' : '') + '>Valider</button>';
      } else {
        html += '<button class="btn primary" style="flex:1" data-act="' + (last ? 'finish' : 'next') + '">' + (last ? 'Voir le résultat' : 'Question suivante →') + '</button>';
      }
      html += '<button class="btn ghost" data-act="quit" aria-label="Abandonner">✕</button></div>';
      if (exam) html += '<div class="stepdots" style="margin-top:8px" role="group" aria-label="Aller à une question">' + S.items.map(function (x, k) {
        return '<button class="dot' + (k === S.i ? ' on' : (x.chosen !== null ? ' done' : '')) + '" data-goto="' + k + '" aria-label="Question ' + (k + 1) + (x.chosen !== null ? ' (répondue)' : '') + '">' + (k + 1) + '</button>'; }).join('') + '</div>';
      html += '</div>';
      host.innerHTML = html;
      if (q.f) { var fh = host.querySelector('#qfig'); fh.appendChild(E.snapshot(B.scenes.get(q.f.scene), q.f.step, 'snap')); }
      if (hooks.scrollTop) hooks.scrollTop();
    }

    /* ---------- résultat ---------- */
    function result() {
      var g = grade(S.items), exam = S.mode === 'exam';
      if (!S.saved) {
        S.saved = true;
        var tag = S.filters.mod === 'all' ? 'Tous modules' : B.content.byId(S.filters.mod).title;
        B.store.addResult({ ts: Date.now(), mode: S.mode, mod: S.filters.mod, label: tag, lvl: S.filters.lvl, correct: g.correct, total: g.total, pct: g.pct, note: g.note },
          S.items.map(function (it) { return { topic: it.q.t, ok: isOk(it) }; }));
      }
      var msg = g.pct >= 85 ? 'Excellent travail !' : g.pct >= 70 ? 'Bien, continue ainsi.' : g.pct >= 50 ? 'Passable : revois les notions ci-dessous.' : 'À retravailler : relis les fiches puis recommence.';
      var topics = Object.keys(g.wrongTopics), topicMod = {};
      B.quizdata.forEach(function (q) { topicMod[q.t] = q.m; });
      var html = '<div class="card score"><div class="big">' + fmt(g.note) + ' / 20</div><div><b>' + g.pct + ' %</b> de réussite · ' + g.correct + ' / ' + g.total + ' bonnes réponses</div>' +
        '<p>' + msg + '</p><div class="pbar"><i style="width:' + g.pct + '%"></i></div><p class="small muted">' + (exam ? 'Mode examen' : 'Mode entraînement') + '</p></div>';
      html += '<div class="card"><h3>Notions à revoir</h3>' + (topics.length ? '<ul>' + topics.map(function (t) {
        return '<li><b>' + esc(t) + '</b> (' + g.wrongTopics[t] + ' erreur' + (g.wrongTopics[t] > 1 ? 's' : '') + ') — <a href="#/m/' + topicMod[t] + '/fiche">voir la fiche</a></li>'; }).join('') + '</ul>' : '<p>Aucune : tout est juste ! 🎉</p>') + '</div>';
      html += '<div class="card"><h3>' + (exam ? 'Correction complète' : 'Détail des réponses') + '</h3>';
      S.items.forEach(function (it, k) {
        var q = it.q, ok = isOk(it);
        html += '<details style="margin-bottom:8px"' + (!ok ? ' open' : '') + '><summary><b>' + (ok ? '✔' : '✘') + ' Question ' + (k + 1) + '</b> — ' + esc(q.q) + '</summary>' +
          '<p class="small">Ta réponse : <b>' + (it.chosen === null ? 'aucune' : esc(q.o[it.chosen])) + '</b><br>Bonne réponse : <b>' + esc(q.o[q.a]) + '</b></p><p class="small">' + esc(q.e) + '</p>' +
          (q.w ? '<ul class="small">' + q.o.map(function (o, i) { return i !== q.a && q.w[i] ? '<li><i>' + esc(o) + '</i> : ' + esc(q.w[i]) + '</li>' : ''; }).join('') + '</ul>' : '') + '</details>';
      });
      html += '</div><div class="row">' + (g.wrong.length ? '<button class="btn" data-act="redo-wrong" style="flex:1">Refaire mes erreurs</button>' : '') +
        '<button class="btn primary" data-act="again" style="flex:1">Nouveau quiz</button></div>';
      host.innerHTML = '<div class="quiz result">' + html + '</div>';
      if (hooks.scrollTop) hooks.scrollTop();
    }

    function finish() {
      if (S.mode === 'exam') {
        var un = S.items.filter(function (x) { return x.chosen === null; }).length;
        if (un && hooks.confirm) { hooks.confirm('Il reste ' + un + ' question' + (un > 1 ? 's' : '') + ' sans réponse (comptées fausses). Terminer quand même ?').then(function (y) { if (y) result(); }); return; }
      }
      result();
    }

    host.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.cfg) { var v = b.dataset.val; cfg[b.dataset.cfg] = (b.dataset.cfg === 'count') ? +v : v; setup(); return; }
      if (b.dataset.opt !== undefined && S && !S.revealed) { S.items[S.i].chosen = +b.dataset.opt; question(); return; }
      if (b.dataset.goto !== undefined && S) { S.i = +b.dataset.goto; question(); return; }
      var a = b.dataset.act; if (!a) return;
      if (a === 'start') start(pick({ mod: cfg.mod, lvl: cfg.lvl, count: cfg.count }));
      else if (a === 'validate') { if (S.items[S.i].chosen !== null) { S.revealed = true; question(); } }
      else if (a === 'next') { S.i = Math.min(S.i + 1, S.items.length - 1); S.revealed = false; question(); }
      else if (a === 'prev') { S.i = Math.max(S.i - 1, 0); question(); }
      else if (a === 'finish') finish();
      else if (a === 'again') setup();
      else if (a === 'redo-wrong') { var w = grade(S.items).wrong.map(function (it) { return { q: it.q, order: pick({ count: 0 }).length ? it.order : it.order, chosen: null }; }); var f = S.filters; start(w, f); }
      else if (a === 'quit') {
        (hooks.confirm ? hooks.confirm('Abandonner cette série ? Les réponses ne seront pas enregistrées.') : Promise.resolve(true)).then(function (y) { if (y) setup(); });
      }
    });
    setup();
    return { destroy: function () { host.innerHTML = ''; },
      _api: { cfg: cfg, state: function () { return S; }, start: function (f) { cfg.mod = f.mod || 'all'; cfg.lvl = f.lvl || 'all'; cfg.mode = f.mode || 'train'; cfg.count = f.count || 10; start(pick({ mod: cfg.mod, lvl: cfg.lvl, count: cfg.count })); } } };
  }

  B.quiz = { mount: mount, pick: pick, grade: grade, isOk: isOk, shuffle: shuffle, LEVELS: LEVELS, fmt: fmt };
})(window.BIOLAB = window.BIOLAB || {});
