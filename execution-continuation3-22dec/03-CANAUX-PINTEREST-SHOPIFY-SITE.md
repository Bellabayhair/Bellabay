# Bella Bay — Canaux Pinterest / Merchant / Shopify Gemini / site images — 22 décembre 2026

## Périmètre et garde-fous

- Chantier lecture/préparation seulement, en sous-agent sans navigateur live.
- Aucune publication, dépense, abonnement, modification de compte, resoumission, fusion GitHub ni contournement de limite n'a été fait dans cette mission.
- Les faits de compte ci-dessous viennent du contexte transmis par le parent le 22 déc. 2026 et de la mémoire Bella Bay au 22 déc.; ils ne sont pas revérifiés ici dans les comptes connectés.
- Les vérifications publiques faites ici : lecture texte du flux Pinterest public et de la page d'accueil bellabay.ca via `browser.open`, lecture du fichier local `SITE-IMAGES-SAC-PARFUM-ACCUEIL-22DEC.md` et contrôle local du dossier staging.

## 1. Pinterest — flux public OK en surface, ingestion toujours en échec côté compte

### Preuves publiques vérifiées le 22 déc. 2026

- URL publique lue : `https://bellabay.ca/feed/pinterest-catalogue-254.csv`
  - Page récupérée, crawl indiqué « 11 minutes ago (2026-12-22 14:43 UTC) », 1 463 lignes de texte extrait.
  - En-tête présent : `id,title,description,link,image_link,price,availability,brand,product_type,custom_label_0,condition,google_product_category,alt_text`
  - Exemples d'`image_link` en `.jpg` absolu sur bellabay.ca, format 1000×1500 dans le nom de fichier :
    - `bb-coffret-trio` → `https://bellabay.ca/img/pinterest/img1-1000x1500.jpg`, 99.99 CAD, `in stock`
    - `bb-daily-repair-shampoo` → `https://bellabay.ca/img/pinterest/img2-1000x1500.jpg`, 34.99 CAD
    - `bb-cils-bande` → `https://bellabay.ca/img/pinterest/img39-1000x1500.jpg`, 19.99 CAD
    - Fin de flux lue aussi : `bb-box-pink-luxury` → `pink-luxury-box-1000x1500.jpg`, `bb-box-spa-at-home` → `spa-at-home-box-1000x1500.jpg`, toujours `.jpg`, prix CAD, `in stock`, marque Bella Bay.
  - Recherche `.svg` dans le flux extrait : aucun résultat retourné. Cela soutient « image_link .jpg » sur le texte lu, sans prouver à lui seul chaque ligne ni la validité binaire de chaque image.
  - Tentative de lecture d'une image échantillon `img1-1000x1500.jpg` : le service a répondu 200 mais sans texte extractible (normal pour un JPEG). Ce n'est pas une preuve de dimensions, de droits, ni d'acceptation Pinterest; ne pas le présenter comme validation image complète.

### État compte transmis par le parent (non revérifié ici)

- Ingestions Pinterest 18–22 déc. 2026 : échec, compteurs 0/0/0.
- Lecture navigateur parent du 22 déc. : flux public avec `image_link` .jpg, mais aucun diagnostic `image_link` ni échéance visibles dans le compte lors de cette lecture; relance d'ingestion demandée par le parent navigateur.
- Historique mémoire : avis `image_link` répétés, échéance rapportée 25 décembre 2026. Cette échéance reste « rapportée », non confirmée dans la lecture compte du 22 déc. transmise ici. Agir comme urgente sans l'affirmer comme prouvée.

### Blocage exact

Le flux public semble présent et structuré, mais Pinterest n'ingère rien (0/0/0). La cause n'est pas établie par la lecture publique : elle peut être côté compte (source de données, domaine revendiqué, format/encodage accepté, droits/qualité images, politique catalogue, délai de retraitement) et exige la lecture du diagnostic dans le compte connecté. Aucune correction/resoumission ne doit être faite à l'aveugle.

### Prochaines actions — parent navigateur, Samira présente si connexion requise

1. Parent navigateur : rouvrir Pinterest Catalogs / sources de données, capturer avant toute action : URL de flux exacte enregistrée dans le compte, dernier statut d'ingestion, compteurs, messages d'erreur complets, date/heure, échéance affichée s'il y en a une.
2. Comparer l'URL enregistrée à `https://bellabay.ca/feed/pinterest-catalogue-254.csv` caractère par caractère; ne corriger que si écart prouvé et après autorisation nommée de Samira pour cette écriture.
3. Si la relance demandée a déjà été lancée par le parent : attendre son résultat, relever les nouveaux compteurs; ne pas relancer en rafale.
4. Si échec persiste avec 0/0/0 malgré flux public .jpg : escalader au support Pinterest avec preuves datées (URL flux, en-tête, exemples image_link, captures diagnostic), plutôt que modifier le catalogue au hasard.
5. Critère de sortie : ingestion avec produits acceptés > 0 et diagnostic image_link à 0 erreur bloquante, prouvé par capture/compteurs du compte. Tant que 0/0/0, Pinterest n'est pas un canal de vente actif.

