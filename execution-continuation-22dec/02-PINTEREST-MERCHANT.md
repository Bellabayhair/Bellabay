# Chantier 2 — Pinterest + Google Merchant Center : procédure exacte session navigateur parent
**Bella Bay / Samira Chamoun — continuation 22 décembre 2026**
**Statut de ce document : préparation seulement.** Aucun connecteur Merchant Center / Pinterest / Google Business Profile n'est disponible (rapport précédent `OUTILS-GITHUB-GOOGLE-EXECUTION-22DEC.md`). Le sous-agent générique n'a pas de navigateur en direct : **toutes les étapes ci-dessous sont à exécuter par l'agent parent en session navigateur connectée, Samira saisissant elle-même ses identifiants et codes.** Rien ici n'a été vérifié dans les comptes réels.

---

## 0. Faits de départ (rapportés, à re-vérifier dans les comptes)

| Élément | État rapporté | Source locale |
|---|---|---|
| Pinterest `image_link` | À corriger en PNG/JPEG réels, échéance **rapportée 25 déc. 2026**; sinon certains produits cesseront d'être publiés. Dates contradictoires dans les dossiers (22, 23 et 25 déc.) → **agir comme si l'échéance la plus tôt possible, dès la session du 22 déc.; ne pas attendre le 25.** | Mémoire 22 déc.; `MISSION-22DEC-AUDIT-254-200.md` |
| Pinterest, correction partielle | Commit du 14 déc. (`f5965eb`) : JPEG forcé (`format=pjpg`) pour **4 images Shopify servies en AVIF** seulement. Le reste du flux n'est **pas démontré corrigé**. Domaine bellabay.ca revendiqué dans Pinterest : non vérifié. | `BELLABAY-CA-GITHUB-MISE-A-JOUR.md` |
| Google Merchant Center CA | **176 → 97 articles le 17 déc. 2026** (−79, −44 %). Cause inconnue : à diagnostiquer dans le compte, pas à deviner. | Mémoire 22 déc. |
| Site | bellabay.ca affiche 258 produits (audit 14 déc.) mais **0 produit vert prêt à vendre, 0 $ ventes, 0 paiement bout en bout testé** au 22 déc. Affiché ≠ vendable. | Mémoire 22 déc. |
| Google Business Profile | Google affichait **déjà** http://bellabay.ca/ sur le profil Bella Bay le 15 déc. au soir : **ne pas « ajouter » le site, ne pas créer de doublon.** | Mémoire 22 déc. (correction) |

## 1. Garde-fous non négociables (toute la session)

1. **Aucune publication sensible, aucun paiement, aucun abonnement, aucune publicité payante, aucun contrat, aucun changement bancaire/administratif sans autorisation explicite de Samira** (réaffirmé 22 déc.). Lire/diagnostiquer/exporter = libre. Corriger un flux existant = seulement après son « oui » nommé pour ce flux. Activer Shopping ads / Performance Max / Pinterest Ads, ajouter un moyen de paiement, accepter des conditions nouvelles = **STOP, demander**.
2. **bellabay.ca est la seule adresse publique.** Ne jamais saisir d'adresse physique (domicile, entrepôt, adresse inventée) dans Merchant Center, Pinterest ou GBP. Si un champ d'adresse est obligatoire et bloque : **STOP**, capturer l'écran, remonter à Samira — ne pas inventer. (Merchant Center demande parfois une adresse d'entreprise pour la vérification : c'est une décision Samira, pas un contournement.)
3. **Modèle avis intouché.** Ne pas modifier, solliciter, filtrer, répondre en masse ni reconfigurer les avis Google/Pinterest. Ne pas toucher à l'affichage 5,0/5 du site dans ce chantier.
4. **Vérité produit.** Ne soumettre/garder publiés que des produits avec page réelle sur bellabay.ca, prix et disponibilité exacts, image réelle autorisée, livraison/retours réels, paiement fonctionnel. Un produit non vert (fournisseur non confirmé, droits photo absents, caisse non testée) se **retire du flux ou passe en non publié**, il ne se « maquille » pas. Ne jamais présenter une image IA comme photo réelle; mockup seulement si droits écrits + produit exact.
5. **Identifiants** : Samira saisit mot de passe, 2FA et codes elle-même dans le navigateur. Jamais en clavardage, jamais dans un fichier, jamais dans une capture partagée. Masquer courriels personnels, ID de compte partiels et codes dans les preuves si diffusion externe; les garder lisibles seulement dans le dossier interne.
6. **Un seul compte à la fois, une seule modification à la fois**, preuve avant/après à chaque étape (§7). Si l'écran réel diffère des libellés ci-dessous (FR/EN, Merchant Center « Next » vs classique), suivre l'écran réel et noter le libellé exact vu.

