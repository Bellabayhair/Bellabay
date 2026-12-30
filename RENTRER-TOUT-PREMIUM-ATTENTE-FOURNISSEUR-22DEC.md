# Bella Bay — Rentrer tout en présentation premium, qualité expédiée chez la cliente — 22 décembre 2026

## Règle Samira appliquée
Tout est rentré en **brouillon privé Shopify**, avec le statut unique **« EN ATTENTE DU RÉSULTAT DU FOURNISSEUR — non vendable, non publié »**. Déclarer un produit vendable sans preuve serait seulement la dernière chose à faire si on le demandait; ce n’est donc **pas** fait ici. La présentation premium est l’objectif visuel, et le produit de qualité expédié directement chez la cliente devient réel seulement après la preuve fournisseur complète.

## Entrée Shopify préparée
- [50 présentations premium — CSV brouillon privé](sandbox://workspace/bella-bay/SHOPIFY-BROUILLON-PRIVE-50-PREMIUM-ATTENTE-FOURNISSEUR-22DEC.csv) : 50 lignes, SKU internes `BB-PREMIUM-01` à `BB-PREMIUM-50`, inventaire 0, prix laissé vide tant que le coût livré n’est pas prouvé, `Published=FALSE`, `Status=draft`, étiquettes `attente-fournisseur, brouillon-prive, non-vendable, presentation-premium`.
- [454 produits — CSV brouillon privé](sandbox://workspace/bella-bay/SHOPIFY-BROUILLON-PRIVE-454-ATTENTE-FOURNISSEUR-22DEC.csv) : 454 lignes uniques, 80 catégories, inventaire 0, `Published=FALSE`, `Status=draft`, même statut d’attente fournisseur.
  - 1–254 : fiches existantes, image `.jpg` publique et prix CAD repris du catalogue, mais toujours non vertes 15/15.
  - 255–454 : 200 concepts, prix repris seulement comme hypothèse interne dans le brouillon, aucune image IA présentée comme produit réel, image réelle du prototype encore requise.
- Total préparé : **504 lignes brouillon** (50 présentations premium + 454 produits), vérifié par script : 504/504 `Published=FALSE` et `Status=draft`.
- Les 50 images premium restent des fichiers locaux dans `bb-everyday/designs-v2/`; leur nom exact est conservé dans le CSV pour téléversement média Shopify lors de l’import. Elles sont des présentations, pas des photos du produit réel livré.

## État Shopify connu
Boutique renommée **Bella Bay**, Basic 1 $ CAD/mois jusqu’au 22 mars 2027 puis 49 $ CAD/mois + taxes, boutique encore privée avec mot de passe, politiques enregistrées, 0 produit avant cette préparation, Agentique inactif, Google AI Mode/Gemini non visible, bellabay.ca non connecté dans Shopify. Aucun import public, aucune publication de produit non vert, aucune dépense, aucun abonnement nouveau, aucun engagement n’ont été faits dans cette préparation.

## Passage de l’attente à la vente, produit par produit
Un brouillon ne sort de l’attente que lorsque les 15 preuves sont réunies et datées : nom, catégorie, photo réelle, description professionnelle, caractéristiques, prix fournisseur, prix de vente, marge nette, disponibilité, fournisseur vérifié, délais, retours, livraison Canada/Québec chez la cliente, paiement fonctionnel et lien d’achat testé. Pour cosmétiques/maquillage : INCI complète, étiquetage FR/EN, Santé Canada et coût livré écrit en plus. Pour enfants/électrique : certificat Canada par SKU exact. Sans ces preuves : inventaire 0, brouillon privé, non vendable.

## Vérité commerciale
0 produit vert 15/15, 0 produit physique prouvé expédiable chez la cliente aujourd’hui, 0 vente, 0 $ revenus, 0 $ commissions, 0 paiement de bout en bout. Seul lien de vente public vérifié : V18 Payhip https://payhip.com/b/V2l1A, 29,99 $ CAD, 7/15 non vert, 0 commande connue.

## Prochaine action
Importer ces deux CSV dans Shopify en gardant la boutique privée et tous les produits en brouillon, téléverser les 50 images premium comme présentations internes, puis traiter les fournisseurs par vagues jusqu’au premier produit 15/15. Ne retirer le mot de passe ni publier aucun produit avant cette preuve et l’autorisation de Samira.
