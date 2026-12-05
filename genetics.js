/*
 * BIOLAB — genetics.js
 * Logique génétique PURE (aucun accès au DOM) : code génétique, transcription,
 * traduction, mutations. Utilisable dans le navigateur (window.BIOLAB.genetics)
 * et dans Node (module.exports) pour les tests automatiques.
 */
(function (root) {
  'use strict';

  // ---- Code génétique standard --------------------------------------------
  // Ordre des bases : T, C, A, G pour chacune des 3 positions du codon.
  var ORDER = 'TCAG';
  var AA1 = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
  var ONE2THREE = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', '*': 'Stop', C: 'Cys', W: 'Trp', P: 'Pro',
    H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val',
    A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly' };
  var AA_NAME = { Phe: 'Phénylalanine', Leu: 'Leucine', Ser: 'Sérine', Tyr: 'Tyrosine', Stop: 'Codon stop',
    Cys: 'Cystéine', Trp: 'Tryptophane', Pro: 'Proline', His: 'Histidine', Gln: 'Glutamine',
    Arg: 'Arginine', Ile: 'Isoleucine', Met: 'Méthionine', Thr: 'Thréonine', Asn: 'Asparagine',
    Lys: 'Lysine', Val: 'Valine', Ala: 'Alanine', Asp: 'Acide aspartique', Glu: 'Acide glutamique',
    Gly: 'Glycine' };

  var CODON = {}; // codon écrit avec T (brin codant) -> acide aminé (3 lettres)
  (function () {
    var k = 0;
    for (var a = 0; a < 4; a++) for (var b = 0; b < 4; b++) for (var c = 0; c < 4; c++) {
      CODON[ORDER[a] + ORDER[b] + ORDER[c]] = ONE2THREE[AA1[k++]];
    }
  })();

  var COMP = { A: 'T', T: 'A', G: 'C', C: 'G' };
  var COMP_RNA = { A: 'U', T: 'A', G: 'C', C: 'G' };

  /** Nettoie une séquence : majuscules, uniquement A/T/G/C. */
  function clean(seq) { return String(seq || '').toUpperCase().replace(/[^ATGC]/g, ''); }

  /** Brin complémentaire (lu dans le même sens d'écriture que le brin d'origine). */
  function complement(seq) { return seq.split('').map(function (b) { return COMP[b]; }).join(''); }

  /** ARNm obtenu à partir du brin codant : identique mais T -> U. */
  function transcribeFromCoding(coding) { return coding.replace(/T/g, 'U'); }

  /** ARNm obtenu en lisant le brin matrice (écrit en face du brin codant, base par base). */
  function transcribeFromTemplate(template) {
    return template.split('').map(function (b) { return COMP_RNA[b]; }).join('');
  }

  /** Découpe en codons (triplets) à partir du cadre `frame` (0, 1 ou 2). */
  function codons(seq, frame) {
    var out = [], i = frame || 0;
    for (; i + 3 <= seq.length; i += 3) out.push(seq.substr(i, 3));
    return out;
  }

  /**
   * Traduit un brin codant (cadre 0) jusqu'au premier codon stop.
   * Retourne la liste des codons avec leur acide aminé et le statut "lu".
   */
  function translate(seq) {
    var list = codons(seq, 0), protein = [], stopped = false, stopIndex = -1;
    var rows = list.map(function (c, i) {
      var aa = CODON[c];
      var read = !stopped;
      if (read) {
        if (aa === 'Stop') { stopped = true; stopIndex = i; }
        else protein.push(aa);
      }
      return { codon: c, aa: aa, read: read, stop: aa === 'Stop' };
    });
    return { codons: rows, protein: protein, stopped: stopped, stopIndex: stopIndex,
      leftover: seq.length % 3 };
  }

  // ---- Laboratoire de mutations -------------------------------------------
  /**
   * Reconstruit l'état de la séquence à partir de la séquence d'origine et de
   * la liste d'opérations ({type:'sub'|'ins'|'del', pos, base}).
   * pos est 0-indexé : substitution/délétion = position du nucléotide ;
   * insertion = le nouveau nucléotide est placé AVANT cette position (0..longueur).
   */
  function buildState(orig, ops) {
    var cells = orig.split('').map(function (b, i) { return { b: b, tag: '', o: i }; });
    var origMarks = orig.split('').map(function () { return ''; });
    (ops || []).forEach(function (op) {
      if (op.type === 'sub') {
        var c = cells[op.pos]; if (!c) return;
        c.b = op.base;
        if (c.o >= 0) {
          if (orig[c.o] === c.b) { c.tag = ''; if (origMarks[c.o] === 'sub') origMarks[c.o] = ''; }
          else { c.tag = 'sub'; origMarks[c.o] = 'sub'; }
        }
      } else if (op.type === 'ins') {
        cells.splice(Math.min(Math.max(op.pos, 0), cells.length), 0, { b: op.base, tag: 'ins', o: -1 });
      } else if (op.type === 'inv') {
        var L = op.len || 3, a0 = Math.max(0, op.pos), seg = cells.slice(a0, a0 + L).reverse();
        if (seg.length > 1) { seg.forEach(function (c) { c.tag = 'inv'; if (c.o >= 0) origMarks[c.o] = 'inv'; }); Array.prototype.splice.apply(cells, [a0, seg.length].concat(seg)); }
      } else if (op.type === 'del') {
        var rem = cells.splice(op.pos, 1)[0];
        if (rem && rem.o >= 0) origMarks[rem.o] = 'del';
      }
    });
    return { cells: cells, origMarks: origMarks,
      seq: cells.map(function (c) { return c.b; }).join('') };
  }

  /** Compare deux séquences (cadre de lecture 0) et qualifie la mutation. */
  function classify(orig, mut) {
    var po = translate(orig), pm = translate(mut);
    var diff = mut.length - orig.length;
    var same = po.protein.join('-') === pm.protein.join('-') && po.stopped === pm.stopped;
    if (orig === mut) {
      return { kind: 'none', label: 'Aucune modification',
        text: 'La séquence est identique à la séquence initiale.' };
    }
    if (diff % 3 !== 0) {
      return { kind: 'frameshift', label: 'Décalage du cadre de lecture',
        text: 'Le nombre de nucléotides ajoutés ou perdus (' + (diff > 0 ? '+' : '') + diff +
          ') n\'est pas un multiple de 3 : tous les codons situés après la mutation sont modifiés. ' +
          'La protéine est en général très altérée (souvent tronquée par un codon stop apparu par hasard).' };
    }
    if (diff === 0) {
      if (same) {
        return { kind: 'silent', label: 'Mutation silencieuse',
          text: 'La séquence d\'ADN a changé mais la chaîne d\'acides aminés est identique : le code génétique est ' +
            'redondant (plusieurs codons pour un même acide aminé), ou la modification est après le codon stop.' };
      }
      var firstStopNew = pm.stopIndex, firstStopOld = po.stopIndex;
      if (pm.stopped && (!po.stopped || firstStopNew < firstStopOld)) {
        return { kind: 'nonsense', label: 'Mutation non-sens',
          text: 'Un codon stop apparaît trop tôt : la traduction s\'arrête prématurément et la protéine est raccourcie.' };
      }
      var fam = {}; 'Ala Val Leu Ile Met Phe Trp Pro Gly'.split(' ').forEach(function (a) { fam[a] = 'apolaire'; });
      'Ser Thr Cys Tyr Asn Gln'.split(' ').forEach(function (a) { fam[a] = 'polaire'; });
      'Asp Glu'.split(' ').forEach(function (a) { fam[a] = 'acide'; }); 'Lys Arg His'.split(' ').forEach(function (a) { fam[a] = 'basique'; });
      var chg = [], q; for (q = 0; q < pm.protein.length && q < po.protein.length; q++) if (pm.protein[q] !== po.protein[q]) chg.push([po.protein[q], pm.protein[q]]);
      var hint = '';
      if (chg.length === 1) {
        var A1 = chg[0][0], A2 = chg[0][1];
        hint = fam[A1] && fam[A1] === fam[A2]
          ? ' Ici ' + A1 + ' et ' + A2 + ' sont de la même famille chimique (' + fam[A1] + ') : la mutation est probablement conservatrice (la fonction change peu).'
          : ' Ici ' + A1 + ' (' + (fam[A1] || '?') + ') et ' + A2 + ' (' + (fam[A2] || '?') + ') sont de familles différentes : la mutation est probablement non conservatrice (la fonction peut changer).';
      }
      return { kind: 'missense', label: 'Mutation faux-sens',
        text: 'Un acide aminé est remplacé par un autre : la protéine a la même longueur mais une séquence différente. Si la fonction ne change pas, le faux-sens est dit conservateur ; si elle change, non conservateur.' + hint };
    }
    return { kind: 'inframe', label: diff > 0 ? 'Insertion en phase' : 'Délétion en phase',
      text: 'Le nombre de nucléotides modifiés est un multiple de 3 : le cadre de lecture est conservé après la mutation, ' +
        'mais la protéine gagne ou perd des acides aminés' + (same ? '.' : ' (et peut être modifiée localement).') };
  }

  var api = {
    CODON: CODON, AA_NAME: AA_NAME, clean: clean, complement: complement,
    transcribeFromCoding: transcribeFromCoding, transcribeFromTemplate: transcribeFromTemplate,
    codons: codons, translate: translate, buildState: buildState, classify: classify
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.BIOLAB = root.BIOLAB || {};
  root.BIOLAB.genetics = api;
})(typeof window !== 'undefined' ? window : globalThis);
