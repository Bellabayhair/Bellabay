# PR — Rayons Sauna · Jacuzzi · Cabanon (en préparation honnête)

Demandé par Samira le 30 décembre 2026 : rajouter les rayons sauna, jacuzzi et
cabanon au centre d'achat, simple et clair.

## Changement (1 fichier : `centre-achat.html`)
- Porte « Sauna · Jacuzzi · Cabanon » insérée après le bloc 13 produits
  achetables, avant la Boutique (le bloc 8 portes du centre simple n'est pas
  encore dans main; ces rayons deviendront sa 9e porte quand il sera mergé),
  sous-catégories Sauna / Jacuzzi et spa / Cabanon et extérieur
  (3 choix maximum, simple et clair).
- 3 sections rayons `#rayon-sauna`, `#rayon-jacuzzi`, `#rayon-cabanon`,
  « en préparation » honnête, divulgation d'affiliation en français,
  rappel permis municipal pour le cabanon.
- Clics coordonnés : chaque libellé pointe vers son propre rayon,
  aucun `catalogue.html` nu (bug hommes → perles, PR #40).
- Visuel verrouillé inchangé : classes `.chips/.chip` existantes,
  aucun style, aucune image, aucune couleur nouvelle.
- Accueil et nouveau modèle Academy verrouillés non touchés.
- Bloc 13 produits achetables inchangé.

## Vérité commerciale (à ne pas gonfler)
- 0 programme d'affiliation sauna/jacuzzi/cabanon VERT au 30 déc. 2026,
  0 lien affilié exact en main, 0 produit vert, 0 vente, 0 $.
- Donc aucun bouton Acheter, aucun prix, aucune marque présentée comme
  partenaire dans ces rayons. Le bouton n'apparaîtra que par SKU vert :
  programme approuvé + lien exact + certification électrique canadienne
  (cCSA/cUL/cETL) + français (manuel/étiquettes/garantie) +
  livraison/retours Québec par écrit + oui exact de Samira.
- Pistes ORANGE déjà documentées (rapports 30 déc. soir) : sauna
  SaunaCloud / RecoSauna Awin / Sunlighten Awin; jacuzzi Polar Hot Tubs /
  Arctic Spas; cabanon Aosom Canada Awin / Sunjoy Canada. Aucune candidature
  envoyée par cette PR.

## Test avant merge
- Clic porte → 3 sous-catégories; clic Sauna → section sauna seulement;
  idem jacuzzi, cabanon; aucun clic vers les perles ni le catalogue nu.
- Mobile + bureau; ancres visibles sous l'en-tête fixe.
- Après merge + déploiement : revérifier en production avant d'annoncer
  les rayons en ligne (merge ≠ en ligne, leçon Netlify 30 déc.).
