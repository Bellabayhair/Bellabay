# Bella Bay — Visualisation du site : vérification publique + corrections prêtes
**Date : 30 déc. 2026 (vérification ~09:58 EST / pages crawlées 14:58 UTC) · Gratuit · Rien publié, rien mergé, aucune dépense**
**Verrou respecté : accueil visuel rose poudré/magenta/doré/noir NON touché, image d'accueil non changée. Aucun merge PR #37/#38/#39 sans oui exact séparé de Samira.**

## 1. Preuves — liens testés publiquement (browser.search/open seulement, pas de navigateur live)

| Page testée | Statut exact observé | Preuve |
|---|---|---|
| https://bellabay.ca/ | **En ligne.** « MAISON DE BEAUTÉ / BELLA BAY / Reine de la beauté, ça commence par ici. » Portes : BOUTIQUE, ACADEMY « 32 cours · 884 h · certification interne », CENTRE D'ACHAT, 140 FORMATIONS, ROUTINE 5 ÉTAPES. **Aucun des 3 produits Payhip vérifiés n'est visible sur l'accueil** (normal : accueil verrouillé, ne pas y toucher — le bloc va sur les pages intérieures). | browser.open accueil, crawl 2026-12-30 14:58 UTC |
| https://bellabay.ca/centre-achat.html | **En ligne.** Longue liste de rayons surtout « en préparation ». Section « ARTICLES CONFIRMÉS À VENDRE » : 7 produits (Coloriage 24,99 $, Coquille 14,99 $, Activités 14,99 $, Guide extensions 19,99 $, Journal 12,99 $, Fiches clientes 24,99 $, **Calculateur de marge 24,99 $ présent**). **Guide Maquillage des Fêtes : ABSENT (find = 0). V18 : ABSENT (find = 0).** Manuels affichés 89 $/89 $/69 $ « pas encore au panier ». | browser.open + browser.find |
| https://bellabay.ca/produits-numeriques.html | **En ligne** (via lien « Voir la page produits numériques » du centre). 7 produits + Calculateur 24,99 $ présent. **Guide Fêtes absent, V18 absent.** « Santé & sécurité » 14,99 $ « Bientôt sur Payhip — pas encore en vente ». | browser.open |
| https://bellabay.ca/boutique-client-eleve.html | **En ligne, indexée** (recherche, crawl 1 jour). Produits physiques « Prix à confirmer avant paiement ». Formations 4 500 $/3 500 $/2 500 $/10 000 $, modules 997 $, module 69 $. **Manuels 49,99 $/49,99 $/39,99 $** (contradiction avec 89 $/89 $/69 $ du centre et 69 $/pack 199 $ d'academy-campus). **Calculateur/Guide/V18 absents (find Calculateur = 0).** Mention correcte : « Diplôme privé seulement : aucun diplôme reconnu, DEP, permis ou emploi promis ». | browser.open + find |
| https://bellabay.ca/academie.html | **En ligne.** « 140 formations », manuels Coiffure 89 $ / Esthétique 89 $, programme 500 h/9 mois 10 000 $ (ailleurs 884 h — incohérence heures), vidéos 997 $/module 69 $. **Guide/V18/Calculateur absents.** Certification : texte globalement prudent (« Ce n'est pas un DEP… certification interne ») MAIS phrase à risque : « reconnue comme formation » + « examen final de validation au ministère sera exigé » + « Certification interne certifiée » (voir correction §3). | browser.open |
| https://bellabay.ca/academy-campus.html | **En ligne, indexée.** « Manuels premium dès 69 $ CAD, pack 199 $ », attestation privée. Bouton Acheter Payhip pour Vente·Gestion 69 $. Marques citées « en attente écrite/ciblé » (correct). **Guide/V18 absents.** | browser.open |
| https://bellabay.ca/formations.html | **En ligne.** 140 formations PDF 16 pages, prix 14,99 $–39,99 $, boutons Payhip. (Non re-vérifiées produit par produit ici ; seuls les 3 ci-dessous sont les vérifiés du contexte.) | browser.open |
| https://payhip.com/b/OBo3V | **En ligne, InStock, 9,99 $ CAD.** « Maquillage des Fêtes en 15 minutes », PDF 90 KB, certification interne, bellabay.ca. | browser.open Payhip |
| https://payhip.com/b/V2l1A | **En ligne, InStock, 29,99 $ CAD.** « V18 Maquillage de mariée, de soirée et pour la photographie », PDF 387 KB, certification interne. | browser.open Payhip |
| https://payhip.com/b/P1iQ4 | **En ligne, InStock, 24,99 $ CAD.** « Bella Bay — Calculateur de marge », HTML 577 KB + PDF 428 KB, téléchargement automatique. | browser.open Payhip |
| Recherche Google `site:bellabay.ca Guide Maquillage des Fêtes Payhip` | **Aucun résultat** → le Guide n'est pas découvrable via le site (SEO + visibilité = friction confirmée). | browser.search |
| Recherche `bellabay.ca Bella Bay Academy` | 2 pages indexées en tête : academy-campus.html, boutique-client-eleve.html (crawl 1 jour). | browser.search |
| Marketplace /mp/ | **Non re-testée en live ici** (pas de navigateur live dans cette tâche) ; contexte vérifié fourni : 404 en production, redirections testées en local. À re-vérifier par l'agent navigateur avant toute publicité pointant vers /mp/. **Ne jamais envoyer de trafic pub vers /mp/ tant que 404.** | contexte tâche |

