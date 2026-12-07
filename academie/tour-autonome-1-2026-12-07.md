# Bella Bay — Tour autonome n° 1
## Journal de décisions, corrections du site et travail prêt à utiliser — 7 décembre 2026

**Pour :** B, propriétaire de Bella Bay
**Boutique :** bellabay.ca — WhatsApp 514-582-2856 — bellabay.coiffure@gmail.com
**Code vérifié :** BELLA −10 %
**Règles de ce tour :** gratuit seulement, aucune publicité payante, aucune dépense, aucun achat de stock, aucune fausse promotion, aucun faux témoignage, aucune fausse certification, aucun prix inventé. Rien n'a été publié, rien n'a été modifié sur le site, personne n'a été contacté. Ce document prépare du travail prêt à utiliser.

**Ce qui est vérifié le 2026-12-07 :** site en ligne, 254 fiches dans le dépôt public GitHub Bellabayhair/Bellabay, CNAME bellabay.ca, site servi par GitHub Pages, GTM-WTHHWZRZ présent, tag Amazon bellabay0c-20 présent dans bella-amazon.js pour un seul produit (Portofino), Awin 3144389 absent du code cherché, PayPal seul paiement actif annoncé, Square absent du site, réservations via WhatsApp.

**Prix vérifiés utilisés ici, et seulement ceux-là :** Shampooing Daily Repair 34,99 $ ; Sérum niacinamide 34,99 $ ; Rouge à lèvres Au Naturel 19,99 $ ; Beurre corporel au karité 39,99 $ ; Bracelet Cubain Doré 24,99 $ ; Extension Body Wave 22 po 139,99 $ ; Coffret Trio Capillaire 99,99 $ ; Sèche-cheveux Portofino 120,00 $ sur la page d'accueil (214,04 $ en cache Google — écart non tranché).

---

## 1. Journal de décisions — pour / contre, choix automatique

Méthode : pour chaque décision, les options sont comparées sur le même critère — faire connaître Bella Bay et vendre, au Québec, au Canada et à l'international, sans dépenser et sans tromper. L'option choisie est celle qui a le plus de « pour » nets, pas celle qui est la plus rapide à annoncer.

### D1 — Le nombre de produits affiché : 243, 254 ou aucun chiffre ?
- **Option A — Afficher 254 partout.** Pour : c'est le nombre de fiches dans le dépôt public vérifié le 7 décembre ; c'est le chiffre déjà sur le site en direct ; un seul chiffre partout rétablit la confiance ; il est vérifiable fichier par fichier. Contre : il faut encore vérifier que les 254 fiches sont toutes vendables et en stock ; le chiffre peut baisser après nettoyage.
- **Option B — Garder 243.** Pour : c'est le chiffre du brief initial de B. Contre : il contredit le site en direct et le dépôt ; il oblige à expliquer un écart à chaque cliente qui compare.
- **Option C — Retirer tout chiffre.** Pour : aucune erreur possible à court terme. Contre : on perd un argument de catalogue ; on cache le problème au lieu de le régler ; Google et Facebook gardent les anciens chiffres.
- **Choix : A — 254 partout, après un contrôle rapide des fiches.** Raison : c'est la seule option vérifiable par une source indépendante du discours (le dépôt). Action avant publication : B confirme que les 254 fiches sont bien actives ; toute fiche sans prix, sans stock ou sans description est retirée du compte ou corrigée, et le chiffre est ajusté en conséquence.

### D2 — Sèche-cheveux Portofino : 120 $, 214,04 $, ou retrait temporaire des vedettes ?
- **Option A — Mettre 120 $ et un bouton d'achat tout de suite.** Pour : c'est le prix en direct ; un bouton transforme une vedette en vente. Contre : le cache Google dit 214,04 $ ; si 120 $ est une erreur, on vend à perte ou on doit annuler ; on ne sait pas d'où vient 214,04 $.
- **Option B — Garder 214,04 $ et « sur demande ».** Pour : aucun changement. Contre : prix contredit par le site ; « sur demande » bloque la vente en un clic ; c'est le seul vedette non achetable.
- **Option C — Retirer le Portofino des vedettes le temps de trancher, garder la fiche si elle existe.** Pour : aucune cliente ne voit deux prix ; la confiance est préservée ; les autres vedettes continuent de vendre ; la décision de prix reste réversible. Contre : on perd la visibilité d'un outil à forte valeur pendant quelques jours.
- **Choix : C, avec une échéance.** Raison : vendre au mauvais prix coûte plus cher qu'une semaine sans mise en avant. B doit confirmer par écrit le prix réel et l'origine du 214,04 $ ; dès que c'est tranché, on remet le Portofino en vedette avec un bouton d'achat et un seul prix partout.

### D3 — Les 5 vedettes beauté sans fiche achetable : créer des fiches ou laisser la fenêtre JavaScript ?
- **Option A — Créer une fiche `/produit/` propre pour chaque vedette.** Pour : URL partageable ; indexable par Google ; utilisable dans Google Merchant Center, Pinterest et les publications ; bouton « Ajouter au panier » visible ; cohérent avec la promesse « chaque fiche s'ouvre pour commander ». Contre : demande un accès au dépôt et une vérification prix/stock par fiche.
- **Option B — Laisser la présentation en fenêtre modale sur l'accueil.** Pour : aucun travail. Contre : pas d'URL, pas de référencement, pas de partage direct, pas de fiche Google Shopping.
- **Choix : A.** Raison : 5 fiches, c'est le plus petit travail qui débloque le plus de canaux gratuits. Fiches à créer en priorité : Shampooing Daily Repair, Rouge Au Naturel, Sérum niacinamide, Extension Body Wave 22 po, Portofino (dès que D2 est tranchée).

