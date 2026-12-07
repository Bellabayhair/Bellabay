# Audit public BellaBay.ca — 2026-12-07

**Pour :** B, propriétaire de Bella Bay
**Site audité :** https://bellabay.ca/
**Date / heure de vérification :** 2026-12-07, crawl en direct 15:25–15:26 UTC (10:25–10:26 heure de Toronto)
**Méthode :** lecture publique uniquement (texte crawlé + recherche web). Aucun paiement testé, aucun compte créé, rien modifié.
**Limite importante :** un crawl texte ne montre pas le rendu visuel, le fonctionnement JavaScript (recherche, panier, quiz), ni le mobile. Ce qui est « absent du texte crawlé » peut être présent visuellement via icônes / JS — cela reste un risque SEO et d'accessibilité, pas une preuve absolue d'absence.

---

## 1. Pages visitées (10 — exigence : au moins 8)

| # | Page | URL exacte | Constat en une ligne |
|---|---|---|---|
| 1 | Accueil | https://bellabay.ca/ | 1 116 lignes extraites, très longue, catalogue + services + politiques sur une seule page |
| 2 | Mèche Deep Wave 22 po | https://bellabay.ca/produit/bb-ext-weft-deep-wave-22.html | Fiche complète, 139,99 $, « En stock », bouton « Ajouter au panier » |
| 3 | Coffret Teint Parfait | https://bellabay.ca/produit/bb-coffret-teint-parfait.html | Fiche complète, 74,99 $, « En stock », bouton présent |
| 4 | Animaux | https://bellabay.ca/animaux.html | ~29 produits chiens/chats, prix + réf. + bouton, mais note interne visible publiquement (voir §5) |
| 5 | Enfants | https://bellabay.ca/enfants.html | ~27 produits jouets, prix + réf. + bouton ; contenu largement dupliqué sur Noël |
| 6 | Noël | https://bellabay.ca/noel.html | 897 lignes, coffrets en tête puis jouets + décor Noël, boutons présents |
| 7 | Coffret Trio Capillaire | https://bellabay.ca/produit/bb-coffret-trio.html | Fiche complète, 99,99 $, « En stock », bouton présent |
| 8 | Coffrets | https://bellabay.ca/coffrets.html | 8 coffrets, prix + bouton, mais composition non nommée |
| 9 | Coffret Cils | https://bellabay.ca/produit/bb-coffret-cils.html | Fiche complète, 49,99 $, « En stock », bouton présent |
| 10 | Coffret Grand Luxe | https://bellabay.ca/produit/bb-coffret-grand-luxe.html | Fiche complète, 229,99 $, détail des 5 composants avec prix, bouton présent |

Les pages 2, 3, 7, 9, 10 ont une structure JSON-LD `Product.offers` (prix + `InStock`) lisible par Google. C'est un point fort.

---

## 2. Incohérence n° 1 — le nombre de produits : 243 vs 254 vs 186

**Vérifié, avec sources datées :**

