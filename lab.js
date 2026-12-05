/*
 * BIOLAB — lab.js
 * Module F : laboratoire interactif de mutations. Toute la logique génétique est dans
 * genetics.js ; ce fichier gère l'interface. À chaque action, la séquence est reconstruite
 * à partir de la séquence d'origine + liste d'opérations, puis les codons sont recalculés.
 */
(function (B) {
  'use strict';
  var G = B.genetics, E = B.engine, esc = E.esc;

  var PRESETS = [
    { id: 'etude', label: 'Gène d\'étude', seq: 'ATGGCTGAATTCAAGGGTTGCCCATAA',
      note: 'Gène fictif de 27 nucléotides : 9 codons (Met–Ala–Glu–Phe–Lys–Gly–Cys–Pro–Stop).' },
    { id: 'cours', label: 'Exemple du cours', seq: 'ATGCTCCCCGCATAA',
      note: 'Exemple de ton cours, écrit sur le brin codant : ARNm AUG-CUC-CCC-GCA = Met–Leu–Pro–Ala, suivi d\'un codon stop. Essaie : CCC → CCG (silencieuse), inversion de ATG (→ GTA, Val), délétion d\'un C.' },
    { id: 'globine', label: 'β-globine (début)', seq: 'ATGGTGCACCTGACTCCTGAGGAGAAGTCTGCCGTTACTTAA',
      note: 'Début réel du gène de la β-globine (chaîne de l\'hémoglobine), tronqué, avec un codon stop ajouté. Essaie de remplacer le A du nucléotide 17 par un T : GAG → GTG (Glu → Val), c\'est la mutation de la drépanocytose.' }
  ];
  var CHALLENGES = [
    ['silent', 'Mutation silencieuse', 'Change le 3ᵉ nucléotide d\'un codon sans changer l\'acide aminé (ex. GCT → GCC).'],
    ['missense', 'Mutation faux-sens', 'Change un acide aminé en un autre par une substitution.'],
    ['nonsense', 'Mutation non-sens', 'Fais apparaître un codon stop trop tôt (TAA, TAG ou TGA).'],
    ['frameshift', 'Décalage du cadre de lecture', 'Insère ou supprime 1 nucléotide.'],
    ['inversion', 'Inversion', 'Retourne un triplet (ex. ATG → GTA) et regarde l\'acide aminé obtenu.'],
    ['inframe', 'Insertion / délétion en phase', 'Insère ou supprime 3 nucléotides d\'affilée.']
  ];
  var MAXLEN = 60;
  var OPNAME = { sub: 'Substitution', ins: 'Insertion', del: 'Délétion' };

  /** Table du code génétique (brin codant, lettres T). */
  function codeTable() {
    var O = 'TCAG', h = '<div class="tablewrap"><table class="tbl mono"><thead><tr><th>1ʳᵉ \\ 2ᵉ</th>' + O.split('').map(function (b) { return '<th>' + b + '</th>'; }).join('') + '</tr></thead><tbody>';
    for (var a = 0; a < 4; a++) {
      h += '<tr><th>' + O[a] + '</th>';
      for (var b = 0; b < 4; b++) {
        h += '<td>';
        for (var c = 0; c < 4; c++) { var cod = O[a] + O[b] + O[c]; h += cod + ' ' + G.CODON[cod] + '<br>'; }
        h += '</td>';
      }
      h += '</tr>';
    }
    return h + '</tbody></table></div><p class="small muted">Codons écrits comme sur le brin codant (avec T). Dans l\'ARNm, T devient U. AUG = Met = codon d\'initiation ; Stop : TAA, TAG, TGA (UAA, UAG, UGA).</p>';
  }

  function codonHTML(cells, orig, opts) {
    var seq = cells.map(function (c) { return c.b; }).join(''), tr = G.translate(seq), html = '', i, k;
    var otr = orig ? G.translate(orig) : null;
    for (i = 0; i < cells.length; i += 3) {
      var ci = i / 3, grp = cells.slice(i, i + 3), full = grp.length === 3, row = full ? tr.codons[ci] : null;
      var cls = 'codon' + (row && row.stop && row.read ? ' read-stop' : '') + (row && !row.read ? ' unread' : '');
      var nts = grp.map(function (c, j) {
        var idx = i + j, t = c.tag ? ' ' + c.tag : '', sel = opts.sel === idx ? ' sel' : '';
        var tag = c.tag === 'ins' ? '<span class="tag">+</span>' : c.tag === 'sub' ? '<span class="tag">↻</span>' : c.tag === 'del' ? '<span class="tag">✕</span>' : c.tag === 'inv' ? '<span class="tag">⇄</span>' : '';
        var lab = (c.tag === 'ins' ? 'ajouté ' : c.tag === 'sub' ? 'remplacé ' : c.tag === 'del' ? 'supprimé ' : c.tag === 'inv' ? 'inversé ' : '') + c.b + ', nucléotide ' + (idx + 1);
        return opts.tap ? '<button class="nt' + t + sel + '" data-b="' + c.b + '" data-pos="' + idx + '" aria-label="' + lab + '">' + c.b + tag + '</button>'
          : '<span class="nt' + t + '" data-b="' + c.b + '" role="img" aria-label="' + lab + '">' + c.b + tag + '</span>';
      }).join('');
      var aa = full ? row.aa : '—', chg = '';
      if (opts.compare && otr && full) { var oc = otr.codons[ci]; if (!oc || oc.aa !== row.aa || oc.codon !== row.codon) chg = oc && oc.aa === row.aa ? ' (≠ codon)' : ' ≠'; }
      html += '<div class="' + cls + '">' + '<div class="nts">' + nts + '</div><div class="aa' + (full && row.stop ? ' stop' : '') + '">' + esc(aa) + esc(chg) + '</div></div>';
    }
    return html;
  }

  function protHTML(tr, otr) {
    var h = tr.protein.map(function (a, i) { var ch = otr && otr.protein[i] !== a; return '<span' + (ch ? ' class="chg"' : '') + '>' + (ch ? '≠ ' : '') + a + '</span>'; }).join(' ');
    h += tr.stopped ? ' <span style="background:var(--danger);color:#fff">Stop</span>' : ' <span class="muted small">(pas de codon stop dans la séquence)</span>';
    return h || '<span class="muted">(aucun acide aminé)</span>';
  }

  function mount(host, hooks) {
    hooks = hooks || {};
    var pre = 0, ops = [], mode = 'sub', pos = 0, base = 'A', msg = '';
    var done = (B.store && B.store.get().lab.done) || {};
    var seen = {};
    host.innerHTML = '<div class="lab">' +
      '<div class="opts-row" id="lab-presets" role="group" aria-label="Choisir un gène"></div>' +
      '<p class="note" id="lab-note"></p>' +
      '<div class="card"><h3>1. Séquence initiale</h3><div class="seq" id="lab-orig"></div><div class="prot" id="lab-oprot"></div>' +
      '<p class="small muted">Brin codant lu de gauche à droite, par codons de 3 nucléotides à partir du 1ᵉʳ (ATG).</p></div>' +
      '<div class="card"><h3>2. Expérience</h3>' +
      '<div class="opts-row" role="group" aria-label="Type de mutation">' +
      '<button class="chip" data-mode="sub" aria-pressed="true">Substitution</button><button class="chip" data-mode="ins" aria-pressed="false">Insertion</button><button class="chip" data-mode="del" aria-pressed="false">Délétion</button><button class="chip" data-mode="inv" aria-pressed="false">Inversion</button></div>' +
      '<div class="field"><span id="lab-poslab">Position</span><div class="stepper"><button class="btn icon" data-step="-1" aria-label="Position précédente">−</button><output id="lab-pos" aria-live="polite">1</output><button class="btn icon" data-step="1" aria-label="Position suivante">+</button></div></div>' +
      '<div class="field" id="lab-baserow"><span>Nucléotide</span><div class="row" role="group" aria-label="Choisir le nucléotide">' +
      ['A', 'T', 'G', 'C'].map(function (b) { return '<button class="nbtn" data-b="' + b + '" data-pick="' + b + '" aria-pressed="false">' + b + '</button>'; }).join('') + '</div></div>' +
      '<div class="row"><button class="btn primary" data-act="apply" style="flex:1">Appliquer</button><button class="btn" data-act="undo">↩ Annuler</button><button class="btn" data-act="reset">Réinitialiser</button></div>' +
      '<p class="small muted" id="lab-msg" aria-live="polite"></p></div>' +
      '<div class="card"><h3>3. Séquence modifiée</h3><p class="small muted">Touche un nucléotide pour choisir sa position. Contours : + ajouté, ↻ remplacé, ✕ supprimé.</p>' +
      '<div class="seq" id="lab-mut"></div><div class="prot" id="lab-mprot"></div>' +
      '<div class="verdict" id="lab-verdict" style="margin-top:10px" aria-live="polite"></div><ol class="small" id="lab-hist"></ol></div>' +
      '<div class="card"><h3>Défis</h3><ul id="lab-chal" style="list-style:none;padding:0;margin:0"></ul></div>' +
      '<div class="card"><h3>À retenir</h3><ul class="small"><li><b>Toutes les mutations ne modifient pas la protéine</b> : le code génétique est redondant.</li>' +
      '<li><b>Mutation génique</b> : changement de la séquence d\'un gène (substitution, insertion, délétion). <b>Anomalie chromosomique</b> : changement du nombre ou de la structure des chromosomes (ex. trisomie 21) — ce n\'est pas une mutation génique.</li>' +
      '<li>Une insertion/délétion dont le nombre de nucléotides n\'est pas un multiple de 3 décale le cadre de lecture ; sinon elle le conserve.</li></ul>' +
      '<details><summary class="btn ghost" style="min-height:44px">Afficher le code génétique</summary>' + codeTable() + '</details></div></div>';

    var $ = function (id) { return host.querySelector('#' + id); };
    function orig() { return PRESETS[pre].seq; }
    function state() { return G.buildState(orig(), ops); }

    function render() {
      var st = state(), seq = st.seq, len = seq.length, otr = G.translate(orig()), mtr = G.translate(seq);
      var maxPos = mode === 'ins' ? len : (mode === 'inv' ? len - 3 : len - 1);
      pos = Math.max(0, Math.min(pos, maxPos));
      $('lab-presets').innerHTML = PRESETS.map(function (p, i) { return '<button class="chip" data-preset="' + i + '" aria-pressed="' + (i === pre) + '">' + esc(p.label) + '</button>'; }).join('');
      $('lab-note').textContent = PRESETS[pre].note;
      // séquence initiale (avec repères des nucléotides touchés)
      var oc = orig().split('').map(function (b, i) { return { b: b, tag: st.origMarks[i] }; });
      $('lab-orig').innerHTML = codonHTML(oc, null, {});
      $('lab-oprot').innerHTML = '<b>Protéine :</b> ' + protHTML(otr, null);
      // séquence modifiée
      $('lab-mut').innerHTML = codonHTML(st.cells, orig(), { tap: true, sel: pos < len ? pos : -1, compare: true });
      $('lab-mprot').innerHTML = '<b>Protéine :</b> ' + protHTML(mtr, otr);
      var cl = G.classify(orig(), seq), v = $('lab-verdict');
      var extra = '';
      if (cl.kind !== 'none') {
        var d = 0; while (d < mtr.protein.length && d < otr.protein.length && mtr.protein[d] === otr.protein[d]) d++;
        var same = mtr.protein.join() === otr.protein.join() && mtr.stopped === otr.stopped;
        extra = '<br><span class="small">Longueur : ' + orig().length + ' → ' + len + ' nucléotides (' + (len - orig().length >= 0 ? '+' : '') + (len - orig().length) + '). Protéine : ' + otr.protein.length + ' → ' + mtr.protein.length + ' acides aminés' +
          (same ? ', <b>identique</b>.' : '. Premier acide aminé modifié : n° ' + (d + 1) + '.') + '</span>';
      }
      v.className = 'verdict ' + cl.kind; v.innerHTML = '<b>' + esc(cl.label) + '</b>' + esc(cl.text) + extra;
      // historique
      var h = '', k;
      for (k = 0; k < ops.length; k++) {
        var o = ops[k], before = G.buildState(orig(), ops.slice(0, k)).seq;
        h += '<li>' + (o.type === 'sub' ? 'Substitution : nucléotide ' + (o.pos + 1) + ', ' + before[o.pos] + ' → ' + o.base
          : o.type === 'inv' ? 'Inversion des nucléotides ' + (o.pos + 1) + ' à ' + (o.pos + 3) + ' (' + before.substr(o.pos, 3) + ' → ' + before.substr(o.pos, 3).split('').reverse().join('') + ')'
          : o.type === 'ins' ? 'Insertion de ' + o.base + ' avant le nucléotide ' + (o.pos + 1) : 'Délétion du nucléotide ' + (o.pos + 1) + ' (' + before[o.pos] + ')') + '</li>';
      }
      $('lab-hist').innerHTML = h || '<li class="muted" style="list-style:none">Aucune opération pour l\'instant.</li>';
      // contrôles
      $('lab-pos').textContent = (pos + 1);
      $('lab-poslab').textContent = mode === 'inv' ? 'Inverser le triplet à partir du nucléotide n°' : mode === 'ins' ? 'Insérer avant le nucléotide n°' : (mode === 'sub' ? 'Remplacer le nucléotide n°' : 'Supprimer le nucléotide n°');
      $('lab-baserow').style.display = (mode === 'del' || mode === 'inv') ? 'none' : '';
      Array.prototype.forEach.call(host.querySelectorAll('[data-mode]'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === mode)); });
      Array.prototype.forEach.call(host.querySelectorAll('[data-pick]'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.pick === base)); });
      host.querySelector('[data-act=undo]').disabled = !ops.length;
      $('lab-msg').textContent = msg;
      $('lab-chal').innerHTML = CHALLENGES.map(function (c) {
        var ok = done[c[0]] || seen[c[0]];
        return '<li style="padding:6px 0;border-bottom:1px solid var(--line)"><b>' + (ok ? '✅ ' : '⬜ ') + esc(c[1]) + '</b><br><span class="small muted">' + esc(c[2]) + '</span></li>';
      }).join('');
    }

    function apply() {
      var st = state(), len = st.seq.length, op;
      if (mode === 'sub') {
        if (st.seq[pos] === base) { msg = 'Même nucléotide : choisis une base différente de ' + base + '.'; render(); return; }
        op = { type: 'sub', pos: pos, base: base };
      } else if (mode === 'ins') {
        if (len >= MAXLEN) { msg = 'Séquence trop longue pour l\'affichage (' + MAXLEN + ' max).'; render(); return; }
        op = { type: 'ins', pos: pos, base: base };
      } else if (mode === 'inv') {
        var sg = st.seq.substr(pos, 3);
        if (sg.length < 3) { msg = 'Il faut 3 nucléotides à partir de cette position.'; render(); return; }
        if (sg === sg.split('').reverse().join('')) { msg = 'Ce triplet (' + sg + ') se lit pareil à l\'envers : l\'inversion ne change rien. Choisis-en un autre.'; render(); return; }
        op = { type: 'inv', pos: pos, len: 3 };
      } else {
        if (len <= 3) { msg = 'Il reste trop peu de nucléotides.'; render(); return; }
        op = { type: 'del', pos: pos };
      }
      ops.push(op); msg = '';
      if (B.store) B.store.labOp();
      var kind = G.classify(orig(), state().seq).kind;
      if (op.type === 'inv') { seen.inversion = true; if (B.store) { var d0 = B.store.get(); d0.lab.done = d0.lab.done || {}; d0.lab.done.inversion = true; done = d0.lab.done; B.store.save(); } }
      if (kind !== 'none') { seen[kind] = true; if (B.store) { var d = B.store.get(); d.lab.done = d.lab.done || {}; d.lab.done[kind] = true; done = d.lab.done; B.store.save(); } }
      if (hooks.onOp) hooks.onOp(op);
      render();
    }

    host.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.dataset.preset !== undefined) { pre = +t.dataset.preset; ops = []; pos = 0; msg = ''; }
      else if (t.dataset.mode) { mode = t.dataset.mode; msg = ''; }
      else if (t.dataset.pick) { base = t.dataset.pick; }
      else if (t.dataset.step) { pos += +t.dataset.step; }
      else if (t.dataset.pos !== undefined) { pos = +t.dataset.pos; }
      else if (t.dataset.act === 'apply') { apply(); return; }
      else if (t.dataset.act === 'undo') { ops.pop(); msg = ''; }
      else if (t.dataset.act === 'reset') { ops = []; pos = 0; msg = 'Expérience réinitialisée.'; }
      else return;
      render();
    });
    if (B.store) B.store.labSession();
    render();
    return { destroy: function () { host.innerHTML = ''; },
      _api: { ops: function () { return ops.slice(); }, seq: function () { return state().seq; }, apply: apply, render: render,
        set: function (o) { if (o.mode) mode = o.mode; if (o.pos !== undefined) pos = o.pos; if (o.base) base = o.base; render(); } } };
  }

  B.lab = { mount: mount, codeTable: codeTable, PRESETS: PRESETS };
})(window.BIOLAB = window.BIOLAB || {});
