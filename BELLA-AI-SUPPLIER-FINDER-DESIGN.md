# Bella AI Supplier Finder — design quotidien Bella Bay
22 déc. 2026 · Design seulement, 0 $ d'implémentation · Base: `FOURNISSEURS-LIVRAISON-22DEC.md` (0 fournisseur 100 % vert; plus proches Fourthwall, Silhouet-Tone, Équipro)

## 1. Règles non négociables (hard gates)
Aucun abonnement payant, aucun stock, aucun MOQ, aucun échantillon payé, aucune pub, aucun paiement fournisseur avant paiement cliente confirmé et encaissé. Adresse publique unique: https://bellabay.ca. Un produit non prouvé = non publié, jamais « prêt à vendre ».

## 2. Architecture (gratuite, réutilise l'existant)
```
Sources → Ingestion → Normalisation/Dédup → Conformité CA → Score 15 verts
        → CRM négociation (Gmail) → Staging catalogue (GitHub PR) → bellabay.ca
Commande cliente payée → Routeur commande → Fournisseur → Tracking → Cliente
        ↑ stock/prix/délai polling + alertes (auto-masquage si rupture/hausse)
```
- **Stockage phase 0 (0 $):** 1 base SQLite/Sheet maîtresse + fichiers preuves datés; pas de SaaS. Tables: `suppliers, contacts, products, offers(sku,prix livré,délai), evidence(url/date/capture), compliance, outreach, orders, sync_log`.
- **Agents/rôles:** Scout (découverte), Vérificateur (preuves), Conformité, Négociateur (brouillons), Catalogue (fiches staging), Ops (commandes/stock). Un seul orchestrateur quotidien, journal d'audit de chaque décision.
- **Preuve obligatoire:** chaque champ vert = source + date + citation/lien. « Annoncé sur site » ≠ « confirmé par écrit pour Bella Bay ».

## 3. Sources de données / APIs / recherche
| Canal | Usage | Coût |
|---|---|---|
| Sites officiels fournisseurs CA/QC + pages dropship/POD/wholesale | découverte, conditions publiques | 0 $ |
| APIs gratuites comptes existants: Printify, Fourthwall/Spreadshop (selon accès compte), CJ si tickets débloqués | catalogue, prix, stock, commande, tracking | 0 $ plan gratuit seulement |
| Recherche web FR/EN ciblée | `dropshipping Canada no minimum`, `impression à la demande Canada`, `fournisseur coiffure Québec expédition directe cliente`, par catégorie Bella Bay/BB EVERYDAY/BB Kids | 0 $ |
| Gmail Bella Bay | devis, confirmations écrites, relances, contradictions | existant |
| Registres publics | NEQ/entreprise, Health Canada (cosmétiques/rappels), normes jouets/électrique, listes ingrédients restreints | 0 $ |
| Marketplaces/affiliation (Awin etc.) | seulement si droits photos + expédition cliente + marge prouvés; sinon rejet (cas Diamo, Awin) | 0 $ |
Interdit: scraping massif contraire aux CGU, achat de listes, outils payants, contournement d'accès pro (documents = Samira seulement).

