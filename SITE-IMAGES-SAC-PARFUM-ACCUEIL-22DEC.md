# Site Bella Bay — images sac, parfum/beauté et accueil — 22 décembre 2026

## Résultat

Staging prêt pour branche/PR, **non publié en direct** dans cette mission.

Priorité respectée : **accueil du site web bellabay.ca aussi, pas juste Academy**. L’image d’accueil du site est complète, non zoomée, avec options carrées par-dessus. Les univers sac et beauté/parfum sont ajoutés sous l’accueil en présentation seulement.

## Images sources inspectées visuellement

1. **Sac à main / bijoux**
   - Source : `bb-everyday/designs-v2/media-generation-bb-women-sac-bijoux-v2-0-8eb1ab3c-454a-4806-96a0-4ff5e89a50cb.png`
   - PNG 1920×1280, 2 300 429 octets.
   - Contenu : sac rose poudré vers magenta, chaîne et fermoir dorés, colliers, bracelets, boucles d’oreilles, texte « BB Women / BELLA BAY / QUALITÉ 5 ÉTOILES / Collection Premium ».
   - Staging : `img/bb-women-sac-bijoux.svg`, JPEG intégré 1600×1067, 281 996 octets.

2. **Parfum / beauté**
   - Source : `bb-everyday/designs-v2/media-generation-bb-beauty-0-443edec0-70e1-426e-9ff2-4597b5e310cc.webp`
   - WebP 1920×1280, 466 950 octets.
   - Contenu réel : trousse de beauté rose poudré vers magenta, miroir doré, fleurs, texte « BB BEAUTY / BELLA BAY ».
   - **Aucun flacon de parfum n’est visible dans cette image.** Le libellé staging dit « BB Beauty — beauté et parfum » comme univers, sans prétendre montrer un parfum réel.
   - Staging : `img/bb-beauty.svg`, JPEG intégré 1600×1067, 302 884 octets.

3. **Accueil du site**
   - Source : `bb-everyday/designs-v2/media-generation-bella-bay-accueil-site-vertica-0-5eaba33b-4903-4263-803b-21ad7ac248a8.webp`
   - WebP 1152×2048, 411 404 octets.
   - Contenu : boutique/académie rose poudré, magenta et doré, comptoir Bella Bay Academy, extensions et produits sur le comptoir, mention « 5 ÉTOILES », grande zone rose pâle au bas.
   - Staging : `accueil-site.svg`, JPEG intégré 1080×1920, 314 072 octets.
   - Affichage : largeur 100 %, hauteur automatique, aucune hauteur forcée ni recadrage CSS; image complète non zoomée.

## Fichiers staging prêts

Dossier : `site/publish-images-sac-parfum-accueil-22dec/`

Chemins relatifs au dépôt, dans le manifeste NUL `site/publish-images-sac-parfum-accueil-22dec.paths` :

- `accueil-2026.js` — 3 130 octets, syntaxe JavaScript vérifiée (`node --check` OK).
- `accueil-site.svg` — 314 072 octets, XML vérifié.
- `img/bb-women-sac-bijoux.svg` — 281 996 octets, XML vérifié.
- `img/bb-beauty.svg` — 302 884 octets, XML vérifié.

Total des 4 fichiers à pousser : 902 082 octets.

Fichiers d’appui :

- `site/publish-images-sac-parfum-accueil-22dec/manifest.json`
- `site/publish-images-sac-parfum-accueil-22dec/preview.html` (aperçu local seulement, hors manifeste de poussée)
- `site/publish-images-sac-parfum-accueil-22dec.commit-message.txt`
- `site/publish-images-sac-parfum-accueil-22dec.pr-body.txt`

Le format SVG avec JPEG intégré suit le précédent local `accueil-site.svg` et permet une poussée texte UTF-8 par le connecteur GitHub, contrairement aux PNG/WebP binaires.

## Intégration préparée

`accueil-2026.js` ne s’exécute que sur `/` et `/index.html` :

- hero accueil site `/accueil-site.svg?v=20261222`, image complète;
- options carrées : Voir Boutique, Voir Academy, Espace client, Campus;
- section « Les univers Bella Bay » sous le hero;
- carte BB Women sac/bijoux;
- carte BB Beauty beauté/parfum;
- cadres dorés rectangulaires, aucun arrondi;
- aucun prix, aucun bouton d’achat, aucun stock, aucune livraison promise;
- mention explicite « Présentation de l’univers Bella Bay ».

Ces images sont des présentations. Elles ne prouvent ni article réel livrable, ni fournisseur, ni conformité, ni produit vendable.

## Blocages exacts avant publication

1. **GitHub 429** : une limite temporaire de lecture GitHub a été rencontrée plus tôt le 22 décembre. Elle n’a pas été contournée dans cette mission; aucune nouvelle lecture GitHub en rafale n’a été lancée.
2. **Branche/PR non créées ici** : le staging est prêt, mais la poussée exige les approbations interactives de Samira dans la session parente (branche, commit, PR), puis relecture de la PR.
3. **Fusion/déploiement non faits** : même après PR, il faudra valider l’aperçu, fusionner seulement après accord, puis vérifier le rendu réel mobile et ordinateur sur bellabay.ca.
4. **Mentions « 5 étoiles »** : présentes dans l’image sac (« QUALITÉ 5 ÉTOILES ») et l’image accueil (« 5 ÉTOILES »). À valider par Samira avant publication; ne pas les présenter comme certification externe prouvée.
5. **Parfum** : l’image BB Beauty ne montre pas de flacon de parfum. Si Samira veut un vrai visuel parfum, il faudra une autre image; sinon garder le libellé d’univers beauté/parfum sans affirmation produit.
6. **Zone pâle au bas de l’accueil** : conservée pour ne pas zoomer/recadrer. Les options sont posées par-dessus le bas, conformément au modèle existant.

## Prochaine action unique

Session interactive Samira : approuver branche, poussée des 4 fichiers du manifeste et création PR; relire l’aperçu; décider des mentions « 5 étoiles » et du libellé parfum; fusionner seulement après validation, puis vérifier bellabay.ca en direct.