- **Aujourd'hui, en direct, accueil : 254 produits.**
  > « 254 produits de beauté Bella Bay — cheveux, extensions, maquillage, cils, bijoux, ongles et coffrets cadeaux — livrés partout dans le monde. » (https://bellabay.ca/, L8–L9)
  > « 254 produits Bella Bay, réunis en 8 collections. » (L64)
- **Hier, cache Google (crawl « 1 day ago ») : 243 produits.**
  > « 243 produits de beauté Bella Bay… » et « 243 produits Bella Bay, réunis en 8 collections. »
- **Facebook, 2026-11-20 et 2026-11-23, publications Sa Miraa : 186 produits.**
  > « an online boutique at bellabay.ca with 186 products including hair, makeup, lashes, jewelry, nails, skincare, and gift sets »

**Écart : +11 produits en ~24 h (243 → 254), et +68 vs Facebook en ~2 semaines (186 → 254).**

Je n'ai pas pu recompter le catalogue produit par produit : le catalogue de l'accueil est filtré en JavaScript, sans liste paginée extractible en texte. Le chiffre affiché ne peut donc pas être vérifié publiquement aujourd'hui. **À trancher par B / admin : quel est le vrai nombre de fiches actives et vendables ?** Tant que les trois chiffres circulent, chaque cliente qui compare site / Facebook / Google voit une incohérence.

### Incohérence liée — les collections : 8, 6 ou 9 ?

- « 254 produits Bella Bay, réunis en **8 collections** » (accueil, L64)
- « **Trois identités, six collections** » (accueil, L68)
- La liste qui suit énumère **9 univers** : Bella Bay Boutique, Bella Bay Beauty, Bella Bay Hair, The Pink Beauty Collection, Professional Hair Tools, Everyday Glam, Beauty Essentials, Gift Ideas, Hair Transformation (L72–L88).

---

## 3. Produits vedettes demandés — vérification

| Produit demandé | Prix attendu | Prix vérifié aujourd'hui (accueil) | Fiche / bouton |
|---|---|---|---|
| Shampooing Daily Repair Bella Bay | 34,99 $ | **34,99 $ CAD — confirmé** (L98–L106 : « 237 mL — à suivre avec le Conditioner Daily Repair ») | Mention accueil seulement. **Aucune URL `/produit/` trouvée publiquement pour ce produit.** Aucun bouton « Ajouter au panier » visible dans le texte crawlé. |
| Sèche-cheveux Portofino | — | **120,00 $ CAD en direct** (L116–L124 : « Moteur AC italien 2000 W, technologie Nano Titanium — 6 réglages — Garantie 4 ans ») | **⚠️ Bloqué pour la vente directe : « ○ Sur demande — contactez-nous 💬 » (L130). Aucun bouton d'achat.** |
| Rouge à lèvres — Au Naturel | 19,99 $ | **19,99 $ CAD — confirmé** (L134–L142) | Vidéo présente. Aucune URL `/produit/` trouvée publiquement. Pas de bouton visible dans le texte crawlé. |
| Sérum niacinamide Bella Bay | 34,99 $ | **34,99 $ CAD — confirmé** (L152–L160) | Vidéo présente. Aucune URL `/produit/` trouvée publiquement. Pas de bouton visible dans le texte crawlé. |
| Extension Body Wave 22 po | 139,99 $ | **139,99 $ CAD — confirmé** (L198–L206 : « 100 g — 22 pouces ») | Vidéo présente. Aucune URL `/produit/` trouvée publiquement pour Body Wave (sa « sœur » Deep Wave 22 po en a une : voir §1, n° 2). Pas de bouton visible dans le texte crawlé. |
| Coffret Trio Capillaire | 99,99 $ | **99,99 $ CAD — confirmé** (L214–L222, et fiche dédiée) | **✅ Fiche complète + bouton : https://bellabay.ca/produit/bb-coffret-trio.html** |

Autres vedettes vérifiées sur l'accueil : Beurre corporel au karité 39,99 $ (L170–L176), Bracelet Cubain Doré 24,99 $ (L184–L192). Même réserve : mention accueil seulement, pas d'URL `/produit/` trouvée.

### ⚠️ Écart de prix Portofino — à éclaircir d'urgence

- Cache Google (hier) : **214,04 $ CAD** pour le Sèche-cheveux Portofino.
- En direct aujourd'hui : **120,00 $ CAD**.

Soit le prix a baissé de 94,04 $ en 24 h, soit l'une des deux valeurs est fausse / périmée. Une cliente qui a vu 214,04 $ sur Google puis 120 $ sur le site (ou l'inverse) perd confiance. **B doit confirmer le prix réel et la source du 214,04 $.**

Même phénomène, moindre, sur Animaux : Lit surélevé pour chien bleu (M) à **47,99 $** dans le cache Google, **52,99 $** en direct aujourd'hui (https://bellabay.ca/animaux.html, L16–L26).

### Coffrets — totaux arithmétiquement justes, contenu illisible

