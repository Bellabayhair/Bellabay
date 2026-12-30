# IND-03 V18 — PDF final candidat + fiche produit prête (NON PUBLIÉE)
## « Maquillage de mariée, de soirée et pour la photographie » — Bella Bay Academy · 22 décembre 2026

> **Vérité de départ et d'arrivée : 0 produit vert, 0 $ de ventes/commissions, 0 paiement testé, 0 client payant.**
> Ce chantier a **développé** le produit (PDF nettoyé, relu, mis en page + fiche rédigée). Il ne l'a **ni testé** (livraison/paiement/remboursement), **ni publié**, **ni commercialisé**. Aucune publication, aucun compte créé, aucune dépense, aucun contrat, aucun stock, aucun abonnement, aucune modification bancaire. Modèle avis non touché. Adresse publique : **bellabay.ca** (aucune adresse physique).

---

## 1. Procédure suivie

1. **Localisation de la source** : `academie/21-modules/manuels-ouvrages/OUVRAGE-V18-MAQUILLAGE-MARIEE.md` — **6 544 mots vérifiés** (`wc`), 457 lignes, contenu original Bella Bay. Contexte produit repris de `bb-global-continuation2-22dec/02-PREMIER-PRODUIT-NUMERIQUE.md` (IND-03, prix envisagé 29,99 $ CAD + taxes, score initial 4/15, marge hypothèse 27,32 $).
2. **Lecture intégrale** de la source, puis **nettoyage éditorial reproductible** (script conservé : `.src/nettoyage.py` → `.src/guide-nettoye.md`, source éditable de référence).
3. **Relecture FR complète** du texte nettoyé (7 000 mots) avec corrections appliquées dans le script (voir §2).
4. **Mise en page PDF** HTML → PDF (`.src/build_html.py` → `.src/index.html`), format **Letter**, couverture Bella Bay Academy rose poudré → magenta et doré, page des limites, sommaire paginé, pied de page `bellabay.ca` + pagination.
5. **Validation** : audit de rendu (aucun débordement, polices Noto Sans/Serif résolues, géométrie OK), validation mécanique PDF **PASS**, et **inspection visuelle des 21 pages** (couverture, tableaux, étapes, annexes). Deux défauts corrigés en cours de route : pages trop aérées (27 → 21 pages) et colonnes de tableaux désalignées.
6. **Fiche produit** rédigée ci-dessous (§4), prête à coller dans une plateforme **après** les portes du §6 — rien n'a été publié ni téléversé.

### Fichier produit

| Élément | Valeur vérifiée |
|---|---|
| PDF | `Bella-Bay-Academy-V18-Maquillage-mariee-soiree-photographie.pdf` (même dossier) |
| Pages | **21 pages**, Letter (612 × 792 pts) |
| Taille | **396 767 octets** (~0,39 Mo) |
| Texte | Sélectionnable (extraction vérifiée), français, aucun visuel tiers, 0 image |
| Empreinte SHA-256 | `874f9736f4be4de164e00cde829efbb6128f8bc144e50118f98ca942650a7ee5` |
| Version | 1.0 — décembre 2026 (candidate finale, en attente de validation Samira) |

---

## 2. Nettoyage et relecture — ce qui a été retiré, reformulé, ajouté

