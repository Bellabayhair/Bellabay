/* Bella Bay — service worker de l'application officielle.
   Stratégie de mise à jour : réseau d'abord pour les pages (jamais de
   vieille version coincée), cache seulement pour les icônes et le
   manifest. Chaque nouvelle version remplace l'ancienne immédiatement. */
var VERSION = 'bella-bay-app-2026-12-17-app-belle-v4';
var CACHE = VERSION;
var STATIQUES = ['/manifest.webmanifest', '/bella-patron.css', '/logo-bb.png', '/apple-touch-icon.png', '/favicon.ico'];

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
  if (url.origin !== self.location.origin) return; /* PayPal et externes : direct */

  if (STATIQUES.indexOf(url.pathname) !== -1) {
    e.respondWith(
      caches.match(req).then(function (cache) {
        var reseau = fetch(req).then(function (rep) {
          var copie = rep.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copie); });
          return rep;
        }).catch(function () { return cache; });
        return cache || reseau;
      })
    );
    return;
  }

  /* Pages et produits : réseau d'abord, cache en secours hors ligne. */
  e.respondWith(
    fetch(req).then(function (rep) {
      if (req.mode === 'navigate' && rep.ok) {
        var copie = rep.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copie); });
      }
      return rep;
    }).catch(function () {
      return caches.match(req).then(function (cache) {
        return cache || caches.match('/');
      });
    })
  );
});
