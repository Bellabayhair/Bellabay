# Articles confirmés affichés — site et partout ailleurs — 30 déc. 2026 soir

**Vérification par lecture de page publique (browser.open/search seulement, aucun navigateur
connecté, aucun clic panier, aucun achat) le 30 déc. 2026 à 19 h 16 EST
(31 déc. 00 h 16 UTC, heure de crawl affichée par l'outil).**
Rien publié, rien envoyé, aucun frais. Visuel accueil rose doré noir verrouillé : non touché.
**0 vente, 0 $ encaissé, 0 paiement bout-en-bout testé.**

Sources locales lues : `audit-produits-site-30dec/RAPPORT-AUDIT-TOUS-PRODUITS-SITE-30DEC.md`
+ CSV, `centre-simple-30dec/RAPPORT-CENTRE-SIMPLE-30DEC.md`,
`continue-30dec-1723/RAPPORT-CONTINUE-DEPLOIEMENT-CENTRE-TRAFIC-FOURNISSEURS-30DEC.md`,
`TEXTES-TRAFIC-GRATUIT-30DEC.md`, `continue-30dec/trafic/00-RAPPORT-TRAFIC-VAGUE2-30DEC.md`.

## ⚠ Écart majeur avec le contexte transmis — à trancher par le parent

Le contexte disait : bloc 13 mergé (PR #39) + clics (PR #40), mais Netlify production en
pause (crédits épuisés), version publiée 18 déc., bloc 13/clics **pas** en ligne.
Le rapport de 17 h 23 EST disait la même chose (centre = 7 produits seulement).

**À 19 h 16 EST, la lecture publique montre le contraire** : `centre-achat.html` ET
`produits-numeriques.html` affichent en tête « Tous les produits Bella Bay achetables
maintenant » avec les **13 produits, prix exacts, boutons « Ajouter au panier » Payhip**.
Donc entre 17 h 23 et 19 h 16, quelque chose a déployé (Netlify repris, aperçu Cloudflare
branché, ou autre) — **la lecture de page ne dit pas quel hébergeur sert bellabay.ca**.
Ne pas annoncer « Cloudflare en ligne » ni « Netlify toujours en pause » sans vérification
compte connecté (navigateur du parent) : hébergeur actuel, DNS inchangé ou non, crédits,
branche déployée. Le bloc 13 est **affiché en production lue**, c'est le fait prouvé ici.

## 1. Confirmés achetables — Payhip, 13/13 revérifiés à 19 h 16 EST

Tous : **On Sale, InStock, prix CAD exact, fichier livrable affiché**. Taxes en sus
(les 4 livres uniques précisent « taxes +5 % en sus » sur leur fiche).

| # | Produit (titre fiche Payhip) | Prix CAD + taxes | Lien exact | Fichier |
|---|---|---|---|---|
| 1 | Maquillage des Fêtes en 15 minutes | 9,99 $ | https://payhip.com/b/OBo3V | PDF 90 Ko |
| 2 | V18 Maquillage de mariée, de soirée et pour la photographie | 29,99 $ | https://payhip.com/b/V2l1A | PDF 387 Ko |
| 3 | Bella Bay — Calculateur de marge | 24,99 $ | https://payhip.com/b/P1iQ4 | HTML 577 Ko + PDF 428 Ko |
| 4 | Bella Bay Academy Coiffure Livre Unique | 249,99 $ | https://payhip.com/b/hMVAa | PDF 18 Mo |
| 5 | Bella Bay Academy Esthétique Cosmétologie Livre Unique | 249,99 $ | https://payhip.com/b/dfKwl | PDF 17 Mo |
| 6 | Bella Bay Academy Vente Gestion Livre Unique | 99,99 $ | https://payhip.com/b/hVa9S | PDF 8 Mo |
| 7 | Bella Bay Academy Technologie Livre Unique | 99,99 $ | https://payhip.com/b/wtbWP | PDF 2 Mo |
| 8 | BB Kids World — Livre de coloriage 800 pages | 24,99 $ | https://payhip.com/b/5LTkD | PDF 19 Mo |
| 9 | BB Kids Story — Coquille et ses amis : aventures à colorier | 14,99 $ | https://payhip.com/b/76kbT | PDF 7 Mo |
| 10 | BB Kids — Activités imprimables 6-8 ans | 14,99 $ | https://payhip.com/b/XwzyH | PDF 9 Mo |
| 11 | Bella Bay — Guide d'entretien des extensions | 19,99 $ | https://payhip.com/b/p2Qrs | PDF 4 Mo |
| 12 | ⚠ BB428 — Journal Personnel \| Personal Journal — PDF | 12,99 $ | https://payhip.com/b/pS94r | PDF 819 Ko |
| 13 | Bella Bay — Fiches clientes salon | 24,99 $ | https://payhip.com/b/KgpbQ | PDF 536 Ko |

Écarts fiche Payhip : **#12 titre non harmonisé** (site dit « Journal beauté 30 jours »,
Payhip dit « BB428 — Journal Personnel », description « imprimez-le à la maison »);
mentions « imprimables » sur #8, #10 et site, contraires à la règle Samira
(pas de fiches imprimables maison) — à corriger avant promotion de ces items.

## 2. Affichés en production lue à 19 h 16 EST

### Accueil https://bellabay.ca — intact, aucun produit
« MAISON DE BEAUTÉ / BELLA BAY / ENTRER », portes Boutique / Academy / Centre d'achat /
140 formations / Routine 5 étapes. Visuel verrouillé respecté en lecture texte.
Écart : « 140 FORMATIONS — Ajouter au panier » sur l'accueil alors que les 140 fiches
ne sont pas vérifiées une à une (voir §4).

### Centre https://bellabay.ca/centre-achat.html — bloc 13 EN LIGNE + doublons anciens
- **En tête : les 13 produits, prix exacts + taxes, 13 boutons Payhip** (Guide 9,99 /
  V18 29,99 / Calculateur 24,99 / Coiffure 249,99 / Esthétique 249,99 / Vente Gestion
  99,99 / Technologie 99,99 / Coloriage 24,99 / Coquille 14,99 / Activités 14,99 /
  Extensions 19,99 / Journal 12,99 / Fiches 24,99 $ CAD).
- **Doublon** : plus bas, « ARTICLES CONFIRMÉS À VENDRE » répète 7 des 13
  (coloriage, Coquille, activités, extensions, journal, fiches, calculateur) et
  « MON PANIER — 7 produits numériques prêts » contredit le bloc 13.
- **Prix contradictoires toujours affichés** : « Manuel Academy beauté — Coiffure 89 $,
  Esthétique 89 $, Cosmétologie/Vente/Gestion 69 $ CAD… pas encore au panier »,
  contre livres uniques verrouillés 249,99/249,99/99,99/99,99 $ du bloc 13 même page.
- Rayons physiques (vêtements, bijouterie, animaux, maison, cuisine, café, parfumerie,
  BB Clothing, BB Everyday, sport) : « en préparation » honnête, aucun faux panier. ✔
- Doublons « CINÉMA BB KIDS » ×2 ; concours 250 $ WhatsApp (modalités à valider).

### Produits numériques https://bellabay.ca/produits-numeriques.html — bloc 13 EN LIGNE + doublons
- **En tête : les 13 produits, prix exacts + taxes, 13 boutons Payhip.** ✔
- **Doublon** : 7 fiches détaillées répétées sous le bloc (coloriage, Coquille,
  extensions, journal, fiches, calculateur, activités) avec mentions « imprimable ».
- « Santé & sécurité en beauté 14,99 $ — pas encore en vente, aucun paiement demandé » :
  honnête mais prix affiché sans panier; garder sans prix ou retirer.

### Academy https://bellabay.ca/academie.html — les 4 livres uniques ABSENTS
- Aucun des 13 n'y est affiché avec panier; manuels « Coiffure 89 $ / Esthétique 89 $ »
  avec « Ajouter au panier » (vers formations), prix contraires aux livres uniques.
- Surpromesses toujours en ligne : « 140 formations… vidéos, stage réel »,
  « 40 volumes par langue, 120 PDF FR/EN/IT », volumes « 6/12/6/10/6 » contraires à la
  structure verrouillée 21 coiffure / 22 esthétique / vente-gestion 1 livre / langues /
  technologie à part, « Programme complet 10 000 $ », citation « reconnue comme
  formation… examen au ministère » alors que certification interne seulement, vidéos 0/21.
- C'est le plus gros écart d'affichage restant : la page Academy doit montrer les
  4 livres uniques aux prix verrouillés (249,99/249,99/99,99/99,99 $ + taxes, liens
  hMVAa/dfKwl/hVa9S/wtbWP) et retirer 89 $/120 PDF/10 000 $ non prouvés — modèle
  Academy verrouillé à respecter, oui exact Samira sur le bloc montré avant PR.

## 3. Mergé non déployé / état déploiement — ce qui reste incertain
- PR #39 (bloc 13) : **déployé en lecture production** à 19 h 16 (centre + produits-numeriques).
- PR #40 (clics/filtre catalogue) : **non prouvable par lecture de page** (filtre JS,
  clics réels) — test clic par clic navigateur parent requis (hommes = 0 perle, etc.).
