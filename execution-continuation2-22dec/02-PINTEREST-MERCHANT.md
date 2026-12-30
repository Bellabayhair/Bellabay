# Chantier 2 — Pinterest / Google Merchant Center : exécution préparée
**Bella Bay / Samira Chamoun — continuation 2, 22 décembre 2026 (America/Toronto)**
**Statut : PRÉPARATION SEULEMENT.** Aucune correction, resoumission, publication, demande de réexamen, activation publicitaire, paiement, abonnement, contrat, changement financier/bancaire ou administratif n'a été fait dans ce chantier. Le sous-agent n'a pas de navigateur en direct ni de connexion aux comptes : l'exécution réelle exige la **session navigateur du parent, Samira présente pour saisir elle-même identifiants et codes et pour autoriser nommément chaque écriture**.

Sources lues : `~/workspace/bella-bay/EXECUTION-CONTINUATION-22DEC.md`, `~/workspace/bella-bay/execution-continuation-22dec/02-PINTEREST-MERCHANT.md`, et les fichiers de flux locaux ci-dessous (lecture seule).

---

## 1. Faits de départ (rapportés, à re-vérifier dans les comptes)

| Élément | État rapporté au 22 déc. 2026 | Ce qu'il faut prouver en session |
|---|---|---|
| Pinterest `image_link` | À corriger, échéance **rapportée 25 déc. 2026**; sinon certains produits cesseront d'être publiés. Dates contradictoires dans les dossiers (22/23/25) → **agir dès la première session, ne pas attendre le 25**. Correction partielle du 14 déc. : JPEG forcé (`format=pjpg`) pour 4 images Shopify servies en AVIF seulement; le reste n'est pas démontré corrigé. | Diagnostic Pinterest réel : nombre d'erreurs `image_link`, ID touchés, URL de flux source, dernière ingestion. |
| Google Merchant Center Canada | **176 → 97 articles le 17 déc. 2026**, soit **−79** (−44,9 %). Cause inconnue. | Décomposition chiffrée dont la somme = **79** (ou écart expliqué par les données du compte). Pas d'hypothèse. |
| Site / vérité produit | bellabay.ca affiche 258 produits (audit 14 déc.) mais **0 produit vert prêt à vendre, 0 $ ventes/commissions, 0 paiement bout en bout testé** au 22 déc. Affiché ≠ vendable. | Chaque article gardé publié : page réelle, prix exact, image réelle autorisée, livraison/retours réels, paiement fonctionnel. Sinon retrait/non-publication. |
| Google Business Profile | http://bellabay.ca/ déjà affiché le 15 déc. au soir. | Lecture de confirmation seulement. **Ne pas « ajouter » le site, ne pas créer de doublon, ne pas toucher aux avis.** |

## 2. Vérification locale refaite le 22 déc. (lecture seule) — aucun fichier téléversable

| Fichier | Vérifié | Verdict |
|---|---|---|
| `~/workspace/bella-bay/flux-produits-plateformes-21dec.csv` | 6 lignes (affiche 12×16, 18×24; tasse 11/15/20 oz; tote); colonnes `id,title,description,link,image_link,availability,price,brand,condition,shipping,returns`; **`link` vide 6/6, `image_link` vide 6/6**, prix USD (37,99 / 44,99 / 19,99 / 22,99 / 24,99 / 37,99 USD), `availability=preorder`, aucun GTIN/MPN. | **INUTILISABLE. Ne pas téléverser.** |
| `~/workspace/bella-bay/CATALOGUE-BELLA-BAY.csv` | 12 lignes formations/manuels; aucune colonne image; `disponibilite` = « à confirmer »; `prix_CAD` vide 4/12; `lien` = page d'accueil seulement. | Pas un flux Merchant/Pinterest. Ne pas soumettre. |
| `~/workspace/bella-bay/bb-everyday/CATALOGUE-BB-EVERYDAY-200.csv` | 200 lignes concept; 180/200 vides sur nom/description/visuel/prix; visuels « à produire ». | Catalogue concept, 0 prêt à vendre. Ne pas soumettre. |
| Flux vivant lu par Pinterest/Merchant | **Absent en local** : aucun XML/CSV/TSV de flux dans `~/workspace/bella-bay/site/` (pages HTML et dossiers de publication seulement). | L'URL réelle du flux doit être **lue dans chaque compte** (source de données), jamais devinée. Correction **à la source** (site/Shopify/code du flux), pas dans un CSV déconnecté. |

