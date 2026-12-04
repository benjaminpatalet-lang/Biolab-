/* BIOLAB — cours.js : lecteur de cours détaillés.
   Chaque chapitre est enregistré par B.cours.register(idModule, {intro, sections:[{title, topic, blocks:[…]}]}).
   Blocs : {p} paragraphe · {ul} / {ol} listes · {key} à retenir · {warn} pièges · {math} analogie mathématique
           {table:{head, rows, cap}} · {check:{q,o,a,why}} mini-question · {ex:{q, answer}} exercice corrigé.
   Le texte est écrit par nous (HTML de confiance) ; les entrées utilisateur ne passent jamais ici. */
(function (B) {
  'use strict';
  var E = B.engine, esc = E.esc, DATA = {};

  function register(id, chap) { DATA[id] = chap; }
  function has(id) { return !!DATA[id]; }

  function list(tag, items) { return '<' + tag + '>' + items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</' + tag + '>'; }

  function block(b, ctx) {
    if (b.p) return '<p>' + b.p + '</p>';
    if (b.ul) return list('ul', b.ul);
    if (b.ol) return list('ol', b.ol);
    if (b.key) return '<div class="callout key"><b>À retenir</b>' + (Array.isArray(b.key) ? list('ul', b.key) : '<p>' + b.key + '</p>') + '</div>';
    if (b.warn) return '<div class="callout warn"><b>Piège fréquent</b>' + (Array.isArray(b.warn) ? list('ul', b.warn) : '<p>' + b.warn + '</p>') + '</div>';
    if (b.math) return '<div class="callout math"><b>Avec tes maths</b><p>' + b.math + '</p></div>';
    if (b.table) {
      var t = b.table;
      return '<div class="tablewrap"><table>' + (t.cap ? '<caption>' + t.cap + '</caption>' : '') + '<tr>' + t.head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' +
        t.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>';
    }
    if (b.check) {
      var id = 'chk' + (ctx.n++);
      ctx.checks[id] = { c: b.check, topic: ctx.topic };
      return '<div class="check card" data-chk="' + id + '"><b>Vérifie-toi</b><p class="qtext">' + b.check.q + '</p>' +
        b.check.o.map(function (o, i) { return '<button class="opt" data-i="' + i + '"><span class="l">' + 'ABCD'[i] + '</span><span>' + o + '</span></button>'; }).join('') +
        '<div class="expl" hidden></div></div>';
    }
    if (b.ex) return '<div class="check card"><b>Exercice</b><p class="qtext">' + b.ex.q + '</p><button class="btn" data-sol>Voir la correction</button><div class="expl" hidden>' + b.ex.answer + '</div></div>';
    return '';
  }

  function render(host, id) {
    var chap = DATA[id], ctx = { n: 0, checks: {}, topic: '' };
    var h = '<div class="cours"><p class="lead">' + chap.intro + '</p>' +
      '<div class="toc">' + chap.sections.map(function (s, i) { return '<button class="chip" data-go="' + i + '">' + (i + 1) + '. ' + esc(s.short || s.title) + '</button>'; }).join('') + '</div>';
    chap.sections.forEach(function (s, i) {
      ctx.topic = s.topic || '';
      h += '<section id="sec' + i + '" class="card"><h2><span class="secno">' + (i + 1) + '</span> ' + s.title + '</h2>' + s.blocks.map(function (b) { return block(b, ctx); }).join('') + '</section>';
    });
    h += '<p class="note">Tu as fini ce cours ? Regarde l\'<a href="#/m/' + id + '/' + chap.next + '">animation</a>, puis fais le <a href="#/quiz">quiz</a>.</p></div>';
    host.innerHTML = h;

    function onClick(e) {
      var go = e.target.closest('[data-go]');
      if (go) { var el = host.querySelector('#sec' + go.dataset.go); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      var sol = e.target.closest('[data-sol]');
      if (sol) { var ex = sol.nextElementSibling; ex.hidden = !ex.hidden; sol.textContent = ex.hidden ? 'Voir la correction' : 'Masquer la correction'; return; }
      var opt = e.target.closest('.check .opt'); if (!opt) return;
      var box = opt.closest('.check'), c = ctx.checks[box.dataset.chk];
      if (!c || box.dataset.done) return; box.dataset.done = '1';
      var i = +opt.dataset.i, ok = i === c.c.a;
      Array.prototype.forEach.call(box.querySelectorAll('.opt'), function (b, k) {
        b.disabled = true; if (k === c.c.a) b.classList.add('good'); else if (k === i) b.classList.add('bad');
        if (k === c.c.a) b.querySelector('span:last-child').insertAdjacentHTML('beforeend', ' ✔'); else if (k === i) b.querySelector('span:last-child').insertAdjacentHTML('beforeend', ' ✘');
      });
      var ex = box.querySelector('.expl'); ex.hidden = false;
      ex.innerHTML = '<b class="verdict ' + (ok ? 'okk' : 'ko') + '">' + (ok ? 'Bonne réponse.' : 'Réponse incorrecte.') + '</b> ' + c.c.why;
      if (B.store && c.topic) B.store.recordTopic(c.topic, ok);
    }
    host.addEventListener('click', onClick);
    return { destroy: function () { host.removeEventListener('click', onClick); } };
  }

  B.cours = { register: register, has: has, render: render, data: DATA };
})(window.BIOLAB);
