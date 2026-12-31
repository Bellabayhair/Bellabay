# Bella Bay International Shopping Mall — Intégration, fiches et vérification

**Date :** 30 décembre 2026 · **Statut : préparation locale seulement**
**Rien publié, rien fusionné (aucun merge), aucun lien marchand actif, aucune dépense.**

## 0. Point de départ inspecté (lecture seule)

- `~/workspace/bella-bay/centre-virtuel-corrections-30dec/` inspecté :
  `RAPPORT-CORRECTIONS-30DEC.md`, `PR-BODY.md`, `centre-virtuel.diff`,
  `pr-files/centre-virtuel.html`.
- État connu : l'accueil du centre virtuel (`centre-virtuel.html`, style
  marbre noir / rose / doré restauré, image d'entrée de Samira) est
  **verrouillé** : cette intégration ne le modifie pas, ne le remplace pas
  et n'y ajoute aucun lien sans autorisation exacte séparée de Samira.
- Palette existante réutilisée pour la cohérence : rose poudré `#f6dbe3`,
  doré `#e8cf98` / `#c9a45c`, noir `#070405`, plus magenta en accent
  (signature Bella Bay rose poudré → magenta).
- Vérité commerciale au 30 déc. 2026 : 0 produit vert, 0 vente, 0 commission.
  Le centre commercial international démarre donc avec **tous les boutons
  désactivés** jusqu'à approbation réelle, magasin par magasin.

## 1. Structure — 20 départements (FR / EN)

Chaque département a un slug stable (sans accent), un nom FR, un nom EN et
une courte description bilingue. Les zones existantes Bella Bay Academy et
BB Kids restent hors de ces 20 départements (elles gardent leurs pages).

| # | Slug | Département FR | Department EN |
|---|------|----------------|---------------|
| 1 | `beaute-soins` | Beauté et soins | Beauty & Care |
| 2 | `coiffure-pro` | Coiffure professionnelle | Professional Hair |
| 3 | `maquillage` | Maquillage | Makeup |
| 4 | `parfumerie` | Parfumerie | Fragrance |
| 5 | `mode-femme` | Mode femme | Women's Fashion |
| 6 | `mode-homme` | Mode homme | Men's Fashion |
| 7 | `enfants-bebes` | Enfants et bébés | Kids & Baby |
| 8 | `chaussures-sacs` | Chaussures et sacs | Shoes & Bags |
| 9 | `bijoux-montres` | Bijoux et montres | Jewellery & Watches |
| 10 | `maison-deco` | Maison et décoration | Home & Decor |
| 11 | `cuisine-table` | Cuisine et table | Kitchen & Dining |
| 12 | `electronique` | Électronique | Electronics |
| 13 | `sport-plein-air` | Sport et plein air | Sports & Outdoors |
| 14 | `sante-bien-etre` | Santé et bien-être | Health & Wellness |
| 15 | `voyage-bagages` | Voyage et bagages | Travel & Luggage |
| 16 | `jouets-jeux` | Jouets et jeux | Toys & Games |
| 17 | `livres-medias` | Livres et médias | Books & Media |
| 18 | `animaux` | Animaux | Pets |
| 19 | `auto-outils` | Auto et outils | Auto & Tools |
| 20 | `epicerie-cadeaux` | Épicerie fine et cadeaux | Fine Food & Gifts |

Règles de structure :

