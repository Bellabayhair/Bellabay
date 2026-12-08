# Corrections exactes du site bellabay.ca — prêtes à appliquer sur GitHub
## Bella Bay Academy — 8 décembre 2026

**Repo :** Bellabayhair/Bellabay — **branche principale :** `main` — **site :** bellabay.ca — **académie :** academie.html

**Statut : ce fichier ne modifie pas le site.** Il contient les textes corrigés prêts à coller et la procédure GitHub exacte. Aucune correction n'est déclarée faite ici.

**Règles qui s'appliquent à toutes les corrections :**
- Certification : « Certification interne Bella Bay Academy — Coiffure, Esthétique et Cosmétologie », note discrète seulement. Aucun diplôme gouvernemental, aucune accréditation annoncée.
- Prix vérifiés seulement : formation vidéo 997 $, manuel 69 $, lot des 4 tomes 289 $. Aucun autre prix inventé.
- Aucune durée d'accès inventée, aucun statut fiscal inventé. Tout ce qui n'est pas décidé est marqué **[À DÉCIDER PAR SAMIRA — ne pas publier sans décision]**.
- Contenu original Bella Bay seulement. Aucune copie d'une autre école.
- **Ne fusionner aucune PR sans validation écrite de Samira.**

**Sources :** INTEGRATION-BELLABAY-CA.md (§ A.3 corrections C-01 à C-10, § A.5 les 6 points avant paiement), CONTROLE-MINISTERE.md (exigences 17 et 18 : intégration du site et cohérence des heures).

---

# Procédure GitHub — valable pour toutes les corrections C-01 à C-10

1. **Créer la branche** (une seule branche pour tout le lot, un commit par correction) :
   ```
   git checkout main
   git pull origin main
   git checkout -b corrections-site-2026-12-08
   ```
2. **Modifier les fichiers** indiqués dans chaque correction (voir « Fichier(s) / page(s) »). Les noms de fichiers HTML du repo autres que `academie.html` ne sont pas confirmés dans les sources : **vérifier le nom exact du fichier dans le repo avant de modifier** (ne pas deviner). Un commit par correction, message du type : `C-01 : réconcilier les heures affichées`.
3. **Vérifier en local** : ouvrir chaque page modifiée, relire le texte collé, vérifier chaque lien et chaque bouton.
4. **Pousser et ouvrir la PR** :
   ```
   git push -u origin corrections-site-2026-12-08
   ```
   PR vers `main`, titre : `Corrections site C-01 à C-10 — textes prêts, en attente de validation Samira`. Description : liste des corrections, lien vers ce fichier, et la liste « Décisions en attente de Samira » en fin de fichier.