## 4. Scoring — les 15 critères verts (par produit, pas seulement par fournisseur)
Vert produit = **15/15 prouvés et datés**. 12-14 = 🟡 staging seulement. <12 ou 1 hard fail = 🔴. Inconnu = non vert.
1. Expédition directe à la cliente (QC/CA, puis international) confirmée par écrit
2. À l'unité, MOQ = 1, aucun stock imposé
3. Aucun abonnement/frais d'avance/minimum de commande
4. Paiement fournisseur après paiement cliente (carte/PayPal par commande)
5. Prix livré total écrit par SKU (produit + livraison + emballage + taxes/douanes qui paie quoi)
6. Marge nette CAD positive après frais paiement/retours estimés (seuil fixé par Samira)
7. Délai production + transit écrit, par région
8. Stock/disponibilité vérifiable et fréquence de mise à jour
9. Retours/remboursement écrits (défaut, erreur, changement d'idée distingués)
10. Garantie/SAV écrits et qui paie le transport de retour
11. Droits photos/vidéos/descriptions pour bellabay.ca + marketplaces visées, par écrit
12. Composition/INCI/matériaux complets selon catégorie
13. Conformité Canada/Québec complète (§6), étiquetage FR/EN
14. Identité fournisseur vérifiée (entreprise, contact nommé, courriel pro, pays d'expédition)
15. Aucune contradiction non résolue (site vs courriel, ex. Aosom) et aucune allégation interdite/non prouvée
Score de priorisation (tri seulement, ne remplace pas 15/15): marge 25, délai 15, retours 15, conformité 20, droits médias 10, fiabilité/preuves 15.

## 5. Déduplication
- Fournisseur: clé = domaine officiel normalisé + nom légal; fusion si même domaine/téléphone/courriel, alias conservés.
- Produit: GTIN/MPN d'abord; sinon empreinte = marque+modèle+variante+dimensions/poids; hash d'image pour doublons visuels.
- Offre: même produit + même fournisseur = 1 ligne, historique de prix daté (jamais écraser la preuve).
- File de revue humaine si similarité floue (nom FR/EN, revendeurs du même grossiste).

## 6. Conformité Canada / Québec (bloquante avant publication)
- **Cosmétiques:** INCI complète, ingrédients interdits/restreints Health Canada, notification cosmétique si requise, étiquetage bilingue FR/EN (identité, quantité nette, ingrédients, avertissements), aucune allégation thérapeutique/médicale non autorisée. Colle/remover extensions: 🔴 sans dossier complet.
- **Jouets/enfants:** CCPSA, certificats par SKU (ex. Aosom F21-002BN, F20, F30 absents = 🔴), âge, avertissements FR/EN, rappels vérifiés.
- **Électrique/équipement:** certification CSA/ETL/QPS Canada par modèle (ex. Équipro Vapozone/Infraderm à rattacher au SKU), tension, garantie.
- **Extensions/perruques:** composition exacte (humain/synthétique %), longueur/poids/couleur, méthode de pose, entretien; pas de « 100 % humain » sans preuve.
- **Commerce QC:** prix tout inclus affiché, TPS/TVQ et douanes clarifiées, contrat à distance (Loi protection du consommateur), retours, français d'abord (Charte de la langue française), Loi 25/PIPEDA (données clientes minimales au fournisseur), CASL (prospection seulement avec base légale/désinscription).
- **Marques:** revente de marques seulement avec autorisation écrite et sans usage de logos non autorisé.

## 7. Négociation — gabarits (brouillon IA, envoi selon gate G1)
**A. Premier contact (FR/EN):** « Bella Bay (https://bellabay.ca) vend sans stock, à l'unité, expédié directement chez la cliente au Québec/Canada. Pouvez-vous confirmer par écrit, produit par produit: 1) dropship/POD à l'unité sans MOQ ni abonnement; 2) prix livré total par SKU; 3) délais; 4) retours/garantie et frais; 5) droits photos pour notre site; 6) composition/INCI et étiquetage FR/EN; 7) conformité Canada; 8) paiement par commande après paiement cliente. Sans ces confirmations, nous ne publions pas. »
**B. Contradiction:** « Votre courriel du [date] dit X, votre site dit Y. Quelle règle s'applique à Bella Bay, par écrit, pour [canaux/SKU]? »
**C. Relance J+3/J+7:** rappel 3 questions bloquantes seulement + date limite; J+14: archivage 🔴 réactivable.
**D. Refus poli:** modèle incompatible (gros/MOQ/abonnement/affiliation seule/pas de Canada) → clos, motif codé, aucune relance.
Jamais: promettre volume, signer, envoyer pièces d'identité/licence, payer — Samira seulement.

## 8. Synchro catalogue bellabay.ca
Flux: offre 15/15 → fiche staging JSON/CSV (SKU Bella Bay, titre FR/EN, photos droits prouvés, prix CAD tout inclus, délai, retours, conformité, fournisseur/délai internes) → PR GitHub → gate Samira → publication → flux Google Merchant/Pinterest (image_link PNG/JPEG valide, GTIN/MPN ou identifiants conformes).
Prix = coût livré + frais paiement + provision retours + marge cible; recalcul auto si coût/délai change, hausse > seuil = dépublication en attente de gate. Aucune fiche sans photo réelle/autorisée ni mélange image IA/photo commerciale.

## 9. Synchro commandes / stock
1. Paiement cliente encaissé (PayPal/Stripe) → commande `paid` → seulement alors commande fournisseur (API ou manuelle assistée), clé d'idempotence anti-double.
2. Tracking fournisseur → cliente automatiquement; retard > délai promis +48 h = alerte + message cliente approuvé.
3. Stock/prix: polling API quotidien (horaire si API gratuite le permet); rupture/hausse/délai dégradé = masquage produit + alerte, jamais vendre l'indisponible.
4. Retours: RMA selon politique écrite du fournisseur; remboursement cliente selon loi QC, puis réclamation fournisseur tracée.
5. Réconciliation quotidienne: commandes payées sans commande fournisseur, expédiées sans tracking, remboursées non réclamées = rapport d'exceptions.

## 10. Gates humains (Samira)
- **G1** Premier envoi à un nouveau fournisseur / toute pièce d'identité, licence, formulaire de compte, signature.
- **G2** Publication d'un produit ou d'une nouvelle catégorie; tout prix sous marge cible.
- **G3** Achat test, première commande d'un fournisseur, tout paiement hors flux cliente-payée-d'abord.
- **G4** Allégation santé/beauté, certification, « 5 étoiles », marque tierce, canal marketplace nouveau.
- **G5** Exception à une règle §1 — par écrit, datée, produit par produit. Sans gate: l'IA prépare, score, relance les fils déjà approuvés, masque en cas de risque.

## 11. Workflow quotidien (America/Toronto, ~45-60 min machine)
07:00 sync stock/prix/commandes + exceptions · 07:15 découverte (max 20 nouveaux candidats, catégories prioritaires) · 08:00 dédup + conformité + scoring · 08:30 brouillons négociation/relances dues (max 10) · 09:00 fiches staging des nouveaux 15/15 · **Rapport 09:15 à Samira:** nouveaux verts 🟢/jaunes 🟡/rouges 🔴 avec motif, gates en attente (1 décision par ligne), exceptions commandes, 1 prochaine action. Zéro rapport gonflé: chiffres = preuves datées.

## 12. KPIs
Fournisseurs/produits 15/15; taux réponse et délai médian; coût livré vérifié par catégorie; marge nette réalisée; % commandes expédiées dans le délai promis; retours/remboursements; ruptures évitées (masquages); fiches publiées vs staging; revenu par produit publié. Cible qualité avant volume: 0 produit publié non vert, 0 paiement avant cliente.

## 13. Risques et parades
Contradictions fournisseur (Aosom) → critère 15 bloquant · INCI/certificats absents (Eprolo, jouets) → 🔴 automatique · droits photos refusés (Brands Warehouse, Diamo) → non publié · marge USD/CAD + douanes (Fourthwall) → prix livré CAD recalculé avant G2 · dépendance 1 fournisseur → 2e source par produit phare · compte pro/documents (Superhairpieces, Chalut, Novyco) → G1 Samira, jamais contourné · retours coûteux → provision marge + politique affichée · dérive stock/prix → polling + masquage · spam/CASL → volumes bas, ciblés, traçables.

## 14. Intégration en 3 phases, 0 $ jusqu'à preuve de vente
**P0 (maintenant):** base maître + score des fournisseurs connus (Fourthwall/Silhouet-Tone/Équipro en tête), gabarits, rapport quotidien. **P1:** synchro catalogue staging→PR + polling Printify/Fourthwall si accès gratuit confirmé. **P2:** routage commandes semi-auto après 1re vente réelle et paiement testé de bout en bout. Tout outil payant = proposition chiffrée à Samira avec ROI prouvé, jamais activé par défaut.
