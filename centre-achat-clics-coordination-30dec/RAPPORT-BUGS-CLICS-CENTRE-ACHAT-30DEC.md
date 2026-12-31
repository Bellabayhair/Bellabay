# Bugs clics centre d'achat Bella Bay — analyse équipe 30 déc. 2026

Visuel accueil rose doré noir verrouillé non touché. Rien publié/mergé par cette analyse. 0 vente, 0 $.

## Cause prouvée du bug « vêtements hommes → perles »
- Tuiles principales correctes : 16 ancres uniques (#cat-vetements, #cat-bijouterie, #cat-parfum, #cat-animaux…).
- Sous-catégories cassées : **59 liens `href="catalogue.html"` nus, 0 paramètre, 0 ancre**. Homme/Femme/Unisexe, parfum femme/homme, colliers, chiens, couteaux… même URL sans contexte.
- `catalogue.html` en production commence par : Collier de perles, Pendentif perle or, Boucles d'oreilles perle, Bracelet de perles, Bague perle or (Bijouterie · Parfumerie). Donc clic Hommes sans filtre = perles en premier. Samira a raison.
- Catalogue catégories fusionnées : Femmes · Hommes (femme d'abord, veston homme 7e), Bijouterie · Parfumerie, Ados · Enfants · Bébés, Animaux · Maison · Cuisine. Aucune sous-catégorie séparée.

## Autres glitchs prouvés
- Enfant/Bébé/Ado, Vêtements enfants, Ensemble neige enfant, Jouets animaux → `bb-kids-deux-livres.html` (livres, faux rayon).
- Brosses/Peignes/Ciseaux/Outils/Trousse, Extensions/Ongles/Cosmétologie → `formations.html` (faux rayon).
- Café/Coffrets → `#articles-confirmes` (numériques, faux rayon).
- Doublons : Café ×2, Cinéma BB Kids ×2, Animaux/Cuisine/vêtements enfant/Homme répétés; bloc 13 ajouté sans retirer ancien bloc = 7 Payhip en double dans les fichiers mergés.
- Production encore 7/13 produits (bloc 13 mergé, déploiement en retard au 30 déc. 22:09 UTC); prix Academy contradictoires 89/89/69 $ vs livres uniques 249,99/249,99/99,99/99,99 $ verrouillés.
- Ancres sans scroll-margin-top sous en-tête fixe; ordre sections ≠ tuiles; longue page empilée = impression mauvaise place.
- Menu haut utilise le bon patron (bb-clothing.html#hommes) que les rayons n'utilisent jamais : deux systèmes incohérents.

## Coordination à appliquer (sur oui exact Samira, PR séparée)
1. Sous-catégories visibles sous Boutique, grille jamais cachée : Vêtements femmes / hommes / enfants, Bébé, Ados, Animaux, Bijouterie, Parfumerie, Beauté, Onglerie, Maison, Cuisine, Meubles, Achetables maintenant. Bloc prêt : BLOC-SOUS-CATEGORIES-BOUTIQUE-PRET.html.
2. 1 libellé = 1 destination filtrée : `catalogue.html?rayon=vetements&public=hommes` etc. Cartographie : CARTOGRAPHIE-CLICS-CORRIGEE-30DEC.csv.
3. catalogue.html : lire rayon/public/sous, filtre égalité exacte data-rayon/data-public/data-sous (jamais includes), H1 + fil d'Ariane « Vêtements › Hommes », état vide honnête En préparation, sans paramètre = grille des rayons pas des produits. Perles = bijouterie seulement, contrôle automatique avant publication.
4. Physique 0 vert : aucun prix/panier/stock; seuls les 13 Payhip ont Ajouter au panier, une seule fois chacun.
5. Dédoublonner Café/Cinéma/bloc produits; aligner prix Academy; scroll-margin-top; un seul système menu+tuiles+rayons.

## Test avant « terminé »
Chaque tuile et sous-catégorie cliquée mobile 390px + bureau : Hommes = zéro perle/bijou; Enfants vêtements ≠ livres; Bijouterie colliers = perles permises ici seulement; Parfumerie femme/homme séparées; Animaux chiens/chats/jouets; 13 Payhip prix exacts sans doublon; accueil avant/après identique; revérifier en production après déploiement, pas seulement main.

## Prochaine décision unique
Oui exact Samira : appliquer correction clics centre-achat + catalogue (sous-catégories filtrées) en PR, sans toucher visuel verrouillé, puis test clic par clic avant merge.
