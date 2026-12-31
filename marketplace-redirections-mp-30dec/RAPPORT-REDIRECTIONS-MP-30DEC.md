# Marketplace — redirections bellabay.ca/mp/* — préparées et testées en local — 30 déc. 2026

**Rien publié, rien déployé, aucun frais.** Déploiement seulement après le « Oui » exact de Samira (phrase ci-dessous).

## Les 3 redirections (produits Payhip réellement achetables)

| Lien affiché (annonce Marketplace) | Redirige 302 vers | Prix vérifié Payhip le 30 déc. |
|---|---|---|
| `https://bellabay.ca/mp/guide-fetes` | `https://payhip.com/b/OBo3V?utm_source=facebook&utm_medium=marketplace&utm_campaign=guide_fetes_2026&utm_content=listing_guide` | Guide Maquillage des Fêtes — 9,99 $ CAD, InStock |
| `https://bellabay.ca/mp/manuel-v18` | `https://payhip.com/b/V2l1A?utm_source=facebook&utm_medium=marketplace&utm_campaign=v18_2026&utm_content=listing_v18` | V18 Maquillage de mariée/soirée/photo — 29,99 $ CAD, InStock |
| `https://bellabay.ca/mp/calculateur-marge` | `https://payhip.com/b/P1iQ4?utm_source=facebook&utm_medium=marketplace&utm_campaign=calculateur_marge&utm_content=listing_calculateur` | Calculateur de marge — 24,99 $ CAD, InStock |

Variantes avec `/` final incluses. Jamais la page d'accueil, jamais un lien générique : chaque slug va au produit précis, UTM Marketplace intégrés.

## État vérifié
- **En ligne aujourd'hui : pas encore déployées.** `https://bellabay.ca/mp/guide-fetes` répond 404 (vérifié le 30 déc. 2026). Les annonces Marketplace ne doivent donc pas partir avant le déploiement + test des 3 liens.
- **Cibles Payhip : vivantes et correctes** (3 pages relues le 30 déc., bons produits, bons prix CAD, InStock). Aucun achat testé, 0 commande — inchangé.
- **Test local : 6/6 exact.** `test_redirections.py` (serveur 127.0.0.1, simulation Netlify) : les 3 slugs + variantes `/` → 302 avec `Location` exacte caractère pour caractère ; `/academie` → 200 conservé ; `/mp/inconnu` → 404 (aucune redirection fourre-tout).

## Fichiers prêts (ce dossier)
- `_redirects` — **option recommandée** (format Netlify, déjà utilisé par le site). Fusionne les règles existantes `/academie` et `/academie.html` (vues dans `site/publish-academie-accueil/_redirects`) + les 6 lignes `/mp/…`.
- `netlify-toml-alternative.txt` — même chose en `[[redirects]]` si on préfère netlify.toml. **Une seule source, pas les deux.**
- `fallback-html/mp/*.html` — pages de redirection (meta refresh + JS, rose poudré/magenta/doré, noindex) **seulement si** `_redirects` ne peut pas être déployé. Ne pas déployer en même temps que `_redirects` : un fichier statique `/mp/<slug>.html` peut masquer la règle Netlify.
- `test_redirections.py` — relançable : `python3 test_redirections.py`.

## Déploiement (après le Oui exact, dans cet ordre)
1. Comparer avec le `_redirects` réellement en production sur bellabay.ca et conserver toute règle de production absente du fichier préparé — ne jamais écraser à l'aveugle (la file GitHub de 659 fichiers en attente peut aussi contenir un `_redirects` plus récent : vérifier avant fusion).
2. Déployer le `_redirects` fusionné à la racine du site publié (via la session GitHub/Netlify habituelle, avec Samira présente pour les approbations).
3. Test obligatoire 3 clics : chaque `bellabay.ca/mp/…` atterrit sur la bonne page Payhip, bon prix (9,99 / 29,99 / 24,99 $ CAD), UTM visibles. Si un lien échoue, corriger la redirection avant toute annonce.
4. Seulement ensuite : publier les annonces Marketplace une par une (textes exacts dans `../MARKETPLACE-LIENS-EXACTS-30DEC.md`), chacune avec son propre « Oui » exact.

## Phrase d'autorisation exacte à demander à Samira
> « Oui déploie les 3 redirections bellabay.ca/mp/ (guide-fetes, manuel-v18, calculateur-marge) vers Payhip, puis teste les 3 liens. »

Ce Oui couvre le déploiement des redirections seulement — pas la publication des annonces Marketplace, qui reste un Oui exact par article.
