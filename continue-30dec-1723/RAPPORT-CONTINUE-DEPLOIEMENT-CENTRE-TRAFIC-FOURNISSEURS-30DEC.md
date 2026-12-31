# Continue — déploiement production, centre simple 8 portes, trafic, fournisseurs — 30 déc. 2026, 17 h 23 EST

**Vérité inchangée : 0 vente, 0 $ encaissé, 0 fournisseur physique 100 % vert,
0 paiement bout-en-bout testé.** Rien publié, rien envoyé, aucun frais par ce lot.
Visuel accueil rose doré noir verrouillé et nouveau modèle Academy verrouillé :
non touchés.

## 1. Déploiement production — vérifié à 17 h 23 EST (22 h 23 UTC), pas encore en ligne

Preuves relues ce lot (lecture de page, pas navigateur connecté) :

- Accueil `https://bellabay.ca` : page crawlée 22 h 11 UTC, entrée verrouillée
  « MAISON DE BEAUTÉ / BELLA BAY / ENTRER », portes Boutique / Academy /
  Centre d'achat / 140 formations / Routine 5 étapes. Accueil intact.
- Centre `https://bellabay.ca/centre-achat.html` : page crawlée 22 h 23 UTC,
  **ancienne version toujours servie** :
  - « ARTICLES CONFIRMÉS À VENDRE » = 7 produits seulement (coloriage 24,99 $,
    Coquille 14,99 $, activités 14,99 $, guide extensions 19,99 $, journal
    12,99 $, fiches clientes 24,99 $, calculateur 24,99 $ CAD);
  - bloc 13 produits mergé (PR #39) **absent** : Guide Fêtes, V18 et les
    4 livres uniques ne sont pas sur la page production;
  - prix manuels contradictoires toujours affichés : Coiffure 89 $,
    Esthétique 89 $, Cosmétologie/Vente/Gestion 69 $ CAD, contre prix
    verrouillés livres uniques 249,99 / 249,99 / 99,99 / 99,99 $;
  - doublons Café et Cinéma BB Kids ×2 toujours présents;
  - correction clics PR #40 (mergée 22 h 14 UTC, merge
    `15a6ddd7bb4e775a4d629caa5c99be2bc0ca79cf`) non visible en production
    9 minutes après le merge.
- Conclusion honnête : **merge fait ≠ en ligne.** Ne pas annoncer « corrigé
  en ligne » ni « 13 produits sur le site » avant revérification production.

### Geste suivant requis (navigateur du parent, compte connecté)
Vérifier dans Netlify (projet bellabay) : dernier déploiement production,
branche publiée = `main`, publication automatique activée, échec éventuel.
Ensuite revérifier en production, clic par clic : bloc 13 (13 prix exacts,
aucun doublon), Mode/Vêtements hommes = 0 perle, Femme, Enfant, Bijouterie
(perles ici seulement), Animaux, Cuisine, Café vide honnête, image
coloriage → fiche Payhip exacte.

## 2. Centre simple 8 portes — prêt, pas inséré

Décision déjà prise pour Samira (simple, clair, facile) : sous-catégories
utiles mais pas toutes visibles d'un coup. Maximum 5 choix à la fois.

1. Achetables maintenant — 13 Payhip vérifiés, une seule fois
2. Beauté → Maquillage · Coiffure · Onglerie · Parfumerie · Bijouterie
3. Mode → Vêtements femmes · hommes · enfants · Accessoires
4. Maison et cuisine → Maison · Cuisine · Meubles
5. Enfants → Livres et coloriage · Jeux et jouets · Mode enfants
6. Animaux → Chiens · Chats · Jouets
7. Academy — clic direct, modèle verrouillé non touché
8. BB Everyday et Café → Bureau et voyage · Extérieur et jardin · Café

Preuve locale relue ce lot : bloc
`centre-simple-30dec/BLOC-CENTRE-SIMPLE-8-PORTES.html`, 29 liens, 0 lien
`catalogue.html` nu, slugs `?cat=` alignés sur le filtre PR #40
(vetements-homme, vetements-femme, bijouterie, maison-deco, meubles-meubles,
cafe, chiens, chats…), perles en Bijouterie seulement, `<details>` natif,
aucun nouveau style. Coordination ancien → simple : 16 rayons + doublons
fusionnés en 8 portes, Bébé/Ados retirés du premier écran jusqu'à produits
réels, rayon vide = « en préparation » honnête, aucun faux panier.

Ordre obligatoire : (a) déploiement PR #39 + PR #40 confirmé en production,
(b) bloc 8 portes montré à Samira, oui exact, (c) PR séparée, test clic par
clic mobile + bureau, (d) merge sur oui séparé, (e) revérification production.

## 3. Trafic gratuit — fait prouvé et suite

Fait et vérifié :
- Pinterest P-04 Guide publiée : https://ca.pinterest.com/pin/712413234852981776/
  (9,99 $ CAD, campagne `p04_guide_nouvelan` conservée par Pinterest).