**Vérité commerciale inchangée : 0 commande, 0 $.** Les 3 Payhip ci-dessus sont les seuls achetables vérifiés de cette tâche ; le centre/produits numériques affichent 7 produits au panier Payhip — ne pas les présenter comme « vérifiés » sans re-test individuel.

## 2. Friction confirmée (cause du cul-de-sac cliente)
1. **Guide + V18 invisibles là où la cliente arrive** : absents du centre, des produits numériques, de la boutique et de l'Academy. Seul le Calculateur est au centre/produits numériques. Une cliente venue d'une pub/Pinterest/Snapchat vers bellabay.ca ne trouve pas le produit annoncé → cul-de-sac.
2. **Prix manuels contradictoires** : 49,99 $/49,99 $/39,99 $ (boutique) vs 89 $/89 $/69 $ (centre, Academy) vs dès 69 $/pack 199 $ (academy-campus). Heures aussi : 884 h vs 500 h/9 mois (academie.html).
3. **Certification surpromise (risque)** : academie.html « reconnue comme formation », « examen final de validation au ministère », « Certification interne certifiée ». À remplacer par la formule verrouillée : **« Certification interne Bella Bay Academy — Coiffure, Esthétique et Cosmétologie »**, sans promesse de reconnaissance/DEP/emploi.
4. **SEO** : Guide introuvable en recherche site: ; pages produits sans les 3 noms exacts → Google ne peut pas les indexer.

## 3. Corrections prêtes (local/PR, NON publiées)
**Fichier créé : `bloc-achetables-maintenant.html`** (même dossier) — bloc premium rose poudré→magenta, doré, noir, prêt à insérer, avec les 3 produits, prix exacts, liens Payhip directs, mention certification interne, liens retour centre/produits numériques/Academy (aucun cul-de-sac).
- Emplacements d'insertion recommandés (hors accueil verrouillé) : `centre-achat.html` avant « ARTICLES CONFIRMÉS À VENDRE » · `produits-numeriques.html` en tête · `boutique-client-eleve.html` avant « Boutique cliente » · `academie.html` avant « Manuels Academy ».
- **PR #39 couvre déjà le bloc centre/produits numériques** : ce fichier local sert de référence exacte à comparer au contenu de la PR #39 avant tout oui de merge ; ne pas créer de PR doublon.
- **Corrections texte prêtes à appliquer dans la même PR (après oui Samira) :**
  - academie.html : remplacer le bloc certification par : « Certification interne Bella Bay Academy — Coiffure, Esthétique et Cosmétologie. Formation privée en ligne : aucun diplôme reconnu, aucun DEP, aucun permis et aucun emploi ne sont promis. »
  - Harmoniser UN prix manuel partout — **décision Samira requise** : soit 89 $/89 $/69 $ (centre/Academy actuels), soit 49,99 $/49,99 $/39,99 $ (boutique). Ne pas choisir à sa place ; en attendant, le bloc « Achetables maintenant » ne cite que les 3 prix Payhip vérifiés, donc aucune contradiction ajoutée.
  - Harmoniser heures programme : 884 h partout OU 500 h/9 mois — décision Samira.
  - /mp/ : redirection 301 vers https://bellabay.ca/centre-achat.html tant que marketplace non déployée (déjà testée en local selon contexte) — à inclure dans PR #38/#39, jamais de lien pub vers /mp/ avant preuve 200.

