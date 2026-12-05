/* BIOLAB — Chapitre 1 : organisation générale de la cellule.
   Plan, vocabulaire, tableaux et définitions : cours du professeur (PDF, chap. I).
   Les remarques « Pour aller plus loin » sont des compléments signalés comme tels. */
(function (B) {
  'use strict';
  B.cours.register('cellule', {
    next: 'organites',
    intro: `Ce chapitre ouvre la première partie du programme, <b>l'information génétique</b>. Avant de parler d'ADN, il faut savoir où il se trouve : dans la cellule. Tu vas découvrir ses constituants, leur rôle, et les différences entre cellule animale et cellule végétale. Le cours suit celui de ton professeur. Quand tu écris en devoir, garde ses mots.`,
    sections: [
      { title: `La cellule : l'unité du vivant`, short: `Introduction`, topic: `Cellule animale et végétale`, blocks: [
        { p: `<b>Intuition.</b> Pense à une ville. Il y a des murs, une mairie, des usines, un service de nettoyage. Une cellule fonctionne pareil, en tout petit. Chaque « service » s'appelle un organite.` },
        { p: `La cellule est l'<b>unité fondamentale, structurale, fonctionnelle, anatomique et physiologique</b> de tout être vivant. La forme et les caractéristiques d'un organisme dépendent des nombreuses cellules mises en jeu et de leur spécificité.` },
        { p: `Pour comprendre le comportement d'un organisme, il faut connaître les types de cellules qui le constituent, leur structure et leur fonction. Les observations au microscope nous montrent la complexité de cette unité fonctionnelle.` },
        { key: `La cellule est l'unité de base du vivant : tout être vivant est fait d'une ou plusieurs cellules.` },
        { check: { q: `Quelle phrase décrit le mieux la cellule ?`, o: [`Un organe du corps`, `L'unité fondamentale, structurale et fonctionnelle de tout être vivant`, `Un organite du noyau`, `Une molécule d'ADN`], a: 1,
          why: `La cellule est l'unité de base du vivant. Un organe est fait de nombreuses cellules, et l'ADN est une molécule contenue dans la cellule.` } }
      ] },

      { title: `Ce qu'on voit au microscope optique`, short: `Microscope optique`, topic: `Cellule animale et végétale`, blocks: [
        { p: `Au <b>microscope optique</b>, une cellule eucaryote montre :` },
        { ul: [`une membrane plasmique ;`, `un noyau ;`, `quelques organites cellulaires ;`, `un cytoplasme granuleux.`] },
        { p: `La cellule végétale montre en plus :` },
        { ul: [`une membrane pectocellulosique ;`, `de grandes vacuoles et des plastes.`] },
        { p: `Les organites sont trop petits pour être étudiés en détail. Seul le <b>microscope électronique</b> permet d'analyser la structure des constituants morphologiques de la cellule, qu'on appelle l'<b>ultrastructure</b>.` },
        { key: `Microscope optique : on voit l'allure générale de la cellule. Microscope électronique : on voit l'ultrastructure des organites.` },
        { check: { q: `Quel instrument permet d'étudier la structure fine des organites ?`, o: [`La loupe`, `Le microscope optique`, `Le microscope électronique`, `Aucun`], a: 2,
          why: `Seul le microscope électronique permet d'analyser l'ultrastructure, c'est-à-dire la structure des constituants de la cellule.` } }
      ] },

      { title: `Cellule animale et cellule végétale`, short: `Animale / végétale`, topic: `Cellule animale et végétale`, blocks: [
        { p: `Au microscope électronique, la <b>cellule animale</b> se caractérise par :` },
        { ul: [`une membrane cytoplasmique souple, essentiellement lipoprotéique, dont le rôle principal est de contrôler les échanges cellulaires ;`, `un cytoplasme renfermant divers organites tels que la mitochondrie, les appareils de Golgi, les ribosomes, le réticulum endoplasmique, les vacuoles, et surtout le centriole ;`, `un noyau renfermant un ou deux nucléoles et un ensemble de fins filaments qui constitue la chromatine.`] },
        { p: `La <b>cellule végétale</b> est caractérisée par une membrane cytoplasmique doublée d'une membrane cellulosique (ou pectocellulosique), des grandes vacuoles et surtout des plastes.` },
        { table: { cap: `Cellule animale et cellule végétale (tableau du cours)`, head: [`Caractéristique`, `Cellule animale`, `Cellule végétale`], rows: [
          [`Forme`, `Sphérique (ovoïde)`, `Polyédrique`],
          [`Membrane`, `Unique, souple`, `Double, squelettique : membrane plasmique + membrane pectocellulosique`],
          [`Centriole`, `Présent`, `Absent`],
          [`Chloroplaste`, `Absent`, `Présent`],
          [`Vacuole`, `Membraneuse et petite`, `Grande et volumineuse`],
          [`Canaux d'échange`, `Desmosome`, `Plasmodesme`],
          [`Réserve glucidique`, `Glycogène`, `Amidon`],
          [`Réserve lipidique`, `Graisse`, `Huile`] ] } },
        { p: `<b>Constituants communs</b> aux deux types de cellules : cytoplasme ; noyau (nucléoplasme, chromatine, nucléole) ; mitochondrie ; appareil de Golgi ; réticulum endoplasmique ; ribosomes ; peroxysome ; inclusions.` },
        { math: `Pense à deux ensembles. Le « tronc commun » est l'intersection des deux types de cellules : cytoplasme, noyau, mitochondries, Golgi, RE, ribosomes, peroxysomes. Les trois éléments propres à la cellule végétale sont la paroi, le chloroplaste et la grande vacuole. Le centriole est propre à la cellule animale.` },
        { warn: `Ne dis pas « la cellule végétale n'a pas de mitochondries ». Elle en a, comme la cellule animale. Elle a <b>en plus</b> des chloroplastes.` },
        { p: `<i>Pour aller plus loin (hors cours).</i> Les desmosomes sont plutôt des jonctions d'adhérence entre cellules animales. Pour ton devoir, écris ce que dit ton tableau : desmosome en face de plasmodesme.` },
        { check: { q: `Quel organite est présent dans la cellule animale et absent de la cellule végétale ?`, o: [`Le chloroplaste`, `La mitochondrie`, `Le centriole`, `Le noyau`], a: 2,
          why: `Le centriole est présent dans la cellule animale et absent de la cellule végétale. Le chloroplaste est dans le cas inverse. Mitochondrie et noyau sont communs.` } },
        { check: { q: `Quelle est la réserve glucidique de la cellule végétale ?`, o: [`Le glycogène`, `L'amidon`, `La graisse`, `L'huile`], a: 1,
          why: `Réserve glucidique : glycogène chez l'animal, amidon chez le végétal. Réserve lipidique : graisse chez l'animal, huile chez le végétal.` } }
      ] },

      { title: `Membranes et cytoplasme`, short: `Membranes`, topic: `Cellule animale et végétale`, blocks: [
        { p: `<b>Membrane plasmique.</b> C'est une fine membrane de 5 à 10 nm d'épaisseur qui délimite le cytoplasme du milieu extracellulaire. Elle délimite le contenu cellulaire et filtre sélectivement les substances : elle fait entrer certaines substances et laisse sortir d'autres, surtout les déchets. Elle porte des antigènes, marqueurs du groupe sanguin. Elle intervient dans le phénomène de phagocytose.` },
        { p: `<b>Membrane pectocellulosique.</b> Elle est située à l'extérieur de la cellule végétale. Elle assure la rigidité, d'où son appellation de membrane <b>squelettique</b>. Elle est constituée de cellulose et de pectine, d'où son nom. Elle est entrecoupée d'ouvertures appelées <b>plasmodesmes</b>, qui permettent la communication entre cellules voisines.` },
        { p: `<b>Cytoplasme.</b> On appelle cytoplasme toute la région comprise entre la membrane plasmique et le noyau. Il est constitué d'<b>hyaloplasme</b> (cytosol), la substance fondamentale plus ou moins fluide qui contient les organites cellulaires.` },
        { table: { head: [`Structure`, `Où ?`, `Rôle`], rows: [
          [`Membrane plasmique`, `Autour de toute cellule`, `Délimite, filtre, échanges`],
          [`Membrane pectocellulosique`, `Autour de la cellule végétale`, `Rigidité (squelette), communication par les plasmodesmes`],
          [`Hyaloplasme`, `Entre la membrane et le noyau`, `Substance fondamentale qui contient les organites`] ] } },
        { warn: `Ne confonds pas <b>membrane plasmique</b> (toutes les cellules) et <b>membrane pectocellulosique</b> (cellule végétale seulement, à l'extérieur de la membrane plasmique).` },
        { check: { q: `De quoi la membrane pectocellulosique est-elle constituée ?`, o: [`De lipides et de protéines`, `De cellulose et de pectine`, `D'amidon et de glycogène`, `D'ADN`], a: 1,
          why: `Cellulose et pectine : le nom « pectocellulosique » le dit. Lipides et protéines décrivent la membrane plasmique.` } }
      ] },

      { title: `Les organites et leurs fonctions`, short: `Organites`, topic: `Organites : fonctions`, blocks: [
        { p: `Un <b>organite cellulaire</b> est une structure (assemblage de molécules) située dans le cytoplasme, délimitée par une ou deux membranes, ayant une fonction précise pour la cellule eucaryote.` },
        { p: `Selon leurs fonctions, on distingue trois grands types :` },
        { ul: [`les organites impliqués dans la <b>production d'énergie</b> : mitochondrie et chloroplaste ;`, `ceux impliqués dans la <b>synthèse</b> : réticulum endoplasmique, ribosomes, appareil de Golgi ;`, `ceux impliqués dans la <b>dégradation</b> des molécules : lysosomes, peroxysomes.`] },
        { p: `S'y ajoutent d'autres structures : vacuole, centriole et noyau.` },
        { p: `<b>Astuce de mémoire.</b> Imagine une usine : la mitochondrie est la centrale électrique, le RE et les ribosomes sont les ateliers de fabrication, Golgi est le service d'emballage et d'expédition, les lysosomes sont le recyclage.` },
        { table: { cap: `Les organites en un coup d'œil`, head: [`Famille`, `Organite`, `Rôle`], rows: [
          [`Énergie`, `Mitochondrie`, `Respiration cellulaire, production d'ATP`],
          [`Énergie`, `Chloroplaste`, `Photosynthèse (végétaux)`],
          [`Synthèse`, `RE rugueux`, `Protéines destinées à l'exportation`],
          [`Synthèse`, `RE lisse`, `Lipides : phospholipides, cholestérol, hormones stéroïdes`],
          [`Synthèse`, `Ribosome`, `Synthèse des protéines`],
          [`Synthèse`, `Appareil de Golgi`, `Contrôle, conditionne et exporte ; élabore les lysosomes`],
          [`Dégradation`, `Lysosome`, `Digestion (acides nucléiques, protéines, lipides, polysaccharides)`],
          [`Dégradation`, `Peroxysome`, `Prostaglandines ; oxydation des acides gras`],
          [`Autres`, `Vacuole`, `Échanges d'eau par osmose`],
          [`Autres`, `Centriole`, `Fuseau de division ; cils et flagelles`],
          [`Autres`, `Noyau`, `Centre de contrôle ; porte l'information génétique`] ] } },
        { check: { q: `Dans quelle famille classes-tu le lysosome ?`, o: [`Production d'énergie`, `Synthèse`, `Dégradation`, `Locomotion`], a: 2,
          why: `Le lysosome est rempli d'enzymes digestives : il dégrade acides nucléiques, protéines, lipides et polysaccharides.` } },
        { p: `<i>Pour aller plus loin (hors cours).</i> La définition du cours parle de « une ou deux membranes ». Les ribosomes et les centrioles n'ont pas de membrane : ce sont des exceptions qu'on range quand même parmi les structures de la cellule.` }
      ] },

      { title: `Production d'énergie : mitochondrie et chloroplaste`, short: `Énergie`, topic: `Organites : énergie`, blocks: [
        { p: `<b>Mitochondrie (chondriome).</b> Ce sont des sacs à double paroi dont la plus interne émet des invaginations transversales appelées <b>crêtes mitochondriales</b>. La substance fondamentale est appelée <b>matrice</b>, riche en enzymes. La mitochondrie est le siège de la <b>respiration cellulaire</b>, phénomène biologique producteur d'énergie sous forme d'<b>ATP</b>, seule source d'énergie utilisable par la cellule. C'est une <b>centrale énergétique</b> (centre de conversion d'énergie) : elle convertit l'énergie potentielle des molécules organiques en ATP.` },
        { p: `La mitochondrie est <b>semi-autonome</b> parce qu'elle renferme de l'ADN. On y trouve aussi des ribosomes.` },
        { p: `<b>Chloroplaste.</b> De grande taille, il est limité par une double membrane dont la plus interne émet des invaginations horizontales appelées <b>lamelles</b>. Entre les lamelles intergranaires, on a des disques appelés <b>thylakoïdes</b>, qui forment un <b>granum</b>. La substance fondamentale est le <b>stroma</b>, qui renferme aussi des ribosomes, de l'ADN, des enzymes, de l'ATP et des protéines.` },
        { p: `Les chloroplastes caractérisent le règne végétal. Ils sont le siège de la <b>photosynthèse</b>.` },
        { p: `En plus des chloroplastes, on distingue d'autres plastes : les <b>chromoplastes</b> (riches en pigments), les <b>oléoplastes</b> (riches en lipides), les <b>protéoplastes</b> (riches en protéines).` },
        { table: { cap: `Mitochondrie et chloroplaste (tableau du cours)`, head: [`Caractéristique`, `Mitochondrie`, `Chloroplaste`], rows: [
          [`Forme`, `Rectangulaire`, `Ovoïde`],
          [`Rôle`, `Centrale énergétique`, `Siège de la photosynthèse et du stockage des produits de la photosynthèse`],
          [`Invaginations de la membrane interne par rapport au grand axe`, `Perpendiculaires (crêtes)`, `Parallèles (thylakoïdes)`],
          [`Substance fondamentale`, `Matrice`, `Stroma`],
          [`Constituants communs`, `Double membrane, espace intermembranaire, ribosomes, ADN`, `Double membrane, espace intermembranaire, ribosomes, ADN`] ] } },
        { key: [`Mitochondrie : crêtes, matrice, respiration cellulaire, ATP.`, `Chloroplaste : thylakoïdes, granum, stroma, photosynthèse.`, `Les deux ont une double membrane, des ribosomes et de l'ADN.`] },
        { warn: `L'ATP est produit par la mitochondrie, il n'est pas « de l'énergie venue de nulle part ». C'est la forme d'énergie utilisable par la cellule.` },
        { check: { q: `Comment s'appellent les invaginations de la membrane interne de la mitochondrie ?`, o: [`Les thylakoïdes`, `Les crêtes`, `Les lamelles du Golgi`, `Les plasmodesmes`], a: 1,
          why: `Les crêtes mitochondriales. Les thylakoïdes sont ceux du chloroplaste.` } },
        { check: { q: `Quel organite est le siège de la photosynthèse ?`, o: [`La mitochondrie`, `Le lysosome`, `Le chloroplaste`, `Le noyau`], a: 2,
          why: `Le chloroplaste caractérise le règne végétal et est le siège de la photosynthèse.` } }
      ] },

      { title: `Synthèse : RE, ribosomes, Golgi`, short: `Synthèse`, topic: `Organites : synthèse`, blocks: [
        { p: `<b>Réticulum endoplasmique (RE).</b> Il existe deux types de réticulum. Le <b>RER</b> (rugueux, ergastoplasme) est le siège de la synthèse des protéines destinées à l'exportation. Le <b>REL</b> (lisse) est le lieu de la synthèse des composés lipidiques : phospholipides, cholestérol, hormones stéroïdes.` },
        { p: `<b>Ribosome.</b> Ce sont des granulations constituées chacune de deux sous-unités. Elles tapissent souvent le réseau de réticulum endoplasmique, formant l'ergastoplasme. Elles sont parfois libres dans le cytoplasme. C'est le siège de la synthèse des protéines.` },
        { p: `<b>Appareil de Golgi.</b> Situé à proximité du noyau, c'est un ensemble d'organites appelés <b>dictyosomes</b>. Chaque dictyosome est formé d'environ 4 à 8 saccules membranaires aplatis, associés à deux catégories de vésicules : les <b>vésicules de transition</b>, formées à partir du réticulum endoplasmique et qui fusionnent avec le dictyosome, et les <b>vésicules de sécrétion</b>, formées à partir des saccules, qui contiennent des substances élaborées par la cellule.` },
        { p: `L'appareil de Golgi est en relation avec le réticulum endoplasmique. Il bourgeonne en permanence des vésicules qui fusionnent avec la membrane plasmique pour rejeter leur contenu dans le milieu extérieur. Il contrôle, conditionne et exporte les substances fabriquées au niveau du RE. Il est particulièrement développé dans les cellules sécrétrices. Il participe à l'élaboration des lysosomes et de l'acrosome du spermatozoïde.` },
        { math: `Vois la chaîne comme une composée de fonctions : RE (fabrique) ∘ Golgi (conditionne) ∘ membrane (exporte). L'ordre compte : on ne peut pas exporter ce qui n'a pas été fabriqué.` },
        { warn: `Ne confonds pas RER et REL. Les ribosomes tapissent le <b>rugueux</b> (protéines). Le <b>lisse</b> n'en a pas (lipides).` },
        { check: { q: `Où se fabriquent les hormones stéroïdes ?`, o: [`Dans le RER`, `Dans le REL`, `Dans le lysosome`, `Dans la vacuole`], a: 1,
          why: `Le réticulum endoplasmique lisse synthétise les composés lipidiques : phospholipides, cholestérol, hormones stéroïdes.` } },
        { check: { q: `Quel organite est le siège de la synthèse des protéines ?`, o: [`Le ribosome`, `Le peroxysome`, `Le centriole`, `La vacuole`], a: 0,
          why: `Le ribosome est le siège de la synthèse des protéines, libre dans le cytoplasme ou fixé sur le RER. Tu étudieras le mécanisme au chapitre 3.` } }
      ] },

      { title: `Dégradation et autres structures`, short: `Dégradation, autres`, topic: `Organites : synthèse`, blocks: [
        { p: `<b>Lysosome.</b> Rempli d'enzymes digestives, il est élaboré par l'appareil de Golgi. Les lysosomes interviennent dans la dégradation des acides nucléiques, protéines, lipides et polysaccharides.` },
        { p: `<b>Peroxysome.</b> Il intervient dans la digestion des prostaglandines (groupe d'hormones tissulaires synthétisées à partir d'acides gras essentiels, qui agissent localement sur de nombreux organes) et dans l'oxydation des acides gras.` },
        { p: `<b>Vacuole (vacuome).</b> Ce sont de simples sacs délimités par une membrane biologique, où s'accumulent de nombreuses substances en solution. Elles sont particulièrement développées dans les cellules végétales et sont impliquées dans les échanges d'eau entre les cellules et leur milieu. L'eau peut entrer et sortir de la vacuole en fonction de la concentration du milieu extracellulaire. Ces échanges se font par <b>osmose</b> : passage de l'eau de la solution la moins concentrée vers la plus concentrée.` },
        { p: `<b>Centriole (centrosome).</b> Une des caractéristiques fondamentales de la cellule animale. Il participe à l'élaboration du fuseau de division et à la formation des cils et des flagelles (organites locomoteurs).` },
        { p: `<b>Noyau.</b> Centre de contrôle de toutes les activités cellulaires. Il est caractéristique des cellules eucaryotes et porte l'information génétique.` },
        { key: [`L'eau passe de la solution la <b>moins</b> concentrée vers la <b>plus</b> concentrée (osmose).`, `Le centriole sert au fuseau de division (utile pour la mitose, chapitre 4).`, `Le noyau porte l'information génétique : c'est le point de départ de tout le reste du cours.`] },
        { warn: `Dans l'osmose, c'est l'<b>eau</b> qui se déplace vers le milieu le plus concentré, pas les substances dissoutes.` },
        { check: { q: `Une cellule est placée dans une solution plus concentrée que son contenu. Que fait l'eau ?`, o: [`Elle sort de la cellule`, `Elle entre dans la cellule`, `Elle ne bouge pas`, `Elle se transforme en ATP`], a: 0,
          why: `L'eau va de la solution la moins concentrée (la cellule) vers la plus concentrée (le milieu) : elle sort de la cellule.` } },
        { check: { q: `Qui élabore les lysosomes ?`, o: [`Le noyau`, `L'appareil de Golgi`, `Le chloroplaste`, `Le centriole`], a: 1,
          why: `Les lysosomes sont élaborés par l'appareil de Golgi.` } }
      ] },

      { title: `À retenir pour l'examen`, short: `À retenir`, topic: `Cellule animale et végétale`, blocks: [
        { key: [`La cellule est l'unité fondamentale, structurale et fonctionnelle du vivant.`, `Cellule végétale : membrane pectocellulosique, chloroplastes, grande vacuole. Cellule animale : centriole.`, `Mitochondrie : respiration cellulaire, ATP, crêtes, matrice. Chloroplaste : photosynthèse, thylakoïdes, stroma.`, `RER : protéines à exporter. REL : lipides. Ribosome : protéines. Golgi : conditionne, exporte, élabore les lysosomes.`, `Lysosome et peroxysome : dégradation. Vacuole : échanges d'eau par osmose.`, `Noyau : centre de contrôle, porte l'information génétique.`] },
        { p: `<b>Erreurs fréquentes</b>` },
        { ul: [`Dire que la cellule végétale n'a pas de mitochondries (elle en a).`, `Confondre les thylakoïdes (chloroplaste) et les crêtes (mitochondrie).`, `Confondre membrane plasmique et membrane pectocellulosique.`, `Inverser le sens de l'osmose.`, `Oublier que mitochondrie et chloroplaste ont leur propre ADN.`, `Dire que le RER fabrique des lipides.`] },
        { p: `<b>Pour un schéma d'examen</b> : titre, légendes à la règle, traits de rappel qui ne se croisent pas, noms exacts du cours.` }
      ] },

      { title: `Exercices corrigés`, short: `Exercices`, topic: `Cellule animale et végétale`, blocks: [
        { ex: { q: `<b>Exercice 1 (compréhension).</b> Cite deux différences et deux points communs entre la cellule animale et la cellule végétale.`,
          answer: `<p><b>Différences</b> (au choix) : la cellule végétale a une membrane pectocellulosique, des chloroplastes et une grande vacuole ; la cellule animale a des centrioles et une petite vacuole. Forme : sphérique contre polyédrique.</p><p><b>Points communs</b> (au choix) : cytoplasme, noyau, mitochondries, appareil de Golgi, réticulum endoplasmique, ribosomes, peroxysomes.</p><p><i>Piège :</i> une réponse « elles ont toutes les deux une membrane » est ambiguë. Précise <b>quelle</b> membrane.</p>` } },
        { ex: { q: `<b>Exercice 2 (application).</b> Une cellule est très active dans la sécrétion d'une hormone protéique. Quels organites vont être particulièrement développés ? Justifie.`,
          answer: `<ol><li>La protéine est fabriquée sur les <b>ribosomes</b> du <b>RER</b> (protéines destinées à l'exportation).</li><li>Elle est conditionnée et exportée par l'<b>appareil de Golgi</b>, très développé dans les cellules sécrétrices.</li><li>Les vésicules de sécrétion fusionnent avec la membrane plasmique et rejettent leur contenu.</li><li>La mitochondrie fournit l'ATP nécessaire.</li></ol>` } },
        { ex: { q: `<b>Exercice 3 (niveau examen).</b> Tu observes au microscope électronique un organite à double membrane, avec des replis internes perpendiculaires au grand axe, une matrice, de l'ADN et des ribosomes. 1) Nomme-le. 2) Dis ce qu'il produit. 3) Dans quelle cellule peut-il se trouver ? 4) Cite une différence avec le chloroplaste.`,
          answer: `<ol><li>C'est une <b>mitochondrie</b> : crêtes (replis perpendiculaires) et matrice.</li><li>Elle produit de l'<b>ATP</b> par la respiration cellulaire.</li><li>Dans la cellule animale <b>et</b> dans la cellule végétale.</li><li>Les invaginations sont perpendiculaires au grand axe (crêtes) chez la mitochondrie, parallèles (thylakoïdes) chez le chloroplaste ; matrice contre stroma ; le chloroplaste est le siège de la photosynthèse.</li></ol>` } },
        { ex: { q: `<b>Exercice 4 (osmose).</b> Une cellule végétale est plongée dans de l'eau pure. Dans quel sens va l'eau ? Quel organite est surtout concerné ? Pourquoi la cellule n'éclate-t-elle pas ?`,
          answer: `<ol><li>L'eau pure est moins concentrée que le contenu de la cellule : l'eau <b>entre</b> dans la cellule.</li><li>C'est la <b>vacuole</b> qui reçoit l'eau.</li><li>La <b>membrane pectocellulosique</b>, rigide, soutient la cellule.</li></ol><p>La question 3 s'appuie sur le rôle squelettique de la paroi.</p>` } }
      ] }
    ]
  });
})(window.BIOLAB);
