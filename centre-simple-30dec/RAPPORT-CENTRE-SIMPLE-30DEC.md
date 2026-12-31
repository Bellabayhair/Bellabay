# Centre d'achat simple — décision et préparation — 30 déc. 2026

Samira : « je veux pas qu'il y ait trop de choses en même temps, je veux que
ce soit simple, clair, facile à comprendre… les sous-catégories mais si c'est
pas mieux, regarde qu'est-ce qui est mieux toi, tu le fais. »

**Décision prise : les sous-catégories sont utiles, mais PAS toutes visibles
d'un coup.** Le bloc préparé avant (14 sous-catégories en grille) est écarté :
il remplaçait un trop-plein par un autre. À la place : **8 portes** visibles,
et les sous-catégories seulement après le clic sur leur porte.

Visuel accueil rose doré noir verrouillé et nouveau modèle Academy verrouillé :
non touchés. Rien publié/mergé par ce lot. 0 vente, 0 $.

## Les 8 portes (premier écran, rien d'autre)
1. **Achetables maintenant** — les 13 Payhip vérifiés, une seule fois, clic direct.
2. **Beauté** → Maquillage · Coiffure · Onglerie · Parfumerie · Bijouterie
3. **Mode** → Vêtements femmes · Vêtements hommes · Vêtements enfants · Accessoires
4. **Maison et cuisine** → Maison · Cuisine · Meubles
5. **Enfants** → Livres et coloriage · Jeux et jouets · Mode enfants
6. **Animaux** → Chiens · Chats · Jouets
7. **Academy** — clic direct, aucune sous-catégorie.
8. **BB Everyday et Café** → Bureau et voyage · Extérieur et jardin · Café

Maximum 5 choix à la fois, jamais 14-16. Une cliente sait toujours où elle
est : porte → sous-catégorie → produits.

## Ce qui disparaît du premier écran (coordination)
- 16 rayons + doublons (Café ×2, Cinéma ×2, articles confirmés = doublon des
  13) → 8 portes. Détail ligne par ligne : COORDINATION-ANCIEN-VERS-SIMPLE.csv.
- Articles, Coffrets, BB Clothing hiver, Sport, Bébé, Ados : fusionnés dans
  leur porte, pas supprimés du catalogue. Bébé/Ados reviennent en
  sous-catégorie seulement quand il y aura des produits réels à montrer.
- Aucun rayon vide déguisé : sous-catégorie sans article = « en préparation »
  honnête (filtre PR #40), jamais un autre rayon, aucun faux prix/panier.
  Physique toujours 0 vert; seuls les 13 Payhip ont un bouton d'achat.

## Clics coordonnés (le bug hommes → perles ne revient pas)
- Bloc prêt : BLOC-CENTRE-SIMPLE-8-PORTES.html — 29 liens vérifiés par script :
  0 lien `catalogue.html` nu, 0 libellé en double, chaque sous-catégorie =
  `catalogue.html?cat=<slug>` aligné sur les slugs du filtre PR #40
  (vetements-homme, bijouterie, maison-deco, meubles-meubles… vérifiés dans
  catalogue-filtre-categories.js). Perles = Bijouterie seulement.
- Sous-catégories en élément natif `<details>` : aucun JavaScript ajouté,
  aucune couleur/police/image nouvelle, classes .chips/.chip existantes —
  le visuel verrouillé ne change pas.
- Dépendance honnête : ce bloc suppose le filtre catalogue de la PR #40
  branché (ligne script dans catalogue.html) et déployé; sans lui, les liens
  ?cat= arrivent non filtrés. Ordre : PR #40 merge + déploiement + revérif
  production, puis ce bloc en PR séparée montrée à Samira avant merge.

## Test avant de dire « terminé »
Mobile + bureau, clic par clic : 8 portes visibles sans défilement de choix;
Mode → Vêtements hommes = 0 perle; Beauté → Bijouterie = perles permises ici
seulement; Enfants → Livres ≠ vêtements; Achetables = 13 prix exacts sans
doublon; accueil et Academy avant/après identiques; revérifier en production
après déploiement, pas seulement sur main.

## Prochaine décision unique
Après PR #40 en production : oui exact Samira sur ce bloc 8 portes montré,
insertion en PR séparée, test clic par clic, merge sur oui séparé.