### D4 — Preuve de paiement à envoyer sur WhatsApp après PayPal : garder ou supprimer ?
- **Option A — Supprimer l'étape comme obligation, confirmer automatiquement après PayPal.** Pour : enlève le plus gros frein après le prix ; la cliente n'a pas à faire une deuxième démarche ; moins de commandes perdues ou oubliées. Contre : demande une vérification du flux PayPal/panier ; il faut garder WhatsApp comme aide, pas comme étape.
- **Option B — Garder la preuve obligatoire.** Pour : aucun changement technique. Contre : une cliente qui paie puis ne voit pas de confirmation peut penser que la commande est perdue ; elle peut demander un remboursement.
- **Choix : A.** Raison : on ne fait pas payer puis redemander une preuve pour confirmer. Texte proposé au § 2, fichier `panier.html` : confirmation automatique annoncée avant le paiement, WhatsApp proposé comme aide seulement.

### D5 — Halloween et « Fête / Party » en haut de l'accueil en décembre : garder, déplacer ou retirer ?
- **Option A — Retirer du haut de page et déplacer en bas, hors saison.** Pour : la cliente de décembre voit d'abord Noël et la beauté ; la marque reste cohérente ; les coffrets remontent. Contre : les produits de fête restent vendables pour d'autres occasions.
- **Option B — Garder tel quel.** Pour : aucun travail. Contre : momie et sorcières en décembre diluent la marque beauté et occupent la place des coffrets.
- **Option C — Tout supprimer du site.** Pour : site 100 % beauté. Contre : on perd des ventes possibles sur des produits déjà listés ; décision irréversible sans inventaire.
- **Choix : A.** Raison : on garde le catalogue, on change l'ordre. Noël et les coffrets en haut, la fête en bas de page, hors du premier écran.

### D6 — Instagram : un seul handle, lequel ?
- **Option A — @bella.bay.beauty comme handle principal partout.** Pour : c'est celui qui est lié sur la page Noël du site ; c'est un compte business qui renvoie à bellabay.ca ; il correspond au nom donné par B. Contre : il n'a pas été confirmé par une recherche publique indépendante le 7 décembre ; l'autre handle a une activité visible.
- **Option B — @bellabay.coiffure comme principal.** Pour : un reel a été trouvé en recherche, 130 abonnés, publication du 12 novembre 2026. Contre : il ne correspond pas au lien du site ; il crée la confusion avec la page Facebook @bellabay.coiffure.
- **Option C — Garder les deux sans trancher.** Pour : aucun conflit immédiat. Contre : le concours du 25 décembre (« Suis-nous ») renvoie vers un compte incertain ; chaque publication doit choisir.
- **Choix : A, à confirmer par B avant toute publication qui cite le handle.** Raison : le site doit dire la même chose partout, et le handle du site est le point de départ logique. Si B confirme que @bellabay.coiffure est le compte actif, on bascule tout vers B en une seule fois, et on l'écrit dans le même document de décision.

### D7 — Google Merchant Center (fiches produits gratuites) : lancer avec 8 produits ou attendre le catalogue complet ?
- **Option A — Lancer maintenant avec les 8 produits vérifiés.** Pour : gratuit ; les personnes qui cherchent déjà « extension cheveux » ou « coffret cadeau beauté » peuvent trouver bellabay.ca ; on apprend le fonctionnement avec un petit lot ; on corrige les prix au fur et à mesure. Contre : seulement 8 produits au départ ; il faut 1 à 2 h de mise en place et un accès Google.
- **Option B — Attendre d'avoir réconcilié les 254 fiches.** Pour : catalogue complet d'un coup. Contre : on rate Noël ; le travail de réconciliation peut prendre des semaines.
- **Option C — Ne pas faire Google Shopping.** Pour : aucun travail. Contre : on laisse le canal gratuit le plus proche de l'achat.
- **Choix : A.** Raison : 8 produits vérifiés valent mieux que 254 produits non vérifiés. Produits de départ : les 8 listés en tête de ce document, avec leur vrai prix, leur vraie photo et leur disponibilité vérifiée le jour de la mise en ligne.

### D8 — Académie : 6 parcours d'un coup, 2 pilotes, ou attendre ?
- **Option A — 2 pilotes d'abord : Extensions 35 h et Maquillage 45 h.** Pour : les deux spécialités les plus visuelles et les plus demandées ; on peut tester avec 10 à 20 élèves ; on corrige avant de fixer les prix ; le libellé « attestation de formation privée, pas un DEP » est clair dès le départ. Contre : les 4 autres parcours attendent.
- **Option B — Lancer les 6 parcours en même temps.** Pour : offre complète annoncée. Contre : impossible de corriger 6 parcours à la fois ; risque de promettre des prix et des contenus non calculés.
- **Option C — Attendre une confirmation écrite sur le permis d'établissement privé avant tout.** Pour : sécurité juridique maximale. Contre : on ne prépare rien pendant l'attente ; les pilotes peuvent être préparés sans vendre.
- **Choix : A, en préparant sans vendre.** Raison : préparer les 2 plans de cours, la grille d'évaluation et la page « Ce que notre attestation est / n'est pas » ne vend rien et ne coûte rien. La vente n'ouvre qu'après la confirmation écrite sur le permis et le test avec 3 à 5 élèves bénévoles.