---

## 2. Vérification des fichiers locaux de flux (faite le 22 déc. par le sous-agent)

| Fichier local | Contenu vérifié | Verdict |
|---|---|---|
| `~/workspace/bella-bay/flux-produits-plateformes-21dec.csv` | 6 lignes (affiche 12×16, 18×24; tasse 11/15/20 oz; tote), colonnes `id,title,description,link,image_link,availability,price,brand,condition,shipping,returns` | **INUTILISABLE tel quel** : `link` vide 6/6, `image_link` vide 6/6, prix USD (affiche 37,99/44,99 USD, anciens prix contre 29,99/34,99 rapportés ensuite), `availability=preorder`, aucun GTIN/MPN. Ne pas téléverser. À ne remplir qu'après publication réelle des fiches + images réelles hébergées. |
| `~/workspace/bella-bay/CATALOGUE-BELLA-BAY.csv` | 12 lignes (formations/manuels), colonnes `code,nom,categorie,prix_CAD,disponibilite,description,lien,contact` | Pas un flux Merchant/Pinterest : aucune image, disponibilités « à confirmer », prix à vérifier. Ne pas soumettre. |
| `~/workspace/bella-bay/bb-everyday/CATALOGUE-BB-EVERYDAY-200.csv` | 200 concepts, colonne `visuel` = « à produire », statuts brouillon/non publié | Catalogue concept seulement, 0 prêt à vendre. Ne pas soumettre. |
| Flux du site bellabay.ca (celui que Pinterest/Merchant lisent réellement) | **Non présent en local** dans `~/workspace/bella-bay/site/` (aucun XML/CSV de flux; seulement des pages HTML). Le flux vivant est généré côté site/Shopify — son URL exacte doit être **lue dans les comptes** (Pinterest : source de données; Merchant : source de données/flux), pas devinée. | À identifier en session (§3.2, §4.2). Toute correction se fait **à la source du flux** (site/Shopify/GitHub), pas en éditant un CSV local déconnecté. |

**Conclusion locale : il n'existe aucun fichier local prêt à téléverser.** Le travail réel = (a) identifier l'URL de flux vivante dans chaque compte, (b) corriger les `image_link` à la source, (c) re-déclencher l'ingestion, (d) prouver le résultat dans les diagnostics.

---

## 3. Pinterest — procédure session navigateur

### 3.1 Compte et accès
- Compte : **Pinterest Business de Bella Bay** (compte existant, flux déjà signalé). Samira se connecte elle-même; vérifier qu'on est bien sur le compte entreprise Bella Bay (nom, avatar, domaine) et non un compte personnel. Capturer l'en-tête du profil (preuve « avant » n° P0).
- Si le compte n'est pas Business ou si bellabay.ca n'est pas revendiqué : noter, capturer, **ne pas convertir/revendiquer sans le « oui » de Samira** (la revendication exige un code/meta sur le site = modification site).
- Ne pas créer de nouveau compte, ne pas activer Pinterest Ads, ne pas ajouter de paiement.

### 3.2 Écrans à ouvrir, dans l'ordre (libellés FR/EN selon l'interface)
1. **Business Hub / Centre d'affaires** (menu profil ou `business.pinterest.com`) → **Catalogues / Catalogs**.
2. **Sources de données / Data sources** : lister chaque flux : nom, URL source exacte, format (XML/CSV/TSV), fréquence de mise à jour, dernière ingestion (date/heure), statut, nombre d'articles ingérés / rejetés.
3. **Diagnostics / Issues** du catalogue : ouvrir chaque catégorie d'erreur, en particulier tout ce qui touche `image_link` (format non pris en charge, image inaccessible, AVIF/WebP, URL invalide, image trop petite).
4. **Groupes de produits / Product groups** et **Épingles produits / Product Pins** : combien d'épingles produits publiées, combien en erreur.
5. **Paramètres / Settings → Revendiquer / Claim** : statut du domaine bellabay.ca (revendiqué oui/non, date). Lecture seulement.
6. **Analytics** (lecture seulement, si accessible) : impressions/clics sortants des épingles produits — pour la preuve avant/après, pas pour décider d'une pub.