Sur l'accueil (L483–L555) et sur https://bellabay.ca/coffrets.html, les 5 « Beauty Boxes » affichent un total, mais **les noms des composants sont absents du texte crawlé** (ex. Pink Luxury Box : « — 99,99 $ / — 24,99 $ / — 19,99 $ / — 19,00 $ / Total : 163,97 $ »). Le total 163,97 $ est exact (99,99 + 24,99 + 19,99 + 19,00), de même que Hair Transformation Box 244,96 $, Spa at Home Box 149,97 $, Beauty Essentials Box 127,27 $, Accessories Box 122,06 $. Mais une cliente (et Google) ne peut pas lire ce qu'elle achète dans le coffret sans ouvrir chaque fiche.

Exception : Coffret Grand Luxe, fiche complète et détaillée (99,99 + 49,99 + 29,99 + 19,99 + 49,99 = 249,95 $ de valeur annoncée, vendu 229,99 $).

### Section vide : « Kits de beauté »

Accueil, L561–L565 : titre « 💄 Kits de beauté » + sous-titre « Nos kits maquillage et coffrets les plus demandés », **aucun produit listé dans le texte crawlé**. Soit la section est vide, soit son contenu est 100 % JavaScript et invisible pour Google / pour un crawl texte.

---

## 4. Ce qui fonctionne (vérifié)

