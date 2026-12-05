/* BIOLAB — Atelier de séquences : brin complémentaire, transcription, lecture des codons.
   Boutons tactiles uniquement (pas de clavier). Le sens de lecture est celui du cours : on écrit en face, base par base. */
(function (B) {
  'use strict';
  var G = B.genetics, esc = B.engine.esc;
  var BASES = ['A', 'T', 'G', 'C'];
  function rnd(n) { return Math.floor(Math.random() * n); }
  function randSeq(n) { var s = ''; for (var i = 0; i < n; i++) s += BASES[rnd(4)]; return s; }
  var AAS = (function () { var o = {}; Object.keys(G.CODON).forEach(function (c) { o[G.CODON[c]] = 1; }); return Object.keys(o).sort(); })();
  var DNA2RNA_OF_TEMPLATE = { A: 'U', T: 'A', G: 'C', C: 'G' };
  function rnaToTemplate(r) { return r.split('').map(function (b) { return { A: 'T', U: 'A', G: 'C', C: 'G' }[b]; }).join(''); }

  var MODES = {
    comp: { label: 'Brin complémentaire', topic: 'Séquences : ADN',
      make: function (lvl) { var s = randSeq(5 + lvl * 3); return { given: s, givenLabel: 'Brin d\'ADN (brin transcrit)', alpha: ['A', 'T', 'G', 'C'], answer: G.complement(s), askLabel: 'Écris le brin complémentaire de ADN, base par base', steps: 'A↔T et G↔C.' }; } },
    arn: { label: 'Transcription', topic: 'Séquences : transcription',
      make: function (lvl) { var s = randSeq(6 + lvl * 3); return { given: s, givenLabel: 'Brin transcrit de l\'ADN', alpha: ['A', 'U', 'G', 'C'], answer: G.transcribeFromTemplate(s), askLabel: 'Écris l\'ARNm synthétisé par l\'ARN polymérase', steps: 'A→U, T→A, G→C, C→G (l\'ARN n\'a pas de T, il a de l\'U).' }; } },
    trad: { label: 'Traduction', topic: 'Séquences : traduction',
      make: function (lvl) {
        var cod = ['AUG'], n = 2 + lvl, all = Object.keys(G.CODON).filter(function (c) { return G.CODON[c] !== 'Stop'; });
        for (var i = 0; i < n; i++) { var t = all[rnd(all.length)].replace(/T/g, 'U'); cod.push(t); }
        return { codons: cod, mrna: cod.join('') }; } }
  };
  // la table du module genetics est écrite avec T : on convertit à la volée
  function aaOf(rnaCodon) { return G.CODON[rnaCodon.replace(/U/g, 'T')]; }

  function mount(host) {
    var mode = 'comp', lvl = 1, ex = null, typed = '', done = false, score = { ok: 0, n: 0 };
    host.innerHTML = '<div class="card atelier"><b>Atelier de séquences</b><p class="small muted">Choisis un exercice, réponds avec les boutons, puis vérifie. La correction explique chaque base.</p>' +
      '<div class="opts-row" data-modes></div><div class="opts-row" data-levels></div><div data-ex></div><p class="small muted" data-score></p></div>';
    var modes = host.querySelector('[data-modes]'), levels = host.querySelector('[data-levels]'), box = host.querySelector('[data-ex]'), sc = host.querySelector('[data-score]');
    function head() {
      modes.innerHTML = Object.keys(MODES).map(function (k) { return '<button class="chip" data-mode="' + k + '" aria-pressed="' + (k === mode) + '">' + MODES[k].label + '</button>'; }).join('');
      levels.innerHTML = [1, 2, 3].map(function (l) { return '<button class="chip" data-lvl="' + l + '" aria-pressed="' + (l === lvl) + '">Niveau ' + l + '</button>'; }).join('');
      sc.textContent = score.n ? 'Score de la séance : ' + score.ok + ' / ' + score.n : '';
    }
    function spaced(s) { return s.split('').join(' '); }
    function record(ok) { done = true; score.n++; if (ok) score.ok++; try { B.store.recordTopic(MODES[mode].topic, ok); } catch (e) { } head(); }
    function newEx() {
      done = false; typed = ''; ex = MODES[mode].make(lvl); head(); drawEx();
    }
    function drawEx() {
      if (mode === 'trad') {
        box.innerHTML = '<p>ARNm :</p><p class="seq" aria-label="ARNm">' + ex.codons.map(function (c) { return '<span class="cod">' + c + '</span>'; }).join(' ') + '</p>' +
          '<p>Choisis l\'acide aminé de chaque codon :</p><div class="trad">' + ex.codons.map(function (c, i) {
            return '<label class="cod-row"><span class="cod">' + c + '</span> <select data-i="' + i + '" aria-label="Codon ' + c + '"><option value="">?</option>' +
              AAS.map(function (a) { return '<option>' + a + '</option>'; }).join('') + '</select></label>'; }).join('') + '</div>' +
          '<div class="opts-row"><button class="btn primary" data-check>Vérifier</button><button class="btn" data-next>Autre exercice</button></div><div class="expl" hidden></div>';
        return;
      }
      box.innerHTML = '<p class="small muted">' + esc(ex.givenLabel) + '</p><p class="seq" aria-label="séquence donnée">' + spaced(ex.given) + '</p>' +
        '<p>' + esc(ex.askLabel) + '</p><p class="seq answer" data-typed aria-live="polite">' + spaced(typed) + '<span class="caret">▏</span></p>' +
        '<div class="opts-row keys">' + ex.alpha.map(function (b) { return '<button class="btn key" data-key="' + b + '" aria-label="Base ' + b + '">' + b + '</button>'; }).join('') +
        '<button class="btn" data-back aria-label="Effacer la dernière base">⌫</button></div>' +
        '<div class="opts-row"><button class="btn primary" data-check>Vérifier</button><button class="btn" data-next>Autre exercice</button></div><div class="expl" hidden></div>';
    }
    function check() {
      if (done) return;
      var e = box.querySelector('.expl'), ok, html;
      if (mode === 'trad') {
        var sel = box.querySelectorAll('select'), good = 0, rows = '';
        Array.prototype.forEach.call(sel, function (s, i) {
          var right = aaOf(ex.codons[i]), g = s.value === right; if (g) good++;
          rows += '<li><b>' + ex.codons[i] + '</b> → ' + right + (g ? ' ✔' : ' ✘ (tu as mis ' + (s.value || 'rien') + ')') + '</li>';
        });
        ok = good === ex.codons.length;
        html = '<b class="verdict ' + (ok ? 'okk' : 'ko') + '">' + (ok ? 'Bravo, tout est juste.' : good + ' sur ' + ex.codons.length + ' justes.') + '</b><ul>' + rows + '</ul>' +
          '<p>Méthode : on découpe l\'ARNm en triplets (codons) à partir de AUG, puis on lit chaque codon dans le tableau du code génétique. Le brin d\'ADN transcrit correspondant était ' + rnaToTemplate(ex.mrna) + '.</p>';
      } else {
        ok = typed === ex.answer;
        var rows2 = ex.given.split('').map(function (b, i) {
          var r = ex.answer[i], t = typed[i], g = t === r;
          return '<span class="pair ' + (g ? 'okk' : 'ko') + '">' + b + '→' + r + (g ? '' : ' (toi : ' + (t || '·') + ')') + '</span>';
        }).join(' ');
        html = '<b class="verdict ' + (ok ? 'okk' : 'ko') + '">' + (ok ? 'Bravo, séquence juste.' : 'Pas tout à fait.') + '</b><p>Réponse : <span class="seq">' + spaced(ex.answer) + '</span></p><p class="small">' + rows2 + '</p><p>Règle : ' + ex.steps + '</p>' +
          (typed.length !== ex.answer.length ? '<p class="small">Ta réponse a ' + typed.length + ' bases, il en fallait ' + ex.answer.length + '.</p>' : '');
      }
      e.innerHTML = html; e.hidden = false; record(ok);
    }
    host.addEventListener('click', function (ev) {
      var t = ev.target.closest('button'); if (!t || !host.contains(t)) return;
      if (t.dataset.mode) { mode = t.dataset.mode; newEx(); }
      else if (t.dataset.lvl) { lvl = +t.dataset.lvl; newEx(); }
      else if (t.dataset.key && !done) { if (typed.length < ex.answer.length + 2) { typed += t.dataset.key; box.querySelector('[data-typed]').innerHTML = spaced(typed) + '<span class="caret">▏</span>'; } }
      else if (t.hasAttribute('data-back') && !done) { typed = typed.slice(0, -1); box.querySelector('[data-typed]').innerHTML = spaced(typed) + '<span class="caret">▏</span>'; }
      else if (t.hasAttribute('data-check')) check();
      else if (t.hasAttribute('data-next')) newEx();
    });
    newEx();
    return { destroy: function () { host.innerHTML = ''; }, _api: { state: function () { return { mode: mode, ex: ex }; } } };
  }
  B.atelier = { mount: mount, _aaOf: aaOf };
})(window.BIOLAB);
