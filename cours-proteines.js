/* BIOLAB — Chapitre 3 (partie 1) : expression de l'information génétique, de l'ADN à la protéine.
   Plan, définitions et vocabulaire : cours du professeur (chap. III). Compléments signalés « hors cours ». */
(function (B) {
  'use strict';
  B.cours.register('proteines', {
    next: 'trans',
    intro: `L'information génétique est enfermée dans le noyau. Elle s'exprime par la <b>synthèse des protéines</b>, en deux grandes étapes : la <b>transcription</b> et la <b>traduction</b>. Les protéines sont indispensables : anticorps, hormones, nombreuses enzymes. Dans ce chapitre, tu apprends à passer de l'ADN à la protéine, étape par étape. Les mutations sont traitées dans le module suivant.`,
    sections: [
      { title: `Vue d'ensemble : de l'ADN à la protéine`, short: `Vue d'ensemble`, topic: `Transcription`, blocks: [
        { p: `<b>Intuition.</b> L'ADN est un grand livre de recettes gardé dans la bibliothèque (le noyau). On ne sort jamais le livre : on <b>recopie</b> une recette sur une feuille volante, l'ARN messager. La feuille part en cuisine (le cytoplasme), où les ribosomes la lisent et fabriquent le plat, la protéine.` },
        { p: `On dit que <b>l'ADN fait l'ARN par la transcription</b>, et que <b>l'ARN fait la protéine par la traduction</b>.` },
        { table: { head: [`Étape`, `Lieu`, `De quoi à quoi ?`, `Acteurs`], rows: [
          [`Transcription`, `Noyau`, `ADN → ARNm`, `ARN polymérase`],
          [`Traduction`, `Cytoplasme (ribosomes)`, `ARNm → protéine`, `Ribosome, ARNt, ARNt synthétase`] ] } },
        { check: { q: `Où se déroule la transcription chez une cellule eucaryote ?`, o: [`Dans le cytoplasme`, `Dans le noyau`, `Dans le ribosome`, `Dans le lysosome`], a: 1,
          why: `La transcription se déroule dans le noyau, où se trouve l'ADN. La traduction se fait ensuite dans le cytoplasme.` } }
      ] },

      { title: `La transcription`, short: `Transcription`, topic: `Transcription`, blocks: [
        { p: `La transcription de l'ADN est réalisée par une enzyme, l'<b>ARN polymérase</b>. Elle permet l'écartement des deux brins d'ADN et la fixation des nucléotides libres complémentaires de ceux du brin à transcrire.` },
        { p: `Elle se déroule dans le noyau et se fait par l'<b>ouverture de la double chaîne</b> de l'ADN (par rupture des liaisons hydrogène unissant les bases azotées) sous l'action de l'ARN polymérase.` },
        { p: `Au contact de l'un des brins, appelé <b>brin transcrit</b>, il se forme par complémentarité des bases une petite molécule d'ARN qualifiée de <b>messager</b> (ARNm). L'ARNm franchit l'enveloppe nucléaire au niveau de l'un des pores et passe dans le cytoplasme, où une chaîne de ribosomes se charge de lire le message.` },
        { key: `La transcription est la synthèse d'ARN à partir du brin transcrit de l'ADN.` },
        { p: `<b>Remarque sur l'ARNr.</b> Un ribosome est un granule de 20 à 30 nm, constitué de l'assemblage d'ARN particuliers appelés ARN ribosomaux et de multiples protéines. L'ARNr est lui aussi transcrit dans le noyau, mais dans un site spécial : le <b>nucléole</b>.` },
        { table: { cap: `Complémentarité lors de la transcription`, head: [`Base du brin transcrit (ADN)`, `Base de l'ARNm`], rows: [[`A`, `U`], [`T`, `A`], [`G`, `C`], [`C`, `G`]] } },
        { p: `<b>Méthode pour les exercices</b> (cours) :` },
        { ul: [`Si l'on dispose du <b>brin transcrit</b> (BT), on cherche directement l'ARNm par complémentarité des bases, puis on traduit avec le code génétique.`, `Si l'on dispose du <b>brin non transcrit</b> (BNT), il faut en principe chercher d'abord le BT par complémentarité, puis transcrire l'ARNm à partir de ce brin.`, `Raccourci : on peut obtenir directement l'ARNm à partir du BNT en remplaçant tous les T par des U.`] },
        { math: `Écrire le complément, c'est appliquer une fonction f telle que f(A) = T, f(T) = A, f(G) = C, f(C) = G. Cette fonction est une involution : f(f(x)) = x. Appliquée deux fois, elle redonne le brin de départ. C'est pour cela que BNT → BT → ARNm revient à « BNT avec T→U ».` },
        { p: `<b>Vocabulaire scientifique standard.</b> Le brin <b>non transcrit</b> a la même séquence que l'ARNm (avec T à la place de U) : on l'appelle <b>brin codant</b> ou <b>brin sens</b>. Le brin <b>transcrit</b>, lu par l'ARN polymérase, est le <b>brin matrice</b> (ou brin antisens). Pour éviter toute confusion, dis toujours « brin transcrit » et « brin non transcrit ».` },
        { p: `<i>Attention (hors cours).</i> Ton cahier emploie « chaîne sens » pour désigner le brin transcrit : c'est l'inverse de l'usage des livres et des sujets d'examen. Si un énoncé parle de brin « sens » ou « codant », il s'agit du brin non transcrit, de même séquence que l'ARNm.` },
        { warn: [`L'ARNm est copié sur le brin <b>transcrit</b>, il est donc complémentaire de lui, pas identique.`, `Il n'y a pas de T dans l'ARN : l'uracile (U) prend sa place.`] },
        { check: { q: `Le brin transcrit d'un gène s'écrit TAC GGT. Quel est l'ARNm ?`, o: [`AUG CCA`, `ATG CCA`, `UAC GGU`, `AUG GGU`], a: 0,
          why: `T→A, A→U, C→G puis G→C, G→C, T→A : AUG CCA. Pas de T dans l'ARN, et l'ARNm est complémentaire du brin transcrit.` } },
        { check: { q: `Tu as le brin non transcrit ATG CCA. Quel est l'ARNm le plus rapidement ?`, o: [`UAC GGU`, `AUG CCA`, `TAC GGT`, `ATG CCA`], a: 1,
          why: `Raccourci : on remplace les T par des U dans le brin non transcrit : AUG CCA.` } }
      ] },

      { title: `Le code génétique`, short: `Code génétique`, topic: `Code génétique`, blocks: [
        { p: `On appelle <b>code génétique</b> le système de correspondances entre la séquence des nucléotides de l'ADN (gène : portion chromosomique qui commande un caractère héréditaire) et la séquence d'acides aminés de la protéine.` },
        { p: `À un triplet de nucléotides appelé <b>codon</b> correspond un acide aminé bien déterminé. En lisant codon par codon le message nucléique porté par l'ARNm, les ribosomes assemblent dans l'ordre voulu les acides aminés correspondants et synthétisent ainsi une chaîne polypeptidique conforme au message reçu.` },
        { p: `<b>Exemples.</b> CCC code pour la proline (Pro). AAA code pour la lysine (Lys).` },
        { p: `<b>Trois codons ne codent aucun acide aminé.</b> Ce sont les codons non-sens ou codons <b>stop</b>, qui marquent la fin du message : <b>UAA, UAG, UGA</b>. Le codon <b>AUG</b> (méthionine) est le codon d'initiation.` },
        { table: { cap: `Code génétique (ARNm) — un extrait à connaître, la table complète est dans le labo`, head: [`Codon`, `Acide aminé`, `Codon`, `Acide aminé`], rows: [
          [`AUG`, `Met (initiation)`, `UAA`, `Stop`],
          [`CCC`, `Pro`, `UAG`, `Stop`],
          [`AAA`, `Lys`, `UGA`, `Stop`],
          [`GCA`, `Ala`, `CUC`, `Leu`],
          [`GGU`, `Gly`, `UGG`, `Trp`] ] } },
        { p: `<b>Caractéristiques du code génétique</b> (cours) :` },
        { ul: [`<b>Redondant</b> (ou dégénéré) : plusieurs codons peuvent coder pour un seul acide aminé.`, `<b>Universel</b> : un codon correspond au même acide aminé chez tous les êtres vivants, à l'exception de la paramécie (unicellulaire), chez qui un codon stop code la glutamine.`, `<b>Non chevauchant</b> : sur la longueur de l'ARNm, un même nucléotide ne peut pas appartenir à deux codons voisins.`, `<b>Non ponctué</b> : chaque nucléotide de la chaîne appartient obligatoirement à un codon.`] },
        { math: `Il y a 4³ = 64 codons possibles pour seulement 20 acides aminés (+ stop). Une fonction qui envoie 64 éléments vers 21 ne peut pas être injective : c'est la redondance. En revanche, chaque codon a une seule image : le code est bien une fonction codon → acide aminé, mais pas une bijection.` },
        { warn: `<b>Redondant</b> ne veut pas dire « ambigu ». Un codon donne toujours le même acide aminé ; c'est un acide aminé qui peut avoir plusieurs codons.` },
        { check: { q: `Quel codon marque le début de la traduction ?`, o: [`UAA`, `AUG`, `CCC`, `UGA`], a: 1, why: `AUG est le codon initiateur et code la méthionine. UAA, UAG et UGA sont des codons stop.` } },
        { check: { q: `Pourquoi dit-on que le code génétique est redondant ?`, o: [`Parce qu'un codon code plusieurs acides aminés`, `Parce qu'un acide aminé peut être codé par plusieurs codons`, `Parce qu'il est le même chez tous`, `Parce que les codons se chevauchent`], a: 1,
          why: `Redondance (dégénérescence) : plusieurs codons pour un même acide aminé. L'inverse n'existe pas.` } },
        { check: { q: `Quels codons sont des codons stop ?`, o: [`AUG, UAA, UGA`, `UAA, UAG, UGA`, `CCC, AAA, UAG`, `AUG, UAG, UGG`], a: 1, why: `Les trois codons stop sont UAA, UAG et UGA.` } }
      ] },

      { title: `La traduction : initiation`, short: `Initiation`, topic: `Traduction`, blocks: [
        { p: `La <b>traduction</b> est la lecture du message porté par l'ARNm. Elle comporte trois étapes : l'<b>initiation</b>, l'<b>élongation</b> et la <b>terminaison</b>.` },
        { p: `<b>Initiation.</b> Elle est caractérisée par la fixation d'un ribosome sur le triplet de l'ARNm qui est toujours la méthionine, le codon initiateur (AUG). Cette fixation est assurée par une enzyme appelée <b>ARNt synthétase</b>.` },
        { p: `Le complexe <b>ARNt – méthionine</b> va s'associer, par l'intermédiaire de son <b>anticodon (UAC)</b>, au codon complémentaire (AUG) sur le côté peptidique du ribosome. L'énergie nécessaire est fournie par l'<b>ATP</b> (acide adénosine triphosphate).` },
        { p: `<b>Le ribosome.</b> Il est formé d'une <b>petite sous-unité</b> et d'une <b>grande sous-unité</b>. La grande sous-unité porte deux sites : le <b>site P</b> (peptidique) et le <b>site A</b> (amino-acyle).` },
        { p: `<b>Codon et anticodon.</b> Le codon est un triplet de nucléotides successifs de l'<b>ARNm</b>. L'anticodon est un triplet de nucléotides successifs de l'<b>ARNt</b>, complémentaire du codon.` },
        { table: { head: [`Codon de l'ARNm`, `Anticodon de l'ARNt`], rows: [[`AUG`, `UAC`], [`GCA`, `CGU`], [`CCC`, `GGG`], [`UAA`, `(aucun ARNt : codon stop)`]] } },
        { warn: `Le codon appartient à l'<b>ARNm</b>, l'anticodon à l'<b>ARNt</b>. Ne les inverse pas.` },
        { check: { q: `Quel est l'anticodon de l'ARNt qui apporte la méthionine ?`, o: [`AUG`, `UAC`, `TAC`, `CAU`], a: 1,
          why: `Le codon AUG est complémentaire de l'anticodon UAC (A↔U, U↔A, G↔C).` } }
      ] },

      { title: `Élongation et terminaison`, short: `Élongation, fin`, topic: `Traduction`, blocks: [
        { p: `<b>Élongation.</b> Sous l'action de l'ARNt synthétase, un autre ARNt fixe un acide aminé (aa₂). Le complexe ARNt–aa₂ vient se placer sur le site amino-acyle (A) libre.` },
        { p: `Sous l'action d'une enzyme synthétase, il s'établit une <b>liaison peptidique</b> entre le groupement COOH de la méthionine et le groupement amine (NH₂) du second acide aminé. La liaison unissant l'ARNt et la méthionine se rompt et le ribosome <b>glisse d'un codon</b> sur l'ARNm, libérant l'ARNt dans le cytoplasme.` },
        { p: `L'ARNt–aa₂ occupe alors le site P et libère ainsi le site A. Celui-ci est désormais prêt à recevoir un autre ARNt portant le 3ᵉ acide aminé, et ainsi de suite.` },
        { p: `<b>Terminaison.</b> Elle est provoquée par l'arrivée du ribosome sur un <b>codon stop</b> (UAA, UAG, UGA), pour lequel il n'existe pas d'acide aminé correspondant. Le polypeptide formé est libéré et les deux sous-unités du ribosome se séparent.` },
        { table: { cap: `Les trois étapes de la traduction`, head: [`Étape`, `Ce qui se passe`], rows: [
          [`Initiation`, `Le ribosome se fixe sur AUG ; l'ARNt–Met se place par son anticodon UAC`],
          [`Élongation`, `Un ARNt–aa se place en A ; liaison peptidique ; le ribosome glisse d'un codon ; l'ARNt libre part`],
          [`Terminaison`, `Codon stop : le polypeptide est libéré, les sous-unités se séparent`] ] } },
        { key: [`Liaison peptidique : entre le COOH d'un acide aminé et le NH₂ du suivant.`, `Le ribosome avance d'un codon à chaque fois.`, `Un codon stop ne correspond à aucun acide aminé.`] },
        { p: `<b>L'ARNt.</b> C'est une molécule en croix dont chaque bras a un rôle défini : le premier porte le site de liaison qui l'unit avec un acide aminé déterminé ; le deuxième fixe l'enzyme qui active cet acide aminé ; le troisième porte l'<b>anticodon</b>, capable de s'unir au codon de l'ARNm correspondant à l'acide aminé suspecté ; le quatrième fixe le ribosome. L'ARNt assure le transport des acides aminés pendant la synthèse de protéines.` },
        { warn: `C'est l'ARNt <b>libre</b> qui quitte le ribosome, pas le polypeptide : la chaîne reste jusqu'au codon stop.` },
        { check: { q: `Quelle liaison unit deux acides aminés successifs ?`, o: [`Hydrogène`, `Peptidique`, `Phosphodiester`, `Ionique`], a: 1, why: `La liaison peptidique relie le COOH d'un acide aminé au NH₂ du suivant.` } },
        { check: { q: `Qu'est-ce qui provoque la terminaison de la traduction ?`, o: [`L'arrivée sur un codon stop`, `L'épuisement de l'ATP`, `L'arrivée sur AUG`, `La fin du noyau`], a: 0, why: `Quand le ribosome arrive sur un codon stop (UAA, UAG, UGA), le polypeptide est libéré et les sous-unités se séparent.` } }
      ] },

      { title: `Destinée des protéines et cas des procaryotes`, short: `Destinée, procaryotes`, topic: `Traduction`, blocks: [
        { p: `<b>Destinée des protéines synthétisées.</b> Les protéines synthétisées dans les ribosomes sont transférées dans les cavités du réticulum endoplasmique. Certaines sont utilisées sur place. D'autres transitent dans l'appareil de Golgi, lieu de concentration ou de maturation, pour enfin atteindre les vésicules (émises par les saccules golgiens), lieu d'emballage, d'exportation hors de la cellule.` },
        { table: { head: [`Étape`, `Organite`], rows: [[`Transcription`, `Noyau`], [`Traduction`, `Ribosomes (ergastoplasme)`], [`Maturation`, `RE puis appareil de Golgi`], [`Exportation`, `Vésicules → membrane plasmique`]] } },
        { p: `<b>Traduction chez les procaryotes.</b> Chez les procaryotes, l'ADN baigne dans le cytoplasme à cause de l'absence de membrane nucléaire. Avant que la transcription de l'ADN en ARNm ne s'achève, la traduction peut déjà commencer sur les premiers codons déjà transcrits. Chez les eucaryotes, l'ARNm transcrit sort du noyau vers le cytoplasme, et c'est alors que la traduction peut commencer.` },
        { table: { head: [``, `Procaryote`, `Eucaryote`], rows: [
          [`Lieu de la transcription`, `Cytoplasme`, `Noyau`],
          [`Traduction`, `Peut commencer avant la fin de la transcription`, `Après la sortie de l'ARNm du noyau`] ] } },
        { p: `<b>Remarques du cours.</b> La biosynthèse des protéines est un phénomène complexe, <b>rapide</b> (assemblage de 350 acides aminés par minute) et <b>amplifié</b> (la même zone de l'ADN peut être transcrite plusieurs fois). L'ADN est le support de l'IG parce qu'il comporte, dans son architecture moléculaire, l'information qui commande la synthèse des protéines.` },
        { check: { q: `Pourquoi la traduction peut-elle commencer avant la fin de la transcription chez les procaryotes ?`, o: [`Parce qu'ils ont plus de ribosomes`, `Parce qu'il n'y a pas de membrane nucléaire`, `Parce que leur ADN est plus court`, `Parce qu'ils n'ont pas d'ARNm`], a: 1,
          why: `L'ADN baigne dans le cytoplasme faute de membrane nucléaire : les ribosomes accèdent à l'ARNm en cours de fabrication.` } }
      ] },

      { title: `À retenir pour l'examen`, short: `À retenir`, topic: `Traduction`, blocks: [
        { key: [`Transcription : noyau, ARN polymérase, brin transcrit → ARNm (A→U, T→A, G→C, C→G).`, `Code génétique : codon = triplet de l'ARNm ; redondant, universel (sauf la paramécie), non chevauchant, non ponctué.`, `Codon initiateur AUG (Met) ; codons stop UAA, UAG, UGA.`, `Traduction : initiation, élongation (sites A et P, liaison peptidique), terminaison.`, `Anticodon de l'ARNt complémentaire du codon.`, `Chez les procaryotes, traduction et transcription peuvent se chevaucher dans le temps.`] },
        { p: `<b>Erreurs fréquentes</b>` },
        { ul: [`Écrire T dans l'ARNm.`, `Confondre codon (ARNm) et anticodon (ARNt).`, `Oublier que la lecture s'arrête au codon stop : les codons suivants ne sont pas traduits.`, `Écrire un schéma de traduction sans les sites A et P.`, `Dire que le code est « universel » sans citer l'exception du cours.`] }
      ] },

      { title: `Exercices corrigés`, short: `Exercices`, topic: `Traduction`, blocks: [
        { ex: { q: `<b>Exercice 1.</b> Un brin transcrit s'écrit <b>TAC GGT CCA ATT</b>. Donne l'ARNm, les anticodons des ARNt et la chaîne polypeptidique.`,
          answer: `<ol><li><b>ARNm</b> : T→A, A→U, C→G, … : <b>AUG CCA GGU UAA</b>.</li><li><b>Anticodons</b> (complémentaires des codons) : UAC, GGU, CCA ; le dernier codon UAA est un codon stop, il n'a pas d'ARNt.</li><li><b>Protéine</b> : AUG = Met, CCA = Pro, GGU = Gly, UAA = stop → <b>Met – Pro – Gly</b>.</li></ol><p>Piège : ne traduis jamais le codon stop.</p>` } },
        { ex: { q: `<b>Exercice 2.</b> L'ARNm d'un gène est <b>AUG CUC CCC GCA UAA</b>. Donne le brin transcrit, le brin non transcrit et la protéine.`,
          answer: `<ol><li><b>Brin transcrit</b> (complémentaire de l'ARNm) : A→T, U→A, G→C, … : <b>TAC GAG GGG CGT ATT</b>.</li><li><b>Brin non transcrit</b> (complémentaire du BT, soit l'ARNm avec U→T) : <b>ATG CTC CCC GCA TAA</b>.</li><li><b>Protéine</b> : Met – Leu – Pro – Ala (puis stop).</li></ol>` } },
        { ex: { q: `<b>Exercice 3.</b> L'ARNm est <b>AUG AAA UGA GCC</b>. Quelle est la protéine ? Que devient le codon GCC ?`,
          answer: `<ol><li>AUG = Met, AAA = Lys, UGA = stop. La protéine est <b>Met – Lys</b>.</li><li>Le codon GCC (Ala) vient après le codon stop : il <b>n'est pas traduit</b>, puisque la traduction s'arrête au stop.</li></ol>` } },
        { ex: { q: `<b>Exercice 4 (niveau examen).</b> Décris la traduction de l'ARNm <b>AUG GCA UAA</b>, en précisant le rôle des sites A et P.`,
          answer: `<ol><li><b>Initiation</b> : le ribosome se fixe sur AUG ; l'ARNt–Met (anticodon UAC) se place sur le site P.</li><li><b>Élongation</b> : l'ARNt–Ala (anticodon CGU) arrive sur le site A. Une liaison peptidique se forme entre Met et Ala. Le ribosome glisse d'un codon, l'ARNt de la Met est libéré. L'ARNt–Ala occupe le site P, le site A est libre.</li><li><b>Terminaison</b> : UAA est un codon stop, il n'y a pas d'ARNt correspondant. Le dipeptide <b>Met – Ala</b> est libéré et les deux sous-unités du ribosome se séparent.</li></ol>` } },
        { ex: { q: `<b>Exercice 5.</b> Compare la transcription et la traduction (lieu, matrice, produit, enzyme ou acteurs).`,
          answer: `<p>Transcription : noyau ; matrice = brin transcrit de l'ADN ; produit = ARNm ; ARN polymérase. Traduction : cytoplasme (ribosomes) ; matrice = ARNm ; produit = chaîne polypeptidique ; ribosome, ARNt, ARNt synthétase.</p>` } }
      ] }
    ]
  });
})(window.BIOLAB);