5. **Ne pas fusionner.** La fusion exige la validation écrite de Samira (commentaire d'approbation sur la PR). Après fusion, vérifier chaque page en direct sur bellabay.ca (clics, boutons, PayPal sans achat réel non autorisé).
6. **Vérification en direct non faite dans ce fichier** : navigation par clic, destinations des boutons, paiement PayPal de bout en bout, visionnage des vidéos et téléchargement des manuels relèvent d'un navigateur en direct, à faire par l'agent parent.

---

# C-01 — Heures : trois totaux incompatibles

## Texte actuel problématique (tel que décrit dans INTEGRATION § A.3)
- Programme complet annoncé **500 h** (accueil + tarifs + FAQ, 10 000 $).
- Catalogue des 32 cours : **884 h**.
- 4 tomes : **1 582 h** (Tome 1 : 575 h, Tome 2 : 755 h, Tome 3 : 105 h, Tome 4 : 147 h).
- Écarts : Tome 1 575 h contre Coiffure 385 h (+190 h) ; Tome 2 755 h contre Esthétique 352 h (+403 h) ; Tome 3 105 h sans aucun cours BBA correspondant ; Tome 4 147 h = Gestion 147 h (seul tome cohérent).
- CONTROLE-MINISTERE (exigence 18) ajoute un quatrième total : la somme des 21 modules dans les manuels donne **950 h** — c'est le double comptage expliqué ci-dessous.

## Réconciliation chiffrée (à publier telle quelle ou à retirer)
- **884 h = total des 32 cours existants (V01–V16 + V19–V21), seul total justifié :**
  - Coiffure (V01–V08) : 15 + 60 + 12 + 20 + 45 + 30 + 65 + 138 = **385 h**
  - Esthétique (V09–V16) : 60 + 20 + 30 + 50 + 24 + 24 + 60 + 84 = **352 h**
  - Gestion (V19–V21) : 63 + 49 + 35 = **147 h**
  - Total : 385 + 352 + 147 = **884 h**
- **V17 + V18 = 66 h proposées (36 h + 30 h) : ne pas additionner.** Elles redécoupent BBA-EST-108 Maquillage professionnel (36 h), déjà compté dans V16 (84 h). 884 h + 66 h = 950 h serait un double comptage. Le total de 950 h qui apparaît dans CONTROLE-MINISTERE (exigence 18) est exactement ce double comptage : il ne doit pas être affiché sur le site.
- **Totaux des tomes (1 582 h) : à retirer ou à expliquer.** Ils ne correspondent à aucun total de cours : Tome 1 575 h contre 385 h, Tome 2 755 h contre 352 h, Tome 3 105 h contre 66 h proposées pour V17+V18. Recommandation : retirer les totaux en heures des pages des tomes et n'afficher que le nombre de chapitres et les cours couverts.
- **Programme complet 500 h : à retirer ou à justifier.** Coiffure + Esthétique + Maquillage = 385 + 352 = 737 h (sans la Gestion, qui n'est pas mentionnée dans le programme complet). Aucune définition ne donne 500 h.
- **V08 — Spécialisations coiffure, 138 h : à découper en 5 spécialisations.** Une leçon type de 14 minutes ne peut pas démontrer 5 spécialisations. Découpage proposé (heures des 5 cours BBA, attribution code ↔ spécialisation à confirmer par Samira) :
  - Balayage — 30 h
  - Extensions — 30 h
  - Perruques — 24 h
  - Coiffures événementielles — 24 h
  - Lissage — 30 h
  - Total : 30 + 30 + 24 + 24 + 30 = 138 h. Chaque spécialisation aura sa propre leçon, sa propre démonstration, son propre exercice et sa propre grille d'évaluation.

## Texte corrigé complet, prêt à coller

### Sur la page du programme complet (accueil + tarifs + FAQ)
> **Programme complet Bella Bay Academy — 884 heures**
>
> 32 cours : Coiffure 385 h, Esthétique 352 h, Gestion 147 h. Détail des heures par cours sur la page de chaque cours.
>
> Maquillage professionnel (V17 et V18, 66 h proposées) : en préparation, en attente de validation par Samira. Ces heures ne sont pas comptées dans le total de 884 h, car elles redécoupent le cours BBA-EST-108, déjà compté dans l'Esthétique.

### Sur chaque page de tome (remplace le total en heures du tome)
> **Contenu du tome :** [nombre de chapitres] chapitres, couvrant les cours [codes BBA]. Les heures sont indiquées cours par cours sur la page de chaque cours. Le total des heures du programme complet est de 884 h (32 cours).

### Sur la page du module V08
> **Spécialisations coiffure — 138 h, en 5 spécialisations**
>
> Balayage, extensions, perruques, coiffures événementielles, lissage. Chaque spécialisation fait l'objet de sa propre leçon, de sa propre démonstration et de sa propre évaluation. Détail des heures par spécialisation à confirmer par Samira avant publication.

## Fichier(s) / page(s) concerné(s)
- Page d'accueil (programme complet 500 h), page Tarifs (programme complet 500 h), FAQ (programme complet 500 h).
- Pages des 4 tomes (totaux 575 h / 755 h / 105 h / 147 h).
- Page du module V08 / academie.html (section V08).
- Noms de fichiers exacts à confirmer dans le repo (seul `academie.html` est confirmé par les sources).

## Procédure GitHub
- Branche : `corrections-site-2026-12-08` (voir procédure générale).
- Commit : `C-01 : réconcilier les heures affichées (884 h, retrait des totaux de tomes et du 500 h)`.
- PR : même PR que les autres corrections, ne pas fusionner sans validation de Samira.
- **Décision requise avant fusion :** Samira confirme les heures V17 (36 h) et V18 (30 h), et l'attribution code ↔ spécialisation pour le découpage de V08. Tant que ce n'est pas confirmé, le texte ci-dessus affiche V17/V18 comme « en préparation, heures non comptées ».

---

# C-02 — « Trousse complète / de base incluse » contre « aucune trousse n'est encore complète »

## Texte actuel problématique
- Programme complet 10 000 $ : « Trousse complète incluse ».
- Coiffure seule : « Trousse de base coiffure incluse ».
- Esthétique seule : « Trousse de base esthétique incluse ».
- Maquillage seul : « Trousse de base maquillage incluse ».
- Section Trousses du site : « Lecture honnête : aucune trousse n'est encore complète. » Seule la trousse 12 (Gestion) est complète par nature, parce qu'elle n'exige aucun achat.

## Texte corrigé complet, prêt à coller

### Sur chaque offre de formation (remplace « Trousse complète / de base incluse »)
> **Trousse de démarrage partielle — non incluse dans le prix de la formation.**
>
> Aucune trousse n'est complète aujourd'hui. La trousse de démarrage est partielle : les articles en vente sont listés sur la page de la trousse, le reste est à sourcer. Pour commander : écrire à bellabay.coiffure@gmail.com — le prix est confirmé par écrit avant tout paiement.
>
> [Lien vers la page de la trousse concernée : trousse de base Coiffure / trousse de base Esthétique / trousse de base Maquillage.]

### Sur la section Trousses (texte à conserver et à rendre cohérent avec les offres)
> **Lecture honnête : aucune trousse n'est encore complète.**
>
> Chaque trousse indique ses articles disponibles, ses articles en sourcing et ses articles bloqués. Aucun article bloqué n'est présenté comme inclus ou disponible. La trousse Gestion est complète par nature : elle n'exige aucun achat, seulement des fiches et modèles à télécharger après paiement.

## Fichier(s) / page(s) concerné(s)
- Pages des offres : programme complet, Coiffure seule, Esthétique seule, Maquillage seul (page Tarifs et pages de cours concernées, academie.html).
- Section Trousses du site.
- Noms de fichiers exacts à confirmer dans le repo.

## Procédure GitHub
- Branche : `corrections-site-2026-12-08`.
- Commit : `C-02 : retirer « trousse incluse », afficher « trousse de démarrage partielle » avec lien vers la trousse`.
- PR : même PR, ne pas fusionner sans validation de Samira.

---

# C-03 — Conditions d'annulation et de remboursement des formations non publiées

## Texte actuel problématique
- Site : « Conditions d'annulation et de remboursement transmises à l'inscription. » Aucune condition publiée sur la page lue.
- Les retours boutique (14 jours, crédit en boutique pour changement d'idée) et les retours de manuels numériques (aucun remboursement une fois livré par courriel, sauf fichier défectueux) existent, mais ne couvrent pas les formations.

## Texte corrigé complet, prêt à coller

> ## Conditions d'annulation et de remboursement — Formations Bella Bay Academy
>
> **Inscription.** L'inscription se fait par courriel (bellabay.coiffure@gmail.com) ou WhatsApp (514-582-2856). Les modalités sont confirmées par écrit avant le paiement. Le paiement se fait par PayPal. Le paiement par carte (Stripe) est annoncé « bientôt disponible » ; il n'est pas actif aujourd'hui.
>
> **Annulation par l'étudiante avant le début de la formation.** **[À DÉCIDER PAR SAMIRA — ne pas publier sans décision : délai d'annulation (en jours avant l'envoi des liens d'accès) et pourcentage remboursé, frais administratifs s'il y en a.]**
>
> **Après l'envoi des liens d'accès.** Une fois les liens privés de la formation envoyés par courriel (vidéos et manuels), l'accès est considéré comme livré. **[À DÉCIDER PAR SAMIRA — ne pas publier sans décision : remboursement partiel ou aucun remboursement après livraison de l'accès, et exceptions éventuelles.]**
>
> **Manuels numériques.** Aucun remboursement une fois le manuel livré par courriel, sauf fichier défectueux : dans ce cas, le fichier est remplacé ou remboursé.
>
> **Produits de la boutique.** Retour sous 14 jours ; pour un changement d'idée, un crédit en boutique est offert.
>
> **Versements manqués.** **[À DÉCIDER PAR SAMIRA — ne pas publier sans décision : ce qui se passe en cas de versement manqué — accès suspendu jusqu'à régularisation, délai de régularisation, frais s'il y en a.]** L'attestation interne est délivrée une fois le paiement complété.
>
> **Annulation par Bella Bay.** Si Bella Bay annule une formation, le montant payé est remboursé intégralement.
>
> **Comment demander une annulation ou un remboursement.** Écrire à bellabay.coiffure@gmail.com en indiquant le nom, le code du cours et la date du paiement. **[À DÉCIDER PAR SAMIRA — ne pas publier sans décision : délai de traitement de la demande.]**
>
> **Accès.** L'accès se fait par courriel : liens privés envoyés après confirmation du paiement. Aucun déblocage automatique instantané, aucun compte ni mot de passe à créer aujourd'hui. La durée d'accès après paiement **[À DÉCIDER PAR SAMIRA — durée en mois et ce qui se passe à l'expiration, à publier avant toute vente]**.

## Fichier(s) / page(s) concerné(s)
- Nouvelle section « Conditions d'annulation et de remboursement — Formations » à créer sur la page Tarifs et sur chaque page de cours (ou page dédiée liée depuis chaque page de cours), academie.html.
- La phrase « Conditions d'annulation et de remboursement transmises à l'inscription » est à retirer partout et remplacée par le lien vers ces conditions.
- Noms de fichiers exacts à confirmer dans le repo.

## Procédure GitHub
- Branche : `corrections-site-2026-12-08`.
- Commit : `C-03 : publier les conditions d'annulation et de remboursement des formations`.
- PR : même PR, ne pas fusionner sans validation de Samira.
- **Décision requise avant fusion :** Samira décide le délai et le pourcentage de remboursement avant le début, la règle après livraison de l'accès, la règle en cas de versement manqué, le délai de traitement des demandes et la durée d'accès. Les crochets **[À DÉCIDER PAR SAMIRA]** doivent être remplacés par les décisions avant publication — ne jamais publier la page avec les crochets.

---

# C-04 — Prix : n'utiliser que les prix vérifiés ; uniformiser la formulation fiscale

## Texte actuel problématique
- Prix vérifiés seulement : formation vidéo 997 $, manuel 69 $, lot des 4 tomes 289 $.
- Taxes : le site dit « Bella Bay est présentement un petit fournisseur sans numéros de TPS ni de TVQ — aucune TPS ni TVQ n'est facturée pour l'instant », avec la variante « inscription en cours » dans la section formation vidéo seulement.
- Autres prix du site (programme 10 000 $, Coiffure 4 500 $, Esthétique 3 500 $, Maquillage 2 500 $, module individuel 69 $, tomes 89 $/89 $/69 $/69 $, lots 229 $/289 $, licences 1 495 $/795 $ par an) : repris de l'audit, arithmétique vérifiée dans l'audit, mais affichage actuel à revérifier en direct avant campagne. Aucun autre prix de formation vidéo ou de manuel ne doit être publié sans preuve écrite.

## Texte corrigé complet, prêt à coller

### Formulation fiscale unique — à utiliser partout sur le site, sans variante
> **Taxes : Bella Bay est présentement un petit fournisseur sans numéros de TPS ni de TVQ — aucune TPS ni TVQ n'est facturée pour l'instant.**

La variante « inscription en cours » (section formation vidéo seulement) est à retirer et à remplacer par la formulation ci-dessus.

### Prix vérifiés — à afficher tels quels
> **Formation vidéo : 997 $. Manuel : 69 $. Lot des 4 tomes : 289 $.**
>
> Taxes : aucune TPS ni TVQ n'est facturée pour l'instant (petit fournisseur, sans numéros de TPS ni de TVQ).
>
> Le prix total de l'offre choisie, les versements s'il y en a, et ce que chaque versement débloque sont écrits sur la page avant le paiement.

### Pour les autres prix affichés (10 000 $, 4 500 $, 3 500 $, 2 500 $, tomes, lots, licences)
Ne pas les modifier dans cette correction. Les revérifier en direct avant toute campagne et ne les conserver que s'ils sont confirmés par écrit.

## Fichier(s) / page(s) concerné(s)
- Toutes les pages affichant un prix ou une mention fiscale : page d'accueil, page Tarifs, pages de cours (academie.html), section formation vidéo, section manuels.
- Noms de fichiers exacts à confirmer dans le repo.

## Procédure GitHub
- Branche : `corrections-site-2026-12-08`.
- Commit : `C-04 : uniformiser la formulation fiscale (petit fournisseur) et n'afficher que les prix vérifiés`.
- PR : même PR, ne pas fusionner sans validation de Samira.

---

# C-05 — Manuels « vendus à l'unité » contre achat par tome seulement

## Texte actuel problématique
- Annonce : « vendus à l'unité », « tous les manuels sont disponibles ». Réalité des boutons lus : chaque manuel individuel renvoie à l'achat du tome complet (89 $ ou 69 $).
- Trois formulations de livraison coexistent : liens affichés sur la page après confirmation PayPal ; liens envoyés par courriel ; « aucun manuel complet n'est téléversé publiquement ; les manuels sont transmis aux personnes inscrites ».

## Texte corrigé complet, prêt à coller

### Option recommandée (à choisir par Samira) — retirer « vendus à l'unité »
> **Manuels Bella Bay Academy**
>
> Les manuels sont vendus par tome complet : Tome 1 Coiffure 89 $, Tome 2 Esthétique 89 $, Tome 3 Cosmétologie 69 $, Tome 4 Gestion 69 $. Lot des 4 tomes : 289 $.
>
> **Livraison des manuels — une seule procédure.** Aucun manuel complet n'est téléversé publiquement. Après confirmation du paiement, les manuels sont transmis par courriel à la personne inscrite. Il n'y a aucun déblocage automatique instantané.
>
> **Manuels numériques :** aucun remboursement une fois le manuel livré par courriel, sauf fichier défectueux (remplacement ou remboursement).

### Si Samira choisit l'autre option — vendre le manuel seul à l'unité
Publier alors, pour chaque manuel : son prix à l'unité (69 $ vérifié pour le manuel — tout autre prix à l'unité exige une preuve écrite), son bouton d'achat propre, et la même procédure de livraison par courriel. Ne pas publier l'option « à l'unité » sans prix et sans bouton propres à chaque manuel.

