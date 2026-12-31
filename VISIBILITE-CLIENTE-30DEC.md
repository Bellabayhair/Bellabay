# Visibilité cliente potentielle — bellabay.ca — 30 déc. 2026

Test en lecture publique seulement (`browser.search` / `browser.open`), le 30 déc. 2026 vers 9 h 05 EST.
**Rien publié, rien mergé, rien dépensé, aucun achat test.**
**Visuel accueil verrouillé rose / doré / noir : non touché, aucune modification proposée à ce visuel.**
Vérité inchangée : **0 vente confirmée, 0 $, 0 commande, 0 paiement de bout en bout testé.**

## Verdict cliente en 30 secondes

Une cliente qui arrive par recherche ou par l'accueil voit une maison premium et beaucoup de portes, mais elle ne trouve pas vite les 3 produits réellement achetables vérifiés. Seul le Calculateur est visible sur le site parmi les 3. Le Guide des Fêtes 9,99 $ et le manuel V18 29,99 $ existent sur Payhip, mais ils sont absents des pages boutique / centre / produits numériques testées. En revanche, la cliente voit 7 produits numériques au centre, 140 formations Payhip et de grands programmes Academy à 2 500 $–10 000 $ : l'offre visible dépasse l'offre vérifiée, ce qui crée confusion et risque de surpromesse.

## Preuves — liens testés ce jour

### Parcours accueil → portes
- https://bellabay.ca — répond, crawl 13 h 56 UTC. Texte visible : « BELLA BAY — Maison de beauté », « Reine de la beauté, ça commence par ici », portes **BOUTIQUE / ACADEMY 32 cours · 884 h · certification interne / CENTRE D'ACHAT / 140 FORMATIONS / ROUTINE 5 ÉTAPES**. Aucun produit, aucun prix, aucun bouton d'achat direct sur l'accueil extrait.
- Porte BOUTIQUE → https://bellabay.ca/centre-achat.html#boutique — répond.
- Porte ACADEMY → https://bellabay.ca/academie.html — répond.
- Porte 140 FORMATIONS → https://bellabay.ca/formations.html — répond.

### Boutique / centre d'achat
- https://bellabay.ca/centre-achat.html — répond, crawl 14 h 05 UTC. Presque tous les rayons physiques : « en préparation », avec mention honnête qu'aucun article physique n'est en vente avant confirmation écrite du fournisseur, du prix livré, de la marge et des droits photo.
- Section « ARTICLES CONFIRMÉS À VENDRE » : 7 produits numériques Payhip affichés (Coloriage 800 pages 24,99 $, Coquille 14,99 $, Activités 6-8 ans 14,99 $, Guide entretien extensions 19,99 $, Journal beauté 12,99 $, Fiches clientes salon 24,99 $, **Calculateur de marge 24,99 $**).
- Recherche texte dans la page : **« Fêtes » = aucun résultat, « V18 » = aucun résultat.** Le Guide et V18 ne sont donc pas trouvables depuis le centre.
- Concours 250 $ CAD jusqu'au 7 janvier affiché sur la page (modalités à valider avant promotion, déjà signalé localement).
- https://bellabay.ca/boutique-client-eleve.html — répond, crawl 14 h 05 UTC. Produits physiques « Prix à confirmer avant paiement » / « ajoutables au panier », consultation 49 $/30 min, ambassadrices 10 %, programmes Academy 4 500 $ / 3 500 $ / 2 500 $ / 10 000 $, 21 modules 997 $, manuels 49,99 $ / 49,99 $ / 39,99 $. Aucun des 3 produits vérifiés mis en avant avec bouton d'achat direct dans le texte extrait.
- https://bellabay.ca/produits-numeriques.html — répond, crawl 14 h 05 UTC. 7 produits numériques + Santé & sécurité « pas encore en vente ». **Calculateur présent 24,99 $ ; Guide des Fêtes et V18 absents.**

### Academy
- https://bellabay.ca/academie.html — répond. 5 parcours, « 140 formations », « vidéos détaillées », « stage réel de 3 semaines à 1 mois », « 40 volumes par langue, 120 PDF FR/EN/IT » (6/12/6/10/6), manuels Coiffure/Esthétique 89 $ « Ajouter au panier », programme complet 500 h / 9 mois 10 000 $, vidéos 997 $ / module 69 $.
- Citation certification affichée : « reconnue comme formation » + « certificat reconnu au Québec, un examen final de validation au ministère sera exigé » — **surpromesse** : certification interne seulement.
- https://bellabay.ca/formations.html — répond. 140 fiches, toutes « PDF premium 16 pages · diagnostic · protocole pas à pas · exercices · checklist imprimable », prix en cycle 14,99 $–39,99 $ CAD, boutons Payhip. Répétitif, « checklist imprimable » contraire à la règle pas de fiches imprimables à la maison.