## 4. SEO gratuit (prêt, 0 $)
- Titres/meta à appliquer (pages intérieures seulement) :
  - produits-numeriques.html : `<title>Guide Maquillage des Fêtes 9,99 $ · V18 Maquillage mariée 29,99 $ · Calculateur de marge 24,99 $ — Bella Bay</title>` + meta description reprenant les 3 produits, « téléchargement automatique, bellabay.ca ».
  - centre-achat.html : ajouter les 3 noms exacts dans le H2 du bloc (fait dans le fichier bloc) pour indexation.
- Données structurées Product (JSON-LD) pour les 3 produits avec prix CAD et URL Payhip — à ajouter dans la même PR, prix = prix Payhip exacts ci-dessus, availability InStock.
- Maillage interne : chaque page intérieure lie le bloc + produits-numeriques + centre + academie (fait dans le bloc). Sitemap : inclure produits-numeriques.html, centre-achat.html, academie.html, boutique-client-eleve.html ; soumission gratuite Google Search Console/Bing après merge seulement.
- Alt text images produits : nom exact + prix (ex. « Guide Maquillage des Fêtes Bella Bay — 9,99 $ CAD »).

## 5. Chemin cliente sans cul-de-sac (publicité → achat)
```
Pub / Pinterest / Snapchat / LesPAC / Kijiji (texte exact approuvé par Samira)
  → https://bellabay.ca/produits-numeriques.html   (JAMAIS /mp/ tant que 404, jamais l'accueil seul pour un produit précis)
  → Bloc « Achetables maintenant » visible immédiatement (Guide 9,99 $ / V18 29,99 $ / Calculateur 24,99 $)
  → Bouton « Acheter maintenant » → Payhip du produit exact (OBo3V / V2l1A / P1iQ4)
  → Paiement Payhip → téléchargement automatique
  → Retour possible : liens centre / Academy / produits numériques dans le bloc (aucune page sans sortie)
```
- UTM gratuits à coller sur les liens pub (exemple Guide) : `https://bellabay.ca/produits-numeriques.html?utm_source=pinterest&utm_medium=pin&utm_campaign=guide-fetes` — même schéma `utm_campaign=v18-mariee` / `calculateur-marge`, source selon canal.
- Règle : 1 pub = 1 produit = 1 lien direct produit (Payhip) OU produits-numeriques avec bloc en tête ; jamais une pub produit vers l'accueil générique.

## 6. Décisions Samira (une à la fois, rien sans oui exact)
1. **Oui/non merge PR #39** (bloc centre/produits numériques) — c'est le déblocage visibilité Guide/V18.
2. Prix manuels unique à harmoniser (89/89/69 ou 49,99/49,99/39,99) + heures (884 h ou 500 h).
3. Oui/non merge PR #37 (accueil) et #38 (726 fichiers) — séparés, après #39 de préférence pour voir d'abord le bloc en ligne.

## Fichiers créés
- `~/workspace/bella-bay/priorites-30dec/VISUALISATION-SITE.md` (ce rapport)
- `~/workspace/bella-bay/priorites-30dec/bloc-achetables-maintenant.html` (bloc prêt à insérer, local)

**Non fait volontairement : aucune publication, aucun merge, aucune dépense, accueil non touché, /mp/ non re-testée en live (navigateur live requis pour la preuve 200/404 finale).**