- Pinterest P-05 V18 publiée : https://ca.pinterest.com/pin/712413234852981919/
  (29,99 $ CAD, campagne `p05_v18_fiancailles2027`).
- 0 commande prouvée à ce jour; mesure à J+7 par épingle (impressions,
  clics, commandes, net réconcilié écart 0,00 $ avant tout « première vente »).

Suite préparée, rien publié sans oui exact séparé par item :
- Visuels Pinterest premium 1000×1500 des 4 livres uniques à produire/montrer
  avant P-06 Coiffure, P-07 Esthétique, P-08 Vente Gestion, P-09 Technologie.
- Facebook F-02/F-03/F-04, Kijiji K-02 à K-05 (catégorie gratuite + lien
  permis seulement), YouTube Shorts YS-01 à YS-03 (vidéo validée par Samira
  avant publication), groupes seulement avec accord admin écrit, pamphlet
  pliable seulement avec permission de dépôt.
- Snapchat Story Guide : approuvée mais non publiée (mot de passe Web refusé);
  route application mobile ou mot de passe correct au coffre, puis vérification.
- Calendrier une action/jour jusqu'au 5 janv. 2027 déjà préparé dans
  `continue-30dec/trafic/00-RAPPORT-TRAFIC-VAGUE2-30DEC.md`.

## 4. Fournisseurs — plus proches du vert, aucun vert

- **Robotime DP002 — 13/15, le plus proche.** Pilote 59,99 $ CAD + taxes
  approuvé, coût 28,00 $ US livré suivi inclus, marge brute 19,84 $, FR/EN,
  photos autorisées, stock CA 23 au 28 déc. (non reconfirmé). Manque :
  réponse écrite d'Arron Mei au courriel du 30 déc. 8 h 43 (retours, stock du
  jour, paiement, piles/colle, essais) — **ne pas renvoyer**; décision retours
  A (3 jours Robotime tels quels, recommandé) ou B (offre Bella Bay à ses
  frais); statut TPS/TVQ; fiche exacte avec photo officielle montrée;
  checkout testé avant publication.
- **DropshipDuo — devis DDP reçu le 30 déc. 11 h 18** (plus tôt que promis) :
  chouchous x3 10,90 $, chouchous x6 coffret 12,90 $, bonnet réversible
  coffret 15,90 $, bonnet rubans 12,90 $, taie satin 12,50 $, press-on x30
  13,90 $, pince coquillage 11,90 $ CAD livrés, 7-9 jours ouvrables après
  expédition, réclamation 7 jours avec photo/vidéo. L'ensemble de 6 à
  12,90 $ dépasse le plafond approuvé de 9,00 $ pour vente à 14,99 $ :
  réponse approuvée devenue dépassée, **non envoyée**. Décision à reprendre :
  négocier vers 9,00 $, ou retenir taie/bonnet rubans avec prix de vente et
  marge recalculés, droits photo et conformité écrits avant tout listage.
- **Maurina Beauté — 8/15**, lien personnalisé en attente depuis le courriel
  approuvé du 25 déc.; ne pas renvoyer en double.
- **Silhouet-Tone — 5,5/15**, fermé jusqu'au 4 janv. 2027 (inventaire),
  relance préparée pour le 5 janv., oui exact séparé.
- **Collection Bella Bay Luxury 9 modèles premium photographique validée** :
  première vague affiche/tote/t-shirt/étui préparée, coûts Québec Printful/
  Printify vérifiés en lecture, rien publié; mockups fournisseur + coût exact
  + retours + test panier + oui exact par produit avant tout bouton Acheter.
- **Luxury sauna/massage/hot tub/bureau (revente)** : 0 vert. Voies sans stock :
  table Artisan Furniture Canada 25 % sur MSRP, fauteuil Real Relax Canada
  (Québec à confirmer par écrit), chaise Aosom Canada, sauna RecoSauna via
  Awin 7 % affilié, Orivon dealer à prouver. Certification électrique
  canadienne du modèle exact + français Québec + installation/retours écrits
  obligatoires avant listage; hot tub rigide = dealer local/inventaire,
  écarté du modèle sans stock.
- **Awin QP Jewellers 8-15 %** : approuvé, paiement/taxes incomplets, 0 $;
  deeplink exact seulement dans le compte, fiche montrée, oui exact.

## 5. Prochaine décision unique recommandée

D'abord le geste navigateur parent : vérifier le déploiement Netlify
production (branche `main`, publication auto), puis revérifier bloc 13 +
clics en production. Ensuite une seule décision Samira à la fois, dans
l'ordre : (1) bloc centre simple 8 portes montré → oui insertion PR séparée;
(2) retours Robotime A ou B; (3) DropshipDuo négocier 9,00 $ ou articles de
remplacement; (4) prochain item trafic exact (visuel P-06 montré).
