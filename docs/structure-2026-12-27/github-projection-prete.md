# Bella Bay — projection GitHub prête, vérification en direct 2026-12-27

Préparé le 2026-12-27 vers 13 h 42–13 h 45 EST. Aucun changement au site.
Branche `structure-bella-bay-2026-12-27` vérifiée à la tête `a030156f`
(commit complet a030156fbbfcf0c5329c7d06ed2bc99ec23ba4d3, 18 h 38 UTC).
`main` vérifiée à `26be3a62`, parent du commit structure : main et
`index.html` non touchés par la structure. Base verrouillée `560acc01`
à ne jamais réécrire ; vérifier qu'elle reste ancêtre avant tout merge.

## Preuves en direct (lecture de page, pas navigateur interactif)

L'outil de lecture ne donne le code HTTP que sur erreur ; « servi » =
contenu réel reçu à l'heure indiquée, sans code affiché.

| URL | Résultat | Preuve |
|---|---|---|
| https://bellabay.ca/ | Servi, crawl 18 h 35 UTC | Titre « Bella Bay — Site officiel » ; code BELLA −10 % produits physiques, exclusions manuels/numérique/trousses affichées ; PayPal/cartes ; manuels 89/89/69 $ ; 100 Nail Art Designs 14,99 $ achetable |
| https://bella-bay-shop.fourthwall.com/en-cad/collections/all | Servi, crawl 18 h 42 UTC | 45 produits listés (0–44), 10,24 $ à 102,46 $ CAD |
| https://bellabay.ca/feed/google-shopping-feed.csv | Servi, crawl 18 h 17 UTC | En-tête 15 champs ; liens `/produit/<id>.html` ; `shipping CA::Standard:0 CAD` ; premiers produits `out_of_stock` |
| https://bellabay.ca/feed/catalogue-whatsapp-bella-bay.csv | Servi, crawl 18 h 43 UTC | Flux Meta CSV, 11 champs, mêmes produits en `in stock` |
| https://bellabay.ca/feed/meta.xml | **HTTP 404 confirmé** | Erreur explicite de l'outil, http_status=404 |
| Instagram designs https://www.instagram.com/p/Dhdi_fdj_SY/ | Vivant | @bellabay.coiffure, 2026-12-27 10 h 14, carrousel 8 slides |
| Instagram mannequin https://www.instagram.com/p/Dhdj2OID4lz/ | Vivant | @bellabay.coiffure, 2026-12-27 10 h 21, carrousel 8 slides |
| Threads mannequin https://www.threads.com/@bellabay.2k/post/Dhdj6zsD6t2 | Vivant | @bellabay.2k, 2026-12-27 10 h 22 |
| Threads nouveaux univers https://www.threads.com/@bellabay.2k/post/DhdkzmmD0sG | Vivant | 2026-12-27 10 h 30, 9 visuels |
| Threads BB Kids https://www.threads.com/@bellabay.2k/post/Dhdk26ODzqM | Vivant | 2026-12-27 10 h 30, gratuit/sûr affiché |
| Threads centre d'achat https://www.threads.com/@bellabay.2k/post/DhdlB6ej5Ri | Vivant | 2026-12-27 10 h 32, BELLA BAY sur le mur |

Non vérifié ici (exige un navigateur frais interactif, règle du skill
`bella_bay_site_deploy_verification`) : panier qui s'ouvre/ferme, calcul
réel des taxes et du code BELLA à la caisse, Bella IA, Pinky absente de
l'entrée en visuel, logo v4 zoomé. Ne pas annoncer « testé » sans ça.

## Corrections notées, à faire avant promotion (aucune faite ici)

