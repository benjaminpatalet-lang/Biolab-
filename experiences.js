/* BIOLAB — expériences du chapitre 2 : amibe, Griffith (1928), double coloration vert de méthyle-pyronine.
   Résultats et conclusions : cours du professeur. */
(function (B) {
  'use strict';
  var esc = B.engine.esc;

  var GRIFFITH = [
    { id: 1, label: 'Bactéries R vivantes', inj: 'On injecte des bactéries de souche R (non virulentes) vivantes.', res: 'Les souris restent indemnes.', ok: true,
      lesson: 'Les bactéries R ne sont pas virulentes.' },
    { id: 2, label: 'Bactéries S vivantes', inj: 'On injecte des bactéries de souche S (virulentes) vivantes.', res: 'Les souris meurent de pneumonie (infection pulmonaire).', ok: false,
      lesson: 'Les bactéries S sont virulentes.' },
    { id: 3, label: 'Bactéries S tuées', inj: 'On injecte des bactéries de souche S tuées (par la chaleur).', res: 'Les souris restent indemnes.', ok: true,
      lesson: 'Des bactéries S mortes ne sont plus dangereuses à elles seules.' },
    { id: 4, label: 'S tuées + R vivantes', inj: 'On injecte un mélange de bactéries S tuées et de bactéries R vivantes.', res: 'Les souris meurent de pneumonie. Dans leur sang, on retrouve des bactéries de souche S vivantes.', ok: false,
      lesson: 'Les bactéries R ont été transformées en bactéries S : quelque chose venu des bactéries S tuées a transformé les R.' }
  ];
  var STAIN = [
    { id: 'chromatine', label: 'Chromatine (noyau)', color: '#2f9e5b', name: 'vert', nature: 'ADN' },
    { id: 'nucleole', label: 'Nucléole', color: '#e05a8a', name: 'rose', nature: 'ARN' },
    { id: 'cytoplasme', label: 'Cytoplasme', color: '#e05a8a', name: 'rose', nature: 'ARN' }
  ];

  function mount(host) {
    host.innerHTML =
      '<div class="card"><b>Expérience 1 : l\'amibe sectionnée</b><p>Une amibe est sectionnée en deux parties : l\'une contient le noyau (<b>nucléée</b>), l\'autre n\'en a pas (<b>anucléée</b>).</p>' +
      '<div class="opts-row"><button class="chip" data-am="nuc" aria-pressed="false">Partie nucléée</button><button class="chip" data-am="anuc" aria-pressed="false">Partie anucléée</button></div>' +
      '<div class="expl" data-amres hidden></div></div>' +
      '<div class="card"><b>Expérience 2 : Griffith (1928)</b><p>Griffith travaille sur deux souches de bactéries : R (non virulentes) et S (virulentes). Touche chaque injection pour voir ce qui arrive aux souris.</p>' +
      '<div class="opts-row" data-gr></div><div class="expl" data-grres hidden></div><div class="expl" data-grcon hidden></div></div>' +
      '<div class="card"><b>Expérience 3 : le double colorant vert de méthyle – pyronine</b><p>Le vert de méthyle colore l\'ADN en vert, la pyronine colore l\'ARN en rose. Prévois d\'abord ce que tu vas voir, puis touche une région de la cellule.</p>' +
      '<svg class="snap" viewBox="0 0 300 200" role="group" aria-label="Cellule colorée" data-stain></svg>' +
      '<div class="opts-row" data-stainbtn></div><div class="expl" data-stainres hidden></div></div>';

    // --- amibe
    var am = host.querySelector('[data-amres]'), amSeen = {};
    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-am]'); if (!b) return;
      Array.prototype.forEach.call(host.querySelectorAll('[data-am]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      amSeen[b.dataset.am] = 1; am.hidden = false;
      am.innerHTML = (b.dataset.am === 'nuc' ? '<p><b>Résultat :</b> la partie nucléée régénère une amibe entière.</p>' : '<p><b>Résultat :</b> la partie anucléée dégénère et meurt.</p>') +
        (amSeen.nuc && amSeen.anuc ? '<p><b>Conclusion :</b> le noyau contient une information qui a permis la régénération de la partie sectionnée : l\'information génétique est localisée dans le noyau.</p>' : '<p class="small muted">Regarde aussi l\'autre partie pour conclure.</p>');
      B.store.markViewed && B.store.markViewed('adn:exp-amibe');
    });

    // --- Griffith
    var seen = {}, gr = host.querySelector('[data-gr]'), grres = host.querySelector('[data-grres]'), grcon = host.querySelector('[data-grcon]');
    gr.innerHTML = GRIFFITH.map(function (g) { return '<button class="chip" data-g="' + g.id + '" aria-pressed="false">' + (g.id) + ' · ' + esc(g.label) + '</button>'; }).join('');
    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-g]'); if (!b) return;
      var g = GRIFFITH.filter(function (x) { return x.id === +b.dataset.g; })[0]; seen[g.id] = 1;
      Array.prototype.forEach.call(gr.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      grres.hidden = false;
      grres.innerHTML = '<p>' + esc(g.inj) + '</p><p><b>Résultat :</b> ' + esc(g.res) + ' ' + (g.ok ? '🐭' : '💀') + '</p><p><b>On en déduit :</b> ' + esc(g.lesson) + '</p>';
      if (Object.keys(seen).length === 4) {
        grcon.hidden = false;
        grcon.innerHTML = '<b>Conclusion de Griffith.</b> Dans le sang des souris mortes de la 4e expérience, on trouve des bactéries de souche S. La 1re expérience montre que les bactéries R ne sont pas virulentes, la 2e que les S le sont, la 3e que les S tuées ne sont pas dangereuses. Une <b>substance</b> des bactéries S tuées a transformé les R en S. Cette substance est l\'<b>ADN</b>, support de l\'information génétique.';
        B.store.markViewed && B.store.markViewed('adn:exp-griffith');
      }
    });

    // --- coloration
    var svg = host.querySelector('[data-stain]'), sres = host.querySelector('[data-stainres]'), sb = host.querySelector('[data-stainbtn]');
    var mk = B.engine.svgEl, painted = {};
    function draw() {
      svg.innerHTML = '';
      mk('ellipse', { cx: 150, cy: 100, rx: 140, ry: 90, fill: painted.cytoplasme ? '#f6c3d6' : 'var(--cell)', stroke: 'var(--cell-stroke)', 'stroke-width': 3 }, svg);
      mk('circle', { cx: 150, cy: 100, r: 48, fill: 'var(--nuc)', stroke: 'var(--nuc-stroke)', 'stroke-width': 3 }, svg);
      ['M122 88q8-10 16 0t16 0t16 0', 'M120 108q8 10 16 0t16 0t16 0'].forEach(function (d) { mk('path', { d: d, fill: 'none', stroke: painted.chromatine ? '#2f9e5b' : 'var(--muted)', 'stroke-width': 4, 'stroke-linecap': 'round' }, svg); });
      mk('circle', { cx: 168, cy: 80, r: 9, fill: painted.nucleole ? '#e05a8a' : 'var(--nuc-stroke)', opacity: .9 }, svg);
      [['Chromatine', 105, 136], ['Nucléole', 190, 66], ['Cytoplasme', 150, 178]].forEach(function (t) {
        var x = mk('text', { x: t[1], y: t[2], 'font-size': 11, 'font-weight': 700, fill: 'var(--text)', 'text-anchor': 'middle' }, svg); x.textContent = t[0]; });
    }
    draw();
    sb.innerHTML = STAIN.map(function (s) { return '<button class="chip" data-s="' + s.id + '" aria-pressed="false">' + esc(s.label) + '</button>'; }).join('');
    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-s]'); if (!b) return;
      var s = STAIN.filter(function (x) { return x.id === b.dataset.s; })[0]; painted[s.id] = 1; draw();
      sres.hidden = false;
      sres.innerHTML = '<p><b>' + esc(s.label) + '</b> se colore en <b style="color:' + s.color + '">' + s.name + '</b> : elle contient de l\'<b>' + s.nature + '</b>.</p>' +
        (Object.keys(painted).length === 3 ? '<p><b>Conclusion :</b> la chromatine contient de l\'ADN, alors que le nucléole et le cytoplasme contiennent de l\'ARN.</p>' : '<p class="small muted">Touche les autres régions.</p>');
      Array.prototype.forEach.call(sb.children, function (x) { x.setAttribute('aria-pressed', String(!!painted[x.dataset.s])); });
      if (Object.keys(painted).length === 3) B.store.markViewed && B.store.markViewed('adn:exp-coloration');
    });
  }
  B.experiences = { mount: function (host) { mount(host); return { destroy: function () { host.innerHTML = ''; } }; } };
})(window.BIOLAB);
