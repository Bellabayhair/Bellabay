# Clics catégories coordonnés — audit et correction préparée — 30 déc. 2026

Samira : « je clique dans la boutique pour vêtements pour hommes et puis ça me
sort des perles… coordonner tout, faire en sorte que ça fonctionne bien. »
Elle a raison, cause trouvée et correction préparée. Rien poussé/mergé par ce
lot (session arrière-plan : préparation seulement, approbations interactives
requises). Visuel accueil verrouillé non touché.

## Cause prouvée
- `centre-achat.html` (main, commit 0c73a846) : 243 liens, dont **59 puces
  catégories → `catalogue.html` sans aucun filtre**. Production catalogue.html
  commence par Collier de perles, Pendentif perle, Boucles perle… donc Homme,
  Femme, Chiens, Cuisine, Sport affichaient tous les perles en premier.
- Autres fausses destinations : Vêtements enfants / Jouets animaux / Ensemble
  neige / Bébé-famille / Coffrets enfants → livres BB Kids; Brosses, Peignes,
  Ciseaux, Extensions, Ongles → formations.html; Maquillage/Coiffure/Esthétique
  → #academy; Café/Coffrets → produits numériques confirmés.
- 17 images cliquables → catalogue.html, dont les 7 produits numériques
  confirmés : cliquer le coloriage ouvrait les perles au lieu de sa fiche Payhip.
- Correct déjà : cartes catégories boutique → sections #cat-*; menu Hommes →
  bb-clothing.html#hommes (section Hommes réelle vérifiée production);
  menu Catalogue → catalogue.html complet.

## Correction préparée (pr-files/)
- `centre-achat.html` corrigé : 87 puces → `catalogue.html?cat=<slug>` coordonné
  par section+libellé; 17 images → destination exacte (7 fiches Payhip,
  café/Academy/centre/bibliothèque/cinéma/concours, BB Clothing/Everyday/Sport filtrés).
  Preuve : fichier identique à l'original hors href/onclick, 9 blocs style
  identiques — aucun changement visuel, accueil intact, bloc 13 conservé.
- `catalogue-filtre-categories.js` : filtre par slug (titre+catégorie, exclusions
  ado/bébé pour femme/homme), bannière catégorie + retour, vide honnête
  « en préparation » jamais remplacé par un autre rayon. À brancher par 1 ligne
  script dans catalogue.html avant </body> (fichier 3,58 Mo sur GitHub, non
  téléchargeable par le connecteur de lecture — à faire dans la session
  interactive de push, voir PR-BODY.md).
- Audit complet avant/après : AUDIT-CLICS-AVANT-APRES-30DEC.csv (116 lignes).

## Test du filtre (inventaire catalogue production, 54 articles)
Homme 6/6 homme 0 perle · Femme 6 · Enfant 5 · Bijouterie 6 (perles à leur
place) · Colliers 2 (sans collier chien) · Parfum homme 1 · Animaux 4 ·
Chiens 1 · Maison 5 · Cuisine 3 · Onglerie 6 · Sacs 2 · Café 0 honnête ·
Sport 0 honnête. JS syntaxe vérifiée (node --check).

## État production au moment de l'audit (30 déc. 22:09 UTC)
- centre-achat.html production = ancienne version, bloc 13 mergé (PR #39)
  toujours pas déployé/servi. Ne pas annoncer en ligne avant revérification.
- PR ouvertes : #38 (726 fichiers) notamment; #37/#39 selon historique — relire
  avant push. Main = 0c73a846768de88fdbdf25e3fc90c207560e7d28.

## Suite interactive (Samira présente, approbations fraîches)
1. Branche `2026-12-30-clics-categories` (1 approbation), push snapshot
   centre-achat.html + catalogue-filtre-categories.js + ligne script dans
   catalogue.html (1 approbation), PR avec PR-BODY.md (1 approbation).
2. Merge seulement sur oui exact séparé de Samira.
3. Après déploiement : revérifier production Homme/Femme/Enfant/Bijouterie/
   Animaux/Cuisine/Café + image coloriage → Payhip, puis seulement annoncer corrigé en ligne.

## Hors périmètre, à décider séparément
- Rayon luxury sauna/massage/spa/bureau accepté par Samira (« on le rajoute ») :
  aucun produit vert, donc pas de bouton Acheter; ajout comme section
  « en préparation » = changement de contenu à montrer/valider, non inclus ici
  pour ne pas toucher au visuel verrouillé sans son oui sur l'élément exact.
- Vérité inchangée : 0 vente, 0 $, 0 produit physique vert.
