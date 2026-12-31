# Clics catégories — filtre branché, PR #40 mergée, production à revérifier — 30 déc. 2026

Oui exact de Samira : « Oui merge PR40 clics catégories » (17:13 EST).

## Fait et vérifié sur GitHub
- `catalogue.html` récupéré de la branche PR #40 (3 580 855 octets,
  blob SHA `2d922cb3e5332c3657fbef0f235d69f9cf0fef5f`, identique au SHA
  annoncé par le connecteur), 1 seule ligne ajoutée avant `</body>` :
  `<script src="catalogue-filtre-categories.js"></script>`
  (+54 octets, retrait de la ligne = fichier original exact, visuel
  verrouillé intact).
- Push sur `2026-12-30-clics-categories`, commit
  `f240bcc1ab587ec254abc1acf608bb9413d7ff5d` (approuvé, relu).
- PR #40 : 3 fichiers, +126/−10, 2 commits, puis **mergée**,
  merge commit `15a6ddd7bb4e775a4d629caa5c99be2bc0ca79cf`,
  relue closed/merged à 22:14:14 UTC. `main` contient le merge.
  https://github.com/Bellabayhair/Bellabay/pull/40
- Liens centre mergés : 90 liens `catalogue.html?cat=<slug>`
  (79 slugs), homme/femme/enfant/animaux/cuisine/café présents,
  1 seul lien catalogue nu restant (tout le catalogue).
- Checks Netlify sur la PR : Redirect rules success, Header/Pages
  neutral (deploy `6b3582283f12556536e96b00`).

## Production bellabay.ca — PAS encore déployée (vérifié, pas supposé)
- 22:15 UTC : `catalogue-filtre-categories.js` en production = 404.
- 22:18 et 22:21 UTC : `catalogue.html?cat=vetements-homme` et
  `?cat=cafe` servent encore l'ancien catalogue complet commençant par
  les perles, sans bannière de catégorie — le filtre n'y tourne pas
  encore.
- Centre production : ancienne version (7 produits), bloc 13 mergé
  plus tôt toujours pas visible non plus.
- Conclusion : merge fait, déploiement Netlify production en retard ou
  publication auto à vérifier dans Netlify (projet bellabay). Ne pas
  annoncer « corrigé en ligne » avant revérification production :
  Homme = 6 articles homme 0 perle, Femme, Enfant, Bijouterie,
  Animaux, Cuisine, Café vide honnête, image coloriage → Payhip.

Vérité inchangée : 0 vente, 0 $.