- **Site en ligne, accueil lisible, pas de page blanche** sur les 10 pages visitées.
- **Offre claire et répétée :** « ✨ OFFRE SPÉCIALE : -10 % SUR VOS SERVICES ET LA BOUTIQUE AVEC LE CODE BELLA ✨ » (accueil, L2), prix en $ CAD partout.
- **Contacts cohérents partout :** WhatsApp 514-582-2856, courriel bellabay.coiffure@gmail.com, site bellabay.ca (accueil L441–L442, L662–L664, L899–L900).
- **Fiches `/produit/` testées :** prix, « En stock », description, bouton « Ajouter au panier — … $ CAD », livraison et paiement rappelés. Ex. Deep Wave et Trio (voir §1).
- **Pages Coffrets et Noël solides pour les Fêtes :** Coffret Trio 99,99 $, Coffret Cils 49,99 $, Coffret Grand Luxe 229,99 $, Pink Luxury Box 163,97 $, concours 250 $ — tirage le 25 décembre 2026 (https://bellabay.ca/noel.html, L4, L1025 ; accueil L1025).
- **Créateur de panier cadeau présent** sur l'accueil (L1029–L1105) : choix des produits (ex. Shampooing Daily Repair 34,99 $, Cils Magnétiques 24,99 $, Coffret Cils 49,99 $), boîte (Petit 11,99 $ / Moyen 14,99 $ / Grand 19,99 $), papier (Rose soie, Or, Rouge Noël, Perles).
- **Politiques écrites et détaillées** (voir §7).
- **Services à domicile tarifés** sur l'accueil (L716–L794) : coloration de base + brushing 99 $, coloration racines 75 $, mèches dès 180 $, balayage/ombré dès 160 $, botox capillaire dès 195 $, kératine 180 $, tape-in dès 150 $, coupe + brushing 95 $, etc. Zone : Laval, Montréal, Rive-Nord.
- **Parrainage actif et fidélité annoncée** (L687–L700) : 10 % marraine + 10 % référée, non cumulable avec BELLA ; programme de points « en préparation — aucun point ni aucune récompense n'est promis pour l'instant » — formulation prudente, bonne pratique.

---

## 5. Ce qui est bloqué, incohérent ou risqué

### a) Vente des vedettes non démontrable publiquement
Les 5 vedettes beauté sont sur l'accueil, mais seules les fiches Coffret Trio / Deep Wave / Teint Parfait / Cils / Grand Luxe ont une URL `/produit/` trouvée. Pour Shampooing, Portofino, Rouge Au Naturel, Sérum, Body Wave 22 po, le texte crawlé ne montre **ni lien de fiche, ni bouton d'achat**. Le texte affirme pourtant : « Chaque fiche produit s'ouvre directement pour commander » et « Chaque fiche produit donne tous les détails, le prix et le bouton d'achat » (L94, L226). Si ces fiches n'existent qu'en fenêtre modale JavaScript, elles sont invisibles pour Google et non partageables. **À vérifier côté admin : ces 5 produits ont-ils une URL propre ?**

### b) Portofino « Sur demande » — vente impossible en un clic
Voir §3. C'est le seul vedette sans achat direct. Pour un outil à 120 $ (ou 214,04 $), c'est une perte sèche avant Noël.

### c) Note interne visible publiquement — Animaux
> « Poussette pliable pour petit animal […] **Stock faible — revérifier avant toute mise en ligne.** » (https://bellabay.ca/animaux.html, L353–L358)

Une consigne interne ne doit pas être sur une page publique. Retirer ou corriger la fiche.

### d) Deux régimes de livraison qui se contredisent sans explication
- Beauté : « Livraison gratuite partout dans le monde. Normale 7 à 15 jours, express 3 à 5 jours » ; « certains produits sur commande (bijoux, produits CJ) prennent 7 à 15 jours » (accueil L454–L460, L446).
- Animaux / Enfants / Noël / Fête : « En stock au Canada · Livraison 1 à 9 jours » sur chaque fiche.
- Une cliente ne sait pas quel délai s'applique à son panier mixte, ni si la livraison est vraiment gratuite pour un kart à 473,99 $ ou une maison de jeux à 339,99 $.

### e) Paiement : une étape manuelle après PayPal
> « Après le paiement, envoyez votre preuve de paiement à Bella Bay sur WhatsApp (514-582-2856) ou par courriel — c'est à ce moment-là que Bella Bay confirme votre commande et prépare votre colis. » (accueil L907–L909 ; répété L1001–L1002, L1004–L1006)

C'est un frein majeur : la commande n'est pas confirmée automatiquement. Ajouté à « Pour les extensions, le prix final est confirmé selon la longueur et la couleur choisies » (L1005), le prix affiché n'est pas un prix final ferme pour les extensions.

**Paiement vérifié dans le texte :** « Un seul moyen de paiement est actif aujourd'hui : PayPal. » (L622) ; « Paiement par carte (Stripe) — bientôt disponible » (L624) ; cartes via PayPal sans compte PayPal (L629). Donc : pas de Stripe actif, pas de virement, pas de paiement à la livraison (L633). La mention « PayPal ou carte bancaire » en tête de page est vraie uniquement via PayPal.

### f) Halloween et « Fête / Party » toujours sur l'accueil en décembre
Section « 🎉 Fête / Party » (accueil L239–L433) : Momie Halloween animée 67,99 $, Trio de sorcières Halloween 81,99 $, arches, tentes, chaises, tables glacières. En décembre, à 18 jours de Noël, ces produits saisonniers décalés diluent la marque beauté et occupent le haut de page avant les coffrets de Noël.

### g) Hors-sujet beauté : animaux, enfants, jouets, décor
Animaux, Enfants et Noël sont des pages complètes, bien remplies — mais elles vendent des lits pour chiens, des karts électriques, des sapins et des tonnelles. Les images de ces pages sont hébergées sur `img-us.aosomcdn.com` (fournisseur Aosom), pas sur `bellabay.ca/img`. Pour une marque qui veut devenir « une référence en coiffure / extensions / esthétique », ce catalogue généraliste brouille le positionnement et le SEO (Google ne sait pas si Bella Bay est une boutique beauté ou un bazar).

De plus, Enfants et Noël **dupliquent les mêmes jouets mot pour mot** (chevalet 65,99 $, pianos 72,99 $ / 74,99 $, karts, voitures électriques, etc.) — contenu dupliqué, mauvais pour le référencement.

### h) « 5,0/5 — Toutes nos clientes nous donnent 5 étoiles » — invérifiable
Répété sur l'accueil (L13, L831), Animaux, Enfants, Noël, Coffrets. Seuls 4 avis sont nommés : Amanda (« Balayage et extensions, je recommande vivement ! »), Candy, Elena, Alain T (L835–L865). Aucun nombre d'avis, aucune date, aucun lien vers une fiche Google dans le texte crawlé. La mention « Avis vérifiés Google » (L833) n'est pas vérifiable publiquement depuis le site.
**Contradiction externe :** la fiche Fresha « Bella Bay - Autoroute 19 - Laval » indique « No reviews yet » (voir §8). Ne pas affirmer « toutes » sans base vérifiable.

### i) Académie : absente du site crawlé
Recherche « Académie » dans le texte de l'accueil : **0 occurrence**. Aucune page, aucune formation, aucun lien trouvé publiquement. Or l'Académie est une priorité n° 1 du brief de B. Il n'y a donc aujourd'hui **rien à vendre ni à découvrir** côté formation sur bellabay.ca (en lecture publique).

### j) Marques partenaires : absentes du texte crawlé
Recherches « Sephora », « MAC », « Perruque », « Square » dans le texte de l'accueil : **0 occurrence** chacune. « BaBylissPRO » n'apparaît que 2 fois : dans la description de la collection Professional Hair Tools (L80) et dans la section liens affiliés (L940–L941 : « Certains produits […] notamment les outils BaBylissPRO — peuvent être proposés via un lien affilié »). **Aucun produit BaBylissPRO avec prix et lien n'a été trouvé dans le crawl.** Aucune boutique partenaire affichée — le site le dit lui-même (L943–L944). Les ventes Sephora / MAC / BaBylissPRO ne sont donc pas vérifiables publiquement aujourd'hui.

---

## 6. Navigation, recherche, mobile — ce qui a pu être vérifié

- **Recherche :** une zone « 🔍 Recherche dans tout le catalogue Bella Bay » est annoncée (accueil L30), avec l'exemple « Tapez un mot — comme « shampooing » ». **Fonctionnement non testable par crawl texte** — aucune requête n'a pu être exécutée publiquement sans navigateur. À tester en navigation réelle.
- **Catégories :** le texte affirme « Chaque catégorie est une page complète — cliquez pour voir ses produits » (L52–L54), mais **aucune URL de catégorie beauté n'a été extraite du crawl** (seuls les liens vers Animaux, Enfants, Noël, Coffrets et les fiches `/produit/` sont sortis). Le catalogue beauté semble filtré en JavaScript sur la page d'accueil elle-même. Conséquence : pas d'URL partageable / indexable par catégorie beauté (extensions, maquillage, soins…).
- **Quiz / Bella IA :** « 4 questions, une sélection faite pour vous » (L34–L36) puis « Répondez à 5 petites questions » (L471) — **4 ou 5 questions ?** Incohérence mineure mais visible. Fonctionnement non testable par crawl.
- **Mobile :** **non vérifiable par cette méthode.** Le site est une très longue page unique (1 116 lignes extraites pour l'accueil). Il faut un test en navigation réelle (téléphone) pour juger temps de chargement, menu, panier et lisibilité. Je ne peux pas affirmer que l'affichage mobile est bon ou mauvais à partir du texte seul.
- **Sélection des Fêtes :** présente et réelle — bandeau « 🎄 LA SÉLECTION DES FÊTES — -10 % AVEC LE CODE BELLA 🎄 » (L23), page dédiée https://bellabay.ca/noel.html, coffrets en tête, message « Commandez tôt pour les Fêtes — certains produits prennent 7 à 15 jours » (noel.html, L895). Point fort, à condition de retirer les produits Halloween / Party du haut de l'accueil.

---

## 7. Politiques livraison / retours — vérifiées (texte)

Source : https://bellabay.ca/ (L437–L465, L602–L654, L895–L934).

- **Livraison :** mondiale, gratuite, frais inclus ; normale 7–15 jours, express 3–5 jours ; tarif express « à demander sur WhatsApp (514-582-2856) avant de commander » (donc non affiché) ; suivi et confirmation sur WhatsApp uniquement ; douane/taxes du pays de destination à la charge de la cliente.
- **Taxes :** TPS 5 % et TVQ 9,975 % calculées au panier, sur le montant après rabais BELLA ; total panier taxes incluses.
- **Retours :** 14 jours après réception, article non utilisé / non porté / emballage d'origine, frais de retour à la charge de l'acheteuse. **Changement d'idée : crédit en boutique du même montant, aucun argent remis.** Article endommagé / défectueux / erreur Bella Bay : échange, crédit complet ou remboursement, au choix. Vente finale : boucles d'oreilles (hygiène) et articles personnalisés.
- **Confidentialité :** « Bella Bay ne voit pas et ne conserve pas vos numéros de carte » (paiement via PayPal) ; Google Tag Manager mentionné pour la mesure d'audience (L893).

Ces politiques sont claires et prudentes. Le point de friction n'est pas leur contenu, mais leur application manuelle (preuve de paiement WhatsApp, tarif express non affiché).

---

## 8. SEO et présence en ligne — vérifié publiquement

### SEO de base
- **Titre de l'accueil (vérifié) :** « Extension capillaire Bella Bay — Coiffure, extensions & boutique beauté au Canada » — bon titre, mots-clés coiffure / extensions / Canada.
- **Meta description :** non vérifiable à partir du crawl texte (nécessite le code source / accès admin).
- **Indexation Google (recherche `site:bellabay.ca`, 2026-12-07) :** seules **4 URLs** sont ressorties dans les résultats échantillonnés : https://bellabay.ca/, https://bellabay.ca/animaux.html, https://bellabay.ca/produit/bb-ext-weft-deep-wave-22.html, https://bellabay.ca/produit/bb-coffret-teint-parfait.html. Les pages Enfants, Noël, Coffrets, Trio, Cils, Grand Luxe existent mais **n'ont pas été trouvées via la recherche** — elles ont été découvertes par les liens internes. Cela suggère une indexation faible / récente, ou un sitemap non exploité. **À vérifier côté admin (Search Console, sitemap.xml).**
- **Données structurées :** présentes sur les fiches `/produit/` testées (JSON-LD Product, prix CAD, InStock) — bon point.
- **Contenu dupliqué :** jouets identiques sur Enfants et Noël ; descriptions génériques répétées (« Livré du Canada en 1 à 9 jours. -10 % avec le code BELLA. ») sur des dizaines de fiches Noël sans description propre (ex. « Décoration de Noël Bella Bay — brun / argenté / blanc / doré », « Père Noël gonflable Bella Bay — rouge / blanc / vert »).

### Réseaux sociaux — vérifié
- **Section « Nos réseaux sociaux » sur l'accueil (L675–L679) :** titre + « Retrouvez Bella Bay partout — nouveautés, vidéos et coulisses. » — **aucun lien ni handle dans le texte crawlé.** Recherches « facebook » et « instagram » dans le texte de l'accueil : **0 occurrence**.
- **Instagram — deux handles contradictoires :**
  - Page Noël (L6) : « Suis-nous […] sur Instagram **@bella.bay.beauty** » (lien instagram.com).
  - Publications Facebook ambassadrices (2026-11-06) : tag **@bellabay.coiffure**.
  - Reel Instagram trouvé en recherche : **BB (@bellabay.coiffure), 130 abonnés**, publication du 2026-11-12 (https://www.instagram.com/reel/Df5A65YNO_T/).
  - Le handle @bella.bay.beauty n'a pas été confirmé par une recherche web indépendante.
- **Facebook :** page « Bella Bay » — **210 abonnés** (publications 2026-11-12, 2026-11-29). La diffusion repose largement sur le compte personnel / créatrice « Sa Miraa » (7 900 abonnés, publications 2026-11-18 à 2026-12-06). Exemple de post : https://www.facebook.com/bellabay.coiffure/posts/pfbid0K8UHTAa5XoSFCiJ5ANYpc5hLTLBLRveCJqa4xNPx9obraoTiPuHjiouqUhQn6kKJl
- **TikTok :** un compte @bella.bay5 apparaît en recherche, mais **aucun lien ne le rattache publiquement à Bella Bay Laval** dans les résultats consultés. Aucun handle TikTok n'est imprimé sur le site (texte crawlé). **Non attribuable sans confirmation de B.**
- **Pinterest :** aucun profil / lien trouvé publiquement dans les recherches effectuées. Le handle @bellabayca, communiqué par B, n'a pas été confirmé par recherche publique.
- **YouTube :** aucune chaîne Bella Bay trouvée publiquement dans les recherches effectuées. La chaîne « BB Kids Story @BB_Kids_story », communiquée par B, n'a pas été confirmée par recherche publique.
- **Google / avis :** voir §5-h. Aucun lien vers une fiche Google Business dans le texte crawlé.
- **Fresha (trouvé en recherche) :** « Bella Bay - Autoroute 19 - Laval » — https://www.fresha.com/a/bella-bay-laval-autoroute-19-ywv63zif — « No reviews yet », « Bookings offline — This venue is not currently accepting online bookings », horaires lun.–ven. 10:00–19:00, sam. 10:00–17:00, **téléphone +1 450-600-5412 (différent du WhatsApp 514-582-2856)**. Cela contredit le site qui dit « En attendant l'ouverture de notre espace physique, Bella Bay continue […] grâce à son service mobile » (accueil L871–L873) et « Services à domicile · Laval · Montréal · Rive-Nord » (L718). **B doit clarifier : salon fixe Autoroute 19 ou service mobile uniquement ? Et quel numéro est le bon ?**

---

## 9. Les 10 corrections prioritaires avant Noël (par impact ventes)

1. **Fixer le nombre de produits et l'afficher partout pareil.** Choisir UN chiffre (le vrai nombre de fiches actives) et le mettre à jour simultanément sur le site, Google (cache) et Facebook. Écart actuel : 243 / 254 / 186. Impact : confiance immédiate ; une cliente qui voit trois chiffres ne commande pas.
2. **Donner une vraie fiche achetable aux 5 vedettes beauté.** Shampooing Daily Repair, Rouge Au Naturel, Sérum niacinamide, Extension Body Wave 22 po (et Portofino, voir n° 3) doivent avoir une URL `/produit/` propre, un prix, une description et un bouton « Ajouter au panier » — comme Deep Wave et Trio l'ont déjà. Sans URL, pas de partage, pas de Google Shopping, pas de pub ciblée.
3. **Trancher le prix Portofino et le rendre achetable.** 120,00 $ ou 214,04 $ ? Corriger la valeur fausse partout, puis remplacer « Sur demande — contactez-nous » par un bouton d'achat (ou retirer le produit des vedettes). C'est le seul vedette non vendable en un clic.
4. **Supprimer la preuve de paiement manuelle comme étape obligatoire.** Confirmer la commande automatiquement après PayPal (ou, à défaut, l'écrire clairement avant le paiement, pas après). Aujourd'hui la cliente paie puis doit envoyer une preuve sur WhatsApp pour que la commande soit confirmée — c'est le plus gros frein à la conversion après le prix.
5. **Mettre les réseaux sociaux en liens cliquables sur l'accueil, avec UN seul handle Instagram.** Choisir entre @bella.bay.beauty et @bellabay.coiffure, l'utiliser partout (site, Facebook, concours du 25 décembre), et ajouter Facebook, Instagram, TikTok, Pinterest, YouTube en liens dans la section « Nos réseaux sociaux » (actuellement sans lien dans le texte). Sans cela, le concours « Suis-nous, aime et commente Bella » renvoie vers un compte incertain.
6. **Nettoyer l'accueil pour Noël : retirer Halloween / Party du haut de page.** Momie, sorcières, tentes et tonnelles en décembre font perdre la cliente beauté. Remonter les coffrets (Trio 99,99 $, Cils 49,99 $, Grand Luxe 229,99 $), la page https://bellabay.ca/noel.html et le créateur de panier cadeau. Retirer aussi la note interne « Stock faible — revérifier avant toute mise en ligne » (Animaux).
7. **Nommer le contenu des coffrets.** Sur l'accueil et https://bellabay.ca/coffrets.html, lister chaque composant avec son nom (pas seulement « — 99,99 $ »). Une cliente n'achète pas un total, elle achète des produits nommés. Corriger aussi la section « Kits de beauté » (vide dans le crawl) ou la retirer.
8. **Clarifier livraison et prix final avant le panier.** Une seule page / un seul encadré : délai beauté (7–15 jours, dropshipping) vs délai stock Canada (1–9 jours), tarif express affiché (aujourd'hui « à demander sur WhatsApp »), et prix final des extensions (longueur / couleur) affiché avant le paiement, pas « confirmé après ».
9. **Corriger les incohérences de collections et de quiz.** « 8 collections » vs « six collections » vs 9 univers listés ; « 4 questions » vs « 5 petites questions ». Ce sont de petites corrections, mais elles sont visibles en haut de page et minent la crédibilité premium.
10. **Rendre l'Académie visible — ou retirer l'ambition du discours public pour l'instant.** Aujourd'hui : 0 mention sur l'accueil. Si l'Académie n'est pas prête, ne pas la promettre ; si une page existe (academie.html a été évoquée dans les dossiers), la lier depuis l'accueil avec un programme et des dates. Ne jamais afficher un diplôme reconnu sans accréditation — le site ne le fait pas aujourd'hui, et c'est bien.

---

## 10. Vérifié vs à vérifier avec un accès admin (B doit fournir)

### Vérifié publiquement (ce rapport)
- Site en ligne, 10 pages lues, prix des vedettes et des coffrets (sauf Portofino, voir §3), contacts, code BELLA -10 %, politiques livraison/retours, services et tarifs à domicile, concours 250 $ du 25 décembre 2026.
- Incohérences de chiffres (243 / 254 / 186 ; 8 / 6 / 9 collections), prix Portofino (120 $ vs 214,04 $), note interne visible, absence de liens sociaux sur l'accueil, absence d'Académie / Sephora / MAC / perruques / Square dans le texte crawlé.
- Présence Facebook (page 210 abonnés) et Instagram @bellabay.coiffure (130 abonnés) trouvées en recherche ; TikTok, Pinterest, YouTube non confirmés publiquement.

### Non vérifiable sans accès admin / navigation réelle — B doit fournir ou faire tester
- **Vrai nombre de fiches actives** et liste des produits sans prix / sans stock / sans description.
- **Prix réel du Portofino** et origine du 214,04 $ ; prix réel du lit pour chien (47,99 $ vs 52,99 $).
- **Fonctionnement du panier, du code BELLA, du paiement PayPal et des taxes au panier** (aucun paiement testé, par consigne).
- **Recherche, quiz Bella IA / Beauty Match, formulaires (avis, ambassadrice, parrainage, infolettre), rappel de panier** — annoncés, non testables par crawl texte.
- **Affichage mobile et vitesse de chargement** — nécessite un test téléphone / navigateur réel.
- **Meta description, sitemap, Search Console, Google Tag Manager (GTM-WTHHWZRZ évoqué), indexation des pages Enfants / Noël / Coffrets / Trio / Cils / Grand Luxe.**
- **Comptes sociaux officiels :** confirmer le bon handle Instagram, le TikTok, le Pinterest (@bellabayca ?), le YouTube (BB Kids Story ?), la page Facebook officielle, et le statut Fresha / Square Appointments (salon Autoroute 19 ? téléphone 450-600-5412 ? réservations en ligne ?).
- **Académie :** existe-t-il une page / un programme ? Quelles formations, quels prix, quelle reconnaissance ?
- **Affiliation / fournisseurs :** liens BaBylissPRO / Amazon / CJ actifs ? Commissions vérifiées ? (Le site mentionne l'affiliation BaBylissPRO, sans produit lié visible.)

---

## Conclusion en une phrase

**Le site vend déjà — fiches `/produit/` propres, coffrets de Noël prêts, politiques claires — mais il perd des ventes sur des détails visibles : un chiffre de produits qui change selon la source, des vedettes sans bouton d'achat, un prix Portofino contradictoire, une confirmation de commande manuelle après paiement, et des réseaux sociaux sans lien ni handle unique.**

Corriger les points 1 à 5 ci-dessus avant Noël aurait plus d'impact que d'ajouter de nouveaux produits.

---
*Audit réalisé sans dépense, sans création de compte, sans modification. Toutes les citations sont tirées des pages et recherches consultées le 2026-12-07 ; les prix en cache Google peuvent être périmés et sont signalés comme tels.*