**Retiré (promesses et mentions internes incompatibles avec un guide écrit vendu seul) :**
- Les 12 mentions de la leçon vidéo V18 (14 minutes annoncées, non générée/validée), l'avatar IA, le cadrage vidéo, « ce qu'on voit = ce qu'on dit ». Le §10 « Démonstration » est devenu « Méthode d'apprentissage pas à pas » (3 passages : comprendre, pratiquer par zones, enchaîner). Au §11, les rubriques vidéo sont devenues « Phrase utile » (à dire à la mariée) + « Geste ».
- Les crochets d'illustrations à créer, remplacés par **2 schémas textuels originaux** : Schéma 1 (tenue/douceur/photo au service de la fiche d'essai, §3) et Schéma 2 (zones du visage et sens d'application, §4). Aucune photo, aucune image IA présentée comme réelle.
- « Deuxième leçon à valider », « 30 heures (proposition à confirmer) », codes internes (BBA-EST-108, BBA-COI-101), renvois au module V17 (reformulés en « connaissances conseillées : fondements préparation de la peau, teint, correction, hygiène »), « colle à sourcer » (reformulé en limite honnête : extensions de cils en théorie seulement, aucun produit inclus/fourni/recommandé, ne pas pratiquer à partir de ce seul guide), la section interne « Ce qui reste à faire », les références aux fichiers internes.
- Le corrigé du questionnaire, déplacé du §17 vers l'**annexe C** (auto-test réel).

**Ajouté (à partir du contenu existant seulement, rien d'inventé) :**
- Page titre Bella Bay Academy (Samira Chamoun, fondatrice, formée en coiffure à l'Académie Saint-Laurent ; niveau intermédiaire à avancé ; lecture sur écran ; 21 pages ; bellabay.ca).
- Page 2 « Ce que ce guide est — et ce qu'il n'est pas » : non-inclus explicites (aucune vidéo, aucune photographie, aucun produit, aucun accès étudiant), statut **Certification interne Bella Bay Academy — Coiffure, Esthétique et Cosmétologie** avec la limite claire (ce guide seul ne confère ni attestation, ni certification, ni diplôme gouvernemental, aucune accréditation reconnue annoncée), sécurité, droits/licence d'usage personnel, pour qui, support.
- **Annexe A** : fiche d'essai mariée modèle à recopier (10 rubriques tirées du §3.2/§11). **Annexe B** : liste de vérification du jour J (9 cases). **Annexe C** : corrigé. Sommaire paginé (p. 4 à 21).

**Relecture FR (corrections notables) :** phrases utiles des étapes 1 et 2 réécrites à la première personne envers la mariée ; « seuil/validation du module » → « repère/auto-évaluation » (§17, §18, §8) ; précision test d'allergie (suivre le mode d'emploi du fabricant, délai d'observation jamais raccourci) ; suppression d'une phrase dupliquée (§12.8) ; « exercice pilote », « une modèle », « droitière/gauchère » corrigés ; cohérence des renvois (§, annexes) vérifiée.
**Limite de la relecture :** faite par l'agent, pas par une relectrice externe indépendante. La validation métier de Samira reste la porte décisive (critère 8).

**Vérification finale du PDF :** les seules occurrences de « vidéo » sont les mentions honnêtes « aucune vidéo » / « ni vidéo ni photographie ». Aucun « avatar », aucun « à sourcer », aucun « 30 heures », aucune promesse de diplôme reconnu.

---

## 3. Prix et marge — hypothèses écrites, rien d'inventé

**Prix envisagé (à valider par Samira) : 29,99 $ CAD, taxes applicables en sus, affichées avant paiement.**

Hypothèses reprises du dossier du 22 déc. (`02-PREMIER-PRODUIT-NUMERIQUE.md` §4, à relire dans le compte réel avant publication) : Payhip Free 5 % par vente, sans abonnement ; PayPal Canada domestique 2,90 % + 0,30 $ CAD (suppléments hors Canada et conversion en sus) ; coût de production marginal 0,00 $ (temps de finition non chiffré).

| Ligne | Montant |
|---|---:|
| Prix | 29,99 $ |
| Payhip 5 % | −1,50 $ |
| PayPal 2,90 % + 0,30 $ | −1,17 $ |
| **Net estimé avant taxes et impôt sur le revenu** | **27,32 $** |

Ce net est une **hypothèse si une vente réelle a lieu** — pas un profit constaté (0 vente). **Taxes/TVQ : point bloquant non tranché.** La TVQ du Québec est signalée comme exception dans la prise en charge Payhip relevée le 22 déc. ; qui perçoit/remet la TVQ selon le statut d'inscription de Samira doit être confirmé (compte Payhip, au besoin Revenu Québec/comptable) **avant** la première vente à une cliente québécoise. Le revenu reste à déclarer dans tous les cas.

---

## 4. Fiche produit complète — PRÊTE, NON PUBLIÉE

> À coller dans la plateforme choisie **après** validation Samira, prix confirmé et TVQ tranchée. Les éléments marqués **[à approuver]** exigent la décision écrite de Samira avant publication.

**Titre :** Maquillage de mariée, de soirée et pour la photographie — guide professionnel écrit (Bella Bay Academy)

**Sous-titre court :** Le protocole complet du maquillage durable — beau en vrai, beau en photo, du matin au soir.

**Prix :** 29,99 $ CAD + taxes applicables affichées avant paiement. **[à approuver]**

**Format :** 1 fichier PDF de **21 pages** (Letter, ~0,39 Mo), texte en français, à lire sur écran (téléphone, tablette, ordinateur). Aucune impression requise.

**Description :**
Le protocole complet du maquillage de mariée durable — beau en vrai, beau en photo, du matin au soir — par Samira Chamoun, fondatrice de Bella Bay et de Bella Bay Academy, formée en coiffure à l'Académie Saint-Laurent.

Tenue, douceur, photo : ce guide écrit de 21 pages enseigne le maquillage de mariée complet, le maquillage de soirée et le maquillage pour la photographie, étape par étape. Vous y trouverez : l'essai mariée et sa fiche d'essai (modèle à recopier en annexe), le test d'allergie et les contre-indications, l'hygiène et la sécurité près de l'œil, le teint longue tenue en couches fines, les yeux, les faux-cils en bandes et leur confort, les sourcils, le blush et les lèvres au contour précis, la vérification en photo (flash, retouches), le devis et le plan de retouches, la trousse de retouches du jour J, les 8 erreurs fréquentes et leurs corrections, 5 exercices pratiques, un questionnaire avec corrigé et une grille d'auto-évaluation /20.

Pour : maquilleuses, étudiantes et étudiants en cosmétologie, et mariées qui se maquillent elles-mêmes et veulent un protocole de professionnelle. Niveau intermédiaire à avancé ; les fondements de la préparation de la peau, du teint et de la correction sont supposés connus.

**Ce qui est inclus :** le guide PDF complet (21 pages) : 18 sections, 2 schémas textuels originaux, fiche d'essai modèle, liste de vérification du jour J, questionnaire corrigé, grille d'auto-évaluation.

**Ce qui n'est pas inclus :** aucune vidéo ; aucune photographie ; aucun produit cosmétique ; aucune attestation ni certification ; aucun accès étudiant ni suivi personnalisé. La pose d'extensions de cils y est traitée en théorie seulement — seuls les faux-cils en bandes sont décrits en pratique.

**Statut :** contenu de formation privée Bella Bay Academy. Certification interne Bella Bay Academy — Coiffure, Esthétique et Cosmétologie : ce guide seul ne confère ni diplôme gouvernemental ni accréditation reconnue.

**Livraison numérique (proposée, non testée) :** après confirmation du paiement, lien de téléchargement du PDF envoyé à l'adresse courriel de l'acheteuse ou de l'acheteur via la plateforme de vente. Aucun envoi postal. **[Plateforme, délai d'accès au lien et nombre de téléchargements à configurer et à tester avant publication ; ne pas annoncer de délai tant que le test n'est pas fait.]**

**Remboursement [texte proposé, à approuver et à aligner sur les conditions de la plateforme et la loi applicable avant publication] :** fichier défectueux, illisible ou inaccessible : remplacement du fichier ou remboursement. Double achat du même guide : remboursement du doublon. Demande à bellabay.coiffure@gmail.com dans les 14 jours suivant l'achat **[délai à approuver]**, avec le courriel d'achat. Le remboursement, lorsqu'il s'applique, est fait sur le moyen de paiement d'origine.

**Support :** bellabay.coiffure@gmail.com · https://bellabay.ca — **[délai de réponse à fixer par Samira avant publication ; proposition : 2 jours ouvrables, à ne pas annoncer tant qu'il n'est pas tenu.]**

**Licence :** usage personnel de l'acheteuse ou de l'acheteur uniquement ; revente, partage et redistribution interdits, en tout ou en partie.

**Limites honnêtes (à garder sur la fiche) :** guide écrit sans photos — les gestes sont décrits en mots et en schémas textuels ; il ne remplace ni une formation complète en maquillage ni un avis professionnel de santé ; en cas d'irritation, d'œil rouge ou de réaction allergique, arrêter et référer.

**Champs plateforme préparés :** SKU interne `IND-03` · catégorie : Formation / Cosmétologie — Maquillage professionnel · langue : français · niveau : intermédiaire à avancé · mots-clés : maquillage mariée, maquillage de soirée, maquillage photographie, essai mariée, fiche d'essai, teint longue tenue, faux-cils, trousse de retouches, Bella Bay Academy.
**Visuel de fiche :** utiliser la page couverture du PDF (page 1) exportée en image après validation — c'est une couverture typographique, pas une photo ; ne jamais la présenter comme une photo de résultat. Texte alternatif : « Couverture du guide Maquillage de mariée, de soirée et pour la photographie — Bella Bay Academy, tenue, douceur, photo. »

**FAQ prête :**
- *Y a-t-il une vidéo ?* Non. C'est un guide écrit de 21 pages, avec schémas textuels, exercices et auto-évaluation.
- *Est-ce que je reçois une certification ?* Non. Ce guide seul ne confère ni attestation ni certification ; Bella Bay Academy est une formation privée (certification interne).
- *Les extensions de cils sont-elles enseignées en pratique ?* Non, en théorie seulement. Les faux-cils en bandes, oui, avec vérification du confort.
- *Comment je reçois le guide ?* Par lien de téléchargement après paiement, à l'adresse courriel utilisée pour l'achat. **[À confirmer après test de livraison.]**
- *Puis-je le partager avec mon équipe ?* Non, licence d'usage personnel seulement.

---

## 5. Score strict 15 critères — après ce chantier : **7/15** (était 4/15, toujours pas vert)

Comptage strict : ✅ = fait et vérifiable aujourd'hui · 🟡 = partiel/préparé, **non compté** · ❌ = absent. Seuil vert = 15/15.

| # | Critère | État | Preuve / manque |
|---|---|---|---|
| 1 | Contenu source substantiel existant | ✅ | Ouvrage V18, 6 544 mots sur disque |
| 2 | Texte 100 % original Bella Bay | ✅ | Déclaré en tête d'ouvrage ; aucun contenu tiers repris |
| 3 | Droits images/musique/polices réglés | ✅ | Aucune image, aucun son ; schémas textuels originaux ; polices système Noto |
| 4 | Fiche produit honnête rédigée (inclus/non inclus) | ✅ | §4 ci-dessus, **non publiée** |
| 5 | Fichier livrable final (PDF écran) produit | ✅ | PDF 21 pages, 396 767 octets, SHA-256 au §1, validation PASS + inspection visuelle complète |
| 6 | Nettoyage éditorial (vidéo, crochets, mentions internes) | ✅ | §2 ; vérifié par recherche dans le PDF final |
| 7 | Relecture FR complète | ✅ | Relecture intégrale du texte nettoyé + corrections (§2) ; pas de relecture externe indépendante |
| 8 | Validation de Samira du produit précis | ❌ | **Porte suivante** — PDF et fiche à lui présenter |
| 9 | Prix final validé par Samira | 🟡 | 29,99 $ CAD + taxes = prix envisagé, non validé |
| 10 | Taxes/TVQ configurées et vérifiées | ❌ | Exception TVQ à trancher avant première vente (§3) |
| 11 | Compte de vente créé/configuré (bon compte) | ❌ | Aucun compte créé (règle du chantier) |
| 12 | PayPal vérifié, accessible, versement confirmé | 🟡 | PayPal actif rapporté, retenue possible ; accès à confirmer par Samira elle-même |
| 13 | Livraison automatique testée (paiement → fichier → courriel) | ❌ | Jamais testée ; aucun paiement testé |
| 14 | Politique remboursement écrite + remboursement testé | 🟡 | Texte proposé §4, à approuver ; test non fait |
| 15 | Support cliente + licence d'usage écrits | 🟡 | Licence écrite (PDF p. 2 + fiche) ; canal support écrit, délai de réponse et activité à confirmer |

**Lecture :** les 7 points verts sont le produit lui-même (contenu, honnêteté, fichier, nettoyage, relecture). Les 8 restants sont la validation, le prix, les taxes, les comptes et les tests — exactement les portes avant publication, dans cet ordre.

**Distinction d'état :** développé ✅ · testé ❌ (ni livraison, ni paiement, ni remboursement) · publié ❌ · commercialisé ❌. Vérité globale inchangée : **0 produit vert, 0 $ ventes/commissions, 0 paiement testé, 0 client payant.**

---

## 6. Ce qui reste bloqué, et la prochaine action unique

**Bloqué, dans l'ordre des portes :**
1. **Validation Samira** du PDF précis (contenu, niveau, texte seul sans photos au prix envisagé) — si elle juge le texte seul insuffisant pour sa norme, le produit attend ; on ne baisse pas la norme en silence.
2. **Prix final** (29,99 $ CAD + taxes ?) et textes à approuver : remboursement (délai), support (délai de réponse).
3. **TVQ/taxes** : qui perçoit/remet, selon le statut d'inscription — à confirmer avant toute vente au Québec.
4. **Comptes** : création/configuration du compte de vente et vérification PayPal par Samira elle-même (jamais d'identifiant ni de code en chat) ; retenue PayPal possible à anticiper.
5. **Tests autorisés** : achat test par une personne consentante distincte, avec plafond écrit, vérification livraison + frais réels + remboursement, preuves conservées et étiquetées « test », jamais présentées comme une vente cliente. Procédure déjà préparée dans `bb-global-continuation2-22dec/02-PREMIER-PRODUIT-NUMERIQUE.md` §7.
6. **Publication** seulement après 1 à 5 : fiche en ligne, lien sur https://bellabay.ca, premier dollar = première vente cliente réelle, pas le test.

**Prochaine action unique :** présenter à Samira le PDF final candidat (21 pages) et cette fiche pour **une décision écrite en une fois** — valider ou corriger le contenu, confirmer le prix de 29,99 $ CAD + taxes, approuver les textes remboursement/support. Rien d'autre ne démarre avant cette décision : ni compte, ni TVQ, ni test, ni publication.

---

## 7. Fichiers

- PDF : `Bella-Bay-Academy-V18-Maquillage-mariee-soiree-photographie.pdf` (ce dossier)
- Ce dossier + fiche : `01-V18-PDF-FICHE.md` (ce fichier)
- Sources éditables conservées dans `.src/` : `guide-nettoye.md` (texte relu), `nettoyage.py`, `build_html.py`, `index.html`, `render_report.json`, `validate/` (21 pages rendues pour inspection)
- Source d'origine inchangée : `../academie/21-modules/manuels-ouvrages/OUVRAGE-V18-MAQUILLAGE-MARIEE.md`