1. **Taxes 0 $ onglerie** : l'accueil affiche « taxes 0 $ » dans la
   section B.B Nails, et aucune mention TPS/TVQ dans le texte lu, alors
   que la règle Bella Bay est TPS 5 % + TVQ 9,975 % après remise.
   Décision Miraa + vérification du calcul panier, puis aligner le texte
   sur le calcul réel (jamais l'inverse sans son oui).
2. **Code BELLA et numérique** : exclusions affichées (manuels, lot des
   3 manuels, produits numériques, trousses exclus ; « exclu du
   numérique » en onglerie). Mais une bannière dit « −10 % sur vos
   services et la boutique » sans exclusions : harmoniser la formulation
   partout, et tester à la caisse qu'un numérique ne reçoit pas −10 %
   et qu'un physique le reçoit.
3. **Disponibilité flux incohérente** : Google déclare les premiers
   produits `out_of_stock`, Meta CSV les déclare `in stock`. Régénérer
   les deux flux depuis la même source de vérité avant tout import
   Meta/Google ; ne pas promouvoir un flux contradictoire.
4. **meta.xml 404** : soit générer `feed/meta.xml` depuis le CSV Meta,
   soit brancher Meta sur le CSV existant. Ne pas laisser un lien mort
   dans les dossiers de transfert.
5. Écart prix vu : Mascara 19,00 $ dans le panier cadeau de l'accueil,
   17,99 $ dans les flux. Trancher le prix vrai, aligner partout.

## Quoi fusionner, après oui visuel de Miraa seulement

Rien de visible ne fusionne sans : sauvegarde, test, oui visuel sur la
version exacte. Ordre sûr, un pas à la fois, preuve en direct à chaque pas :

0. **Sauvegarde** : noter la tête `main` du moment, créer une branche de
   sauvegarde de `main`, exporter `index.html` et son hash, vérifier
   l'historique GitHub et que `560acc01` reste ancêtre. Aucun force-push.
1. **Docs seulement** : fusionner `docs/structure-2026-12-27/` (11
   fichiers + ce fichier) vers `main`. Aucun effet visuel ; attendre la
   fin du build GitHub Pages, puis relire bellabay.ca en navigateur
   frais pour prouver que le site répond toujours.
2. **Page univers non reliée** : déployer `univers.html` (depuis
   `site-apercu/univers-apercu.html`, enrichie : BELLA BAY en toutes
   lettres sur le mur/officiel, BB droit sur produits, photo mannequin
   représentative premium par univers, bouton d'achat seulement pour le
   vendable confirmé, affiliations #pub par nom du magasin, sinon
   « En attente de confirmation », BB Kids séparé, contacts seulement
   bellabay.ca / WhatsApp 514-582-2856 / bellabay.coiffure@gmail.com).
   `index.html` non touché. Vérifier l'URL directe en navigateur frais,
   chaque carte, chaque lien.
3. **Lien menu minimal** : après oui visuel sur la page en ligne, un seul
   ajout de lien dans `index.html`, diff relu ligne par ligne, build
   attendu, preuve fraîche : lien visible, page univers ouverte, panier
   et Bella IA toujours fonctionnels, Pinky absente de l'entrée.
4. **Corrections texte** : taxes 0 $ et formulation BELLA/numérique,
   commit séparé, test panier réel (physique −10 %, numérique sans
   −10 %, taxes selon décision), preuve fraîche.
5. **Flux** : régénérer Google + Meta alignés, corriger ou retirer
   meta.xml, relire les trois URL en direct avant de les donner à
   Google/Meta. Création de catalogue Meta / Merchant = clics Miraa.
6. **Produits par lots** : seulement avec confirmation fournisseur
   écrite (SKU, photo réelle, prix, logo, certification si applicable),
   un lot à la fois, chaque fiche vérifiée en direct.

Retour arrière à chaque pas : revert du commit du pas, jamais réécrire
l'historique, jamais toucher `560acc01`.

## Blocages réels

- Oui visuel de Miraa sur la page univers exacte : en attente.
- Test interactif navigateur frais : à faire par l'agent navigateur.
- Décision taxes (texte 0 $ contre règle TPS/TVQ) : Miraa.
- Flux : disponibilité Google/Meta contradictoire, meta.xml 404.
- Aucun produit nouveau vendable sans confirmation écrite ; Fourthwall
  45 et affiliations #pub restent les vendables vérifiés du jour.
