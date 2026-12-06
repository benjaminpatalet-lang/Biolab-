/*
 * BIOLAB — quizdata.js
 * Banque de questions. Champs : m = module, t = notion (pour « à revoir »), l = niveau (1 facile,
 * 2 moyen, 3 difficile), k = type (qcm | vf | comp | schema), q = énoncé, o = propositions,
 * a = indice de la bonne réponse, e = explication, w = explication des distracteurs (même
 * ordre que o, '' pour la bonne réponse), f = schéma associé {scene, step}.
 */
(function (B) {
  'use strict';
  var list = [], n = 0;
  function Q(m, t, l, k, q, o, a, e, w, f) {
    n++; list.push({ id: 'q' + (n < 10 ? '00' : n < 100 ? '0' : '') + n, m: m, t: t, l: l, k: k, q: q, o: o, a: a, e: e, w: w || null, f: f || null });
  }
  var VF = ['Vrai', 'Faux'];

  /* ---------------- Module A : cellule et chromosomes ---------------- */
  Q('cellule', 'Cellule et noyau', 1, 'qcm', 'Où se trouve l\'ADN dans une cellule eucaryote ?', ['Dans le noyau', 'Dans le cytoplasme uniquement', 'Dans la membrane', 'Dans les ribosomes'], 0,
    'L\'ADN est contenu dans le noyau (les mitochondries en contiennent aussi un peu, mais l\'essentiel de l\'information génétique est nucléaire).');
  Q('cellule', 'Chromosomes et chromatides', 1, 'vf', 'Chromatine et chromosomes sont deux états de condensation du même ADN.', VF, 0,
    'La chromatine est l\'ADN décondensé (interphase) ; les chromosomes sont l\'ADN condensé visible pendant la division.');
  Q('cellule', 'Chromosomes et chromatides', 1, 'qcm', 'Combien de molécules d\'ADN contient un chromosome à deux chromatides ?', ['Une', 'Deux', 'Quatre', 'Aucune'], 1,
    'Après la réplication, chaque chromosome contient deux molécules d\'ADN identiques, une par chromatide.');
  Q('cellule', 'Chromosomes et chromatides', 2, 'qcm', 'Une cellule a 2n = 6 chromosomes. Juste après la réplication de l\'ADN, elle contient :', ['6 chromosomes et 6 chromatides', '6 chromosomes et 12 chromatides', '12 chromosomes et 12 chromatides', '12 chromosomes et 24 chromatides'], 1,
    'La réplication double le nombre de chromatides (12) mais pas le nombre de chromosomes (6) : chaque chromosome possède deux chromatides.',
    ['Il y a 12 chromatides après réplication, pas 6.', '', 'Le nombre de chromosomes ne change pas à la réplication.', 'Ni les chromosomes ni les chromatides ne sont multipliés par 4.']);
  Q('cellule', 'Homologues et ploïdie', 1, 'qcm', 'Deux chromosomes homologues sont :', ['Deux chromatides d\'un même chromosome', 'Deux chromosomes de même taille portant les mêmes gènes, l\'un maternel et l\'autre paternel', 'Deux copies identiques issues d\'une réplication', 'Deux chromosomes de paires différentes'], 1,
    'Les homologues forment une paire : mêmes gènes aux mêmes emplacements, un hérité de chaque parent.',
    ['Ce sont des chromatides sœurs, pas des homologues.', '', 'Cela décrit les chromatides sœurs.', 'Les homologues appartiennent à la MÊME paire.']);
  Q('cellule', 'Homologues et ploïdie', 2, 'vf', 'Deux chromosomes homologues portent toujours exactement les mêmes allèles.', VF, 1,
    'Ils portent les mêmes gènes, mais pas forcément les mêmes allèles (versions du gène) : par exemple A sur l\'un, a sur l\'autre.');
  Q('cellule', 'Homologues et ploïdie', 1, 'qcm', 'Une cellule somatique humaine a 2n = 46. Un gamète humain contient :', ['46 chromosomes', '23 chromosomes', '92 chromosomes', '2 chromosomes'], 1,
    'Un gamète est haploïde : n = 23, un chromosome de chacune des 23 paires.');
  Q('cellule', 'Chromosomes et chromatides', 2, 'qcm', 'Quelle structure maintient ensemble les deux chromatides sœurs ?', ['Le fuseau', 'Le centromère', 'L\'enveloppe nucléaire', 'Le nucléole'], 1,
    'Le centromère est la région où les chromatides sœurs sont attachées ; c\'est aussi le point d\'ancrage des fibres du fuseau.');

  /* ---------------- Chapitre 1 : organisation de la cellule (cours du professeur) ---------------- */
  Q('cellule', 'Cellule animale et végétale', 1, 'qcm', 'Quel organite est présent dans la cellule animale et absent de la cellule végétale ?', ['Le chloroplaste', 'Le centriole', 'La mitochondrie', 'Le noyau'], 1,
    'Le centriole caractérise la cellule animale. Le chloroplaste est propre à la cellule végétale ; mitochondrie et noyau sont communs.', ['Il est propre à la cellule végétale.', '', 'Elle existe dans les deux types de cellules.', 'Il existe dans les deux types de cellules.']);
  Q('cellule', 'Cellule animale et végétale', 1, 'qcm', 'La membrane pectocellulosique est constituée de :', ['Lipides et protéines', 'Cellulose et pectine', 'Amidon et glycogène', 'ADN et ARN'], 1,
    'Cellulose et pectine, d\'où son nom. Elle assure la rigidité de la cellule végétale.', ['Cela décrit la membrane plasmique.', '', 'Ce sont des réserves glucidiques.', 'Ce sont des acides nucléiques.']);
  Q('cellule', 'Cellule animale et végétale', 1, 'vf', 'La cellule végétale ne possède pas de mitochondries.', VF, 1,
    'Faux : elle en possède, comme la cellule animale. Elle a en plus des chloroplastes.');
  Q('cellule', 'Cellule animale et végétale', 1, 'qcm', 'Quelle est la réserve glucidique de la cellule animale ?', ['Amidon', 'Glycogène', 'Huile', 'Graisse'], 1,
    'Glycogène chez l\'animal, amidon chez le végétal. Les réserves lipidiques sont la graisse (animal) et l\'huile (végétal).');
  Q('cellule', 'Organites : énergie', 1, 'qcm', 'Où se déroule la respiration cellulaire ?', ['Dans le noyau', 'Dans la mitochondrie', 'Dans le lysosome', 'Dans la vacuole'], 1,
    'La mitochondrie est le siège de la respiration cellulaire, qui produit de l\'ATP : c\'est la centrale énergétique.');
  Q('cellule', 'Organites : énergie', 2, 'qcm', 'Les invaginations de la membrane interne du chloroplaste sont :', ['Des crêtes perpendiculaires au grand axe', 'Des thylakoïdes parallèles au grand axe', 'Des dictyosomes', 'Des plasmodesmes'], 1,
    'Dans le chloroplaste, les invaginations sont parallèles au grand axe (thylakoïdes, empilés en grana). Les crêtes perpendiculaires sont celles de la mitochondrie.');
  Q('cellule', 'Organites : énergie', 2, 'qcm', 'Quel point est commun à la mitochondrie et au chloroplaste ?', ['La photosynthèse', 'La présence d\'ADN et de ribosomes', 'La présence de thylakoïdes', 'Une membrane unique'], 1,
    'Les deux ont une double membrane, un espace intermembranaire, des ribosomes et de l\'ADN.');
  Q('cellule', 'Organites : synthèse', 1, 'qcm', 'Où sont synthétisés les hormones stéroïdes et le cholestérol ?', ['RER', 'REL', 'Lysosome', 'Ribosome libre'], 1,
    'Le réticulum endoplasmique lisse synthétise les composés lipidiques : phospholipides, cholestérol, hormones stéroïdes.');
  Q('cellule', 'Organites : synthèse', 2, 'qcm', 'Quel organite conditionne et exporte les substances fabriquées par le RE ?', ['Le lysosome', 'L\'appareil de Golgi', 'La mitochondrie', 'Le peroxysome'], 1,
    'L\'appareil de Golgi (dictyosomes) contrôle, conditionne et exporte ; il est très développé dans les cellules sécrétrices.');
  Q('cellule', 'Organites : fonctions', 1, 'qcm', 'Le lysosome intervient dans :', ['La photosynthèse', 'La dégradation de molécules', 'La production d\'ATP', 'La synthèse des lipides'], 1,
    'Rempli d\'enzymes digestives, il dégrade acides nucléiques, protéines, lipides et polysaccharides.');
  Q('cellule', 'Organites : fonctions', 2, 'qcm', 'Une cellule est dans un milieu plus concentré qu\'elle. L\'eau :', ['Entre dans la cellule', 'Sort de la cellule', 'Ne bouge pas', 'Devient du glycogène'], 1,
    'Osmose : l\'eau passe de la solution la moins concentrée (la cellule) vers la plus concentrée (le milieu).');
  Q('cellule', 'Organites : fonctions', 3, 'comp', 'Une cellule sécrète en grande quantité une hormone protéique. Quel enchaînement d\'organites est correct ?', ['Golgi → ribosomes du RER → membrane plasmique', 'Ribosomes du RER → appareil de Golgi → membrane plasmique', 'Lysosome → RER → noyau', 'Chloroplaste → Golgi → vacuole'], 1,
    'La protéine est fabriquée sur les ribosomes du RER, conditionnée par Golgi, puis exportée par fusion des vésicules de sécrétion avec la membrane plasmique.');
  Q('cellule', 'Cellule animale et végétale', 3, 'comp', 'Pourquoi une cellule végétale placée dans l\'eau pure n\'éclate-t-elle pas ?', ['Parce que l\'eau ne peut pas entrer', 'Parce que la membrane pectocellulosique, rigide, la soutient', 'Parce que les chloroplastes absorbent l\'eau', 'Parce que le noyau régule la pression'], 1,
    'L\'eau entre dans la vacuole par osmose, mais la membrane pectocellulosique, squelettique, soutient la cellule.');

  /* ---------------- Module B : mitose ---------------- */
  Q('mitose', 'Mitose : résultat', 1, 'qcm', 'Une mitose produit :', ['Deux cellules filles identiques à la cellule mère', 'Quatre cellules haploïdes', 'Deux cellules haploïdes différentes', 'Une cellule à 4n chromosomes'], 0,
    'La mitose conserve le nombre de chromosomes (2n → 2n) et l\'information génétique : deux cellules filles génétiquement identiques.');
  Q('mitose', 'Mitose : phases', 1, 'qcm', 'À quel moment l\'ADN est-il répliqué avant une mitose ?', ['En prophase', 'En métaphase', 'En interphase (phase S)', 'En télophase'], 2,
    'La réplication a lieu en interphase, avant que la division commence.');
  Q('mitose', 'Mitose : phases', 1, 'qcm', 'Que se sépare-t-il à l\'anaphase d\'une mitose ?', ['Les chromosomes homologues', 'Les chromatides sœurs', 'Les deux brins d\'ADN', 'Les deux noyaux'], 1,
    'Les centromères se divisent et les chromatides sœurs migrent vers des pôles opposés. Les homologues ne s\'apparient pas en mitose.');
  Q('mitose', 'Mitose : phases', 1, 'vf', 'En métaphase, les chromosomes sont alignés sur la plaque équatoriale.', VF, 0,
    'C\'est la caractéristique de la métaphase : centromères dans le plan équatorial, chromosomes au maximum de leur condensation.');
  Q('mitose', 'Mitose : phases', 2, 'qcm', 'Quel est l\'ordre correct des phases de la mitose ?', ['Prophase, anaphase, métaphase, télophase', 'Prophase, métaphase, anaphase, télophase', 'Métaphase, prophase, anaphase, télophase', 'Prophase, métaphase, télophase, anaphase'], 1,
    'Mnémotechnique : PMAT — Prophase, Métaphase, Anaphase, Télophase (la prométaphase se place entre prophase et métaphase).');
  Q('mitose', 'Mitose : phases', 2, 'qcm', 'Une cellule 2n = 4 est en métaphase de mitose. Elle contient :', ['4 chromosomes et 4 chromatides', '4 chromosomes et 8 chromatides', '8 chromosomes et 8 chromatides', '2 chromosomes et 4 chromatides'], 1,
    'Les 4 chromosomes ont été répliqués : ils ont chacun deux chromatides, soit 8 chromatides.');
  Q('mitose', 'Mitose : phases', 2, 'schema', 'Quelle phase ce schéma représente-t-il ? (chromosomes séparés en deux lots aux pôles, fuseau encore visible, pas de noyaux)', ['Métaphase', 'Fin d\'anaphase', 'Télophase', 'Prophase'], 1,
    'Deux lots complets de chromosomes à une chromatide sont aux pôles, mais les enveloppes nucléaires ne sont pas encore reformées : fin d\'anaphase.',
    ['En métaphase les chromosomes sont alignés au centre.', '', 'En télophase les noyaux se reforment autour des lots.', 'En prophase les chromosomes viennent de se condenser, le fuseau se forme.'], { scene: 'mitose', step: 6 });
  Q('mitose', 'Mitose : phases', 2, 'schema', 'Dans ce schéma d\'une cellule 2n = 4, combien y a-t-il de chromosomes et de chromatides ?', ['4 chromosomes, 4 chromatides', '4 chromosomes, 8 chromatides', '8 chromosomes, 8 chromatides', '2 chromosomes, 8 chromatides'], 1,
    'On compte les centromères pour les chromosomes (4) et les bras doubles pour les chromatides (8).', null, { scene: 'mitose', step: 4 });
  Q('mitose', 'Mitose : résultat', 3, 'comp', 'Pourquoi les deux cellules filles ont-elles la même information génétique que la cellule mère ?', ['Parce que les homologues se séparent', 'Parce que l\'ADN est répliqué avant la division et que les chromatides sœurs se répartissent une à une dans chaque cellule', 'Parce qu\'il y a un crossing-over', 'Parce que la cellule fabrique de l\'ADN pendant la cytocinèse'], 1,
    'Deux faits suffisent : réplication préalable (deux copies identiques) + séparation des chromatides sœurs (chaque cellule fille en reçoit une).',
    ['La séparation des homologues est propre à la méiose I.', '', 'Le crossing-over appartient à la méiose.', 'L\'ADN est répliqué avant, pas pendant la cytocinèse.']);
  Q('mitose', 'Mitose : phases', 2, 'vf', 'Pendant la mitose, les chromosomes homologues s\'apparient en bivalents.', VF, 1,
    'L\'appariement des homologues en bivalents n\'existe qu\'en prophase I de la méiose.');
  Q('mitose', 'Mitose : phases', 3, 'qcm', 'À la fin de l\'anaphase (avant la cytocinèse), une cellule 2n = 4 contient au total :', ['4 chromosomes à 2 chromatides', '8 chromosomes à 1 chromatide', '4 chromosomes à 1 chromatide', '8 chromosomes à 2 chromatides'], 1,
    'Les 8 chromatides sont devenues 8 chromosomes à une chromatide : 4 à chaque pôle.');
  Q('mitose', 'Mitose : phases', 1, 'qcm', 'La cytocinèse correspond à :', ['La division du cytoplasme', 'La réplication de l\'ADN', 'La condensation des chromosomes', 'La séparation des chromatides'], 0,
    'La cytocinèse sépare le cytoplasme et donne les deux cellules filles.');

  /* ---------------- Chapitre 4 : transmission conforme (cours du professeur) ---------------- */
  Q('mitose', 'Mitose : phases', 1, 'qcm', 'Pendant quelle phase de la mitose les chromosomes sont-ils disposés sur la plaque équatoriale ?', ['Prophase', 'Métaphase', 'Anaphase', 'Télophase'], 1,
    'En métaphase, les centromères sont fixés au fuseau dans le plan équatorial : c\'est le meilleur moment pour réaliser le caryotype.');
  Q('mitose', 'Mitose : phases', 1, 'qcm', 'Qu\'appelle-t-on ascension polaire ?', ['La montée des chromosomes vers l\'équateur', 'La migration des chromatides vers les pôles par raccourcissement des fibres chromosomiques', 'La formation du fuseau', 'La disparition du nucléole'], 1,
    'En anaphase, chaque chromatide se dirige vers un pôle : c\'est l\'ascension polaire.');
  Q('mitose', 'Mitose : phases', 2, 'qcm', 'Quel événement caractérise la télophase ?', ['Individualisation des chromosomes', 'Disposition en plan équatorial', 'Reconstitution de la membrane nucléaire et du nucléole, puis division du cytoplasme', 'Réplication de l\'ADN'], 2,
    'En télophase les noyaux se reconstituent ; la cytodiérèse divise le cytoplasme.');
  Q('mitose', 'Mitose : phases', 2, 'qcm', 'Comment se fait la cytodiérèse chez une cellule végétale ?', ['Par étranglement équatorial', 'Par un phragmoplaste', 'Par un aster', 'Elle ne se fait pas'], 1,
    'La paroi squelettique empêche l\'étranglement : le phragmoplaste (vésicules golgiennes) forme la nouvelle paroi.');
  Q('mitose', 'Mitose : phases', 2, 'qcm', 'Chez les végétaux supérieurs, d\'où partent les fibres du fuseau ?', ['Des asters', 'Des calottes polaires', 'Du nucléole', 'Des centrioles'], 1,
    'Pas de centrosomes ni d\'asters : le fuseau se forme à partir des calottes polaires.');
  Q('mitose', 'Mitose : phases', 3, 'qcm', 'Une cellule 2n = 6 est en anaphase. Combien de chromosomes (à une chromatide) compte-t-on dans la cellule ?', ['3', '6', '12', '24'], 2,
    'Les 6 chromosomes à 2 chromatides donnent 12 chromatides séparées, donc 12 chromosomes à une chromatide (6 par pôle).');
  Q('mitose', 'Mitose : résultat', 1, 'qcm', 'Quel rôle la colchicine joue-t-elle en agronomie ?', ['Elle empêche la formation du fuseau achromatique', 'Elle accélère la réplication', 'Elle détruit l\'ADN', 'Elle forme le phragmoplaste'], 0,
    'Elle bloque la mitose alors que l\'ADN est doublé : on obtient une polyploïdie.');
  Q('mitose', 'Mitose : résultat', 2, 'qcm', 'Quelle est l\'importance de la mitose chez l\'embryon ?', ['Former les gamètes', 'Augmenter rapidement le nombre de cellules et édifier un organisme pluricellulaire', 'Réduire le nombre de chromosomes', 'Brasser les gènes'], 1,
    'Les mitoses embryonnaires conduisent à l\'augmentation rapide du nombre de cellules.');
  Q('mitose', 'Mitose : phases', 1, 'qcm', 'Pendant quelle période la quantité d\'ADN d\'une cellule passe-t-elle de Q à 2Q ?', ['G₁', 'S', 'G₂', 'M'], 1,
    'En phase S (synthèse ou duplication de l\'ADN).');
  Q('mitose', 'Mitose : phases', 2, 'qcm', 'Que représente la phase G₀ ?', ['Une phase de la mitose', 'Une phase hors du cycle pour les cellules non engagées dans la division', 'La phase de réplication', 'La phase de contrôle final'], 1,
    'Les cellules non engagées dans la division sont dans une phase hors du cycle : G₀.');
  Q('mitose', 'Caryotype', 1, 'qcm', 'Qu\'est-ce qu\'un caryotype ?', ['L\'ensemble des gènes d\'une cellule', 'L\'ensemble des chromosomes d\'une espèce rangés par paires et par taille décroissante', 'Un type de noyau', 'Un schéma du fuseau'], 1,
    'Le caryotype est le classement des chromosomes par paires et par taille.');
  Q('mitose', 'Caryotype', 1, 'qcm', 'Quelle est la formule chromosomique d\'un homme ?', ['44 autosomes + XX', '44 autosomes + XY', '46 autosomes + XY', '23 autosomes + XY'], 1,
    '44 autosomes + XY : 46 chromosomes, soit 23 paires.');
  Q('mitose', 'Caryotype', 2, 'qcm', 'Une espèce a 2n = 64 (cheval). Que vaut n ?', ['16', '32', '64', '128'], 1,
    'n = 32 paires de chromosomes (cellules haploïdes : 32 chromosomes).');
  Q('mitose', 'Caryotype', 2, 'vf', 'Les autosomes sont les chromosomes sexuels.', VF, 1,
    'Faux : les autosomes sont les chromosomes des cellules du corps ; les chromosomes sexuels sont les gonosomes.');
  Q('mitose', 'Mitose : phases', 3, 'comp', 'Pourquoi la mitose assure-t-elle le maintien du caryotype d\'une cellule à l\'autre ?', ['Parce que l\'ADN doublé en phase S est réparti également entre les deux cellules filles', 'Parce que les homologues se séparent', 'Parce que le nombre de chromosomes est divisé par deux', 'Parce que le crossing-over a lieu'], 0,
    'La quantité d\'ADN doublée est répartie de façon égale : chaque cellule fille retrouve Q et le même caryotype.');
  Q('replication', 'Réplication', 1, 'qcm', 'Comment s\'appellent les points où commence le dégrafage des deux brins ?', ['Centromères', 'Yeux de réplication', 'Codons', 'Chiasmas'], 1,
    'Le dégrafage commence à des points appelés yeux de réplication.');
  Q('replication', 'Réplication', 2, 'qcm', 'Pourquoi dit-on que la réplication est semi-conservative ?', ['Chaque molécule-fille contient un brin ancien et un brin néoformé', 'Seule la moitié de l\'ADN est copiée', 'Les deux brins anciens restent ensemble', 'Chaque molécule-fille a deux brins nouveaux'], 0,
    'Chaque molécule-fille garde un brin ancien (brin conservé) et reçoit un brin néoformé.');
  Q('replication', 'Réplication', 2, 'qcm', 'Un brin d\'ADN mère est A G C T. Le brin néoformé complémentaire est :', ['T C G A', 'U C G A', 'A G C T', 'T C G U'], 0,
    'A↔T et G↔C : TCGA. Pas de U dans l\'ADN.');

  /* ---------------- Module C : méiose ---------------- */
  Q('meiose', 'Méiose : divisions', 1, 'qcm', 'À partir d\'une cellule diploïde, la méiose produit :', ['Deux cellules diploïdes identiques', 'Quatre cellules haploïdes génétiquement différentes', 'Quatre cellules diploïdes', 'Deux cellules haploïdes identiques'], 1,
    'Deux divisions successives donnent 4 cellules haploïdes, toutes différentes grâce au brassage.');
  Q('meiose', 'Méiose : divisions', 1, 'vf', 'La méiose comprend deux divisions successives.', VF, 0,
    'Méiose I (réductionnelle) puis méiose II (équationnelle), séparées sans nouvelle réplication.');
  Q('meiose', 'Méiose : divisions', 2, 'qcm', 'Qu\'est-ce qui se sépare en anaphase I ?', ['Les chromatides sœurs', 'Les chromosomes homologues', 'Les brins d\'ADN', 'Les centromères'], 1,
    'Les homologues d\'une paire migrent vers des pôles opposés ; les centromères ne se divisent pas.');
  Q('meiose', 'Méiose : divisions', 2, 'qcm', 'Qu\'est-ce qui se sépare en anaphase II ?', ['Les chromosomes homologues', 'Les chromatides sœurs', 'Les bivalents', 'Les nucléoles'], 1,
    'Comme en mitose, les centromères se divisent et les chromatides sœurs se séparent.');
  Q('meiose', 'Méiose : divisions', 2, 'vf', 'L\'ADN est répliqué entre la méiose I et la méiose II.', VF, 1,
    'Il n\'y a qu\'une seule réplication, avant la méiose I. C\'est ce qui permet de passer de 2n à n puis de partager les chromatides.');
  Q('meiose', 'Brassage génétique', 2, 'qcm', 'Le crossing-over est un échange de segments entre :', ['Chromatides sœurs d\'un même chromosome', 'Chromatides non-sœurs de chromosomes homologues', 'Chromosomes de paires différentes', 'Deux cellules filles'], 1,
    'Il a lieu en prophase I, au niveau des chiasmas du bivalent, entre chromatides non-sœurs.',
    ['Les chromatides sœurs sont identiques : un échange ne changerait rien.', '', 'Il faut des chromosomes homologues appariés.', 'Il se produit à l\'intérieur d\'une cellule, avant sa division.']);
  Q('meiose', 'Brassage génétique', 3, 'qcm', 'Sans crossing-over, combien de types de gamètes un individu 2n = 6 peut-il produire par brassage interchromosomique ?', ['3', '6', '8', '64'], 2,
    '2ⁿ combinaisons avec n = 3 paires : 2³ = 8.',
    ['3 est le nombre de paires, pas de combinaisons.', '6 est 2n.', '', '64 serait 2⁶ : on compte les paires, pas les chromosomes.']);
  Q('meiose', 'Brassage génétique', 2, 'schema', 'Que montre ce schéma de prophase I ?', ['Une séparation des chromatides sœurs', 'Un crossing-over entre chromatides non-sœurs d\'un bivalent', 'Une réplication de l\'ADN', 'Une cytocinèse'], 1,
    'Les deux homologues sont appariés en bivalent et des segments sont échangés aux chiasmas.', null, { scene: 'meiose', step: 3 });
  Q('meiose', 'Méiose : divisions', 2, 'schema', 'Après la télophase I, chaque cellule fille est :', ['Diploïde, chromosomes à 1 chromatide', 'Haploïde, chromosomes à 2 chromatides', 'Haploïde, chromosomes à 1 chromatide', 'Diploïde, chromosomes à 2 chromatides'], 1,
    'Les homologues ont été séparés (n chromosomes) mais les chromatides sœurs sont encore associées : chaque chromosome a 2 chromatides.', null, { scene: 'meiose', step: 6 });
  Q('meiose', 'Brassage génétique', 3, 'comp', 'Pourquoi deux gamètes produits par un même individu sont-ils en général génétiquement différents ?', ['Parce que l\'ADN est réparé au hasard', 'Grâce au crossing-over et à la répartition aléatoire des homologues en anaphase I', 'Parce que la méiose est une mitose rapide', 'Parce que les chromatides sœurs sont différentes'], 1,
    'Deux sources de brassage : intrachromosomique (crossing-over) et interchromosomique (orientation aléatoire des bivalents).');
  Q('meiose', 'Méiose : divisions', 1, 'qcm', 'Combien de chromosomes contient un gamète humain ?', ['46', '23', '92', '44'], 1, 'Un gamète est haploïde : n = 23.');
  Q('meiose', 'Méiose : divisions', 3, 'qcm', 'Quelle étape est propre à la méiose (absente de la mitose) ?', ['La condensation des chromosomes', 'L\'appariement des homologues en bivalents puis leur séparation en anaphase I', 'La séparation des chromatides sœurs', 'La reformation des noyaux'], 1,
    'Les trois autres événements existent aussi en mitose ; seul le comportement des homologues (appariement puis séparation) est spécifique de la méiose I.');

  /* ---------------- Module D : structure de l'ADN ---------------- */
  Q('adn', 'Structure de l\'ADN', 1, 'qcm', 'Quelles sont les quatre bases azotées de l\'ADN ?', ['A, U, G, C', 'A, T, G, C', 'A, T, U, C', 'T, U, G, C'], 1, 'Adénine, thymine, guanine, cytosine. L\'uracile (U) est propre à l\'ARN.');
  Q('adn', 'Structure de l\'ADN', 1, 'qcm', 'Quel est le brin complémentaire de ATGC ?', ['TACG', 'CGTA', 'ATGC', 'UACG'], 0, 'A↔T et G↔C : ATGC → TACG.',
    ['', 'C’est le brin inversé et non complémentaire (A↔T, G↔C position par position).', 'Ce serait le même brin.', 'Il n\'y a pas d\'uracile dans l\'ADN.']);
  Q('adn', 'Structure de l\'ADN', 1, 'vf', 'L\'adénine s\'apparie avec la guanine.', VF, 1, 'A s\'apparie avec T, et G avec C.');
  Q('adn', 'Structure de l\'ADN', 2, 'qcm', 'Combien de liaisons hydrogène unissent G et C ?', ['1', '2', '3', '4'], 2, 'A-T : 2 liaisons ; G-C : 3 liaisons.');
  Q('adn', 'Structure de l\'ADN', 2, 'qcm', 'Où se trouve le squelette sucre-phosphate d\'une molécule d\'ADN ?', ['À l\'intérieur, entre les bases', 'À l\'extérieur de la double hélice', 'Seulement à une extrémité', 'Il n\'y en a pas'], 1,
    'Chaque brin est un squelette sucre-phosphate externe ; les bases pointent vers l\'intérieur et s\'apparient.');
  Q('adn', 'Structure de l\'ADN', 2, 'qcm', 'Un ADN double brin contient 20 % de thymine. Quel est le pourcentage de cytosine ?', ['20 %', '30 %', '40 %', '60 %'], 1,
    'T = A = 20 % donc A + T = 40 %. Il reste 60 % pour G + C, soit 30 % chacun.', ['', '', '', '']);
  Q('adn', 'Structure de l\'ADN', 3, 'qcm', 'Un brin d\'ADN s\'écrit 5′-ATTGCC-3′. Son brin complémentaire, écrit en face de lui et lu de 3′ vers 5′, est :', ['3′-TAACGG-5′', '3′-ATTGCC-5′', '3′-CGGTAA-5′', '3′-UAACGG-5′'], 0,
    'On complète base à base (A↔T, G↔C) : T A A C G G. Les brins sont antiparallèles : le complémentaire se lit de 3′ vers 5′ quand on le place face au brin 5′→3′.',
    ['', 'Cette séquence est identique au brin donné : ce n\'est pas un complémentaire.', 'Cette séquence est inversée, pas complémentaire.', 'L\'uracile n\'existe pas dans l\'ADN.']);
  Q('adn', 'Structure de l\'ADN', 2, 'qcm', 'Un nucléotide d\'ADN est formé de :', ['Un phosphate, un ribose, une base', 'Un phosphate, un désoxyribose, une base', 'Un sucre et un acide aminé', 'Deux bases appariées'], 1, 'Phosphate + désoxyribose + base azotée (A, T, G ou C). Le ribose est le sucre de l\'ARN.');
  Q('adn', 'Structure de l\'ADN', 2, 'vf', 'L\'ADN contient de l\'uracile.', VF, 1, 'L\'uracile remplace la thymine dans l\'ARN.');
  Q('adn', 'Structure de l\'ADN', 3, 'comp', 'Pourquoi une molécule d\'ADN riche en paires G-C résiste-t-elle mieux à la chaleur ?', ['Parce que G-C est liée par 3 liaisons hydrogène, contre 2 pour A-T', 'Parce que G et C sont des purines', 'Parce que G-C contient du ribose', 'Parce que G-C est liée par des liaisons covalentes'], 0,
    'Plus de liaisons hydrogène à rompre : la séparation des brins demande plus d\'énergie.');

  /* ---------------- Chapitre 2 : localisation et nature de l'IG (cours du professeur) ---------------- */
  Q('adn', 'Localisation de l\'IG', 1, 'qcm', 'Dans l\'expérience de l\'amibe sectionnée, la partie qui régénère une amibe entière est :', ['La partie anucléée', 'La partie nucléée', 'Les deux parties', 'Aucune'], 1,
    'La partie nucléée contient le noyau : l\'information génétique est localisée dans le noyau.');
  Q('adn', 'Localisation de l\'IG', 2, 'qcm', 'Dans l\'expérience de Griffith, les souris meurent quand on leur injecte :', ['Des bactéries R vivantes', 'Des bactéries S tuées seules', 'Un mélange de bactéries S tuées et R vivantes', 'Des bactéries R tuées'], 2,
    'Le mélange S tuées + R vivantes tue les souris : les R ont été transformées en S par une substance des S tuées.');
  Q('adn', 'Localisation de l\'IG', 2, 'qcm', 'Quelle substance est à l\'origine de la transformation des bactéries R en S ?', ['Les protéines', 'L\'ADN', 'Les lipides', 'L\'eau'], 1,
    'On en déduit que la substance transformante est l\'ADN.');
  Q('adn', 'Localisation de l\'IG', 1, 'vf', 'Chez les bactéries, l\'ADN est enfermé dans un noyau délimité par une membrane.', VF, 1,
    'Faux : les procaryotes n\'ont pas de véritable noyau ; l\'ADN forme une boucle unique libre dans le cytoplasme.');
  Q('adn', 'Structure de l\'ADN', 1, 'qcm', 'Les travaux de Watson et Crick (1953) ont montré que l\'ADN est :', ['Monocaténaire', 'En double hélice, bicaténaire', 'Formé d\'acides aminés', 'Un sucre'], 1,
    'Deux chaînes désoxyribonucléiques enroulées en double hélice : l\'ADN est bicaténaire.');
  Q('adn', 'Structure de l\'ADN', 2, 'qcm', 'Que montre la règle de Chargaff (1950) ?', ['A = C et T = G', 'A = T et C = G', 'A + T = C + G toujours', 'A = U'], 1,
    'Dans une molécule d\'ADN, la quantité d\'adénine égale celle de thymine et la quantité de cytosine celle de guanine.');
  Q('adn', 'Structure de l\'ADN', 2, 'qcm', 'Une molécule d\'ADN contient 22 % de cytosine. Le pourcentage d\'adénine est :', ['22 %', '28 %', '44 %', '56 %'], 1,
    'C = G = 22 %, donc A + T = 56 % et A = T = 28 %.');
  Q('adn', 'Structure de l\'ADN', 2, 'qcm', 'Quelle liaison est la plus fragile dans l\'ADN et unit les deux brins ?', ['La liaison covalente', 'La liaison hydrogène', 'La liaison ionique', 'La liaison peptidique'], 1,
    'Les liaisons hydrogène entre bases face à face sont plus fragiles que les liaisons covalentes du squelette.');
  Q('adn', 'ADN et ARN', 1, 'qcm', 'Quel sucre contient l\'ARN ?', ['Désoxyribose', 'Ribose', 'Glucose', 'Amidon'], 1,
    'L\'ARN contient du ribose ; l\'ADN contient du désoxyribose.');
  Q('adn', 'ADN et ARN', 1, 'qcm', 'Quelle base remplace la thymine dans l\'ARN ?', ['L\'adénine', 'L\'uracile', 'La guanine', 'La cytosine'], 1,
    'L\'uracile (U) remplace la thymine dans l\'ARN.');
  Q('adn', 'ADN et ARN', 2, 'qcm', 'Quel est le rôle de l\'ARNt ?', ['Constituer le ribosome', 'Faire le lien entre un codon et un acide aminé', 'Stocker l\'IG', 'Réaliser la réplication'], 1,
    'L\'ARNt est l\'adaptateur entre le codon et l\'acide aminé. ARNm : support de l\'IG ; ARNr : constituant des ribosomes.');
  Q('adn', 'ADN et ARN', 2, 'qcm', 'Après coloration au vert de méthyle – pyronine, la chromatine est verte. Elle contient donc :', ['De l\'ARN', 'De l\'ADN', 'Des lipides', 'Du glycogène'], 1,
    'Le vert de méthyle colore l\'ADN en vert, la pyronine l\'ARN en rose.');
  Q('adn', 'Séquences : ADN', 1, 'qcm', 'Quel est le brin complémentaire de A A G C T ?', ['T T C G A', 'T T C G U', 'A A G C T', 'C C T A G'], 0,
    'A↔T et G↔C : TTCGA. Pas de U dans l\'ADN.');
  Q('adn', 'Séquences : transcription', 2, 'qcm', 'Un brin transcrit s\'écrit T A C G G T. L\'ARNm correspondant est :', ['A U G C C A', 'A T G C C A', 'U A C G G U', 'A U G C C U'], 0,
    'T→A, A→U, C→G, G→C, G→C, T→A : AUGCCA.');
  Q('adn', 'ADN et ARN', 3, 'comp', 'Pourquoi dit-on que « l\'ADN fait l\'ARN et l\'ARN fait la protéine » ?', ['Parce que l\'ARN est copié sur l\'ADN par transcription, puis lu par les ribosomes pour fabriquer les protéines par traduction', 'Parce que l\'ADN se transforme en ARN puis en protéine', 'Parce que les protéines fabriquent l\'ADN', 'Parce que l\'ARN est plus long que l\'ADN'], 0,
    'Transcription : ADN → ARNm (dans le noyau). Traduction : ARNm → protéine (au niveau des ribosomes).');

  /* ---------------- Module E : réplication ---------------- */
  Q('replication', 'Réplication', 1, 'qcm', 'À quel moment la réplication de l\'ADN a-t-elle lieu ?', ['Pendant la phase S de l\'interphase', 'Pendant l\'anaphase', 'Pendant la cytocinèse', 'Pendant la traduction'], 0, 'Avant la division, en phase S de l\'interphase.');
  Q('replication', 'Réplication', 1, 'qcm', 'Quelle enzyme ouvre la double hélice ?', ['ADN polymérase', 'Hélicase', 'Ligase', 'ARN polymérase'], 1, 'L\'hélicase rompt les liaisons hydrogène entre les bases.');
  Q('replication', 'Réplication', 1, 'qcm', 'Quel est le rôle de l\'ADN polymérase ?', ['Ouvrir la double hélice', 'Ajouter les nucléotides complémentaires en face du brin matrice', 'Relier les fragments', 'Fabriquer l\'ARN messager'], 1, 'Elle assemble le nouveau brin dans le sens 5′→3′.');
  Q('replication', 'Réplication', 2, 'qcm', 'Que fait la ligase ?', ['Elle sépare les brins', 'Elle relie les fragments du brin synthétisé de façon discontinue', 'Elle lit le code génétique', 'Elle répare la membrane'], 1, 'La ligase soude les fragments pour obtenir un brin continu.');
  Q('replication', 'Réplication', 2, 'qcm', 'Que signifie « réplication semi-conservative » ?', ['Les deux molécules filles sont entièrement neuves', 'Chaque molécule fille contient un brin ancien et un brin nouveau', 'Une molécule fille est entièrement ancienne', 'Seule la moitié de l\'ADN est copiée'], 1,
    'Chaque brin parental sert de matrice : chaque molécule fille conserve un brin d\'origine.',
    ['Ce serait une réplication « dispersive » ou totale, pas semi-conservative.', '', 'Ce serait le modèle conservatif.', 'Tout l\'ADN est copié.']);
  Q('replication', 'Réplication', 2, 'vf', 'Les deux molécules d\'ADN obtenues sont identiques à la molécule mère (en l\'absence d\'erreur).', VF, 0, 'La complémentarité des bases garantit la même séquence.');
  Q('replication', 'Réplication', 3, 'comp', 'Le brin matrice a la séquence 3′-TACGGA-5′. Quelle est la séquence du brin néosynthétisé (lue de 5′ à 3′) ?', ['5′-ATGCCT-3′', '5′-TCCGTA-3′', '5′-AUGCCU-3′', '5′-TACGGA-3′'], 0,
    'On complète base à base (A T G C C T) face au brin matrice ; le brin neuf est antiparallèle, donc lu de 5′ à 3′ il s\'écrit ATGCCT. Pas d\'uracile en réplication.',
    ['', 'Séquence inversée, non complémentaire.', 'L\'uracile n\'existe que dans l\'ARN (transcription).', 'Ce serait la séquence du brin matrice lui-même.']);
  Q('replication', 'Réplication', 3, 'comp', 'Des bactéries sont cultivées sur ¹⁵N (ADN lourd) puis transférées sur ¹⁴N (léger). Après UNE génération, toutes les molécules d\'ADN ont une densité intermédiaire. Ce résultat est compatible avec :', ['Une réplication semi-conservative', 'Une réplication conservative', 'Aucun modèle', 'Une absence de réplication'], 0,
    'Dans le modèle conservatif on obtiendrait une molécule lourde et une légère (deux bandes). Une seule bande intermédiaire correspond à des molécules à un brin lourd et un brin léger (Meselson et Stahl).');
  Q('replication', 'Réplication', 2, 'schema', 'Ce schéma de fin de réplication montre que chaque molécule fille contient :', ['Deux brins anciens', 'Deux brins neufs', 'Un brin ancien et un brin neuf', 'Un brin d\'ARN'], 2,
    'Les brins neufs (en pointillés jaunes) sont associés à un brin ancien : réplication semi-conservative.', null, { scene: 'replication', step: 5 });

  /* ---------------- Module F : mutations ---------------- */
  Q('mutations', 'Mutations', 1, 'qcm', 'Une substitution est :', ['L\'ajout d\'un nucléotide', 'La perte d\'un nucléotide', 'Le remplacement d\'un nucléotide par un autre', 'Une modification du nombre de chromosomes'], 2, 'La longueur de la séquence ne change pas.');
  Q('mutations', 'Mutations', 1, 'vf', 'Toute mutation modifie la protéine.', VF, 1, 'Une mutation silencieuse change l\'ADN mais pas la protéine (code redondant) ; une mutation peut aussi toucher une zone non codante.');
  Q('mutations', 'Mutations', 2, 'qcm', 'Le codon GAA (Glu) devient GAG (Glu). Cette mutation est :', ['Faux-sens', 'Non-sens', 'Silencieuse', 'Un décalage du cadre de lecture'], 2, 'GAA et GAG codent tous deux l\'acide glutamique : la protéine est inchangée.');
  Q('mutations', 'Mutations', 2, 'qcm', 'Le codon GAA (Glu) devient TAA. Cette mutation est :', ['Silencieuse', 'Faux-sens', 'Non-sens', 'En phase'], 2, 'TAA est un codon stop : la traduction s\'arrête prématurément.');
  Q('mutations', 'Mutations', 2, 'qcm', 'Le codon GAA (Glu) devient GTA (Val). Cette mutation est :', ['Silencieuse', 'Faux-sens', 'Non-sens', 'Un décalage du cadre'], 1, 'Un acide aminé (Glu) est remplacé par un autre (Val) : faux-sens.');
  Q('mutations', 'Mutations', 2, 'qcm', 'Qu\'entraîne la délétion d\'un seul nucléotide au milieu d\'un gène ?', ['Un décalage du cadre de lecture', 'Une mutation silencieuse', 'Aucune conséquence', 'La perte exacte d\'un acide aminé'], 0,
    '1 n\'est pas un multiple de 3 : tous les codons situés après la mutation sont modifiés.');
  Q('mutations', 'Mutations', 3, 'qcm', 'Que provoque l\'insertion de 3 nucléotides à l\'intérieur d\'un gène (hors codon stop) ?', ['Un décalage du cadre de lecture', 'Le maintien du cadre : un acide aminé de plus (et éventuellement un changement local)', 'Systématiquement un codon stop', 'Aucune modification de la séquence'], 1,
    '3 est un multiple de 3 : les codons suivants restent lus dans le même cadre.');
  Q('mutations', 'Mutations', 3, 'comp', 'Dans ATGGCTGAATTC…, on insère un T entre ATG et GCT : ATGTGCTGAATTC… Quelle est la séquence protéique obtenue ?', ['Met-Cys, puis arrêt (codon TGA)', 'Met-Ala-Glu-Phe', 'Met-Cys-Trp-Ile', 'Inchangée'], 0,
    'Nouveaux codons : ATG TGC TGA… = Met, Cys, Stop. L\'insertion d\'un nucléotide a décalé le cadre et fait apparaître un stop.');
  Q('mutations', 'Mutations', 2, 'vf', 'Une mutation survenue dans une cellule de la peau sera transmise aux enfants.', VF, 1, 'Seules les mutations des cellules de la lignée germinale (gamètes) peuvent être transmises.');
  Q('mutations', 'Mutations', 2, 'qcm', 'La trisomie 21 (trois chromosomes 21) est :', ['Une mutation génique par substitution', 'Une anomalie chromosomique', 'Une mutation silencieuse', 'Un décalage du cadre de lecture'], 1, 'Elle modifie le nombre de chromosomes, pas la séquence d\'un gène.');
  Q('mutations', 'Mutations', 3, 'qcm', 'Dans la drépanocytose, le codon GAG devient GTG (Glu → Val). Il s\'agit d\'une mutation :', ['Silencieuse', 'Faux-sens', 'Non-sens', 'Par délétion'], 1, 'Un acide aminé est remplacé par un autre : faux-sens (le changement modifie l\'hémoglobine).');
  Q('mutations', 'Mutations', 2, 'qcm', 'Pourquoi certaines substitutions sont-elles silencieuses ?', ['Parce que l\'ADN n\'est pas lu', 'Parce que le code génétique est redondant', 'Parce que la protéine est toujours réparée', 'Parce que l\'ARN corrige l\'erreur'], 1, 'Plusieurs codons peuvent coder le même acide aminé (par exemple GAA et GAG pour Glu).');

  /* ---------------- Chapitre 3 : expression de l'information génétique (cours du professeur) ---------------- */
  Q('proteines', 'Transcription', 1, 'qcm', 'Quelle enzyme réalise la transcription ?', ['L\'ADN polymérase', 'L\'ARN polymérase', 'L\'ARNt synthétase', 'La ligase'], 1,
    'La transcription est réalisée par l\'ARN polymérase, qui écarte les deux brins et fixe les nucléotides libres complémentaires.');
  Q('proteines', 'Transcription', 1, 'qcm', 'Où se déroule la transcription chez les eucaryotes ?', ['Dans le noyau', 'Dans le cytoplasme', 'Dans le lysosome', 'Dans le ribosome'], 0,
    'Dans le noyau. L\'ARNm sort ensuite par un pore nucléaire.');
  Q('proteines', 'Transcription', 2, 'qcm', 'Un brin transcrit s\'écrit T A C G G T. L\'ARNm est :', ['A U G C C A', 'U A C G G U', 'A T G C C A', 'A U G G G U'], 0,
    'T→A, A→U, C→G, G→C, G→C, T→A : AUGCCA.');
  Q('proteines', 'Transcription', 2, 'qcm', 'On dispose du brin non transcrit A T G C C A. Le moyen le plus rapide d\'obtenir l\'ARNm est :', ['Prendre le complément', 'Remplacer les T par des U', 'Écrire la séquence à l\'envers', 'Remplacer les A par des U'], 1,
    'Le brin non transcrit a la même séquence que l\'ARNm, avec des T à la place des U : AUGCCA.');
  Q('proteines', 'Transcription', 2, 'qcm', 'Où est transcrit l\'ARN ribosomal ?', ['Dans le nucléole', 'Dans le cytoplasme', 'Dans le Golgi', 'Dans la mitochondrie uniquement'], 0,
    'L\'ARNr est transcrit dans le noyau, dans un site spécial : le nucléole.');
  Q('proteines', 'Code génétique', 1, 'qcm', 'Un codon est :', ['Un triplet de nucléotides de l\'ARNm', 'Un acide aminé', 'Un triplet de l\'ARNt', 'Une paire de bases'], 0,
    'Un codon est un triplet de nucléotides successifs de l\'ARNm. Le triplet de l\'ARNt est l\'anticodon.');
  Q('proteines', 'Code génétique', 1, 'qcm', 'Quels sont les codons stop ?', ['AUG, UAA, UGA', 'UAA, UAG, UGA', 'CCC, AAA, UAG', 'AUG, UGG, UAG'], 1,
    'UAA, UAG et UGA ne codent aucun acide aminé.');
  Q('proteines', 'Code génétique', 2, 'qcm', 'Le code génétique est dit redondant parce que :', ['Un codon code plusieurs acides aminés', 'Un acide aminé peut être codé par plusieurs codons', 'Les codons se chevauchent', 'Il est le même chez tous les êtres vivants'], 1,
    'Redondance = plusieurs codons pour un même acide aminé.');
  Q('proteines', 'Code génétique', 2, 'qcm', 'Le code génétique est dit non chevauchant parce que :', ['Un nucléotide ne peut appartenir qu\'à un seul codon', 'Il y a des codons stop', 'Il est redondant', 'Il est universel'], 0,
    'Sur la longueur de l\'ARNm, un même nucléotide ne peut pas appartenir à deux codons voisins.');
  Q('proteines', 'Code génétique', 3, 'vf', 'Le code génétique est universel sans aucune exception.', VF, 1,
    'Dans le cours, l\'exception citée est la paramécie, chez qui un codon stop code la glutamine.');
  Q('proteines', 'Traduction', 1, 'qcm', 'L\'anticodon de l\'ARNt qui apporte la méthionine est :', ['AUG', 'UAC', 'TAC', 'CAU'], 1,
    'Le codon AUG est complémentaire de l\'anticodon UAC.');
  Q('proteines', 'Traduction', 2, 'qcm', 'Une liaison peptidique unit :', ['Le COOH d\'un acide aminé et le NH₂ du suivant', 'Deux bases complémentaires', 'Un ARNt et un codon', 'Deux sous-unités du ribosome'], 0,
    'La liaison peptidique relie le groupement COOH d\'un acide aminé au groupement amine NH₂ du suivant.');
  Q('proteines', 'Traduction', 2, 'qcm', 'La terminaison de la traduction est provoquée par :', ['L\'arrivée sur AUG', 'L\'arrivée sur un codon stop', 'Le manque d\'ARNt', 'La fin de la transcription'], 1,
    'Le polypeptide est libéré et les deux sous-unités du ribosome se séparent.');
  Q('proteines', 'Traduction', 2, 'qcm', 'Un ARNm est AUG AAA UGA GCC. La protéine est :', ['Met – Lys – Ala', 'Met – Lys', 'Met – Lys – Stop – Ala', 'Met'], 1,
    'AUG = Met, AAA = Lys, UGA = stop. GCC vient après le stop : il n\'est pas traduit.');
  Q('proteines', 'Traduction', 3, 'comp', 'Pourquoi la traduction peut-elle commencer avant la fin de la transcription chez les procaryotes ?', ['Parce qu\'il n\'y a pas de membrane nucléaire : l\'ADN baigne dans le cytoplasme', 'Parce que leurs ribosomes sont plus gros', 'Parce que leur ARNm n\'a pas de codon stop', 'Parce qu\'ils n\'ont pas d\'ARNt'], 0,
    'Sans membrane nucléaire, les ribosomes lisent les premiers codons de l\'ARNm pendant qu\'il est encore transcrit.');
  Q('proteines', 'Traduction', 3, 'comp', 'Dans le ribosome, que se passe-t-il après la formation de la liaison peptidique entre Met et le 2e acide aminé ?', ['Le ribosome glisse d\'un codon, l\'ARNt libre part, l\'ARNt portant le dipeptide occupe le site P', 'Le ribosome quitte l\'ARNm', 'Les deux sous-unités se séparent', 'L\'ARNt reste fixé au site A'], 0,
    'Le ribosome glisse d\'un codon : le site A est libéré pour recevoir l\'ARNt suivant.');
  /* ---------------- Chapitre 3 : mutations ---------------- */
  Q('mutations', 'Types de mutations', 1, 'qcm', 'Une mutation génique ponctuelle est :', ['Une modification d\'une seule paire de nucléotides', 'Une perte de chromosome', 'Un changement de protéine', 'Une division cellulaire'], 0,
    'Ponctuelle : une seule paire de nucléotides est modifiée.');
  Q('mutations', 'Types de mutations', 1, 'qcm', 'Un codon muté qui code pour le même acide aminé produit une mutation :', ['Non-sens', 'Silencieuse', 'Décalante', 'Faux-sens'], 1,
    'Grâce à la redondance du code, la chaîne polypeptidique ne change pas : mutation silencieuse.');
  Q('mutations', 'Types de mutations', 2, 'qcm', 'AUG devient GUA. Quel type de mutation ?', ['Substitution', 'Inversion', 'Insertion', 'Délétion'], 1,
    'Les bases du triplet sont retournées : inversion (Met → Val).');
  Q('mutations', 'Types de mutations', 2, 'qcm', 'Un codon UAU (Tyr) devient UAA. C\'est une mutation :', ['Silencieuse', 'Faux-sens', 'Non-sens', 'Décalante'], 2,
    'UAA est un codon stop : arrêt prématuré de la synthèse du polypeptide.');
  Q('mutations', 'Types de mutations', 2, 'qcm', 'Pourquoi l\'insertion et la délétion sont-elles dites décalantes ?', ['Parce qu\'elles décalent le cadre de lecture par les ribosomes', 'Parce qu\'elles changent la taille de la cellule', 'Parce qu\'elles créent un codon stop', 'Parce qu\'elles sont toujours silencieuses'], 0,
    'L\'ajout ou la perte d\'une base décale la lecture de tous les codons suivants.');
  Q('mutations', 'Types de mutations', 2, 'qcm', 'Quelles mutations sont qualifiées de neutres ?', ['Non-sens et décalantes', 'Silencieuses et faux-sens conservatrices', 'Insertions et délétions', 'Toutes les mutations'], 1,
    'Elles ne modifient pas la fonction biologique du polypeptide.');
  Q('mutations', 'Types de mutations', 3, 'comp', 'Un gène normal donne Met – Leu – Pro – Ala. Un mutant donne Met – Leu. De quelle mutation s\'agit-il ?', ['Silencieuse', 'Faux-sens conservatrice', 'Non-sens', 'Inversion sans conséquence'], 2,
    'La protéine est raccourcie : un codon stop est apparu. C\'est une mutation non-sens.');
  Q('mutations', 'Types de mutations', 3, 'comp', 'Dans un faux-sens, comment décide-t-on s\'il est conservateur ou non conservateur ?', ['Selon que la fonction du polypeptide change ou non', 'Selon le nombre de bases', 'Selon le chromosome', 'Selon la position du codon stop'], 0,
    'Fonction conservée : conservateur. Fonction modifiée : non conservateur.');

  /* ---------------- Module G : transcription et traduction ---------------- */
  Q('proteines', 'Transcription', 1, 'qcm', 'La transcription produit :', ['Une protéine', 'Un ARN messager', 'Une nouvelle molécule d\'ADN', 'Un acide aminé'], 1, 'Elle copie un gène en ARN messager.');
  Q('proteines', 'Transcription', 1, 'qcm', 'Quelle base est présente dans l\'ARN à la place de la thymine ?', ['Adénine', 'Uracile', 'Guanine', 'Cytosine'], 1, 'L\'ARN contient de l\'uracile (U) qui s\'apparie avec A.');
  Q('proteines', 'Traduction', 1, 'qcm', 'Où la traduction a-t-elle lieu ?', ['Dans le noyau', 'Sur les ribosomes, dans le cytoplasme', 'Dans la membrane nucléaire', 'Dans le chromosome'], 1, 'Les ribosomes lisent l\'ARNm dans le cytoplasme.');
  Q('proteines', 'Transcription', 1, 'qcm', 'Quelle enzyme réalise la transcription ?', ['Hélicase', 'ARN polymérase', 'Ligase', 'ADN polymérase'], 1, 'L\'ARN polymérase lit le brin matrice et assemble l\'ARNm.');
  Q('proteines', 'Transcription', 2, 'comp', 'Le brin matrice est 3′-TACGGA-5′. Quelle est la séquence de l\'ARNm (5′→3′) ?', ['5′-AUGCCU-3′', '5′-ATGCCT-3′', '5′-UACGGA-3′', '5′-TUGCCA-3′'], 0,
    'On apparie base à base : T→A, A→U, C→G, G→C, G→C, A→U : AUGCCU. L\'ARNm a la séquence du brin codant avec U à la place de T.',
    ['', 'Il ne peut pas y avoir de T dans l\'ARN.', 'Ce serait une copie du brin matrice, pas son complémentaire.', 'T ne peut pas figurer dans l\'ARN.']);
  Q('proteines', 'Traduction', 2, 'qcm', 'Le codon AUG est reconnu par l\'anticodon :', ['AUG', 'UAC', 'TAC', 'GCA'], 1, 'L\'anticodon est complémentaire du codon (A↔U, G↔C) : AUG ↔ UAC. Pas de T dans l\'ARN.');
  Q('proteines', 'Code génétique', 2, 'qcm', 'Que code le codon AUG ?', ['Un codon stop', 'La méthionine, au début de la traduction', 'La glycine', 'L\'uracile'], 1, 'AUG est le codon d\'initiation et code la méthionine.');
  Q('proteines', 'Code génétique', 2, 'vf', 'Le code génétique est redondant : plusieurs codons peuvent coder le même acide aminé.', VF, 0, '61 codons pour 20 acides aminés ; 3 codons stop.');
  Q('proteines', 'Traduction', 3, 'comp', 'L\'ARNm 5′-AUGGCUGAAUUCUAA-3′ est traduit. Quelle chaîne est obtenue ?', ['Met-Ala-Glu-Phe', 'Met-Ala-Glu-Phe-Stop (le Stop n\'est pas un acide aminé)', 'Met-Ala-Asp-Phe', 'Met-Gly-Glu-Phe'], 0,
    'AUG GCU GAA UUC UAA = Met-Ala-Glu-Phe puis codon stop : la chaîne a 4 acides aminés.',
    ['', 'Le stop n\'est pas un acide aminé ; ce libellé est trompeur.', 'GAA code Glu (GAU/GAC codent Asp).', 'GCU code Ala (la glycine est codée par GGN).']);
  Q('proteines', 'Traduction', 2, 'schema', 'Quel événement ce schéma montre-t-il ?', ['L\'initiation de la transcription', 'La terminaison de la traduction au codon stop', 'La réplication', 'Une anaphase'], 1,
    'Le ribosome arrive sur UAA : un facteur de terminaison se fixe et la chaîne polypeptidique est libérée.', null, { scene: 'traduction', step: 4 });
  Q('proteines', 'Transcription', 2, 'schema', 'Ce schéma représente :', ['La transcription : ARN polymérase et ARNm en cours de synthèse', 'La traduction', 'La réplication', 'Un crossing-over'], 0,
    'L\'ARN polymérase lit le brin matrice et allonge l\'ARNm (avec de l\'uracile).', null, { scene: 'transcription', step: 2 });
  Q('proteines', 'Traduction', 2, 'qcm', 'Quelle molécule apporte les acides aminés au ribosome ?', ['L\'ARNm', 'L\'ARNt', 'L\'ADN polymérase', 'Le fuseau'], 1, 'Chaque ARNt porte un acide aminé et un anticodon complémentaire d\'un codon.');
  Q('proteines', 'Traduction', 3, 'comp', 'Un gène code une protéine de 100 acides aminés. Quelle est la longueur minimale de la région codante de l\'ARNm, codon stop compris ?', ['300 nucléotides', '303 nucléotides', '100 nucléotides', '306 nucléotides'], 1,
    '100 codons pour les acides aminés (300 nucléotides) + 1 codon stop (3 nucléotides) = 303.');
  Q('proteines', 'Code génétique', 3, 'qcm', 'Combien de codons stop compte le code génétique standard ?', ['1', '2', '3', '4'], 2, 'UAA, UAG et UGA (soit TAA, TAG, TGA sur le brin codant).');

  /* Chapitre 5 — brassage (cours du professeur) */
  Q('meiose', 'Méiose : divisions', 2, 'qcm', 'Comment s\'appelle la brève interphase entre méiose I et méiose II ?', ['G₁', 'Intersynèse', 'Phase S', 'Prophase'], 1, 'L\'intersynèse : il n\'y a pas de duplication d\'ADN.');
  Q('meiose', 'Méiose : divisions', 2, 'qcm', 'Dans quels organes se déroule la méiose ?', ['Tous les organes', 'Les gonades', 'Le foie', 'La peau'], 1, 'Elle ne s\'effectue que dans les gonades (testicules et ovaires).');
  Q('meiose', 'Méiose : divisions', 2, 'qcm', 'Que forme chaque paire de chromosomes homologues appariés en prophase I ?', ['Un chiasma', 'Une tétrade (bivalent)', 'Un fuseau', 'Un nucléole'], 1, 'Deux chromosomes de deux chromatides chacun forment une tétrade.');
  Q('meiose', 'Méiose : divisions', 3, 'qcm', 'Pourquoi les centromères ne se divisent-ils pas en anaphase I ?', ['Ils n\'existent pas', 'Chaque chromosome entier à deux chromatides migre vers un pôle', 'L\'ADN n\'est pas répliqué', 'Le fuseau a disparu'], 1, 'Ce sont des chromosomes entiers qui migrent ; les centromères ne se divisent qu\'en anaphase II.');
  Q('meiose', 'Méiose : divisions', 3, 'vf', 'La méiose II est très comparable à une mitose ordinaire.', VF, 0, 'Les centromères se divisent et les chromatides migrent.');
  Q('meiose', 'Quantité d\'ADN', 3, 'qcm', 'Pendant la méiose, la quantité d\'ADN d\'une cellule passe de Q à :', ['2Q, puis Q, puis Q/2', 'Q, puis 2Q', '2Q, puis Q/2 directement', 'Q/2 puis Q'], 0, 'Réplication (Q → 2Q), anaphase I (→ Q), anaphase II (→ Q/2).');
  Q('meiose', 'Brassage génétique', 2, 'qcm', 'Une cellule a 2n = 8. Combien de gamètes différents par brassage interchromosomique ?', ['4', '8', '16', '64'], 2, 'n = 4 paires : 2⁴ = 16.');
  Q('meiose', 'Brassage génétique', 2, 'qcm', 'Chez l\'être humain, combien de gamètes différents par brassage interchromosomique ?', ['46', '2²³ = 8 388 608', '2⁴⁶', '23²'], 1, 'n = 23 : 2²³.');
  Q('meiose', 'Brassage génétique', 2, 'qcm', 'Le crossing-over se produit :', ['En prophase I', 'En anaphase I', 'En anaphase II', 'En télophase II'], 0, 'Entre chromosomes homologues appariés, aux chiasmas.');
  Q('meiose', 'Brassage génétique', 3, 'qcm', 'Un chromosome AB et son homologue ab échangent un fragment. On obtient aussi :', ['AA et bb', 'Ab et aB', 'aa et BB', 'Rien de nouveau'], 1, 'Chromosomes recombinés Ab et aB.');
  Q('meiose', 'Brassage génétique', 3, 'qcm', 'Nombre de zygotes différents possibles chez l\'homme (sans crossing-over) ?', ['2²³', '2⁴⁶', '46', '23'], 1, '2²³ × 2²³ = 2⁴⁶ = 4²³.');
  Q('meiose', 'Brassage génétique', 3, 'vf', 'Le crossing-over échange des portions de chromatides entre chromosomes de paires différentes.', VF, 1, 'Il a lieu entre chromosomes homologues.');

  B.quizdata = list;
})(window.BIOLAB = window.BIOLAB || {});