**Conclusion locale inchangée : il n'existe aucun fichier local prêt à téléverser.** Le travail réel = (a) identifier l'URL de flux vivante dans chaque compte, (b) diagnostiquer, (c) corriger à la source après autorisation, (d) re-déclencher l'ingestion, (e) prouver le diagnostic à 0 erreur `image_link`.

## 3. Garde-fous non négociables (toute la session)

1. **Lecture/diagnostic/export = libre. Toute écriture = « oui » nommé de Samira pour ce flux/cette action.** Corriger/resoumettre un flux, demander un réexamen, revendiquer un domaine, convertir un compte : autorisation explicite d'abord. Activer Pinterest Ads / Shopping ads / Performance Max, ajouter un moyen de paiement, accepter de nouvelles conditions, acheter une app : **STOP, demander** — aucun paiement/abonnement/contrat/finance/banque dans ce chantier.
2. **bellabay.ca est la seule adresse publique.** Jamais d'adresse physique (domicile, entrepôt, inventée) dans Pinterest, Merchant Center ou GBP. Champ d'adresse obligatoire qui bloque = **STOP**, capture, décision Samira. Ne pas contourner, ne pas inventer.
3. **Modèle avis intouché.** Ne pas modifier, solliciter, filtrer, répondre en masse ni reconfigurer les avis Google/Pinterest; ne pas toucher à l'affichage d'avis du site dans ce chantier.
4. **Vérité produit.** Produit non vert (fournisseur non confirmé, droits photo absents, caisse non testée) = **retiré du flux ou non publié**, jamais maquillé. Aucune image IA présentée comme photo réelle; mockup seulement avec droits écrits + produit exact. Jamais de GTIN inventé.
5. **Identifiants** : Samira saisit mot de passe, 2FA et codes elle-même dans le navigateur parent. Jamais en clavardage, jamais dans un fichier/capture partagée. Masquer courriels personnels, ID partiels et codes si diffusion externe.
6. **Un compte à la fois, une modification à la fois, preuve avant/après à chaque étape.** Si l'écran réel diffère des libellés ci-dessous (FR/EN, Merchant Center « Next » vs classique), suivre l'écran réel et noter le libellé exact vu.

## 4. Besoin navigateur exact (à transmettre au parent)

Session navigateur **en direct, connectée**, avec Samira présente, dans cet ordre :

1. **Pinterest Business Bella Bay** (compte existant) → Business Hub / Centre d'affaires → Catalogues → Sources de données → Diagnostics → Groupes de produits / Épingles produits → Paramètres → Revendiquer (lecture).
2. **Google Merchant Center Bella Bay** (compte existant, ne pas en créer un deuxième) → Accueil → Produits (tous, filtre Canada) → Diagnostic → Paramètres → Sources de données/Flux → Informations sur l'entreprise (lecture) → Livraison et retours → Taxes (lecture) → Croissance → Gérer les programmes (fiches gratuites CA, lecture).
3. **Google Business Profile** (si le temps le permet, lecture seulement) : confirmer bellabay.ca affiché; aucune modification, avis intouchés.

Le parent doit pouvoir : capturer chaque écran avec URL visible, exporter/télécharger les rapports d'erreurs (CSV) si offerts, ouvrir les fiches bellabay.ca correspondantes, et — seulement après le « oui » de Samira — déclencher « Mettre à jour maintenant / Update now » (Pinterest) et « Récupérer maintenant / Fetch now » (Merchant). **Sans cette session, rien de plus ne peut être vérifié ni corrigé** : les compteurs, l'URL de flux et les causes des −79 vivent uniquement dans les comptes.

## 5. Pinterest — procédure

### 5.1 Avant (lecture, preuves)
- Vérifier le compte entreprise Bella Bay (nom, avatar, domaine), pas un compte personnel. Capture de l'en-tête (preuve P0). Ne pas créer de compte, ne pas activer Ads/paiement. Si le compte n'est pas Business ou si bellabay.ca n'est pas revendiqué : noter + capturer, **ne pas convertir/revendiquer sans le « oui » de Samira** (revendication = code/meta sur le site = modification site).
- **Sources de données** : pour chaque flux, noter nom, **URL source exacte**, format, fréquence, dernière ingestion (date/heure), statut, articles ingérés/rejetés.
- **Diagnostics** : ouvrir chaque catégorie d'erreur, surtout `image_link` (format non pris en charge, AVIF/WebP, inaccessible, URL invalide, trop petite). Exporter le rapport si offert → `pinterest-avant-2026-12-22-erreurs.csv`.
- **Groupes de produits / Épingles produits** : épingles publiées vs en erreur. **Revendiquer** : statut du domaine (lecture). **Analytics** (lecture) : impressions/clics sortants, pour avant/après seulement.
- Échantillon de contrôle : ouvrir 5 `image_link` fautifs + les 4 images corrigées le 14 déc. (`format=pjpg`); noter code HTTP, type de contenu réel, format réel (§7).

