/*
 * BIOLAB — schemas.js
 * Schémas interactifs légendés : module A (cellule et chromosomes) et module D (structure de l'ADN).
 * Toucher une structure affiche son nom, sa définition et son rôle. Aucune boucle d'animation.
 */
(function (B) {
  'use strict';
  var E = B.engine, mk = E.svgEl, esc = E.esc;
  var M = 'var(--c-m)', P = 'var(--c-p)';

  function txt(p, x, y, s, o) {
    o = o || {};
    var t = mk('text', { x: x, y: y, 'font-size': o.size || 11, 'font-weight': o.w || 600, fill: o.fill || 'var(--text)', 'text-anchor': o.anchor || 'middle' }, p);
    t.textContent = s; return t;
  }
  function line(p, x1, y1, x2, y2, o) {
    o = o || {};
    return mk('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: o.stroke || 'var(--muted)', 'stroke-width': o.w || 1.2, 'stroke-dasharray': o.dash || '' }, p);
  }
  /** Tige de chromosome / chromatide (rayée pour l'origine paternelle). */
  function rod(p, x, y1, y2, color, striped, w) {
    var g = mk('g', {}, p);
    mk('path', { d: 'M' + x + ' ' + y1 + 'L' + x + ' ' + y2, stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', fill: 'none' }, g);
    if (striped) mk('path', { d: 'M' + x + ' ' + y1 + 'L' + x + ' ' + y2, stroke: 'var(--stripe)', 'stroke-width': Math.max(1.5, w * 0.28), 'stroke-dasharray': '3 3.5', fill: 'none' }, g);
    return g;
  }
  function cen(p, x, y, r) { return mk('circle', { cx: x, cy: y, r: r, fill: 'var(--centro)', stroke: 'var(--cell-stroke)', 'stroke-width': 1 }, p); }
  function helix(p, x0, x1, y, amp, turns) {
    var a = [], b = [], n = 60, i;
    for (i = 0; i <= n; i++) {
      var t = i / n, x = x0 + (x1 - x0) * t, s = Math.sin(t * Math.PI * 2 * turns);
      a.push(x.toFixed(1) + ',' + (y + amp * s).toFixed(1)); b.push(x.toFixed(1) + ',' + (y - amp * s).toFixed(1));
    }
    for (i = 2; i < n; i += 3) { var tt = i / n, xx = x0 + (x1 - x0) * tt, ss = Math.sin(tt * Math.PI * 2 * turns); line(p, xx, y + amp * ss, xx, y - amp * ss, { stroke: 'var(--strand-new)', w: 1.6 }); }
    mk('path', { d: 'M' + a.join('L'), fill: 'none', stroke: 'var(--strand-old)', 'stroke-width': 3, 'stroke-linecap': 'round' }, p);
    mk('path', { d: 'M' + b.join('L'), fill: 'none', stroke: 'var(--c-p)', 'stroke-width': 3, 'stroke-linecap': 'round' }, p);
  }

  /* ============================= MODULE A ============================= */
  var CELL_INFO = {
    cellule: { n: 'Cellule eucaryote', d: 'Unité de base du vivant, limitée par une membrane ; elle contient un cytoplasme et un noyau.', r: 'Réaliser les fonctions du vivant et se diviser pour produire de nouvelles cellules.' },
    cytoplasme: { n: 'Cytoplasme', d: 'Contenu de la cellule situé entre la membrane et le noyau.', r: 'Siège de nombreuses réactions chimiques et de la synthèse des protéines (traduction).' },
    noyau: { n: 'Noyau', d: 'Compartiment entouré d\'une enveloppe nucléaire, présent dans les cellules eucaryotes.', r: 'Protéger et contenir l\'ADN, support de l\'information génétique ; lieu de la réplication et de la transcription.' },
    chromatine: { n: 'Chromatine', d: 'ADN associé à des protéines, en filaments fins et décondensés, visible dans le noyau en interphase.', r: 'Rend l\'ADN accessible pour la transcription et la réplication ; elle se condense en chromosomes avant la division.' },
    adn: { n: 'ADN', d: 'Molécule en double hélice formée de deux brins de nucléotides ; chaque chromatide en contient une seule molécule, très longue et très enroulée.', r: 'Porter l\'information génétique (la séquence de bases) et la transmettre lors des divisions.' },
    chrom1: { n: 'Chromosome à une chromatide', d: 'Chromosome non répliqué : il contient une seule molécule d\'ADN (une chromatide). On le trouve avant la réplication (G1) et après séparation des chromatides en anaphase.', r: 'Transmettre une copie de l\'information génétique.' },
    chrom2: { n: 'Chromosome à deux chromatides', d: 'Chromosome répliqué : deux chromatides sœurs identiques, réunies par le centromère. Il reste UN seul chromosome.', r: 'Permettre une répartition égale de l\'ADN entre les deux cellules filles lors de la division.' },
    chromatide: { n: 'Chromatide (sœur)', d: 'Une des deux moitiés d\'un chromosome répliqué ; elle contient une molécule d\'ADN identique à celle de l\'autre chromatide.', r: 'En anaphase, les chromatides sœurs se séparent : chacune devient un chromosome.' },
    centromere: { n: 'Centromère', d: 'Région étranglée du chromosome où les deux chromatides sœurs restent attachées.', r: 'Point d\'attache des fibres du fuseau, qui tirent les chromosomes pendant la division.' },
    paire: { n: 'Paire de chromosomes homologues', d: 'Deux chromosomes de même taille, de même forme et portant les mêmes gènes : l\'un vient de la mère, l\'autre du père.', r: 'Assurer deux exemplaires de chaque gène dans une cellule diploïde ; ils s\'apparient en prophase I de la méiose.' },
    'homo-m': { n: 'Chromosome homologue maternel', d: 'Chromosome hérité de la mère (représenté en plein dans BIOLAB).', r: 'Apporte une version (allèle) de chaque gène.' },
    'homo-p': { n: 'Chromosome homologue paternel', d: 'Chromosome hérité du père (représenté rayé dans BIOLAB).', r: 'Apporte l\'autre version (allèle) de chaque gène.' },
    locus: { n: 'Locus (emplacement d\'un gène)', d: 'Position précise d\'un gène sur un chromosome. Les homologues ont les mêmes gènes aux mêmes loci, mais pas forcément les mêmes allèles (A / a).', r: 'Un individu hétérozygote porte deux allèles différents au même locus.' },
    diploide: { n: 'Cellule diploïde (2n)', d: 'Cellule avec deux lots de chromosomes : tous les chromosomes sont par paires d\'homologues. Modèle : 2n = 4 ; chez l\'être humain 2n = 46.', r: 'Cas des cellules somatiques ; la mitose conserve cet état.' },
    haploide: { n: 'Cellule haploïde (n)', d: 'Cellule avec un seul lot de chromosomes : un chromosome de chaque paire. Modèle : n = 2 ; chez l\'être humain n = 23.', r: 'Cas des gamètes ; la fécondation rétablit la diploïdie (n + n = 2n).' }
  };

  function hotMaker(onMake) {
    return function (g, id) {
      g.setAttribute('class', 'hot'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
      g.setAttribute('data-id', id); g.setAttribute('aria-label', (onMake.info[id] || {}).n || id);
      return g;
    };
  }

  var CELL_VIEWS = [
    { id: 'cellule', label: 'Cellule', vb: [360, 290], parts: ['cellule', 'cytoplasme', 'noyau', 'chromatine'],
      cap: 'Cellule eucaryote : noyau et chromatine (interphase)',
      build: function (s, hot) {
        var g = hot(mk('g', {}, s), 'cellule');
        mk('ellipse', { cx: 180, cy: 145, rx: 168, ry: 128, fill: 'var(--cell)', stroke: 'var(--cell-stroke)', 'stroke-width': 3 }, g);
        var gc = hot(mk('g', {}, s), 'cytoplasme');
        mk('rect', { x: 36, y: 196, width: 80, height: 24, rx: 8, fill: 'var(--card)', opacity: 0.7, stroke: 'none' }, gc);
        txt(gc, 76, 212, 'Cytoplasme', { size: 11 });
        var gn = hot(mk('g', {}, s), 'noyau');
        mk('circle', { cx: 180, cy: 145, r: 68, fill: 'var(--nuc)', stroke: 'var(--nuc-stroke)', 'stroke-width': 3, 'stroke-dasharray': '6 3' }, gn);
        var gh = hot(mk('g', {}, s), 'chromatine');
        ['M142 118q10-12 20 0t20 0t20 0t20 0', 'M146 138q10 12 20 0t20 0t20 0t18 0', 'M142 160q10-12 20 0t20 0t20 0t20 0', 'M150 182q10 12 20 0t20 0t20 0t12 0'].forEach(function (d, i) {
          mk('path', { d: d, fill: 'none', stroke: i % 2 ? P : M, 'stroke-width': 3.2, 'stroke-linecap': 'round' }, gh);
        });
        txt(s, 70, 40, 'Cellule', { size: 12, w: 800 }); line(s, 98, 44, 128, 62);
        txt(s, 305, 52, 'Noyau', { size: 12, w: 800 }); line(s, 286, 56, 232, 104);
        txt(s, 292, 250, 'Chromatine', { size: 12, w: 800 }); line(s, 262, 242, 208, 178);
      } },
    { id: 'chromosome', label: 'Chromosome', vb: [360, 300], parts: ['chrom1', 'chrom2', 'chromatide', 'centromere', 'adn'],
      cap: 'Un chromosome à 1 chromatide et un chromosome à 2 chromatides',
      build: function (s, hot) {
        txt(s, 85, 52, '1 chromatide', { size: 12, w: 800 }); txt(s, 85, 252, 'avant réplication', { size: 10.5, fill: 'var(--muted)' });
        txt(s, 275, 52, '2 chromatides sœurs', { size: 12, w: 800 }); txt(s, 275, 252, 'après réplication', { size: 10.5, fill: 'var(--muted)' });
        var g1 = hot(mk('g', {}, s), 'chrom1'); rod(g1, 85, 82, 218, M, false, 16);
        var c1 = hot(mk('g', {}, s), 'centromere'); cen(c1, 85, 150, 8);
        var gb = hot(mk('g', {}, s), 'chrom2');
        mk('rect', { x: 246, y: 68, width: 58, height: 162, rx: 14, fill: 'none', stroke: 'var(--muted)', 'stroke-dasharray': '4 3', 'stroke-width': 1.4 }, gb);
        var a = hot(mk('g', {}, s), 'chromatide'); rod(a, 266, 82, 218, M, false, 14);
        var b = hot(mk('g', {}, s), 'chromatide'); rod(b, 284, 82, 218, M, false, 14);
        var c2 = hot(mk('g', {}, s), 'centromere'); cen(c2, 275, 150, 8);
        // flèche de réplication
        mk('path', { d: 'M135 120h60', stroke: 'var(--accent2)', 'stroke-width': 3, fill: 'none' }, s);
        mk('path', { d: 'M190 112l10 8-10 8', stroke: 'var(--accent2)', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, s);
        txt(s, 165, 104, 'réplication', { size: 10.5, fill: 'var(--accent2)', w: 800 }); txt(s, 165, 144, 'de l\'ADN', { size: 10.5, fill: 'var(--accent2)', w: 800 });
        txt(s, 312, 150, '← centromère', { size: 9.5, anchor: 'start', fill: 'var(--muted)' });
        // zoom sur l'ADN
        var gz = hot(mk('g', {}, s), 'adn');
        mk('circle', { cx: 175, cy: 232, r: 34, fill: 'var(--card)', stroke: 'var(--accent)', 'stroke-width': 2 }, gz);
        helix(gz, 150, 200, 232, 14, 1.5);
        txt(s, 175, 284, 'ADN (zoom)', { size: 10.5, fill: 'var(--muted)' });
      } },
    { id: 'homologues', label: 'Homologues', vb: [360, 300], parts: ['paire', 'homo-m', 'homo-p', 'locus'],
      cap: 'Une paire de chromosomes homologues',
      build: function (s, hot) {
        var gp = hot(mk('g', {}, s), 'paire');
        mk('rect', { x: 78, y: 40, width: 204, height: 205, rx: 16, fill: 'none', stroke: 'var(--accent2)', 'stroke-dasharray': '5 4', 'stroke-width': 1.6 }, gp);
        var m = hot(mk('g', {}, s), 'homo-m'); rod(m, 130, 62, 224, M, false, 18);
        var p = hot(mk('g', {}, s), 'homo-p'); rod(p, 230, 62, 224, P, true, 18);
        var cm = hot(mk('g', {}, s), 'centromere'); cen(cm, 130, 142, 8);
        var cp = hot(mk('g', {}, s), 'centromere'); cen(cp, 230, 142, 8);
        [[98, 'A', 'a'], [190, 'B', 'B']].forEach(function (L) {
          var gl = hot(mk('g', {}, s), 'locus');
          [[130, L[1]], [230, L[2]]].forEach(function (q) {
            mk('rect', { x: q[0] - 15, y: L[0] - 9, width: 30, height: 18, rx: 5, fill: 'var(--yellow)', stroke: 'var(--centro)', 'stroke-width': 1.4 }, gl);
            txt(gl, q[0], L[0] + 4.5, q[1], { size: 12, w: 800, fill: '#0b1d3a' });
          });
          line(gl, 148, L[0], 212, L[0], { dash: '3 3' });
        });
        txt(s, 130, 266, 'maternel', { size: 11, w: 700 }); txt(s, 230, 266, 'paternel', { size: 11, w: 700 });
        txt(s, 130, 281, '(plein)', { size: 10, fill: 'var(--muted)' }); txt(s, 230, 281, '(rayé)', { size: 10, fill: 'var(--muted)' });
        txt(s, 330, 98, 'gène 1 : allèles', { size: 9.5, anchor: 'end', fill: 'var(--muted)' }); txt(s, 330, 110, 'différents (A / a)', { size: 9.5, anchor: 'end', fill: 'var(--muted)' });
        txt(s, 330, 190, 'gène 2 : allèles', { size: 9.5, anchor: 'end', fill: 'var(--muted)' }); txt(s, 330, 202, 'identiques (B / B)', { size: 9.5, anchor: 'end', fill: 'var(--muted)' });
      } },
    { id: 'ploidie', label: '2n / n', vb: [360, 300], parts: ['diploide', 'haploide'],
      cap: 'Cellule diploïde 2n = 4 et cellule haploïde n = 2',
      build: function (s, hot) {
        var d = hot(mk('g', {}, s), 'diploide');
        mk('circle', { cx: 100, cy: 140, r: 78, fill: 'var(--cell)', stroke: 'var(--cell-stroke)', 'stroke-width': 3 }, d);
        rod(d, 70, 100, 150, M, false, 10); rod(d, 92, 100, 150, P, true, 10); rod(d, 110, 130, 180, M, false, 10); rod(d, 132, 130, 180, P, true, 10);
        txt(d, 100, 250, '2n = 4', { size: 15, w: 800 }); txt(d, 100, 268, '2 paires d\'homologues', { size: 10, fill: 'var(--muted)' });
        var h = hot(mk('g', {}, s), 'haploide');
        mk('circle', { cx: 280, cy: 140, r: 50, fill: 'var(--cell)', stroke: 'var(--cell-stroke)', 'stroke-width': 3 }, h);
        rod(h, 265, 112, 162, M, false, 10); rod(h, 295, 118, 168, P, true, 10);
        txt(h, 280, 250, 'n = 2', { size: 15, w: 800 }); txt(h, 280, 268, '1 chromosome par paire', { size: 10, fill: 'var(--muted)' });
        mk('path', { d: 'M185 130h50', stroke: 'var(--accent2)', 'stroke-width': 3, fill: 'none' }, s);
        mk('path', { d: 'M228 122l10 8-10 8', stroke: 'var(--accent2)', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, s);
        txt(s, 210, 112, 'méiose', { size: 11, w: 800, fill: 'var(--accent2)' }); txt(s, 210, 156, 'fécondation ←', { size: 10, fill: 'var(--muted)' });
        txt(s, 100, 38, 'cellule somatique', { size: 10.5, fill: 'var(--muted)' }); txt(s, 280, 60, 'gamète', { size: 10.5, fill: 'var(--muted)' });
      } }
  ];

  /* ============================= MODULE D ============================= */
  var DNA_INFO = {
    phosphate: { n: 'Phosphate', d: 'Groupement phosphate (acide phosphorique) qui relie deux sucres consécutifs du même brin.', r: 'Forme avec le sucre le squelette sucre-phosphate, à l\'extérieur de la molécule, qui donne sa solidité et sa charge négative à l\'ADN.' },
    sucre: { n: 'Sucre : désoxyribose', d: 'Sucre à 5 carbones (pentose) présent dans chaque nucléotide d\'ADN ; l\'ARN contient du ribose.', r: 'Relie le phosphate à la base azotée ; avec le phosphate il forme le squelette de chaque brin.' },
    'base-A': { n: 'Adénine (A)', d: 'Base azotée de la famille des purines (grande : deux cycles).', r: 'S\'apparie toujours avec la thymine (T) par 2 liaisons hydrogène. Sa place dans la séquence fait partie de l\'information génétique.' },
    'base-T': { n: 'Thymine (T)', d: 'Base azotée de la famille des pyrimidines (petite : un cycle). Présente dans l\'ADN, absente de l\'ARN (remplacée par l\'uracile).', r: 'S\'apparie toujours avec l\'adénine (A) par 2 liaisons hydrogène.' },
    'base-G': { n: 'Guanine (G)', d: 'Base azotée de la famille des purines (grande : deux cycles).', r: 'S\'apparie toujours avec la cytosine (C) par 3 liaisons hydrogène : la paire G-C est plus stable que A-T.' },
    'base-C': { n: 'Cytosine (C)', d: 'Base azotée de la famille des pyrimidines (petite : un cycle).', r: 'S\'apparie toujours avec la guanine (G) par 3 liaisons hydrogène.' },
    hbond: { n: 'Liaisons hydrogène', d: 'Liaisons faibles entre bases complémentaires : 2 pour A-T, 3 pour G-C.', r: 'Maintiennent les deux brins ensemble tout en permettant leur séparation (réplication, transcription) grâce à des enzymes.' },
    nucleotide: { n: 'Nucléotide', d: 'Unité de base de l\'ADN : un phosphate + un désoxyribose + une base azotée (A, T, G ou C).', r: 'L\'enchaînement des nucléotides le long d\'un brin constitue la séquence, c\'est-à-dire l\'information génétique.' },
    extremite: { n: 'Extrémités 5′ et 3′', d: 'Chaque brin a une extrémité 5′ et une extrémité 3′. Les deux brins sont antiparallèles : l\'un est orienté 5′→3′, l\'autre 3′→5′.', r: 'Le sens de lecture compte : l\'ADN polymérase ne synthétise un brin que dans le sens 5′→3′.' }
  };
  var DNA_SEQ = 'ATGCCGTA', COMP = { A: 'T', T: 'A', G: 'C', C: 'G' };
  var DNA_VIEW = { id: 'adn', label: 'ADN', vb: [360, 462],
    parts: ['nucleotide', 'phosphate', 'sucre', 'base-A', 'base-T', 'base-G', 'base-C', 'hbond', 'extremite'],
    cap: 'Double hélice (vue à plat) : brins complémentaires, A-T et G-C',
    build: function (s, hot) {
      var d = mk('g', { 'aria-hidden': 'true' }, s); helix(d, 20, 340, 52, 26, 3.2);
      txt(s, 180, 14, 'Double hélice (vue schématique)', { size: 10.5, fill: 'var(--muted)' });
      txt(s, 180, 112, 'Vue « à plat » : touche un élément', { size: 10.5, fill: 'var(--muted)' });
      var Y = function (i) { return 150 + i * 38; };
      var gn = hot(mk('g', {}, s), 'nucleotide');
      mk('rect', { x: 66, y: Y(2) - 21, width: 98, height: 42, rx: 10, fill: 'none', stroke: 'var(--accent2)', 'stroke-width': 2, 'stroke-dasharray': '5 3' }, gn);
      line(s, 86, Y(0) - 14, 86, Y(7) + 8, { stroke: 'var(--strand-old)', w: 3 }); line(s, 274, Y(0) - 14, 274, Y(7) + 8, { stroke: 'var(--strand-new)', w: 3 });
      for (var i = 0; i < DNA_SEQ.length; i++) {
        var y = Y(i), bl = DNA_SEQ[i], br = COMP[bl], wl = 'AG'.indexOf(bl) >= 0 ? 42 : 26, wr = 'AG'.indexOf(br) >= 0 ? 42 : 26;
        line(s, 96, y, 118, y); line(s, 264, y, 242, y);
        [[86, 1], [274, 1]].forEach(function (q) {
          var sg = hot(mk('g', {}, s), 'sucre');
          mk('polygon', { points: [q[0], y - 11, q[0] + 11, y - 3, q[0] + 7, y + 10, q[0] - 7, y + 10, q[0] - 11, y - 3].join(' '), fill: 'var(--enzyme)', stroke: 'var(--on-enzyme)', 'stroke-width': 1.4 }, sg);
          if (i < DNA_SEQ.length - 1) { var ph = hot(mk('g', {}, s), 'phosphate'); mk('circle', { cx: q[0], cy: y + 19, r: 7, fill: 'var(--yellow)', stroke: 'var(--centro)', 'stroke-width': 1.4 }, ph); txt(ph, q[0], y + 22.5, 'P', { size: 9, w: 800, fill: '#0b1d3a' }); }
        });
        [[118, wl, bl], [242 - wr, wr, br]].forEach(function (q) {
          var gb = hot(mk('g', {}, s), 'base-' + q[2]);
          mk('rect', { x: q[0], y: y - 14, width: q[1], height: 28, rx: 7, fill: 'var(--b-' + q[2].toLowerCase() + ')', stroke: 'var(--centro)', 'stroke-width': 1.6 }, gb);
          txt(gb, q[0] + q[1] / 2, y + 5.5, q[2], { size: 15, w: 900, fill: '#0b1d3a' });
        });
        var gh = hot(mk('g', {}, s), 'hbond'), x1 = 118 + wl + 3, x2 = 242 - wr - 3, n = bl === 'G' || bl === 'C' ? 3 : 2;
        mk('rect', { x: x1, y: y - 12, width: x2 - x1, height: 24, fill: 'transparent' }, gh);
        for (var k = 0; k < n; k++) { var yy = y + (k - (n - 1) / 2) * 7; line(gh, x1, yy, x2, yy, { stroke: 'var(--text)', w: 1.8, dash: '3 2.5' }); }
      }
      [[58, Y(0) - 22, '5′'], [58, Y(7) + 24, '3′'], [302, Y(0) - 22, '3′'], [302, Y(7) + 24, '5′']].forEach(function (q) {
        var ge = hot(mk('g', {}, s), 'extremite');
        mk('rect', { x: q[0] - 17, y: q[1] - 15, width: 34, height: 22, rx: 6, fill: 'var(--card2)', stroke: 'var(--line)' }, ge);
        txt(ge, q[0], q[1], q[2], { size: 13, w: 800 });
      });
      txt(s, 86, Y(7) + 46, 'brin 1', { size: 10.5, fill: 'var(--muted)' }); txt(s, 274, Y(7) + 46, 'brin 2', { size: 10.5, fill: 'var(--muted)' });
    },
    partner: function (id) { return id.indexOf('base-') === 0 ? 'base-' + COMP[id.slice(5)] : null; }
  };
  var DNA_LEGEND = '<span class="bchip" style="background:var(--b-a)">A</span> adénine ↔ <span class="bchip" style="background:var(--b-t)">T</span> thymine (2 liaisons H)<br>' +
    '<span class="bchip" style="background:var(--b-g)">G</span> guanine ↔ <span class="bchip" style="background:var(--b-c)">C</span> cytosine (3 liaisons H)<br>' +
    '<span class="sw" style="background:var(--yellow);border-radius:50%"></span> phosphate &nbsp; <span class="sw" style="background:var(--enzyme);clip-path:polygon(50% 0,100% 38%,82% 100%,18% 100%,0 38%)"></span> sucre (désoxyribose)<br>' +
    'Bases larges (A, G) = purines, 2 cycles ; bases étroites (T, C) = pyrimidines, 1 cycle. Chaque base porte aussi sa lettre : la couleur n\'est pas le seul repère.';

  /* =========================== EXPLORATEUR =========================== */
  function explorer(host, cfg) {
    var hot = hotMaker({ info: cfg.info }), view = cfg.views[0], selected = null;
    host.innerHTML = '<div class="explorer">' +
      (cfg.views.length > 1 ? '<div class="opts-row" role="group" aria-label="Choisir un schéma">' + cfg.views.map(function (v) {
        return '<button class="chip" data-view="' + v.id + '" aria-pressed="false">' + esc(v.label) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="fig"><svg role="group" aria-label="Schéma interactif"></svg></div>' +
      '<div class="opts-row parts" role="group" aria-label="Structures du schéma"></div>' +
      '<div class="infobox" aria-live="polite"></div>' +
      (cfg.legend ? '<div class="legend">' + cfg.legend + '</div>' : '') + '</div>';
    var svg = host.querySelector('svg'), box = host.querySelector('.infobox'), parts = host.querySelector('.parts');

    function showIntro() { box.innerHTML = '<span class="muted">Touche une structure du schéma (ou un bouton ci-dessus) pour afficher son nom, sa définition et son rôle.</span>'; }
    function select(id) {
      selected = id;
      Array.prototype.forEach.call(svg.querySelectorAll('.hot'), function (g) { g.classList.remove('sel', 'sel2'); });
      Array.prototype.forEach.call(svg.querySelectorAll('.hot[data-id="' + id + '"]'), function (g) { g.classList.add('sel'); });
      var pt = cfg.partner ? cfg.partner(id) : null;
      if (pt) Array.prototype.forEach.call(svg.querySelectorAll('.hot[data-id="' + pt + '"]'), function (g) { g.classList.add('sel2'); });
      Array.prototype.forEach.call(parts.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.part === id)); });
      var i = cfg.info[id]; if (!i) return;
      box.innerHTML = '<b>' + esc(i.n) + '</b><p>' + esc(i.d) + '</p><p><b>Rôle :</b> ' + esc(i.r) + '</p>' +
        (pt ? '<p class="small muted">Base complémentaire en pointillés violets : ' + esc(cfg.info[pt].n) + '.</p>' : '');
      if (cfg.onSelect) cfg.onSelect(id);
    }
    function draw(v) {
      view = v; svg.innerHTML = ''; svg.setAttribute('viewBox', '0 0 ' + v.vb[0] + ' ' + v.vb[1]);
      v.build(svg, hot);
      parts.innerHTML = v.parts.map(function (p, i) { return '<button class="chip" data-part="' + p + '" aria-pressed="false">' + (v.numbered ? (i + 1) + ' · ' : '') + esc(cfg.info[p].n.replace(/ \(.*/, '')) + '</button>'; }).join('');
      Array.prototype.forEach.call(host.querySelectorAll('[data-view]'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.view === v.id)); });
      selected = null; showIntro();
    }
    host.addEventListener('click', function (e) {
      var vb = e.target.closest('[data-view]'); if (vb) { draw(cfg.views.filter(function (v) { return v.id === vb.dataset.view; })[0]); return; }
      var pb = e.target.closest('[data-part]'); if (pb) { select(pb.dataset.part); return; }
      var h = e.target.closest('.hot'); if (h && svg.contains(h)) select(h.dataset.id);
    });
    host.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('hot')) { e.preventDefault(); select(e.target.dataset.id); }
    });
    draw(view);
    return { destroy: function () { host.innerHTML = ''; }, _api: { select: select, draw: function (id) { draw(cfg.views.filter(function (v) { return v.id === id; })[0]); }, selected: function () { return selected; } } };
  }

  /** Vignette statique d'un schéma (pour les fiches). */
  function snap(kind, viewId) {
    var views = kind === 'dna' ? [DNA_VIEW] : CELL_VIEWS, info = kind === 'dna' ? DNA_INFO : CELL_INFO;
    var v = views.filter(function (x) { return x.id === viewId; })[0] || views[0];
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 ' + v.vb[0] + ' ' + v.vb[1]); s.setAttribute('class', 'snap'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', v.cap);
    v.build(s, hotMaker({ info: info }));
    Array.prototype.forEach.call(s.querySelectorAll('.hot'), function (g) { g.removeAttribute('tabindex'); g.removeAttribute('role'); g.classList.remove('hot'); });
    return { svg: s, caption: v.cap };
  }

  /** Vignette statique pour une liste de vues quelconque (utilisée par organites.js). */
  function snapOf(views, info, viewId) {
    var v = views.filter(function (x) { return x.id === viewId; })[0] || views[0];
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 ' + v.vb[0] + ' ' + v.vb[1]); s.setAttribute('class', 'snap'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', v.cap);
    v.build(s, hotMaker({ info: info }));
    Array.prototype.forEach.call(s.querySelectorAll('.hot'), function (g) { g.removeAttribute('tabindex'); g.removeAttribute('role'); g.classList.remove('hot'); });
    return { svg: s, caption: v.cap };
  }

  B.schemas = {
    _tools: { txt: txt, line: line, hotMaker: hotMaker, explorer: explorer, snapOf: snapOf },
    cell: function (host) { return explorer(host, { views: CELL_VIEWS, info: CELL_INFO }); },
    dna: function (host) { return explorer(host, { views: [DNA_VIEW], info: DNA_INFO, partner: DNA_VIEW.partner, legend: DNA_LEGEND }); },
    snap: snap, DNA_LEGEND: DNA_LEGEND
  };
})(window.BIOLAB = window.BIOLAB || {});
