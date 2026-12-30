# 454 fiches existantes Bella Bay — reclassification (22 décembre 2026)

## Correction de Samira appliquée

Samira a corrigé : les **254 existent**, et les **200 ne doivent pas être affichés comme des concepts**. Ils sont désormais confirmés et classés comme des **fiches existantes à compléter côté fournisseur**.

Ce n'est pas « faux » : ce sont 454 fiches réelles du catalogue Bella Bay. Ce qui reste à prouver, fiche par fiche, c'est le fournisseur qui fabrique/expédie chez la cliente, le prix livré, la photo réelle, la conformité et le paiement testé. Tant que cette preuve 15/15 n'existe pas, la fiche reste **en attente du résultat du fournisseur, non vendable, non publiée** — ce serait seulement en dernier recours, si demandé, qu'on parlerait autrement, et ce n'est pas fait.

## Reclassification vérifiée par script

- **454 fiches au total, 80 catégories, numéros 1 à 454 sans trou.**
- **1 à 254 : FICHES EXISTANTES** (flux/site), image `.jpg` présente pour les 254.
- **255 à 454 : FICHES EXISTANTES À COMPLÉTER** (200 fiches), image réelle et prix validé à compléter côté fournisseur.
  - Beauté — Soins 30, Coiffure 25, Maquillage 25, Spa — Esthétique 20, Ongles 15, Bijoux 15, Accessoires 15, Maison 15, Enfants 15, Lifestyle 10, Animaux 10, Livres numériques autorisés 5. Total : 200.
- Mot « concept » : **0 occurrence** dans le CSV corrigé (vérifié par script sur les 454 lignes).
- Handles uniques : 454/454. SKU uniques : 454/454.
- Verrou brouillon privé inchangé sur les 454 : `Published=FALSE`, `Status=draft`, prix `0.00`, inventaire `0`, politique `deny`.
- Tags : `fiche-existante` (1–254) et `fiche-existante-a-completer` (255–454), plus `attente-fournisseur` et `non-vendable-sans-preuve`.

## Fichier corrigé

- `SHOPIFY-BROUILLON-PRIVE-454-FICHES-EXISTANTES-22DEC.csv` — 454 lignes, prêt à réimporter/mettre à jour dans Shopify en brouillon privé (publication sur tous les canaux décochée), pour que l'administration Shopify affiche aussi « fiche existante à compléter » au lieu de l'ancien libellé. Aucun réimport effectué dans cette tâche, aucune publication.

## Ce que « fiche existante à compléter » veut dire, concrètement

Pour passer une fiche de « en attente du fournisseur » à « publique vendable », il faut, par fiche : fournisseur confirmé par écrit (expédition directe chez la cliente, aucun stock, aucun minimum, aucun abonnement obligatoire), photo réelle du produit livré, coût livré Québec et prix CAD avec marge, délais, retours, conformité Canada/Québec FR/EN (INCI et étiquetage pour les cosmétiques, certificat par SKU pour enfants/électrique), Shopify Payments terminé et lien de paiement testé. C'est le critère 15/15 déjà en place; la reclassification ne le contourne pas.

## État honnête inchangé

- Shopify Bella Bay : 504 brouillons privés importés (50 premium + 454), 0 actif, boutique privée; Printful gratuit branché, 3 pilotes brouillon affiche/tasse/tote.
- V18 Payhip public : https://payhip.com/b/V2l1A, 29,99 $ CAD, 7/15 non vert, 0 commande connue.
- **Vérité : 0 produit vert 15/15, 0 vente, 0 $ revenus/commissions, 0 paiement de bout en bout.**
- Aucune dépense, abonnement, engagement, publication sensible, fusion ou envoi effectués.

## Prochaine action

1. Parent/navigateur : mettre à jour les 454 brouillons Shopify avec le CSV corrigé (brouillon privé seulement) et relire le rapport d'import.
2. Compléter les fiches par vagues fournisseur jusqu'au premier 15/15, puis publier seulement ce produit-là.
3. Samira : trancher TPS/TVQ et nom légal, terminer Shopify Payments elle-même.