### Les 3 produits achetables vérifiés (Payhip, directs)
- Guide Maquillage des Fêtes — https://payhip.com/b/OBo3V — **On Sale, 9,99 $ CAD, InStock**, PDF 90 Ko, description complète (3 versions, erreurs/corrections, kit retouche, checklist écran, certification interne, bellabay.ca). Crawl 13 h 47 UTC.
- Manuel V18 mariée/soirée/photo — https://payhip.com/b/V2l1A — **On Sale, 29,99 $ CAD, InStock**, PDF 387 Ko. Description Payhip très courte : « Manuel Bella Bay Academy — certification interne. » seulement. Crawl 13 h 47 UTC.
- Calculateur de marge — https://payhip.com/b/P1iQ4 — **On Sale, 24,99 $ CAD, InStock**, HTML 577 Ko + PDF 428 Ko, « téléchargement automatique après paiement ». Crawl 13 h 47 UTC.
- Aucun achat, aucun checkout complété dans ce test : prix et disponibilité affichés seulement.

### Marketplace /mp — 404 confirmé ce jour
- https://bellabay.ca/mp/guide-fetes → **404**
- https://bellabay.ca/mp/manuel-v18 → **404**
- https://bellabay.ca/mp/calculateur-marge → **404**
Redirections préparées localement seulement (`marketplace-redirections-mp-30dec/_redirects`, test local 6/6 selon rapport local), non déployées. **Ne pas publier d'annonce Marketplace avec ces liens avant déploiement + test des 3 liens.**

### PR #37 / #38 — non mergées (source locale, non revérifiées en direct ici)
Selon `RAPPORT-GITHUB-NETLIFY-MARKETPLACE-30DEC-0855.md` (30 déc., 8 h 55 EST) : PR #37 (accueil/centre virtuel, zone verrouillée) ouverte, non mergée, aperçu Netlify seulement ; PR #38 (726 fichiers, titre « 727 » à corriger) ouverte, non mergée, sans `index.html`, `centre-virtuel.html`, `_redirects` ni `mp/*`. Production inchangée par ces PR. Aucun merge fait dans ce test.

### Visibilité recherche (browser.search, 30 déc.)
- « bellabay.ca Bella Bay Academy boutique » et « site:bellabay.ca Bella Bay » : premiers résultats = boutique-client-eleve.html puis academy-campus.html (crawl il y a 1 jour), puis pinky/ et magasins-500.html. **L'accueil bellabay.ca n'apparaît pas en tête dans ces résultats, et aucune page Payhip des 3 produits n'apparaît.**
- « Payhip Bella Bay Guide… » : aucun résultat Payhip direct ; on trouve un post Instagram du 22 déc. sur le Guide 9,99 $, puis campus/boutique. Une cliente qui cherche le produit par son nom ne tombe pas sur la page d'achat.
- Anciens posts sociaux de novembre (concours 25 déc., code -10 %) encore visibles en recherche : datés, à ne pas confondre avec l'offre actuelle.

## Frictions cliente, par impact

