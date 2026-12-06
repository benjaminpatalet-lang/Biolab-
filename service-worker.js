/* BIOLAB — Service Worker : met toute l'application en cache à la première visite
   pour qu'elle fonctionne ensuite hors connexion. Stratégie : cache d'abord,
   puis réseau (et mise à jour du cache). Change CACHE_VERSION à chaque modification. */
const CACHE_VERSION = 'biolab-v1.8.0';
const FILES = [
  './', './index.html', './style.css', './app.js', './manifest.json',
  './engine.js', './store.js', './genetics.js', './content.js', './quizdata.js',
  './scenes.js', './schemas.js', './organites.js', './experiences.js', './atelier.js', './lab.js', './quiz.js', './cours.js', './cours-mitose.js', './cours-cellule.js', './cours-adn.js', './cours-proteines.js', './cours-mutations.js', './cours-replication.js', './cours-meiose.js',
  './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE_VERSION).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => hit || caches.match('./index.html'));
      return hit || net;
    })
  );
});
