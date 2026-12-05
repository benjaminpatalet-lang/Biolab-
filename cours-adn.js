/* BIOLAB — Chapitre 2 : localisation et nature de l'information génétique (support et structure de l'ADN).
   Plan et définitions : cours du professeur (chap. II). Compléments signalés « hors cours ». */
(function (B) {
  'use strict';
  B.cours.register('adn', {
    next: 'experiences',
    intro: `Un enfant a les yeux de sa mère et les cheveux de son père. Ces caractères se transmettent d'une génération à l'autre : il existe donc dans chaque être vivant une information biologique transmissible, l'<b>information génétique</b> (IG). Dans ce chapitre, tu vas voir <b>où</b> elle se trouve, puis <b>de quoi</b> elle est faite. Tu pourras refaire les expériences dans l'onglet « Expériences » et t'entraîner sur des séquences dans l'onglet « Séquences ».`,
    sections: [
      { title: `Où se trouve l'information génétique ?`, short: `Localisation`, topic: `Localisation de l'IG`, blocks: [
        { p: `<b>Intuition.</b> Si tu coupes une recette en deux, seule la moitié qui contient la page des ingrédients permet de refaire le gâteau. Pour une cellule, on peut faire la même chose : on la coupe et on regarde quelle partie survit.` },
        { p: `<b>Expérience 1 : l'amibe sectionnée.</b> Une amibe est sectionnée en deux parties. L'une contient le noyau cellulaire (<b>nucléée</b>), l'autre est sans noyau (<b>anucléée</b>). La partie anucléée dégénère et meurt, tandis que la partie nucléée redevient une amibe entière.` },
        { p: `<b>Conclusion.</b> Cela suppose l'existence d'une information au sens du noyau, qui a permis la régénération de la partie sectionnée de l'amibe. L'information génétique est donc localisée dans le <b>noyau</b>.` },
        { key: `L'information génétique est localisée dans le noyau de la cellule.` },
        { check: { q: `Dans l'expérience de l'amibe, quelle partie régénère une amibe entière ?`, o: [`La partie anucléée`, `La partie nucléée`, `Les deux`, `Aucune`], a: 1,
          why: `La partie nucléée contient le noyau, donc l'information génétique : elle régénère l'amibe. La partie anucléée dégénère et meurt.` } }
      ] },

      { title: `Qui porte l'information : l'expérience de Griffith`, short: `Griffith 1928`, topic: `Localisation de l'IG`, blocks: [
        { p: `<b>Expérience 2.</b> En 1928, Griffith réalise des expériences sur deux souches de bactéries : la souche <b>R</b> (non virulente) et la souche <b>S</b> (virulente). Il injecte des souris.` },
        { table: { cap: `Les quatre injections de Griffith`, head: [`Injection`, `Résultat`, `On en déduit`], rows: [
          [`Bactéries R vivantes`, `Souris indemnes`, `R n'est pas virulente`],
          [`Bactéries S vivantes`, `Souris mortes de pneumonie (infection pulmonaire)`, `S est virulente`],
          [`Bactéries S tuées`, `Souris indemnes`, `S tuées ne sont pas dangereuses seules`],
          [`Mélange S tuées + R vivantes`, `Souris mortes de pneumonie ; bactéries S dans leur sang`, `Les R ont été transformées en S`] ] } },
        { p: `<b>Conclusion.</b> La première expérience montre que les bactéries R ne sont pas virulentes. La deuxième montre que les S le sont. La troisième montre que les S tuées ne tuent pas. Dans la quatrième, des bactéries R sont devenues S : une substance des S tuées les a transformées. De ces expériences, on déduit que la substance à l'origine de la transformation des bactéries R en S est l'<b>ADN</b>.` },
        { math: `C'est un raisonnement par élimination, comme en maths : on teste les cas un par un (R seule, S seule, S tuée seule), puis on teste la combinaison. Seule la combinaison produit l'effet, donc l'effet vient de ce qui passe de S à R.` },
        { warn: `Les bactéries S tuées <b>seules</b> ne rendent pas malade. Il faut le mélange avec les R vivantes pour voir la transformation.` },
        { p: `<i>Pour aller plus loin (hors cours).</i> Griffith a observé la transformation. C'est ensuite Avery et ses collègues (1944) qui ont montré expérimentalement que la substance transformante est bien l'ADN.` },
        { check: { q: `Que trouve-t-on dans le sang des souris mortes après injection du mélange S tuées + R vivantes ?`, o: [`Des bactéries R seulement`, `Des bactéries de souche S`, `Aucune bactérie`, `Des virus`], a: 1,
          why: `On y trouve des bactéries S : les bactéries R ont été transformées en S grâce à une substance venue des S tuées.` } }
      ] },

      { title: `L'ADN, support universel de l'IG`, short: `Support`, topic: `Localisation de l'IG`, blocks: [
        { p: `Tous les êtres vivants possèdent des caractères dits <b>héréditaires</b>, contenus dans le noyau de la cellule œuf et transmissibles de génération en génération.` },
        { p: `L'observation microscopique de la cellule œuf (cellule fécondée) ne montre aucun caractère visible. On y voit plutôt des <b>chromosomes</b> (filaments constitutifs de l'ADN) au sein du noyau de la cellule. Cela suppose que l'<b>ADN est le support de l'IG</b>.` },
        { p: `<b>Chez les procaryotes</b> (bactéries), la cellule n'a pas de véritable noyau. L'ADN est en une boucle unique, libre dans le cytoplasme, sans être délimitée par une membrane. C'est chez les <b>eucaryotes</b>, cellules à vrai noyau, que l'ADN est organisé en chromosomes et délimité du cytoplasme par une membrane nucléaire.` },
        { table: { head: [``, `Procaryote (bactérie)`, `Eucaryote`], rows: [
          [`Noyau`, `Pas de véritable noyau`, `Vrai noyau, membrane nucléaire`],
          [`ADN`, `Une boucle unique, libre dans le cytoplasme`, `Organisé en chromosomes, dans le noyau`] ] } },
        { check: { q: `Où se trouve l'ADN d'une bactérie ?`, o: [`Dans un noyau délimité par une membrane`, `En une boucle libre dans le cytoplasme`, `Dans des chromosomes de noyau`, `Dans les mitochondries`], a: 1,
          why: `Les bactéries sont des procaryotes : pas de vrai noyau, l'ADN forme une boucle unique libre dans le cytoplasme.` } }
      ] },

      { title: `La structure de l'ADN`, short: `Structure`, topic: `Structure de l'ADN`, blocks: [
        { p: `<b>Intuition.</b> Imagine une échelle de corde que l'on tord en spirale. Les deux montants sont les chaînes, les barreaux sont les paires de bases.` },
        { p: `Les travaux de <b>Watson et Crick (1953)</b> ont montré que l'architecture de l'ADN est formée de deux chaînes désoxyribonucléiques enroulées en spirale l'une autour de l'autre, avec l'aspect d'une <b>double hélice</b>. On dit que l'ADN est <b>bicaténaire</b>.` },
        { p: `L'ADN est une molécule constituée :` },
        { ul: [`d'un sucre, le <b>désoxyribose</b> (C₅H₁₀O₄) ;`, `d'un acide phosphorique (H₃PO₄) ;`, `de bases azotées : <b>adénine (A), guanine (G), thymine (T), cytosine (C)</b>.`] },
        { p: `L'unité de base de l'ADN est le <b>nucléotide</b>. Il est constitué d'une seule molécule de désoxyribose, d'une seule molécule d'acide phosphorique et d'une base azotée.` },
        { p: `Comme il existe quatre bases, il existe quatre types de nucléotides. L'ADN est un <b>polynucléotide</b> ou <b>polymère de nucléotides</b> : c'est la succession des nucléotides qui aboutit à la macromolécule d'ADN.` },
        { key: [`ADN = double hélice, <b>bicaténaire</b>.`, `Nucléotide = 1 désoxyribose + 1 acide phosphorique + 1 base azotée.`, `4 bases : A, T, G, C → 4 types de nucléotides.`] },
        { warn: `Le nucléotide contient <b>une seule</b> base, un seul sucre, un seul phosphate. Ne confonds pas avec la paire de bases, qui unit deux nucléotides face à face.` },
        { check: { q: `De quoi un nucléotide d'ADN est-il constitué ?`, o: [`Un ribose, un phosphate, une base`, `Un désoxyribose, un acide phosphorique, une base azotée`, `Deux bases et un sucre`, `Un acide aminé et un phosphate`], a: 1,
          why: `Un nucléotide d'ADN = un désoxyribose + un acide phosphorique + une base azotée (A, T, G ou C). Le ribose est le sucre de l'ARN.` } },
        { check: { q: `Que signifie « bicaténaire » ?`, o: [`Une seule chaîne`, `Deux chaînes`, `Quatre chaînes`, `Une chaîne circulaire`], a: 1, why: `Bicaténaire = à deux chaînes (deux brins). L'ARN, lui, est monocaténaire.` } }
      ] },

      { title: `Chargaff, liaisons et complémentarité`, short: `Chargaff, liaisons`, topic: `Structure de l'ADN`, blocks: [
        { p: `En <b>1950, Chargaff</b> a montré que, dans une molécule d'ADN, la quantité d'adénine est égale à la quantité de thymine, tandis que la quantité de cytosine est égale à la quantité de guanine.` },
        { math: `Chargaff dit : A = T et C = G. Donc A + G = T + C. Si une molécule contient 20 % de A, elle contient 20 % de T, et il reste 100 − 40 = 60 % pour C et G, soit 30 % chacune.` },
        { p: `Il existe deux types de liaisons dans la molécule d'ADN :` },
        { ul: [`la <b>liaison chimique covalente</b> : liaison solide qui unit l'acide phosphorique d'un nucléotide et le désoxyribose du nucléotide suivant, par exemple ;`, `la <b>liaison hydrogène</b> (liaison transversale) : plus fragile, elle unit les deux chaînes de l'ADN. Elle s'établit entre les bases des nucléotides placées face à face.`] },
        { p: `Les bases azotées des deux brins sont donc rigoureusement <b>complémentaires</b> deux à deux : A avec T, G avec C.` },
        { table: { head: [`Liaison`, `Où ?`, `Solidité`], rows: [
          [`Covalente`, `Entre nucléotides successifs d'un même brin (phosphate – désoxyribose)`, `Solide`],
          [`Hydrogène`, `Entre bases face à face, d'un brin à l'autre`, `Plus fragile`] ] } },
        { p: `<i>Pour aller plus loin (hors cours).</i> Il y a 2 liaisons hydrogène entre A et T, et 3 entre G et C.` },
        { warn: `Ne confonds pas A = T (égalité des quantités dans la molécule entière) avec A + T = C + G, qui est faux en général.` },
        { check: { q: `Un ADN contient 30 % d'adénine. Quel pourcentage de cytosine ?`, o: [`20 %`, `30 %`, `40 %`, `70 %`], a: 0,
          why: `A = T = 30 %, donc A + T = 60 %. Il reste 40 % pour C + G, soit 20 % de cytosine.` } },
        { check: { q: `Quelle liaison unit les deux brins de l'ADN ?`, o: [`La liaison covalente`, `La liaison hydrogène`, `La liaison peptidique`, `Aucune`], a: 1,
          why: `Les liaisons hydrogène relient les bases complémentaires des deux brins. Les liaisons covalentes unissent les nucléotides d'un même brin.` } }
      ] },

      { title: `L'ARN et la comparaison ADN / ARN`, short: `ARN`, topic: `ADN et ARN`, blocks: [
        { p: `L'acide ribonucléique (<b>ARN</b>) se distingue de l'ADN par plusieurs caractères :` },
        { ul: [`le sucre est le <b>ribose</b> (C₅H₁₀O₅) ;`, `l'<b>uracile</b> (U) remplace la thymine, base azotée de constitution voisine ;`, `l'ARN est une molécule à <b>un seul brin</b> (monocaténaire), où s'enchaînent l'acide phosphorique et le ribose auquel s'attachent les bases azotées ;`, `la molécule d'ARN est courte.`] },
        { p: `L'ARN est le constituant des ribosomes et des nucléoles. On le trouve aussi dans le cytoplasme cellulaire.` },
        { table: { cap: `ADN et ARN (tableaux du cours)`, head: [`Critère`, `ADN`, `ARN`], rows: [
          [`Structure`, `Bicaténaire`, `Monocaténaire`],
          [`Sucre`, `Désoxyribose (C₅H₁₀O₄)`, `Ribose (C₅H₁₀O₅)`],
          [`Acide`, `Phosphorique`, `Phosphorique`],
          [`Bases`, `A, T, C, G`, `U, A, C, G`],
          [`Types`, `Un seul`, `3 types : ARNm, ARNt, ARNr`],
          [`Localisation`, `Noyau, mitochondrie, chloroplaste`, `Nucléoplasme, cytoplasme, chloroplaste`],
          [`Rôle`, `Support de l'information génétique`, `Synthèse de protéines`] ] } },
        { table: { cap: `Les trois types d'ARN`, head: [`ARN`, `Rôle`], rows: [
          [`ARNm (messager)`, `Support de l'information génétique, copie d'un gène`],
          [`ARNt (de transfert)`, `Adaptateur entre le codon et l'acide aminé`],
          [`ARNr (ribosomal)`, `Élément constitutif du ribosome`] ] } },
        { key: [`ADN : désoxyribose, bases A T C G, deux brins.`, `ARN : ribose, bases A U C G, un seul brin.`, `L'ADN fait l'ARN par la <b>transcription</b>, et l'ARN fait la protéine par la <b>traduction</b>.`] },
        { warn: `L'ARN n'a <b>pas de thymine</b> : à la place, il a de l'uracile. Si tu écris un T dans un ARN, c'est faux.` },
        { check: { q: `Quelle base est présente dans l'ARN et absente de l'ADN ?`, o: [`Thymine`, `Uracile`, `Adénine`, `Cytosine`], a: 1, why: `L'uracile remplace la thymine dans l'ARN.` } },
        { check: { q: `Quel est le rôle de l'ARNt ?`, o: [`Constituer le ribosome`, `Servir d'adaptateur entre le codon et l'acide aminé`, `Porter l'IG hors du noyau`, `Copier l'ADN`], a: 1, why: `L'ARNt est l'adaptateur entre le codon de l'ARNm et l'acide aminé. L'ARNm porte l'information, l'ARNr constitue le ribosome.` } }
      ] },

      { title: `Localiser ADN et ARN dans la cellule`, short: `Coloration`, topic: `ADN et ARN`, blocks: [
        { p: `On localise l'ADN et l'ARN en colorant les cellules avec un double colorant : le <b>vert de méthyle – pyronine</b>. Le vert de méthyle colore l'ADN en <b>vert</b> ; la pyronine colore l'ARN en <b>rose</b>.` },
        { p: `Quand on colore une cellule avec ce mélange, on constate que la chromatine se colore en vert, alors que le nucléole et le cytoplasme se colorent en rose.` },
        { p: `<b>Conclusion.</b> La chromatine contient de l'ADN, alors que le nucléole et le cytoplasme contiennent de l'ARN.` },
        { p: `<i>Rappel.</i> La chromatine est un amas de chromosomes assemblés de fins filaments.` },
        { table: { head: [`Région`, `Couleur`, `Contient`], rows: [[`Chromatine`, `Vert`, `ADN`], [`Nucléole`, `Rose`, `ARN`], [`Cytoplasme`, `Rose`, `ARN`]] } },
        { check: { q: `Après coloration au vert de méthyle – pyronine, le cytoplasme est rose. Il contient donc :`, o: [`De l'ADN`, `De l'ARN`, `Des protéines uniquement`, `Du glycogène`], a: 1, why: `Rose = pyronine = ARN. Le vert de méthyle colorerait l'ADN en vert.` } }
      ] },

      { title: `À retenir pour l'examen`, short: `À retenir`, topic: `Structure de l'ADN`, blocks: [
        { key: [`L'IG est localisée dans le noyau (amibe sectionnée).`, `Griffith 1928 : une substance transforme les bactéries R en S ; c'est l'ADN.`, `Watson et Crick 1953 : double hélice, deux chaînes, bicaténaire.`, `Nucléotide = désoxyribose + acide phosphorique + base (A, T, G, C).`, `Chargaff 1950 : A = T et C = G.`, `Liaison covalente (solide, dans un brin) ; liaison hydrogène (fragile, entre les brins).`, `ARN : ribose, uracile, monocaténaire, court ; 3 types ARNm, ARNt, ARNr.`, `Vert de méthyle → ADN (vert) ; pyronine → ARN (rose).`] },
        { p: `<b>Erreurs fréquentes</b>` },
        { ul: [`Écrire du T dans un ARN.`, `Dire que l'ARN est bicaténaire.`, `Confondre désoxyribose et ribose.`, `Inverser les couleurs : vert pour l'ADN, rose pour l'ARN.`, `Oublier la conclusion après avoir décrit une expérience : tout schéma ou expérience se termine par une conclusion.`] }
      ] },

      { title: `Exercices corrigés`, short: `Exercices`, topic: `Structure de l'ADN`, blocks: [
        { ex: { q: `<b>Exercice 1.</b> Voici un brin d'ADN : <b>A A G C T T A C G</b>. Écris le brin complémentaire, puis l'ARNm obtenu si ce brin est le brin transcrit.`,
          answer: `<ol><li><b>Brin complémentaire</b> : A↔T, G↔C → <b>T T C G A A T G C</b>.</li><li><b>ARNm</b> (lu en face du brin transcrit) : A→U, A→U, G→C, C→G, T→A, T→A, A→U, C→G, G→C → <b>U U C G A A U G C</b>.</li></ol><p>Piège : l'ARNm n'a pas de T. Remarque aussi qu'ici l'ARNm est identique au brin complémentaire, avec des U à la place des T.</p>` } },
        { ex: { q: `<b>Exercice 2.</b> Dresse un tableau des différences entre ADN et ARN (structure, sucre, bases, localisation, rôle).`,
          answer: `<p>Reprends le tableau de la section « L'ARN ». ADN : bicaténaire, désoxyribose, A T C G, noyau (et mitochondrie, chloroplaste), support de l'IG. ARN : monocaténaire, ribose, A U C G, nucléoplasme et cytoplasme, synthèse de protéines.</p>` } },
        { ex: { q: `<b>Exercice 3.</b> Une molécule d'ADN contient 22 % de cytosine. Donne les pourcentages des trois autres bases. Justifie.`,
          answer: `<ol><li>Chargaff : C = G, donc G = 22 %.</li><li>C + G = 44 %, il reste 56 % pour A + T.</li><li>A = T, donc A = T = 28 %.</li></ol>` } },
        { ex: { q: `<b>Exercice 4 (niveau examen).</b> On colore une cellule par le vert de méthyle – pyronine. Le noyau apparaît vert avec un petit point rose, et le cytoplasme est rose. Interprète ces résultats.`,
          answer: `<ol><li>Le vert de méthyle colore l'ADN : la chromatine du noyau est verte, donc elle contient de l'ADN.</li><li>Le petit point rose du noyau est le nucléole : il contient de l'ARN.</li><li>Le cytoplasme rose contient de l'ARN.</li><li><b>Conclusion</b> : l'ADN est localisé dans le noyau (chromatine) ; l'ARN dans le nucléole et le cytoplasme.</li></ol>` } },
        { ex: { q: `<b>Exercice 5.</b> Explique pourquoi l'expérience de Griffith permet de conclure que l'ADN est le support de l'information génétique.`,
          answer: `<ol><li>Seules des bactéries S tuées + R vivantes tuent les souris : les R acquièrent le caractère « virulent ».</li><li>Ce caractère est héréditaire : les bactéries obtenues sont des S, retrouvées dans le sang.</li><li>Une substance transmise des S tuées aux R a changé leur caractère : cette substance est l'ADN, donc l'ADN porte l'information génétique.</li></ol>` } }
      ] }
    ]
  });
})(window.BIOLAB);
