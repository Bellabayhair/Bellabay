# Afficher les articles confirmés sur le site — préparation PR — 30 déc. 2026 soir

**Préparation seulement : rien poussé, rien mergé, rien publié, aucun frais.
Visuel accueil et modèle Academy verrouillés non touchés. Vérité : 13 produits
numériques confirmés achetables, 0 vente, 0 $ encaissé, 0 fournisseur physique vert.**

Vérification lecture publique 30 déc. 2026 ~20 h 05 EST (31 déc. 01 h 05 UTC) :
centre-achat crawl 00 h 55 UTC, produits-numeriques et academie crawl 01 h 05 UTC.
Lecture de page seulement : aucun clic panier, aucun checkout, hébergeur/DNS
non prouvés (Netlify crédits en pause rapporté, bloc 13 pourtant visible —
ne pas annoncer l'hébergeur sans compte connecté).

## Déjà affiché en production lue ✔

- **Centre d'achat** https://bellabay.ca/centre-achat.html — en tête
  « Tous les produits Bella Bay achetables maintenant » : **13/13 produits,
  prix exacts CAD + taxes, 13 boutons Payhip** (Guide 9,99 / V18 29,99 /
  Calculateur 24,99 / Coiffure 249,99 / Esthétique 249,99 / Vente Gestion 99,99 /
  Technologie 99,99 / Coloriage 24,99 / Coquille 14,99 / Activités 14,99 /
  Extensions 19,99 / Journal 12,99 / Fiches 24,99 $).
- **Produits numériques** https://bellabay.ca/produits-numeriques.html — même
  bloc 13 en tête, prix exacts, 13 boutons Payhip. ✔
- Rayons physiques du centre : « en préparation » honnête, aucun faux panier.

## Pas encore affiché / écarts prouvés

- **Academy** https://bellabay.ca/academie.html : **aucun des 4 livres uniques
  affiché**; à la place « Manuels Academy Coiffure 89 $ / Esthétique 89 $ »
  avec Ajouter au panier, contraires aux prix verrouillés 249,99/249,99 $;
  surpromesses toujours en ligne (140 formations vidéos/stage, 120 PDF,
  volumes 6/12/6/10/6 vs structure verrouillée 21/22/1/langues/technologie,
  programme 10 000 $, wording ministère vs certification interne, vidéos 0/21).
- **Doublons** : centre bas de page « ARTICLES CONFIRMÉS À VENDRE » répète
  7 des 13 + prix 89/89/69 $ même page; produits-numeriques répète 7 fiches
  détaillées + mentions « imprimable » + Santé & sécurité 14,99 $ sans panier.
- **Rayons sauna/jacuzzi/cabanon** : PR #41 mergée, **pas visibles** dans le
  crawl centre 00 h 55 UTC (aucune occurrence « Sauna ») — déploiement en retard,
  merge ≠ en ligne.
- **Clics catégories PR #40** : non prouvables par lecture (filtre JS) —
  test clic par clic navigateur parent requis (Homme = 0 perle, etc.).

## Non affichable honnêtement maintenant

- Patchs yeux : 7 fiches 21,99–27,99 $ bouton désactivé, fournisseur/INCI/
  photo réelle/GTIN/FR-EN manquants; candidature Face Pilates soumise,
  confirmation attendue.
- Sauna/jacuzzi/cabanon : 0 programme affiliation vert, 0 lien exact.
- CustomCat (capture Samira 20 h 03) : répondu, Lite gratuit sans stock/
  minimum, mais transport Québec 1–4 semaines, droits/taxes non inclus,
  pas de DDP, prix exacts après 5–10 produits — **non vert**, aucun article.
- Physique : 0 vert, 454 fiches ROUGE, collection Luxury non achetable,
  Robotime DP002 / Maurina en attente réponse écrite.

## Préparé dans ce dossier (vérifié par script)

- `BLOC-ACADEMY-4-LIVRES-UNIQUES-PRET.html` — 4 cartes, 4 liens Payhip exacts
  (hMVAa/dfKwl/hVa9S/wtbWP), prix 249,99/249,99/99,99/99,99 $ CAD + taxes,
  certification interne, classes bb-* existantes, aucun nouveau style.
- `PR-BODY-AFFICHER-ARTICLES-CONFIRMES.md` — PR 3 fichiers : Academy bloc 4
  livres + retrait 89 $, centre retrait doublon 7 + prix 89/89/69 $,
  produits-numeriques retrait doublons/imprimables; surpromesses Academy en
  PR séparée montrée à Samira; checklist test clic par clic.
- `ARTICLES-CONFIRMES-AFFICHAGE-PAR-PAGE-30DEC.csv` — 13 confirmés par page
  + patchs/rayons/CustomCat non confirmés.

## Suite interactive (Samira présente)

Oui exact de Samira sur ce périmètre → branche + insertion 3 fichiers + PR
(approbations une par une) → test clic par clic → merge sur oui séparé →
revérifier production Academy/centre/produits + rayons PR #41 + clics PR #40
avant d'annoncer « affiché en ligne ». Hébergeur/DNS à confirmer en compte
connecté par le parent (Cloudflare Google en attente).