- Centre simple 8 portes : prêt localement (`centre-simple-30dec/`), **pas inséré**,
  oui exact Samira requis; il suppose le filtre PR #40 déployé.
- Hébergeur/DNS/crédits Netlify vs aperçu Cloudflare : **inconnus en lecture publique**,
  vérification compte connecté requise avant toute annonce.

## 4. Affichés mais NON confirmés achetables (ne pas promouvoir comme vérifiés)
- 140 formations Payhip affichées (accueil, Academy) : échantillon vu InStock par
  l'audit, **140/140 non vérifiées** fiche par fiche + « checklist imprimable ».
- Santé & sécurité 14,99 $ : pas en vente (affiché sans panier).
- Physique : **0 produit vert**; 454 fiches ROUGE, collection Luxury 9 modèles +
  hoodie/tasse non achetables, Robotime DP002/Maurina en attente réponse écrite.
- Langues Livre Unique 109 p. : prix à décider, pas en vente. Guide+vidéo 19,99 $ retenu.
- Shopify 504 brouillons / 0 actif. Trousses 0/313. Pinky 99/306 $ non prêt.

## 5. Affichés ailleurs
- **Payhip boutique** : les 13 fiches ci-dessus, On Sale/InStock revérifiés 19 h 16 EST.
- **Pinterest** : P-04 Guide https://ca.pinterest.com/pin/712413234852981776/ (9,99 $) et
  P-05 V18 https://ca.pinterest.com/pin/712413234852981919/ (29,99 $) publiées selon
  rapports locaux 30 déc.; **fetch public refusé 403 ce soir, non revérifiées en direct**
  (ne pas répéter le fetch; vérification compte connecté par le parent si besoin).
  Épingle Calculateur rapportée publiée le 30 déc. sans URL dans les fichiers lus : à prouver.