1. **Les 2 produits saisonniers/professionnels sont invisibles sur le site.** Guide 9,99 $ (Nouvel An, prix d'entrée) et V18 29,99 $ absents du centre, de la boutique et des produits numériques. La cliente ne peut les acheter que si on lui donne le lien Payhip direct.
2. **Trop de portes, pas de produit.** Accueil = 5 portes sans prix ni produit ; centre = des dizaines de rayons « en préparation » avant d'arriver aux articles confirmés en bas de page. Le temps avant le premier prix achetable est long.
3. **Offre visible > offre vérifiée.** 7 numériques + 140 formations + programmes 2 500 $–10 000 $ affichés, alors que la vérité vérifiée du mandat est 3 produits, 0 vente, vidéos 0/21 validées, aucun fournisseur physique vert. Risque cliente : payer pour ce qui n'est pas prouvé livrable ; risque Bella Bay : remboursement et perte de confiance.
4. **Prix manuels contradictoires.** 89 $/89 $/69 $ (centre/academie, « pas encore au panier » au centre mais « Ajouter au panier » à l'academie), 49,99 $/49,99 $/39,99 $ (boutique élève), 69 $/pack 199 $ (campus, via recherche). Une cliente qui compare les pages ne sait pas le vrai prix.
5. **Certification surpromise à l'Academy** (« reconnu au Québec », examen ministère) contre la règle certification interne seulement. À corriger avant toute promotion Academy.
6. **Structure Academy affichée ≠ structure Samira.** 40 volumes/langue, 6/12/6/10/6, contre 21 coiffure / 22 esthétique-cosmétologie-maquillage / vente-gestion 1 livre. Et « vidéos détaillées / stage réel » non prouvés.
7. **Description V18 Payhip trop pauvre** pour 29,99 $ : une ligne, aucun sommaire, aucun bénéfice, aucune mention téléchargement automatique. Le Guide, lui, est bien décrit — modèle à suivre.
8. **Liens Marketplace morts (404)** alors que les textes d'annonces sont prêts localement : publier maintenant enverrait les clientes sur une page introuvable.
9. **Recherche faible sur les produits** : ni l'accueil ni Payhip en tête ; les pages qui ressortent (boutique élève, campus) sont celles aux prix/programmes non vérifiés.
10. **Formations 140 uniformes** « PDF 16 pages, checklist imprimable » : effet catalogue générique, pas premium différencié, et contraire à la règle écran.

## Ajustements premium préparés localement seulement (rien publié)

À appliquer seulement après le « Oui » exact de Samira, un item à la fois. Aucun ne touche le visuel accueil verrouillé.

### P1 — Bloc « Achetables maintenant » à insérer en haut du centre et des produits numériques (texte exact prêt)
> **Disponibles maintenant — téléchargement automatique après paiement**
> Guide Maquillage des Fêtes en 15 minutes — 9,99 $ CAD + taxes — PDF — https://payhip.com/b/OBo3V
> Manuel V18 Maquillage de mariée, de soirée et pour la photographie — 29,99 $ CAD + taxes — PDF — https://payhip.com/b/V2l1A
> Calculateur de marge Bella Bay — 24,99 $ CAD + taxes — outil HTML + guide PDF 10 pages — https://payhip.com/b/P1iQ4
> Produits numériques Bella Bay Academy — bellabay.ca — Certification interne Bella Bay Academy. Aucun envoi postal.

### P2 — Description V18 Payhip enrichie (texte exact prêt, remplace la ligne unique)
> Manuel Bella Bay Academy V18 — Maquillage de mariée, de soirée et pour la photographie : préparation de la peau, tenue longue durée, corrections, retouches et rendu photo. Techniques professionnelles détaillées, erreurs à éviter et corrections. PDF, téléchargement automatique après paiement. 29,99 $ CAD + taxes. Certification interne Bella Bay Academy — Coiffure, Esthétique et Cosmétologie. bellabay.ca

### P3 — Correction certification Academy (texte exact prêt)
Remplacer la citation actuelle par :
> « Certification interne Bella Bay Academy — Coiffure, Esthétique et Cosmétologie. Formation privée en ligne ; aucun diplôme reconnu, DEP ou permis n'est promis. »
Et retirer « vidéos détaillées / stage réel / enseignante page exacte » tant que vidéos 0/21 validées et stage non prouvé, ou les passer en « en préparation ».

### P4 — Un seul prix manuels partout
Choisir un prix unique par manuel et l'appliquer centre + academie + boutique élève + campus, avec le même état panier partout (« pas encore au panier » ou bouton actif, pas les deux). Décision prix = Samira.

### P5 — Déployer les 3 redirections /mp puis tester
Fichier prêt : `marketplace-redirections-mp-30dec/_redirects`. Après déploiement autorisé : tester les 3 liens un par un (bon produit, bon prix 9,99/29,99/24,99, UTM visibles), puis seulement publier les annonces Marketplace une à une sur « Oui » exact par article.

### P6 — Visibilité recherche sans dépense
- Titre/description des pages produits numériques et centre incluant les 3 produits et prix (ex. « Guide Fêtes 9,99 $ · V18 29,99 $ · Calculateur 24,99 $ — Bella Bay »).
- Lier chaque produit depuis au moins 2 pages du site (centre + produits numériques) avec le nom exact du produit en texte de lien.
- Vérifier l'indexation accueil + produits dans Search Console (compte Samira, lecture seule d'abord).
- Ne pas promouvoir campus/boutique élève tant que prix et programmes n'y sont pas harmonisés.

### P7 — Réduire la friction centre sans toucher l'accueil
Remonter « Articles confirmés à vendre » (avec P1 en tête) avant les rayons « en préparation », ou ajouter un lien d'ancre visible « Voir les produits disponibles maintenant » en haut du centre. Les rayons en préparation restent, honnêtes, mais après l'offre réelle.

## Ce qui n'a pas été testé
Paiement de bout en bout, panier Payhip en action, code élève, Bella IA, jeux, formulaires, rendu mobile/bureau visuel (lecture texte seulement), GitHub/Netlify en direct (repris du rapport local 8 h 55). Un test visuel mobile + checkout exigera le navigateur live et une autorisation exacte.

## Décisions demandées à Samira (une à la fois)
1. « Oui insère le bloc Achetables maintenant (P1) au centre et aux produits numériques » — rend Guide + V18 trouvables.
2. « Oui remplace la description V18 Payhip par le texte P2 ».
3. « Oui déploie les 3 redirections /mp, puis teste les 3 liens ».
4. Prix manuels unique (P4) et correction certification (P3) : oui exact par item.
PR #37 : ne pas merger sans oui exact séparé après validation visuelle de l'aperçu. PR #38 : corriger 726/727 avant toute décision.

**État final de ce test : rapport local seulement, 0 publication, 0 merge, 0 dépense, 0 vente, 0 $.**
