# Correction CSV Shopify — 22 décembre 2026

## Fichiers corrigés
- `SHOPIFY-BROUILLON-PRIVE-50-PREMIUM-CORRIGE-22DEC.csv` — 50 lignes
- `SHOPIFY-BROUILLON-PRIVE-454-CORRIGE-22DEC.csv` — 454 lignes
- Sources : `SHOPIFY-BROUILLON-PRIVE-50-PREMIUM-ATTENTE-FOURNISSEUR-22DEC.csv`, `SHOPIFY-BROUILLON-PRIVE-454-ATTENTE-FOURNISSEUR-22DEC.csv` (non modifiées)

## Cause « Missing image source data » (50 premium)
Les 50 lignes avaient `Image Src` vide mais `Image Alt Text` rempli avec un chemin local (`bb-everyday/designs-v2/…`). Shopify attend une URL publique dans `Image Src`; un alt/position sans source déclenche l'erreur, et un chemin local n'est pas une URL valide pour l'import.
Correction : `Image Src`, `Image Position` et `Image Alt Text` laissés vides ensemble; le chemin local exact est conservé dans `Body (HTML)` (« à téléverser manuellement dans Shopify »). Les 50 fichiers locaux existent (vérifiés sur disque). Aucune URL inventée. Après import brouillon, téléverser chaque image manuellement ou héberger puis remplir `Image Src` avec l'URL publique réelle.

## Écart prix 99,99 (454)
Les prix du 454 (dont 99.99 et les hypothèses concepts) ne sont pas des prix vendables prouvés. Correction : `Variant Price = 0.00` sur les 454 et les 50 (Shopify attend un prix numérique; vide peut échouer/être interprété, 0.00 est explicite). Aucun 99.99 restant. Le vrai prix ne sera mis qu'après preuve fournisseur 15/15.

## Brouillon privé verrouillé (504 lignes)
- `Published = FALSE`, `Status = draft`
- `Variant Inventory Qty = 0`, `Variant Inventory Tracker = shopify`, `Variant Inventory Policy = deny` (pas de vente hors stock), `Variant Fulfillment Service = manual`
- `Variant Price = 0.00`
- Images : 454 → 254 URL `https://bellabay.ca/img/pinterest/….jpg` conservées avec `Image Position = 1` et alt; 200 concepts sans image (src/position/alt vides ensemble, aucune image IA comme produit). 50 premium → 0 URL, 50 références locales conservées dans le corps.

## Vérification script (relue après écriture)
Les deux fichiers : nombre de lignes exact (50/454), handles uniques, SKU uniques, Published FALSE partout, Status draft partout, inventaire 0 + deny partout, prix 0.00 partout, aucun 99.99, aucun alt/position sans source, `Image Src` seulement vide ou URL https image, titre/handle présents. **Tous les contrôles : PASS.** 50/50 fichiers locaux premium existent.

## Limites honnêtes
- Import Shopify réel non effectué ici (aucune publication, aucune dépense) : à importer en brouillon privé seulement, puis relire le rapport d'import Shopify.
- 0 produit vert 15/15, 0 vendable, 0 vente, 0 $ — ces CSV sont des brouillons en attente du résultat fournisseur, pas une mise en vente.
- Les 254 images URL sont des présentations catalogue, pas la preuve du produit réel livré.
