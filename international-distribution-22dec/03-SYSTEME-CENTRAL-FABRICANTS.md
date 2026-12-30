# Bella Bay International Distribution — Partie 3
## Système central, dossier universel fournisseur et fabricants à la demande

**Date :** 22 décembre 2026  
**Entreprise :** Bella Bay — Samira Chamoun  
**Adresse publique unique :** bellabay.ca  
**Périmètre :** catalogue central, fournisseurs/fabricants sans stock, flux commandes-retours-taxes, activation par vagues, KPI et portes d'autorisation.

---

## 0. État de départ vérifié et règles dures

### État au 22 décembre 2026

- **Produit physique vert prêt à vendre : 0.**
- **Ventes confirmées : 0 $. Commissions reçues : 0 $.**
- **Aucun paiement de bout en bout physique n'est prouvé.**
- Le produit numérique **V18 sur Payhip est publié** selon l'état transmis pour ce dossier; il ne prouve ni un produit physique, ni une capacité d'expédition, ni une conformité cosmétique/enfant.
- **Fourthwall : produits cachés**, versements non réglés; aucun produit Fourthwall ne doit être présenté comme actif tant que le compte, le paiement et la fiche ne sont pas revérifiés.
- Plusieurs pistes fournisseurs existent, mais aucune ne coche encore toutes les cases : autorisation écrite de revente, prix livré CAD, encaissement/expédition, photos réelles avec droits, conformité Canada, étiquetage FR/EN, retours et marge nette.

### Règles non négociables

1. **Aucun stock acheté à l'avance.**
2. **Aucun abonnement, frais initial, publicité payante, contrat, soumission, commande d'échantillon payante ou engagement** sans autorisation explicite de Samira pour cette dépense ou cet engagement précis.
3. **Conformité Canada d'abord, puis conformité de chaque pays de destination, avant toute vente.** Un produit conforme aux États-Unis ou dans l'UE n'est pas automatiquement conforme au Canada, et l'inverse est aussi vrai.
4. **L'IA conçoit, rédige et organise; elle ne fabrique pas et ne certifie pas.** Tout produit physique exige une fabrication réelle, un échantillon ou une première unité réelle inspectée, des tests adaptés à sa catégorie, des photos de l'objet réel et une fiche fondée sur ces preuves.
5. Aucune fiche ne promet une caractéristique, un délai, un certificat, un ingrédient, une matière, une taille ou un résultat qui n'est pas documenté.
6. Aucune adresse physique inventée : l'adresse publique est **bellabay.ca**. Si un formulaire exige légalement une adresse d'entreprise, le dossier s'arrête à la porte d'autorisation de Samira; on ne remplit pas avec une adresse fictive.
7. Le premier dollar n'est « prouvé » que lorsque le montant net disponible est d'au moins **1,00 $ CAD après frais et taxes à remettre**, le produit est livré et la réconciliation affiche un écart de **0,00 $**.

---

## 1. Système central : un catalogue unique vers toutes les plateformes

### 1.1 Principe

**Une seule source de vérité.** bellabay.ca et toutes les plateformes (marketplaces, réseaux sociaux, Google, Pinterest, Payhip, Fourthwall, boutiques partenaires) sont des **sorties** du catalogue central, jamais des catalogues indépendants modifiés à la main.

```text
Conception IA + preuves fournisseur/fabricant
                    ↓
        CATALOGUE CENTRAL BELLA BAY
   (produit, variantes, prix, conformité, médias,
    fournisseur, expédition, retours, taxes, statut)
                    ↓  filtres par canal et par pays
 ┌──────────┬──────────┬──────────┬──────────┬──────────┐
 bellabay.ca  Google   Pinterest  Meta/IG   Marketplaces
 Payhip (numérique)   Fourthwall (si réactivé)   Affiliés
                    ↓
        Commandes → routage fournisseur → suivi
                    ↓
        Retours / remboursements / réconciliation
```

Si une information change (prix, délai, INCI, photo, disponibilité), elle change **une fois** dans le catalogue central, puis se propage. Toute modification faite seulement sur une plateforme est interdite : elle crée des prix et des promesses contradictoires.

### 1.2 Identifiants permanents

Chaque produit reçoit, dès sa création en brouillon :

| Champ | Règle |
|---|---|
| **SKU Bella Bay** | Permanent, jamais réutilisé. Format : `BB-[catégorie]-[numéro]-[variante]`, ex. `BB-COS-0001-60ML`. |
| **GTIN / UPC / EAN** | Celui du fabricant si le produit est revendu tel quel; un GTIN propre à Bella Bay seulement si Bella Bay est la marque responsable et si l'attribution est légitime et documentée. Jamais de GTIN inventé, emprunté ou acheté à un revendeur non autorisé. |
| **SKU fournisseur** | Copié exactement depuis le document du fournisseur. |
| **ID par canal** | ID bellabay.ca, Google, Pinterest, Meta, marketplace, etc., reliés au SKU Bella Bay. |
| **Version de fiche** | `v1`, `v2`… avec date et motif. Toute modification d'INCI, de matière, de fabricant ou d'usine crée une nouvelle version et repasse par la porte conformité. |

