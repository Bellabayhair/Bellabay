# PR (brouillon, non créée) — Centre virtuel : style d'avant + image d'accueil de Samira

Base vérifiée le 30 déc. 08 h 47 : `main` tête `9ce92ded36bddc46deb7cb8121e54a3217c73429`
(29 déc. 2026). Style = celui de `26be3a620a5e` (27 déc., marbre noir rose gold),
plus la seule correction texte du 29 déc. sur la carte BB Everyday, préservée.
Titre proposé : `Centre virtuel: retour au style 26be3a6 + image accueil entree Bella Bay (capture Samira 30 dec)`

## Fichiers de la PR (2, aucun merge sans autorisation séparée de Samira)
1. `centre-virtuel.html` (racine) — copie exacte de `main` actuel (style 26be3a620a5e),
   **style d'avant restauré tel quel** (le style corrigé rejeté par Samira
   le 30 déc. est abandonné, conservé localement hors PR :
   `centre-virtuel.STYLE-ACTUEL-REJETE-30dec.html`).
   Seul changement vs `main` 9ce92de : 2 lignes, l'image d'accueil (diff régénéré).
   - `og:image` : `centre-hero-wow.webp` → `accueil-bella-bay-entree-30dec.webp`
   - fond plein écran (desktop + mobile) : `centre-hero-wow.webp` /
     `centre-hero-wow-mobile.webp` → `accueil-bella-bay-entree-30dec.webp`
   Aucune couleur, aucun CSS, aucun texte, aucun lien modifié.
2. `img/accueil-bella-bay-entree-30dec.webp` (nouveau, 984×1452) —
   entrée « MAISON DE BEAUTÉ / BELLA BAY / ENTRER », recadrée de la
   capture envoyée par Samira le 30 déc. 07 h 47
   (`Screenshot_20261230-074743_16_g5n3.png`, recadrage 30,503–276,866,
   agrandie ×4). Source petite (246×363) : netteté limitée, à remplacer
   par l'image originale haute résolution si Samira la fournit.

Capture 07 h 48 (coquillage BB « LE GRAND MAGASIN VIRTUEL ») conservée
localement (`capture-074805-coquillage-bb-30dec.webp`), non incluse dans
la PR car non référencée par la page d'avant.

## À vérifier avant merge
- Aperçu Netlify mobile + bureau : cadrage `object-fit:cover` /
  `object-position:50% 36%` de l'image portrait, lisibilité du titre
  par-dessus l'enseigne BELLA BAY déjà dans l'image.
- Validation visuelle exacte de Samira sur l'avant/après.
- Merge seulement sur son autorisation explicite séparée.

## Blocage vérifié avant publication (30 déc. 08 h 47)
- Branche proposée `centre-virtuel-accueil-30dec` : absente (404 list_commits).
- Aucune PR ouverte sur ce sujet (ouvertes : #23, #10, #9, #8).
- `img/accueil-bella-bay-entree-30dec.webp` absent de `main`.
- Le connecteur GitHub (`push_files` / snapshot) ne pousse que de l'UTF-8,
  aucun binaire : le WebP (153 656 octets) ne peut pas partir par ce canal.
  Publier le HTML seul donnerait une image de fond cassée — non fait.
- Séquence exacte avec Samira présente (3 approbations connecteur) :
  1. créer la branche `centre-virtuel-accueil-30dec` depuis `main`;
  2. téléverser le WebP sur cette branche via l'interface Web GitHub
     (session navigateur, fichier `pr-files/img/accueil-bella-bay-entree-30dec.webp`);
  3. pousser `centre-virtuel.html` seul via `push-files` (manifest 1 fichier);
  4. créer la PR en **brouillon** (draft), relire la PR, vérifier l'aperçu
     Netlify mobile + bureau. Aucun merge sans autorisation séparée de Samira.
- Alternative texte seulement (SVG avec image intégrée en base64) possible par
  le connecteur, mais change la référence/og:image : seulement sur oui exact.