- **Facebook / Kijiji / YouTube / Snapchat / LesPAC** : rien de publié prouvé pour les 13
  dans les fichiers lus; textes exacts prêts localement (ci-dessous), Snapchat bloquée
  (mot de passe Web), LesPAC mise de côté par Samira le 30 déc.
- **Pamphlet** : `pamphlets-premium-30dec/04-pamphlet-produits-achetables.html` ne montre
  que **3 produits** (Guide/V18/Calculateur) — périmé vs 13; pamphlet unique pliable
  rose poudré aimé par Samira, rien envoyé/déposé, dépôt seulement avec permission.

## 6. Préparation affichage partout — prêt, rien publié (oui exact Samira par item)

**Site** : bloc 13 déjà en ligne (centre + produits-numeriques). Reste, en PR séparées
montrées à Samira : (a) retirer doublons 7 + « MON PANIER 7 » + prix 89/89/69 $ du centre;
(b) retirer doublons 7 + mentions imprimables de produits-numeriques, prix Santé sans panier;
(c) Academy : bloc 4 livres uniques prix verrouillés + retrait surpromesses;
(d) titre Journal harmonisé sur Payhip; (e) centre simple 8 portes après test clics PR #40.
Accueil verrouillé : aucun changement.

**Pinterest** (visuels premium 1000×1500 à montrer avant publication) : P-06 Coiffure
249,99 $, P-07 Esthétique 249,99 $, P-08 Vente Gestion 99,99 $, P-09 Technologie 99,99 $
(textes vague 2 prêts); restent à préparer/montrer : Coloriage, Coquille, Activités,
Extensions, Journal (après harmonisation titre), Fiches clientes, Calculateur (URL à prouver).

