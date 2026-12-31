# PR — Afficher les articles confirmés partout sur le site (préparation, rien poussé)

Branche proposée : `2026-12-30-afficher-articles-confirmes`
Base : `main` après merge PR #41 rayons (`077bb69a`).
Visuel accueil verrouillé, modèle Academy verrouillé, bloc 13 : **non touchés**.
Merge seulement sur oui exact séparé de Samira. Merge ≠ en ligne : revérifier production.

## Changements proposés (3 fichiers, aucun nouveau style)

1. **`academie.html`** — insérer `BLOC-ACADEMY-4-LIVRES-UNIQUES-PRET.html`
   (4 livres uniques, prix verrouillés 249,99 / 249,99 / 99,99 / 99,99 $ CAD + taxes,
   liens Payhip hMVAa / dfKwl / hVa9S / wtbWP, certification interne seulement)
   après la section Bibliothèque; retirer dans la même PR la section
   « À la pièce — Manuels Academy 89 $ / 89 $ » contradictoire.
   Retraits de surpromesses (120 PDF, 6/12/6/10/6 volumes, programme 10 000 $,
   wording ministère) : **PR séparée montrée à Samira**, pas dans celle-ci,
   pour garder cette PR simple et vérifiable.
2. **`centre-achat.html`** — retirer le doublon bas de page « ARTICLES CONFIRMÉS
   À VENDRE » (7 produits déjà dans le bloc 13 en tête) et les prix manuels
   contradictoires 89 / 89 / 69 $ (Academy + Bibliothèque). Aucun autre changement;
   rayons sauna/jacuzzi/cabanon PR #41 et filtre clics PR #40 intacts.
3. **`produits-numeriques.html`** — retirer les 7 fiches détaillées en doublon
   sous le bloc 13 et les mentions « imprimable »; « Santé & sécurité 14,99 $ »
   sans panier : retirer le prix ou la fiche (décision Samira sur le bloc montré).

## Ce qui n'est PAS ajouté, et pourquoi (honnête)

- Patchs yeux : 7 fiches affichées 21,99–27,99 $ bouton désactivé, aucun
  fournisseur/INCI/photo/GTIN — pas d'activation.
- Sauna / jacuzzi / cabanon : rayons « en préparation » PR #41, 0 programme
  d'affiliation vert, 0 lien exact — aucun bouton/prix/partenaire.
- CustomCat : réponse reçue, Lite gratuit sans stock/minimum, mais transport
  Québec 1–4 semaines, droits/taxes non inclus, pas de DDP, prix exacts après
  5–10 produits nommés — non vert, aucun article affiché.
- Physique général : 0 fournisseur 100 % vert. Seuls les 13 numériques
  Payhip sont confirmés achetables. 0 vente, 0 $.

## Test avant merge / après déploiement

- [ ] Academy : 4 livres prix exacts, 4 clics → fiches Payhip exactes, aucun 89 $.
- [ ] Centre + produits numériques : 13 produits une seule fois, 13 clics Payhip,
      aucun doublon 7, aucun prix 89/89/69 $.
- [ ] Clics catégories PR #40 : Homme = 0 perle, Femme/Enfant/Bijouterie/
      Animaux/Cuisine corrects, Café vide honnête.
- [ ] Rayons PR #41 visibles en production : Sauna / Jacuzzi / Cabanon.
- [ ] Accueil verrouillé inchangé, mobile + bureau.