## Fichier(s) / page(s) concerné(s)
- Section Manuels du site, pages des tomes, pages de cours (academie.html), page Tarifs.
- Noms de fichiers exacts à confirmer dans le repo.

## Procédure GitHub
- Branche : `corrections-site-2026-12-08`.
- Commit : `C-05 : retirer « vendus à l'unité » et publier une seule procédure de livraison des manuels`.
- PR : même PR, ne pas fusionner sans validation de Samira.
- **Décision requise avant fusion :** Samira choisit entre « par tome seulement » (recommandé) et « à l'unité avec prix et bouton propres ».

---

# C-06 — Tome 3 Cosmétologie sans cours BBA ; offre « Maquillage seul » non détaillée

## Texte actuel problématique
- Tome 3 (105 h, 6 chapitres) vendu 69 $, inclus au programme complet et aux lots, sans aucun cours BBA correspondant dans les 32 cours.
- Offre « Maquillage seul » 2 500 $ : le maquillage est le cours BBA-EST-108 (36 h) dans l'Esthétique ; le contenu exact de l'offre n'est pas détaillé.
- Programme complet (Coiffure + Esthétique + Maquillage) ne mentionne pas la Gestion (BBA-GES, 8 cours).

## Texte corrigé complet, prêt à coller

### Sur la page du Tome 3
> **Tome 3 — Cosmétologie : Maquillage professionnel — en préparation**
>
> Contenu prévu : V17 Maquillage professionnel — fondements, préparation de la peau, teint et correction (36 h proposées) ; V18 Maquillage de mariée, de soirée et pour la photographie (30 h proposées). 6 chapitres.
>
> **Statut : en préparation, en attente de validation par Samira. Les cours V17 et V18 ne sont pas vendus tant que Samira ne les a pas validés et que les vidéos ne sont pas filmées et vérifiées.**
>
> Le Tome 3 est inclus au programme complet et aux lots à titre de contenu en préparation ; il sera transmis par courriel une fois validé.

