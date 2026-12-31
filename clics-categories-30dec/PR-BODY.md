# Bella Bay — clics catégories coordonnés (vêtements homme ≠ perles)

Problème signalé par Samira le 30 déc. 2026 : cliquer « Homme » dans la boutique
affichait des perles. Cause prouvée : 59 puces catégories pointaient vers
`catalogue.html` sans filtre, et le catalogue commence par la bijouterie/perles.

## Changements (liens seulement, visuel verrouillé intact)
- `centre-achat.html` : 87 puces catégories corrigées vers
  `catalogue.html?cat=<slug>` (ex. `?cat=vetements-homme`,
  `?cat=vetements-femme`, `?cat=bijouterie`, `?cat=animaux`, `?cat=cuisine`).
  Fini les destinations génériques/fausses : vêtements enfants, jouets animaux,
  bébé/famille ne vont plus vers les livres BB Kids; brosses/ciseaux/maquillage
  ne vont plus vers les formations/Academy; café/coffrets ne vont plus vers les
  produits numériques. Puces livres/coloriage/activités enfants gardées.
- `centre-achat.html` : 17 images cliquables corrigées — les 7 produits
  confirmés ouvrent leur fiche Payhip exacte (coloriage, Coquille, activités,
  extensions, journal, fiches, calculateur) au lieu du catalogue; café, Academy,
  centre, bibliothèque, cinéma, concours ouvrent leur section.
- `catalogue-filtre-categories.js` (nouveau) + 1 ligne à ajouter dans
  `catalogue.html` avant `</body>` :
  `<script src="catalogue-filtre-categories.js"></script>`
  Sans `?cat=` le catalogue est inchangé; avec `?cat=` seuls les articles de la
  catégorie cliquée restent, avec bannière nommant la catégorie, retour aux
  catégories et lien tout le catalogue. Catégorie sans article (café, sport…) :
  message honnête « rayon en préparation », jamais un autre rayon à la place.

## Preuves
- Styles identiques (9 blocs `<style>` inchangés), fichier identique hors
  `href`/`onclick` vérifié par script — accueil et visuel rose doré/noir non touchés.
- Filtre testé sur l'inventaire catalogue production (54 articles) :
  homme 6 articles homme 0 perle; femme 6; enfant 5; bijouterie 6 (perles là,
  à leur place); colliers 2; animaux 4; maison 5; cuisine 3; café/sport 0 honnête.
- Aucun produit physique annoncé vendable : mention confirmation fournisseur
  conservée partout. 0 vente, 0 $.

## À vérifier après merge + déploiement (production, pas seulement main)
1. bellabay.ca/centre-achat.html → Vêtements → Homme = 6 articles homme, 0 perle.
2. Femme, Enfant, Bijouterie, Animaux, Cuisine, Café (vide honnête).
3. Image coloriage → fiche Payhip coloriage.
Note : au 30 déc. 22:09 UTC la production servait encore l'ancienne version du
centre (bloc 13 mergé non déployé) — vérifier le déploiement Pages avant d'annoncer en ligne.
