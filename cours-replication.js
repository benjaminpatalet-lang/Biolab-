/* BIOLAB — Chapitre 4 (suite) : la duplication (réplication) de l'ADN.
   Plan et définitions : cours du professeur (chap. IV, §III). Compléments signalés « hors cours ». */
(function (B) {
  'use strict';
  B.cours.register('replication', {
    next: 'anim',
    intro: `Pour que les deux cellules filles aient la même information génétique, l'ADN doit d'abord être <b>copié</b>. Cette copie s'appelle la <b>duplication</b> (ou réplication) de l'ADN. Elle a lieu pendant la phase S de l'interphase. Dans ce cours, tu apprends ses trois étapes et pourquoi on la dit « semi-conservative ».`,
    sections: [
      { title: `Où et quand : la phase S`, short: `Où et quand`, topic: `Réplication`, blocks: [
        { p: `<b>Intuition.</b> Pour copier un livre, on sépare les deux moitiés de la reliure, puis on recopie chaque page en face de l'ancienne. Au final, on a deux livres complets, chacun avec une moitié ancienne et une moitié neuve.` },
        { p: `La réplication se déroule dans le noyau, pendant la <b>phase S</b> du cycle cellulaire. La quantité d'ADN passe de Q à 2Q ; chaque chromosome, qui avait une chromatide, en a désormais deux, identiques.` },
        { key: `Réplication = phase S = doublement de l'ADN (Q → 2Q) = chromosomes à deux chromatides.` },
        { check: { q: `Pendant quelle phase l'ADN est-il répliqué ?`, o: [`G₁`, `S`, `G₂`, `Prophase`], a: 1, why: `La réplication a lieu en phase S : l'ADN passe de Q à 2Q.` } }
      ] },

      { title: `Les trois étapes de la réplication`, short: `Trois étapes`, topic: `Réplication`, blocks: [
        { p: `Sous l'action de l'<b>ADN polymérase</b>, la réplication se déroule en trois phases essentielles :` },
        { ol: [`Le <b>dégrafage</b> des deux brins d'ADN mère, à partir d'un certain nombre de points appelés <b>yeux de réplication</b>.`, `La <b>fixation des nucléotides libres</b> pour compléter le nouveau brin : chaque base du brin ancien attire sa base complémentaire (A avec T, G avec C).`, `La <b>formation des deux molécules-filles</b>, dont chacune contient un ancien brin (<b>brin conservé</b>) et un brin <b>néoformé</b> (nouveau).`] },
        { table: { head: [`Étape`, `Ce qui se passe`], rows: [
          [`1. Dégrafage`, `Les liaisons hydrogène entre les deux brins sont rompues, aux yeux de réplication`],
          [`2. Fixation`, `Les nucléotides libres se fixent par complémentarité sur chaque ancien brin`],
          [`3. Formation`, `Deux molécules-filles : un brin ancien + un brin neuf chacune`] ] } },
        { p: `<i>Hors cours.</i> Dans l'animation du module, tu vois aussi le rôle de l'hélicase (qui ouvre la double hélice) et de la ligase (qui relie les fragments). Ton cours se limite aux trois étapes ci-dessus, avec l'ADN polymérase.` },
        { warn: `Ne dis pas que les deux brins d'origine restent ensemble. Ils se séparent, et chacun s'associe à un brin neuf.` },
        { check: { q: `Comment s'appellent les points de départ du dégrafage ?`, o: [`Les centromères`, `Les yeux de réplication`, `Les codons`, `Les chiasmas`], a: 1, why: `La réplication part de points appelés yeux de réplication, où les deux brins s'écartent.` } }
      ] },

      { title: `Un modèle semi-conservatif`, short: `Semi-conservatif`, topic: `Réplication`, blocks: [
        { p: `La réplication de l'ADN est un <b>modèle semi-conservatif</b> : chaque molécule-fille conserve un brin de la molécule-mère et fabrique le second. Par conséquent, chaque molécule-fille est la <b>réplique parfaite</b> de la molécule-mère.` },
        { table: { cap: `Exemple sur un fragment (méthode du cours)`, head: [`Molécule mère`, `Après dégrafage`, `Deux molécules-filles`], rows: [
          [`brin 1 : A C G C A T C G<br>brin 2 : T G C G T A G C`, `brin 1 et brin 2 séparés`, `Fille 1 : brin 1 (ancien) + nouveau T G C G T A G C<br>Fille 2 : brin 2 (ancien) + nouveau A C G C A T C G`] ] } },
        { math: `Les deux brins sont complémentaires, donc chaque brin contient toute l'information nécessaire pour reconstruire l'autre : f(f(x)) = x, où f est la complémentarité des bases. C'est pour cela que la copie est fidèle.` },
        { key: [`Chaque molécule-fille = 1 brin ancien (conservé) + 1 brin néoformé.`, `Les deux molécules-filles sont identiques à la molécule-mère.`] },
        { check: { q: `Après une réplication, que contient chaque molécule d'ADN fille ?`, o: [`Deux brins anciens`, `Deux brins nouveaux`, `Un brin ancien et un brin nouveau`, `Un seul brin`], a: 2, why: `La réplication est semi-conservative : un brin ancien et un brin néoformé.` } }
      ] },

      { title: `À retenir pour l'examen`, short: `À retenir`, topic: `Réplication`, blocks: [
        { key: [`Réplication : noyau, phase S, ADN polymérase.`, `Trois étapes : dégrafage (yeux de réplication), fixation des nucléotides libres, formation de deux molécules-filles.`, `Modèle semi-conservatif.`, `Q → 2Q ; les chromosomes passent à deux chromatides.`] },
        { p: `<b>Erreurs fréquentes</b>` },
        { ul: [`Écrire U dans un brin d'ADN neuf.`, `Dire que l'ADN est copié en prophase ou en métaphase.`, `Dire que les molécules-filles sont « moitié mère, moitié fille » en séquence : c'est la structure qui est semi-conservative (un brin ancien, un brin neuf), la séquence est identique.`] }
      ] },

      { title: `Exercices corrigés`, short: `Exercices`, topic: `Réplication`, blocks: [
        { ex: { q: `<b>Exercice 1.</b> Un brin d'ADN mère s'écrit <b>A G C T T A G C</b>. Écris le brin complémentaire, puis les deux molécules-filles après réplication.`,
          answer: `<ol><li>Brin complémentaire : <b>T C G A A T C G</b>.</li><li>Molécule mère : brin 1 AGCTTAGC / brin 2 TCGAATCG.</li><li>Fille 1 : brin 1 ancien AGCTTAGC + nouveau TCGAATCG. Fille 2 : brin 2 ancien TCGAATCG + nouveau AGCTTAGC.</li><li>Les deux filles ont la même séquence que la mère : réplique parfaite.</li></ol>` } },
        { ex: { q: `<b>Exercice 2.</b> Une cellule diploïde a 2n = 4 et une quantité d'ADN Q en G₁. Donne le nombre de chromosomes, de chromatides et la quantité d'ADN en G₁, après la phase S et dans une cellule fille.`,
          answer: `<ol><li>G₁ : 4 chromosomes, 4 chromatides, ADN = Q.</li><li>Après S : 4 chromosomes, 8 chromatides, ADN = 2Q.</li><li>Cellule fille : 4 chromosomes, 4 chromatides, ADN = Q.</li></ol>` } },
        { ex: { q: `<b>Exercice 3 (niveau examen).</b> Explique en quoi la réplication est « semi-conservative » et pourquoi elle assure la transmission conforme de l'information génétique.`,
          answer: `<ol><li>Les deux brins de la molécule mère se séparent (dégrafage aux yeux de réplication).</li><li>Sur chacun, les nucléotides libres se fixent par complémentarité (A–T, G–C).</li><li>Chaque molécule fille contient un brin ancien et un brin neuf : c'est ce qui est semi-conservatif.</li><li>Comme la complémentarité est stricte, les deux molécules filles ont la même séquence que la mère. Répartie ensuite par la mitose, cette information est transmise à l'identique aux deux cellules filles.</li></ol>` } }
      ] }
    ]
  });
})(window.BIOLAB);
