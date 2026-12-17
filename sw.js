/* Bella Bay — service worker application, modèle Academy captures.
   Pages : réseau d'abord SANS cache HTTP (no-store), pour ne jamais
   resservir une vieille page avec d'anciennes heures.
   Cache seulement en secours hors ligne. Nouvelle version = anciens
   caches supprimés immédiatement. */
var VERSION = 'bella-bay-app-2026-12-17-academy-captures-v5';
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

  if (req.mode === 'navigate' || /\.html$/.test(url.pathname) || url.pathname === '/') {
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(function (rep) {
        if (rep.ok) {
          var copie = rep.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copie); });
        }
        return rep;
      }).catch(function () {
        return caches.match(req).then(function (cache) {
          return cache || caches.match('/application.html');
        });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (cache) {
      var reseau = fetch(req).then(function (rep) {
        if (rep.ok) {
          var copie = rep.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copie); });
        }
        return rep;
      }).catch(function () { return cache; });
      return cache || reseau;
    })
  );
});
