# Bella Bay — Préparation corrections incohérences — 2026-12-27 14 h 01 EST

Mode préparation seulement. Aucun déploiement `main`. Aucun `index.html` touché.
Branche sûre : `structure-bella-bay-2026-12-27` (tête vérifiée avant écriture : `d260365dfa726d51dc6797e1c04938359d80aeca`).
Historique vérifié avant écriture : `main` = `26be3a620a5e1a8880a662acc3c5f5136d117685` (2026-12-27T17:01:25Z, github-actions[bot]).
Base officielle verrouillée citée : `560acc0167fbf8cf7451b80333c56dfc15ba98d2` (2026-11-15) — toujours présente dans l'historique, mais `main` a beaucoup avancé depuis ; ne jamais réécrire cette base, et re-vérifier l'historique juste avant tout déploiement futur.
Sauvegarde/test avant tout `index.html` : obligatoires, non faits ici car aucun fichier du site n'est modifié dans cette préparation.

---

## 1. Taxes affichées 0 $ contre TPS 5 % + TVQ 9,975 % après remise

### Constat vérifié dans le code (main 26be3a6)
`bella-commandes.js` :
- L33-L39 : commentaire « Bella Bay est présentement un petit fournisseur sans numéros de TPS ni de TVQ — AUCUNE TPS NI TVQ N'EST FACTURÉE… Remettre les taux officiels (TPS 5 % + TVQ 9,975 %) seulement quand Bella Bay détiendra des numéros de TPS/TVQ, avec l'autorisation de Bella. »
- L123-L125 : `cartTotal() = sous-total − rabais (aucune taxe facturée — petit fournisseur… les taux TPS/TVQ sont à 0)`
- L154-L162 :
```js
var tpsCents = Math.round(baseCents * 0);
var tvqCents = Math.round((baseCents + tpsCents) * 0);
var taxCents = tpsCents + tvqCents;
var totalCents = baseCents + taxCents;
```
  La base est déjà après remise BELLA (L143 : `baseCents = toCents(subtotalFloat - discountFloat)`).