## 2. Google Merchant Center Canada — lecture favorable, transition inexpliquée

### État transmis (non revérifié ici, compte connecté requis)

- Lecture parent du 22 déc. 2026 : Merchant Canada, 259 produits approuvés, 0 non approuvé.
- Historique mémoire : 176 → 97 articles rapportés le 17 déc., puis 259 approuvés / 0 refusé le 22 déc.; transition introuvable dans l'historique lors de la lecture du 22 déc.

### Interprétation prudente

- 259 approuvés / 0 refusé est un bon état d'affichage Canada au moment de la lecture parent, cohérent en ordre de grandeur avec les 258 produits affichés sur bellabay.ca (voir §4), sans prouver que ce sont les mêmes produits, ni qu'ils sont « verts » / vendables de bout en bout, ni qu'une vente peut aboutir.
- L'écart 97 (17 déc.) → 259 (22 déc.) reste non expliqué : ne pas inventer de cause (nouveau flux, pays, doublons, réingestion) sans l'historique du compte.

### Prochaines actions — parent navigateur

1. Relever, en lecture seule : source de flux Merchant (URL/fichier), pays Canada, date de dernière ingestion, produits approuvés/refusés/limités, avertissements par attribut.
2. Chercher la transition 176 → 97 → 259 dans l'historique/diagnostics; si introuvable, le noter tel quel.
3. Aucune resoumission ni modification tant que 0 refusé tient, sauf autorisation nommée de Samira et diagnostic précis à corriger.
4. Ne pas confondre « approuvé Merchant » avec « produit vert prêt à vendre » : fournisseur, droits images, conformité Canada, encaissement/expédition et paiement de bout en bout restent des portes séparées (0 produit vert, 0 $ ventes/commissions au 22 déc. selon la mémoire).

## 3. Shopify — Google AI Mode / Gemini bloqué à la connexion Samira

### État transmis

- Shopify Google AI Mode/Gemini : bloqué à la connexion; Samira doit saisir elle-même ses identifiants et la 2FA.
- Contexte mémoire : authentification à deux facteurs Shopify due avant le 14 décembre 2026, toujours sans confirmation au 22 déc.

### Blocage exact et règle

- Aucun agent ne doit demander, recevoir, saisir ou contourner le mot de passe / code 2FA de Samira. La saisie se fait par Samira, dans la session interactive parent, sur la page officielle Shopify.
- Sans cette connexion, impossible de vérifier l'état réel du canal Google/Gemini dans Shopify, ni d'activer quoi que ce soit. Ne pas présenter Gemini/AI Mode comme actif.

### Prochaines actions — Samira + parent

1. Session interactive : Samira ouvre Shopify, saisit identifiants + 2FA elle-même; le parent guide sans toucher aux secrets.
2. Une fois connectée, lecture seule d'abord : canal Google / AI Mode / Gemini présent ou non, état de connexion Merchant, produits synchronisés, erreurs, conditions (abonnement, frais, pays, politiques) affichées à l'écran.
3. Toute activation, abonnement, dépense ou modification de compte : autorisation explicite et nommée de Samira après lecture des conditions. Par défaut : ne rien activer.
4. Confirmer aussi le statut 2FA Shopify (due avant le 14 déc., non confirmée au 22 déc.) et le noter.

## 4. Site bellabay.ca — accueil public lu; images sac/parfum/accueil en staging non publié

### Preuves publiques vérifiées le 22 déc. 2026

- `https://bellabay.ca/` lue via `browser.open`, crawl indiqué « 1 minute ago (2026-12-22 14:53 UTC) », 1 143 lignes.
- La page affiche notamment : « 258 produits », code BELLA -10 %, « Bella Bay Academy », 32 cours / 884 heures, collections et produits vedettes avec prix CAD.
- Image héros d'accueil relevée dans les images de page : `https://bellabay.ca/images/academy-hero-20261219.webp`.
- Recherche `bb-women-sac-bijoux` dans la page d'accueil extraite : aucun résultat. Cohérent avec « staging non publié » : les nouvelles cartes sac/bijoux et beauté/parfum ne sont pas prouvées en direct sur l'accueil lu.
- Attention sur-affirmations déjà connues (mémoire 22 déc.) : 258 produits affichés contre 0 produit vert / 0 $ ventes; « 21 modules vidéo / trousse complète » contre vidéos 0/21 validées et trousses 0/313. La lecture publique confirme l'affichage, pas la réalité vendable.

### Staging images — source locale lue

