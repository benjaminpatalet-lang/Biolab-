/* BIOLAB — Chapitre 3 (partie 2) : notion de mutation.
   Définitions, types et conséquences : cours du professeur (chap. III, §6). Exemples d'insertion et de non-sens refaits et vérifiés. */
(function (B) {
  'use strict';
  B.cours.register('mutations', {
    next: 'labo',
    intro: `Une cellule recopie son ADN avec une extrême précision, mais pas à la perfection. Une modification de l'ADN s'appelle une <b>mutation</b>. Selon sa nature et sa position, elle peut ne rien changer à la protéine, la changer légèrement, ou la détruire. Après ce cours, passe au laboratoire pour provoquer toi-même chaque type de mutation.`,
    sections: [
      { title: `Qu'est-ce qu'une mutation ?`, short: `Définition`, topic: `Types de mutations`, blocks: [
        { p: `<b>Intuition.</b> Imagine une phrase copiée à la main : une lettre qui change, un mot oublié, deux lettres inversées. Selon l'erreur, la phrase reste compréhensible… ou pas.` },
        { p: `La <b>mutation</b> est toute modification héréditaire du matériel génétique (l'ADN). Elle se fait par altération de la séquence d'un fragment d'ADN, allant de la modification d'une seule paire de nucléotides au réarrangement ou à la perte d'un morceau de chromosome.` },
        { p: `Lorsqu'elle concerne une seule paire de nucléotides, on parle de <b>mutation génique ponctuelle</b>. Il en existe plusieurs types.` },
        { key: `Mutation génique ponctuelle = modification d'une seule paire de nucléotides.` },
        { check: { q: `Une mutation génique ponctuelle concerne :`, o: [`Un chromosome entier`, `Une seule paire de nucléotides`, `Une protéine`, `Une cellule`], a: 1, why: `Ponctuelle : une seule paire de nucléotides est modifiée.` } }
      ] },

      { title: `Les quatre types de mutations`, short: `Quatre types`, topic: `Types de mutations`, blocks: [
        { p: `On part de l'ARNm normal <b>AUG – CUC – CCC – GCA</b>, qui donne <b>Met – Leu – Pro – Ala</b>.` },
        { table: { cap: `Types de mutations (exemple du cours : gène normal AUG-CUC-CCC-GCA)`, head: [`Type`, `Ce qui change`, `ARNm muté`, `Protéine`], rows: [
          [`Substitution`, `Une base est remplacée par une autre (CCC → CCG)`, `AUG-CUC-CCG-GCA`, `Met-Leu-Pro-Ala (identique)`],
          [`Inversion`, `Des bases sont retournées (AUG → GUA)`, `GUA-CUC-CCC-GCA`, `Val-Leu-Pro-Ala`],
          [`Insertion`, `Une base est ajoutée (un G après AUG)`, `AUG-GCU-CCC-CGC-A…`, `Met-Ala-Pro-Arg…`],
          [`Délétion`, `Une base est perdue (un C de CCC)`, `AUG-CUC-CCG-CA…`, `Met-Leu-Pro…`] ] } },
        { p: `<i>Note.</i> Pour l'insertion, j'ai refait l'exemple avec un calcul vérifié : AUG<b>G</b>CUCCCCGCA se lit AUG – GCU – CCC – CGC – A. Les codons après l'insertion sont tous décalés.` },
        { math: `Pense à une suite de mots de 3 lettres. Remplacer une lettre ne change qu'un mot. Ajouter ou retirer une lettre décale <b>tous les mots suivants</b>, comme si tu décalais un indice dans une suite : u(n) devient u(n+1).` },
        { warn: `Une inversion n'est pas une substitution : ici on <b>retourne</b> un segment (AUG devient GUA), on ne remplace pas une base par une autre indépendamment.` },
        { check: { q: `AUG devient GUA. De quel type de mutation s'agit-il ?`, o: [`Substitution`, `Inversion`, `Insertion`, `Délétion`], a: 1, why: `Les bases du triplet sont retournées : c'est une inversion. Ici, Met devient Val.` } },
        { check: { q: `Quel type de mutation modifie le nombre de nucléotides ?`, o: [`Substitution`, `Inversion`, `Insertion et délétion`, `Aucune`], a: 2, why: `L'insertion ajoute et la délétion retire des nucléotides. Substitution et inversion gardent la longueur.` } }
      ] },

      { title: `Les conséquences sur le polypeptide`, short: `Conséquences`, topic: `Types de mutations`, blocks: [
        { p: `Les mutations géniques ponctuelles peuvent avoir plusieurs conséquences au niveau du polypeptide :` },
        { ul: [`Si le codon muté code pour le <b>même acide aminé</b> (à cause de la redondance du code génétique), la chaîne polypeptidique ne change pas : c'est une mutation <b>silencieuse</b> (exemple : une substitution).`, `Si le codon muté code pour un <b>autre acide aminé</b>, la chaîne polypeptidique change : c'est une mutation <b>faux-sens</b> (exemple : une inversion). Deux cas se présentent : si la <b>fonction</b> du polypeptide ne change pas, on parle de faux-sens <b>conservatrice</b> ; si la fonction change, de faux-sens <b>non conservatrice</b>.`, `Si le codon muté est un <b>codon stop</b>, il y a arrêt prématuré de la synthèse de la chaîne polypeptidique : c'est une mutation <b>non-sens</b>.`] },
        { p: `Les mutations silencieuses et les mutations faux-sens conservatrices sont qualifiées de <b>mutations neutres</b>, car elles ne modifient pas la fonction biologique du polypeptide synthétisé.` },
        { p: `L'insertion et la délétion sont qualifiées de mutations <b>décalantes</b>, puisqu'elles décalent le cadre de lecture par les ribosomes.` },
        { table: { cap: `Classer une mutation`, head: [`Conséquence`, `Protéine`, `Exemple`], rows: [
          [`Silencieuse`, `Identique`, `CCC → CCG : Pro → Pro`],
          [`Faux-sens conservatrice`, `1 acide aminé change, fonction conservée`, `CUC → AUC : Leu → Ile (deux acides aminés apolaires)`],
          [`Faux-sens non conservatrice`, `1 acide aminé change, fonction modifiée`, `GAG → GUG : Glu → Val (cas de la drépanocytose, hors cours)`],
          [`Non-sens`, `Raccourcie`, `UAU → UAA : Tyr → Stop`],
          [`Décalante`, `Très modifiée après la mutation`, `Insertion ou délétion d'un nombre de bases non multiple de 3`] ] } },
        { key: [`Silencieuse = même acide aminé. Faux-sens = autre acide aminé. Non-sens = codon stop.`, `Neutre = silencieuse ou faux-sens conservatrice.`, `Insertion et délétion = mutations décalantes.`] },
        { p: `<i>Pour aller plus loin (hors cours).</i> Une insertion ou délétion de <b>3</b> nucléotides (ou d'un multiple de 3) ne décale pas le cadre de lecture : un ou plusieurs acides aminés sont ajoutés ou perdus, mais le reste de la protéine est conservé. Dans le laboratoire, ce cas s'appelle « en phase ». De même, le laboratoire te donne une indication « probablement conservatrice » selon la famille chimique des acides aminés : c'est une aide, pas une règle du cours.` },
        { warn: `Une mutation silencieuse <b>est quand même une mutation</b> : l'ADN a changé, mais pas la protéine.` },
        { check: { q: `Un codon CCC devient CCG. Pro reste Pro. Cette mutation est :`, o: [`Non-sens`, `Faux-sens`, `Silencieuse`, `Décalante`], a: 2, why: `Le même acide aminé est codé grâce à la redondance du code : mutation silencieuse.` } },
        { check: { q: `Un codon UAU (Tyr) devient UAA. Cette mutation est :`, o: [`Silencieuse`, `Faux-sens`, `Non-sens`, `Décalante`], a: 2, why: `UAA est un codon stop : la synthèse s'arrête prématurément, c'est une mutation non-sens.` } },
        { check: { q: `Une délétion d'une seule base est dite :`, o: [`Silencieuse`, `Neutre`, `Décalante`, `Faux-sens conservatrice`], a: 2, why: `Elle décale le cadre de lecture du ribosome : mutation décalante.` } }
      ] },

      { title: `À retenir pour l'examen`, short: `À retenir`, topic: `Types de mutations`, blocks: [
        { key: [`Mutation = modification héréditaire de l'ADN ; ponctuelle si une seule paire de nucléotides.`, `Quatre types : substitution, inversion, insertion, délétion.`, `Conséquences : silencieuse, faux-sens (conservatrice ou non), non-sens.`, `Neutres : silencieuses et faux-sens conservatrices.`, `Décalantes : insertion et délétion.`] },
        { p: `<b>Méthode devant un exercice de mutation :</b>` },
        { ol: [`Écris l'ARNm normal et la protéine normale.`, `Écris l'ARNm muté (ou la séquence d'ADN mutée) et sa protéine.`, `Compare codon par codon.`, `Nomme le type (substitution, inversion, insertion, délétion) puis la conséquence (silencieuse, faux-sens, non-sens, décalante).`] },
        { p: `<b>Erreurs fréquentes</b>` },
        { ul: [`Confondre « type » (comment l'ADN change) et « conséquence » (ce que devient la protéine).`, `Oublier de lire jusqu'au codon stop.`, `Dire qu'une mutation silencieuse n'est pas une mutation.`, `Traduire le codon stop comme un acide aminé.`] }
      ] },

      { title: `Exercices corrigés`, short: `Exercices`, topic: `Types de mutations`, blocks: [
        { ex: { q: `<b>Exercice 1.</b> ARNm normal : <b>AUG CUC CCC GCA UAA</b>. ARNm muté : <b>AUG CUC CCG GCA UAA</b>. Nomme la mutation et sa conséquence.`,
          answer: `<ol><li>Protéine normale : Met – Leu – Pro – Ala.</li><li>Protéine mutée : Met – Leu – Pro – Ala (CCG code encore Pro).</li><li>Une base est remplacée (C→G) : <b>substitution</b> ; la protéine est identique : mutation <b>silencieuse</b>, donc neutre.</li></ol>` } },
        { ex: { q: `<b>Exercice 2.</b> ARNm normal : <b>AUG CUC CCC GCA UAA</b>. On supprime un C de CCC dans l'ARNm : l'ARNm muté est <b>AUG CUC CCG CAU AA</b>. Nomme la mutation, donne la protéine, justifie.`,
          answer: `<ol><li>Une base est perdue : <b>délétion</b>.</li><li>Nouveaux codons : AUG, CUC, CCG, CAU, AA… → Met – Leu – Pro – His…</li><li>Le nombre de bases perdues (1) n'est pas un multiple de 3 : le cadre de lecture est décalé, c'est une mutation <b>décalante</b>. Tous les codons après la délétion sont modifiés.</li></ol>` } },
        { ex: { q: `<b>Exercice 3.</b> Dans un gène, le codon UAU (Tyr) devient UAA. Donne la conséquence sur la protéine.`,
          answer: `<ol><li>UAA est un codon stop.</li><li>La traduction s'arrête à ce codon : la protéine est raccourcie.</li><li>C'est une mutation <b>non-sens</b>. Les acides aminés situés après ne sont pas synthétisés.</li></ol>` } },
        { ex: { q: `<b>Exercice 4 (niveau examen).</b> Un gène normal donne Met – Leu – Pro – Ala. Trois individus ont : (A) Met – Leu – Pro – Ala ; (B) Met – Ile – Pro – Ala ; (C) Met – Leu. Nomme la mutation de chaque individu et dis si elle est neutre.`,
          answer: `<ol><li><b>A</b> : protéine identique → silencieuse, neutre.</li><li><b>B</b> : un acide aminé change (Leu → Ile) → faux-sens. Leu et Ile ont des propriétés voisines : probablement conservatrice, donc neutre. Seule l'étude de la fonction permettrait de le confirmer.</li><li><b>C</b> : la protéine est raccourcie → non-sens. Elle n'est pas neutre : la fonction est probablement perdue.</li></ol>` } }
      ] }
    ]
  });
})(window.BIOLAB);