### D9 — Pinterest et TikTok : tout ouvrir ou concentrer ?
- **Option A — Concentrer : Pinterest 1 épingle par jour + republication d'une seule vidéo verticale sur Instagram, TikTok et YouTube Shorts.** Pour : une seule vidéo sert trois plateformes ; Pinterest travaille comme un moteur de recherche d'idées cadeaux ; 30 minutes par jour suffisent ; aucun tournage supplémentaire. Contre : on ne crée pas de contenu différent par plateforme au départ.
- **Option B — Ouvrir un contenu différent par plateforme.** Pour : contenu sur mesure. Contre : temps multiplié ; risque d'abandon avant Noël.
- **Choix : A.** Raison : à effectif d'une personne, la republication est la seule option tenable jusqu'au 25 décembre. La différenciation par plateforme viendra en janvier, avec les chiffres de décembre.

### D10 — Affiliation : promouvoir BaBylissPRO, Sephora et MAC tout de suite, ou vérifier les taux d'abord ?
- **Option A — Vérifier les taux dans chaque compte, puis ne promouvoir que les produits que Bella Bay ne vend pas elle-même.** Pour : on ne promet pas un revenu non vérifié ; on n'envoie pas une cliente acheter ailleurs un produit qu'on vend ; les taux Amazon.ca sont connus (Beauté 6 %, Luxury Beauty 10 %). Contre : plus lent à démarrer.
- **Option B — Promouvoir tout de suite Sephora, MAC et BaBylissPRO.** Pour : offre plus large annoncée. Contre : taux BaBylissPRO non vérifié ; taux MAC divergents selon les sources (3,2 % à 10 %) ; on ne sait pas si les programmes sont ouverts au Canada pour Bella Bay.
- **Choix : A.** Raison : l'affiliation est un appoint, pas le moteur. Pour 100 000 $ de commissions à 7 %, il faut référer environ 1 428 571 $ de ventes. Le moteur reste la vente directe et, ensuite, les formations.

