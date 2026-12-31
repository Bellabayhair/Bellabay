# Bella Bay — vérification lecture seule GitHub / Netlify / Marketplace — 30 déc. 2026, 8 h 55 EST

**Aucun merge, aucune publication, aucun déploiement, aucun fichier du site touché.**
Visuel accueil / centre stable verrouillé : non modifié par cette vérification.

## GitHub — Bellabayhair/Bellabay
- Compte connecté : Bellabayhair. `main` = `9ce92ded36bddc46deb7cb8121e54a3217c73429` (29 déc. 2026).
- 6 PR ouvertes : #38, #37, #23, #10 (brouillon), #9 (brouillon), #8.

### PR #37 — accueil / centre virtuel — NE PAS MERGER sans oui exact séparé
- https://github.com/Bellabayhair/Bellabay/pull/37 — « Centre virtuel: retour au style avant + image accueil entree Bella Bay »
- État : open, merged=false, draft=false, mergeable_state=clean, auto_merge=null.
- Branche `2026-12-30-corrections` @ `25e7c1f56b8b4d8a673a35f0dd76f566a02239d9`, base `main` @ `9ce92de…`.
- 2 commits, 2 fichiers, +3 / −2 : `centre-virtuel.html`, `img/accueil-bella-bay-entree-30dec.svg`.
- C'est précisément la zone verrouillée (accueil/centre) : elle reste en aperçu seulement, production inchangée.

### PR #38 — 726 fichiers — aucun merge
- https://github.com/Bellabayhair/Bellabay/pull/38 — titre annonçant « 727 fichiers »
- État : open, merged=false, draft=false, mergeable_state=clean, auto_merge=null.
- Branche `2026-12-30` @ `2fb810cfc8741b06afb9a031453500e469e90b8d`, base `main` @ `9ce92de…`.
- Preuve du compte : changed_files=726 et liste des fichiers relue au complet = 726 noms (écart de 1 avec le titre/corps « 727 » à corriger avant tout merge éventuel).
- 18 commits, +96 184 lignes. Aucun `index.html`, `centre-virtuel.html`, `_redirects`, `netlify.toml` ni `mp/*` dans la liste : cette PR ne déploie pas les redirections Marketplace et ne touche pas directement l'accueil.

## Netlify
- PR #37 : statut `netlify/bellabay/deploy-preview` = success, « Deploy Preview ready! », https://deploy-preview-37--bellabay.netlify.app (13 h 49 UTC). Page `centre-virtuel.html` de l'aperçu relue : elle charge.
- PR #38 : statut `netlify/bellabay/deploy-preview` = success, « Deploy Preview ready! », https://deploy-preview-38--bellabay.netlify.app (13 h 54 UTC). Accueil de l'aperçu relu : même texte que l'accueil en production.
- Production https://bellabay.ca/ relue : charge, « BELLA BAY — Maison de beauté », portes Boutique / Academy / Centre d'achat. Aucune mise en production des PR #37/#38 (non fusionnées).
- Attention aperçu #37 : le texte extrait contient des surpromesses catalogue (ex. centaines de produits « prêts ») contraires à la vérité 0 vente / 3 produits achetables — à ne pas présenter comme vendable et à corriger avant tout merge.

## Marketplace — redirections bellabay.ca/mp/*
- En production : **pas déployées**. Les 3 liens répondent 404 le 30 déc. :
  - https://bellabay.ca/mp/guide-fetes → 404
  - https://bellabay.ca/mp/manuel-v18 → 404
  - https://bellabay.ca/mp/calculateur-marge → 404
- Préparées localement seulement : `marketplace-redirections-mp-30dec/_redirects` (302 vers Payhip + UTM, variantes `/`, règles `/academie` conservées). Absentes des PR #37 et #38.
- Test local relancé : 6/6 exact (302 + Location + UTM), `/academie` → 200 conservé, `/mp/inconnu` → 404 (aucune redirection générique vers l'accueil).
- Cibles Payhip relues vivantes, InStock : Guide 9,99 $ CAD (https://payhip.com/b/OBo3V), V18 29,99 $ CAD (https://payhip.com/b/V2l1A), Calculateur 24,99 $ CAD (https://payhip.com/b/P1iQ4). 0 commande inchangé.

## Décision requise (une à la fois, rien fait sans oui exact)
1. PR #37 : valider visuellement l'aperçu Netlify (mobile + bureau) ou refuser — merge seulement sur oui exact séparé, visuel verrouillé.
2. Redirections Marketplace : « Oui déploie les 3 redirections bellabay.ca/mp/ vers Payhip, puis teste les 3 liens » — couvre le déploiement seulement, pas les annonces Marketplace (oui exact par article ensuite).
3. PR #38 : corriger l'écart 726/727 dans le titre avant toute décision de merge.
