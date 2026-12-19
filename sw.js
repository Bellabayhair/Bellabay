/* Bella Bay — service worker application, une page par section.
   Pages : réseau d'abord SANS cache HTTP (no-store).
   Cache seulement en secours hors ligne. Nouvelle version = anciens
   caches supprimés immédiatement.
   2026-12-19 : injecte le nouvel accueil éditorial (accueil-2026.js)
   uniquement sur la page d'accueil, sans modifier index.html. */
var VERSION = 'bella-bay-app-2026-12-19-accueil-v13';
var CACHE = VERSION;
var STATIQUES = ['/manifest.webmanifest', '/logo-bb.png', '/apple-touch-icon.png', '/favicon.ico'];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(STATIQUES); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (cles) {
      return Promise.all(cles.map(function (cle) {
        return cle === CACHE ? null : caches.delete(cle);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('message', function (e) {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  var estPage = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname === '/';
  if (estPage) {
    e.respondWith(
      fetch(req.url, { cache: 'no-store', credentials: 'same-origin' })
        .then(function (rep) {
          var estAccueil = url.pathname === '/' || url.pathname === '/index.html';
          if (!estAccueil || !rep.ok) {
            var copieSimple = rep.clone();
            caches.open(CACHE).then(function (c) { c.put(req, copieSimple); });
            return rep;
          }
          return rep.text().then(function (html) {
            if (html.indexOf('accueil-2026.js') === -1 && html.indexOf('</body>') !== -1) {
              html = html.replace('</body>', '<script src="accueil-2026.js?v=20261219e" defer></' + 'script></body>');
            }
            var entetes = new Headers(rep.headers);
            entetes.delete('content-length');
            var reponse = new Response(html, { status: rep.status, statusText: rep.statusText, headers: entetes });
            var copie = reponse.clone();
            caches.open(CACHE).then(function (c) { c.put(req, copie); });
            return reponse;
          });
        })
        .catch(function () {
          return caches.match(req).then(function (c) { return c || caches.match('/index.html'); });
        })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (cache) {
      var reseau = fetch(req).then(function (rep) {
        if (rep && rep.status === 200) {
          var copie = rep.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copie); });
        }
        return rep;
      }).catch(function () { return cache; });
      return cache || reseau;
    })
  );
});