### 1.3 Champs obligatoires du catalogue central

Aucun produit ne peut passer au statut « prêt » si un champ obligatoire est vide.

**A. Identité et contenu**
- Nom FR et EN, description FR et EN (faits vérifiés seulement), catégorie, public visé, âge visé si applicable.
- Variantes : teinte, taille, format, quantité; chaque variante a son SKU.
- Contenu exact du colis (ce qui est inclus, ce qui ne l'est pas), poids et dimensions réels de l'objet et du colis.

**B. Preuves et médias**
- Photos **réelles** du produit fini (face, dos/étiquette, détail, échelle, emballage), source et droits d'utilisation écrits.
- Vidéo réelle si une démonstration est promise.
- Échantillon/première unité inspectée : date, photos, défauts constatés, décision.
- Documents : INCI ou composition, certificats, rapports de test, fiches de sécurité, avec émetteur et date.

**C. Fournisseur et fabrication**
- Fournisseur/fabricant, pays de fabrication, modèle : impression à la demande, marque privée à l'unité, dropshipping de marque tierce, affiliation.
- MOQ réel (y compris MOQ caché : logo, emballage, étiquette bilingue, fulfillment), délai de production, délai d'expédition par pays.
- Qui encaisse, qui expédie, qui gère le service client, qui paie les retours.

**D. Prix et marge**
- Coût produit, personnalisation, emballage, expédition par zone, frais de plateforme, frais de paiement, provision retours, taxes.
- Prix de vente par pays et devise, marge nette en $ et en %, prix barré seulement s'il est réel et documenté.

**E. Conformité par pays**
- Statut par pays : autorisé / interdit / en attente, avec la preuve qui le fonde.
- Étiquette FR/EN pour le Canada (voir §2.7), avertissements, âge, mode d'emploi.
- Restrictions d'expédition (aérosols, liquides, piles, parfums, produits inflammables).

**F. Logistique et après-vente**
- Transporteur, suivi, délais annoncés (fourchette prudente, jamais le meilleur cas).
- Politique de retour applicable à ce produit précis, adresse de retour réelle du fournisseur, délai de remboursement.
- Procédure défaut, casse, colis perdu, rappel produit.

**G. Statut et historique**
- Statut R/A/V (voir §1.4), responsable, date du dernier contrôle, journal des changements, lien vers le dossier fournisseur (§2).

### 1.4 Statuts de produit : rouge / ambre / vert

| Statut | Signification | Publication |
|---|---|---|
| 🔴 **Rouge — brouillon** | Idée, concept IA, piste fournisseur, preuves incomplètes. | Jamais publié, jamais vendu. |
| 🟠 **Ambre — en validation** | Fournisseur identifié, dossier en cours, échantillon ou documents en attente. | Fiche interne seulement; peut être montrée à Samira, pas aux clientes. |
| 🟢 **Vert — prêt à vendre** | Toutes les portes du §7 franchies pour ce produit, ce fournisseur et ces pays précis. | Publiable sur les canaux autorisés pour ce produit. |

Le statut vert est **par produit, par variante, par fournisseur et par pays**. Changer de fournisseur, d'usine, de formule ou de pays de destination fait retomber le produit en ambre jusqu'à revalidation.

### 1.5 Règles de diffusion vers les plateformes

1. **Filtre par canal :** chaque canal ne reçoit que les produits verts dont le fournisseur autorise ce canal par écrit. Exemple déjà connu : Aosom = bellabay.ca seulement tant que la contradiction courriel/blogue n'est pas tranchée; aucune marketplace.
2. **Filtre par pays :** un produit vert pour le Canada n'est diffusé vers un autre pays que si sa conformité, ses taxes et son expédition y sont validées.
3. **Prix synchronisés :** le prix central inclut la logique taxes/expédition du canal; aucun canal ne doit afficher un total inférieur au coût livré réel.
4. **Stock virtuel honnête :** sans stock, la disponibilité reflète la capacité réelle du fabricant. Si le fabricant est en rupture ou en congé, le produit est masqué partout le même jour.
5. **Désactivation d'urgence :** un seul interrupteur central retire le produit de tous les canaux (défaut, rappel, rupture, erreur de prix, plainte sécurité).
6. **Numérique séparé du physique :** Payhip (V18 et futurs produits numériques) ne partage ni SKU, ni promesse de livraison, ni politique de retour avec le catalogue physique. Fourthwall reste masqué jusqu'à revérification complète du compte et des versements.
7. **Aucune fiche orpheline :** tout produit visible quelque part doit exister dans le catalogue central avec son statut. Audit hebdomadaire : produits visibles par canal vs produits verts centraux; écart = correction le jour même.

### 1.6 Outil : commencer simple, sans abonnement

- **Phase 1 (maintenant, 0 $) :** un registre central unique (tableur ou base structurée) avec les champs du §1.3, un dossier de preuves par produit, et diffusion manuelle contrôlée vers bellabay.ca seulement.
- **Phase 2 (après le premier produit vert et la première vente prouvée) :** flux automatisés (CSV/XML/API) vers Google, Pinterest et Meta, générés depuis le registre.
- **Phase 3 (seulement si le volume le justifie et avec autorisation de Samira) :** outil de gestion de flux payant. Aucun abonnement d'outil avant que les ventes prouvées couvrent son coût.

---

## 2. Dossier universel fournisseur

Un dossier par fournisseur, identique pour tous, rempli **avant** tout compte payant, toute publication et toute commande. Un champ vide = produit ambre, pas vert.

### 2.1 Présentation de Bella Bay (à envoyer au fournisseur)

- Nom : Bella Bay, fondatrice Samira Chamoun; site : bellabay.ca.
- Modèle : vente en ligne sans stock; commande transmise après paiement de la cliente; expédition directe à la cliente par le fournisseur/fabricant, ou impression/fabrication à la demande à l'unité.
- Marchés visés, par ordre : Canada (Québec d'abord), puis pays validés un par un.
- Exigences non négociables : aucun minimum de commande, aucun stock, aucun abonnement imposé, aucun frais caché, autorisation écrite de revente et d'utilisation des photos, conformité et étiquetage du pays de destination, retours définis par écrit.
- Ce que Bella Bay apporte : vitrine bellabay.ca, contenu FR/EN, service client de premier niveau, catalogue centralisé, diffusion multi-canaux lorsque le fournisseur l'autorise.

### 2.2 Catalogue et produits

- Liste exacte des produits proposés : noms, SKU fournisseur, variantes, formats, pays de fabrication.
- Pour chaque produit : composition/INCI ou matières, contenu du colis, poids/dimensions, durée de conservation et numéro de lot si applicable.
- Produits exclus d'emblée : contrefaçons, marques sans autorisation, produits à allégations santé non prouvées, catégories interdites par les plateformes visées.

### 2.3 GTIN et identification

- GTIN/UPC/EAN du fabricant pour chaque variante, ou confirmation écrite qu'il n'en existe pas.
- Si Bella Bay est la marque (marque privée) : qui attribue le GTIN, à quel coût, et qui est le responsable légal sur l'étiquette.
- Code-barres sur l'emballage : présent ou non; nécessaire pour plusieurs marketplaces et pour Google.
- Interdiction absolue : GTIN inventé, recyclé d'un autre produit ou acheté sans droit d'attribution.

### 2.4 Fiscal et légal

- Nom légal exact du fournisseur, pays d'enregistrement, numéro d'entreprise/TVA le cas échéant.
- Qui est le **vendeur officiel** face à la cliente, qui émet la facture, qui perçoit et remet TPS/TVQ (Canada), taxes de vente (É.-U.) ou TVA (UE/R.-U.).
- Droits de douane et taxes d'importation : inclus (DDP) ou à la charge de la cliente (DDU) — le DDU surprise est interdit; le total doit être clair avant paiement.
- Autorisation écrite de revente : canaux permis, pays permis, usage des photos/vidéos/textes, usage du nom de marque, durée et conditions de retrait.
- Responsabilité produit, assurance, procédure de rappel, personne-ressource sécurité.
- Conditions de fin de relation : sort des commandes en cours, des retours et des données clientes.

### 2.5 Photos et médias réels

- Photos du produit **réel et actuel** (pas un rendu IA présenté comme réel) : face, dos avec étiquette lisible, variantes, emballage, échelle.
- Droits écrits : canaux, pays, durée, modification permise (recadrage, fond, texte FR/EN).
- Si les photos du fournisseur sont insuffisantes : photos Bella Bay de l'échantillon réel, après inspection.
- Toute image IA de concept est étiquetée « concept » en interne et ne paraît jamais sur une fiche de vente comme si elle était le produit livré.

### 2.6 Tarifs de gros et marges

Pour chaque produit et chaque zone de livraison, par écrit :

| Ligne | À documenter |
|---|---|
| Prix unitaire | Devise, taxes incluses ou non, paliers éventuels (sans obligation d'atteindre un palier). |
| Personnalisation/logo/emballage | Coût à l'unité et MOQ éventuel — un MOQ logo est un MOQ. |
| Expédition | Par pays/province, délai production + transport, suivi inclus ou non. |
| Frais annexes | Emballage, manutention, insert bilingue, étiquette, retour. |
| Paiement fournisseur | Quand Bella Bay paie (après paiement cliente visé), moyen, délai de versement si commission. |
| Commission/affiliation | Base exacte du % (avant/après taxes, expédition, retours), délai et seuil de versement. |

**Marge nette obligatoire avant publication :**

```text
Prix payé par la cliente (hors taxes remises à l'État)
− coût produit − personnalisation − emballage − expédition
− frais plateforme − frais paiement − provision retours/défauts
= marge nette en $ et en %
```

- Marge nette négative ou inconnue = produit rouge, sans exception.
- Le prix de vente est fixé depuis le coût livré réel, jamais copié d'un concurrent sans ce calcul.
- Toute hausse fournisseur déclenche un recalcul et, au besoin, une pause de diffusion.

### 2.7 Conformité : INCI, étiquette FR/EN et sécurité

**Cosmétiques et maquillage (Canada) :**
- Liste **INCI complète** de la formule actuelle, dans l'ordre, avec les allergènes et ingrédients restreints; fiche de sécurité si applicable.
- Déclaration/notification cosmétique auprès de Santé Canada : qui la dépose, numéro/preuve au dossier, avant la première vente.
- Étiquette bilingue FR/EN : identité du produit, quantité nette métrique, nom et adresse du responsable, ingrédients, mode d'emploi, avertissements, lot et date si applicable.
- Aucune allégation thérapeutique ou de résultat non prouvée; les allégations cosmétiques doivent être vraies et documentées.
- Québec : français conforme à la Charte de la langue française sur l'étiquette, la fiche et le service.

**Enfants (Canada) :**
- Âge visé justifié, avertissements FR/EN (petites pièces, aimants, cordons, bruit, inflammabilité des vêtements de nuit), limites de plomb et de phtalates, exigences du Règlement sur les jouets et des produits de puériculture selon la catégorie.
- Certificat/rapport de test **du modèle exact** vendu, pas d'un modèle cousin.
- Exclusions par défaut en dropshipping : sièges d'auto, berceaux et produits de sommeil réglementés, casques, produits ingérables — sauf dossier complet et autorisation de Samira.

**Autres catégories :**
- Textiles : composition des fibres FR/EN, entretien, pays d'origine, inflammabilité si applicable.
- Électrique/électronique : certification canadienne reconnue (ex. CSA/ULC/ETL selon le produit), piles et restrictions transport.
- Aliments, suppléments, produits de santé naturels : hors périmètre tant qu'un dossier réglementaire complet n'est pas approuvé par Samira.
- International : chaque pays ajoute ses exigences (ex. responsable UE, étiquetage local, TVA/IOSS, restrictions d'ingrédients); validation pays par pays, jamais « mondial » par défaut.

### 2.8 Logistique et service

- Délais réels de production et d'expédition, jours fériés/fermetures du fournisseur, capacité quotidienne.
- Emballage : neutre ou Bella Bay, insert FR/EN possible ou non, coût et MOQ de l'insert.
- Suivi transmis à la cliente, langue des notifications.
- Retours : qui reçoit, qui paie, délai, état accepté, remboursement ou remplacement, produits d'hygiène ouverts.
- Défauts et casse : preuve demandée (photo), délai de résolution, remboursement sans retour si le retour coûte plus que le produit.
- Temps de réponse du fournisseur et canal d'escalade.

### 2.9 Notation du dossier et preuves

Chaque affirmation du dossier porte un niveau de preuve :

| Niveau | Preuve | Effet |
|---|---|---|
| **E0** | Page web, annonce, promesse verbale. | Piste seulement. |
| **E1** | Courriel ou document du fournisseur répondant point par point. | Dossier ouvert. |
| **E2** | Documents vérifiables : INCI, certificats, tarifs écrits, droits photos, autorisation de revente. | Produit ambre avancé. |
| **E3** | Échantillon/première unité réelle inspectée + photos réelles + étiquette FR/EN validée. | Prêt pour porte finale. |
| **E4** | Commande test de bout en bout livrée, retour testé ou procédure prouvée, réconciliation à 0,00 $. | Produit vert confirmé. |

Un produit ne devient vert qu'à **E3 minimum + portes du §7**, et le premier produit de chaque fournisseur exige **E4** avant diffusion large.

---

## 3. Fabricants à la demande sans MOQ, par catégorie — état des preuves

### 3.1 Les quatre modèles, à ne pas confondre

1. **Impression/fabrication à la demande à l'unité** (livres, affiches, textiles imprimés, coloriage) : le plus compatible avec « sans stock, sans MOQ », si le coût livré et l'étiquette conviennent.
2. **Marque privée cosmétique à l'unité** : rare sans abonnement ni minimum; la conformité (INCI, notification, étiquette) reste entière même pour une seule unité.
3. **Dropshipping de marque tierce** : Bella Bay revend le produit d'un autre; exige autorisation de revente et de photos, et la conformité du produit tel quel.
4. **Affiliation/commission** : Bella Bay réfère, le partenaire encaisse et expédie; marge = commission documentée, aucun contrôle sur le colis ni le retour.

### 3.2 Maquillage et cosmétiques

| Piste | Modèle | Preuves connues au 22 déc. 2026 | Blocage avant vente |
|---|---|---|---|
| **Maurina Beauté** — sérum vitamine C 20 % 60 ml | Revente / commission 30 % | Premier fournisseur à cocher le modèle par écrit (17 déc.) : revente autorisée, aucun minimum/stock, photos/vidéos officielles utilisables. **E1.** | Prix CAD, qui encaisse/expédie, base et versement des 30 %, INCI complète, étiquetage FR/EN, notification Santé Canada. Rien publié. |
| **Blanka** | Marque privée | Plan gratuit limité à 3 produits **sans fulfillment**; fulfillment dès 39 $/mois. | Abonnement = incompatible avec la règle actuelle sans autorisation de Samira. INCI/étiquette Canada à documenter. |
| **viaGlamour** | Marque privée + fulfillment | Fulfillment 99 $ US/mois. | Abonnement; même porte conformité. |
| **Eprolo (Gloria)** | Dropshipping / marque privée possible | Dropshipping à l'unité confirmé; MOQ logo selon fournisseur; étiquettes bilingues « possibles selon fournisseur ». **E1 partiel.** | **Pas de liste INCI complète** : cosmétiques bloqués. Pas de devis SKU, pas de confirmation conformité Canada point par point. |
| **Selfnamed** | Marque privée | Refuse le Canada (entreprise et carte canadiennes non acceptées). | Fermé pour Bella Bay. |
| **Brands Warehouse Canada** | Dropshipping marques tierces, surtout parfums | Sans minimum/stock, listes CAD, 15 $ d'emballage/commande + livraison sur devis, paiement avant expédition. **E1.** | Aucune photo fournie, pas d'autorisation de marque complète, INCI/étiquetage à la charge du revendeur, ventes finales sauf erreur sous 72 h. Parfums = restrictions transport et retours à valider. |

**Verdict maquillage :** aucun fabricant à la demande sans MOQ **et** sans abonnement n'est prouvé pour Bella Bay au Canada. La piste la plus proche reste Maurina (revente, pas fabrication Bella Bay). Toute marque privée maquillage exige soit un abonnement autorisé par Samira, soit un fabricant qui confirme par écrit : unité par unité, INCI, notification, étiquette FR/EN, coût livré CAD et retours.

### 3.3 Enfants et bébés

| Piste | Modèle | Preuves connues | Blocage avant vente |
|---|---|---|---|
| **Aosom (Grace Xu)** | Dropshipping | Règle stricte retenue : **bellabay.ca seulement**, tant que la contradiction courriel (revente partout sauf Amazon) / blogue (site propre seulement) n'est pas tranchée par écrit. Certificats jouets cherchés modèle par modèle. **E1 partiel.** | Aucun certificat actuellement pour certains modèles visés (ex. ukulélé F21-002BN, séries F20/F30); inclusion d'autres modèles non confirmée. Aucun jouet sans certificat du modèle exact. |
| **Impression à la demande livres/coloriage** | Fabrication à l'unité | Modèle compatible sans stock; cahiers de coloriage BB Kids en conception (priorité 6–12 ans, couverture dure visée). Aucun cahier prouvé imprimé/vendu au 22 déc. | Épreuve physique réelle, ISBN si requis par le canal, âge et avertissements FR/EN, encres/papier, coût livré et marge, délai d'impression. Un format 800 pages rigide n'est pas prouvé réalisable; viser des formats imprimables réels. |
| **Textiles/accessoires enfants à la demande** | Impression à l'unité | Catégories identifiées (t-shirts, sacs, affiches, couvertures). Aucun fournisseur confirmé Bella Bay. **E0.** | Fibres FR/EN, cordons, inflammabilité, photos réelles, coût livré Québec, retours tailles. |
| **Jouets/peluche/puériculture** | Dropshipping | Aucun fournisseur confirmé avec certificats complets. **E0–E1.** | Petites pièces, plomb/phtalates, yeux/nez fixés, âge, avertissements FR/EN, rappel. Exclusions du §2.7. |

**Verdict enfants :** la voie la plus sûre sans MOQ est le **livre/coloriage imprimé à la demande** (épreuve réelle obligatoire), puis les accessoires non réglementés documentés. Les jouets restent bloqués tant que le certificat du modèle exact et l'étiquetage FR/EN ne sont pas au dossier.

### 3.4 Autres catégories

| Catégorie / piste | Modèle | Preuves connues | Blocage avant vente |
|---|---|---|---|
| **Printify** (tote et impression textile) | Impression à la demande | Plan gratuit 0 $/mois, aucun minimum, paiement par commande confirmé. **E1.** | Prix de base du modèle visé non chiffré au dossier, étiquette bilingue FR/EN non garantie, couleur signature rose poudré intégral impossible sur ce modèle. Échantillon réel requis. |
| **Fourthwall** (affiche/tasse/tote) | Impression à la demande + boutique | Produits **cachés**; versements bloqués, vérification demandée. | Réactivation seulement après compte et paiements revérifiés; puis échantillon et fiche réelle. |
| **Silhouet-Tone** — Blu Stream XV 410136 | Revente équipement | 599 $ + base 70 $ + taxes confirmés; listage sans stock autorisé sur bellabay.ca. **E1–E2 partiel.** | Photos/droits, ouverture de compte, qui expédie/retours/garantie; fermé 24 déc.–4 janv. Prix élevé = marge et service à documenter avant fiche. |
| **Équipro** | Revente / envoi direct étudiantes | Accepte commande après paiement et expédition directe aux étudiantes en Amérique du Nord; photos/descriptions après formulaire de compte. **E1.** | Formulaire/appel, prix, droits photos écrits, retours, étiquetage. |
| **Chalut** | Compte pro | Compte sans frais, aucun minimum, livraison 10,75 $ à l'adresse du compte; rencontre en personne requise pour les diplômes. **E1.** | Pas d'envoi direct cliente confirmé; photos utilisables sans galerie; modèle compatible seulement si expédition directe confirmée. |
| **Mutual / Asung / Canada Hair / IVY / MYLANA** | Dropshipping | Refus du dropshipping direct ou du sourcing/devis à l'unité. | Fermés pour le modèle sans stock. |
| **Awin — QP Jewellers** | Affiliation bijoux | Approuvé 8–15 %; paiement incomplet; 0 $ prouvé. **E1.** | Configuration paiement, conditions exactes, conformité bijoux (nickel/plomb, étiquetage) et divulgation d'affiliation. |
| **Awin — FOREO** | Affiliation / code BELLABAY | Code et remise annoncés par leur tableau; questions Canada/commission/photos sans réponse. | Aucune promotion avant réponses écrites. |
| **Accessoires coiffure/beauté non réglementés** (pinces, brosses, trousses vides, miroirs) | Dropshipping ou à la demande | Catégorie la moins réglementée; aucun fournisseur vert. **E0–E1.** | Matières, photos réelles, coût livré, retours, délais. Candidat logique pour un premier produit physique simple. |
| **Numérique** (V18 Payhip, manuels, formations) | Livraison numérique | V18 publié sur Payhip. | Ne pas mélanger avec le physique; taxes numériques par pays, accès, remboursements et droits à documenter séparément. |

**Verdict général :** au 22 décembre 2026, **0 fabricant/fournisseur n'est vert**. Les pistes les plus proches d'un premier produit physique sont, par ordre de simplicité réglementaire : (1) impression à la demande non réglementée avec échantillon réel, (2) accessoire non réglementé documenté, (3) revente Maurina si le dossier se complète, (4) livre/coloriage enfants avec épreuve réelle. Le maquillage en marque privée et les jouets sont les plus exigeants et arrivent plus tard.

---

## 4. Flux commandes, retours et taxes

### 4.1 Flux de commande (produit physique vert seulement)

1. **Commande cliente** sur un canal autorisé; le catalogue central vérifie produit vert, pays autorisé, prix et délai à jour.
2. **Paiement** encaissé par le vendeur officiel désigné au dossier (§2.4); confirmation FR/EN avec total, taxes, délai estimé prudent et politique de retour du produit.
3. **Transmission au fournisseur** : SKU fournisseur, variante, adresse de livraison, étiquette/insert FR/EN si convenu. Aucune donnée cliente au-delà du nécessaire à la livraison.
4. **Production/expédition** dans le délai écrit; numéro de suivi remonté au catalogue central puis à la cliente.
5. **Livraison et suivi** : notification, gestion des retards avant que la cliente ne se plaigne, procédure colis perdu définie au dossier.
6. **Réconciliation** : prix encaissé, taxes à remettre, coût fournisseur, frais, marge nette réelle; écart cible 0,00 $.
7. **Archivage** : commande, preuves d'expédition/livraison, correspondance, dans le dossier du produit et du fournisseur.

Interdictions : transmettre une commande à un fournisseur non vert, accepter une commande pour un pays non validé, promettre un délai plus court que le délai écrit du fournisseur, ou payer le fournisseur avant le paiement cliente sauf autorisation de Samira.

### 4.2 Retours, défauts et rappels

- **Politique par produit**, affichée avant l'achat : délai, état accepté, qui paie le retour, adresse de retour réelle, délai de remboursement, exceptions d'hygiène (cosmétiques ouverts) conformes à la loi.
- **Défaut/casse/erreur** : photo de la cliente, remplacement ou remboursement selon le dossier fournisseur; si le retour coûte plus que le produit, remboursement sans retour lorsque le fournisseur l'accepte par écrit.
- **Changement d'avis** : seulement si le fournisseur l'accepte par écrit; sinon, la fiche le dit clairement avant l'achat, dans le respect des droits de la consommatrice au Québec et au Canada.
- **Rappel/sécurité** : désactivation centrale immédiate (§1.5), liste des clientes touchées, avis FR/EN, remboursement, rapport aux autorités si requis. Le fournisseur doit fournir sa procédure de rappel au dossier, avant la première vente.
- **Rétrofacturation (chargeback)** : preuves de commande, d'expédition et de livraison conservées et produites dans les délais du processeur.

### 4.3 Taxes et douane

- **Canada** : TPS et, au Québec, TVQ (et taxes provinciales applicables ailleurs au Canada) perçues et remises par le vendeur officiel; inscriptions fiscales vérifiées avant la première vente; factures conformes.
- **États-Unis** : taxe de vente selon l'État et le canal (marketplace facilitator ou non), seuils et inscriptions à valider avant activation; droits de douane et règles d'importation du produit.
- **UE / Royaume-Uni** : TVA, régime IOSS ou inscription locale selon le modèle, responsable produit local lorsque requis, étiquetage dans la langue du pays.
- **DDP visé** : la cliente voit le total final avant paiement. Tout modèle DDU (taxes/droits à payer à la livraison) exige un avertissement clair avant l'achat et l'autorisation de Samira.
- **Numérique** : taxes sur produits numériques selon le pays de la cliente et la plateforme (Payhip ou autre); à documenter séparément du physique.
- Aucun pays n'est activé « pour tester » sans sa ligne taxes/douane/conformité remplie au catalogue central.

---

## 5. Vagues d'activation

Chaque vague exige la sortie propre de la précédente. On n'active jamais deux nouvelles catégories réglementées en même temps.

| Vague | Contenu | Critère d'entrée | Critère de sortie |
|---|---|---|---|
| **0 — Gel et fondations** (maintenant) | Catalogue central, dossiers fournisseurs, aucune nouvelle fiche physique. V18 Payhip suivi séparément; Fourthwall masqué. | État du §0. | Registre central en place; dossiers Maurina, impression à la demande et accessoires ouverts au format §2. |
| **1 — Premier produit simple** | 1 produit non réglementé (impression à la demande ou accessoire), Canada seulement, bellabay.ca seulement. | Dossier E3, marge nette positive, étiquette FR/EN, retours écrits. | Commande test E4 livrée, réconciliation 0,00 $, première vente réelle ou décision documentée d'arrêter. |
| **2 — Élargissement Canada** | 3 à 10 produits verts de catégories simples; Google/Pinterest/Meta si autorisés par fournisseur. | Vague 1 sortie propre; aucun incident sécurité. | Taux de défauts/retours sous les seuils du §6; marges nettes positives par produit. |
| **3 — Cosmétique revente** | Maurina ou équivalent, si INCI, notification, étiquette et encaissement sont prouvés. | Dossier cosmétique complet §2.7. | Première commande cosmétique livrée sans plainte; procédure hygiène/retours testée. |
| **4 — Enfants livres/accessoires** | Coloriage/livres avec épreuve réelle, accessoires documentés; jouets seulement avec certificats modèle exact. | Épreuve physique approuvée par Samira; âge/avertissements FR/EN. | Ventes et retours sous seuils; aucun incident sécurité. |
| **5 — Maquillage marque privée** | Seulement avec fabricant sans MOQ prouvé ou abonnement autorisé par Samira, INCI et notification complets. | Autorisation écrite de Samira + dossier E3. | Échantillon réel approuvé, première commande E4. |
| **6 — International par pays** | Un pays à la fois : conformité, taxes, étiquette locale, expédition, retours. | Canada stable et rentable sur les produits visés. | Premier pays rentable net, puis réplication pays par pays. |

---

## 6. KPI

Mesurés par produit, par fournisseur, par canal et par pays. Un KPI inconnu est affiché « non mesuré », jamais remplacé par une estimation présentée comme un fait.

| KPI | Définition | Seuil d'alerte / cible de porte |
|---|---|---|
| Produits verts | Nombre de produits au statut vert (§1.4). | Départ : **0**. Objectif vague 1 : 1. |
| Dossiers complets | Dossiers fournisseurs au niveau E2, E3, E4. | Aucune publication sous E3. |
| Marge nette par commande | §2.6, en $ CAD et %. | > 0 toujours; pause si négative 2 commandes de suite. |
| Premier dollar prouvé | Net disponible ≥ 1,00 $ CAD, livré, écart 0,00 $. | Binaire : prouvé ou non. |
| Délai réel vs promis | Jours commande → livraison, médiane et 90e percentile. | Promesse toujours ≥ délai réel prudent. |
| Taux de défauts | Commandes défectueuses / commandes livrées. | Alerte > 2 %; pause fournisseur > 5 %. |
| Taux de retours | Retours / commandes livrées, par motif. | Alerte > 5 % (hors tailles); analyse par produit. |
| Remboursements et rétrofacturations | Nombre et $; délai moyen de remboursement. | Rétrofacturation : alerte dès la première. |
| Plaintes sécurité | Toute plainte produit/enfant/cosmétique. | **Tolérance zéro** : désactivation et enquête immédiates. |
| Exactitude catalogue | Fiches visibles vs produits verts; prix canal vs prix central. | Écart = 0; audit hebdomadaire. |
| Réconciliation | Écart encaissé vs comptabilisé. | **0,00 $** exigé. |
| Temps de réponse client | Premier retour à une cliente. | Cible interne : 1 jour ouvrable. |
| Coûts fixes | Abonnements/outils/publicité. | **0 $** sans autorisation de Samira. |

Les objectifs de volume (ex. ventes par jour) sont des ambitions de pilotage, pas des prévisions ni des garanties, et ne justifient jamais de publier un produit non vert.

---

## 7. Portes d'autorisation

Aucune porte ne peut être franchie par habitude ou par silence. Chaque porte exige la preuve indiquée; les portes marquées **Samira** exigent son autorisation explicite pour ce cas précis.

| Porte | Question | Preuve exigée | Qui décide |
|---|---|---|---|
| **G0 — Piste** | Le fournisseur vaut-il un dossier ? | Modèle sans stock/MOQ/abonnement plausible; catégorie permise. | Équipe, journalisé. |
| **G1 — Dossier** | Le dossier §2 est-il complet ? | E2 minimum : tarifs, droits, conformité, retours, fiscal. | Équipe; Samira informée. |
| **G2 — Dépense** | Faut-il payer quoi que ce soit (échantillon, abonnement, GTIN, outil, publicité) ? | Montant exact, bénéfice, alternative gratuite examinée. | **Samira, cas par cas.** |
| **G3 — Échantillon réel** | L'objet réel correspond-il à la fiche ? | Inspection, photos réelles, étiquette FR/EN relue. | Équipe + **Samira pour enfants/cosmétiques/marque privée**. |
| **G4 — Publication** | Le produit peut-il être mis en vente, sur quels canaux et pays ? | E3, marge nette positive, conformité par pays, retours/taxes écrits. | **Samira pour le premier produit de chaque catégorie**; ensuite selon les règles qu'elle fixe. |
| **G5 — Commande test / première vente** | Le flux complet fonctionne-t-il ? | E4 : livraison, suivi, réconciliation 0,00 $. | Équipe; rapport à Samira. |
| **G6 — Élargissement** | Nouveau canal, nouveau pays, nouvelle catégorie réglementée ? | Vague précédente sortie propre (§5), dossier du nouveau périmètre. | **Samira.** |
| **G7 — Contrat / engagement** | Signature, exclusivité, minimum, pénalité, adresse légale à fournir ? | Texte complet relu, risques listés. | **Samira uniquement. Jamais de signature sans elle.** |
| **G8 — Arrêt d'urgence** | Défaut, plainte sécurité, rappel, erreur de prix ? | Désactivation centrale immédiate, puis enquête. | Équipe, sans attendre; Samira informée le jour même. |

### Décisions qui appartiennent à Samira (à lui présenter, pas à présumer)

1. Autoriser ou refuser tout abonnement marque privée (ex. Blanka, viaGlamour) et tout échantillon payant.
2. Choisir le premier produit physique de la vague 1 parmi les dossiers E3.
3. Approuver l'épreuve réelle du premier livre/coloriage enfants et le premier cosmétique.
4. Autoriser chaque nouveau pays et chaque catégorie réglementée.
5. Fournir, le cas échéant, l'adresse légale exigée par un formulaire officiel — jamais remplacée par une adresse inventée.
6. Réactiver ou abandonner Fourthwall après revérification des versements.

---

## Annexe A — Fiche produit centrale (modèle à copier)

```text
SKU Bella Bay :            Statut R/A/V :        Version fiche :
Nom FR / EN :              Catégorie :           Public / âge :
Variantes (SKU chacune) :  GTIN par variante :
Fournisseur / fabricant :  Pays de fabrication : Modèle (POD/marque privée/dropship/affiliation) :
SKU fournisseur :          MOQ réel (logo/emballage inclus) :
Composition / INCI / matières (document joint) :
Étiquette FR/EN validée le :   Notification/certificats (émetteur, date) :
Photos réelles + droits écrits :   Échantillon inspecté le :   Défauts constatés :
Coût produit / personnalisation / emballage :
Expédition par zone + délais production/transport :
Frais plateforme + paiement + provision retours :
Prix de vente par pays/devise :    Marge nette $ et % :
Pays autorisés / interdits :       Canaux autorisés par écrit :
Qui encaisse / expédie / reçoit les retours :
Politique de retour du produit :   Procédure défaut/rappel :
Taxes/douane par pays (DDP/DDU) :
Niveau de preuve E0–E4 :  Portes franchies G0–G8 :  Dernier audit :
```

## Annexe B — Registre des preuves (règle de tenue)

- Un document par affirmation : courriel, tarif, INCI, certificat, photo, facture, suivi, réconciliation.
- Chaque document porte : date, source, produit/SKU visé, niveau E0–E4.
- Une preuve expirée (tarif, certificat, autorisation) fait retomber le produit en ambre jusqu'à renouvellement.
- Le registre est la seule base des rapports à Samira : ce qui n'y est pas n'est pas affirmé.

---

*Fin de la partie 3 — système central, dossier universel fournisseur, fabricants à la demande, flux, vagues, KPI et portes d'autorisation. État au 22 décembre 2026 : 0 produit physique vert, 0 $ de ventes physiques prouvées, aucune dépense ni publication autorisée par ce document.*