### 3.3 Preuves « avant » Pinterest (avant toute correction)
- Capture datée de chaque écran §3.2 (2, 3, 4, 5) avec l'URL visible.
- Export/téléchargement du rapport d'erreurs si offert (CSV) → sauvegarder tel quel, nom : `pinterest-avant-2026-12-22-erreurs.csv`.
- Noter par écrit : URL de flux exacte, date de dernière ingestion, articles ingérés/rejetés, nombre d'erreurs `image_link` et exemples d'ID produits touchés (au moins 10 ID, ou tous si < 10).
- Échantillon de contrôle : ouvrir 5 `image_link` fautifs + les 4 images corrigées le 14 déc. (`format=pjpg`) et noter pour chacun : code HTTP, type de contenu réel, format réel (voir §5).

### 3.4 Correction `image_link` (à la source, pas dans Pinterest)
Pinterest ne corrige pas le flux : il le relit. La correction se fait là où le flux est généré (site bellabay.ca / Shopify / code du flux via GitHub), avec autorisation Samira pour la publication.
Pour **chaque** article du flux, `image_link` (et `additional_image_link` si présent) doit satisfaire §5. En pratique, les causes connues ici :
- **AVIF/WebP servi par Shopify/CDN** → forcer JPEG/PNG réel (ex. paramètre `format=pjpg` déjà utilisé le 14 déc. pour 4 images : **étendre à toutes les images du flux**, pas seulement 4), ou héberger une copie JPEG/PNG réelle sur un domaine stable.
- **URL sans extension ou extension trompeuse** (.jpg qui sert de l'AVIF) → corriger le format réel, pas seulement le nom.
- **Image inaccessible** (403/404, robots, hotlink bloqué, URL expirée/signée) → URL publique stable, sans signature, sans connexion requise.
- **Image trop petite / texte promotionnel / filigrane / logo dominant / produit différent de la fiche** → remplacer par l'image réelle autorisée du produit exact, ou retirer l'article du flux.
Après correction à la source : vérifier le flux régénéré (télécharger le fichier de flux, contrôler 100 % des `image_link` selon §5, compter les articles), **puis** dans Pinterest : Sources de données → flux concerné → **Mettre à jour maintenant / Update now** (ou attendre l'ingestion planifiée si le bouton n'existe pas; noter l'heure prévue). Ne pas supprimer/recréer le flux sans autorisation : cela peut casser les épingles produits existantes.

### 3.5 Champs à contrôler en même temps que `image_link` (même passage, lecture + correction à la source si Samira autorise)
`id` (stable, unique, jamais réutilisé pour un autre produit) · `title` (exact, sans promo « -50 % ») · `description` (vraie, FR pour le CA francophone si le flux vise le Québec) · `link` (fiche exacte sur **bellabay.ca**, https, 200, pas la page d'accueil, pas de redirection vers un autre domaine) · `price` + devise (**CAD si la fiche est en CAD**; prix flux = prix fiche, taxes selon la règle du canal) · `availability` (`in stock` seulement si réellement commandable; sinon `out of stock`/`preorder` honnête avec date si exigée) · `brand` · `condition` · `google_product_category` / catégorie Pinterest · `shipping` et `returns` identiques au site · GTIN fabricant réel ou MPN exact, sinon identifiant absent assumé (jamais de GTIN inventé).
Tout article qui échoue à « page réelle + prix exact + image réelle autorisée + paiement fonctionnel » : **retirer du flux** plutôt que laisser publier. Mieux vaut 20 articles vrais que 258 affichés non vendables.

### 3.6 Preuves « après » Pinterest
- Capture du flux après ingestion : date/heure d'ingestion, articles ingérés/rejetés, erreurs `image_link` = cible **0**.
- Rapport d'erreurs exporté après → `pinterest-apres-AAAA-MM-JJ-erreurs.csv`; comparer avant/après ligne par ligne (erreurs disparues, erreurs nouvelles, articles perdus/gagnés et pourquoi).
- Contrôle visuel : ouvrir 5 épingles produits publiées, cliquer jusqu'à la fiche bellabay.ca, vérifier image/prix/disponibilité identiques.
- Si l'ingestion prend des heures : noter « correction soumise le JJ à HH:MM, résultat en attente », **ne pas annoncer « corrigé »** avant le diagnostic à 0 erreur `image_link`.

---

## 4. Google Merchant Center — procédure session navigateur

### 4.1 Compte et accès
- Compte : **Google Merchant Center existant de Bella Bay** (ne pas en créer un deuxième). Samira se connecte elle-même avec le compte Google qui détient le Merchant Center; vérifier le nom d'entreprise affiché et le domaine **bellabay.ca** vérifié/revendiqué. Capturer l'écran d'accueil (preuve « avant » n° M0) : nom, pays principal, alertes de compte.
- Si plusieurs comptes Merchant existent : lister les ID/noms, identifier lequel sert bellabay.ca, ne rien fusionner/supprimer sans Samira.
- Ne pas activer de campagne Shopping/Performance Max, ne pas lier de compte Google Ads payant, ne pas ajouter de paiement. Les **fiches gratuites (free listings)** suffisent pour ce chantier.

### 4.2 Écrans à ouvrir, dans l'ordre
1. **Accueil / Overview** : alertes, problèmes de compte, statut des fiches gratuites.
2. **Produits / Products → Tous les produits / All products** : nombre total, filtres par pays (Canada), langue, statut (approuvé / approuvé limité / refusé / en attente). Relever le compteur CA du jour et le comparer au 97 du 17 déc.
3. **Produits → Diagnostic / Needs attention (Diagnostics)** : c'est l'écran central. Exporter ou capturer **chaque problème** avec son nombre d'articles touchés (voir §4.3).
4. **Paramètres / Settings → Sources de données / Data sources** (ou **Flux / Feeds** selon l'interface) : chaque source : nom, type (flux planifié, téléversement, API, Shopify/Google app, exploration du site), URL exacte, pays/langue cible, dernière récupération, articles récupérés, erreurs de récupération.
5. **Paramètres → Informations sur l'entreprise / Business info** : nom, site bellabay.ca, coordonnées de contact publiques. **Lecture d'abord**; toute adresse physique demandée = STOP Samira (§1.2). Ne pas inventer.
6. **Paramètres → Livraison et retours / Shipping and returns** : services de livraison Canada (délais, frais, zones), politique de retours (délai, frais, URL de la page retours). Comparer mot pour mot avec bellabay.ca.
7. **Paramètres → Taxes** (si présent pour le CA) : réglage taxes Canada cohérent avec la caisse; ne pas changer sans Samira (impact fiscal).
8. **Croissance / Growth → Gérer les programmes / Manage programs** : vérifier que **Fiches gratuites** est actif pour le Canada; ne pas activer de programme payant.
9. **Google Business Profile** (séparé, seulement si le temps le permet) : vérifier en lecture que le site affiché est bien bellabay.ca (déjà rapporté le 15 déc.), **ne rien modifier, ne pas toucher aux avis** (§1.3).

### 4.3 Diagnostic de la chute 176 → 97 (méthode, pas d'hypothèse)
Objectif : expliquer les −79 articles CA du 17 déc. avec les données du compte. Procéder ainsi :
1. **Exporter les diagnostics complets** (bouton de téléchargement du rapport produits/diagnostics si offert) → `merchant-avant-2026-12-22-diagnostics.csv`. À défaut, capturer chaque problème + compteur.
2. **Classer chaque problème** par famille et nombre d'articles : (a) image (`image_link` inaccessible, format, trop petite, texte promo), (b) prix/disponibilité différents de la fiche (incohérence détectée par Google), (c) livraison/retours manquants ou incohérents, (d) identifiants (GTIN/MPN/marques), (e) attributs manquants (catégorie, couleur, taille, genre, âge), (f) page de destination (404, redirection, robots, paiement absent, politique), (g) expiration (articles non rafraîchis depuis ~30 jours), (h) refus politique (produits restreints, allégations, site insuffisant), (i) erreur de récupération du flux (URL morte, format cassé, articles disparus du fichier source).
3. **Croiser avec l'historique** : date de dernière récupération réussie du flux avant/après le 17 déc.; le fichier source contenait-il encore ~176 articles CA ou déjà ~97 ? Si le flux source a perdu des articles, la chute est en amont (site/Shopify), pas chez Google. Si le flux contient toujours ~176 mais que 79 sont refusés/expirés, les diagnostics donnent la raison article par article.
4. **Échantillonner** : pour chaque famille, ouvrir 3 articles touchés, noter ID, titre, lien, erreur exacte affichée, et vérifier la fiche bellabay.ca correspondante (prix, image, disponibilité, livraison, retours, bouton d'achat).
5. **Conclusion chiffrée obligatoire** : « 176 → 97 = X expirés + Y refusés image + Z prix + … » avec somme = 79 (ou écart expliqué). Tant que cette décomposition n'existe pas, le diagnostic n'est pas terminé et on ne « corrige » pas au hasard.

### 4.4 Corrections Merchant (après diagnostic + autorisation Samira pour publier)
- **À la source du flux** (même flux que Pinterest si partagé, sinon flux Merchant dédié) : appliquer §5 à tous les `image_link`/`additional_image_link`; aligner `price` (CAD, hors taxes pour le Canada selon la règle Merchant), `availability`, `link` (fiche exacte bellabay.ca), `shipping`, `returns`, identifiants réels seulement.
- **Dans Merchant Center** : corriger livraison/retours pour refléter exactement le site; vérifier les fiches gratuites CA actives; relancer la récupération du flux (**Récupérer maintenant / Fetch now**) après correction à la source; demander un **réexamen / Request review** seulement pour les refus corrigés et seulement si Samira autorise (un réexamen sur des fiches encore fausses peut aggraver le statut du compte).
- **Retirer plutôt que maquiller** : tout produit sans page/paiement/image réelle sort du flux CA. Le compteur peut baisser encore : c'est acceptable si chaque article restant est vrai. Ne jamais gonfler le compteur avec des produits non vendables.
- Ne pas créer de nouveau flux concurrent sans raison documentée; ne pas supprimer l'ancien flux avant que le nouveau soit ingéré et prouvé (perte d'historique et d'approbations).

### 4.5 Preuves « après » Merchant
- Compteurs CA avant/après : total, approuvés, limités, refusés, en attente, par pays/langue.
- Diagnostics exportés après → `merchant-apres-AAAA-MM-JJ-diagnostics.csv`; décomposition des erreurs restantes par famille.
- Capture de la source de données : dernière récupération réussie (date/heure), articles récupérés.
- Contrôle visuel : 5 fiches gratuites CA ouvertes depuis Merchant (ou recherche Google Shopping) jusqu'à la fiche bellabay.ca, prix/image/disponibilité identiques.
- Délais Google hors de notre contrôle : noter « soumis le JJ à HH:MM, réexamen en attente » sans promettre de date de rétablissement.

---

## 5. Norme `image_link` — « PNG/JPEG réel » (critère d'acceptation, 100 % des articles)

Une URL d'image n'est acceptée que si **toutes** ces conditions sont vraies, vérifiées sur l'URL réelle (pas sur le nom de fichier) :
1. `https://` publique, accessible sans connexion, sans signature/expiration, sans redirection vers une page HTML.
2. Réponse **HTTP 200** et en-tête `Content-Type: image/jpeg` ou `image/png`.
3. **Format réel** JPEG ou PNG (signature du fichier), pas AVIF, pas WebP, pas SVG, pas GIF animé — même si l'URL se termine par `.jpg`. Le paramètre Shopify `format=pjpg` n'est valide que si le contenu servi est effectivement du JPEG.
4. Dimensions suffisantes : minimum 500×500 px, viser 1000×1000 à 1500×1500; produit net, centré, fond propre.
5. Image du **produit exact** vendu sur la fiche (variante/couleur correcte), droits d'utilisation prouvés (photo Bella Bay, mockup fournisseur autorisé par écrit, ou visuel original). Aucune image IA présentée comme photo réelle.
6. Aucun texte promotionnel (« -50 % », « livraison gratuite »), aucun filigrane, aucun logo dominant, aucune bordure publicitaire.
7. URL stable dans le temps (pas de CDN temporaire, pas de lien d'aperçu Netlify/Drive, pas d'URL signée). Hébergement sur bellabay.ca ou CDN de la boutique de préférence.
8. Même norme pour `additional_image_link`; en cas de doute sur une image, retirer l'article plutôt que risquer un refus de compte.

**Contrôle de masse avant resoumission** : télécharger le fichier de flux régénéré, extraire tous les `image_link`, vérifier chaque URL (statut, type, format réel, dimensions), produire la liste des échecs. Resoumettre seulement à **0 échec**. Conserver le fichier de flux soumis + le rapport de contrôle comme preuve.

## 6. Ordre d'exécution recommandé (une session, Samira présente pour les connexions et les « oui »)

1. **Lecture Pinterest** (§3.1–3.3) — preuves avant, erreurs `image_link` comptées. *(Aucune autorisation spéciale : lecture.)*
2. **Lecture Merchant** (§4.1–4.3) — preuves avant, décomposition 176 → 97. *(Lecture.)*
3. **Point de décision Samira** : présenter (a) l'URL de flux réelle et où elle se corrige, (b) le nombre d'images à corriger, (c) les produits à retirer faute de vérité, (d) toute demande d'adresse physique ou de condition nouvelle. Obtenir un « oui » nommé pour : correction à la source + resoumission Pinterest + resoumission Merchant. Sans ce oui, s'arrêter après le diagnostic et livrer le rapport.
4. **Correction à la source** (§3.4, §4.4, §5) + contrôle de masse à 0 échec.
5. **Resoumission Pinterest** (mise à jour du flux) puis **Merchant** (récupération du flux), dans cet ordre (échéance Pinterest d'abord).
6. **Preuves après** (§3.6, §4.5), comparaison avant/après chiffrée, rapport à Samira : corrigé / en attente d'ingestion / bloqué + raison exacte.
7. **GBP** : lecture de confirmation seulement (§4.2.9), aucune modification, avis intouchés.

## 7. Preuves avant/après — dossier à constituer
Emplacement proposé : `~/workspace/bella-bay/execution-continuation-22dec/preuves-pinterest-merchant/`
- `pinterest-avant-2026-12-22-*.png` + `pinterest-avant-2026-12-22-erreurs.csv`
- `merchant-avant-2026-12-22-*.png` + `merchant-avant-2026-12-22-diagnostics.csv`
- `flux-soumis-AAAA-MM-JJ.*` (fichier exact resoumis) + `controle-image-link-AAAA-MM-JJ.csv` (0 échec)
- `pinterest-apres-AAAA-MM-JJ-*`, `merchant-apres-AAAA-MM-JJ-*`
- `RAPPORT-SESSION.md` : date/heure (America/Toronto), comptes ouverts (sans identifiants), écrans vus, compteurs avant/après, décomposition 176 → 97, décisions Samira mot pour mot, ce qui reste en attente et pourquoi.
Chaque capture : URL visible, date/heure notée, aucun mot de passe/code visible. « Fait » = preuve dans ce dossier; sinon « en attente » ou « bloqué », jamais « corrigé » sur parole.

## 8. Blocages prévisibles et conduite à tenir
| Blocage | Conduite |
|---|---|
| Connexion impossible / 2FA / compte introuvable | Samira saisit elle-même; si échec, capturer le message exact, ne pas créer de nouveau compte, remonter. |
| Adresse physique exigée (Merchant/GBP) | STOP. bellabay.ca seule adresse publique; décision Samira, aucune adresse inventée. |
| Demande de paiement / abonnement / Ads | Refuser/fermer l'écran; fiches gratuites seulement; aucune activation sans autorisation. |
| Flux généré par Shopify/app tierce payante | Identifier l'app et son coût; ne rien acheter; corriger via les réglages existants ou le code du site. |
| Produits du flux non vendables (0 vert au 22 déc.) | Les retirer du flux ou les laisser non publiés; ne pas resoumettre 258 affichés comme s'ils étaient vendables. |
| Réexamen refusé / compte limité | Capturer la raison exacte, corriger la cause réelle, un seul réexamen après correction prouvée; ne pas multiplier les demandes. |
| Échéance Pinterest déjà dépassée à l'ouverture | Corriger quand même immédiatement, documenter l'état réel (produits dépubliés ou non), ne pas annoncer de date de rétablissement. |

## 9. Ce que ce chantier ne fait pas
Pas de nouvelles épingles produits avant flux sain et produits verts. Pas de publicité Pinterest/Google. Pas de modification des avis. Pas de nouveau compte Merchant/Pinterest/GBP. Pas de téléversement des CSV locaux (§2 : inutilisables). Pas de promesse de ventes : un flux sain est une condition nécessaire, pas un revenu.
