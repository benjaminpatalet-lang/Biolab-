/* BIOLAB — Chapitre 5 : brassage de l'information génétique (méiose, crossing-over, brassages inter et intrachromosomique).
   Plan, vocabulaire, descriptions et valeurs numériques : cours du professeur (chap. V). Modèle de l'animation : 2n = 4.
   Les compléments « hors cours » ne viennent pas du cahier. */
(function (B) {
  'use strict';
  var GRAPH = '<svg viewBox="0 0 330 200" role="img" aria-label="Graphe de la quantité d\'ADN au cours de la méiose : Q, montée à 2Q, deux chutes successives, jusqu\'à Q sur 2" style="width:100%;max-width:420px;display:block;margin:8px auto">' +
    '<path d="M40 170H322M40 170V14" fill="none" stroke="var(--muted)" stroke-width="1.5"/>' +
    '<path d="M40 100H90L130 40H180V100H230V135H312" fill="none" stroke="var(--accent)" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<g stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"><path d="M40 40H130M40 100H180M40 135H230"/></g>' +
    '<g font-size="11" fill="var(--text)" font-weight="700" text-anchor="middle"><text x="24" y="44">2Q</text><text x="26" y="104">Q</text><text x="22" y="139">Q/2</text>' +
    '<text x="64" y="92">G1</text><text x="104" y="68">S</text><text x="155" y="32">G2</text><text x="205" y="84">Anaphase I</text><text x="270" y="124">Anaphase II</text></g>' +
    '<g font-size="10" fill="var(--muted)" text-anchor="middle"><text x="40" y="184">t0</text><text x="90" y="184">t1</text><text x="130" y="184">t2</text><text x="180" y="184">t3</text><text x="230" y="184">t4</text><text x="312" y="184">t5</text></g>' +
    '<text x="46" y="12" font-size="10" fill="var(--muted)">Quantité d\'ADN par cellule</text></svg>';

  B.cours.register('meiose', {
    next: 'anim',
    intro: `Le <b>brassage</b> est une combinaison, un mélange de séquences génétiques au sein d'un individu. Il se produit pendant la <b>méiose</b>, la division qui fabrique les cellules sexuelles. Deux mécanismes contribuent à la diversité génétique des gamètes d'un même individu : le <b>crossing-over</b> (brassage intrachromosomique) et la répartition au hasard des chromosomes (brassage interchromosomique). Tu vas suivre la méiose phase par phase avec le modèle 2n = 4, comme dans l'animation, puis calculer le nombre de combinaisons possibles.`,
    sections: [
      { title: `La méiose en bref`, short: `En bref`, topic: `Méiose : phases`, blocks: [
        { p: `<b>Intuition.</b> Imagine un jeu de 4 cartes formant 2 paires. Pour fabriquer un gamète, on ne garde qu'une carte de chaque paire : le gamète a donc 2 cartes, moitié moins que la cellule de départ. Et on choisit au hasard.` },
        { p: `La <b>méiose</b> est une double division cellulaire qui ne s'effectue que dans les organes spéciaux (testicules et ovaires) appelés <b>gonades</b>. C'est une « double mitose » : deux divisions qui se suivent. Elle affecte seulement les cellules sexuelles et son application est la <b>gamétogenèse</b>.` },
        { table: { head: [``, `Méiose I`, `Méiose II`], rows: [
          [`Nom`, `Division réductionnelle ou hétérotype`, `Division équationnelle ou homotypique`],
          [`Effet`, `Réduction de moitié du nombre de chromosomes`, `Très comparable à une mitose ordinaire (mitose somatique)`],
          [`Ce qui se sépare`, `Les chromosomes homologues`, `Les chromatides`] ] } },
        { key: `Méiose : une cellule 2n donne quatre cellules à n chromosomes (haploïdes).` },
        { check: { q: `Dans quels organes la méiose a-t-elle lieu ?`, o: [`Dans tous les organes`, `Dans les gonades (testicules et ovaires)`, `Dans le foie`, `Dans la peau`], a: 1, why: `La méiose ne s'effectue que dans les gonades, pour former les cellules sexuelles.` } }
      ] },

      { title: `Méiose I : la division réductionnelle`, short: `Méiose I`, topic: `Méiose : phases`, blocks: [
        { p: `La méiose I permet la <b>réduction du nombre de chromosomes de moitié</b>.` },
        { p: `<b>a) Prophase I.</b> Elle est marquée par :` },
        { ul: [`l'individualisation des chromosomes et la formation des <b>bivalents</b> (les chromosomes homologues s'apparient) ;`, `la condensation des chromosomes, qui deviennent de plus en plus visibles, chacun étant formé de deux chromatides : chaque paire forme une <b>tétrade</b> ;`, `la disposition de la tétrade sur le fuseau achromatique de manière désordonnée : les chromatides des deux chromosomes homologues présentent des points d'entrecroisement appelés <b>chiasmas</b>.`] },
        { p: `Début de prophase I : chromosomes homologues appariés. Fin de prophase I : chromosomes homologues entrecroisés avec formation latérale de tétrade.` },
        { p: `<b>b) Métaphase I.</b> Les tétrades se disposent à l'équateur du fuseau de division. Les extrémités des bras de chaque bivalent se rangent dans la plaque équatoriale, alors que les centromères des deux chromosomes homologues sont situés de part et d'autre de celle-ci. Le chiasma glisse vers l'extrémité des bras.` },
        { p: `<b>c) Anaphase I.</b> Contrairement à ce qui se passe dans la mitose ordinaire, il n'y a pas séparation des deux chromatides d'un chromosome au niveau du centromère. En effet, ce sont des <b>chromosomes entiers</b>, formés de deux chromatides, qui migrent à chaque pôle de la cellule, car les centromères ne se divisent pas : chacun d'eux entraîne deux chromatides dans sa migration. Les deux centromères homologues de chaque tétrade migrent vers les deux pôles opposés de la cellule : les <b>chromosomes homologues sont ainsi séparés</b>. C'est un aspect fondamental de la méiose, qui a pour conséquence la présence à chaque pôle de la cellule de n chromosomes déjà clivés (fissurés).` },
        { p: `<b>d) Télophase I.</b> Le fuseau achromatique disparaît. Chaque lot de chromosomes s'entoure d'une membrane nucléaire et la cytodiérèse donne deux cellules à n chromosomes à deux chromatides.` },
        { p: `<b>L'interphase brève (intersynèse).</b> Pendant la brève interphase qui sépare ces deux divisions (réductionnelle et équationnelle), il n'y a <b>pas de duplication d'ADN</b>. Ce type d'interphase est appelé <b>intersynèse</b> (on la trouve aussi sous le nom d'<i>interkinèse</i> ou <i>intercinèse</i> dans d'autres livres).` },
        { table: { cap: `Comptage en méiose I (modèle 2n = 4)`, head: [`Étape`, `Ce qu'on voit`, `Chromosomes × chromatides`], rows: [
          [`Avant la méiose (G₂)`, `Cellule 2n, ADN répliqué`, `4 × 2`],
          [`Prophase I`, `2 tétrades (2 paires d'homologues appariés), chiasmas`, `4 × 2`],
          [`Métaphase I`, `Tétrades à l'équateur`, `4 × 2`],
          [`Anaphase I`, `Les homologues se séparent, centromères non divisés`, `2 × 2 à chaque pôle`],
          [`Télophase I`, `2 cellules à n = 2 chromosomes à 2 chromatides`, `2 × 2 par cellule`] ] } },
        { warn: [`En anaphase I, ce sont les <b>chromosomes homologues</b> qui se séparent, pas les chromatides. La séparation des chromatides se fait en anaphase II.`, `Il n'y a <b>pas de réplication</b> de l'ADN entre méiose I et méiose II.`] },
        { check: { q: `Qu'est-ce qui se sépare en anaphase I ?`, o: [`Les deux chromatides de chaque chromosome`, `Les deux chromosomes homologues de chaque paire`, `Les deux brins de l'ADN`, `Les deux cellules`], a: 1, why: `Les centromères ne se divisent pas : chaque chromosome entier (à deux chromatides) migre vers un pôle. Les homologues sont séparés.` } },
        { check: { q: `Comment s'appelle l'interphase brève entre les deux divisions ?`, o: [`G₁`, `Intersynèse`, `Interphase longue`, `Cytodiérèse`], a: 1, why: `L'intersynèse : pas de duplication d'ADN entre les deux divisions.` } },
        { check: { q: `Comment s'appelle l'ensemble de deux chromosomes homologues appariés, formés chacun de deux chromatides ?`, o: [`Un chiasma`, `Une tétrade`, `Un centromère`, `Un fuseau`], a: 1, why: `Chaque paire de chromosomes (deux chromosomes de deux chromatides chacun) forme une tétrade, aussi appelée bivalent.` } }
      ] },

      { title: `Méiose II : la division équationnelle`, short: `Méiose II`, topic: `Méiose : phases`, blocks: [
        { p: `La méiose II, ou division équationnelle (homotypique), est très comparable à une <b>mitose ordinaire</b>.` },
        { p: `<b>2.1 Prophase II.</b> Elle suit immédiatement la télophase I et se réduit au dédoublement de l'aster et à l'apparition du fuseau achromatique.` },
        { p: `<b>2.2 Métaphase II.</b> Les chromosomes se disposent sur le plan médian. Leur nombre est réduit de moitié.` },
        { p: `<b>2.3 Anaphase II.</b> C'est ici qu'il y a <b>division des centromères</b> de chromosomes fissurés, suivie d'une migration polaire des chromosomes fils (ou chromatides). Chaque pôle reçoit n chromosomes fils.` },
        { p: `<b>2.4 Télophase II.</b> Elle correspond à la formation des noyaux fils haploïdes et à la division du cytoplasme de chacune des cellules filles : on obtient <b>quatre cellules à n chromosomes</b>.` },
        { table: { cap: `Comptage en méiose II (modèle 2n = 4)`, head: [`Étape`, `Chromosomes × chromatides (par cellule)`, `ADN par cellule`], rows: [
          [`Début de méiose II`, `2 × 2`, `Q`],
          [`Métaphase II`, `2 × 2, sur le plan médian`, `Q`],
          [`Anaphase II`, `4 chromosomes à 1 chromatide (2 par pôle)`, `Q`],
          [`Quatre cellules filles`, `2 × 1`, `Q/2`] ] } },
        { warn: `La méiose II ne divise pas le nombre de chromosomes : elle sépare les chromatides. Les cellules obtenues ont n chromosomes à <b>une</b> chromatide.` },
        { check: { q: `Combien de cellules obtient-on à la fin de la méiose ?`, o: [`1`, `2`, `4`, `8`], a: 2, why: `Deux divisions successives donnent quatre cellules à n chromosomes.` } },
        { check: { q: `Que se passe-t-il en anaphase II ?`, o: [`Les homologues se séparent`, `Les centromères se divisent et les chromatides migrent`, `L'ADN se réplique`, `Les chiasmas se forment`], a: 1, why: `En anaphase II, comme en anaphase de mitose, les centromères se divisent et les chromatides migrent vers les pôles.` } }
      ] },

      { title: `La quantité d'ADN pendant la méiose`, short: `ADN et méiose`, topic: `Méiose : ADN`, blocks: [
        { p: `Analysons la courbe de la variation de la quantité d'ADN au cours de la méiose.` },
        { p: GRAPH + '<span class="small muted" style="display:block;text-align:center">Quantité d\'ADN par cellule au cours de la méiose (Q = quantité en G₁).</span>' },
        { ul: [`<b>De t₀ à t₁</b> : la quantité d'ADN est constante, égale à Q. C'est la phase G₁, où le noyau est à 2n.`, `<b>De t₁ à t₂</b> : la quantité d'ADN augmente progressivement et se double : c'est la phase S, où s'effectue la réplication de l'ADN. Pendant la réplication, les deux brins se séparent sous l'action des enzymes (ADN polymérase) et chaque brin reconstitue un brin complémentaire.`, `<b>De t₂ à t₃</b> : c'est la phase G₂ : la quantité d'ADN est constante mais double (2Q).`, `<b>De t₃ à t₄</b> : on constate une chute de 2Q à Q. Cela s'explique par l'ascension polaire des chromosomes homologues à l'anaphase I.`, `<b>De t₄ à t₅</b> : deuxième chute de Q à Q/2. Elle s'explique par la division des centromères et l'ascension polaire des chromosomes fils (chromatides) à l'anaphase II.`] },
        { p: `Avant la méiose, l'ADN ne se réplique qu'<b>une seule fois</b>, et les cellules filles ont dans leurs noyaux Q/2 d'ADN : elles sont donc <b>haploïdes</b>.` },
        { p: `<i>Hors cours.</i> Sur le graphe, les chutes apparaissent en réalité au moment où la cellule se partage (cytodiérèse), un peu après les anaphases. Dans ton devoir, relie chaque chute à l'anaphase comme dans ton cours.` },
        { math: `Q → 2Q → Q → Q/2 : une montée (×2) puis deux divisions par 2. On retrouve que 2Q ÷ 2 ÷ 2 = Q/2 : une réplication et deux divisions donnent un quart de la quantité d'ADN de la cellule en G₂, soit la moitié de celle d'une cellule en G₁.` },
        { warn: `Ne confonds pas avec la mitose : en mitose la quantité d'ADN passe de 2Q à Q (une chute) ; en méiose elle passe de 2Q à Q puis à Q/2 (deux chutes).` },
        { check: { q: `Quelle quantité d'ADN a une cellule fille à la fin de la méiose, si la cellule en G₁ a Q ?`, o: [`2Q`, `Q`, `Q/2`, `Q/4`], a: 2, why: `Une réplication (Q → 2Q) et deux divisions (2Q → Q → Q/2) : Q/2, cellule haploïde.` } },
        { check: { q: `À quoi correspond la première chute d'ADN de 2Q à Q ?`, o: [`À l'ascension polaire des chromosomes homologues en anaphase I`, `À la division des centromères en anaphase II`, `À la phase S`, `À la formation de la tétrade`], a: 0, why: `Première chute : séparation des homologues (anaphase I). Seconde chute : séparation des chromatides (anaphase II).` } }
      ] },

      { title: `Brassage interchromosomique`, short: `Interchromosomique`, topic: `Brassage génétique`, blocks: [
        { p: `<b>Intuition.</b> Pour chaque paire, tu tires à pile ou face lequel des deux chromosomes ira dans le gamète. Avec plusieurs paires, les tirages sont indépendants.` },
        { p: `En anaphase I, les deux chromosomes de chaque paire se séparent. C'est un phénomène <b>aléatoire</b> : le chromosome d'une paire peut être associé à l'un ou à l'autre chromosome d'une 2ᵉ paire.` },
        { p: `Le nombre de combinaisons possibles est de <b>2ⁿ</b>. Dans le cas de l'espèce humaine, n = 23 : un individu peut produire 2²³ spermatozoïdes ou ovules différents, soit environ <b>8 388 608</b>.` },
        { table: { head: [`2n`, `n (paires)`, `Gamètes différents (2ⁿ)`], rows: [[`4`, `2`, `4`], [`6`, `3`, `8`], [`8`, `4`, `16`], [`46`, `23`, `8 388 608`]] } },
        { math: `Pour chaque paire il y a 2 choix indépendants : on multiplie. Avec n paires : 2 × 2 × … × 2 (n fois) = 2ⁿ. C'est le principe multiplicatif du dénombrement. Pour n = 23 : 2²³ = 8 388 608.` },
        { warn: `Le calcul 2ⁿ ne tient compte que de la répartition des chromosomes (sans crossing-over). Avec le crossing-over, le nombre de gamètes différents est encore plus grand.` },
        { check: { q: `Une cellule a 2n = 6. Combien de types de gamètes peut-elle produire par brassage interchromosomique ?`, o: [`3`, `6`, `8`, `64`], a: 2, why: `n = 3 paires, donc 2³ = 8 gamètes différents.` } },
        { check: { q: `Quel est le nombre de gamètes différents chez l'être humain par brassage interchromosomique ?`, o: [`46`, `2²³ = 8 388 608`, `2⁴⁶`, `23²`], a: 1, why: `n = 23 : 2²³ = 8 388 608 gamètes différents.` } }
      ] },

      { title: `Brassage intrachromosomique : le crossing-over`, short: `Crossing-over`, topic: `Brassage génétique`, blocks: [
        { p: `En prophase de méiose I, les chromosomes homologues appariés <b>échangent des portions de chromatides</b> en réalisant des chiasmas. On obtient des chromosomes <b>recombinés</b>.` },
        { p: `Ce phénomène est le <b>crossing-over</b>, appelé aussi <b>enjambement</b>, à l'origine d'un brassage intrachromosomique entre les <b>allèles</b> de paires homologues. Il se produit en prophase I. Il permet une recombinaison entre les différents allèles.` },
        { key: [`Crossing-over = échange de portions de chromatides entre chromosomes homologues, en prophase I, au niveau des chiasmas.`, `Résultat : chromosomes recombinés, nouvelles combinaisons d'allèles.`] },
        { p: `<b>Exemple.</b> Un chromosome porte A et B ; son homologue porte a et b. Sans crossing-over, les gamètes ont soit AB, soit ab. Avec un crossing-over entre les deux gènes, on obtient aussi des chromosomes <b>Ab</b> et <b>aB</b> : de nouvelles combinaisons.` },
        { table: { head: [``, `Interchromosomique`, `Intrachromosomique`], rows: [
          [`Quand ?`, `Anaphase I`, `Prophase I`],
          [`Mécanisme`, `Répartition aléatoire des chromosomes de chaque paire`, `Crossing-over (échange de portions de chromatides) aux chiasmas`],
          [`Brasse`, `Les chromosomes entiers (gènes de paires différentes)`, `Les allèles portés par un même chromosome`],
          [`Résultat`, `2ⁿ gamètes`, `Chromosomes recombinés`] ] } },
        { warn: `Le crossing-over échange des portions de chromatides entre <b>chromosomes homologues</b>, pas entre chromosomes de paires différentes.` },
        { p: `<i>Hors cours.</i> Sur la page de ton cahier consacrée à la structure du chromosome, tu as un schéma de chromosomes bivalents avec chiasma. Il illustre exactement cette notion : à rapprocher de la prophase I.` },
        { check: { q: `À quel moment se produit le crossing-over ?`, o: [`En prophase I`, `En anaphase I`, `En anaphase II`, `En télophase II`], a: 0, why: `Le crossing-over a lieu en prophase I, entre chromosomes homologues appariés.` } },
        { check: { q: `Un chromosome AB et son homologue ab échangent un fragment. Quels chromosomes recombinés obtient-on ?`, o: [`AB et ab`, `Ab et aB`, `AA et bb`, `aa et BB`], a: 1, why: `L'échange des portions donne Ab et aB, nouvelles combinaisons d'allèles.` } }
      ] },

      { title: `Fécondation et diversité génétique`, short: `Fécondation`, topic: `Brassage génétique`, blocks: [
        { p: `La méiose réalise un véritable <b>brassage génétique</b> au moment de la formation des gamètes. Avec la <b>fécondation</b>, qui réunit de façon aléatoire un gamète mâle et un gamète femelle, la diversité augmente encore.` },
        { p: `La reproduction sexuée a pour conséquence la <b>variabilité et l'unicité des individus</b> au sein des populations. La fécondation permet de réunir de façon totalement aléatoire deux gamètes d'origine différente. Ainsi, le nombre de recombinaisons différentes pour le zygote (l'œuf) s'élève à 2²³ × 2²³ = 2⁴⁶ = 4²³.` },
        { table: { head: [`Étape`, `Rôle`], rows: [
          [`Méiose`, `Passage de 2n à n ; brassage (inter et intra)`],
          [`Fécondation`, `Retour à 2n ; réunion aléatoire de deux gamètes`] ] } },
        { key: [`Méiose + fécondation = alternance 2n → n → 2n : le nombre de chromosomes de l'espèce reste constant d'une génération à l'autre.`, `La reproduction sexuée produit de la variabilité : chaque individu est unique.`] },
        { check: { q: `Combien de zygotes différents sont possibles chez l'être humain (sans crossing-over) ?`, o: [`2²³`, `2⁴⁶`, `46`, `23`], a: 1, why: `2²³ × 2²³ = 2⁴⁶ = 4²³.` } }
      ] },

      { title: `Mitose ou méiose ? (tableau de synthèse)`, short: `Mitose / méiose`, topic: `Mitose et méiose`, blocks: [
        { p: `<i>Tableau de synthèse construit à partir de ton cours (hors cahier).</i>` },
        { table: { head: [`Critère`, `Mitose`, `Méiose`], rows: [
          [`Cellules concernées`, `Cellules somatiques (et cellules en croissance)`, `Cellules sexuelles dans les gonades`],
          [`Nombre de divisions`, `1`, `2 (méiose I et II) sans réplication entre elles`],
          [`Cellules obtenues`, `2`, `4`],
          [`Nombre de chromosomes`, `2n → 2n`, `2n → n`],
          [`Appariement des homologues`, `Non`, `Oui (prophase I, tétrades, chiasmas)`],
          [`Anaphase`, `Les chromatides se séparent`, `I : les homologues ; II : les chromatides`],
          [`Crossing-over`, `Non`, `Oui, en prophase I`],
          [`Cellules filles`, `Identiques entre elles et à la mère`, `Différentes entre elles et de la mère`],
          [`Rôle`, `Croissance, renouvellement, cicatrisation`, `Gamétogenèse, brassage génétique`] ] } },
        { warn: `En mitose, les homologues ne s'apparient pas. C'est la différence la plus testée à l'examen.` },
        { check: { q: `Quelle est la différence essentielle entre l'anaphase de mitose et l'anaphase I de méiose ?`, o: [`Rien`, `Mitose : séparation des chromatides ; anaphase I : séparation des homologues`, `Mitose : séparation des homologues ; anaphase I : séparation des chromatides`, `La mitose n'a pas d'anaphase`], a: 1, why: `Mitose : le centromère se divise, les chromatides se séparent. Anaphase I : les centromères ne se divisent pas, les homologues se séparent.` } }
      ] },

      { title: `À retenir pour l'examen`, short: `À retenir`, topic: `Méiose : phases`, blocks: [
        { key: [`Méiose = deux divisions (réductionnelle I, équationnelle II), 4 cellules à n chromosomes, dans les gonades.`, `Prophase I : bivalents, tétrades, chiasmas. Anaphase I : les homologues se séparent (centromères non divisés). Intersynèse : pas de réplication. Anaphase II : les centromères se divisent.`, `ADN : Q → 2Q (S) → Q (anaphase I) → Q/2 (anaphase II).`, `Brassage interchromosomique : 2ⁿ (n = 23 : 8 388 608). Brassage intrachromosomique : crossing-over, en prophase I.`, `Fécondation : 2²³ × 2²³ = 2⁴⁶ = 4²³ zygotes possibles.`] },
        { p: `<b>Erreurs fréquentes</b>` },
        { ul: [`Dire que les chromatides se séparent en anaphase I.`, `Oublier qu'il n'y a pas de réplication entre les deux divisions.`, `Écrire que la méiose donne deux cellules.`, `Confondre n et 2n, ou chromosome et chromatide.`, `Appliquer 2ⁿ en comptant n comme le nombre de chromosomes plutôt que de paires.`, `Attribuer le crossing-over à l'anaphase.`] }
      ] },

      { title: `Exercices corrigés`, short: `Exercices`, topic: `Méiose : phases`, blocks: [
        { ex: { q: `<b>Exercice 1.</b> Une cellule a 2n = 6. Complète le nombre de chromosomes et de chromatides, et l'ADN (Q, 2Q, Q/2) : G₁, métaphase I, fin de télophase I (par cellule), anaphase II, cellule fille finale.`,
          answer: `<div class="tablewrap"><table><tr><th>Étape</th><th>Chromosomes</th><th>Chromatides par chromosome</th><th>ADN par cellule</th></tr><tr><td>G₁</td><td>6</td><td>1</td><td>Q</td></tr><tr><td>Métaphase I</td><td>6 (3 tétrades)</td><td>2</td><td>2Q</td></tr><tr><td>Fin télophase I (par cellule)</td><td>3</td><td>2</td><td>Q</td></tr><tr><td>Anaphase II (par cellule)</td><td>6 (3 par pôle)</td><td>1</td><td>Q</td></tr><tr><td>Cellule fille finale</td><td>3</td><td>1</td><td>Q/2</td></tr></table></div><p>Piège : en anaphase II, la cellule a momentanément 6 chromosomes à une chromatide.</p>` } },
        { ex: { q: `<b>Exercice 2.</b> Une espèce a 2n = 8. Combien de gamètes différents (sans crossing-over) ? Combien de zygotes différents possibles ?`,
          answer: `<ol><li>n = 4 paires : 2⁴ = <b>16</b> gamètes différents.</li><li>Zygotes : 16 × 16 = 2⁸ = <b>256</b>.</li></ol>` } },
        { ex: { q: `<b>Exercice 3.</b> Compare l'anaphase de la mitose, l'anaphase I et l'anaphase II.`,
          answer: `<ul><li>Mitose : les centromères se divisent, les chromatides se séparent.</li><li>Anaphase I : les centromères ne se divisent pas ; les chromosomes homologues (à deux chromatides) se séparent.</li><li>Anaphase II : comme en mitose, les centromères se divisent et les chromatides migrent.</li></ul>` } },
        { ex: { q: `<b>Exercice 4 (niveau examen).</b> Trace et interprète la courbe de l'ADN pendant la méiose d'une cellule diploïde. Pourquoi les cellules obtenues sont-elles haploïdes ?`,
          answer: `<ol><li>t₀–t₁ : Q constante (G₁, noyau 2n).</li><li>t₁–t₂ : Q → 2Q, réplication (phase S).</li><li>t₂–t₃ : 2Q constante (G₂).</li><li>t₃–t₄ : chute 2Q → Q, ascension polaire des homologues (anaphase I).</li><li>t₄–t₅ : chute Q → Q/2, ascension polaire des chromatides (anaphase II).</li></ol><p><b>Conclusion</b> : l'ADN s'est répliqué une seule fois mais la cellule s'est divisée deux fois : chaque cellule fille a Q/2 d'ADN et n chromosomes, elle est haploïde.</p>` } },
        { ex: { q: `<b>Exercice 5.</b> Un chromosome porte les allèles A et B, son homologue porte a et b. Un crossing-over se produit entre les deux gènes. Quels gamètes peut-on obtenir ? Que prouve la présence des gamètes Ab et aB ?`,
          answer: `<ol><li>Sans échange : AB et ab (gamètes parentaux).</li><li>Avec crossing-over : Ab et aB en plus (gamètes recombinés).</li><li>La présence de Ab et aB prouve qu'un échange de portions de chromatides a eu lieu entre homologues : brassage intrachromosomique.</li></ol>` } }
      ] }
    ]
  });
})(window.BIOLAB);
