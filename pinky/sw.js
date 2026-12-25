/* Pinky Security V1 — service worker limité au dossier /pinky/.
   Réseau d’abord pour ne jamais présenter une vieille alerte comme actuelle.
   Le cache sert seulement à ouvrir l’interface hors ligne. */
const CACHE = 'pinky-security-v2-2026-12-25';
const SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icon.svg',
  '../img/pinky-protection-securite.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith('pinky-security-') && key !== CACHE)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  /* Sources publiques externes : toujours réseau direct, aucun cache d’alertes. */
  if (url.origin !== self.location.origin) return;

  /* Hors du périmètre Pinky : ne pas intercepter le reste de Bella Bay. */
  if (!url.pathname.startsWith('/pinky/') && url.pathname !== '/img/pinky-protection-securite.png') return;

  event.respondWith(
    fetch(request)
      .then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request, {ignoreSearch:true});
        if (cached) return cached;
        if (request.mode === 'navigate') return caches.match('./index.html');
        throw new Error('Hors ligne et ressource non mise en cache');
      })
  );
});
