/* BIOLAB — application : routeur, écrans, réglages, progression.
   Les modules pédagogiques (js/*.js) exposent leurs fonctions dans window.BIOLAB.
   Routes : #/  #/cours  #/m/<module>/<onglet>  #/labo  #/quiz  #/progression  #/reglages */
(function (B) {
  'use strict';
  var E = B.engine, esc = E.esc, S = B.store;
  var view = document.getElementById('view'), titleEl = document.getElementById('title'), backBtn = document.getElementById('btn-back');
  var current = null; // objet avec destroy() pour l'écran actif (libère animations et écouteurs)

  /* ---------- utilitaires ---------- */
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }
  function confirmBox(msg, okLabel) {
    return new Promise(function (resolve) {
      var d = document.createElement('dialog');
      d.innerHTML = '<p>' + esc(msg) + '</p><div class="row"><button class="btn" data-v="0">Annuler</button><button class="btn danger" data-v="1">' + esc(okLabel || 'Confirmer') + '</button></div>';
      document.body.appendChild(d);
      var done = function (v) { if (d.open && d.close) d.close(); d.remove(); resolve(v); };
      d.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) done(b.dataset.v === '1'); });
      d.addEventListener('cancel', function () { done(false); });
      if (d.showModal) d.showModal(); else d.setAttribute('open', '');
    });
  }
  function reduceMotion() {
    var m = S.get().settings.motion;
    if (m === 'reduce') return true; if (m === 'full') return false;
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function applyTheme() {
    var s = S.get().settings, r = document.documentElement;
    if (s.theme === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', s.theme);
    r.setAttribute('data-motion', reduceMotion() ? 'reduce' : 'full');
    var dark = s.theme === 'dark' || (s.theme === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = dark ? '#07142a' : '#0b1d3a';
  }
  function setScreen(title, route, back) {
    titleEl.textContent = title; document.title = title === 'BIOLAB' ? 'BIOLAB — Mon laboratoire de génétique' : title + ' · BIOLAB';
    backBtn.hidden = !back; backBtn.dataset.to = back || '';
    Array.prototype.forEach.call(document.querySelectorAll('#tabbar a'), function (a) { a.classList.toggle('on', a.dataset.r === route); });
  }
  function fresh() { // vide l'écran précédent proprement
    if (current && current.destroy) { try { current.destroy(); } catch (e) { /* ignore */ } }
    current = null; view.innerHTML = ''; view.classList.remove('view-in'); void view.offsetWidth; view.classList.add('view-in'); window.scrollTo(0, 0);
  }
  var MODS = B.content.MODULES;
  function modOf(id) { return B.content.byId(id); }
  /* onglets d'un module : « Cours » en premier quand un cours détaillé existe */
  function tabsOf(m) { return B.cours && B.cours.has(m.id) ? [['cours', 'Cours']].concat(m.tabs) : m.tabs; }

  /* ---------- accueil ---------- */
  function home() {
    setScreen('BIOLAB', 'home'); fresh();
    var d = S.get(), seen = MODS.filter(function (m) { return d.viewed[m.id]; }).length;
    view.innerHTML = '<div class="hero"><h2>BIOLAB</h2><p>Mon laboratoire de génétique</p><p class="small">Terminale C · chapitre « information génétique »</p></div>' +
      '<div class="grid">' +
      tile('#/cours', '📚', 'Cours', seen + ' / ' + MODS.length + ' modules vus') +
      tile('#/m/mutations/labo', '🧪', 'Laboratoire', 'Manipuler une séquence d\'ADN') +
      tile('#/quiz', '❓', 'Quiz', 'Entraînement et mode examen') +
      tile('#/progression', '📊', 'Progression', d.results.length + ' série(s) faite(s)') +
      tile('#/reglages', '⚙️', 'Paramètres', 'Thème, animations, données') +
      tile('#/m/mitose/anim', '🔄', 'Mitose animée', 'Commencer par ici') + '</div>' +
      '<p class="note">Fonctionne hors connexion après la première ouverture. Tes résultats restent sur ce téléphone.</p>';
  }
  function tile(href, ic, t, s) { return '<a class="tile" href="' + href + '"><span class="big" aria-hidden="true">' + ic + '</span><b>' + t + '</b><small>' + esc(s) + '</small></a>'; }

  /* ---------- liste des cours ---------- */
  function cours() {
    setScreen('Cours', 'cours'); fresh();
    var d = S.get();
    view.innerHTML = '<h2>Les 7 modules</h2><div class="modlist">' + MODS.map(function (m) {
      return '<a class="modrow" href="#/m/' + m.id + '"><span class="ic" aria-hidden="true">' + m.icon + '</span><span><b>' + m.letter + ' · ' + esc(m.title) + '</b><span class="s">' + esc(m.sub) + '</span></span>' +
        (d.viewed[m.id] ? '<span class="badge ok">✔ vu</span>' : '<span class="badge">à voir</span>') + '</a>'; }).join('') + '</div>';
  }

  /* ---------- fiche de révision ---------- */
  function ficheHTML(m) {
    var f = B.content.FICHES[m.id], h = '<div class="fiche">';
    if (f.model) h += '<div class="note model"><b>Modèle / simplification :</b> ' + f.model + '</div>';
    h += '<h3>Définitions essentielles</h3><dl class="defs">' + f.defs.map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('') + '</dl>';
    h += '<h3>Explications simples</h3><ul>' + f.simple.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
    h += '<h3>Étapes à retenir</h3><ol>' + f.steps.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>';
    h += '<h3>Schémas légendés</h3><div class="snaps" id="snaps"></div>';
    h += '<h3>Pour le devoir</h3><ul>' + f.devoir.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
    h += '<h3>Erreurs fréquentes</h3><ul>' + f.erreurs.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
    return h;
  }
  function fillSnaps(m, host) {
    var f = B.content.FICHES[m.id], box = host.querySelector('#snaps'), items = [];
    (f.snaps || []).forEach(function (s) { var def = B.scenes.get(s[0]); items.push({ svg: E.snapshot(def, s[1]), cap: s[2] }); });
    if (m.id === 'cellule') { var c = B.schemas.snap('cell'); items.push({ svg: c.svg, cap: c.caption }); }
    if (m.id === 'adn') { var a = B.schemas.snap('dna'); items.push({ svg: a.svg, cap: a.caption }); }
    items.forEach(function (it) { var fg = document.createElement('figure'); fg.appendChild(it.svg); var c = document.createElement('figcaption'); c.textContent = it.cap; fg.appendChild(c); box.appendChild(fg); });
    if (!items.length) box.parentNode.removeChild(box.previousElementSibling), box.remove();
  }

  /* ---------- page d'un module ---------- */
  function module_(id, tab) {
    var m = modOf(id); if (!m) { location.hash = '#/cours'; return; }
    var tabs = tabsOf(m);
    tab = tabs.some(function (t) { return t[0] === tab; }) ? tab : tabs[0][0];
    setScreen(m.letter + ' · ' + m.title, id === 'mutations' && tab === 'labo' ? 'labo' : 'cours', '#/cours'); fresh();
    S.markViewed(id);
    var inner = document.createElement('div');
    view.innerHTML = '<div class="tabs" role="tablist">' + tabs.map(function (t) {
      return '<a class="chip" role="tab" aria-pressed="' + (t[0] === tab) + '" aria-selected="' + (t[0] === tab) + '" href="#/m/' + id + '/' + t[0] + '">' + esc(t[1]) + '</a>'; }).join('') + '</div>';
    view.appendChild(inner);
    var scenes = { anim: id, trans: 'transcription', trad: 'traduction' };
    if (tab === 'cours') {
      current = B.cours.render(inner, id); S.markViewed(id + ':cours');
    } else if (tab === 'fiche') {
      inner.innerHTML = ficheHTML(m); fillSnaps(m, inner); S.markViewed(id + ':fiche');
    } else if (tab === 'experiences') {
      current = B.experiences.mount(inner); S.markViewed(id + ':experiences');
    } else if (tab === 'sequences') {
      current = B.atelier.mount(inner); S.markViewed(id + ':sequences');
    } else if (tab === 'organites') {
      current = B.organites.mount(inner); S.markViewed(id + ':organites');
    } else if (tab === 'schema') {
      current = id === 'cellule' ? B.schemas.cell(inner) : B.schemas.dna(inner);
    } else if (tab === 'labo') {
      current = B.lab.mount(inner, { confirm: confirmBox });
    } else if (scenes[tab]) {
      current = E.createPlayer(inner, B.scenes.get(scenes[tab]), { speed: 1, reduceMotion: reduceMotion });
    }
  }

  /* ---------- quiz ---------- */
  function quiz() {
    setScreen('Quiz', 'quiz'); fresh();
    var host = document.createElement('div'); view.appendChild(host);
    current = B.quiz.mount(host, { confirm: confirmBox });
  }

  /* ---------- progression ---------- */
  function progression() {
    setScreen('Progression', 'progression'); fresh();
    var d = S.get(), topicMod = {}, byMod = {};
    B.quizdata.forEach(function (q) { topicMod[q.t] = q.m; (byMod[q.m] = byMod[q.m] || {})[q.t] = 1; });
    var seen = MODS.filter(function (m) { return d.viewed[m.id]; }).length, n = d.results.length;
    var avg = n ? Math.round(d.results.reduce(function (s, r) { return s + r.pct; }, 0) / n) : 0;
    var best = n ? Math.max.apply(null, d.results.map(function (r) { return r.pct; })) : 0;
    var h = '<div class="card"><div class="stat"><div><b>' + seen + '/' + MODS.length + '</b>modules vus</div><div><b>' + n + '</b>séries de quiz</div><div><b>' + (n ? avg + ' %' : '—') + '</b>moyenne</div></div>' +
      (n ? '<p class="small muted">Meilleur score : ' + best + ' % · Laboratoire : ' + d.lab.ops + ' mutation(s) testée(s)</p>' : '<p class="small muted">Fais un quiz pour voir tes résultats ici.</p>') + '</div>';
    h += '<h2>Par module</h2>';
    MODS.forEach(function (m) {
      var tops = Object.keys(byMod[m.id] || {}), ma = 0, rv = 0;
      tops.forEach(function (t) { var s = S.topicState(t); if (s === 'mastered') ma++; else if (s === 'review') rv++; });
      var pct = tops.length ? Math.round(100 * ma / tops.length) : 0;
      h += '<div class="card"><div class="row"><b>' + m.icon + ' ' + m.letter + ' · ' + esc(m.title) + '</b><span class="badge' + (d.viewed[m.id] ? ' ok' : '') + '">' + (d.viewed[m.id] ? '✔ vu' : 'pas vu') + '</span></div>' +
        '<div class="pbar" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + pct + '%"></i></div>' +
        '<p class="small muted">' + ma + ' notion(s) maîtrisée(s) sur ' + tops.length + (rv ? ' · <b>' + rv + ' à revoir</b>' : '') + ' · <a href="#/m/' + m.id + '/fiche">fiche</a></p></div>';
    });
    var rev = Object.keys(d.topics).filter(function (t) { return S.topicState(t) === 'review'; });
    var mas = Object.keys(d.topics).filter(function (t) { return S.topicState(t) === 'mastered'; });
    h += '<div class="card"><h3>À revoir</h3>' + (rev.length ? '<ul>' + rev.map(function (t) { return '<li>' + esc(t) + (topicMod[t] ? ' — <a href="#/m/' + topicMod[t] + '/fiche">fiche</a>' : '') + '</li>'; }).join('') + '</ul>' : '<p class="muted">Rien pour l\'instant.</p>') + '</div>';
    h += '<div class="card"><h3>Maîtrisées</h3>' + (mas.length ? '<p>' + mas.map(esc).join(' · ') + '</p>' : '<p class="muted">Pas encore de notion maîtrisée (2 bonnes réponses, 70 % de réussite).</p>') + '</div>';
    h += '<div class="card"><h3>Derniers résultats</h3>' + (n ? '<table><tr><th>Date</th><th>Série</th><th>Note</th></tr>' + d.results.slice(-8).reverse().map(function (r) {
      return '<tr><td>' + new Date(r.ts).toLocaleDateString('fr-FR') + '</td><td>' + esc(r.label) + (r.mode === 'exam' ? ' (examen)' : '') + '</td><td>' + B.quiz.fmt(r.note) + '/20 · ' + r.pct + ' %</td></tr>'; }).join('') + '</table>' : '<p class="muted">Aucun quiz terminé.</p>') + '</div>';
    view.innerHTML = h;
  }

  /* ---------- paramètres ---------- */
  function reglages() {
    setScreen('Paramètres', 'home', '#/'); fresh();
    var s = S.get().settings;
    function grp(key, label, opts) {
      return '<div class="card"><h3>' + label + '</h3><div class="opts-row" role="group" aria-label="' + label + '">' + opts.map(function (o) {
        return '<button class="chip" data-k="' + key + '" data-v="' + o[0] + '" aria-pressed="' + (s[key] === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div></div>'; }
    view.innerHTML = grp('theme', 'Thème', [['auto', 'Automatique'], ['light', 'Clair'], ['dark', 'Sombre']]) +
      grp('motion', 'Animations', [['auto', 'Selon le téléphone'], ['reduce', 'Réduites'], ['full', 'Complètes']]) +
      '<div class="card"><h3>Données</h3><p class="small muted">Progression et résultats sont enregistrés uniquement sur cet appareil.</p><button class="btn danger" id="reset">Réinitialiser mes données</button></div>' +
      '<p class="small muted">BIOLAB v1.0 · fonctionne hors connexion</p>';
    view.addEventListener('click', onSettings);
    current = { destroy: function () { view.removeEventListener('click', onSettings); } };
  }
  function onSettings(e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.k) { S.setSetting(b.dataset.k, b.dataset.v); applyTheme(); reglages(); }
    else if (b.id === 'reset') confirmBox('Effacer toute ta progression, tes résultats et tes réglages ? Cette action est définitive.', 'Tout effacer').then(function (y) {
      if (y) { S.reset(); applyTheme(); toast('Données réinitialisées'); reglages(); } });
  }

  /* ---------- routeur ---------- */
  function route() {
    var p = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    var r = p[0];
    if (r === '' ) home();
    else if (r === 'cours') cours();
    else if (r === 'm') module_(p[1], p[2]);
    else if (r === 'labo') location.replace('#/m/mutations/labo');
    else if (r === 'quiz') quiz();
    else if (r === 'progression') progression();
    else if (r === 'reglages') reglages();
    else home();
  }
  window.addEventListener('hashchange', route);
  // toucher l'onglet de l'écran déjà ouvert le réinitialise (ex. relancer un quiz)
  document.getElementById('tabbar').addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (a && a.getAttribute('href') === (location.hash || '#/')) route();
  });
  backBtn.addEventListener('click', function () { location.hash = backBtn.dataset.to || '#/'; });
  document.getElementById('btn-theme').addEventListener('click', function () {
    var s = S.get().settings, order = ['auto', 'light', 'dark'];
    S.setSetting('theme', order[(order.indexOf(s.theme) + 1) % 3]); applyTheme();
    toast('Thème : ' + { auto: 'automatique', light: 'clair', dark: 'sombre' }[S.get().settings.theme]);
  });
  applyTheme(); route();
  B.app = { route: route, toast: toast };

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('service-worker.js').catch(function () { /* hors ligne non dispo */ }); });
  }
})(window.BIOLAB);