### D11 — International : français seulement, ou français d'abord avec anglais progressif ?
- **Option A — Français d'abord, anglais progressif pour le Canada anglais et l'international.** Pour : le cœur de clientèle est au Québec ; l'anglais élargit sans refaire le site ; on ne promet aucune reconnaissance de formation hors Québec. Contre : double travail sur les pages clés seulement.
- **Option B — Tout traduire d'un coup.** Pour : site bilingue complet. Contre : travail énorme avant Noël ; risque d'erreurs.
- **Option C — Français seulement.** Pour : simple. Contre : on ferme la porte au Canada anglais et à l'international, alors que la livraison est déjà mondiale.
- **Choix : A.** Raison : traduire d'abord la page d'accueil, les coffrets de Noël et la page Académie (avec la réserve sur l'exercice hors Québec), puis le reste en janvier selon les visites.

**Bilan du journal :** 11 décisions, 11 choix avec le plus de « pour ». Aucune ne demande une dépense, une publicité payante ou une fausse promesse. Trois demandent une confirmation de B avant de passer à l'action publique : le prix du Portofino (D2), le bon handle Instagram (D6), et la confirmation écrite sur le permis pour l'Académie avant toute vente de formation (D8).

---

## 2. Corrections concrètes du site — propositions précises, fichier par fichier

**Avertissement :** ce sont des propositions, pas des modifications. Rien n'a été poussé sur le dépôt. Chaque proposition indique le fichier, l'endroit, le texte actuel à remplacer (d'après le crawl du 7 décembre) et le texte exact proposé en français. B, ou une personne avec accès au dépôt, applique et vérifie.

### 2.1 `index.html` — page d'accueil

**1. Nombre de produits — en haut de page et dans « Nos collections ».**
- Actuel : « 254 produits de beauté Bella Bay » et « 254 produits Bella Bay, réunis en 8 collections ».
- Proposition : garder 254, et corriger la deuxième phrase contradictoire ci-dessous en même temps. Ne pas remettre 243 ni 186 tant que l'inventaire n'est pas reconcilié.
- Texte proposé pour la section collections : « 254 produits Bella Bay, réunis en 8 collections. Choisissez une collection pour voir ses produits — prix en dollars canadiens (CAD), −10 % avec le code BELLA. »

**2. Collections : 8, 6 ou 9 — trancher.**
- Actuel : « 254 produits […] réunis en 8 collections », puis « Trois identités, six collections », puis 9 univers énumérés.
- Proposition : choisir la liste réelle des collections et l'écrire une seule fois. Texte proposé : « Une seule marque, trois identités qui se complètent. Huit collections : Bella Bay Boutique, Bella Bay Beauty, Bella Bay Hair, The Pink Beauty Collection, Professional Hair Tools, Everyday Glam, Beauty Essentials, Gift Ideas et Hair Transformation. » — à adapter si le vrai nombre est 9 : dans ce cas, écrire 9 partout, pas 8.
- Vérification à faire avant d'appliquer : compter les collections réelles dans le dépôt.

**3. Halloween et « Fête / Party » — déplacer hors du premier écran.**
- Actuel : section « 🎉 Fête / Party » avec momie Halloween 67,99 $ et trio de sorcières 81,99 $ avant les coffrets de Noël.
- Proposition : déplacer toute la section après la section Noël et après les coffrets, et changer le titre pour : « 🎉 Fête / Party — arches, tentes et décorations pour vos événements ».
- Remonter à la place : la sélection des Fêtes, les coffrets Trio 99,99 $, Cils 49,99 $ et Grand Luxe 229,99 $, et le créateur de panier cadeau.

**4. Produits vedettes — ajouter un lien de fiche à chacun.**
- Actuel : Shampooing Daily Repair, Rouge Au Naturel, Sérum niacinamide et Extension Body Wave 22 po sont mentionnés sans URL `/produit/` trouvée dans le texte crawlé.
- Proposition : sous chaque vedette, ajouter un lien vers sa fiche, par exemple pour le shampooing : « Voir la fiche produit — Shampooing Daily Repair Bella Bay, 34,99 $ ».
- Si la fiche n'existe pas, la créer d'abord (voir § 2.7) avant d'ajouter le lien. Ne pas mettre un lien vers l'accueil elle-même.

**5. Portofino — retirer des vedettes jusqu'à décision.**
- Actuel : « Sèche-cheveux Portofino — 120,00 $ CAD » puis « ○ Sur demande — contactez-nous ».
- Proposition : retirer le Portofino de la section « Nos produits vedettes » tant que D2 n'est pas tranchée, et le remettre ensuite avec un bouton d'achat et un seul prix. Ne pas afficher 214,04 $ et 120,00 $ en même temps.

**6. Quiz / Bella IA — 4 ou 5 questions ?**
- Actuel : « 4 questions, une sélection faite pour vous », puis « Répondez à 5 petites questions ».
- Proposition : compter les questions réelles du quiz et écrire le même nombre aux deux endroits. Texte proposé si le quiz en a 4 : « 4 questions, une sélection faite pour vous. » aux deux endroits.

**7. Avis — ne plus écrire « toutes nos clientes ».**
- Actuel : « ★★★★★ 5,0/5 — Toutes nos clientes nous donnent 5 étoiles ».
- Proposition : « ★★★★★ 5,0/5 — d'après les avis de nos clientes. Lisez les avis ci-dessous. » Et ne garder que les avis nommés avec leur texte exact, sans ajouter de chiffre total non vérifié. Ne pas écrire « Avis vérifiés Google » sans lien vers la fiche Google.

**8. Réseaux sociaux — liens cliquables et un seul handle.**
- Actuel : section « Nos réseaux sociaux » sans lien dans le texte crawlé.
- Proposition, à appliquer après confirmation de B (D6) : ajouter les liens exacts, par exemple : « Instagram : @bella.bay.beauty — https://www.instagram.com/bella.bay.beauty/ — Facebook : Bella Bay — https://www.facebook.com/bellabay.coiffure — TikTok : @bella.bay82 — https://www.tiktok.com/@bella.bay82 — YouTube : BB Kids Story — https://www.youtube.com/@BB_Kids_story ».
- Pour Pinterest, ne pas ajouter de lien tant que le bon handle n'est pas confirmé : @bellabayca (B) ou @bellabaybeauty (site).

**9. Académie — ajouter un lien visible depuis l'accueil.**
- Actuel : 0 occurrence du mot « Académie » dans le texte de l'accueil.
- Proposition : ajouter, après les collections, un encadré : « Bella Bay Academy — Formations privées en extensions capillaires et en maquillage. Attestation de formation privée délivrée par Bella Bay. Ce n'est pas un DEP, ni un diplôme reconnu par le ministère de l'Éducation du Québec. Découvrez les parcours pilotes. » avec un lien vers `academie.html`.
- Ne pas écrire « diplôme reconnu », « certification gouvernementale » ou « licence ».

### 2.2 `noel.html` — page Noël

- Garder la page, les coffrets en tête et le concours 250 $ — tirage le 25 décembre 2026.
- Ajouter sous le titre, en texte exact : « Livraison gratuite. Délais affichés : 7 à 15 jours en normale, 3 à 5 jours en express. Pour Noël, on vous conseille de commander tôt. Aucune date de réception n'est garantie. »
- Ne pas écrire « garanti avant Noël » ou « livré pour le 24 décembre ».

### 2.3 `coffrets.html` et page d'accueil, section coffrets

- Actuel : les Beauty Boxes affichent des montants sans nom de composant (« — 99,99 $ / — 24,99 $ … Total : 163,97 $ »).
- Proposition : sous chaque coffret, lister chaque composant par son nom exact et son prix, par exemple pour la Pink Luxury Box : nommer les 4 produits qui totalisent 163,97 $, au lieu de n'afficher que les montants.
- Corriger ou retirer la section « 💄 Kits de beauté » si elle reste vide dans le texte : soit on y met des produits nommés, soit on retire le titre.

### 2.4 `animaux.html`

- Actuel : note interne visible publiquement : « Stock faible — revérifier avant toute mise en ligne » sur la poussette pliable pour petit animal.
- Proposition : retirer cette phrase de la page publique. Si le stock est faible, écrire à la place, en texte exact : « Stock limité — écrivez-nous sur WhatsApp au 514-582-2856 pour vérifier la disponibilité avant de commander. »

### 2.5 `academie.html`

- Ajouter en haut de page, avant tout prix et avant tout bouton d'achat, en texte exact :
  > « Bella Bay Academy — formations privées. L'attestation délivrée est une attestation de formation privée de Bella Bay. Elle n'est pas un diplôme d'études professionnelles (DEP), ni un diplôme reconnu par le ministère de l'Éducation du Québec, ni une licence ou un permis d'exercer. Au Québec, la coiffure et l'esthétique de base ne sont pas des professions réglementées ; certaines provinces canadiennes et certains pays exigent une certification officielle — vérifiez les règles de votre lieu d'exercice avant de proposer des services rémunérés. »
- Présenter les 2 pilotes d'abord : Extensions capillaires 35 h, Maquillage 45 h. Ne pas afficher les 4 autres parcours comme ouverts tant que les pilotes ne sont pas testés.
- Ne pas afficher de prix de formation tant que le coût réel par élève n'est pas calculé.

### 2.6 `services.html` et `panier.html`

**Services — réservation.**
- Actuel : Square Appointments absent du site ; réservation via WhatsApp.
- Proposition : écrire clairement, en texte exact : « Réservation : écrivez-nous sur WhatsApp au 514-582-2856. Services à domicile à Laval, Montréal et sur la Rive-Nord. » Ne pas mentionner Square tant que le lien public de réservation n'est pas fourni par B.
- Vérifier aussi le numéro Fresha : le site dit service mobile, Fresha indique un salon Autoroute 19 à Laval et un téléphone +1 450-600-5412, différent du WhatsApp. B doit trancher : salon fixe ou service mobile seulement, et un seul numéro affiché.

**Panier — confirmation de commande.**
- Actuel : « Après le paiement, envoyez votre preuve de paiement […] sur WhatsApp — c'est à ce moment-là que Bella Bay confirme votre commande. »
- Proposition, en texte exact : « Après votre paiement PayPal, votre commande est confirmée. Vous recevez la confirmation et le suivi sur WhatsApp au 514-582-2856. Une question ? Écrivez-nous, on vous aide. »
- Ajouter, avant le paiement : « Prix en dollars canadiens. Taxes TPS 5 % et TVQ 9,975 % calculées au panier, sur le montant après le rabais BELLA. Livraison gratuite — délais affichés : 7 à 15 jours en normale, 3 à 5 jours en express. Le tarif express est affiché ici avant le paiement. » — le tarif express doit être affiché, pas « à demander sur WhatsApp ».

### 2.7 Nouvelles fiches `/produit/` à créer

Modèle à suivre pour chaque fiche, d'après les fiches qui fonctionnent déjà (Deep Wave, Trio, Cils, Grand Luxe) : prix, « En stock », description, bouton « Ajouter au panier », livraison et paiement rappelés, données structurées Product avec prix CAD et disponibilité.

Fiches à créer, dans cet ordre :
1. `produit/bb-shampooing-daily-repair.html` — Shampooing Daily Repair Bella Bay, 34,99 $, 237 mL.
2. `produit/bb-rouge-au-naturel.html` — Rouge à lèvres Bella Bay — Au Naturel, 19,99 $.
3. `produit/bb-serum-niacinamide.html` — Sérum niacinamide Bella Bay, 34,99 $.
4. `produit/bb-ext-body-wave-22.html` — Extension capillaire Bella Bay — Mèche Body Wave 22 pouces, 139,99 $, 100 g.
5. `produit/bb-seche-cheveux-portofino.html` — Sèche-cheveux Portofino, prix à confirmer (D2), seulement après décision sur le prix.

Ne pas créer ces fiches avec des descriptions inventées : reprendre le texte exact déjà sur l'accueil pour chaque produit, et vérifier le stock avant la mise en ligne.

### 2.8 `bella-amazon.js`, `sitemap.xml`, `robots.txt`

- `bella-amazon.js` : aujourd'hui, un seul produit est mappé (Portofino, ASIN B01GXT75Y0, tag bellabay0c-20). Proposition : ne pas ajouter d'autre produit tant que l'ASIN et le prix Amazon.ca ne sont pas vérifiés produit par produit. Ne pas inventer d'ASIN.
- `sitemap.xml` : ajouter chaque nouvelle fiche `/produit/` dès sa mise en ligne, et vérifier que les pages Enfants, Noël, Coffrets, Trio, Cils et Grand Luxe y figurent.
- Ne pas ajouter Awin, eBay ou CJ dans le code tant que B n'a pas confirmé où le lien doit apparaître et que le compte est actif.

---

## 3. Contenu du 8 décembre — version finale prête à publier

**Thème planifié :** petit budget, Coffret 4 « Petit plaisir à offrir ».
**Coffret 4 vérifié :** Rouge à lèvres Au Naturel 19,99 $ + Bracelet Cubain Doré 24,99 $ = 44,98 $, soit **40,48 $ avec le code BELLA (−10 %)**. Livraison gratuite. Délais affichés : 7 à 15 jours en normale, 3 à 5 jours en express. WhatsApp 514-582-2856. bellabay.ca.

### 3.1 Vidéo principale — 15 secondes, format vertical

**Plan de tournage (téléphone, lumière naturelle, vrais produits) :**
- 0–3 s : main qui pose le rouge à lèvres et le bracelet sur une table claire. Texte à l'écran : « Un cadeau à moins de 45 $ avant code ? »
- 3–9 s : gros plan sur le rouge, puis sur le bracelet. Texte à l'écran : « Rouge Au Naturel 19,99 $ + Bracelet Cubain Doré 24,99 $ »
- 9–13 s : les deux produits ensemble, avec une petite carte « bellabay.ca — code BELLA ».
- 13–15 s : texte à l'écran : « 44,98 $, soit 40,48 $ avec BELLA ».

**Script à dire (ou à écrire en sous-titre si la vidéo est muette) :**
> « Un bas de Noël, sans dépasser le budget. Rouge à lèvres Au Naturel et Bracelet Cubain Doré : 44,98 $, soit 40,48 $ avec le code BELLA. Sur bellabay.ca, livraison gratuite. »

**À ne pas dire :** « garanti avant Noël », « parfait pour toutes », « le plus beau cadeau », ou tout avis de cliente inventé.

### 3.2 Texte prêt à publier — Instagram / TikTok / Facebook

> Un bas de Noël, sans dépasser le budget 🎁
> Rouge à lèvres Au Naturel (19,99 $) + Bracelet Cubain Doré (24,99 $) = 44,98 $, soit 40,48 $ avec le code BELLA (−10 %).
> À retrouver sur bellabay.ca. Livraison gratuite.
> Une question ? WhatsApp 514-582-2856.
> #BellaBay #PetitBudget #IdeeCadeau #Noel

**Variante TikTok (même vidéo, texte plus court) :**
> Un cadeau à 40,48 $ après code BELLA ? Oui. Rouge Au Naturel + Bracelet Cubain Doré, sur bellabay.ca. #BellaBay #IdeeCadeau #Noel

**Variante Facebook (même photo, texte avec les délais) :**
> Un bas de Noël, sans dépasser le budget 🎁
> Rouge à lèvres Au Naturel (19,99 $) + Bracelet Cubain Doré (24,99 $) = 44,98 $, soit 40,48 $ avec le code BELLA (−10 %).
> Sur bellabay.ca, livraison gratuite. Délais affichés : 7 à 15 jours en normale, 3 à 5 jours en express. Pour Noël, on conseille de commander tôt.
> WhatsApp 514-582-2856.

**Variante Pinterest (épingle, photo verticale) :**
- Titre de l'épingle : « Idée cadeau beauté Noël — moins de 45 $ »
- Description : « Rouge à lèvres Au Naturel 19,99 $ + Bracelet Cubain Doré 24,99 $ = 44,98 $, soit 40,48 $ avec le code BELLA (−10 %). bellabay.ca, livraison gratuite. »
- Lien : page du rouge à lèvres ou de l'accueil, dès que la fiche produit existe (voir § 2.7) ; sinon, lien vers bellabay.ca.

### 3.3 Story du 8 décembre — sondage

- Image : les deux produits, fond clair.
- Texte : « Tu offrirais ce petit coffret à qui ? »
- Sondage : « À une amie » / « À moi-même »
- Lien : bellabay.ca, code BELLA en évidence.
- Répondre à chaque commentaire le jour même, même par une courte réponse.

### 3.4 Liste de vérification avant de publier le 8 décembre

- [ ] Prix vérifiés sur bellabay.ca : rouge 19,99 $, bracelet 24,99 $.
- [ ] Les deux produits sont en stock / disponibles.
- [ ] Le code BELLA fonctionne à la caisse pour ces deux produits.
- [ ] La vidéo montre les vrais produits, sans filtre qui change la couleur du rouge.
- [ ] Aucune promesse de date de livraison dans le texte.
- [ ] Le bon handle Instagram est utilisé (à confirmer, voir D6).
- [ ] Le lien dans la bio renvoie à bellabay.ca.

Si un produit est indisponible le 8 décembre, ne pas publier ce coffret. Remplacer par le Coffret 3 (Sérum 34,99 $ + Beurre karité 39,99 $ + Rouge Au Naturel 19,99 $ = 94,97 $, soit 85,47 $ après BELLA), avec le texte du 10 décembre adapté.

---

## 4. Dix cibles à contacter au Québec — liste et messages

**Règle :** ne pas envoyer de message générique sans avoir regardé le contenu de la cible. Ne pas promettre de produit gratuit, de paiement ou de revenu. Ne pas inventer un avis ou une collaboration passée. Vérifier le handle exact et les règles du groupe ou du salon avant d'écrire. Les adresses et les informations ci-dessous viennent de recherches publiques du 7 décembre 2026 ; les numéros et les comptes sont à vérifier par B avant tout envoi.

Les 7 premiers sont des établissements trouvés en recherche publique. Les 3 derniers sont des profils de créatrices à identifier par recherche, pas des noms inventés.

| N° | Cible | Pourquoi elle | Premier contact proposé |
|---|---|---|---|
| 1 | Académie Edith Serei — Laval, 233 boul. Sainte-Rose, Laval | École d'esthétique, maquillage, manucure, extensions de cils — élèves qui cherchent des idées cadeaux et des produits | Message école (voir § 4.1) |
| 2 | Académie Edith Serei — Montréal, 6530 av. Papineau, Montréal | Même école, campus Montréal — même approche, message adapté à Montréal | Message école |
| 3 | New Age Academy — Montréal et Laval | Diplôme d'esthétique 650 h, format hybride, campus Montréal et Laval — élèves en esthétique et en soins | Message école |
| 4 | MBSTYLING — Laval, av. du Dorset | Salon de coiffure à Laval, extensions, balayage, coupe et couleur — clientèle qui porte des extensions | Message salon extensions |
| 5 | Lolo's Salon — 669 boul. Curé-Labelle, Laval | Salon à Laval, extensions capillaires, 5,0/5 d'après les avis trouvés en recherche | Message salon extensions |
| 6 | Coiffure Fabio — 4728 boul. Samson, Laval | Salon à Laval, coiffure — proximité avec la zone de service de Bella Bay | Message salon |
| 7 | Salon Amie — 5018 boul. Samson, Laval | Salon à Laval, coiffure — même zone, échange de visibilité possible | Message salon |
| 8 | Rosa Hair Salon — 5038 boul. Samson, Laval | Salon à Laval, coiffure — même zone | Message salon |
| 9 | Créatrice à identifier n° 1 — coiffeuse / technicienne en extensions, Québec, 500 à 10 000 abonnées | Profil à chercher sur Instagram/TikTok avec « extensions Laval » ou « extensions Montréal » ; choisir une personne qui montre son travail réel | Message créatrice (§ 4.2) |
| 10 | Créatrice à identifier n° 2 — maquilleuse / esthéticienne, Québec, 500 à 10 000 abonnées | Profil à chercher avec « maquillage Québec » ou « esthéticienne Laval » ; choisir une personne qui parle de produits qu'elle utilise vraiment | Message créatrice (§ 4.2) |

**Note sur la 10e cible :** la liste compte 8 établissements nommés et 2 profils à identifier, pour un total de 10 contacts. Ne pas contacter une créatrice sans avoir regardé au moins 3 de ses publications et noté un détail précis à mentionner.

### 4.1 Message pour un salon ou une école — à personnaliser

> Bonjour,
>
> Je m'appelle B, fondatrice de Bella Bay, boutique beauté en ligne au Québec — bellabay.ca.
>
> Pour Noël, je propose 5 idées cadeaux beauté et cheveux, de 40,48 $ à 157,48 $ avec le code BELLA (−10 %), livraison gratuite.
>
> Seriez-vous ouverts à un échange simple et gratuit : vous partagez bellabay.ca auprès de vos clientes / élèves qui cherchent une idée cadeau, et je vous mentionne sur nos réseaux ?
>
> Aucun engagement financier, aucune obligation. Si ça vous intéresse, je vous envoie le détail des coffrets.
>
> Merci,
> B — Bella Bay — WhatsApp 514-582-2856

**Personnalisation par cible :**
- **Académie Edith Serei / New Age Academy :** remplacer « vos clientes / élèves » par « vos élèves en esthétique / maquillage », et ajouter : « Nos coffrets à moins de 100 $ après code peuvent intéresser vos élèves qui cherchent un cadeau à offrir ou à s'offrir. »
- **Salon d'extensions (MBSTYLING, Lolo's Salon) :** ajouter : « Notre Extension Body Wave 22 po est à 139,99 $ sur bellabay.ca, avec le Shampooing Daily Repair pour l'entretien. »
- **Salon de coiffure (Fabio, Amie, Rosa) :** ajouter : « Nos soins Daily Repair et nos coffrets capillaires peuvent compléter ce que vous proposez en salon. »

### 4.2 Message pour une créatrice — à personnaliser

> Bonjour [Prénom],
>
> Je m'appelle B, je suis la fondatrice de Bella Bay, une boutique beauté en ligne au Québec — bellabay.ca.
>
> J'ai découvert ton compte [nom du compte] et j'aime [mentionner une vidéo ou un sujet précis qu'elle a publié — ne pas envoyer de message générique sans avoir regardé son contenu].
>
> Pour Noël, je cherche 2 ou 3 créatrices au Québec qui voudraient présenter honnêtement un produit Bella Bay qu'elles choisissent elles-mêmes sur bellabay.ca.
>
> Ce que je peux t'offrir, sans budget de mon côté pour l'instant :
> — un code promo personnel à −10 % pour ton audience,
> — une republication de ta vidéo sur nos réseaux, avec ton nom et ton lien,
> — aucune obligation de durée, tu peux arrêter quand tu veux.
>
> Ce que je te demanderais :
> — 1 vidéo honnête de 15 à 45 secondes avec le produit,
> — 2 stories le jour de la publication, avec le lien bellabay.ca,
> — une mention claire que c'est une collaboration.
>
> Je ne te demande pas de dire que le produit est parfait si ce n'est pas ton avis — je veux un avis honnête.
>
> Si ça t'intéresse, dis-moi quel produit t'attire sur bellabay.ca, et on en parle.
>
> Merci beaucoup,
> B — Bella Bay
> bellabay.ca — WhatsApp 514-582-2856

### 4.3 Suivi des 10 contacts — tableau à remplir par B

| Nom | Type | Date du message | Réponse | Publication prévue | Code donné |
|---|---|---|---|---|---|
| Académie Edith Serei — Laval | École |  | Oui / Non / Sans réponse |  |  |
| Académie Edith Serei — Montréal | École |  | Oui / Non / Sans réponse |  |  |
| New Age Academy | École |  | Oui / Non / Sans réponse |  |  |
| MBSTYLING — Laval | Salon |  | Oui / Non / Sans réponse |  |  |
| Lolo's Salon — Laval | Salon |  | Oui / Non / Sans réponse |  |  |
| Coiffure Fabio — Laval | Salon |  | Oui / Non / Sans réponse |  |  |
| Salon Amie — Laval | Salon |  | Oui / Non / Sans réponse |  |  |
| Rosa Hair Salon — Laval | Salon |  | Oui / Non / Sans réponse |  |  |
| Créatrice n° 1 — extensions | Créatrice |  | Oui / Non / Sans réponse |  |  |
| Créatrice n° 2 — maquillage / esthétique | Créatrice |  | Oui / Non / Sans réponse |  |  |

Objectif réaliste : contacter les 10 entre le 8 et le 12 décembre, viser 2 à 3 réponses positives et 1 à 2 publications avant le 20 décembre. Si personne ne répond, ce n'est pas un échec : le calendrier de contenu continue, et on recommence en janvier.

---

## 5. Les 3 prochaines actions à plus fort impact — 7 prochains jours

### Action 1 — Corriger ce qui bloque la vente (8–10 décembre, en premier)
**Quoi :** fixer le chiffre 254 partout, trancher le prix Portofino, créer les 4 premières fiches vedettes (shampooing, rouge, sérum, Body Wave), supprimer la preuve WhatsApp obligatoire, déplacer Halloween hors du haut de page, retirer la note interne sur Animaux.
**Pourquoi en premier :** chaque visiteuse qui voit deux prix, une vedette sans bouton ou une commande à confirmer manuellement peut partir sans acheter. Corriger ces points a plus d'impact que d'ajouter des produits ou de publier plus. C'est aussi ce qui rend Google Merchant Center possible.
**Ce qu'il faut de B :** confirmation du prix Portofino, confirmation que les 254 fiches sont actives, accès au dépôt pour appliquer les propositions du § 2.

### Action 2 — Lancer le canal gratuit le plus proche de l'achat et publier chaque jour (8–14 décembre)
**Quoi :** ouvrir Google Merchant Center, y ajouter les 8 produits vérifiés avec vrai prix, vraie photo et disponibilité ; publier le contenu du 8 au 14 décembre selon le calendrier déjà préparé (8 déc. : Coffret 4 ; 9 déc. : comment choisir une extension ; 10 déc. : rituel visage ; 11 déc. : délais de livraison ; 12 déc. : routine cheveux ; 13 déc. : sondage ; 14 déc. : coffret Signature).
**Pourquoi en deuxième :** une fois que le site vend sans friction, chaque publication renvoie vers une page qui peut convertir. Google Shopping gratuit capte des personnes qui cherchent déjà à acheter, sans publicité payante.
**Ce qu'il faut de B :** accès à un compte Google, 1 à 2 h pour Merchant Center, 30 minutes par jour pour filmer, publier et répondre aux commentaires.

### Action 3 — Contacter les 10 cibles et préparer les pilotes de l'Académie sans vendre (8–12 décembre pour les contacts, 12–14 décembre pour les pilotes)
**Quoi :** envoyer les 10 messages personnalisés du § 4, noter chaque réponse ; en parallèle, écrire les plans de cours détaillés des 2 pilotes (Extensions 35 h, Maquillage 45 h), la grille d'évaluation et la page « Ce que notre attestation est / n'est pas », et tester le parcours Extensions avec 3 à 5 élèves bénévoles.
**Pourquoi en troisième :** les partenariats et les formations construisent la réputation et le revenu futur, mais ils ne vendent pas cette semaine si le site bloque encore. On les lance en parallèle, sans attendre, mais sans fixer de prix de formation avant d'avoir calculé le coût réel par élève et obtenu la confirmation écrite sur le permis.
**Ce qu'il faut de B :** vérifier chaque handle et chaque règle avant d'envoyer un message ; choisir les 3 à 5 élèves bénévoles pour le test ; confirmer le temps hebdomadaire disponible pour la formation.

**Ordre résumé :** 1) débloquer la vente, 2) attirer des acheteuses gratuitement, 3) construire la réputation et les formations. Inverser l'ordre serait publier vers un site qui perd des ventes.

---

## Ce que ce tour n'a pas fait — et pourquoi

- Rien n'a été publié sur Instagram, Facebook, TikTok, Pinterest ou YouTube.
- Rien n'a été modifié sur bellabay.ca ou dans le dépôt GitHub.
- Personne n'a été contacté : ni créatrice, ni salon, ni école.
- Aucun prix n'a été inventé, aucun témoignage n'a été créé, aucune certification n'a été promise.
- Aucune dépense n'a été faite, aucune publicité payante n'a été lancée.

**Prochain tour autonome suggéré :** vérifier les réponses de B sur le Portofino, le handle Instagram et le permis Académie ; appliquer les corrections du § 2 qui sont confirmées ; publier le contenu du 9 décembre ; mettre à jour Google Merchant Center avec les nouvelles fiches ; relancer les contacts sans réponse après 4 jours, une seule fois, sans insister.

*Document préparé le 7 décembre 2026 pour B, Bella Bay, à partir des seuls produits, prix et faits vérifiés sur bellabay.ca et dans le dépôt public à cette date. À revérifier avant chaque publication et avant chaque modification du site.*
