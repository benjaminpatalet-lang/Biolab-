/* BIOLAB — chapitre 1 : schéma interactif des organites (cellule animale et végétale).
   Définitions et rôles : vocabulaire du cours du professeur. */
(function (B) {
  'use strict';
  var T = B.schemas._tools, E = B.engine, mk = E.svgEl, txt = T.txt;

  var INFO = {
    membrane: { n: 'Membrane plasmique', d: 'Fine membrane de 5 à 10 nm d\'épaisseur, souple et essentiellement lipoprotéique, qui délimite le cytoplasme du milieu extracellulaire.',
      r: 'Elle délimite le contenu cellulaire et filtre les substances : elle fait entrer certaines substances et laisse sortir d\'autres (surtout les déchets). Elle porte des antigènes (marqueurs du groupe sanguin) et intervient dans la phagocytose.' },
    paroi: { n: 'Membrane pectocellulosique', d: 'Membrane située à l\'extérieur de la cellule végétale. Elle est constituée de cellulose et de pectine, d\'où son nom. Elle est entrecoupée d\'ouvertures appelées plasmodesmes.',
      r: 'Elle assure la rigidité de la cellule : on dit qu\'elle est squelettique. Les plasmodesmes permettent la communication entre cellules voisines.' },
    cytoplasme: { n: 'Cytoplasme (hyaloplasme)', d: 'Toute la région comprise entre la membrane plasmique et le noyau. Il est constitué d\'hyaloplasme (cytosol), substance fondamentale plus ou moins fluide qui contient les organites cellulaires.',
      r: 'Il abrite les organites, chacun avec sa fonction.' },
    noyau: { n: 'Noyau', d: 'Compartiment propre aux cellules eucaryotes. Il renferme un ou deux nucléoles et un ensemble de fins filaments qui constitue la chromatine.',
      r: 'Centre de contrôle de toutes les activités cellulaires. Il porte l\'information génétique.' },
    mito: { n: 'Mitochondrie (chondriome)', d: 'Sac à double paroi dont la plus interne émet des invaginations transversales appelées crêtes mitochondriales. Elle renferme une substance fondamentale appelée matrice, de l\'ADN et des ribosomes.',
      r: 'Siège de la respiration cellulaire, qui produit de l\'énergie sous forme d\'ATP, seule source d\'énergie utilisable par la cellule. C\'est la centrale énergétique : elle convertit l\'énergie potentielle des molécules organiques en ATP.' },
    chloro: { n: 'Chloroplaste', d: 'Organite de grande taille propre à la cellule végétale, limité par une double membrane dont la plus interne émet des invaginations horizontales (lamelles). Des disques, les thylakoïdes, s\'empilent en grana. La substance fondamentale est le stroma, qui renferme ribosomes, ADN, enzymes, ATP et protéines.',
      r: 'Siège de la photosynthèse et du stockage des produits de la photosynthèse. Il caractérise le règne végétal.' },
    rer: { n: 'Réticulum endoplasmique rugueux (RER)', d: 'Réseau de saccules membranaires tapissé de ribosomes, ce qui lui donne un aspect granuleux. On l\'appelle aussi ergastoplasme.',
      r: 'Siège de la synthèse des protéines destinées à l\'exportation.' },
    rel: { n: 'Réticulum endoplasmique lisse (REL)', d: 'Réseau de tubes membranaires sans ribosomes : sa surface est lisse.',
      r: 'Lieu de la synthèse des composés lipidiques : phospholipides, cholestérol, hormones stéroïdes.' },
    ribosome: { n: 'Ribosome', d: 'Granulation constituée de deux sous-unités. Elle tapisse souvent le réticulum endoplasmique (ergastoplasme) ; elle est parfois libre dans le cytoplasme.',
      r: 'Siège de la synthèse des protéines.' },
    golgi: { n: 'Appareil de Golgi (dictyosome)', d: 'Situé à proximité du noyau, c\'est un ensemble de dictyosomes. Chaque dictyosome est formé de 4 à 8 saccules membranaires aplatis, associés à deux catégories de vésicules : les vésicules de transition, formées à partir du réticulum endoplasmique, et les vésicules de sécrétion, formées à partir des saccules.',
      r: 'Il contrôle, conditionne et exporte les substances fabriquées au niveau du RE. Très développé dans les cellules sécrétrices. Il élabore aussi les lysosomes et participe à l\'élaboration de l\'acrosome du spermatozoïde.' },
    lyso: { n: 'Lysosome', d: 'Organite rempli d\'enzymes digestives, élaboré par l\'appareil de Golgi.',
      r: 'Dégradation des acides nucléiques, protéines, lipides et polysaccharides.' },
    perox: { n: 'Peroxysome', d: 'Petit organite intervenant dans la dégradation de molécules.',
      r: 'Digestion des prostaglandines (hormones tissulaires synthétisées à partir d\'acides gras essentiels) et oxydation des acides gras.' },
    vacuole: { n: 'Vacuole (vacuome)', d: 'Simple sac délimité par une membrane biologique, où s\'accumulent de nombreuses substances en solution. Petite dans la cellule animale, grande et volumineuse dans la cellule végétale.',
      r: 'Elle intervient dans les échanges d\'eau entre la cellule et son milieu. L\'eau entre ou sort selon la concentration du milieu extracellulaire, par osmose (passage de l\'eau de la solution la moins concentrée vers la plus concentrée).' },
    centriole: { n: 'Centriole (centrosome)', d: 'Une des caractéristiques fondamentales de la cellule animale. Absent de la cellule végétale.',
      r: 'Il participe à l\'élaboration du fuseau de division et à la formation des cils et des flagelles (organites locomoteurs).' }
  };

  /* chaque entrée : [id, x du badge, y du badge, fonction de dessin(g)] */
  function badge(s, x, y, n) {
    mk('circle', { cx: x, cy: y, r: 8, fill: 'var(--accent)', stroke: 'var(--card)', 'stroke-width': 1.5 }, s);
    txt(s, x, y + 3.5, String(n), { size: 10, w: 800, fill: '#fff' });
  }
  var CYT = { fill: 'var(--cell)', stroke: 'var(--cell-stroke)' };
  function mitoShape(g, x, y, sc) {
    var k = sc || 1;
    mk('ellipse', { cx: x, cy: y, rx: 24 * k, ry: 13 * k, fill: 'var(--card)', stroke: 'var(--accent2)', 'stroke-width': 2.4 }, g);
    mk('path', { d: 'M' + (x - 14 * k) + ' ' + (y - 11 * k) + 'v' + 12 * k + 'M' + (x - 5 * k) + ' ' + (y + 11 * k) + 'v-' + 12 * k + 'M' + (x + 4 * k) + ' ' + (y - 12 * k) + 'v' + 13 * k + 'M' + (x + 13 * k) + ' ' + (y + 11 * k) + 'v-' + 11 * k, stroke: 'var(--accent2)', 'stroke-width': 1.6, fill: 'none' }, g);
  }
  function golgiShape(g, x, y) {
    [0, 7, 14, 21].forEach(function (d) { mk('path', { d: 'M' + (x - 22 + d / 2) + ' ' + (y + d) + 'q22 -10 ' + (44 - d) + ' 0', fill: 'none', stroke: 'var(--accent)', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, g); });
    mk('circle', { cx: x + 30, cy: y + 4, r: 3.5, fill: 'var(--accent)' }, g); mk('circle', { cx: x - 28, cy: y + 18, r: 3.5, fill: 'var(--accent)' }, g);
  }
  function rerShape(g, x, y) {
    [0, 8, 16, 24].forEach(function (dy) {
      mk('path', { d: 'M' + x + ' ' + (y + dy) + 'q16 -6 32 0', fill: 'none', stroke: 'var(--muted)', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
      [6, 16, 26].forEach(function (dx) { mk('circle', { cx: x + dx, cy: y + dy - 4 + (dx === 16 ? -1 : 0), r: 1.7, fill: 'var(--text)' }, g); });
    });
  }
  function relShape(g, x, y) {
    mk('path', { d: 'M' + x + ' ' + y + 'q10 -14 20 0t20 0t20 0 M' + x + ' ' + (y + 12) + 'q10 -14 20 0t20 0t20 0', fill: 'none', stroke: 'var(--muted)', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
  }
  function ribosomes(g, pts) { pts.forEach(function (p) { mk('circle', { cx: p[0], cy: p[1], r: 2.6, fill: 'var(--text)' }, g); }); }

  var VIEWS = [
    { id: 'animale', label: 'Cellule animale', vb: [360, 300], numbered: true,
      parts: ['membrane', 'cytoplasme', 'noyau', 'mito', 'rer', 'rel', 'ribosome', 'golgi', 'lyso', 'perox', 'vacuole', 'centriole'],
      cap: 'Cellule animale (microscope électronique) : organites repérés par un numéro',
      build: function (s, hot) {
        var h = function (id) { return hot(mk('g', {}, s), id); }, g;
        g = h('membrane'); mk('ellipse', { cx: 180, cy: 150, rx: 170, ry: 132, fill: CYT.fill, stroke: 'var(--accent)', 'stroke-width': 4 }, g);
        g = h('noyau'); mk('circle', { cx: 175, cy: 140, r: 38, fill: 'var(--nuc)', stroke: 'var(--nuc-stroke)', 'stroke-width': 3 }, g); mk('circle', { cx: 168, cy: 138, r: 8, fill: 'var(--nuc-stroke)', opacity: .7 }, g);
        g = h('mito'); mitoShape(g, 92, 92); mitoShape(g, 275, 215, .85);
        g = h('rer'); rerShape(g, 222, 150);
        g = h('rel'); relShape(g, 245, 110);
        g = h('ribosome'); ribosomes(g, [[130, 205], [140, 215], [300, 150], [85, 150], [205, 80], [215, 72]]);
        g = h('golgi'); golgiShape(g, 130, 235);
        g = h('lyso'); mk('circle', { cx: 270, cy: 70, r: 11, fill: 'var(--yellow)', stroke: 'var(--cell-stroke)', 'stroke-width': 2 }, g);
        g = h('perox'); mk('circle', { cx: 60, cy: 160, r: 8, fill: 'var(--accent2)', opacity: .55, stroke: 'var(--cell-stroke)', 'stroke-width': 2 }, g);
        g = h('vacuole'); mk('ellipse', { cx: 305, cy: 175, rx: 14, ry: 10, fill: 'var(--card)', stroke: 'var(--cell-stroke)', 'stroke-width': 2, 'stroke-dasharray': '3 2' }, g);
        g = h('centriole'); mk('rect', { x: 100, y: 138, width: 22, height: 7, rx: 3, fill: 'var(--muted)', transform: 'rotate(-30 111 141)' }, g); mk('rect', { x: 108, y: 146, width: 22, height: 7, rx: 3, fill: 'var(--muted)', transform: 'rotate(60 119 149)' }, g);
        g = h('cytoplasme'); mk('rect', { x: 190, y: 238, width: 80, height: 20, rx: 8, fill: 'var(--card)', opacity: .75 }, g); txt(g, 230, 252, 'Cytoplasme', { size: 10.5 });
        [[1, 180, 22], [2, 182, 248], [3, 175, 100], [4, 92, 70], [5, 222, 142], [6, 245, 94], [7, 300, 136], [8, 130, 218], [9, 270, 52], [10, 60, 140], [11, 305, 156], [12, 111, 124]].forEach(function (b) { badge(s, b[1], b[2], b[0]); });
      } },
    { id: 'vegetale', label: 'Cellule végétale', vb: [360, 300], numbered: true,
      parts: ['paroi', 'membrane', 'cytoplasme', 'noyau', 'mito', 'chloro', 'vacuole', 'rer', 'golgi', 'lyso', 'perox'],
      cap: 'Cellule végétale : paroi pectocellulosique, grande vacuole et chloroplastes',
      build: function (s, hot) {
        var h = function (id) { return hot(mk('g', {}, s), id); }, g;
        g = h('paroi'); mk('rect', { x: 14, y: 16, width: 332, height: 268, rx: 14, fill: 'none', stroke: 'var(--green, #3a9d5d)', 'stroke-width': 9 }, g);
        g = h('membrane'); mk('rect', { x: 24, y: 26, width: 312, height: 248, rx: 10, fill: CYT.fill, stroke: 'var(--accent)', 'stroke-width': 3 }, g);
        g = h('vacuole'); mk('path', { d: 'M40 70q0 -26 30 -26h70q26 0 26 26v140q0 30 -28 30h-66q-32 0 -32 -30z', fill: 'var(--card)', stroke: 'var(--cell-stroke)', 'stroke-width': 2.4, 'stroke-dasharray': '5 3' }, g);
        g = h('noyau'); mk('circle', { cx: 250, cy: 80, r: 32, fill: 'var(--nuc)', stroke: 'var(--nuc-stroke)', 'stroke-width': 3 }, g); mk('circle', { cx: 244, cy: 78, r: 7, fill: 'var(--nuc-stroke)', opacity: .7 }, g);
        g = h('chloro'); mk('ellipse', { cx: 280, cy: 238, rx: 38, ry: 22, fill: '#9fd8a8', stroke: '#3a9d5d', 'stroke-width': 2.6 }, g);
        [-18, -4, 10].forEach(function (dx) { [-6, 3].forEach(function (dy) { mk('rect', { x: 280 + dx, y: 238 + dy, width: 11, height: 5, rx: 2, fill: '#3a9d5d' }, g); }); });
        g = h('mito'); mitoShape(g, 205, 140, .9);
        g = h('rer'); rerShape(g, 190, 212);
        g = h('golgi'); golgiShape(g, 225, 176);
        g = h('lyso'); mk('circle', { cx: 310, cy: 160, r: 9, fill: 'var(--yellow)', stroke: 'var(--cell-stroke)', 'stroke-width': 2 }, g);
        g = h('perox'); mk('circle', { cx: 316, cy: 135, r: 7, fill: 'var(--accent2)', opacity: .55, stroke: 'var(--cell-stroke)', 'stroke-width': 2 }, g);
        g = h('cytoplasme'); mk('rect', { x: 172, y: 246, width: 70, height: 20, rx: 8, fill: 'var(--card)', opacity: .75 }, g); txt(g, 207, 260, 'Cytoplasme', { size: 10 });
        [[1, 24, 12], [2, 40, 36], [3, 166, 256], [4, 250, 80], [5, 205, 124], [6, 280, 238], [7, 90, 150], [8, 190, 208], [9, 225, 170], [10, 310, 150], [11, 316, 124]].forEach(function (b) { badge(s, b[1], b[2], b[0]); });
      } }
  ];

  var LEGEND = 'Les numéros du schéma correspondent aux boutons. Touche un organite pour lire sa définition et son rôle, comme dans ton cours.';

  B.organites = {
    INFO: INFO, VIEWS: VIEWS,
    mount: function (host) { return B.schemas._tools.explorer(host, { views: VIEWS, info: INFO, legend: LEGEND }); },
    snap: function (id) { return B.schemas._tools.snapOf(VIEWS, INFO, id); }
  };
})(window.BIOLAB);
