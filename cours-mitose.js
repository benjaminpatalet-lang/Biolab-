/* BIOLAB — Chapitre 4 : transmission conforme de l'information génétique (mitose, cycle cellulaire, chromosome, caryotype).
   Plan, vocabulaire, phases, tableau et remarques : cours du professeur (chap. IV). Modèle de l'animation : 2n = 4.
   Les compléments marqués « hors cours » ne viennent pas du cahier. */
(function (B) {
  'use strict';
  var GRAPH = '<svg viewBox="0 0 330 190" role="img" aria-label="Graphe de la quantité d\'ADN au cours du cycle cellulaire : Q en G1, montée à 2Q en S, 2Q en G2 et en mitose, retour à Q" style="width:100%;max-width:420px;display:block;margin:8px auto">' +
    '<g fill="none" stroke="var(--muted)" stroke-width="1.5"><path d="M40 160H320M40 160V14"/></g>' +
    '<path d="M40 120H110L170 50H236V120H320" fill="none" stroke="var(--accent)" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<path d="M236 50V120" stroke="var(--danger)" stroke-width="2.5" stroke-dasharray="5 3"/>' +
    '<g font-size="11" fill="var(--text)" font-weight="700" text-anchor="middle"><text x="26" y="124">Q</text><text x="24" y="54">2Q</text>' +
    '<text x="75" y="110">G1</text><text x="122" y="82">S</text><text x="203" y="40">G2</text><text x="248" y="40">M</text><text x="290" y="110">G1</text>' +
    '<text x="90" y="180" font-weight="600">Interphase</text><text x="262" y="180" font-weight="600">Mitose</text></g>' +
    '<text x="46" y="12" font-size="10" fill="var(--muted)">Quantité d\'ADN par cellule</text><text x="322" y="156" font-size="10" fill="var(--muted)" text-anchor="end">temps</text></svg>';

  B.cours.register('mitose', {
    next: 'anim',
    intro: `La reproduction conforme est un processus de division cellulaire au cours duquel se forment deux cellules possédant chacune une information génétique identique à celle de la cellule mère. Cette information, contenue au départ dans la cellule œuf, est transmise à chaque cellule fille : un programme génétique se multiplie ainsi à l'infini. Tu vas voir <b>comment</b> (la mitose), <b>ce que font les chromosomes</b>, ce qu'est un <b>caryotype</b>, comment la <b>quantité d'ADN</b> évolue pendant le cycle, et <b>pourquoi</b> c'est important. L'animation utilise le modèle 2n = 4.`,
    sections: [
      { title: `Pourquoi les cellules se divisent`, short: `Pourquoi`, topic: `Mitose : résultat`, blocks: [
        { p: `<b>Intuition.</b> Pense à une photocopieuse : avant de se partager en deux, la cellule recopie entièrement son « livre d'instructions », l'ADN. Chaque cellule fille reçoit ensuite un exemplaire complet.` },
        { p: `Ton corps a commencé par une seule cellule, l'œuf. Toutes tes cellules viennent de divisions successives de cette première cellule. La mitose permet l'<b>accroissement de l'organisme</b>, le <b>remplacement des vieilles cellules</b> et la <b>cicatrisation des blessures</b>.` },
        { p: `<b>Objectifs du chapitre</b> (cours) : expliquer l'origine d'un clone génétiquement identique ; expliquer le comportement des chromosomes dans les différentes phases ; définir la réalisation d'un caryotype ; établir la relation entre le cycle cellulaire et l'évolution de la quantité d'ADN ; expliquer l'importance de la reproduction conforme dans le maintien du patrimoine génétique.` },
        { key: `La <b>mitose</b> est la division d'une cellule qui donne deux cellules filles identiques à la cellule mère : 2n → 2n.` },
        { p: `<i>Hors cours.</i> Ton cahier écrit que la mitose est commune aux cellules eucaryotes et procaryotes. En réalité, les bactéries se divisent par un autre mécanisme (la scissiparité) : la mitose est propre aux eucaryotes. Pose la question à ton prof.` },
        { check: { q: `Quel est le résultat d'une mitose ?`, o: [`Quatre cellules à n chromosomes`, `Deux cellules identiques à la cellule mère`, `Une cellule à 4n chromosomes`, `Deux cellules différentes à n chromosomes`], a: 1,
          why: `La mitose donne deux cellules filles qui ont le même nombre de chromosomes et la même information génétique que la cellule mère. Les quatre cellules à n chromosomes sont le résultat de la méiose.` } }
      ] },

      { title: `Cycle cellulaire et quantité d'ADN`, short: `Cycle et ADN`, topic: `Mitose : phases`, blocks: [
        { p: `Un <b>cycle cellulaire</b> est la période qui s'écoule entre la naissance d'une cellule et sa division en deux cellules filles. Il comprend l'<b>interphase</b> et la <b>mitose</b> (M).` },
        { p: `<b>L'interphase</b> se subdivise en trois phases :` },
        { ul: [`<b>Phase G₁</b> (Gap 1) : phase de croissance cellulaire au cours de laquelle les premiers contrôles sont faits (le nombre de nucléotides présents dans la cellule est-il suffisant ?). La quantité d'ADN est constante (<b>Q</b>) ; le noyau est à 2n chromosomes, chacun à <b>une chromatide</b>.`, `<b>Phase S</b> (synthèse) : duplication de l'ADN, au cours de laquelle la cellule double son stock d'ADN. La quantité d'ADN passe de <b>Q à 2Q</b>.`, `<b>Phase G₂</b> (Gap 2) : croissance cellulaire pendant laquelle les derniers contrôles sont faits (la duplication a-t-elle été bien effectuée ?). Chaque chromosome a <b>deux chromatides</b> ; ADN = 2Q.`] },
        { p: `<b>La mitose.</b> Au terme de la mitose, la quantité d'ADN doublée se répartit de façon égale dans les deux cellules filles : chacune revient à Q. On dit que la mitose assure le <b>maintien du caryotype et de l'IG de cellule en cellule</b>.` },
        { p: GRAPH + '<span class="small muted" style="display:block;text-align:center">Évolution de la quantité d\'ADN au cours du cycle cellulaire (exemple du cours : Q = 7,3 pg).</span>' },
        { table: { head: [`Période`, `Chromosomes`, `Chromatides par chromosome`, `ADN`], rows: [
          [`G₁`, `2n`, `1`, `Q`],
          [`S`, `2n`, `1 → 2`, `Q → 2Q`],
          [`G₂`, `2n`, `2`, `2Q`],
          [`Après la mitose (cellule fille)`, `2n`, `1`, `Q`] ] } },
        { p: `<b>Remarque.</b> Les cellules non engagées dans la division ne sont pas à l'intérieur du cycle cellulaire mais dans une autre phase hors du cycle : la phase <b>G₀</b>. La quantité d'ADN est proportionnelle au nombre de chromatides par noyau cellulaire, chaque chromatide étant constituée d'une molécule d'ADN.` },
        { math: `Le graphe est une fonction en escalier : constante Q pendant G₁, croissante de Q à 2Q pendant S, constante 2Q pendant G₂ et jusqu'à la fin de l'anaphase, puis chute de 2Q à Q à la division. Chaque marche a une cause : la montée est la réplication, la chute est la séparation en deux cellules.` },
        { warn: [`L'interphase n'est pas un temps de repos : la cellule y est très active et copie son ADN.`, `La quantité d'ADN double en phase S, mais le nombre de <b>chromosomes</b> ne change pas.`] },
        { check: { q: `Pendant quelle période la quantité d'ADN passe-t-elle de Q à 2Q ?`, o: [`La phase G₁`, `La phase S`, `La phase G₂`, `L'anaphase`], a: 1, why: `La réplication, donc le doublement de l'ADN, a lieu pendant la phase S de l'interphase.` } },
        { check: { q: `Une cellule est en G₂ avec 2n chromosomes. Combien de chromatides par chromosome ?`, o: [`1`, `2`, `4`, `2n`], a: 1, why: `Après la phase S, chaque chromosome a deux chromatides sœurs (une molécule d'ADN chacune).` } }
      ] },

      { title: `Structure du chromosome`, short: `Chromosome`, topic: `Chromosomes et chromatides`, blocks: [
        { p: `Les chromosomes sont des éléments permanents des noyaux cellulaires, mais ils ne deviennent visibles qu'au cours de la division cellulaire. Chaque chromosome est formé de <b>deux chromatides</b> unies par un <b>centromère</b>. Chaque chromatide est constituée d'une molécule d'ADN associée à une protéine appelée <b>histone</b>.` },
        { table: { head: [`Moment`, `Chromosomes (2n = 4)`, `Chromatides par chromosome`, `Chromatides en tout`], rows: [
          [`G₁ (avant réplication)`, `4`, `1`, `4`],
          [`G₂ (après réplication)`, `4`, `2`, `8`] ] } },
        { key: [`La réplication ne crée pas de nouveaux chromosomes : elle double le nombre de <b>chromatides</b>.`, `Les deux chromatides sœurs sont identiques : ce sont des copies de la même molécule d'ADN.`] },
        { warn: `Un chromosome à deux chromatides est <b>un seul</b> chromosome. Ne le compte pas pour deux.` },
        { check: { q: `Une cellule à 2n = 4 est en G₂. Combien a-t-elle de chromosomes et de chromatides ?`, o: [`4 chromosomes et 4 chromatides`, `8 chromosomes et 8 chromatides`, `4 chromosomes et 8 chromatides`, `2 chromosomes et 8 chromatides`], a: 2,
          why: `Le nombre de chromosomes ne change pas : 4. Chacun a 2 chromatides : 4 × 2 = 8.` } }
      ] },

      { title: `Les phases de la mitose`, short: `Phases`, topic: `Mitose : phases`, blocks: [
        { p: `La mitose est un processus continu qui se déroule en quatre phases principales dont la durée varie selon les espèces. Pour l'étudier, on observe le <b>méristème</b> d'un végétal (zone de croissance où la multiplication des cellules est intense, à l'extrémité des tiges et des racines). Les cellules en interphase ont un noyau volumineux, bien visible, délimité par une membrane nucléaire, avec la chromatine. Les cellules en division montrent des filaments bien individualisés et intensément colorés : les <b>chromosomes</b>. Le mot mitose vient du grec <i>mitos</i>, « fil ».` },
        { p: `<b>a) La prophase</b> (30 à 60 min). La chromatine se condense en filaments spiralés et individualisés : les chromosomes. Chaque chromosome se fissure longitudinalement dès son individualisation : il est constitué de deux chromatides. Le cytoplasme s'organise en <b>fuseau achromatique</b>, formé de fibres non colorables. À la fin de la prophase, la membrane nucléaire disparaît après fragmentation. Chez la cellule animale, le centrosome (centriole) se dédouble en deux <b>asters</b> qui se placent à chaque pôle de la cellule, reliés par un faisceau de fibres : le fuseau, formé de fibres polaires et de fibres chromosomiques.` },
        { p: `<b>b) La métaphase</b> (5 à 10 min). Les chromosomes se regroupent en fixant leurs centromères sur le fuseau, dans un plan équidistant des deux pôles : la <b>plaque équatoriale</b>. Ils apparaissent bien visibles, ce qui permet de les compter et de réaliser le <b>caryotype</b>.` },
        { p: `<b>c) L'anaphase</b>. Chaque chromosome fissuré se divise au niveau du centromère pour donner deux chromatides. Chaque chromatide se dirige vers un pôle de la cellule par raccourcissement des fibres chromosomiques : c'est l'<b>ascension polaire</b>. Les chromatides qui viennent de se séparer sont <b>totalement identiques</b>.` },
        { p: `<b>d) La télophase</b>. Le nucléole et la membrane nucléaire se reconstituent à partir des débris des anciens, rejetés à la périphérie de la cellule mère en division. Les chromosomes rassemblés à chaque pôle se tassent et deviennent indistincts pour former la chromatine du noyau. Puis a lieu la <b>cytodiérèse</b> (division du cytoplasme), soit par étranglement équatorial (cellule animale), soit par formation d'une plaque membranaire, le <b>phragmoplaste</b> (cellule végétale), qui sépare les deux noyaux. On obtient deux cellules identiques entre elles et à leur mère.` },
        { p: `La <b>caryocinèse</b> (formation de deux noyaux) n'est pas toujours suivie de la cytodiérèse : on obtient alors une cellule à plusieurs noyaux appelée <b>syncytium</b> ou cellule syncytiale.` },
        { table: { cap: `Tableau des événements caractéristiques de la mitose (cours)`, head: [`Phase`, `Événement caractéristique`], rows: [
          [`Prophase`, `Individualisation des chromosomes fissurés`],
          [`Métaphase`, `Disposition en plan équatorial`],
          [`Anaphase`, `Ascension polaire des chromosomes fils (chromatides)`],
          [`Télophase`, `Division du cytoplasme en deux`] ] } },
        { table: { cap: `Compter chromosomes et chromatides (modèle 2n = 4)`, head: [`Étape`, `Chromosomes dans la cellule`, `Chromatides par chromosome`, `ADN de la cellule`], rows: [
          [`G₁`, `4`, `1`, `Q`],
          [`Prophase, métaphase`, `4`, `2`, `2Q`],
          [`Anaphase`, `8 (4 à chaque pôle)`, `1`, `2Q`],
          [`Chaque cellule fille`, `4`, `1`, `Q`] ] } },
        { p: `<i>Hors cours.</i> Les durées varient beaucoup selon les cellules. Mon animation découpe aussi la « prométaphase » (disparition de l'enveloppe et fixation des fibres sur les centromères) : ton cours la range à la fin de la prophase.` },
        { warn: [`En anaphase, il y a <b>8</b> chromosomes dans la cellule (4 à chaque pôle), car chaque chromatide séparée devient un chromosome à une chromatide.`, `En mitose, ce sont les <b>chromatides sœurs</b> qui se séparent, pas les homologues.`, `Il n'y a <b>pas d'appariement</b> des homologues en mitose.`] },
        { check: { q: `Quelle phase montre les chromosomes alignés sur la plaque équatoriale ?`, o: [`La prophase`, `La métaphase`, `L'anaphase`, `La télophase`], a: 1, why: `En métaphase, les centromères sont fixés sur le fuseau dans le plan équatorial.` } },
        { check: { q: `Que se sépare-t-il pendant l'anaphase d'une mitose ?`, o: [`Les chromosomes homologues`, `Les deux chromatides de chaque chromosome`, `Les deux brins de l'ADN`, `Les deux cellules filles`], a: 1, why: `Le centromère se divise et les chromatides migrent vers des pôles opposés (ascension polaire).` } },
        { check: { q: `Quelle phase est caractérisée par la reconstitution de la membrane nucléaire et du nucléole ?`, o: [`Prophase`, `Métaphase`, `Anaphase`, `Télophase`], a: 3, why: `La reconstitution du nucléole et de la membrane nucléaire a lieu en télophase.` } }
      ] },

      { title: `Cellule animale et cellule végétale`, short: `Animale / végétale`, topic: `Mitose : phases`, blocks: [
        { p: `Chez les végétaux supérieurs, la cellule n'a pas de centrosomes, donc pas d'asters : les fibres du fuseau se forment à partir de la <b>calotte polaire</b> (condensation du hyaloplasme aux deux pôles).` },
        { p: `La cellule végétale étant dotée de la membrane squelettique, la cytodiérèse ne peut pas se faire par étranglement. Elle a lieu au niveau du <b>phragmoplaste</b>, par accumulation, dans cette zone médiane de la cellule, de vésicules golgiennes à l'origine de la membrane plasmique et de la nouvelle paroi pectocellulosique.` },
        { table: { head: [``, `Cellule animale`, `Cellule végétale`], rows: [
          [`Centrosomes (centrioles)`, `Présents ; deux asters aux pôles`, `Absents ; pas d'asters`],
          [`Fuseau`, `Formé à partir des asters`, `Formé à partir des calottes polaires`],
          [`Cytodiérèse`, `Étranglement équatorial`, `Phragmoplaste (plaque membranaire)`] ] } },
        { check: { q: `Comment se termine la division d'une cellule végétale ?`, o: [`Par un étranglement de la membrane`, `Par la formation d'un phragmoplaste`, `Par la disparition de la paroi`, `Par la formation de centrioles`], a: 1,
          why: `La paroi squelettique empêche l'étranglement : des vésicules golgiennes s'accumulent au milieu et forment le phragmoplaste, puis la nouvelle paroi.` } }
      ] },

      { title: `Importance de la mitose, polyploïdie`, short: `Importance`, topic: `Mitose : résultat`, blocks: [
        { ul: [`<b>Chez l'embryon</b> : les mitoses embryonnaires conduisent à l'augmentation rapide du nombre de cellules et à l'édification d'un organisme pluricellulaire.`, `<b>Chez les adultes</b> : les mitoses conduisent à la multiplication des cellules sexuelles, à la cicatrisation des plaies, au remplacement des cellules usées ou mortes.`, `<b>Chez les plantes supérieures</b> : les cellules méristématiques de l'extrémité des racines et des tiges assurent la croissance du végétal.`] },
        { p: `<b>N.B.</b> Le processus de la mitose n'est pas parfait : on assiste parfois à des altérations qui ont des conséquences sur la vie de la cellule ou de l'organisme. On parle de <b>polyploïdie</b> lorsqu'au cours d'une des phases la mitose est bloquée alors que le doublement de l'ADN a eu lieu. Certaines techniques employées en agronomie utilisent la <b>colchicine</b> pour empêcher la formation du fuseau achromatique.` },
        { key: `Mitose = croissance, renouvellement des cellules, cicatrisation, et maintien du caryotype d'une cellule à l'autre.` },
        { check: { q: `À quoi sert la colchicine en agronomie ?`, o: [`À accélérer la mitose`, `À empêcher la formation du fuseau achromatique`, `À doubler l'ADN`, `À détruire le noyau`], a: 1, why: `La colchicine empêche la formation du fuseau : la mitose est bloquée alors que l'ADN est doublé, ce qui donne la polyploïdie.` } }
      ] },

      { title: `Caryotype et formule chromosomique`, short: `Caryotype`, topic: `Caryotype`, blocks: [
        { p: `Le <b>caryotype</b> est l'ensemble des chromosomes d'une espèce, rangés et disposés par paires et de façon décroissante (par taille et par forme). Le nombre de chromosomes est constant chez tous les individus d'une même espèce, mais varie d'une espèce à l'autre. On le réalise à partir d'une cellule en métaphase, où les chromosomes sont bien visibles.` },
        { p: `La <b>formule chromosomique</b> d'une espèce s'écrit <b>2n</b>. Exemples : drosophile 2n = 8 ; cheval 2n = 64 ; être humain 2n = 46. Ici 46 est le nombre de chromosomes et <b>2n</b> signifie que la cellule est <b>diploïde</b> ; <b>n</b> est le nombre de paires (cellules haploïdes : n chromosomes).` },
        { p: `<b>Formule chromosomique de l'espèce humaine.</b> Homme : 44 autosomes + XY. Femme : 44 autosomes + XX. Les <b>autosomes</b> sont les chromosomes des cellules du corps (somatiques). L'homme et la femme ont 22 premières paires de chromosomes homologues, dites autosomes, et une dernière paire de chromosomes dite sexuelle ou <b>gonosome</b>.` },
        { table: { head: [`Espèce`, `Formule 2n`, `n`], rows: [[`Drosophile`, `8`, `4`], [`Être humain`, `46`, `23`], [`Cheval`, `64`, `32`]] } },
        { math: `2n est un nombre pair par construction : chaque chromosome a son homologue. Si 2n = 46, alors n = 23 paires. L'être humain a donc 22 paires d'autosomes + 1 paire de gonosomes = 23 paires.` },
        { p: `<i>Hors cours.</i> Les nombres de chromosomes de quelques espèces de ton cahier (poule, rat) sont difficiles à lire ; vérifie-les dans ton cahier avant de les apprendre.` },
        { warn: `Ne confonds pas <b>n</b> (nombre de paires, ou de chromosomes d'une cellule haploïde) et <b>2n</b> (nombre de chromosomes de la cellule diploïde).` },
        { check: { q: `Une espèce a 2n = 8. Combien de paires de chromosomes ?`, o: [`2`, `4`, `8`, `16`], a: 1, why: `n = 4 paires de chromosomes.` } },
        { check: { q: `Quelle est la formule chromosomique d'une femme ?`, o: [`44 autosomes + XY`, `44 autosomes + XX`, `46 autosomes + XX`, `22 autosomes + XX`], a: 1, why: `La femme a 44 autosomes + XX, soit 46 chromosomes. L'homme : 44 autosomes + XY.` } }
      ] },

      { title: `À retenir pour l'examen`, short: `À retenir`, topic: `Mitose : phases`, blocks: [
        { key: [`Cycle = interphase (G₁, S, G₂) + mitose. ADN : Q → 2Q (S) → Q (fin de mitose).`, `Mitose : prophase (chromosomes fissurés), métaphase (plaque équatoriale), anaphase (ascension polaire des chromatides), télophase (nouveaux noyaux, cytodiérèse).`, `Animale : asters, étranglement. Végétale : calottes polaires, phragmoplaste.`, `Chromosome = 2 chromatides + centromère ; chromatide = 1 molécule d'ADN + histones.`, `Caryotype : chromosomes rangés par paires. 2n = diploïde ; n = haploïde.`, `La mitose maintient le caryotype et l'IG de cellule en cellule.`] },
        { p: `<b>Erreurs fréquentes</b>` },
        { ul: [`Compter 4 chromosomes en anaphase pour un 2n = 4 (il y en a 8).`, `Dire que les homologues se séparent en mitose.`, `Confondre chromosome et chromatide.`, `Écrire que l'ADN double pendant la mitose (c'est en phase S).`, `Oublier la conclusion : « deux cellules identiques entre elles et à la cellule mère ».`] }
      ] },

      { title: `Exercices corrigés`, short: `Exercices`, topic: `Mitose : phases`, blocks: [
        { ex: { q: `<b>Exercice 1.</b> Une cellule a 2n = 6. Complète : nombre de chromosomes et de chromatides en G₁, G₂, métaphase, anaphase, et dans une cellule fille. Donne aussi l'ADN (Q ou 2Q).`,
          answer: `<div class="tablewrap"><table><tr><th>Étape</th><th>Chromosomes</th><th>Chromatides</th><th>ADN</th></tr><tr><td>G₁</td><td>6</td><td>6</td><td>Q</td></tr><tr><td>G₂</td><td>6</td><td>12</td><td>2Q</td></tr><tr><td>Métaphase</td><td>6</td><td>12</td><td>2Q</td></tr><tr><td>Anaphase</td><td>12 (6 par pôle)</td><td>12</td><td>2Q</td></tr><tr><td>Cellule fille</td><td>6</td><td>6</td><td>Q</td></tr></table></div><p>Piège : en anaphase chaque chromatide séparée devient un chromosome.</p>` } },
        { ex: { q: `<b>Exercice 2.</b> Trace le graphe de la quantité d'ADN d'une cellule pendant un cycle et annote G₁, S, G₂, M.`,
          answer: `<ol><li>Palier à Q pendant G₁.</li><li>Montée de Q à 2Q pendant S (réplication).</li><li>Palier à 2Q pendant G₂ et jusqu'à la fin de l'anaphase.</li><li>Chute à Q en fin de mitose (partage entre les deux cellules filles).</li></ol><p>Regarde le graphe de la section « Cycle cellulaire et quantité d'ADN ».</p>` } },
        { ex: { q: `<b>Exercice 3.</b> Compare la mitose d'une cellule animale et d'une cellule végétale.`,
          answer: `<p>Même déroulement (prophase, métaphase, anaphase, télophase). Différences : cellule animale : centrosomes, asters, étranglement équatorial. Cellule végétale : pas de centrosomes ni d'asters, fibres formées à partir des calottes polaires, cytodiérèse par phragmoplaste (vésicules golgiennes) car la paroi squelettique empêche l'étranglement.</p>` } },
        { ex: { q: `<b>Exercice 4 (niveau examen).</b> On colore des cellules de méristème de racine. Tu observes une cellule où 4 chromosomes à deux chromatides sont alignés au centre. Identifie la phase, donne 2n et la quantité d'ADN, et dis ce qui va se passer ensuite.`,
          answer: `<ol><li>Chromosomes à 2 chromatides alignés au centre : <b>métaphase</b> (plaque équatoriale).</li><li>La cellule a 4 chromosomes : <b>2n = 4</b>. L'ADN est <b>2Q</b> (chaque chromosome a 2 chromatides).</li><li>Ensuite : <b>anaphase</b>, les centromères se divisent et les chromatides vont aux pôles ; puis télophase (noyaux, phragmoplaste) : deux cellules filles à 4 chromosomes, ADN = Q.</li></ol>` } },
        { ex: { q: `<b>Exercice 5.</b> Explique pourquoi la mitose produit des cellules génétiquement identiques.`,
          answer: `<ol><li>En phase S, l'ADN est répliqué fidèlement : chaque chromosome a deux chromatides identiques.</li><li>En anaphase, les deux chromatides de chaque chromosome sont réparties une à chacun des pôles.</li><li>Chaque cellule fille reçoit donc le même lot de chromosomes et la même information génétique que la cellule mère (en l'absence de mutation).</li></ol>` } }
      ] }
    ]
  });
})(window.BIOLAB);