**Facebook / Kijiji / YouTube** : textes exacts déjà prêts —
`TEXTES-TRAFIC-GRATUIT-30DEC.md` (Guide/V18/Calculateur : Kijiji, YouTube, Snapchat, LesPAC)
et `continue-30dec/trafic/01-TEXTES-EXACTS-VAGUE2-30DEC.md` (4 livres : Pinterest P-06→P-09,
Facebook F-02→F-04, Kijiji K-02→K-05, YouTube Shorts YS-01→YS-03, groupes avec accord admin).
Kijiji seulement si catégorie gratuite + lien permis; YouTube seulement vidéo validée par
Samira; groupes seulement avec accord admin écrit. Aucune adresse physique, bellabay.ca partout.

**Textes exacts nouveaux prêts à approuver (6 produits sans texte canal dans les fichiers lus)**
— un oui exact par publication, UTM à adapter par canal (`utm_source=pinterest|facebook|kijiji|youtube`) :

1. Coloriage — Titre : « BB Kids Coloriage 800 pages — livre numérique PDF | Bella Bay »
   Texte : « 800 pages de coloriage pour enfants en PDF, téléchargement automatique après
   paiement, usage familial supervisé. 24,99 $ CAD + taxes. Achat : https://payhip.com/b/5LTkD — bellabay.ca »
2. Coquille — Titre : « Coquille et ses amis — histoire et aventures à colorier | BB Kids »
   Texte : « 8 chapitres et 40 aventures à colorier, PDF 52 pages, téléchargement
   automatique. 14,99 $ CAD + taxes. Achat : https://payhip.com/b/76kbT — bellabay.ca »
3. Activités — Titre : « BB Kids Activités 6-8 ans — PDF 45 pages | Bella Bay »
   Texte : « Labyrinthes, coloriages, mots cachés, logique et réponses, PDF 45 pages,
   téléchargement automatique. 14,99 $ CAD + taxes. Achat : https://payhip.com/b/XwzyH — bellabay.ca »
4. Extensions — Titre : « Guide d'entretien des extensions — PDF 18 pages | Bella Bay »
   Texte : « Routines, lavage, chaleur, nuit, sport, piscine, mer et dépannage, PDF
   18 pages, téléchargement automatique. 19,99 $ CAD + taxes. Achat : https://payhip.com/b/p2Qrs — bellabay.ca »
5. Journal (après harmonisation du titre Payhip) — Titre : « Journal beauté 30 jours | Bella Bay »
   Texte : « 30 jours de suivi beauté, rituels et bilans, PDF à lire sur écran,
   téléchargement automatique. 12,99 $ CAD + taxes. Achat : https://payhip.com/b/pS94r — bellabay.ca »
6. Fiches clientes — Titre : « Fiches clientes salon — PDF 18 pages | Bella Bay »
   Texte : « Cliente, coloration, extensions, esthétique, consentement photo et
   rendez-vous, PDF 18 pages, téléchargement automatique. 24,99 $ CAD + taxes.
   Achat : https://payhip.com/b/KgpbQ — bellabay.ca »

**Pamphlet** : mettre à jour la page produits achetables du pamphlet pliable rose poudré
avec les 13 (nom + prix CAD + taxes + bellabay.ca, aucun prix 89/69 $), montrer à Samira,
dépôt seulement avec permission écrite de l'établissement, 0 frais.

## 7. Limites de cette vérification
Lecture de page publique seulement : pas de clic panier réel, pas de checkout, pas de
compte connecté (Netlify/Cloudflare/Pinterest/Payhip vendeur), pas de preuve d'hébergeur
ni de DNS, Pinterest 403 non revérifié, prix/taxes finaux au checkout non testés,
140 formations non vérifiées fiche par fiche. « Affiché » = texte lu sur la page crawlée
19 h 16 EST; « achetable confirmé » = On Sale/InStock + fichier sur la fiche Payhip.
Première vente prouvée seulement : commande Payhip + paiement confirmé + livraison +
net disponible ≥ 1,00 $ CAD + écart de réconciliation 0,00 $. **À ce soir : 0 vente, 0 $.**

## Prochaine décision unique recommandée
Parent : vérifier en compte connecté quel hébergeur sert bellabay.ca (Netlify crédits /
Cloudflare) et tester les clics PR #40; puis montrer à Samira le bloc Academy 4 livres
uniques + retrait doublons/prix 89-69 $ pour oui exact, avant toute nouvelle publication.
