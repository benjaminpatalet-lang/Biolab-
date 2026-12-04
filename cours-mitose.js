/* BIOLAB — cours détaillé : la mitose (modèle de l'animation : 2n = 4). */
(function (B) {
  'use strict';
  B.cours.register('mitose', {
    next: 'anim',
    intro: `Dans ce chapitre, tu vas comprendre <b>pourquoi</b> et <b>comment</b> une cellule se divise en deux cellules identiques. Lis chaque section, réponds aux mini-questions, puis regarde l'animation. Tout le cours utilise le même modèle que l'animation : une cellule à <b>2n = 4</b> chromosomes (deux paires d'homologues). Chez l'être humain, 2n = 46.`,
    sections: [
      { title: `Pourquoi les cellules se divisent`, short: `Pourquoi`, topic: `Mitose : résultat`, blocks: [
        { p: `Ton corps a commencé par une seule cellule, l'œuf. Il en compte aujourd'hui des milliers de milliards. Toutes viennent de divisions successives de cette première cellule.` },
        { ul: [`<b>Croissance</b> : un organisme grandit en fabriquant de nouvelles cellules.`, `<b>Renouvellement</b> : les cellules de la peau, de l'intestin ou les globules rouges s'usent et sont remplacées.`, `<b>Réparation</b> : une plaie cicatrise grâce à des divisions de cellules voisines.`, `<b>Reproduction asexuée</b> de certains êtres vivants (une levure, par exemple).`] },
        { p: `<b>Intuition.</b> Pense à une photocopieuse : avant de se partager en deux, la cellule recopie entièrement son « livre d'instructions », l'ADN. Chaque cellule fille reçoit ensuite un exemplaire complet.` },
        { key: `La <b>mitose</b> est la division d'une cellule qui conserve le nombre de chromosomes : une cellule mère à 2n donne deux cellules filles à 2n.` },
        { check: { q: `Quel est le résultat d'une mitose ?`, o: [`Quatre cellules à n chromosomes`, `Deux cellules identiques à la cellule mère`, `Une cellule à 4n chromosomes`, `Deux cellules différentes à n chromosomes`], a: 1,
          why: `La mitose donne deux cellules filles qui ont le même nombre de chromosomes et la même information génétique que la cellule mère. Les quatre cellules à n chromosomes sont le résultat de la méiose.` } }
      ] },

      { title: `Le cycle cellulaire`, short: `Cycle`, topic: `Mitose : phases`, blocks: [
        { p: `Une cellule qui se divise suit un cycle qui se répète : le <b>cycle cellulaire</b>. Il comprend deux grandes périodes. L'<b>interphase</b> est le temps entre deux divisions : la cellule travaille, grandit et copie son ADN. La <b>phase M</b> est la division elle-même : mitose, puis cytocinèse.` },
        { table: { cap: `Le cycle cellulaire (Q = quantité d'ADN d'une cellule en G1)`, head: [`Période`, `Ce qui se passe`, `ADN par cellule`], rows: [
          [`G1 (interphase)`, `Croissance, activité normale. Chaque chromosome a 1 chromatide.`, `Q`],
          [`S (interphase)`, `<b>Réplication de l'ADN</b>.`, `de Q à 2Q`],
          [`G2 (interphase)`, `Préparation à la division. Chaque chromosome a 2 chromatides.`, `2Q`],
          [`M`, `Mitose puis cytocinèse.`, `2Q, puis Q dans chaque cellule fille`] ] } },
        { p: `L'interphase occupe la plus grande partie du cycle. La mitose est une phase courte, qui dure en général de une à quelques heures selon le type de cellule.` },
        { math: `Trace la quantité d'ADN d'une cellule en fonction du temps : c'est une fonction <b>en escalier</b>. Elle vaut Q pendant G1, monte de Q à 2Q pendant S, reste égale à 2Q jusqu'à la fin de l'anaphase, puis retombe à Q quand la cellule se partage en deux. La montée correspond à la réplication, la chute à la séparation des deux cellules filles. Ce graphique tombe souvent en devoir.` },
        { warn: `L'interphase n'est pas un temps de repos. La cellule y est très active et c'est là que l'ADN est copié.` },
        { check: { q: `Pendant quelle période l'ADN est-il répliqué ?`, o: [`La prophase`, `La phase G1`, `La phase S`, `L'anaphase`], a: 2,
          why: `La réplication a lieu pendant la phase S de l'interphase, donc avant le début de la mitose. En G1 l'ADN n'est pas encore copié ; en prophase il l'est déjà.` } }
      ] },

      { title: `Avant la division : des chromosomes copiés`, short: `Avant`, topic: `Chromosomes et chromatides`, blocks: [
        { p: `Dans le modèle du cours, la cellule a 2n = 4 chromosomes : deux paires d'homologues, l'une grande, l'autre petite.` },
        { p: `En G1, chaque chromosome est formé d'<b>une chromatide</b>, c'est-à-dire d'une molécule d'ADN. Après la phase S, chaque chromosome est formé de <b>deux chromatides sœurs</b> identiques, reliées au niveau du <b>centromère</b>.` },
        { table: { head: [`Moment`, `Chromosomes`, `Chromatides par chromosome`, `Chromatides en tout`], rows: [
          [`G1 (avant réplication)`, `4`, `1`, `4`],
          [`G2 (après réplication)`, `4`, `2`, `8`] ] } },
        { key: [`La réplication ne crée pas de nouveaux chromosomes : le nombre de chromosomes reste 4.`, `Elle double le nombre de <b>chromatides</b> : de 4 à 8.`, `Les deux chromatides sœurs sont identiques, car elles sont des copies fidèles de la même molécule d'ADN.`] },
        { warn: `Un chromosome à deux chromatides est <b>un seul</b> chromosome. Ne le compte pas pour deux.` },
        { check: { q: `Une cellule à 2n = 4 est en G2. Combien a-t-elle de chromosomes et de chromatides ?`, o: [`4 chromosomes et 4 chromatides`, `8 chromosomes et 8 chromatides`, `4 chromosomes et 8 chromatides`, `2 chromosomes et 8 chromatides`], a: 2,
          why: `Le nombre de chromosomes ne change pas pendant la réplication : il y en a toujours 4. Chacun a maintenant 2 chromatides, soit 4 × 2 = 8 chromatides en tout.` } }
      ] },

      { title: `Les phases de la mitose`, short: `Phases`, topic: `Mitose : phases`, blocks: [
        { p: `La mitose est un processus continu. On la découpe en phases pour pouvoir la décrire. Retiens l'ordre avec <b>PPMAT</b> : <b>P</b>rophase, <b>P</b>rométaphase, <b>M</b>étaphase, <b>A</b>naphase, <b>T</b>élophase. La cytocinèse vient ensuite.` },
        { p: `<b>1. Prophase.</b> La chromatine se condense : les chromosomes deviennent visibles, chacun formé de deux chromatides. Le nucléole disparaît. Dans une cellule animale, les centrosomes s'éloignent vers les deux pôles et le fuseau mitotique commence à se former.` },
        { p: `<b>2. Prométaphase.</b> L'enveloppe nucléaire disparaît. Les fibres du fuseau se fixent sur les centromères et déplacent les chromosomes vers le milieu de la cellule.` },
        { p: `<b>3. Métaphase.</b> Les chromosomes, au maximum de leur condensation, sont alignés sur la <b>plaque équatoriale</b>, au milieu de la cellule. Chaque chromosome est relié aux deux pôles. C'est le meilleur moment pour observer et compter les chromosomes : on y réalise le caryotype.` },
        { p: `<b>4. Anaphase.</b> Les centromères se divisent. Les <b>chromatides sœurs se séparent</b> et deviennent des chromosomes à une chromatide. Elles migrent vers les pôles opposés, tirées par le raccourcissement des fibres du fuseau. Chaque pôle reçoit un lot complet de 4 chromosomes.` },
        { p: `<b>5. Télophase.</b> Aux deux pôles, les chromosomes se décondensent. Une enveloppe nucléaire se reforme autour de chaque lot, les nucléoles réapparaissent et le fuseau disparaît.` },
        { p: `<b>6. Cytocinèse.</b> Le cytoplasme se divise et la cellule mère donne deux cellules filles. À proprement parler, la mitose désigne la division du noyau ; la cytocinèse est la division du cytoplasme qui la suit.` },
        { table: { cap: `Compter chromosomes et chromatides (modèle 2n = 4)`, head: [`Étape`, `Chromosomes dans la cellule`, `Chromatides par chromosome`, `ADN de la cellule`], rows: [
          [`G1`, `4`, `1`, `Q`],
          [`Prophase, métaphase`, `4`, `2`, `2Q`],
          [`Anaphase`, `8 (4 à chaque pôle)`, `1`, `2Q`],
          [`Chaque cellule fille`, `4`, `1`, `Q`] ] } },
        { warn: [`En anaphase, il y a <b>8</b> chromosomes dans la cellule, pas 4, car les chromatides sœurs séparées comptent chacune pour un chromosome.`, `En mitose, ce sont les <b>chromatides sœurs</b> qui se séparent, pas les chromosomes homologues.`, `Il n'y a <b>pas d'appariement</b> des homologues en mitose : chaque chromosome agit seul.`] },
        { check: { q: `Quelle phase montre les chromosomes alignés sur la plaque équatoriale ?`, o: [`La prophase`, `La métaphase`, `L'anaphase`, `La télophase`], a: 1,
          why: `Les chromosomes sont alignés sur la plaque équatoriale en métaphase. En prophase ils se condensent, en anaphase ils migrent déjà vers les pôles.` } },
        { check: { q: `Que se sépare-t-il pendant l'anaphase d'une mitose ?`, o: [`Les chromosomes homologues`, `Les deux chromatides sœurs de chaque chromosome`, `Les deux brins de l'ADN`, `Les deux cellules filles`], a: 1,
          why: `Les centromères se divisent et les chromatides sœurs partent vers des pôles opposés. Les homologues, eux, ne se séparent pas en mitose : ils ne s'apparient même pas.` } }
      ] },

      { title: `Cellule animale et cellule végétale`, short: `Animale / végétale`, topic: `Mitose : phases`, blocks: [
        { p: `Le déroulement de la mitose est le même, mais il y a deux différences à connaître.` },
        { table: { head: [``, `Cellule animale`, `Cellule végétale`], rows: [
          [`Centrosomes`, `Avec centrioles ; ils forment des astres autour des pôles`, `Sans centrioles ; le fuseau se forme sans astres`],
          [`Cytocinèse`, `Un sillon d'étranglement coupe la cellule en deux`, `Une plaque cellulaire se forme au milieu, puis devient une nouvelle paroi`] ] } },
        { p: `La cellule végétale est entourée d'une paroi rigide : elle ne peut pas s'étrangler. Elle construit donc une cloison au milieu.` },
        { check: { q: `Comment se termine la division d'une cellule végétale ?`, o: [`Par un étranglement de la membrane`, `Par la formation d'une plaque cellulaire`, `Par la disparition de la paroi`, `Par la formation de centrioles`], a: 1,
          why: `La paroi empêche l'étranglement. La cellule végétale édifie une plaque cellulaire au milieu, qui devient la nouvelle paroi séparant les deux cellules filles.` } }
      ] },

      { title: `Le résultat : deux cellules identiques`, short: `Résultat`, topic: `Mitose : résultat`, blocks: [
        { p: `Pour que les deux cellules filles soient identiques, il faut deux choses. D'abord une <b>copie fidèle</b> de l'ADN : la réplication de la phase S. Ensuite une <b>répartition équitable</b> : les deux chromatides sœurs de chaque chromosome partent vers des pôles opposés.` },
        { p: `Chaque cellule fille reçoit ainsi exactement une copie de chacun des 4 chromosomes. Elle a donc le même nombre de chromosomes et la même information génétique que la cellule mère, et que l'autre cellule fille.` },
        { key: [`La mitose conserve le nombre de chromosomes : 2n → 2n.`, `Les deux cellules filles sont génétiquement identiques entre elles et à la cellule mère, <b>en l'absence de mutation</b>.`, `Elle sert à la croissance, au renouvellement et à la réparation.`] },
        { p: `Cette constance est essentielle : le nombre de chromosomes est caractéristique d'une espèce (46 chez l'être humain) et reste le même d'une cellule du corps à l'autre. Les rares erreurs de copie de l'ADN sont des <b>mutations</b> (voir le module Mutations).` },
        { check: { q: `Une cellule mère a 2n = 6. Que contient chaque cellule fille après une mitose ?`, o: [`3 chromosomes à une chromatide`, `6 chromosomes à une chromatide`, `6 chromosomes à deux chromatides`, `12 chromosomes à une chromatide`], a: 1,
          why: `Les cellules filles ont le même nombre de chromosomes que la cellule mère : 6. Après la cytocinèse, chaque chromosome n'a plus qu'une chromatide, puisque les chromatides sœurs ont été séparées.` } }
      ] },

      { title: `À retenir et exercices`, short: `Exercices`, topic: `Mitose : phases`, blocks: [
        { key: [`Interphase : la réplication (phase S) double l'ADN ; chaque chromosome passe à 2 chromatides.`, `Prophase : condensation. Métaphase : alignement sur la plaque équatoriale. Anaphase : séparation des chromatides sœurs. Télophase : reformation des noyaux. Cytocinèse : division du cytoplasme.`, `Résultat : deux cellules filles identiques, 2n → 2n.`] },
        { ex: { q: `<b>Exercice 1.</b> Une cellule d'une espèce a 2n = 6. Donne le nombre de chromosomes et de chromatides en G1, en prophase, en anaphase, puis dans une cellule fille.`,
          answer: `<ul><li><b>G1</b> : 6 chromosomes, 6 chromatides (une par chromosome).</li><li><b>Prophase</b> : 6 chromosomes, 12 chromatides (deux par chromosome, après la réplication).</li><li><b>Anaphase</b> : 12 chromosomes à une chromatide, soit 6 à chaque pôle.</li><li><b>Cellule fille</b> : 6 chromosomes, 6 chromatides.</li></ul><p>On retrouve le nombre de départ : la mitose conserve 2n.</p>` } },
        { ex: { q: `<b>Exercice 2.</b> La quantité d'ADN d'une cellule passe de Q à 2Q, reste à 2Q, puis revient à Q. Explique chacune de ces trois étapes.`,
          answer: `<ul><li><b>Q → 2Q</b> : réplication de l'ADN pendant la phase S. Chaque chromosome passe de une à deux chromatides.</li><li><b>2Q constant</b> : G2, prophase, métaphase et anaphase. Les chromatides sont séparées en anaphase, mais elles sont encore dans la même cellule.</li><li><b>2Q → Q</b> : la cytocinèse partage le contenu de la cellule entre deux cellules filles. Chacune reçoit Q.</li></ul>` } },
        { ex: { q: `<b>Exercice 3.</b> Un élève écrit : « En anaphase, les chromosomes homologues se séparent. » Corrige cette phrase.`,
          answer: `<p>La phrase est fausse pour la mitose. En anaphase de mitose, ce sont les <b>deux chromatides sœurs</b> de chaque chromosome qui se séparent. Les chromosomes homologues ne s'apparient pas et ne se séparent pas en mitose. La séparation des homologues se produit en anaphase I de la méiose.</p>` } }
      ] }
    ]
  });
})(window.BIOLAB);