### Sur la page de l'offre « Maquillage seul »
> **Maquillage seul — contenu exact**
>
> Cours BBA-EST-108 Maquillage professionnel (36 h), dans le département Esthétique. Inclus : leçons vidéo (une fois générées et validées), manuel du module, exercices, quiz avec corrigé, évaluations internes.
>
> Exclu : la colle professionnelle pour cils (à sourcer, non incluse) — théorie seulement pour les extensions de cils tant qu'elle n'est pas sourcée et confirmée. Trousse de démarrage partielle, non incluse (voir C-02).
>
> **[À DÉCIDER PAR SAMIRA — ne pas publier sans décision : confirmer que le prix de 2 500 $ correspond bien à ce contenu exact, ou corriger le prix / le contenu.]**

### Sur la page du programme complet
> **Programme complet : Coiffure (385 h) + Esthétique (352 h) + Gestion (147 h) = 884 h.**
>
> La Gestion (BBA-GES, 8 cours) fait partie du programme complet. Le Maquillage professionnel (V17/V18) est en préparation et n'est pas compté dans le total de 884 h (voir C-01).

## Fichier(s) / page(s) concerné(s)
- Page du Tome 3, page de l'offre « Maquillage seul », page du programme complet, page Tarifs, academie.html.
- Noms de fichiers exacts à confirmer dans le repo.

