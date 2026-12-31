# Clics catégories — branche, push, PR #40 — 30 déc. 2026

Samira présente, approbations lancées et approuvées une par une (3 écritures).

- Branche `2026-12-30-clics-categories` créée depuis main
  `0c73a846768de88fdbdf25e3fc90c207560e7d28` (bloc 13 mergé PR #39).
- Push snapshot 2 fichiers, commit
  `74ac51d9864598787c37bc5e6ce566406bc301e2` :
  `centre-achat.html` corrigé (87 puces → `catalogue.html?cat=<slug>`,
  17 images → destinations exactes, visuel verrouillé intact, styles
  identiques) + `catalogue-filtre-categories.js` (nouveau).
- PR #40 ouverte, relue : open, merged false, 2 fichiers, +125/−9,
  head `2026-12-30-clics-categories` → base `main`.
  https://github.com/Bellabayhair/Bellabay/pull/40

## Restant avant que le filtre fonctionne en production
1. Ajouter 1 ligne dans `catalogue.html` avant `</body>` :
   `<script src="catalogue-filtre-categories.js"></script>`
   (catalogue.html 3,58 Mo, non téléchargeable par le connecteur de
   lecture, aucune copie locale — à faire via l'interface GitHub ou une
   session avec accès au fichier complet, sur la même branche avant merge,
   sinon les liens ?cat= arrivent sur le catalogue non filtré.)
2. Merge seulement sur oui exact séparé de Samira.
3. Après merge + déploiement Pages : revérifier production
   Homme/Femme/Enfant/Bijouterie/Animaux/Cuisine/Café + image coloriage
   → Payhip avant d'annoncer corrigé en ligne. Au 30 déc. 22:09 UTC la
   production servait encore l'ancienne version du centre (bloc 13 mergé
   non déployé).

Vérité inchangée : 0 vente, 0 $, aucun produit physique vert ajouté.