Fichier lu : `~/workspace/bella-bay/SITE-IMAGES-SAC-PARFUM-ACCUEIL-22DEC.md`. Dossier staging contrôlé localement : `site/publish-images-sac-parfum-accueil-22dec/` présent avec `accueil-2026.js` (3 130 octets), `accueil-site.svg` (314 072), `img/` et `manifest.json`; le manifeste liste les 3 images avec tailles et SHA-256 concordant avec le rapport (accueil 1080×1920, sac 1600×1067, beauté 1600×1067).

Contenu préparé, non publié :

- Accueil site : image complète non zoomée, largeur 100 %, options carrées par-dessus (Boutique, Academy, Espace client, Campus), seulement sur `/` et `/index.html`.
- Carte BB Women sac/bijoux : sac rose poudré → magenta, doré, texte « BB Women / BELLA BAY / QUALITÉ 5 ÉTOILES / Collection Premium ».
- Carte BB Beauty beauté/parfum : trousse beauté, miroir doré, fleurs, « BB BEAUTY / BELLA BAY ». Aucun flacon de parfum visible; libellé d'univers seulement, sans prétendre montrer un parfum réel.
- Présentation seulement : aucun prix, aucun bouton d'achat, aucun stock, aucune livraison promise, mention « Présentation de l'univers Bella Bay ». Ces images ne prouvent ni article livrable, ni fournisseur, ni conformité, ni produit vendable.
- 4 fichiers à pousser, total 902 082 octets, syntaxe JS et XML vérifiés selon le rapport source.

### Blocages exacts avant publication

1. GitHub 429 rencontré plus tôt le 22 déc. : limite temporaire, non contournée, aucune rafale relancée ici.
2. PR #23 : file gelée de 89 fichiers poussée le 22 déc. en session interactive Samira, branche 2026-12-22, PR créée et relue, non fusionnée (contexte parent/mémoire). Ne pas fusionner sans validation Samira.
3. Images sac/parfum/accueil : branche/PR non créées dans la mission source; poussée = approbations interactives Samira (branche, commit, PR), relecture aperçu, puis fusion seulement après accord, puis vérification rendu réel mobile + ordinateur sur bellabay.ca.
4. Mentions « 5 étoiles » dans les images sac et accueil : à valider par Samira avant publication; ne pas les présenter comme certification externe prouvée. Même vigilance pour le « ★★★★★ 5,0/5 — Avis Google » déjà affiché sur l'accueil public lu.
5. Parfum : si Samira veut un vrai visuel parfum, autre image requise; sinon garder le libellé d'univers sans affirmation produit.

### Prochaines actions — parent / Samira, dans l'ordre

1. Session interactive Samira : décider PR #23 (89 fichiers) — relire, fusionner ou non; ne pas empiler la poussée images avant de savoir l'état de la base.
2. Décider « 5 étoiles » et libellé parfum.
3. Approuver branche + poussée des 4 fichiers du manifeste images + création PR; relire l'aperçu Netlify; fusionner seulement après validation.
4. Après déploiement : vérifier bellabay.ca en direct (mobile + ordinateur), accueil complet non zoomé, cartes sac/beauté visibles, aucun prix/bouton d'achat ajouté par erreur, et revérifier que le flux Pinterest public répond toujours.
5. Respecter le 429 GitHub : lectures/poussées espacées, une action à la fois, arrêt net si limite réapparaît.

## Tableau de bord canaux au 22 déc. 2026

| Canal | État prouvé / transmis | Bloqué par | Prochaine porte |
|---|---|---|---|
| Pinterest | Flux public .jpg lu ici; ingestions compte 18–22 déc. 0/0/0 (parent) | Cause d'ingestion inconnue, diagnostic compte requis | Parent navigateur : diagnostic + résultat relance; support si 0 persiste |
| Merchant Canada | 259 approuvés / 0 refusé (lecture parent 22 déc.) | Transition 97 → 259 inexpliquée; pas = produit vert | Lecture seule historique/source; aucune resoumission sans diagnostic |
| Shopify Gemini/AI Mode | Non vérifié, bloqué connexion | Identifiants/2FA Samira seulement; 2FA due 14 déc. non confirmée | Samira se connecte en session interactive; lecture seule ensuite |
| Site images | Staging prêt 4 fichiers / 902 082 octets; absent de l'accueil public lu | GitHub 429 non contourné; PR #23 89 fichiers non fusionnée; validation 5 étoiles/parfum | Décision Samira PR #23 → PR images → aperçu → fusion → vérif live |
| Ventes | 0 $ ventes/commissions, 0 produit vert (mémoire 22 déc.) | Portes fournisseur/paiement non franchies | Ne pas annoncer de canal « actif » avant produit vert + paiement testé |

## Ce qui n'a pas été fait ici, volontairement

- Aucune ouverture de compte Pinterest/Merchant/Shopify/GitHub, aucune relance d'ingestion par ce sous-agent, aucune resoumission, aucune publication site, aucune fusion PR, aucun contournement 429, aucune demande de secret à Samira.
- Les actions navigateur live et les approbations interactives appartiennent au parent avec Samira présente.