## Procédure GitHub
- Branche : `corrections-site-2026-12-08`.
- Commit : `C-06 : détailler le Tome 3 et l'offre Maquillage seul, statut « en préparation » pour V17/V18`.
- PR : même PR, ne pas fusionner sans validation de Samira.
- **Décision requise avant fusion :** Samira valide (ou non) les heures V17/V18 et confirme le contenu exact de l'offre « Maquillage seul » et son prix.

---

# C-07 — Liens YouTube privés et liens BB_YOUTUBE / BB_MANUELS à coller

## Texte actuel problématique
- Audit : aucune URL de vidéo de formation, aucune liste de vidéos par module, aucun extrait visionnable dans le texte lu ; seule mention : « seuls les extraits gratuits sont visibles sur YouTube », sans URL ni nom de chaîne. Les 3 seules vidéos avec URL lues sont des vidéos produits, pas des vidéos de formation.
- Les liens privés sont à coller dans BB_YOUTUBE / BB_MANUELS après paiement.

## Texte corrigé complet, prêt à coller

### Sur chaque page de cours (section Accès)
> **Accès aux vidéos et aux manuels**
>
> Après confirmation du paiement, les liens privés de la formation sont envoyés par courriel : liens vidéo (BB_YOUTUBE) et liens de manuels (BB_MANUELS), un lien par module. Il n'y a aucun déblocage automatique instantané, aucun compte ni mot de passe à créer aujourd'hui.
>
> **Aucune leçon vidéo complète n'existe aujourd'hui.** Les scripts et les storyboards sont prêts ; les leçons seront générées et validées une par une, en commençant par la coupe pour femmes (V05), puis le maquillage de mariée (V18). Aucun lien vidéo n'est collé avant que la leçon soit générée, vérifiée et validée par Samira.
>
> Extraits gratuits : seuls les extraits gratuits sont visibles sur YouTube. [Nom de la chaîne et URL à ajouter une fois confirmés — ne pas inventer.]

## Fichier(s) / page(s) concerné(s)
- Chaque page de cours (academie.html), page d'accueil, section vidéos.
- Noms de fichiers exacts à confirmer dans le repo.

## Procédure GitHub
- Branche : `corrections-site-2026-12-08`.
- Commit : `C-07 : accès par courriel (BB_YOUTUBE / BB_MANUELS), aucun lien avant génération et validation`.
- PR : même PR, ne pas fusionner sans validation de Samira.
- Rappel : ne coller aucun lien privé dans BB_YOUTUBE / BB_MANUELS avant que la leçon correspondante soit générée, vérifiée et validée. Vérification en direct par l'agent parent.

---

# C-08 — Paiement et accès : PayPal manuel, pas de libre-service ; espace étudiant absent

## Texte actuel problématique
- 32 fiches : seul bouton « Manifester mon intérêt », aucun bouton d'achat ni prix de cours à l'unité.
- Paiement PayPal après confirmation écrite des modalités, par courriel/WhatsApp. Stripe annoncé « bientôt disponible », pas actif.
- Espace étudiant déclaré absent : « L'espace étudiant en ligne n'est pas encore disponible. »

## Texte corrigé complet, prêt à coller