- Un magasin appartient à **un département principal** (fil d'Ariane et URL)
  et peut porter des étiquettes secondaires pour la recherche seulement.
- URL d'un magasin : `/centre-virtuel/<departement>/<magasin>.html`
  (ex. `/centre-virtuel/parfumerie/exemple-magasin.html`).
- Page département : grille de fiches magasins du département, tri par
  défaut = magasins approuvés d'abord, puis ordre alphabétique FR.
- Aucun département vide affiché publiquement : un département sans magasin
  approuvé reste en brouillon local ou affiche honnêtement
  « Ouverture en préparation — aucun achat proposé » / "Opening soon — no
  purchases offered yet", sans bouton d'achat.
- Bilingue partout : bascule FR/EN sur chaque page, `lang` correct,
  noms de départements et textes d'interface dans les deux langues;
  le nom propre d'un magasin n'est jamais traduit.

## 2. Fiche magasin individuelle — modèle premium

Exemple livré : `FICHE-MAGASIN-MODELE.html` (même dossier), bouton désactivé,
**aucun logo de marque copié** (monogramme générique en CSS seulement).

Composition de la fiche, dans l'ordre :

1. Fil d'Ariane : Centre commercial › Département › Magasin (FR/EN).
2. En-tête premium : fond noir, halo rose poudré → magenta, filet doré,
   monogramme générique (initiale du magasin en CSS) — jamais le logo,
   la police ou l'habillage d'une marque tierce sans autorisation écrite.
3. Nom du magasin (texte), département, pays de livraison confirmés.
4. Description originale Bella Bay (2–4 phrases, FR puis EN), jamais copiée
   du site du marchand.
5. Bloc « Bon à savoir » : livraison (pays, délais annoncés par le marchand),
   retours, devise — seulement des faits confirmés par écrit; sinon
   « À confirmer avant l'ouverture » / "To be confirmed before opening".
6. Divulgation d'affiliation (section 4), **au-dessus** du bouton.
7. Bouton d'action selon la règle de la section 3.
8. Mention prix : « Les prix, taxes et frais de livraison sont confirmés sur
   le site du magasin au moment de l'achat. » / "Prices, taxes and shipping
   are confirmed on the store's website at checkout."
9. Pied de fiche : date de dernière vérification du lien (une fois approuvé),
   retour au département.

Style : rose poudré `#f6dbe3`, magenta `#c2187a` (accent), doré
`#e8cf98`/`#c9a45c`, noir `#070405`; cibles tactiles ≥ 48 px, focus visible
doré, contraste vérifié, responsive mobile d'abord.

## 3. Règle du bouton ACHETER (non négociable)

Le bouton **« ACHETER / SHOP NOW »** n'est actif que si **toutes** ces
conditions sont vraies en même temps :

1. Programme d'affiliation **approuvé** pour le compte Bella Bay
   (pas seulement une candidature envoyée).
2. **Vrai lien suivi** fourni par le réseau/marchand, testé (section 7),
   en `https`, pointant vers le bon magasin et le bon pays.
3. Commission, durée du témoin (cookie), seuil et mode de versement
   confirmés par écrit.
4. Droits d'affichage confirmés : nom en texte toujours; logo/photos
   seulement si l'autorisation écrite le dit.
5. **Approbation exacte de Samira** pour ce magasin précis (son « Oui »
   sur cette fiche; il ne se transfère pas au magasin suivant).
6. Vérification du lien datant de moins de 30 jours.

Sinon, dans tous les autres cas :

- Bouton **désactivé** : `<button disabled aria-disabled="true">`
  « Approbation en attente / Approval pending ».
- Aucun `href`, aucun lien de remplacement, aucun lien « en attendant »
  vers la page d'accueil du marchand (un clic non suivi = commission
  perdue et promesse fausse).
- Le bouton actif, quand il existe, porte
  `rel="sponsored nofollow noopener"` et `target="_blank"`.

## 4. Divulgation d'affiliation

Texte affiché sur chaque fiche, au-dessus du bouton, en FR et en EN,
jamais en petits caractères cachés :

> **FR :** « Lien d'affiliation : si vous achetez via ce lien, Bella Bay
> peut recevoir une commission du magasin, sans frais supplémentaires
> pour vous. »
>
> **EN:** "Affiliate link: if you buy through this link, Bella Bay may
> earn a commission from the store, at no extra cost to you."

- Sur une fiche en attente, la divulgation précise en plus :
  « Ce magasin n'est pas encore ouvert à l'achat sur Bella Bay. » /
  "This store is not yet open for shopping on Bella Bay."
- La divulgation apparaît aussi en haut de chaque page département et
  de la page Promotions du jour, avant la première fiche.
- Aucune promesse de « meilleur prix » ou d'exclusivité sans preuve écrite
  du marchand.

## 5. Moteur de recherche centralisé — spécification

- **Index unique** : un seul fichier de données (`data/magasins.json`)
  alimente la recherche du centre, les pages départements et les
  promotions. Aucune fiche codée en dur dans le HTML.
- **Champs indexés par magasin** : `id`, `slug`, `nom`, `departement`
  (slug), `etiquettes[]`, `description_fr`, `description_en`, `pays[]`
  (livraison confirmée), `statut` (`brouillon` | `en_attente` |
  `approuve` | `suspendu` | `expire`), `lien_suivi` (null tant que non
  approuvé), `reseau`, `commission` (interne, jamais affiché),
  `date_verification`, `approbation_samira` (référence/date ou null).
- **Recherche** : insensible aux accents et à la casse (normalisation
  Unicode), synonymes FR/EN par département (ex. « parfum » =
  "fragrance" = "perfume"), recherche dans nom + étiquettes +
  descriptions, filtres département et pays de livraison.
- **Classement** : magasins `approuve` d'abord, puis correspondance exacte
  du nom, puis département, puis alphabétique. Un magasin en attente
  n'apparaît jamais comme achetable; il peut apparaître avec le badge
  « Approbation en attente » ou être masqué selon le choix de Samira.
- **Interface** : compteur « N magasins affichés » en `aria-live`, état
  vide avec bouton « Effacer la recherche », chips de départements avec
  `aria-pressed`, délai anti-rebond ~150 ms, aucun envoi de la requête à
  un tiers (recherche 100 % locale dans le navigateur).
- **Garde-fou** : si `statut != approuve` ou `lien_suivi` est null, le
  moteur rend le bouton désactivé de la section 3 — le HTML ne peut pas
  contourner la donnée.

## 6. Promotions quotidiennes — flux officiel seulement

- Source unique acceptée : **flux officiel** du réseau d'affiliation ou du
  marchand (API, flux XML/CSV/JSON fourni au compte Bella Bay approuvé).
- Interdits : copier une promotion vue sur un site, inventer un %,
  reprendre le prix d'un autre affilié, « prolonger » une offre expirée.