- L480 : statut enregistré « Aucune TPS/TVQ facturée — petit fournisseur (taux à 0 en attendant l'inscription aux fichiers de TPS/TVQ) »
- L551-L556 et L610-L616 : l'affichage TPS/TVQ existe déjà, mais seulement si `order.taxe > 0` — donc jamais affiché avec les taux à 0.
Recherche code `Taxes` dans `index.html` : 0 résultat (l'affichage panier 0 $ vient donc d'un autre fichier/module, à localiser avant déploiement — ne pas deviner).

### Décision requise de Miraa AVANT tout diff (bloquant honnête)
Le 0 $ n'est pas un simple bug d'affichage : le code dit « petit fournisseur, pas de numéros ». Deux corrections opposées possibles, une seule est vraie :
- **Option A — Miraa a maintenant ses numéros TPS/TVQ et autorise la facturation** : appliquer le diff ci-dessous.
- **Option B — Toujours petit fournisseur sans numéros** : garder 0 $ au panier, et corriger à l'inverse toutes les mentions qui promettent TPS/TVQ (chercher dans `faq.html`, `cgv.html`, `llms.txt`, `bella-ia-kb.js`, `bella-budget.js` — fichiers où « TPS TVQ » apparaît) pour écrire honnêtement « aucune TPS/TVQ facturée pour le moment ».
Ne jamais facturer TPS/TVQ sans numéros ni autorisation : c'est écrit dans le code lui-même.

### Diff exact proposé (Option A seulement)
`bella-commandes.js` L159-L160 :
```diff
-        var tpsCents = Math.round(baseCents * 0);
-        var tvqCents = Math.round((baseCents + tpsCents) * 0);
+        var tpsCents = Math.round(baseCents * 0.05);
+        var tvqCents = Math.round((baseCents + tpsCents) * 0.09975);
```
Plus, dans le même commit futur : mettre à jour les commentaires L33-L39, L123-L125, L154-L158 et le statut L480 (retirer « petit fournisseur / taux à 0 », inscrire les numéros TPS/TVQ fournis par Miraa), et aligner `bella-budget.js` (« aucune TPS/TVQ facturée ») et l'affichage panier.
Exemple de contrôle : sous-total 100,00 $ − BELLA 10 % = base 90,00 $ ; TPS 5 % = 4,50 $ ; TVQ 9,975 % sur 94,50 $ = 9,43 $ ; total 103,93 $ (livraison gratuite 0 $).

### Tests requis avant déploiement
1. Panier test sans BELLA et avec BELLA : vérifier base après remise, TPS, TVQ (sur montant incluant TPS), total, au cent près.
2. Ventilation PayPal : `tax_total` = TPS+TVQ, total PayPal = total affiché.
3. Commande enregistrée : champs `tps`, `tvq`, `taxesApplicables`, statut correct.
4. Affichage panier + courriel/WhatsApp de commande : lignes TPS (5 %) et TVQ (9,975 %) visibles (L551+ / L610+).
5. Manuels PDF (exclus de BELLA) : base taxable correcte.
6. Preuve live après déploiement (skill vérification) : page panier réelle sur bellabay.ca, capture des lignes taxes, commit + heure notés. Jamais annoncer « en ligne » avant cette preuve.

---

## 2. Concours « prolongé » affiché contre tirage du 25 décembre passé

### Constat vérifié (main 26be3a6, le 2026-12-27)
`noel.html` affiche un tirage le **1er janvier 2027 à 21 h** :
- L7 : meta description « concours de 250 $ — tirage le 1er janvier 2027 à 21 h »
- L70 : commentaire « concours de Noël distinct, tirage 1er janv. 2027 à 21 h »
- L146 : image alt « concours 250 $ prolongé jusqu'au Nouvel An » + lien WhatsApp « avant le Nouvel An »
- L147-L150 : « 250 $ à gagner… tirage le 1er janvier 2027 à 21 h… Code BELLA : −10 % »
- L164 : « jusqu'au 1er janvier 2027 à 21 h; gagnant contacté par courriel et WhatsApp »
- L814 : même lien WhatsApp « avant le Nouvel An »
Recherches code : « tirage le 25 » = 0, « 25 décembre » + concours = 0 ; « 1er janvier 2027 » + concours = 12 fichiers (`cils.html`, `coffrets.html`, `ambassadrice.html`, `services.html`, `vetements.html`, `marketplace.html`, `panier.html`, `bella-ia-24.js`, `enfants.html`, `animaux.html`, `noel.html`, `bella-ia-kb.js`) ; « prolongé jusqu » = 14 fichiers (les mêmes + `academie.html`, `bb-everyday.html`, `beauty.html`).
Donc le site dit déjà « prolongé au 1er janvier » partout, alors que la date annoncée à l'origine (tirage 25 décembre 2026) est passée sans résultat publié trouvé dans le code.

### Décision requise de Miraa AVANT tout diff
- **Option A — Prolongation réelle et voulue** : garder le 1er janvier 2027, mais publier une phrase honnête expliquant la prolongation (ex. « Tirage reporté du 25 décembre au 1er janvier 2027 à 21 h — toutes les participations déjà reçues restent valides ») sur `noel.html` et les 11 autres fichiers, et vérifier que Bella IA (`bella-ia-24.js`, `bella-ia-kb.js`) dit la même date.
- **Option B — Pas de prolongation** : retirer/remplacer toutes les mentions « prolongé / 1er janvier 2027 » dans les 14 fichiers, publier le résultat du tirage du 25 décembre (gagnante, avec son accord), fermer les participations.
Ne pas laisser les deux dates coexister sans explication : c'est l'incohérence signalée.

### Diff exact proposé (Option A, exemple noel.html L147-L148)
```diff
-      concours de Noël — <strong>250&nbsp;$ à gagner : un service gratuit au choix et/ou des produits
-      Bella Bay</strong> — tirage le 1er janvier 2027 à 21 h.
+      concours de Noël — <strong>250&nbsp;$ à gagner : un service gratuit au choix et/ou des produits
+      Bella Bay</strong> — tirage reporté du 25 décembre 2026 au 1er janvier 2027 à 21 h ;
+      toutes les participations déjà reçues restent valides.
```
Même phrase à appliquer (adaptée) dans les 11 autres fichiers listés ci-dessus + réponses Bella IA.

### Tests requis avant déploiement
1. Recherche code après diff : « 25 décembre » et « 1er janvier » donnent une seule histoire cohérente partout.
2. Bella IA : poser « concours / tirage » et vérifier la date répondue.
3. Liens WhatsApp de participation : texte « avant le Nouvel An » cohérent avec la date retenue.
4. Preuve live : `noel.html` + une page catégorie (ex. `cils.html`) vérifiées en navigateur frais, commit + heure notés.

---

## 3. Mascara 17,99 $ (flux) contre 19,00 $ (accueil) — prix décidé : 19,00 $

### Constat vérifié (main 26be3a6)
- `produit/bb-mascara.html` : L62 `"price": "17.99"` (données structurées), L83 `17,99 $ CAD`, L89 bouton « Ajouter au panier — 17,99 $ CAD ».
- `feed/google-shopping-feed.csv` L9 : `bb-mascara,…,17.99 CAD,out_of_stock,…`
- « 17.99 » apparaît aussi dans : `feed/pinterest-catalogue-254.csv`, `feed/meta-catalogue-bella-bay.csv`, `feed/catalogue-whatsapp-bella-bay.csv`, `feeds/chatgpt-feed.jsonl`, `feeds/meta-catalog-feed.csv`, `feeds/google-shopping-feed.csv`, `academie-en.html` (mascara $17.99 dans la liste Kit 6) — à vérifier ligne par ligne, certains 17.99 peuvent concerner d'autres produits (`produit/bb-ext-weft-straight-20.html`, `produit/bb-ext-weft-body-wave-20.html` : ne pas toucher sans vérifier).
- Prix accueil 19,00 $ : non retrouvé tel quel par recherche code (« Mascara Bella Bay » + « 19,00 » = 0 ; « 19.00 CAD » + mascara = 0). L'accueil affiche donc probablement 19 $ sous un autre format ou via données dynamiques — à localiser dans `index.html`/données produits avant déploiement, sans toucher `index.html` sans sauvegarde/test/historique.

### Diff exact proposé (aligner tout sur 19,00 $ décidé)
`produit/bb-mascara.html` :
```diff
-    "price": "17.99",
+    "price": "19.00",
-  <p class="bb-prix">17,99 $ CAD</p>
+  <p class="bb-prix">19,00 $ CAD</p>
-  <a class="bb-btn" href="https://bellabay.ca#ajouter-bb-mascara">Ajouter au panier — 17,99 $ CAD</a>
+  <a class="bb-btn" href="https://bellabay.ca#ajouter-bb-mascara">Ajouter au panier — 19,00 $ CAD</a>
```
Flux (ligne `bb-mascara` seulement, dans chaque fichier) : `17.99 CAD` → `19.00 CAD` dans `feed/google-shopping-feed.csv`, `feeds/google-shopping-feed.csv`, `feed/meta-catalogue-bella-bay.csv`, `feeds/meta-catalog-feed.csv`, `feed/pinterest-catalogue-254.csv`, `feed/catalogue-whatsapp-bella-bay.csv`, `feeds/chatgpt-feed.jsonl`. Vérifier aussi le prix panier réel du produit `bb-mascara` dans les données de la boutique (le prix encaissé doit être 19,00 $, pas seulement l'affichage) et `academie-en.html` Kit 6 (mascara $17.99 → $19.00, et recalculer le sous-total du kit affiché).

### Tests requis avant déploiement
1. Fiche produit live : prix affiché, bouton panier et données structurées = 19,00 $.
2. Ajout panier réel : ligne mascara = 19,00 $, total cohérent, BELLA −10 % calculé sur 19,00 $.
3. Chaque flux : ligne `bb-mascara` = 19.00 CAD, aucun autre produit modifié (diff limité à cette ligne par fichier).
4. Recherche code après diff : plus aucun `17.99` rattaché au mascara.
5. Preuve live navigateur frais : accueil + fiche produit, même prix des deux côtés, commit + heure notés.

---

## Ordre de déploiement futur (quand Miraa aura tranché 1 et 2)
1. Re-vérifier historique GitHub + sauvegarde avant tout `index.html`.
2. Un diff à la fois sur branche, test local, puis `main`, attendre le build GitHub Pages.
3. Vérification live en navigateur frais selon le skill `bella_bay_site_deploy_verification` ; annoncer seulement ce qui est vu en ligne, avec URL + commit + heure.
