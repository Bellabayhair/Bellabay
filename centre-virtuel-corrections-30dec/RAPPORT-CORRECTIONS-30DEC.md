# Centre virtuel — corrections lisibilité / magasinage (30 déc. 2026)

## Source inspectée (lecture seule)
- Repo `Bellabayhair/Bellabay`, fichier `centre-virtuel.html`, commit
  `26be3a620a5e1a8880a662acc3c5f5136d117685` (27 déc. 2026, github-actions[bot],
  « un seul gros univers marbre noir rose gold partout… »), blob
  `037727483a4f6398a41131003f80866917a98281`, 30 349 caractères / 273 lignes.
- Aucun `centre-virtuel.html` local avant cette tâche (seuls la visite virtuelle
  ts-spaces et un HTML 17 Mo dans user/files, différents). Original téléchargé
  en lecture seule comme référence, non modifié.
- CSS externe lié `bella-univers-unique.css?v=20261227` lu aussi (3 101 car.) :
  barre univers collante + badge coquillage, inchangé par cette correction.
- **Aucune écriture distante, aucune branche, aucun commit, aucune PR, aucun merge.**

## Problèmes relevés dans l'original
1. Texte petit et espacé sur image : eyebrow 0,72 rem / lettres 0,42 em,
   badges 0,66 rem, « Entrer → » 0,76 rem sans zone tactile.
2. Verre noir à 46–58 % d'opacité : cartes peu lisibles sur fond photo clair.
3. Confusion magasinage : « Prêt », « Pilote », « Bientôt », « Découvrir »
   mélangés sans légende; la porte Boutique partait vers `/` sans rayons.
4. Recherche : sensible aux accents, filtre par sous-chaîne de catégorie,
   aucun compteur, aucun état vide, section Academy toujours affichée pendant
   une recherche, chips sans `aria-pressed`, pas de focus visible renforcé.
5. Aucun rayon cils / trousses / extensions identifiable dans la boutique.

## Corrections stagées (1 seul fichier pour la PR)
Fichier : `pr-files/centre-virtuel.html` (40 647 car., +10 298; diff 203 lignes)

**Visuel verrouillé inchangé — vérifié par script**
- 0 nouvelle couleur hex, 0 couleur retirée : rose `#f6dbe3`, doré
  `#e8cf98`/`#c9a45c`, noir `#070405` identiques.
- Images hero/logo et `srcset` mobile identiques; aucun lien d'origine retiré
  (seuls ajouts : ancres internes + liens déjà existants `/`, `/academie.html`,
  `/onglerie.html` réutilisés dans les onglets).

**Lisibilité**
- Verre noir existant renforcé (cartes 72 %, barre/conditions 86 % d'opacité,
  même teinte), texte cartes 1,06 rem / interligne 1,65 en blanc rosé existant.
- Étiquettes plus grandes, espacement des lettres réduit, prix 1,35 rem.
- Cibles tactiles ≥ 48 px (portes, chips, panier, « Entrer », onglets 52 px),
  focus visible doré 3 px, lien d'évitement « Aller directement aux magasins ».

**Magasinage facile**
- Phrase d'entrée claire : « Prêt à acheter = paiement maintenant.
  Découvrir = ouverture en préparation, aucun achat proposé », répétée en
  légende sous les filtres. Filtre renommé « Prêt à acheter ».
- **Boutique BB par rayon, 6 onglets** (clavier flèches/Home/End, ARIA
  tablist) : Numérique prêt (défaut, seul achat immédiat → ancre prix),
  Cils, Trousses, Extensions & perruques, Accessoires & tabliers, Onglerie.
  Cils/trousses/extensions affichés honnêtement « En préparation » : aucun
  prix ni achat avant vraie photo, prix CAD exact et fournisseur confirmé
  (cohérent avec 0 produit vert / trousses 0/313 au 30 déc.).
- Recherche insensible aux accents, catégories exactes, compteur
  « N magasins affichés » en `aria-live`, état vide avec bouton
  « Effacer la recherche », Academy masquée pendant une recherche texte.
- Porte « Boutique » renommée « Boutique BB — Magasiner par rayon » → ancre
  onglets; libellés Onglerie/BB Everyday précisés, mêmes destinations.

## Validation faite localement
- HTML parsé sans erreur, 20 id uniques, 3 ancres internes résolues,
  6 onglets / 6 panneaux, JS inline `node --check` OK.
- Non fait : rendu visuel navigateur (pas de Chromium local; images en chemins
  absolus du site). À vérifier sur l'aperçu Netlify de la PR, mobile + bureau,
  avant tout merge.

## Points de vérité NON tranchés par cette correction (à valider avant merge)
Le texte d'origine est conservé tel quel sur ces points; cette tâche ne les
re-vérifie pas : badges « Prêt » et liens Payhip nombreux, Pinky Sécurité
99 $/306 $, « 750 produits », « 400 produits », Academy « 32 cours, 884 h,
9 modules » (mémoire : 21 modules, vidéos 0/21), « 5,0/5 », numéro WhatsApp
déjà présent sur la page. Ne pas présenter la page corrigée comme preuve que
ces articles sont vendables.

## Approbations requises, dans l'ordre
1. **Samira** : valider le visuel exact (cette version; idéalement aperçu
   avant/après) — exigence premium, rien publié sans son oui sur cet item.
2. **Session interactive GitHub avec Samira présente** : approbations fraîches
   pour créer la branche, pousser `centre-virtuel.html` (1 fichier), créer la
   PR (historiquement 3–4 approbations; les lancées en son absence ont expiré).
3. **Vérification aperçu Netlify** mobile/bureau + liens/prix Payhip, avant merge.
4. **Merge** : autorisation explicite séparée de Samira, non incluse ici.
   Cils/trousses/extensions ne deviennent « Prêt à acheter » qu'après
   fournisseur + photo réelle + prix CAD confirmés par écrit.

---

## Mise à jour 30 déc. 08 h 22 — retour au style d'avant + image Samira
Samira : style actuel rejeté (« détruit »), revenir comme avant
26be3a620a5e, remplacer l'image d'accueil par sa capture 07 h 47.
Fait localement, rien publié, aucune PR créée, aucun merge :
- `pr-files/centre-virtuel.html` = version 26be3a620a5e exacte, sauf
  2 lignes d'image (og:image + fond desktop/mobile). Diff complet :
  `centre-virtuel.diff`. Style corrigé rejeté sauvegardé hors PR.
- `pr-files/img/accueil-bella-bay-entree-30dec.webp` : recadrage de
  `Screenshot_20261230-074743_16_g5n3.png` (entrée BELLA BAY / ENTRER).
- Capture 07 h 48 coquillage BB recadrée localement, hors PR.
- Avant/après : `AVANT-APRES-ACCUEIL-30DEC.html` + `.png`.
- PR prête à créer (2 fichiers) : voir `PR-BODY.md`. Approbations
  GitHub avec Samira présente requises; merge séparé seulement.
