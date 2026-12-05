/*
 * BIOLAB — content.js
 * Contenu pédagogique : liste des modules et fiches de révision.
 * Chaque fiche : définitions, explications simples, étapes à retenir, schémas légendés
 * (vignettes des animations), points pour un devoir, erreurs fréquentes, simplifications.
 */
(function (B) {
  'use strict';

  /* tabs : [identifiant, libellé] — le premier onglet est celui ouvert par défaut */
  var MODULES = [
    { id: 'cellule', letter: 'A', icon: '🔬', title: 'Cellule et organites', sub: 'Organites, cellule animale / végétale, noyau, chromosomes',
      tabs: [['organites', 'Organites'], ['schema', 'Noyau et chromosomes'], ['fiche', 'Fiche']] },
    { id: 'mitose', letter: 'B', icon: '🔄', title: 'Mitose', sub: 'Une cellule → deux cellules identiques',
      tabs: [['anim', 'Animation'], ['fiche', 'Fiche']] },
    { id: 'meiose', letter: 'C', icon: '🎲', title: 'Méiose', sub: 'Une cellule 2n → quatre cellules n',
      tabs: [['anim', 'Animation'], ['fiche', 'Fiche']] },
    { id: 'adn', letter: 'D', icon: '🧬', title: 'ADN, ARN et expériences', sub: 'Localisation, Griffith, double hélice, nucléotides, ARN',
      tabs: [['experiences', 'Expériences'], ['schema', 'Schéma'], ['sequences', 'Séquences'], ['fiche', 'Fiche']] },
    { id: 'replication', letter: 'E', icon: '👯', title: 'Réplication de l\'ADN', sub: 'Hélicase, ADN polymérase, ligase, semi-conservatif',
      tabs: [['anim', 'Animation'], ['fiche', 'Fiche']] },
    { id: 'mutations', letter: 'F', icon: '🧪', title: 'Mutations génétiques', sub: 'Substitution, inversion, insertion, délétion : conséquences',
      tabs: [['labo', 'Laboratoire'], ['fiche', 'Fiche']] },
    { id: 'proteines', letter: 'G', icon: '🏭', title: 'Transcription et traduction', sub: 'De l\'ADN à la protéine',
      tabs: [['trans', 'Transcription'], ['trad', 'Traduction'], ['fiche', 'Fiche']] }
  ];

  var FICHES = {};

  FICHES.cellule = {
    model: 'Modèle utilisé dans tout BIOLAB : une cellule diploïde à 2n = 4 chromosomes (2 paires d\'homologues). Chez l\'être humain : 2n = 46, n = 23.',
    defs: [
      ['Noyau', 'Compartiment de la cellule eucaryote entouré d\'une enveloppe nucléaire ; il contient l\'ADN.'],
      ['ADN', 'Longue molécule en double hélice qui porte l\'information génétique sous forme d\'une séquence de nucléotides.'],
      ['Chromatine', 'ADN associé à des protéines, sous forme de filaments fins et décondensés, visible dans le noyau d\'une cellule qui ne se divise pas (interphase).'],
      ['Chromosome', 'Forme condensée de la chromatine pendant la division cellulaire. Un chromosome contient une molécule d\'ADN (une chromatide) avant la réplication, deux molécules identiques (deux chromatides) après.'],
      ['Chromatide', 'Une des deux moitiés d\'un chromosome répliqué. Les deux chromatides sœurs sont génétiquement identiques.'],
      ['Centromère', 'Région étranglée où les deux chromatides sœurs sont attachées ; c\'est là que se fixent les fibres du fuseau.'],
      ['Chromosomes homologues', 'Les deux chromosomes d\'une même paire : même taille, même forme, mêmes gènes aux mêmes emplacements, l\'un d\'origine maternelle, l\'autre paternelle. Ils peuvent porter des allèles différents.'],
      ['Diploïde (2n)', 'Cellule qui possède deux lots de chromosomes : chaque chromosome existe en deux exemplaires homologues (cellules somatiques).'],
      ['Haploïde (n)', 'Cellule qui ne possède qu\'un chromosome de chaque paire (gamètes).'],
      ['Caryotype', 'Classement des chromosomes d\'une cellule par paires, photographiés en métaphase.']
    ],
    simple: [
      'Dans une cellule qui ne se divise pas, l\'ADN est sous forme de chromatine : on ne voit pas de chromosomes séparés.',
      'Quand la cellule se prépare à se diviser, la chromatine se condense : les chromosomes deviennent visibles.',
      'Le nombre de chromosomes ne dépend pas du nombre de chromatides : un chromosome reste UN chromosome, qu\'il ait une ou deux chromatides.'
    ],
    steps: [
      'Cellule → noyau → chromatine (interphase).',
      'Chromatine condensée → chromosomes (division).',
      'Avant réplication : chromosome à 1 chromatide. Après réplication : chromosome à 2 chromatides.',
      'Paire d\'homologues = 2 chromosomes (un de chaque parent).'
    ],
    devoir: [
      'Savoir légender un chromosome à 2 chromatides : chromatides sœurs, centromère.',
      'Savoir calculer : 2n = 4 → 4 chromosomes ; après réplication 8 chromatides, toujours 4 chromosomes.',
      'Ne pas confondre chromosomes homologues (parents différents) et chromatides sœurs (copies identiques).'
    ],
    erreurs: [
      'Dire « 8 chromosomes » après la réplication : il y en a toujours 4, mais à 2 chromatides.',
      'Croire que les homologues sont identiques : ils portent les mêmes gènes mais pas forcément les mêmes allèles.',
      'Confondre chromatine et chromosome : c\'est le même ADN, à deux niveaux de condensation.'
    ],
    snaps: []
  };

  FICHES.mitose = {
    model: 'Modèle : cellule animale 2n = 4. Chromosomes maternels en plein, paternels rayés. La mitose conserve le nombre de chromosomes : 2n → 2n.',
    defs: [
      ['Mitose', 'Division de la cellule qui donne deux cellules filles génétiquement identiques entre elles et à la cellule mère (sauf mutation).'],
      ['Interphase', 'Période entre deux divisions ; l\'ADN est répliqué en phase S.'],
      ['Fuseau mitotique', 'Ensemble de fibres (microtubules) issues des centrosomes, qui déplacent les chromosomes.'],
      ['Plaque équatoriale', 'Plan situé au milieu de la cellule où s\'alignent les chromosomes en métaphase.'],
      ['Cytocinèse', 'Division du cytoplasme qui sépare les deux cellules filles.']
    ],
    simple: [
      'L\'ADN est copié AVANT la division (interphase). La mitose répartit ensuite ces copies à parts égales.',
      'Chaque cellule fille reçoit exactement une chromatide de chaque chromosome : elle a le même nombre de chromosomes et la même information génétique que la cellule mère.'
    ],
    steps: [
      'Interphase : réplication de l\'ADN (chromosomes à 2 chromatides).',
      'Prophase : condensation, fuseau, disparition de l\'enveloppe nucléaire.',
      'Métaphase : chromosomes alignés sur la plaque équatoriale.',
      'Anaphase : séparation des chromatides sœurs, migration vers les pôles.',
      'Télophase : reformation des noyaux, décondensation.',
      'Cytocinèse : deux cellules filles 2n.'
    ],
    devoir: [
      'Savoir donner le nombre de chromosomes et de chromatides à chaque phase (2n = 4 : 4 ch. à 1 chromatide → 4 ch. à 2 chromatides jusqu\'à la métaphase → 8 chromosomes à 1 chromatide en fin d\'anaphase → 4 par cellule fille).',
      'Justifier « cellules filles identiques » par la réplication préalable et la séparation des chromatides sœurs.',
      'Rôle : croissance, renouvellement cellulaire, reproduction asexuée.'
    ],
    erreurs: [
      'Placer la réplication de l\'ADN en prophase : elle a lieu en interphase.',
      'Dire que les homologues se séparent en mitose : ce sont les chromatides sœurs.',
      'Oublier qu\'en fin d\'anaphase la cellule contient transitoirement 8 chromosomes (4n) avant la cytocinèse.'
    ],
    snaps: [['mitose', 1, 'Après réplication : 4 chromosomes à 2 chromatides'], ['mitose', 4, 'Métaphase : plaque équatoriale'], ['mitose', 6, 'Fin d\'anaphase : 2 lots de 4'], ['mitose', 9, 'Deux cellules filles 2n = 4']]
  };

  FICHES.meiose = {
    model: 'Modèle : cellule diploïde 2n = 4 → quatre cellules haploïdes n = 2. Une seule réplication de l\'ADN, suivie de deux divisions.',
    defs: [
      ['Méiose', 'Suite de deux divisions qui produit, à partir d\'une cellule diploïde, quatre cellules haploïdes (les gamètes chez l\'être humain).'],
      ['Bivalent (tétrade)', 'Paire de chromosomes homologues appariés, soit 4 chromatides, en prophase I.'],
      ['Chiasma', 'Point de contact entre chromatides non-sœurs de deux homologues, où se produit le crossing-over.'],
      ['Crossing-over', 'Échange de segments entre chromatides non-sœurs ; il crée des chromosomes recombinés.'],
      ['Brassage intrachromosomique', 'Mélange des allèles à l\'intérieur d\'une paire de chromosomes grâce au crossing-over.'],
      ['Brassage interchromosomique', 'Répartition aléatoire des chromosomes homologues de chaque paire entre les cellules filles en anaphase I (2ⁿ combinaisons possibles).']
    ],
    simple: [
      'Méiose I : on sépare les chromosomes HOMOLOGUES (réductionnelle : 2n → n).',
      'Méiose II : on sépare les chromatides SŒURS (comme une mitose, mais dans des cellules déjà haploïdes).',
      'Entre les deux divisions, il n\'y a pas de nouvelle réplication.'
    ],
    steps: [
      'Interphase : réplication de l\'ADN (une seule fois).',
      'Prophase I : appariement, bivalents, chiasmas, crossing-over.',
      'Métaphase I : bivalents sur la plaque, orientation aléatoire.',
      'Anaphase I : séparation des homologues (centromères intacts).',
      'Télophase I : 2 cellules n, chromosomes à 2 chromatides.',
      'Méiose II : alignement, séparation des chromatides sœurs, 4 cellules n à chromosomes à 1 chromatide.'
    ],
    devoir: [
      'Différence mitose / méiose : appariement des homologues, 2 divisions, haploïdie, brassage.',
      'Nombre de combinaisons chromosomiques possibles dans les gamètes : 2ⁿ (sans crossing-over). Pour 2n = 4 : 2² = 4.',
      'Expliquer que deux gamètes d\'un même individu sont génétiquement différents.'
    ],
    erreurs: [
      'Croire que la réplication a lieu avant chaque division de la méiose : une seule fois.',
      'Confondre anaphase I (homologues) et anaphase II (chromatides).',
      'Dire que les cellules filles de la télophase I ont des chromosomes à 1 chromatide : elles en ont 2.',
      'Dire que la méiose produit des cellules identiques : elles sont toutes différentes.'
    ],
    snaps: [['meiose', 3, 'Prophase I : crossing-over'], ['meiose', 4, 'Métaphase I : bivalents'], ['meiose', 6, 'Télophase I : 2 cellules n'], ['meiose', 12, 'Bilan : 4 cellules haploïdes']]
  };

  FICHES.adn = {
    model: 'Représentation « en échelle » simplifiée de la double hélice (la molécule réelle est enroulée en hélice, avec 10 paires de bases par tour environ).',
    defs: [
      ['Nucléotide', 'Unité de l\'ADN : un phosphate, un désoxyribose (sucre) et une base azotée.'],
      ['Bases azotées', 'Adénine (A), thymine (T), guanine (G), cytosine (C). A et G sont des purines ; C et T des pyrimidines.'],
      ['Squelette sucre-phosphate', 'Chaîne formée par l\'alternance sucre-phosphate, qui constitue chaque brin à l\'extérieur de la molécule.'],
      ['Complémentarité', 'A s\'apparie toujours avec T (2 liaisons hydrogène), C toujours avec G (3 liaisons hydrogène).'],
      ['Brins antiparallèles', 'Les deux brins sont orientés en sens inverses (5′→3′ et 3′→5′).']
    ],
    simple: [
      'L\'ADN est une double hélice : deux brins complémentaires, enroulés l\'un autour de l\'autre.',
      'L\'ordre des bases le long d\'un brin est l\'information génétique. Connaître un brin permet de déduire l\'autre.'
    ],
    steps: [
      'Nucléotide = phosphate + désoxyribose + base.',
      'Brin = chaîne de nucléotides liés par le squelette sucre-phosphate.',
      'Deux brins réunis par des liaisons hydrogène entre bases complémentaires.',
      'A-T (2 liaisons), C-G (3 liaisons).'
    ],
    devoir: [
      'Écrire le brin complémentaire : ATGCCG → TACGGC.',
      'Dans un ADN double brin, %A = %T et %C = %G (donc A + G = T + C).',
      'Savoir que l\'ADN contient du désoxyribose et la thymine ; l\'ARN contient du ribose et l\'uracile.'
    ],
    erreurs: [
      'Apparier A avec G ou C avec T.',
      'Placer les bases à l\'extérieur : ce sont les squelettes sucre-phosphate qui sont à l\'extérieur.',
      'Oublier l\'uracile dans l\'ARN (pas de thymine dans l\'ARN).'
    ],
    snaps: []
  };

  FICHES.replication = {
    model: 'Modèle simplifié : une courte portion d\'ADN est représentée « à plat ». Dans la cellule réelle, la réplication démarre en de nombreux points (origines) en même temps.',
    defs: [
      ['Réplication', 'Copie de la molécule d\'ADN avant la division cellulaire (phase S). Elle donne deux molécules identiques à la molécule mère.'],
      ['Hélicase', 'Enzyme qui ouvre la double hélice en rompant les liaisons hydrogène entre les bases.'],
      ['ADN polymérase', 'Enzyme qui ajoute les nucléotides complémentaires en face du brin matrice (sens 5′→3′).'],
      ['Ligase', 'Enzyme qui relie les fragments du brin synthétisé de façon discontinue.'],
      ['Semi-conservative', 'Chaque molécule fille contient un brin ancien (conservé) et un brin nouvellement synthétisé.']
    ],
    simple: [
      'Chaque brin sert de modèle (matrice) pour fabriquer son complémentaire.',
      'Grâce à la complémentarité A-T et C-G, les deux molécules filles ont exactement la même séquence que la molécule mère.'
    ],
    steps: ['Ouverture de la double hélice (hélicase).', 'Séparation des brins : fourche de réplication.', 'Ajout des nucléotides complémentaires (ADN polymérase).', 'Jonction des fragments (ligase).', 'Deux molécules identiques : un brin ancien + un brin neuf.'],
    devoir: [
      'Citer les 3 enzymes et leur rôle.',
      'Justifier « semi-conservative » à partir d\'un schéma avec brins anciens / neufs (expérience de Meselson et Stahl).',
      'Expliquer pourquoi la réplication précède la mitose.'
    ],
    erreurs: [
      'Dire que l\'ADN polymérase ouvre la double hélice : c\'est l\'hélicase.',
      'Dire que la réplication est « conservative » (une molécule entièrement ancienne + une entièrement neuve).',
      'Confondre réplication (ADN → ADN), transcription (ADN → ARN) et traduction (ARN → protéine).'
    ],
    snaps: [['replication', 0, 'ADN parental'], ['replication', 3, 'ADN polymérase au travail'], ['replication', 5, 'Deux molécules : brins anciens et brins neufs']]
  };

  FICHES.mutations = {
    model: 'Dans le laboratoire, le gène est lu à partir du premier nucléotide, en codons de 3 nucléotides (cadre de lecture fixe). Séquences de cours : gène fictif court, ou début du gène de la β-globine (tronqué, avec un codon stop ajouté).',
    defs: [
      ['Mutation génique', 'Modification de la séquence de nucléotides d\'un gène : substitution, inversion, insertion (addition) ou délétion.'],
      ['Inversion', 'Des nucléotides d\'un segment sont retournés (ex. AUG → GUA, Met → Val).'],
      ['Substitution', 'Un nucléotide est remplacé par un autre (la longueur ne change pas).'],
      ['Mutation silencieuse', 'Le codon change mais code le même acide aminé : la protéine est inchangée.'],
      ['Mutation faux-sens', 'Un acide aminé est remplacé par un autre. Conservatrice si la fonction ne change pas, non conservatrice si elle change.'],
      ['Mutations neutres', 'Silencieuses et faux-sens conservatrices : la fonction du polypeptide est conservée.'],
      ['Mutation non-sens', 'Un codon stop apparaît : la protéine est raccourcie.'],
      ['Mutation décalante', 'Insertion ou délétion : elle décale le cadre de lecture. Décalage du cadre de lecture : insertion ou délétion d\'un nombre de nucléotides non multiple de 3 : tous les codons situés après la mutation sont modifiés.'],
      ['Anomalie chromosomique', 'Modification du nombre ou de la structure des chromosomes (ex. trisomie 21 : trois chromosomes 21). Ce n\'est pas une mutation génique.']
    ],
    simple: [
      'Une mutation est un changement rare et aléatoire de l\'ADN. Elle peut apparaître spontanément (erreur de réplication) ou être provoquée (UV, rayons X, produits chimiques).',
      'Toutes les mutations ne modifient pas la protéine : certaines sont silencieuses.',
      'Seules les mutations des cellules reproductrices (lignée germinale) sont transmises à la descendance.',
      'Exemple : drépanocytose — GAG → GTG dans le gène de la β-globine, Glu → Val : mutation faux-sens.'
    ],
    steps: ['Repérer le type de modification (substitution, inversion, insertion, délétion).', 'Découper en codons à partir de l\'ATG.', 'Traduire avec le code génétique et comparer.', 'Conclure : silencieuse, faux-sens, non-sens, décalage du cadre.'],
    devoir: [
      'Savoir justifier qu\'une insertion de 1 nucléotide décale le cadre de lecture et qu\'une insertion de 3 le conserve.',
      'Comparer deux séquences de protéines pour qualifier la mutation.',
      'Distinguer allèle (version d\'un gène) et mutation (événement qui crée un nouvel allèle).'
    ],
    erreurs: [
      'Croire que toute mutation est nuisible ou modifie la protéine.',
      'Oublier que le code génétique est redondant (plusieurs codons pour un même acide aminé).',
      'Confondre mutation génique et anomalie chromosomique.',
      'Oublier de recompter les codons après une insertion/délétion.'
    ],
    snaps: []
  };

  FICHES.proteines = {
    model: 'Modèle : gène sans introns de 15 nucléotides (Met–Ala–Glu–Phe–Stop). Chez les eucaryotes, l\'ARN pré-messager subit une maturation (épissage…) avant la traduction, ignorée ici.',
    defs: [
      ['Transcription', 'Synthèse d\'un ARN messager à partir du brin matrice de l\'ADN, par l\'ARN polymérase (dans le noyau chez les eucaryotes).'],
      ['ARN messager (ARNm)', 'Copie mobile du gène ; il contient l\'uracile (U) à la place de la thymine et le ribose.'],
      ['Brin matrice', 'Brin d\'ADN lu par l\'ARN polymérase ; le brin codant a la même séquence que l\'ARNm (T/U).'],
      ['Code génétique', 'Correspondance entre codons (triplets de nucléotides) et acides aminés. 64 codons : 61 codent un acide aminé, 3 sont des codons stop. Il est redondant et quasi universel.'],
      ['Traduction', 'Synthèse d\'une chaîne polypeptidique par un ribosome qui lit les codons de l\'ARNm dans le cytoplasme.'],
      ['ARN de transfert (ARNt)', 'Molécule qui porte un acide aminé et possède un anticodon complémentaire d\'un codon.']
    ],
    simple: [
      'ADN → (transcription) → ARNm → (traduction) → protéine.',
      'La transcription copie un gène en ARN ; la traduction convertit la séquence de codons en séquence d\'acides aminés.',
      'La traduction commence au codon AUG (Met) et s\'arrête à un codon stop (UAA, UAG, UGA).'
    ],
    steps: [
      'Transcription : initiation, élongation (A→U, T→A, G→C, C→G), terminaison.',
      'ARNm → cytoplasme.',
      'Traduction : initiation (AUG), élongation (ARNt, liaisons peptidiques, translocation), terminaison (stop).',
      'Chaîne polypeptidique → protéine fonctionnelle.'
    ],
    devoir: [
      'Écrire l\'ARNm à partir du brin matrice : TAC CGA → AUG GCU.',
      'Utiliser le tableau du code génétique pour donner la séquence peptidique.',
      'Comparer réplication / transcription / traduction (molécule copiée, enzyme, produit).'
    ],
    erreurs: [
      'Mettre de la thymine dans l\'ARN.',
      'Lire le brin codant au lieu du brin matrice pour écrire l\'ARNm sans faire la transformation T → U.',
      'Dire que l\'anticodon est identique au codon : il lui est complémentaire.',
      'Confondre ARNm (message), ARNt (adaptateur) et ribosome (machine de lecture).'
    ],
    snaps: [['transcription', 2, 'Élongation : l\'ARNm s\'allonge'], ['traduction', 2, 'Translocation : lecture du codon suivant'], ['traduction', 4, 'Terminaison : codon stop']]
  };

  B.content = { MODULES: MODULES, FICHES: FICHES,
    byId: function (id) { return MODULES.filter(function (m) { return m.id === id; })[0]; } };
})(window.BIOLAB = window.BIOLAB || {});