### 5.2 Correction (seulement après « oui » nommé de Samira)
Pinterest ne corrige pas le flux, il le relit : corriger **à la source** (site bellabay.ca / Shopify / code du flux via GitHub, publication autorisée).
- AVIF/WebP servi par Shopify/CDN → JPEG/PNG **réel** pour **toutes** les images du flux (étendre le `format=pjpg` du 14 déc. au-delà des 4 images, si le contenu servi est effectivement du JPEG), ou copie JPEG/PNG réelle hébergée sur domaine stable.
- Extension trompeuse (.jpg servant de l'AVIF) → corriger le format réel, pas le nom. URL 403/404/signée/expirée → URL publique stable sans signature ni connexion. Image trop petite, texte promo, filigrane, logo dominant, mauvais produit → image réelle autorisée du produit exact, ou retrait de l'article.
- Même passage, contrôler : `id` stable unique · `title` exact sans promo · `description` vraie (FR pour le Québec si flux CA francophone) · `link` = fiche exacte https sur **bellabay.ca** (200, pas l'accueil, pas de redirection externe) · `price` + devise = fiche (**CAD si fiche CAD**) · `availability` honnête (`in stock` seulement si commandable) · `brand` · `condition` · catégorie · `shipping`/`returns` identiques au site · GTIN fabricant réel ou MPN exact, sinon absent assumé.
- Tout article échouant à « page réelle + prix exact + image réelle autorisée + paiement fonctionnel » : **retirer du flux**. Mieux vaut 20 articles vrais que 258 affichés non vendables.
- Avant resoumission : télécharger le flux régénéré, contrôler **100 % des `image_link`** selon §7, compter les articles. Puis Pinterest → Sources de données → **Mettre à jour maintenant**. Ne pas supprimer/recréer le flux sans autorisation (risque de casser les épingles produits existantes).

### 5.3 Après (preuves)
- Capture post-ingestion : date/heure, ingérés/rejetés, erreurs `image_link` = cible **0**. Export → `pinterest-apres-AAAA-MM-JJ-erreurs.csv`; comparaison avant/après ligne par ligne (disparues, nouvelles, articles perdus/gagnés + pourquoi).
- Contrôle visuel : 5 épingles produits publiées → fiche bellabay.ca, image/prix/disponibilité identiques.
- Ingestion en cours = « correction soumise le JJ à HH:MM, résultat en attente ». **Ne jamais annoncer « corrigé » avant diagnostic à 0 erreur `image_link`.**

## 6. Google Merchant Center — procédure

### 6.1 Avant (lecture, preuves)
- Compte existant Bella Bay; vérifier nom d'entreprise et domaine **bellabay.ca** vérifié/revendiqué; capture de l'accueil (preuve M0) : nom, pays principal, alertes. Plusieurs comptes = lister ID/noms, identifier celui de bellabay.ca, rien fusionner/supprimer sans Samira. Pas de campagne Shopping/Performance Max, pas de liaison Google Ads payante, pas de paiement : **fiches gratuites seulement**.
- **Produits → Tous** : total, filtres Canada/langue/statut (approuvé / limité / refusé / en attente); relever le compteur CA du jour vs 97 du 17 déc.
- **Diagnostic / Needs attention** : écran central; exporter si offert → `merchant-avant-2026-12-22-diagnostics.csv`, sinon capturer chaque problème + compteur.
- **Paramètres → Sources de données/Flux** : nom, type (flux planifié, téléversement, API, app Shopify/Google, exploration), **URL exacte**, pays/langue, dernière récupération, articles récupérés, erreurs.
- **Informations sur l'entreprise** (lecture d'abord; adresse physique exigée = STOP §3.2) · **Livraison et retours** comparés mot pour mot au site · **Taxes** CA (lecture; aucun changement sans Samira) · **Croissance → Programmes** : fiches gratuites CA actives? (lecture; aucun programme payant).

### 6.2 Diagnostic 176 → 97 (méthode, somme = 79)
1. Exporter/capturer les diagnostics complets (§6.1).
2. Classer chaque problème par famille + nombre d'articles : (a) image, (b) prix/disponibilité ≠ fiche, (c) livraison/retours manquants/incohérents, (d) identifiants GTIN/MPN/marque, (e) attributs manquants (catégorie/couleur/taille/genre/âge), (f) page de destination (404, redirection, robots, paiement absent, politique), (g) expiration (~30 jours sans rafraîchissement), (h) refus politique, (i) erreur de récupération du flux (URL morte, format cassé, articles disparus de la source).
3. Croiser l'historique : dernière récupération réussie avant/après le 17 déc.; le fichier source contenait-il encore ~176 articles CA ou déjà ~97? Source amputée = chute en amont (site/Shopify); source intacte + 79 refusés/expirés = raison article par article dans les diagnostics.
4. Échantillonner : 3 articles par famille — ID, titre, lien, erreur exacte affichée, fiche bellabay.ca vérifiée (prix, image, disponibilité, livraison, retours, bouton d'achat).
5. **Conclusion chiffrée obligatoire** : « 176 → 97 = X expirés + Y refusés image + Z prix + … », **somme = 79** ou écart expliqué par les données. Sans cette décomposition, pas de correction au hasard.

### 6.3 Corrections (après diagnostic + « oui » de Samira pour publier)
- À la source du flux (même flux que Pinterest si partagé, sinon flux Merchant dédié) : §7 sur tous les `image_link`/`additional_image_link`; `price` CAD cohérent avec la règle Merchant Canada, `availability`, `link` fiche exacte bellabay.ca, `shipping`, `returns`, identifiants réels seulement.
- Dans Merchant Center : livraison/retours alignés exactement sur le site; fiches gratuites CA vérifiées; **Récupérer maintenant / Fetch now** après correction à la source; **réexamen / Request review** seulement pour les refus corrigés et seulement si Samira autorise (réexamen sur fiches encore fausses = risque d'aggraver le compte).
- Retirer plutôt que maquiller : le compteur peut encore baisser, c'est acceptable si chaque article restant est vrai. Ne pas créer de flux concurrent sans raison documentée; ne pas supprimer l'ancien avant ingestion prouvée du nouveau.

### 6.4 Après (preuves)
- Compteurs CA avant/après (total, approuvés, limités, refusés, en attente, par pays/langue); diagnostics exportés → `merchant-apres-AAAA-MM-JJ-diagnostics.csv`; erreurs restantes par famille; capture de la source (dernière récupération réussie, articles récupérés).
- Contrôle visuel : 5 fiches gratuites CA → fiche bellabay.ca, prix/image/disponibilité identiques.
- Délais Google hors contrôle : « soumis le JJ à HH:MM, réexamen en attente », aucune date de rétablissement promise.

## 7. Norme `image_link` — critère d'acceptation (100 % des articles)
Vérifiée sur l'URL réelle, pas sur le nom de fichier :
1. `https://` publique, sans connexion, sans signature/expiration, sans redirection vers du HTML.
2. **HTTP 200** et `Content-Type: image/jpeg` ou `image/png`.
3. **Format réel JPEG ou PNG** (signature du fichier) — pas AVIF, WebP, SVG, GIF animé, même si l'URL finit en `.jpg`. `format=pjpg` valide seulement si le contenu servi est du JPEG.
4. **≥ 500×500 px** (viser 1000×1000 à 1500×1500), produit net, centré, fond propre.
5. **Produit exact** de la fiche (variante/couleur), **droits prouvés** (photo Bella Bay, mockup fournisseur autorisé par écrit, visuel original). Aucune image IA présentée comme photo réelle.
6. Aucun texte promotionnel, filigrane, logo dominant, bordure publicitaire.
7. URL stable (pas de CDN temporaire, aperçu Netlify/Drive, URL signée); bellabay.ca ou CDN boutique de préférence.
8. Même norme pour `additional_image_link`; doute = retrait de l'article.

**Contrôle de masse avant resoumission** : extraire tous les `image_link` du flux régénéré, vérifier statut/type/format réel/dimensions, lister les échecs, resoumettre seulement à **0 échec**. Conserver flux soumis + rapport de contrôle comme preuve.

## 8. Ordre d'exécution recommandé (une session, Samira présente)
1. **Lecture Pinterest** (§5.1) — preuves avant, erreurs `image_link` comptées. *(Lecture : aucune autorisation spéciale.)*
2. **Lecture Merchant** (§6.1–6.2) — preuves avant, décomposition 176 → 97 somme 79. *(Lecture.)*
3. **Point de décision Samira** : présenter (a) URL de flux réelle et lieu de correction, (b) nombre d'images à corriger, (c) produits à retirer faute de vérité, (d) toute demande d'adresse physique ou de condition nouvelle. Obtenir un « oui » nommé pour : correction à la source + resoumission Pinterest + resoumission Merchant. **Sans ce oui : s'arrêter après le diagnostic et livrer le rapport.**
4. Correction à la source (§5.2, §6.3, §7) + contrôle de masse à 0 échec.
5. Resoumission **Pinterest d'abord** (échéance rapportée 25 déc.), puis Merchant.
6. Preuves après (§5.3, §6.4), comparaison chiffrée, rapport : corrigé / en attente d'ingestion / bloqué + raison exacte.
7. GBP lecture de confirmation seulement; avis intouchés.

## 9. Dossier de preuves à constituer
Emplacement proposé : `~/workspace/bella-bay/execution-continuation2-22dec/preuves-pinterest-merchant/`
- `pinterest-avant-2026-12-22-*.png` + `pinterest-avant-2026-12-22-erreurs.csv`
- `merchant-avant-2026-12-22-*.png` + `merchant-avant-2026-12-22-diagnostics.csv`
- `flux-soumis-AAAA-MM-JJ.*` (fichier exact resoumis) + `controle-image-link-AAAA-MM-JJ.csv` (0 échec)
- `pinterest-apres-AAAA-MM-JJ-*`, `merchant-apres-AAAA-MM-JJ-*`
- `RAPPORT-SESSION.md` : date/heure America/Toronto, comptes ouverts (sans identifiants), écrans vus, compteurs avant/après, décomposition 176 → 97, décisions Samira mot pour mot, restes en attente + pourquoi.
Chaque capture : URL visible, date/heure notée, aucun mot de passe/code. « Fait » = preuve dans ce dossier; sinon « en attente » ou « bloqué », jamais « corrigé » sur parole.

## 10. Blocages et conduite
| Blocage | Conduite |
|---|---|
| Pas de session navigateur parent / Samira absente | **Blocage actuel de ce chantier.** Rien ne peut être vérifié ni corrigé dans les comptes; livrer ce document et attendre la session. |
| Connexion impossible / 2FA / compte introuvable | Samira saisit elle-même; échec = capturer le message exact, ne pas créer de nouveau compte, remonter. |
| Adresse physique exigée (Merchant/GBP) | STOP. bellabay.ca seule adresse publique; décision Samira, aucune adresse inventée. |
| Paiement / abonnement / Ads / app payante demandés | Refuser/fermer; fiches gratuites seulement; rien sans autorisation. |
| Flux généré par Shopify/app tierce | Identifier l'app et son coût; ne rien acheter; corriger via réglages existants ou code du site. |
| Produits non vendables (0 vert au 22 déc.) | Retrait du flux ou non-publication; ne pas resoumettre 258 affichés comme vendables. |
| Réexamen refusé / compte limité | Capturer la raison exacte, corriger la cause réelle, un seul réexamen après correction prouvée. |
| Échéance Pinterest déjà dépassée à l'ouverture | Corriger immédiatement quand même, documenter l'état réel (dépubliés ou non), aucune date de rétablissement annoncée. |

## 11. Prochaine action (unique, immédiate)
**Parent : ouvrir la session navigateur connectée avec Samira présente et exécuter §8 étapes 1–2 en lecture seule** (Pinterest diagnostics `image_link` + Merchant décomposition 176 → 97 = 79), déposer les preuves « avant » dans le dossier §9, puis présenter le point de décision §8.3 à Samira. Aucune correction/resoumission avant son « oui » nommé. Priorité temporelle : Pinterest, échéance rapportée **25 déc. 2026** — ne pas attendre cette date.

## 12. Ce que ce chantier ne fait pas
Pas de nouvelles épingles produits avant flux sain et produits verts. Pas de publicité Pinterest/Google. Pas de modification des avis. Pas de nouveau compte Pinterest/Merchant/GBP. Pas de téléversement des CSV locaux (§2 : inutilisables). Pas de promesse de ventes : un flux sain est une condition nécessaire, pas un revenu.