- Chaque promotion affichée porte : magasin, libellé officiel, code promo
  si le flux en fournit un, **date/heure de fin** (fuseau
  America/Toronto), lien suivi du flux, et la divulgation de la section 4.
- Expiration automatique : dès la fin passée, la promotion disparaît de
  l'affichage sans intervention; un flux non rafraîchi depuis plus de
  24 h masque la section entière plutôt que d'afficher du périmé.
- Rafraîchissement visé : 1 fois par jour, journalisé (date, source,
  nombre d'offres) pour pouvoir prouver d'où vient chaque offre.

## 7. Checklist de vérification lien / commission

À compléter **par magasin**, avant activation du bouton. Tout « non »
= bouton désactivé.

**Programme et compte**
- [ ] Programme d'affiliation approuvé pour le compte Bella Bay
      (capture/courriel d'approbation conservé).
- [ ] Conditions lues : marques/mots-clés interdits, pays permis,
      type de trafic permis (site, réseaux sociaux, courriel).
- [ ] Commission confirmée par écrit : % ou montant fixe, catégories
      exclues, commission sur taxes/livraison ou non.
- [ ] Durée du témoin (cookie) et attribution (dernier clic, etc.).
- [ ] Versement : seuil minimum, devise, méthode (virement/PayPal),
      fréquence, retenues pour retours/annulations (clawback).

**Lien suivi**
- [ ] Lien généré depuis le compte Bella Bay (jamais copié d'ailleurs).
- [ ] Clic de test effectué : arrive sur le bon magasin, bon pays,
      bonne langue; paramètres de suivi présents dans l'URL finale.
- [ ] Lien en `https`, sans redirection suspecte, sans raccourcisseur tiers.
- [ ] Date du test notée; re-vérification prévue ≤ 30 jours.

**Affichage et conformité**
- [ ] Nom du magasin en texte seulement, sauf autorisation écrite
      logo/photos (conserver la preuve).
- [ ] Description originale Bella Bay, aucun texte/prix copié du marchand.
- [ ] Pays de livraison, délais, retours et devise confirmés par écrit.
- [ ] Étiquetage et service en français au Québec pris en compte
      (ne rien promettre que le marchand ne confirme pas).
- [ ] Divulgation d'affiliation présente au-dessus du bouton (FR/EN).
- [ ] Aucune allégation santé/beauté non prouvée, aucun « certifié »
      sans certificat.

**Approbation et suivi**
- [ ] Fiche exacte montrée à Samira; son « Oui » pour **ce** magasin noté
      (date + référence) dans `data/magasins.json`.
- [ ] `statut` passé à `approuve` seulement après toutes les cases ci-dessus.
- [ ] Interrupteur d'arrêt prêt : passer `statut` à `suspendu` désactive
      le bouton partout (fiche, département, recherche, promotions).
- [ ] Première commission reçue réconciliée avant de dire « ça fonctionne » :
      clic → commande → commission → versement, écart 0,00 $.

## 8. Plan GitHub — catégories du centre virtuel (sans merge ni publication)

Principe : **ne pas toucher à l'accueil verrouillé** (`centre-virtuel.html`
à la racine, ni son image, ni son CSS). Tout le nouveau vit dans un
sous-dossier, en brouillon, jusqu'à autorisation séparée de Samira.

**Arborescence proposée (nouveaux fichiers seulement)**

```
centre-virtuel/
  index.html                 (page départements — future, non liée à l'accueil)
  departements/<slug>.html   (20 pages, générées depuis les données)
  <departement>/<magasin>.html  (fiches magasins)
  promotions.html            (promotions du jour, flux officiel)
  data/departements.json     (20 départements FR/EN)
  data/magasins.json         (index central, section 5)
  data/promotions.json       (sortie du flux officiel, datée)
  assets/mall.css            (rose poudré/magenta/doré/noir)
  assets/recherche.js        (moteur centralisé, section 5)
```

**Séquence (chaque étape = approbation fraîche, Samira présente)**

1. Valider ce document + la fiche modèle avec Samira (visuel exact).
2. Session interactive GitHub : créer la branche
   `centre-virtuel-categories-30dec` depuis `main` à jour.
3. Pousser les fichiers texte ci-dessus (manifest exact, aucun binaire :
   le connecteur ne pousse que de l'UTF-8 — les images éventuelles
   passent par l'interface Web GitHub, comme noté dans `PR-BODY.md`
   des corrections du centre).
4. Ouvrir la PR en **brouillon (draft)**, relire le diff complet.
5. Vérifier l'aperçu Netlify mobile + bureau : 20 départements, fiche
   modèle, boutons désactivés, recherche, divulgations FR/EN.
6. **Aucun merge, aucune publication** sans autorisation explicite
   séparée de Samira; le lien depuis l'accueil verrouillé est une
   décision distincte, ultérieure.
7. Activation magasin par magasin ensuite, via la checklist section 7
   (un `statut: approuve` = une PR courte relue, jamais en lot aveugle).

**Ce qui n'est pas fait ici** : aucune branche créée, aucun commit,
aucune PR, aucun merge, aucun lien marchand, aucune candidature
d'affiliation envoyée, aucune dépense.
