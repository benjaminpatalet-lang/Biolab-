/*
 * BIOLAB — scenes.js
 * Définition des animations : mitose, méiose, réplication, transcription,
 * traduction. Chaque scène = { viewBox, steps[], build(svg) }.
 * Modèle utilisé pour les divisions : 2n = 4 (une paire de grands chromosomes
 * + une paire de petits). Turquoise plein = origine maternelle,
 * violet rayé = origine paternelle (la couleur n'est jamais le seul indice).
 */
(function (B) {
  'use strict';
  var E = B.engine, mk = E.svgEl, PI = Math.PI;
  var M = 'var(--c-m)', P = 'var(--c-p)';

  /* ---------- utilitaires communs aux divisions ---------- */
  function chromDefs(kind) {
    var defs = [], lens = [62, 62, 40, 40];
    for (var i = 0; i < 4; i++) {
      ['a', 'b'].forEach(function (s) {
        var d = { id: 'c' + i + s, len: lens[i], color: i % 2 === 0 ? M : P, stripe: i % 2 === 1,
          dir: kind === 'mitose' ? (s === 'a' ? 1 : -1) : (s === 'a' ? -1 : 1), phase: i * 1.3 + (s === 'b' ? 0.7 : 0) };
        if (kind === 'meiose') {   // crossing-over entre chromatides non-sœurs de la grande paire
          if (d.id === 'c0b') { d.color2 = P; d.stripe2 = true; }
          if (d.id === 'c1a') { d.color2 = M; d.stripe2 = false; }
        }
        defs.push(d);
      });
    }
    return defs;
  }
  function baseState(defs) {
    var st = { cond: 0, bend: 0, spin: 0, s1: 0, s2: 0, g: 0, eq: 0, eqv: 0, chi: 0, chx: 180, chy: 210,
      nC: 0, nT: 0, nB: 0, nTL: 0, nTR: 0, nBL: 0, nBR: 0 };
    for (var p = 0; p < 4; p++) { st['p' + p + 'x'] = 180; st['p' + p + 'y'] = 210; st['p' + p + 'o'] = 0; }
    defs.forEach(function (d) { st[d.id + '.x'] = 180; st[d.id + '.y'] = 210; st[d.id + '.r'] = 0; st[d.id + '.o'] = 0; st[d.id + '.f'] = 0; });
    return st;
  }
  function put(st, id, x, y, r, o) { st[id + '.x'] = x; st[id + '.y'] = y; st[id + '.r'] = r; st[id + '.o'] = o; }
  /** Deux chromatides sœurs d'un chromosome i, centrées en (x,y). */
  function pair(st, i, x, y, r, off, delta, oa, ob) {
    var a = r * PI / 180, c = Math.cos(a), s = Math.sin(a);
    put(st, 'c' + i + 'a', x - off / 2 * c, y - off / 2 * s, r - delta, oa == null ? 1 : oa);
    put(st, 'c' + i + 'b', x + off / 2 * c, y + off / 2 * s, r + delta, ob == null ? 1 : ob);
  }
  function setPole(st, p, x, y, o) { st['p' + p + 'x'] = x; st['p' + p + 'y'] = y; st['p' + p + 'o'] = o; }

  function divisionBuild(defs) {
    return function (svg) {
      var cells = ['TL', 'TR', 'BL', 'BR'].map(function () {
        return mk('ellipse', { fill: 'var(--cell)', stroke: 'var(--cell-stroke)', 'stroke-width': 2.2 }, svg);
      });
      var nuc = function (rx, ry) { return mk('ellipse', { rx: rx, ry: ry, fill: 'var(--nuc)', stroke: 'var(--nuc-stroke)', 'stroke-width': 1.8, 'stroke-dasharray': '5 3' }, svg); };
      var N = { C: nuc(75, 80), T: nuc(62, 52), B: nuc(62, 52), TL: nuc(46, 55), TR: nuc(46, 55), BL: nuc(46, 55), BR: nuc(46, 55) };
      var eq = mk('line', { x1: 36, x2: 324, y1: 210, y2: 210, stroke: 'var(--eq)', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }, svg);
      var eqT = mk('text', { x: 326, y: 184, 'text-anchor': 'end', 'font-size': 9.5, fill: 'var(--muted)' }, svg); eqT.textContent = 'plaque équatoriale';
      var eqv1 = mk('line', { x1: 180, x2: 180, y1: 50, y2: 200, stroke: 'var(--eq)', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }, svg);
      var eqv2 = mk('line', { x1: 180, x2: 180, y1: 220, y2: 370, stroke: 'var(--eq)', 'stroke-width': 1.5, 'stroke-dasharray': '6 5' }, svg);
      var lines = defs.map(function () { return mk('line', { stroke: 'var(--spindle)', 'stroke-width': 1.1 }, svg); });
      var poles = [0, 1, 2, 3].map(function () { return mk('circle', { r: 5.5, fill: 'var(--centro)', stroke: 'var(--spindle)', 'stroke-width': 2 }, svg); });
      var layer = new E.ChromatidLayer(svg, defs);
      var chi = mk('g', {}, svg);
      mk('circle', { r: 10, fill: 'none', stroke: 'var(--accent2)', 'stroke-width': 2.4 }, chi);
      mk('line', { x1: -6, y1: -6, x2: 6, y2: 6, stroke: 'var(--accent2)', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, chi);
      mk('line', { x1: -6, y1: 6, x2: 6, y2: -6, stroke: 'var(--accent2)', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, chi);
      var chiT = mk('text', { 'font-size': 10, 'font-weight': 700, fill: 'var(--accent2)', 'text-anchor': 'end' }, chi); chiT.textContent = 'chiasma'; chiT.style.setProperty('paint-order', 'stroke'); chiT.style.setProperty('stroke', 'var(--cell)'); chiT.style.setProperty('stroke-width', '4px');
      chiT.setAttribute('x', -15); chiT.setAttribute('y', -12);

      function ell(e, cx, cy, rx, ry) { e.setAttribute('cx', cx.toFixed(1)); e.setAttribute('cy', cy.toFixed(1)); e.setAttribute('rx', rx.toFixed(1)); e.setAttribute('ry', ry.toFixed(1)); }
      function op(e, o) { e.setAttribute('opacity', o.toFixed(2)); e.setAttribute('visibility', o < 0.02 ? 'hidden' : 'visible'); }

      return function render(st, meta) {
        var s1 = st.s1, s2 = st.s2, g = st.g, rxb = 140 - 15 * s1;
        var ryb = 170 - 85 * s1, cyT = 210 - 85 * s1 - g * 8, cyB = 210 + 85 * s1 + g * 8;
        ell(cells[0], 180 - 62 * s2 - g * 4 * s2, cyT, rxb - 62 * s2, ryb);
        ell(cells[1], 180 + 62 * s2 + g * 4 * s2, cyT, rxb - 62 * s2, ryb);
        ell(cells[2], 180 - 62 * s2 - g * 4 * s2, cyB, rxb - 62 * s2, ryb);
        ell(cells[3], 180 + 62 * s2 + g * 4 * s2, cyB, rxb - 62 * s2, ryb);
        ell(N.C, 180, 210, 75, 80); op(N.C, st.nC);
        ell(N.T, 180, 125 - g * 8, 62, 52); op(N.T, st.nT);
        ell(N.B, 180, 295 + g * 8, 62, 52); op(N.B, st.nB);
        ell(N.TL, 118 - g * 4 * s2, 125 - g * 8, 46, 55); op(N.TL, st.nTL);
        ell(N.TR, 242 + g * 4 * s2, 125 - g * 8, 46, 55); op(N.TR, st.nTR);
        ell(N.BL, 118 - g * 4 * s2, 295 + g * 8, 46, 55); op(N.BL, st.nBL);
        ell(N.BR, 242 + g * 4 * s2, 295 + g * 8, 46, 55); op(N.BR, st.nBR);
        op(eq, st.eq); op(eqT, st.eq); op(eqv1, st.eqv); op(eqv2, st.eqv);
        for (var p = 0; p < 4; p++) { poles[p].setAttribute('cx', st['p' + p + 'x']); poles[p].setAttribute('cy', st['p' + p + 'y']); op(poles[p], st['p' + p + 'o']); }
        var att = (meta && meta.attach) || {};
        for (var i = 0; i < defs.length; i++) {
          var id = defs[i].id, pi = att[id], ln = lines[i];
          if (pi == null || pi < 0 || st.spin < 0.02 || st[id + '.o'] < 0.02) { ln.setAttribute('visibility', 'hidden'); continue; }
          ln.setAttribute('visibility', 'visible');
          ln.setAttribute('x1', st['p' + pi + 'x']); ln.setAttribute('y1', st['p' + pi + 'y']);
          ln.setAttribute('x2', st[id + '.x']); ln.setAttribute('y2', st[id + '.y']);
          ln.setAttribute('opacity', (0.75 * st.spin * st['p' + pi + 'o']).toFixed(2));
        }
        layer.render(st);
        chi.setAttribute('transform', 'translate(' + st.chx + ',' + st.chy + ')'); op(chi, st.chi);
      };
    };
  }

  var H = [[150, 185, 60], [210, 175, -35], [155, 245, 100], [210, 240, 20]];   // chromatine : x, y, rotation
  var REL = H.map(function (h) { return [h[0] - 180, h[1] - 210, h[2]]; });

  var LEG_DIV = '<span class="sw m"></span> chromosome d\'origine maternelle (plein) &nbsp; <span class="sw p"></span> origine paternelle (rayé) &nbsp; ' +
    '<span class="sw big"></span> grand / <span class="sw small"></span> petit chromosome<br>' +
    '<span class="sw nuc"></span> noyau (pointillé) &nbsp; <span class="sw cen"></span> centrosome / pôle &nbsp; ● centromère';

  /* ======================= MITOSE ======================= */
  function mitosisDef() {
    var defs = chromDefs('mitose'), steps = [], prev = baseState(defs);
    var attAB = {}; defs.forEach(function (d) { attAB[d.id] = d.id.slice(-1) === 'a' ? 0 : 1; });
    function add(info, fn, att) { var st = E.copy(prev); fn(st); info.state = st; info.meta = { attach: att || {} }; steps.push(info); prev = st; }
    var MODEL = 'Modèle : 2n = 4 (2 paires d\'homologues). Les homologues restent séparés pendant toute la mitose. Simplifications : cellule animale schématique, fuseau vertical, chromosomes dessinés en fuseau, durée des phases non respectée.';

    add({ name: 'Interphase — phase G1', text: 'La cellule ne se divise pas encore. Les 4 chromosomes sont sous forme de chromatine : de longs filaments fins, invisibles un par un, dans le noyau. Chaque chromosome n\'a qu\'une chromatide (une molécule d\'ADN).',
      events: ['ADN non condensé (chromatine)', 'Chaque chromosome = 1 chromatide = 1 molécule d\'ADN', 'Un seul centrosome'], count: '4 chromosomes à 1 chromatide (2n = 4) · 4 molécules d\'ADN' }, function (st) {
      st.nC = 1; setPole(st, 0, 272, 210, 1); setPole(st, 1, 272, 210, 1);
      for (var i = 0; i < 4; i++) pair(st, i, H[i][0], H[i][1], H[i][2], 0, 0, 1, 0);
    });
    add({ name: 'Interphase — phases S et G2 : réplication de l\'ADN', text: 'Avant de se diviser, la cellule réplique son ADN (phase S). Chaque molécule d\'ADN est copiée : chaque chromosome possède désormais deux chromatides sœurs identiques. Le centrosome est dupliqué. Le nombre de chromosomes ne change pas.',
      events: ['Réplication de l\'ADN : la quantité d\'ADN double', 'Chaque chromosome passe de 1 à 2 chromatides sœurs identiques', 'Duplication du centrosome'], count: '4 chromosomes à 2 chromatides (8 chromatides) · 8 molécules d\'ADN' }, function (st) {
      setPole(st, 0, 272, 202, 1); setPole(st, 1, 272, 218, 1);
      for (var i = 0; i < 4; i++) pair(st, i, H[i][0], H[i][1], H[i][2], 4, 2, 1, 1);
    });
    add({ name: 'Prophase', text: 'La chromatine se condense : les chromosomes deviennent visibles, chacun formé de deux chromatides sœurs réunies au niveau du centromère. Les deux centrosomes s\'écartent vers les pôles et le fuseau mitotique commence à se former. L\'enveloppe nucléaire se fragmente.',
      events: ['Condensation de la chromatine en chromosomes', 'Migration des centrosomes vers les pôles', 'Début de désagrégation de l\'enveloppe nucléaire'], count: '4 chromosomes à 2 chromatides (8 chromatides)' }, function (st) {
      st.cond = 0.65; st.nC = 0.8; setPole(st, 0, 238, 130, 1); setPole(st, 1, 238, 290, 1);
      for (var i = 0; i < 4; i++) pair(st, i, H[i][0], H[i][1], H[i][2], 3, 5, 1, 1);
    });
    var Q = [[130, 182, 12], [226, 192, -8], [146, 242, -18], [220, 236, 10]];
    add({ name: 'Prométaphase', text: 'L\'enveloppe nucléaire a disparu. Les fibres du fuseau s\'attachent au centromère de chaque chromosome : l\'une des chromatides sœurs est reliée à un pôle, l\'autre au pôle opposé. Les chromosomes sont déplacés vers le centre de la cellule.',
      events: ['Disparition de l\'enveloppe nucléaire', 'Fixation des fibres du fuseau aux centromères', 'Chromosomes à condensation maximale, déplacés vers l\'équateur'], count: '4 chromosomes à 2 chromatides (8 chromatides)' }, function (st) {
      st.cond = 1; st.nC = 0; st.spin = 1; setPole(st, 0, 180, 78, 1); setPole(st, 1, 180, 342, 1);
      for (var i = 0; i < 4; i++) pair(st, i, Q[i][0], Q[i][1], Q[i][2], 0, 7, 1, 1);
    }, attAB);
    var MX = [105, 160, 215, 260];
    add({ name: 'Métaphase', text: 'Les chromosomes, au maximum de leur condensation, sont alignés sur la plaque équatoriale, centromères dans le même plan. C\'est le moment idéal pour observer et compter les chromosomes (caryotype).',
      events: ['Alignement des centromères sur la plaque équatoriale', 'Chaque chromatide sœur est reliée à un pôle différent', 'Condensation maximale : moment de l\'observation du caryotype'], count: '4 chromosomes à 2 chromatides (8 chromatides)' }, function (st) {
      st.eq = 1; for (var i = 0; i < 4; i++) pair(st, i, MX[i], 210, 0, 0, 8, 1, 1);
    }, attAB);
    add({ name: 'Anaphase (début)', text: 'Les centromères se divisent : les deux chromatides sœurs de chaque chromosome se séparent. Chacune devient un chromosome à une seule chromatide. Les fibres du fuseau raccourcissent et tirent les chromosomes vers les pôles, centromère en avant.',
      events: ['Séparation des chromatides sœurs', 'Chaque chromatide devient un chromosome à 1 chromatide', 'Début de la migration vers les pôles opposés'], count: '8 chromosomes à 1 chromatide au total (4 vers chaque pôle)' }, function (st) {
      st.eq = 0.3; st.bend = 0.7;
      for (var i = 0; i < 4; i++) { put(st, 'c' + i + 'a', MX[i], 178, 0, 1); put(st, 'c' + i + 'b', MX[i], 242, 0, 1); }
    }, attAB);
    add({ name: 'Anaphase (fin)', text: 'Deux lots complets de 4 chromosomes à une chromatide sont rassemblés aux deux pôles. Chaque pôle reçoit une copie de chaque chromosome : le matériel génétique est réparti de façon égale.',
      events: ['Migration terminée', 'Chaque pôle : un exemplaire de chacun des 4 chromosomes', 'Les deux lots sont identiques'], count: '4 chromosomes à 1 chromatide à chaque pôle' }, function (st) {
      st.eq = 0; st.bend = 1;
      for (var i = 0; i < 4; i++) { var x = 180 + (MX[i] - 180) * 0.8; put(st, 'c' + i + 'a', x, 128, 0, 1); put(st, 'c' + i + 'b', x, 292, 0, 1); }
    }, attAB);
    function tel(st, gy) {
      for (var i = 0; i < 4; i++) {
        var x = 180 + 0.7 * REL[i][0], yy = 0.7 * REL[i][1];
        put(st, 'c' + i + 'a', x, 125 + yy - gy, REL[i][2], 1); put(st, 'c' + i + 'b', x, 295 + yy + gy, REL[i][2], 1);
      }
    }
    add({ name: 'Télophase', text: 'Autour de chaque lot de chromosomes, une enveloppe nucléaire se reforme. Les chromosomes commencent à se décondenser et le fuseau disparaît. La cellule contient maintenant deux noyaux.',
      events: ['Reformation de deux enveloppes nucléaires', 'Décondensation des chromosomes (retour à la chromatine)', 'Disparition du fuseau'], count: '2 noyaux, chacun avec 4 chromosomes à 1 chromatide' }, function (st) {
      st.cond = 0.5; st.bend = 0.25; st.spin = 0; st.nT = 1; st.nB = 1; tel(st, 0);
    });
    add({ name: 'Cytocinèse', text: 'Le cytoplasme se divise (étranglement chez la cellule animale) : la cellule mère donne deux cellules filles distinctes, chacune avec son noyau.',
      events: ['Division du cytoplasme', 'Séparation en deux cellules filles'], count: 'Deux cellules, chacune avec 4 chromosomes à 1 chromatide (2n = 4)' }, function (st) {
      st.cond = 0.2; st.bend = 0; st.s1 = 1; tel(st, 0);
    });
    add({ name: 'Résultat : deux cellules filles identiques', text: 'La mitose a produit deux cellules filles génétiquement identiques entre elles et à la cellule mère (en l\'absence de mutation), avec le même nombre de chromosomes : 2n = 4. Les chromosomes se décondensent : les cellules retournent en interphase (G1).',
      events: ['2 cellules filles, 2n = 4 chacune', 'Même information génétique que la cellule mère', 'Rôles : croissance, renouvellement des cellules, réparation'], count: 'Chaque cellule fille : 4 chromosomes à 1 chromatide (2n = 4)' }, function (st) {
      st.cond = 0; st.g = 1; tel(st, 8); setPole(st, 0, 180, 70, 1); setPole(st, 1, 180, 350, 1);
    });
    return { label: 'Animation de la mitose', viewBox: [360, 420], steps: steps, build: divisionBuild(defs), model: MODEL, legend: LEG_DIV };
  }

  /* ======================= MÉIOSE ======================= */
  function meiosisDef() {
    var defs = chromDefs('meiose'), steps = [], prev = baseState(defs);
    function add(info, fn, att) { var st = E.copy(prev); fn(st); info.state = st; info.meta = { attach: att || {} }; steps.push(info); prev = st; }
    var MODEL = 'Modèle : 2n = 4 → n = 2. Grande paire : maternel (plein) / paternel (rayé) ; petite paire de même. Simplifications : un seul crossing-over, représenté sur la grande paire ; les phases sont schématisées ; les noyaux sont dessinés sous forme d\'ovales.';
    var BX = 148, SX = 220;
    var attI = { c0a: 0, c0b: 0, c1a: 1, c1b: 1, c3a: 0, c3b: 0, c2a: 1, c2b: 1 };
    var attII = { c0a: 0, c0b: 1, c3a: 0, c3b: 1, c1a: 2, c1b: 3, c2a: 2, c2b: 3 };

    add({ name: 'Interphase — avant la réplication', text: 'La cellule est diploïde (2n = 4) : 2 paires de chromosomes homologues, chaque chromosome n\'a qu\'une chromatide. L\'ADN est sous forme de chromatine dans le noyau.',
      events: ['Cellule diploïde : 4 chromosomes = 2 paires d\'homologues', 'Chaque chromosome : 1 chromatide'], count: '4 chromosomes à 1 chromatide (2n = 4) · 4 molécules d\'ADN' }, function (st) {
      st.nC = 1; for (var i = 0; i < 4; i++) pair(st, i, H[i][0], H[i][1], H[i][2], 0, 0, 1, 0);
    });
    add({ name: 'Interphase — réplication de l\'ADN', text: 'L\'ADN est répliqué UNE SEULE fois avant la méiose, comme avant une mitose : chaque chromosome a maintenant deux chromatides sœurs identiques. Il y aura pourtant deux divisions successives.',
      events: ['Réplication de l\'ADN (une seule fois)', '4 chromosomes à 2 chromatides', 'Les homologues ne sont pas encore appariés'], count: '4 chromosomes à 2 chromatides (8 chromatides) · 8 molécules d\'ADN' }, function (st) {
      for (var i = 0; i < 4; i++) pair(st, i, H[i][0], H[i][1], H[i][2], 4, 2, 1, 1);
    });
    function bivPro(st, cond) {
      st.cond = cond; st.nC = 1;
      var o = [-15, -4, 4, 15], L = ['c0a', 'c0b', 'c1a', 'c1b'], S = ['c2a', 'c2b', 'c3a', 'c3b'];
      for (var k = 0; k < 4; k++) { put(st, L[k], BX + o[k], 200, 0, 1); put(st, S[k], SX + o[k], 222, 0, 1); }
    }
    add({ name: 'Prophase I — appariement des homologues', text: 'Les chromosomes se condensent et les chromosomes homologues s\'apparient deux à deux (synapsis) : chaque paire forme un bivalent (tétrade) de 4 chromatides. Cet appariement n\'existe pas en mitose.',
      events: ['Condensation des chromosomes', 'Appariement des homologues → 2 bivalents', 'Chaque bivalent = 4 chromatides'], count: '2 bivalents = 4 chromosomes à 2 chromatides (8 chromatides)' }, function (st) { bivPro(st, 0.7); });
    add({ name: 'Prophase I — chiasmas et crossing-over', text: 'Des chromatides non-sœurs d\'un bivalent s\'échangent des segments au niveau de points de contact appelés chiasmas : c\'est le crossing-over. Les chromatides deviennent recombinées (mélange de segments maternels et paternels) : c\'est le brassage intrachromosomique.',
      events: ['Chiasma : point de contact entre chromatides non-sœurs', 'Échange de segments (crossing-over)', 'Chromatides recombinées → brassage intrachromosomique'], count: '2 bivalents ; 2 des 8 chromatides sont recombinées (modèle simplifié)' }, function (st) {
      bivPro(st, 0.9); st['c0b.f'] = 0.35; st['c1a.f'] = 0.35; st.chi = 1; st.chx = BX; st.chy = 212;
    });
    add({ name: 'Métaphase I', text: 'Les bivalents se placent sur la plaque équatoriale : les deux homologues d\'une paire sont de part et d\'autre du plan équatorial, chacun relié à un pôle différent. L\'orientation de chaque bivalent est aléatoire : c\'est une source de brassage interchromosomique.',
      events: ['Bivalents alignés sur la plaque équatoriale', 'Chaque homologue face à un pôle différent', 'Orientation aléatoire des bivalents (ici : grand maternel en haut, petit paternel en haut)'], count: '2 bivalents (4 chromosomes à 2 chromatides)' }, function (st) {
      st.cond = 1; st.nC = 0; st.spin = 1; st.eq = 1; st.chi = 1; st.chx = 114; st.chy = 210;
      setPole(st, 0, 180, 78, 1); setPole(st, 1, 180, 342, 1);
      var o = [-16, -6, 6, 16], L = ['c0a', 'c0b', 'c1a', 'c1b'], S = ['c3a', 'c3b', 'c2a', 'c2b'];
      for (var k = 0; k < 4; k++) { put(st, L[k], 125, 210 + o[k], 90, 1); put(st, S[k], 240, 210 + o[k], 90, 1); }
    }, attI);
    add({ name: 'Anaphase I', text: 'Les chromosomes homologues se séparent : chaque chromosome, toujours formé de ses deux chromatides, migre vers un pôle. Les centromères ne se divisent pas. C\'est cette séparation qui fait passer de 2n à n chromosomes.',
      events: ['Séparation des chromosomes homologues', 'Les chromatides sœurs restent associées', 'Chaque pôle reçoit 2 chromosomes (un par paire)'], count: 'Chaque pôle : 2 chromosomes à 2 chromatides (n = 2)' }, function (st) {
      st.eq = 0; st.chi = 0;
      pair(st, 0, 125, 128, 90, 0, 8); pair(st, 3, 240, 138, 90, 0, 8);
      pair(st, 1, 125, 292, 90, 0, 8); pair(st, 2, 240, 282, 90, 0, 8);
    }, attI);
    function td1(st) {
      pair(st, 0, 145, 112, 90, 0, 8); pair(st, 3, 222, 138, 90, 0, 8);
      pair(st, 1, 145, 278, 90, 0, 8); pair(st, 2, 222, 302, 90, 0, 8);
    }
    add({ name: 'Télophase I et cytocinèse I', text: 'Deux cellules filles se forment, chacune avec un noyau. Elles sont haploïdes : n = 2 chromosomes, mais chacun possède encore 2 chromatides. Entre les deux divisions, la brève interphase s\'appelle l\'intersynèse (interkinèse dans d\'autres livres) : il n\'y a PAS de nouvelle réplication de l\'ADN avant la deuxième division.',
      events: ['2 cellules haploïdes (n = 2)', 'Chaque chromosome a encore 2 chromatides', 'Aucune réplication de l\'ADN avant la méiose II'], count: 'Chaque cellule : 2 chromosomes à 2 chromatides (n = 2)' }, function (st) {
      st.cond = 0.85; st.spin = 0; st.s1 = 1; st.nT = 1; st.nB = 1; setPole(st, 0, 180, 78, 0); setPole(st, 1, 180, 342, 0); td1(st);
    });
    add({ name: 'Prophase II', text: 'Les chromosomes se condensent de nouveau dans chacune des deux cellules haploïdes, et un fuseau se met en place dans chaque cellule, perpendiculaire au premier. Il n\'y a pas de réplication.',
      events: ['Nouveau fuseau dans chaque cellule', 'Disparition des noyaux', 'Pas de réplication de l\'ADN'], count: 'Chaque cellule : 2 chromosomes à 2 chromatides' }, function (st) {
      st.cond = 1; st.nT = 0; st.nB = 0;
      setPole(st, 0, 75, 125, 1); setPole(st, 1, 285, 125, 1); setPole(st, 2, 75, 295, 1); setPole(st, 3, 285, 295, 1); td1(st);
    });
    add({ name: 'Métaphase II', text: 'Dans chaque cellule, les chromosomes s\'alignent sur la plaque équatoriale (ici verticale). Chaque chromatide d\'un chromosome est reliée à un pôle différent.',
      events: ['Chromosomes alignés sur la plaque équatoriale de chaque cellule', 'Chromatides sœurs reliées à des pôles opposés'], count: 'Chaque cellule : 2 chromosomes à 2 chromatides alignés' }, function (st) {
      st.spin = 1; st.eqv = 1;
      pair(st, 0, 180, 100, 90, 0, 8); pair(st, 3, 180, 150, 90, 0, 8);
      pair(st, 1, 180, 270, 90, 0, 8); pair(st, 2, 180, 320, 90, 0, 8);
    }, attII);
    add({ name: 'Anaphase II', text: 'Les centromères se divisent et les chromatides sœurs se séparent. Chaque chromatide devient un chromosome à une seule chromatide et migre vers un pôle. Comme en mitose, ce sont ici les chromatides sœurs qui se séparent.',
      events: ['Séparation des chromatides sœurs', 'Chaque chromatide devient un chromosome', 'Les chromatides recombinées sont maintenant séparées'], count: 'Au total : 8 chromosomes à 1 chromatide (2 par pôle)' }, function (st) {
      st.eqv = 0.3; st.bend = 1;
      var ys = { 0: 100, 3: 150, 1: 270, 2: 320 };
      [0, 3, 1, 2].forEach(function (i) { put(st, 'c' + i + 'a', 125, ys[i], 90, 1); put(st, 'c' + i + 'b', 235, ys[i], 90, 1); });
    }, attII);
    function fin(st, gx, gy) {
      // chromatides a -> cellule de gauche, b -> cellule de droite ; grand chromosome au-dessus du petit
      var Y = { 0: 108, 3: 148, 1: 278, 2: 318 };
      [0, 3, 1, 2].forEach(function (i) {
        var top = (i === 0 || i === 3), yy = top ? Y[i] - gy : Y[i] + gy;
        put(st, 'c' + i + 'a', 118 - gx, yy, 80, 1); put(st, 'c' + i + 'b', 242 + gx, yy, 100, 1);
      });
    }
    add({ name: 'Télophase II', text: 'Aux deux extrémités de chaque cellule, un noyau se reforme autour des chromosomes, qui se décondensent. Le cytoplasme commence à se partager.',
      events: ['Reformation de 4 noyaux', 'Décondensation des chromosomes', 'Début de la division du cytoplasme'], count: '4 noyaux, chacun avec 2 chromosomes à 1 chromatide (n = 2)' }, function (st) {
      st.cond = 0.5; st.bend = 0.2; st.spin = 0; st.eqv = 0; st.s2 = 0.45; st.nTL = 1; st.nTR = 1; st.nBL = 1; st.nBR = 1;
      for (var p = 0; p < 4; p++) st['p' + p + 'o'] = 0; fin(st, 0, 0);
    });
    add({ name: 'Cytocinèse II', text: 'Le cytoplasme de chacune des deux cellules se divise : la méiose se termine avec quatre cellules.',
      events: ['4 cellules haploïdes', 'Chaque cellule : n = 2 chromosomes à 1 chromatide'], count: '4 cellules, chacune avec 2 chromosomes à 1 chromatide (n = 2)' }, function (st) {
      st.cond = 0.3; st.bend = 0; st.s2 = 1; fin(st, 0, 0);
    });
    add({ name: 'Bilan : quatre cellules haploïdes différentes', text: 'La méiose a produit 4 cellules haploïdes (n = 2), génétiquement différentes les unes des autres. Deux mécanismes expliquent ce brassage : le crossing-over (intrachromosomique) et la répartition aléatoire des homologues en anaphase I (interchromosomique).',
      events: ['Haut-gauche : grand maternel pur + petit paternel', 'Haut-droite : grand maternel recombiné + petit paternel', 'Bas-gauche : grand paternel recombiné + petit maternel · Bas-droite : grand paternel pur + petit maternel', 'Ces 4 cellules sont toutes différentes'], count: 'Chaque cellule : 2 chromosomes à 1 chromatide (n = 2) · 4 cellules différentes' }, function (st) {
      st.cond = 0; st.g = 1; fin(st, 4, 8);
    });
    return { label: 'Animation de la méiose', viewBox: [360, 420], steps: steps, build: divisionBuild(defs), model: MODEL, legend: LEG_DIV };
  }

  /* ======================= RÉPLICATION ======================= */
  var BCOL = { A: 'var(--b-a)', T: 'var(--b-t)', G: 'var(--b-g)', C: 'var(--b-c)' };
  var COMPL = { A: 'T', T: 'A', G: 'C', C: 'G' };
  function replicationDef() {
    var SEQ = 'ATGCCGTA'.split(''), N = SEQ.length, RIGHT = SEQ.map(function (b) { return COMPL[b]; });
    function Y(i) { return 66 + i * 41; }
    var steps = [], prev = { open: 0, newp: 0, eh: 0, ep: 0, el: 0, gap: 0, lab: 0 };
    function add(info, patch) { var st = E.copy(prev); for (var k in patch) st[k] = patch[k]; info.state = st; info.meta = {}; steps.push(info); prev = st; }
    add({ name: 'ADN parental avant la réplication', text: 'Une molécule d\'ADN : deux brins complémentaires enroulés en double hélice (ici dessinée à plat). Les bases sont appariées : A avec T, C avec G.',
      events: ['2 brins complémentaires (A–T, C–G)', 'Brins anciens (parentaux) en trait plein'], count: '1 molécule d\'ADN double brin' }, {});
    add({ name: 'Ouverture de la double hélice : l\'hélicase', text: 'L\'hélicase rompt les liaisons hydrogène entre les bases complémentaires : la double hélice s\'ouvre en formant une fourche de réplication.',
      events: ['Hélicase : ouvre la double hélice', 'Rupture des liaisons hydrogène entre bases'], count: 'La fourche de réplication progresse' }, { open: 0.5, eh: 1 });
    add({ name: 'Séparation des deux brins', text: 'Les deux brins parentaux sont séparés. Chacun va servir de matrice (modèle) pour fabriquer un nouveau brin complémentaire.',
      events: ['Chaque brin ancien sert de matrice', 'Les bases sont exposées, prêtes à s\'apparier'], count: '2 brins matrices séparés' }, { open: 1, eh: 1 });
    add({ name: 'ADN polymérase : ajout des nucléotides complémentaires', text: 'L\'ADN polymérase ajoute, en face de chaque base du brin matrice, le nucléotide libre complémentaire (A avec T, C avec G). Elle ne travaille que dans un sens (5′→3′) : l\'un des brins est donc synthétisé par petits fragments qu\'il faudra relier.',
      events: ['ADN polymérase : assemble les nucléotides complémentaires', 'Nouveau brin en pointillés (jaune)', 'Un brin est fait en fragments (visibles ici : coupure sur un brin)'], count: '2 molécules en cours de formation' }, { eh: 0, newp: 1, ep: 1, gap: 1 });
    add({ name: 'Ligase : jonction des fragments', text: 'La ligase relie les fragments du brin discontinu pour obtenir un brin continu.',
      events: ['ADN ligase : soude les fragments entre eux', 'Brin néosynthétisé continu'], count: '2 molécules d\'ADN complètes' }, { ep: 0, el: 1, gap: 0 });
    add({ name: 'Résultat : deux molécules d\'ADN identiques', text: 'Deux molécules filles identiques à la molécule mère. Chacune contient un brin ancien et un brin nouveau : la réplication est dite semi-conservative.',
      events: ['2 molécules identiques à la molécule mère', 'Chacune = 1 brin ancien + 1 brin nouveau', 'Réplication semi-conservative'], count: '2 molécules d\'ADN filles' }, { el: 0, lab: 1 });

    function build(svg) {
      var cl = function (v) { return Math.max(0, Math.min(1, v)); };
      var back = {
        oL: [], oR: [], nL: [], nR: []
      };
      var colors = { o: 'var(--strand-old)', n: 'var(--strand-new)' };
      function seg(group, color, dash) { var l = mk('line', { stroke: color, 'stroke-width': 4, 'stroke-linecap': 'round' }, svg); if (dash) l.setAttribute('stroke-dasharray', '6 5'); group.push(l); return l; }
      for (var i = 0; i < N - 1; i++) { seg(back.oL, colors.o); seg(back.oR, colors.o); seg(back.nL, colors.n, true); seg(back.nR, colors.n, true); }
      var rung = [], hb = [];
      for (i = 0; i < N; i++) {
        rung.push(mk('line', { stroke: 'var(--muted)', 'stroke-width': 2 }, svg));
        hb.push([mk('line', { stroke: 'var(--muted)', 'stroke-width': 2 }, svg), mk('line', { stroke: 'var(--muted)', 'stroke-width': 2 }, svg)]);
      }
      function base(letter, strand) {
        var g = mk('g', {}, svg);
        var c = mk('circle', { r: 12, fill: BCOL[letter], stroke: strand === 'o' ? colors.o : colors.n, 'stroke-width': 3 }, g);
        if (strand === 'n') c.setAttribute('stroke-dasharray', '4 3');
        var t = mk('text', { 'text-anchor': 'middle', y: 4.5, 'font-size': 13, 'font-weight': 800, fill: '#0b1d3a' }, g); t.textContent = letter;
        return g;
      }
      var oL = [], oR = [], nL = [], nR = [];
      for (i = 0; i < N; i++) { oL.push(base(SEQ[i], 'o')); oR.push(base(RIGHT[i], 'o')); nL.push(base(RIGHT[i], 'n')); nR.push(base(SEQ[i], 'n')); }
      function badge(txt, w) {
        var g = mk('g', {}, svg);
        mk('rect', { x: -w / 2, y: -11, width: w, height: 22, rx: 11, fill: 'var(--enzyme)', stroke: 'var(--accent2)', 'stroke-width': 1.6 }, g);
        var t = mk('text', { 'text-anchor': 'middle', y: 4, 'font-size': 11, 'font-weight': 700, fill: 'var(--on-enzyme)' }, g); t.textContent = txt;
        return g;
      }
      var bH = badge('Hélicase', 70), bP = badge('ADN polymérase', 86), bL = badge('Ligase', 54);
      var l1 = mk('text', { 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: 'var(--text)' }, svg); l1.textContent = 'Molécule fille 1';
      var l2 = mk('text', { 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: 'var(--text)' }, svg); l2.textContent = 'Molécule fille 2';
      function show(g, o) { g.setAttribute('opacity', o.toFixed(2)); g.setAttribute('visibility', o < 0.02 ? 'hidden' : 'visible'); }
      function ln(l, x1, y1, x2, y2, o) { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2); show(l, o); }
      var NLX = 34;

      return function (st) {
        var o = [], n = [], xl = [], xr = [];
        for (var i = 0; i < N; i++) {
          o[i] = cl(st.open * (N + 1) - i); n[i] = Math.min(cl(st.newp * (N + 1) - i), o[i]);
          xl[i] = 150 - 55 * o[i]; xr[i] = 210 + 55 * o[i];
          oL[i].setAttribute('transform', 'translate(' + xl[i] + ',' + Y(i) + ')'); oR[i].setAttribute('transform', 'translate(' + xr[i] + ',' + Y(i) + ')');
          nL[i].setAttribute('transform', 'translate(' + (xl[i] + NLX) + ',' + Y(i) + ')'); nR[i].setAttribute('transform', 'translate(' + (xr[i] - NLX) + ',' + Y(i) + ')');
          show(nL[i], n[i]); show(nR[i], n[i]);
          ln(rung[i], xl[i] + 12, Y(i), xr[i] - 12, Y(i), 1 - o[i]);
          // liaisons ancien/nouveau
          ln(hb[i][0], xl[i] + 12, Y(i) - 3, xl[i] + NLX - 12, Y(i) - 3, n[i]); ln(hb[i][1], xr[i] - 12, Y(i) - 3, xr[i] - NLX + 12, Y(i) - 3, n[i]);
        }
        for (i = 0; i < N - 1; i++) {
          ln(back.oL[i], xl[i], Y(i), xl[i + 1], Y(i + 1), 1); ln(back.oR[i], xr[i], Y(i), xr[i + 1], Y(i + 1), 1);
          var cut = (i === 3) ? 1 - st.gap : 1;
          ln(back.nL[i], xl[i] + NLX, Y(i), xl[i + 1] + NLX, Y(i + 1), Math.min(n[i], n[i + 1]));
          ln(back.nR[i], xr[i] - NLX, Y(i), xr[i + 1] - NLX, Y(i + 1), Math.min(n[i], n[i + 1]) * cut);
        }
        var fy = Y(0) + (st.open * (N + 1) - 0.5) * 41, py = Y(0) + (st.newp * (N + 1) - 0.5) * 41;
        bH.setAttribute('transform', 'translate(180,' + Math.min(fy - 22, Y(N - 1)) + ')'); show(bH, st.eh);
        bP.setAttribute('transform', 'translate(180,' + Math.min(py, Y(N - 1)) + ')'); show(bP, st.ep);
        bL.setAttribute('transform', 'translate(186,' + ((Y(3) + Y(4)) / 2) + ')'); show(bL, st.el);
        l1.setAttribute('x', 112); l1.setAttribute('y', 30); show(l1, st.lab); l2.setAttribute('x', 248); l2.setAttribute('y', 30); show(l2, st.lab);
      };
    }
    var legend = '<span class="bchip" style="background:var(--b-a)">A</span> adénine <span class="bchip" style="background:var(--b-t)">T</span> thymine <span class="bchip" style="background:var(--b-g)">G</span> guanine <span class="bchip" style="background:var(--b-c)">C</span> cytosine<br>' +
      '<span class="sw old"></span> brin ancien (trait plein) &nbsp; <span class="sw new"></span> brin nouveau (pointillés)';
    return { label: 'Animation de la réplication de l\'ADN', viewBox: [360, 400], steps: steps, build: build, legend: legend,
      model: 'Simplification : une courte séquence de 8 paires de bases, double hélice dessinée « à plat ». Dans la cellule, la réplication se fait à partir de nombreuses origines et fait intervenir d\'autres enzymes (primase, topoisomérase…).' };
  }

  /* ======================= TRANSCRIPTION ======================= */
  var GENE = 'ATGGCTGAATTCTAA';   // brin codant : Met-Ala-Glu-Phe-Stop
  function transcriptionDef() {
    var G = B.genetics, N = GENE.length, coding = GENE.split(''), templ = G.complement(GENE).split(''), mrna = G.transcribeFromCoding(GENE).split('');
    function X(i) { return 26 + i * 22.2; }
    var steps = [], prev = { pos: -4, po: 0 };
    function add(info, patch) { var st = E.copy(prev); for (var k in patch) st[k] = patch[k]; info.state = st; info.meta = {}; steps.push(info); prev = st; }
    add({ name: 'Le gène : ADN double brin', text: 'Le gène est porté par une molécule d\'ADN double brin. Un des brins, le brin matrice (transcrit), sert de modèle ; l\'autre est le brin codant, de même séquence que l\'ARNm (avec T à la place de U).',
      events: ['Brin codant (non transcrit) : 5′→3′', 'Brin matrice (transcrit) : complémentaire, 3′→5′'], count: '1 gène = 15 paires de bases (Met–Ala–Glu–Phe–stop)' }, {});
    add({ name: 'Initiation : l\'ARN polymérase ouvre l\'ADN', text: 'L\'ARN polymérase se fixe au début du gène et ouvre localement la double hélice (« bulle de transcription »).',
      events: ['Fixation de l\'ARN polymérase au promoteur', 'Ouverture locale de la double hélice'], count: 'La bulle de transcription se forme' }, { pos: 0, po: 1 });
    add({ name: 'Élongation : synthèse de l\'ARN messager', text: 'L\'ARN polymérase lit le brin matrice et assemble des ribonucléotides complémentaires : A→U, T→A, G→C, C→G. L\'uracile (U) remplace la thymine. L\'ARNm est une copie du brin codant, avec U au lieu de T.',
      events: ['Complémentarité : matrice → ARNm (T donne A, A donne U…)', 'L\'ARN contient de l\'uracile (U), pas de thymine', 'L\'ADN se referme derrière l\'enzyme'], count: 'L\'ARNm s\'allonge dans le sens 5′→3′' }, { pos: 8, po: 1 });
    add({ name: 'Terminaison : ARNm libéré', text: 'À la fin du gène, l\'ARN polymérase se détache et l\'ARNm est libéré. L\'ADN est intact : il peut être transcrit à nouveau. Chez les eucaryotes, l\'ARNm quitte ensuite le noyau (après maturation) pour gagner le cytoplasme.',
      events: ['Libération de l\'ARNm et de l\'enzyme', 'ADN refermé, inchangé'], count: '1 ARNm de 15 nucléotides : AUG GCU GAA UUC UAA' }, { pos: 20, po: 1 });
    function build(svg) {
      var cl = function (v) { return Math.max(0, Math.min(1, v)); };
      var pol = mk('ellipse', { rx: 40, ry: 66, fill: 'var(--enzyme)', stroke: 'var(--accent2)', 'stroke-width': 2, opacity: 0.55 }, svg);
      var polT = mk('text', { 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 700, fill: 'var(--text)' }, svg); polT.textContent = 'ARN polymérase';
      var pc = mk('path', { fill: 'none', stroke: 'var(--c-m)', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, svg);
      var pt = mk('path', { fill: 'none', stroke: 'var(--c-p)', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, svg);
      var pm = mk('path', { fill: 'none', stroke: 'var(--accent2)', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, svg);
      var pr1 = [], pr2 = [];
      for (var i = 0; i < N; i++) {
        pr1.push(mk('line', { stroke: 'var(--muted)', 'stroke-width': 2 }, svg)); pr2.push(mk('line', { stroke: 'var(--muted)', 'stroke-width': 2 }, svg));
      }
      function base(letter) {
        var g = mk('g', {}, svg);
        mk('circle', { r: 9.5, fill: BCOL[letter === 'U' ? 'T' : letter], stroke: 'var(--bg)', 'stroke-width': 1.5 }, g);
        var t = mk('text', { 'text-anchor': 'middle', y: 4, 'font-size': 11.5, 'font-weight': 800, fill: '#0b1d3a' }, g); t.textContent = letter;
        return g;
      }
      var C = coding.map(base), T = templ.map(base), R = mrna.map(function (b) {
        var g = base(b); g.firstChild.style.setProperty('fill', b === 'U' ? 'var(--b-u)' : BCOL[b]); return g;
      });
      var tag = function (txt, x, y, anchor, col) { var t = mk('text', { x: x, y: y, 'font-size': 9.5, 'font-weight': 700, fill: col || 'var(--muted)', 'text-anchor': anchor || 'start' }, svg); t.textContent = txt; return t; };
      tag('5′', 4, 100, 'start'); tag('3′', 356, 100, 'end'); tag('3′', 4, 138, 'start'); tag('5′', 356, 138, 'end');
      tag('sens de la transcription →', 356, 392, 'end');
      var mrnaTag = tag('ARNm', 8, 306, 'start', 'var(--accent2)');
      function show(g, o) { g.setAttribute('opacity', o.toFixed(2)); g.setAttribute('visibility', o < 0.02 ? 'hidden' : 'visible'); }
      return function (st) {
        var c = st.pos, yc = [], yt = [], ym = [], n = [];
        for (var i = 0; i < N; i++) {
          var b = cl(1 - Math.abs(i - c) / 2.4); n[i] = cl(c - i); var r = cl((c - i - 2.5) / 4);
          yc[i] = 96 - 16 * b; yt[i] = 134 + 16 * b;
          ym[i] = (yt[i] + 27) * (1 - r) + 300 * r;
          C[i].setAttribute('transform', 'translate(' + X(i) + ',' + yc[i] + ')'); T[i].setAttribute('transform', 'translate(' + X(i) + ',' + yt[i] + ')');
          R[i].setAttribute('transform', 'translate(' + X(i) + ',' + ym[i] + ')'); show(R[i], n[i]);
          var p1 = pr1[i]; p1.setAttribute('x1', X(i)); p1.setAttribute('x2', X(i)); p1.setAttribute('y1', yc[i] + 10); p1.setAttribute('y2', yt[i] - 10); show(p1, 1 - b);
          var p2 = pr2[i]; p2.setAttribute('x1', X(i)); p2.setAttribute('x2', X(i)); p2.setAttribute('y1', yt[i] + 10); p2.setAttribute('y2', ym[i] - 10); show(p2, n[i] * (1 - r));
        }
        var dc = '', dt = '', dm = '';
        for (i = 0; i < N; i++) { dc += (i ? 'L' : 'M') + X(i) + ',' + (yc[i] - 12); dt += (i ? 'L' : 'M') + X(i) + ',' + (yt[i] + 12); }
        pc.setAttribute('d', dc); pt.setAttribute('d', dt);
        var first = true;
        for (i = 0; i < N; i++) if (n[i] > 0.6) { dm += (first ? 'M' : 'L') + X(i) + ',' + (ym[i] + 12); first = false; }
        pm.setAttribute('d', dm || 'M0,0'); show(pm, dm ? 1 : 0);
        pol.setAttribute('cx', X(c)); pol.setAttribute('cy', 118); show(pol, st.po * 0.55);
        polT.setAttribute('x', X(c)); polT.setAttribute('y', 52); show(polT, st.po * (c > 15.5 ? 0 : 1));
        show(mrnaTag, cl(c / 3)); mrnaTag.setAttribute('y', c > 14 ? 290 : 176);
      };
    }
    var legend = '<span class="bchip" style="background:var(--b-a)">A</span> <span class="bchip" style="background:var(--b-t)">T</span> <span class="bchip" style="background:var(--b-g)">G</span> <span class="bchip" style="background:var(--b-c)">C</span> <span class="bchip" style="background:var(--b-u)">U</span> (uracile, ARN uniquement)<br>' +
      '<span class="sw m"></span> brin codant (en haut) &nbsp; <span class="sw p"></span> brin matrice (au milieu) &nbsp; <span class="sw mr"></span> ARNm (en bas)';
    return { label: 'Animation de la transcription', viewBox: [360, 400], steps: steps, build: build, legend: legend,
      model: 'Simplification : gène de 15 paires de bases, sans introns ni maturation de l\'ARN. Le brin codant a la même séquence que l\'ARNm (T → U).' };
  }

  /* ======================= TRADUCTION ======================= */
  function translationDef() {
    var CODONS = ['AUG', 'GCU', 'GAA', 'UUC', 'UAA'], AA = ['Met', 'Ala', 'Glu', 'Phe'];
    var ANTI = CODONS.slice(0, 4).map(function (c) { return c.split('').map(function (b) { return { A: 'U', U: 'A', G: 'C', C: 'G' }[b]; }).join(''); });
    var steps = [], prev = { rib: 0, rf: 0, rel: 0 };
    for (var k = 0; k < 4; k++) { prev['t' + k] = 0; prev['a' + k] = 0; }
    function add(info, patch) { var st = E.copy(prev); for (var k in patch) st[k] = patch[k]; info.state = st; info.meta = {}; steps.push(info); prev = st; }
    add({ name: 'Initiation : le ribosome se place sur le codon AUG', text: 'Le ribosome se fixe sur l\'ARNm. Le premier ARNt, portant la méthionine (Met), reconnaît le codon d\'initiation AUG grâce à son anticodon UAC.',
      events: ['Codon d\'initiation AUG', 'ARNt-Met : anticodon UAC', 'Début de la chaîne polypeptidique'], count: 'Chaîne : Met' }, { rib: 0, t0: 1, a0: 1 });
    add({ name: 'Arrivée du 2e ARNt et liaison peptidique', text: 'Un ARNt dont l\'anticodon (CGA) est complémentaire du codon GCU vient se placer en face : il apporte l\'alanine (Ala). Une liaison peptidique se forme entre Met et Ala.',
      events: ['Codon GCU ↔ anticodon CGA', 'Liaison peptidique Met–Ala'], count: 'Chaîne : Met–Ala' }, { t1: 1, a1: 1 });
    add({ name: 'Translocation : lecture du 3e codon', text: 'Le ribosome avance d\'un codon (3 nucléotides) sur l\'ARNm. Le premier ARNt quitte le ribosome ; l\'ARNt-Glu (anticodon CUU) reconnaît GAA.',
      events: ['Le ribosome se déplace de 3 nucléotides', 'Codon GAA ↔ anticodon CUU', 'Chaîne : Met–Ala–Glu'], count: 'Chaîne : Met–Ala–Glu' }, { rib: 1, t0: 0, t2: 1, a2: 1 });
    add({ name: 'Translocation : lecture du 4e codon', text: 'Même mécanisme : le ribosome avance, l\'ARNt-Phe (anticodon AAG) lit UUC et la chaîne s\'allonge d\'un acide aminé.',
      events: ['Codon UUC ↔ anticodon AAG', 'Chaîne : Met–Ala–Glu–Phe'], count: 'Chaîne : Met–Ala–Glu–Phe' }, { rib: 2, t1: 0, t3: 1, a3: 1 });
    add({ name: 'Terminaison : codon stop', text: 'Le ribosome arrive sur le codon UAA. Aucun ARNt ne correspond à un codon stop : un facteur de terminaison se fixe, la traduction s\'arrête et la chaîne polypeptidique est libérée.',
      events: ['UAA = codon stop (pas d\'acide aminé)', 'Libération de la chaîne : Met–Ala–Glu–Phe', 'Le ribosome se dissocie de l\'ARNm'], count: 'Protéine : Met–Ala–Glu–Phe (4 acides aminés)' }, { rib: 3, t2: 0, rf: 1, rel: 1 });
    function build(svg) {
      var cw = 66, x0 = 15, Ym = 266;
      function show(g, o) { g.setAttribute('opacity', o.toFixed(2)); g.setAttribute('visibility', o < 0.02 ? 'hidden' : 'visible'); }
      var small = mk('rect', { y: Ym + 34, width: cw * 2 + 6, height: 30, rx: 15, fill: 'var(--ribo)', stroke: 'var(--accent2)', 'stroke-width': 1.5, opacity: 0.9 }, svg);
      var big = mk('rect', { y: 98, width: cw * 2 + 6, height: 150, rx: 24, fill: 'var(--ribo)', stroke: 'var(--accent2)', 'stroke-width': 1.5, opacity: 0.55 }, svg);
      var ribT = mk('text', { y: 116, 'text-anchor': 'middle', 'font-size': 10, 'font-weight': 700, fill: 'var(--text)' }, svg); ribT.textContent = 'Ribosome';
      var pT = mk('text', { y: 130, 'text-anchor': 'middle', 'font-size': 9, fill: 'var(--muted)' }, svg), aT = mk('text', { y: 130, 'text-anchor': 'middle', 'font-size': 9, fill: 'var(--muted)' }, svg);
      pT.textContent = 'site P'; aT.textContent = 'site A';
      CODONS.forEach(function (c, j) {
        var g = mk('g', {}, svg);
        mk('rect', { x: x0 + j * cw + 1, y: Ym, width: cw - 2, height: 30, rx: 5, fill: 'var(--card)', stroke: j === 4 ? 'var(--danger)' : 'var(--accent2)', 'stroke-width': 1.6 }, g);
        for (var q = 0; q < 3; q++) {
          var t = mk('text', { x: x0 + j * cw + 12 + q * 21, y: Ym + 20, 'font-size': 14, 'font-weight': 800, fill: 'var(--text)', 'text-anchor': 'middle' }, g); t.textContent = c[q];
        }
      });
      var mt = mk('text', { x: 8, y: Ym + 52, 'font-size': 9.5, 'font-weight': 700, fill: 'var(--accent2)' }, svg); mt.textContent = 'ARNm  5′ →';
      mt.setAttribute('y', Ym + 84);
      var stopT = mk('text', { x: x0 + 4 * cw + cw / 2, y: Ym - 6, 'text-anchor': 'middle', 'font-size': 9.5, 'font-weight': 700, fill: 'var(--danger)' }, svg); stopT.textContent = 'codon stop';
      var trna = [];
      for (var j = 0; j < 4; j++) {
        var g = mk('g', {}, svg);
        mk('line', { x1: 0, x2: 0, y1: 188, y2: 232, stroke: 'var(--trna)', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
        mk('rect', { x: -31, y: 232, width: 62, height: 28, rx: 5, fill: 'var(--trna)', opacity: 0.9 }, g);
        for (var q = 0; q < 3; q++) { var t2 = mk('text', { x: -21 + q * 21, y: 252, 'font-size': 14, 'font-weight': 800, fill: '#0b1d3a', 'text-anchor': 'middle' }, g); t2.textContent = ANTI[j][q]; }
        mk('circle', { cy: 172, r: 19, fill: 'var(--aa)', stroke: 'var(--text)', 'stroke-width': 1.5 }, g);
        var ta = mk('text', { y: 176, 'font-size': 11, 'font-weight': 800, fill: '#0b1d3a', 'text-anchor': 'middle' }, g); ta.textContent = AA[j];
        trna.push(g);
      }
      var rf = mk('g', {}, svg);
      mk('rect', { x: -30, y: 196, width: 60, height: 52, rx: 8, fill: 'var(--danger)', opacity: 0.85 }, rf);
      var r1 = mk('text', { y: 218, 'font-size': 9.5, 'font-weight': 700, fill: '#fff', 'text-anchor': 'middle' }, rf); r1.textContent = 'facteur de';
      var r2 = mk('text', { y: 231, 'font-size': 9.5, 'font-weight': 700, fill: '#fff', 'text-anchor': 'middle' }, rf); r2.textContent = 'terminaison';
      var chainLab = mk('text', { x: 8, y: 20, 'font-size': 10, 'font-weight': 700, fill: 'var(--muted)' }, svg); chainLab.textContent = 'Chaîne polypeptidique';
      var lk = [], ch = [];
      for (j = 0; j < 4; j++) {
        if (j) lk.push(mk('line', { x1: 40 + (j - 1) * 50, x2: 40 + j * 50, y1: 50, y2: 50, stroke: 'var(--text)', 'stroke-width': 4 }, svg));
        var cg = mk('g', {}, svg);
        mk('circle', { cx: 40 + j * 50, cy: 50, r: 19, fill: 'var(--aa)', stroke: 'var(--text)', 'stroke-width': 1.5 }, cg);
        var tt = mk('text', { x: 40 + j * 50, y: 54, 'font-size': 11, 'font-weight': 800, fill: '#0b1d3a', 'text-anchor': 'middle' }, cg); tt.textContent = AA[j];
        ch.push(cg);
      }
      var freed = mk('text', { x: 40 + 3 * 50 + 30, y: 54, 'font-size': 10.5, 'font-weight': 700, fill: 'var(--accent2)' }, svg); freed.textContent = '→ libérée';
      return function (st) {
        var rx = x0 + st.rib * cw - 3;
        small.setAttribute('x', rx); big.setAttribute('x', rx);
        ribT.setAttribute('x', rx + cw + 3); pT.setAttribute('x', rx + cw / 2 + 3); aT.setAttribute('x', rx + cw * 1.5 + 3);
        for (var j = 0; j < 4; j++) {
          var o = st['t' + j];
          trna[j].setAttribute('transform', 'translate(' + (x0 + j * cw + cw / 2) + ',' + (-48 * (1 - o)) + ')'); show(trna[j], o);
          show(ch[j], st['a' + j]); if (j) show(lk[j - 1], Math.min(st['a' + j], st['a' + (j - 1)]));
        }
        rf.setAttribute('transform', 'translate(' + (x0 + 4 * cw + cw / 2) + ',0)'); show(rf, st.rf);
        show(freed, st.rel);
      };
    }
    var legend = '<span class="sw mr"></span> ARNm (codons en trois lettres) &nbsp; <span class="sw tr"></span> ARNt (anticodon + acide aminé) &nbsp; <span class="sw rb"></span> ribosome';
    return { label: 'Animation de la traduction', viewBox: [360, 400], steps: steps, build: build, legend: legend,
      model: 'Simplification : ARNm de 5 codons ; les ARNt sont schématisés (forme réelle en « trèfle »). Le ribosome comporte en réalité deux sous-unités et trois sites (E, P, A).' };
  }

  var cache = {};
  var DEFS = { mitose: mitosisDef, meiose: meiosisDef, replication: replicationDef, transcription: transcriptionDef, traduction: translationDef };
  B.scenes = {
    get: function (id) { return cache[id] || (cache[id] = DEFS[id]()); },
    ids: Object.keys(DEFS), GENE: GENE
  };
})(window.BIOLAB = window.BIOLAB || {});