### Sur chaque page de cours (section Inscription et accès)
> **Comment s'inscrire**
>
> 1. Cliquer « Manifester mon intérêt », puis écrire par courriel (bellabay.coiffure@gmail.com) ou WhatsApp (514-582-2856).
> 2. Les modalités sont confirmées par écrit avant le paiement.
> 3. Payer par PayPal. Le paiement par carte (Stripe) est annoncé « bientôt disponible » ; il n'est pas actif aujourd'hui.
> 4. Après confirmation du paiement, recevoir par courriel les liens privés de la formation (vidéos et manuels). Il n'y a aucun déblocage automatique instantané, aucun compte ni mot de passe à créer aujourd'hui.
>
> **Espace étudiant en ligne : pas encore disponible.** L'espace étudiant en ligne n'est pas encore disponible. Les étudiantes inscrites reçoivent leurs documents, leurs manuels et leurs communications par courriel. Le suivi de la progression est manuel, par courriel, jusqu'à la mise en place d'un outil : leçon vue déclarée, exercice remis par courriel ou vidéo, note consignée par Bella Bay. **[À DÉCIDER PAR SAMIRA — ne pas publier sans décision : délai de réponse annoncé pour l'envoi des liens et le suivi par courriel.]**
>
> **Ce parcours n'est pas un libre-service automatisé.** Ne pas promettre un parcours 100 % en ligne automatisé tant qu'il n'existe pas.

## Fichier(s) / page(s) concerné(s)
- Les 32 fiches de cours (academie.html), page d'accueil, page Tarifs.
- Noms de fichiers exacts à confirmer dans le repo.

## Procédure GitHub
- Branche : `corrections-site-2026-12-08`.
- Commit : `C-08 : assumer explicitement le parcours manuel (PayPal, courriel, espace étudiant absent)`.
- PR : même PR, ne pas fusionner sans validation de Samira.
- Vérification en direct par l'agent parent : tester la destination du bouton « Manifester mon intérêt » et le parcours PayPal (sans achat réel non autorisé).

---

# C-09 — Destinations des boutons et FAQ ; licence 19 $/élève/cours

## Texte actuel problématique
- Destinations non visibles dans l'extraction texte : « Manifester mon intérêt », « S'inscrire », « Acheter », « Demander la trousse », « Vérifier un certificat », lien « FAQ complète — 14 réponses » (10 questions dans la FAQ principale + 4 dans le second bloc, avec chevauchement).
- Licence école : « + 19 $ / élève / cours » aux Tarifs, absent de la section Licences.

## Texte corrigé complet, prêt à coller

### Section Licences (ajouter la mention manquante)
> **Licence école : + 19 $ / élève / cours.**
>
> [Détail des droits couverts par la licence — à compléter par Samira avant publication : nombre d'élèves, durée, cours couverts. Ne pas inventer.]

### FAQ (harmonisation)
> **FAQ complète — 14 réponses.**
>
> Fusionner les 10 questions de la FAQ principale et les 4 questions du second bloc en une seule liste de 14 réponses, sans chevauchement (retirer les doublons). Chaque réponse renvoie à la section concernée du site (heures C-01, trousses C-02, annulation C-03, prix et taxes C-04, manuels C-05, accès C-07/C-08).

### Boutons (à tester avant de déclarer le parcours fonctionnel)
- « Manifester mon intérêt » → courriel bellabay.coiffure@gmail.com / WhatsApp 514-582-2856.
- « S'inscrire » → [destination à confirmer au clic].
- « Acheter » → [destination à confirmer au clic].
- « Demander la trousse » → [destination à confirmer au clic].
- « Vérifier un certificat » → vérification par courriel (nom, code du cours, numéro unique) — voir A.5 point 6.

## Fichier(s) / page(s) concerné(s)
- Section Licences, page Tarifs, FAQ (principale + second bloc), toutes les pages portant les boutons listés, academie.html.
- Noms de fichiers exacts à confirmer dans le repo.

## Procédure GitHub
- Branche : `corrections-site-2026-12-08`.
- Commit : `C-09 : harmoniser la FAQ (14 réponses sans doublon) et ajouter la licence 19 $/élève/cours à la section Licences`.
- PR : même PR, ne pas fusionner sans validation de Samira.
- **À faire avant de déclarer le parcours fonctionnel :** tester chaque bouton au clic en direct (agent parent) et inscrire la destination réelle de chaque bouton dans ce fichier.

---

# C-10 — Matériel bloqué à signaler partout de la même façon

## Texte actuel problématique
- Colle à cils, gel/acrylique/lampe UV-LED/ponceuse, cire/chauffe-cire/bandes (0), appareils esthétiques (0), BaBylissPRO sur demande, colorants/oxydants en sourcing avec INCI et fiches de données de sécurité.
- Formulation à utiliser partout, dans le manuel, le script, la fiche produit et la page du cours : « Théorie seulement. Sans [matériel] disponible et confirmé, il n'y a pas de [pratique] réelle. »

## Texte corrigé complet, prêt à coller

### Phrase type — à appliquer partout, dans le manuel, le script, la fiche produit et la page du cours
> **Théorie seulement. Sans [matériel] disponible et confirmé, il n'y a pas de [pratique] réelle.**

### Applications par module (remplacer [matériel] et [pratique] dans chaque cas)
- **V03 — Appareils professionnels :** « Théorie seulement. Sans BaBylissPRO disponible et confirmé, il n'y a pas de démonstration réelle avec cet appareil. » (BaBylissPRO : sur demande seulement, disponibilité à confirmer — ne pas l'annoncer comme inclus.)
- **V07 — Soins et coloration :** « Théorie seulement. Sans colorants, oxydants et décolorants sourcés et confirmés (INCI et fiches de données de sécurité exigés), il n'y a pas de coloration réelle. »
- **V11 — Épilation :** « Théorie seulement. Sans cire, chauffe-cire et bandes disponibles et confirmés, il n'y a pas d'épilation réelle à la cire. »
- **V13 — Appareils esthétiques :** « Théorie seulement. Sans appareil esthétique disponible et confirmé, il n'y a pas d'utilisation réelle d'appareil. »
- **V15 — Ongles et prothèses ongulaires :** « Théorie seulement. Sans gel, acrylique, lampe UV-LED et ponceuse disponibles et confirmés, il n'y a pas de pose réelle de gel ou d'acrylique. » (Manucure, pédicure et pose press-on : pratique disponible.)
- **V16 et V18 — Maquillage, cils et sourcils / Maquillage de mariée :** « Théorie seulement. Sans colle professionnelle pour cils disponible et confirmée, il n'y a pas de pose réelle d'extensions de cils. » (Maquillage, faux-cils : pratique disponible.)
- **V06 — Coupes pour hommes :** « Théorie seulement. Sans tondeuse disponible et confirmée, il n'y a pas de démonstration réelle à la tondeuse. »

### Sur chaque fiche produit concernée
Ajouter la même phrase sur la fiche produit du matériel bloqué, et ne jamais présenter le matériel bloqué comme inclus ou disponible.

## Fichier(s) / page(s) concerné(s)
- Pages des cours V03, V06, V07, V11, V13, V15, V16, V18 (academie.html), fiches produits concernées, section Trousses.
- Noms de fichiers exacts à confirmer dans le repo.

## Procédure GitHub
- Branche : `corrections-site-2026-12-08`.
- Commit : `C-10 : appliquer la formulation « Théorie seulement… » sur les pages des modules concernés`.
- PR : même PR, ne pas fusionner sans validation de Samira.
- Vérifier à chaque relecture qu'aucune page ne promet le matériel bloqué comme inclus ou disponible.

---

# A.5 — Ce que l'étudiante doit comprendre avant de payer — 6 points à mettre sur chaque page de cours

Ces 6 points doivent figurer sur **chaque page de cours, avant tout paiement**. Si l'un des 6 points manque sur une page, la page n'est pas prête à vendre. Texte complet, prêt à coller :

> ## Avant de payer — 6 points à comprendre
>
> **1. Formation privée, certification interne.** C'est une formation privée Bella Bay Academy, avec certification interne Bella Bay Academy — Coiffure, Esthétique et Cosmétologie. Le document délivré atteste qu'une formation a été suivie chez Bella Bay Academy, selon ses critères internes. Il ne remplace pas un diplôme ou une qualification exigée, le cas échéant, par la loi ou par un employeur ; les exigences pour exercer varient et il revient à l'étudiante de les vérifier pour sa situation.
>
> **2. Certification interne seulement.** Le document délivré est la Certification interne Bella Bay Academy — Coiffure, Esthétique et Cosmétologie. Il atteste une formation suivie chez Bella Bay Academy, selon ses critères internes. Il ne s'agit pas d'un diplôme d'études professionnelles, d'un diplôme ministériel ni d'un certificat de qualification professionnelle. Pour obtenir un certificat reconnu au Québec, un examen final de validation au ministère peut être exigé — ministère, procédure, admissibilité et calendrier non précisés sur le site aujourd'hui, à documenter sans présenter la démarche comme acquise.
>
> **3. Ce qui est inclus et ce qui est exclu.** Inclus : leçons vidéo (une fois générées et validées), manuel du module (Tome 1, 2, 3 ou 4 selon le module), exercices, quiz avec corrigé, évaluations internes, fiches et modèles pour la Gestion. Exclu : le matériel bloqué (colle à cils, gel/acrylique/lampe UV-LED/ponceuse, cire/chauffe-cire/bandes, appareils esthétiques, BaBylissPRO sur demande, colorants/oxydants en sourcing) — théorie seulement tant qu'il n'est pas sourcé et confirmé ; aucune trousse complète n'est incluse tant qu'aucune trousse n'est complète (voir C-02) ; les trousses de base sont des trousses de démarrage partielles, à commander par courriel, prix confirmé par écrit avant paiement.
>
> **4. Prix total.** Prix vérifiés seulement : formation vidéo 997 $, manuel 69 $, lot des 4 tomes 289 $. Taxes à vérifier au moment de la publication (voir C-04). Aucun autre prix de formation vidéo ou de manuel ne doit être inventé. Le prix total de l'offre choisie, les versements s'il y en a, et ce que chaque versement débloque doivent être écrits sur la page avant le paiement.
>
> **5. Accès après paiement et durée.** Accès par courriel : liens privés envoyés après confirmation du paiement (BB_YOUTUBE pour les vidéos, BB_MANUELS pour les manuels). Aucun déblocage automatique instantané, aucun compte ni mot de passe à créer aujourd'hui. La durée d'accès après paiement n'est pas précisée dans les plans lus : elle doit être publiée sur chaque page de cours avant toute vente (par exemple, durée en mois et ce qui se passe à l'expiration), sans inventer une durée ici. **[À DÉCIDER PAR SAMIRA — durée d'accès à publier avant toute vente.]**
>
> **6. Conditions de la certification interne.** Pour obtenir la certification interne : progression minimale 80 % des leçons vues et exercices remis, exercices remis, évaluation finale réussie à 70 % ou plus, quiz 4/5 par leçon, exercice 14/20, hygiène (V01 ou V09) réussie avant toute pratique, paiement complété. L'attestation interne est délivrée une fois le paiement complété. Vérification du document par courriel, avec nom, code du cours et numéro unique ; aucun délai de réponse n'est garanti aujourd'hui — le délai doit être publié.

**Pages concernées :** les 32 fiches de cours (academie.html) + chaque page d'offre (programme complet, Coiffure seule, Esthétique seule, Maquillage seul, Gestion).

**Procédure GitHub :** branche `corrections-site-2026-12-08`, commit `A.5 : ajouter les 6 points avant paiement sur chaque page de cours`, même PR, ne pas fusionner sans validation de Samira.

---

# Notes transversales

- **Durée des leçons vidéo — CONTRADICTION À TRANCHER PAR SAMIRA :** CONTROLE-MINISTERE (exigence 8) indique une cible officielle de **5 à 10 minutes par leçon** (jusqu'à 20 minutes pour certaines), décidée par Samira ; MEMORY.md (modifié le 8 déc. 2026) indique **10 à 15 minutes, jusqu'à 20 minutes pour certaines**. Ne pas afficher de durée de leçon sur le site tant que Samira n'a pas tranché entre les deux cibles. L'ancienne cible de 10 à 15 minutes reste dans les tableaux d'INTEGRATION. Aucune leçon complète n'existe aujourd'hui (0 vidéo).
- **Aucune catégorie vide « À venir » :** chaque élément non prêt porte son statut exact et son étape suivante (voir INTEGRATION § A.1).
- **Formule interdite :** ne pas utiliser « Ce n'est pas un DEP » ; utiliser la formulation positive « Certification interne seulement » (A.5 point 2).
- **Vidéos anciennes :** ne plus utiliser la première photo (uniforme de sécurité, cheveux blonds) ni l'échantillon de maquillage de mariée comme référence de cadrage (robe visible).

---

# Décisions en attente de Samira (bloquent la fusion de la PR)

1. **Heures V17/V18 :** confirmer 36 h (V17) et 30 h (V18), et le contenu du redécoupage de BBA-EST-108.
2. **Durée d'accès après paiement :** durée en mois et ce qui se passe à l'expiration (A.5 point 5, C-03, C-08).
3. **C-03 — conditions de remboursement des formations :** délai et pourcentage de remboursement avant le début ; règle après l'envoi des liens d'accès ; règle en cas de versement manqué ; délai de traitement des demandes.
4. **C-05 — manuels :** vendre par tome seulement (recommandé) ou à l'unité avec prix et bouton propres.
5. **C-06 — offre « Maquillage seul » :** confirmer le contenu exact (BBA-EST-108, 36 h) et le prix de 2 500 $.
6. **C-01 — découpage de V08 :** confirmer l'attribution code BBA ↔ spécialisation pour les 5 spécialisations (balayage, extensions, perruques, coiffures événementielles, lissage).
7. **C-08 — délai de réponse annoncé** pour l'envoi des liens et le suivi par courriel.
8. **C-09 — licence école :** compléter le détail des droits couverts par la licence (+ 19 $ / élève / cours).
9. **Vidéos :** aucune leçon complète n'existe ; V05 à valider en premier, puis V18 — aucune vente de formation vidéo ne doit promettre une leçon existante.
10. **Durée des leçons :** trancher entre 5–10 min (CONTROLE-MINISTERE) et 10–15 min, jusqu'à 20 min (MEMORY.md, modifié le 8 déc. 2026) avant d'afficher une durée sur le site.

---

# Checklist de validation avant fusion (à cocher sur la PR)

- [ ] Les 10 corrections C-01 à C-10 sont appliquées, un commit par correction.
- [ ] Les 6 points A.5 figurent sur chaque page de cours, avant tout paiement.
- [ ] Aucun total d'heures incompatible ne subsiste (ni 500 h, ni 1 582 h, ni 950 h).
- [ ] Aucune mention « trousse complète / de base incluse » ne subsiste.
- [ ] Aucun crochet **[À DÉCIDER PAR SAMIRA]** ne subsiste dans le texte publié.
- [ ] Aucun prix, aucune durée d'accès, aucun statut fiscal inventé.
- [ ] Chaque bouton testé au clic en direct ; destinations inscrites dans ce fichier.
- [ ] Validation écrite de Samira sur la PR.
- [ ] Après fusion : vérification en direct de chaque page modifiée sur bellabay.ca.
