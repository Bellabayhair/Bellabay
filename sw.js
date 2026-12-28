const VERSION="bellabay-v27-accueil-sans-personnes-20261227"; /* purge les anciens JS cache-first */
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;if(r.mode==="navigate"||u.pathname.endsWith(".html")){e.respondWith(fetch(r).catch(()=>caches.match(r)));return}/* JS/CSS : cache servi tout de suite, reseau en arriere-plan (les correctifs arrivent sans attendre un changement de version). Autres actifs : cache-first inchange. */
if(/\.(js|css)$/.test(u.pathname)){e.respondWith(caches.match(r).then(c=>{const reseau=fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(VERSION).then(cache=>cache.put(r,copy))}return res}).catch(()=>c);return c||reseau}));return}
e.respondWith(caches.match(r).then(c=>c||fetch(r).then(res=>{if(!res.ok)return res;const copy=res.clone();caches.open(VERSION).then(cache=>cache.put(r,copy));return res})))});
