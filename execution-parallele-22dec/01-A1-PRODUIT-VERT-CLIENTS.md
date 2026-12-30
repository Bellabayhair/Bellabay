# 01 — A1 encaissement, produit vert, clients — Bella Bay — 22 décembre 2026

**Chantier A1 seulement. Préparation et vérifications publiques/locales en lecture seulement.**
Aucun paiement, achat test, abonnement, contrat, changement bancaire/fiscal, publication/modification de fiche, coupon, envoi client/fournisseur ou dépense effectué dans ce chantier. Aucune vente prétendue.

Sources relues : `EXECUTION-CONTINUATION3-22DEC.md`, `execution-continuation3-22dec/01-A1-ENCAISSEMENT.md`, `execution-continuation3-22dec/02-PRODUIT-VERT-CLIENTS.md`, `ARRANGE-DISTRIBUTION-22DEC.md`, `VRAI-MAQUILLAGE-VITE-22DEC.md`, `CLIENTS-CAISSE-22DEC.md`, `bb-global-100-22dec/01-V18-PDF-FICHE.md`.

## 1. Vérité — fait / preuve / bloqué

| Élément | Fait vérifié | Preuve | Bloqué / non prouvé |
|---|---|---|---|
| Ventes, commissions, client payant | **0 $, 0 $, 0** | État transmis et dossiers du 22 déc. concordants | Aucun premier dollar, client ou test |
| Paiement de bout en bout, fonds libérés | **0, 0 $** | 0 commande V18 rapportée | Livraison, encaissement, libération, réconciliation jamais testés |
| Produit vert 15/15 | **0** | Grilles ci-dessous | 14/15 ou moins = pas vert, pas vendable comme vert |
| V18 Payhip | Publié, **29,99 $ CAD**, PDF **387 KB** affiché | Page publique relue le 22 déc. 2026 (crawl 14:54 UTC) : https://payhip.com/b/V2l1A | Publié ≠ vert (7/15); 0 commande |
| Description publique V18 | Limitée à « Manuel Bella Bay Academy — certification interne. » | Même lecture publique | Ne dit ni 21 pages, ni sans vidéo/photo, ni inclus/non inclus, ni remboursement/support. **Ne pas promouvoir avant correction** |
| PDF local V18 | 21 pages rapportées, **396 767 octets** (387,5 Kio), SHA-256 `874f9736f4be4de164e00cde829efbb6128f8bc144e50118f98ca942650a7ee5` | Recalcul local le 22 déc. 2026, concordant avec la fiche locale et la taille affichée | Que le fichier servi par Payhip soit exactement ce hash : à prouver par le test A0 |
| Checkout Canada V18 | **31,49 $ CAD** précédemment vérifié sans achat | État transmis; arithmétique recalculée : 29,99 × 1,05 = 31,49 | Non revérifié en navigateur live ici; total = TPS 5 % seule, aucune TVQ visible |
| bellabay.ca | Page d'accueil publique relue le 22 déc. (crawl 14:53 UTC) | Texte récupéré de l'accueil : aucune occurrence « payhip » ni « V18 » | Ne prouve rien sur les autres pages du site; aucun lien V18 à ajouter avant A1 prouvé |
| Fourthwall | Affiche/tasse/tote **cachés**, Stripe « Setup in progress » | État transmis + dossier A1 | Étape Stripe exacte inconnue sans l'écran du bon compte; Canada = Stripe Connect seulement, pas de PayPal |
| Awin | QP Jewellers approuvé **8–15 %**, paiement incomplet | État transmis | 0 $ commission reçue; complétion paiement = action Samira |

**Conclusion inchangée : encaissement non prouvé, produit vert 0, clients 0. Tout ce qui suit est prêt à exécuter, rien n'est exécuté.**

## 2. A1 encaissement — voie Payhip/PayPal d'abord

### 2.1 Taxes : plateforme tranchée, statut de Samira inconnu
- Payhip officiel : collecte/remet TPS/TVH/TVP au Canada; **TVQ = exception**, à la vendeuse si elle est tenue de la percevoir.
- Petit fournisseur (fournitures taxables mondiales ≤ 30 000 $/trimestre et sur 4 trimestres) : pas d'obligation d'inscription ni de perception TPS/TVQ.
- Donc une seule question décide : **Samira est-elle inscrite aux fichiers TPS/TVQ, ou petit fournisseur non inscrit?**
  - Non inscrite + petit fournisseur → aucune TVQ à percevoir; 31,49 $ (TPS Payhip) cohérent. Consigner la déclaration.
  - Inscrite → configurer/percevoir/remettre la TVQ dans Payhip avant vente au Québec; total QC attendu ≈ **34,48 $** (29,99 × 1,14975, recalculé). Vente QC bloquée jusque-là.
- Pas un avis fiscal; doute = comptable/Revenu Québec. Revenu à déclarer dans tous les cas.

### 2.2 Frais et nets estimés (hypothèses, à confirmer sur transaction réelle)
- Payhip Free : 0 $/mois, 5 %/vente + processeur. PayPal Canada domestique : 2,90 % + 0,30 $ CAD.
- Plein prix : 29,99 − ≈1,50 (Payhip) − ≈1,21 (PayPal sur 31,49) = **net estimé ≈ 27,28 $ CAD** avant impôt sur le revenu.
- Test à 5,00 $ : total 5,25 $ (TPS seule) ou ≈5,75 $ (TPS+TVQ); net estimé ≈ **4,30 $ CAD** — assez au-dessus de 1,00 $ pour prouver le jalon malgré le frais fixe.
- PayPal nouveau vendeur : retenue possible **jusqu'à 21 jours**; accès accéléré exigeant un cellulaire principal confirmé — prévoir l'attente, marquer la commande intangible « Completed » si offert, ne compter le jalon qu'à fonds **disponibles**.

### 2.3 Fourthwall/Stripe — parallèle, lent même débloqué
- Canada = Stripe Connect seulement; l'idée d'un versement PayPal Canada est sans objet, ne pas l'envoyer.
- Stripe peut exiger identité photo, banque, courriel et vérification téléphone SMS/appel; aucune alternative sans téléphone documentée publiquement. Ne pas présumer que le téléphone est l'étape bloquante : seul l'écran du bon compte (courriel/mot de passe bellabay.coiffure@gmail.com, pas le Google personnel sans boutique) peut la nommer.
- Même terminé : versement mensuel, seuil **25 $**, délais bancaires. Une seule affiche ne déclenche pas nécessairement un versement. **Fourthwall ne prouve pas le premier dollar rapidement; produits cachés maintenus.**
- Diagnostic lecture seule préparé : Samira ouvre Settings > Billing and payouts et rapporte le titre exact de l'étape bloquante, capture masquée, aucun code. Aucun numéro emprunté/fictif, aucune saisie déléguée.

### 2.4 Awin — secondaire
QP Jewellers 8–15 % approuvé, paiement Awin incomplet, 0 $ reçu. Samira complète elle-même le paiement Awin; ensuite seulement premier lien affilié avec divulgation FR/EN claire, aucun logo sans droit. Commission comptée seulement reçue et non remboursée. Ne bloque pas A1 Payhip.

## 3. Premier produit vert — candidats et grille

| Candidat | Score | Verdict |
|---|---:|---|
| **V18 PDF 21 pages, Payhip** | **7/15** | **Prioritaire n° 1** : déjà publié, aucun stock/livraison physique |
| Blu Stream XV 410136 + base, Silhouet-Tone, 849 $ CAD + taxes | Non vert | Physique prioritaire; photo officielle/droits et compte manquants (fermé 24 déc.–4 janv.), prix final/disponibilité/délai/paiement non confirmés. Demande d'intérêt B2B seulement |
| Affiche/tasse/tote Fourthwall (29,99/34,99/14,99/27,99 $ USD) | Affiche 5/15 rapportée | Cachés, Stripe bloqué. Aucun lien d'achat |
| Maurina sérum vitamine C 20 % 60 ml | 5/15 | Soin, pas maquillage; prix CAD, encaissement/expédition, INCI, étiquette FR/EN, Santé Canada manquants |
| Blanka Lip Gloss Clear 5 mL, SKU BLNK-MB-01-01-LG-LG01 | 3/15 | Fulfillment derrière abonnement payant; concentrations/allergènes, étiquette FR/EN, droits photo, prix CAD livré Québec manquants |

### V18 — les 7 comptés, les 8 manquants
Comptés ✅ : contenu substantiel (6 544 mots), texte 100 % original, droits (aucune image/son, schémas textuels originaux, polices Noto), fiche honnête rédigée, PDF final 21 pages/hash ci-dessus, nettoyage éditorial, relecture FR complète.
Manquants ❌/🟡 non comptés : (8) validation Samira consignée du PDF + prix + textes; (9) prix/frais/net réels; (10) TVQ tranchée; (11) compte/PayPal vérifiés à l'écran; (12) livraison testée; (13) encaissement testé; (14) remboursement/support approuvés et testés; (15) fonds libérés + réconciliation écart 0,00 $.

Blu Stream, marge à connaître avant toute promesse : 849 − 717,75 = **131,25 $** (Laval–Montréal), 849 − 732,75 = **116,25 $** (région QC la plus chère), avant frais de paiement/retours. **Aucune remise pro ni ambassadrice 10 % sur ce produit** sans renégocier coût ou prix. Retour défectueux aux frais initiaux de la cliente, crédités si défaut confirmé; dommage transport = réclamation transporteur, remplacement discrétionnaire non garanti — à dire avant paiement.

Blanka/Maurina : demandes écrites complètes déjà rédigées dans `VRAI-MAQUILLAGE-VITE-22DEC.md`; envoi seulement sur autorisation nommée de Samira. Premier qui répond 15/15 par écrit avec documents devient le premier vrai produit; sinon rester à 0 vert.

## 4. Séquence verrouillée — une porte prouvée avant la suivante

```text
G0  Validation Samira + TVQ déclarée + compte/PayPal vérifiés à l'écran + textes approuvés
 → G1  A0 livraison 0 $ (coupon 100 % usage unique, expirant le jour même, code non publié)
  → G2  A1 encaissement réel plafonné (acheteur distinct, moyen non lié au PayPal vendeuse)
   → G3  Fonds libérés (disponibles, pas « en attente ») + réconciliation écart 0,00 $
    → V18 vert 15/15 seulement si 15/15
     → Vague clients 1 autorisée (texte + liste + adresse LCAP)
      → Premier dollar CLIENT (vraie cliente, prix réel, livré, libéré, réconcilié, non remboursé)
```

Détail d'exécution prêt, arrêt à chaque échec :
1. **Contrôles écran** (Samira présente, captures masquées datées) : Payhip Free, PayPal « Connected », devise CAD; PayPal sans limitation visible, banque/carte liée oui/non seulement, aucun numéro en clavardage.
2. **Fiche V18** : remplacer la description publique minimale par la fiche complète déjà rédigée (`bb-global-100-22dec/01-V18-PDF-FICHE.md` §4 : 21 pages, inclus/non inclus, sans vidéo/photo, certification interne seulement, remboursement/support approuvés, bellabay.ca seule adresse). Capture avant/après.
3. **A0** : coupon 100 %, limite 1 usage, expiration le jour même (attention UTC Payhip), code jamais publié; commande navigation privée, courriel distinct du compte vendeuse; vérifier courriel de livraison, lien, PDF téléchargé = 396 767 octets / hash §1; désactiver le coupon, capture. Registre : TEST 0 $.
4. **A1** : coupon privé usage unique −24,99 $ → prix test 5,00 $; **plafond dur 5,75 $ CAD taxes incluses — si le checkout dépasse, on arrête, on ne paie pas**. Acheteur distinct consentant, aucun auto-achat, **non remboursé** (décidé avant; remboursé = flux prouvé mais pas de premier dollar), étiqueté TEST A1, jamais vente cliente.
5. **Preuves** : fiche, checkout (total + détail taxes), confirmation Payhip, courriel livraison, détail PayPal (brut/frais/taxes/net/statut), solde en attente puis disponible, coupons désactivés.
6. **Réconciliation au cent**, écart ≠ 0,00 $ = porte fermée jusqu'à explication écrite. Jalon test seulement fonds disponibles/retirables, livrés, réconciliés, non remboursés; retenue PayPal jusqu'à 21 jours possible, noter la date annoncée.

Registre prêt (vide) : prix/coupon · taxes collectées et par qui remises · total payé · − frais Payhip · − frais PayPal · = net calculé / net vu / **écart 0,00 $ exigé** · statut fonds + dates · étiquette TEST 0 $ / TEST A1 / CLIENTE. TEST et CLIENTE jamais mélangés.

Premier dollar prouvé (test ou client, distingués) : net disponible ≥ 1,00 $ CAD après frais et taxes à remettre, produit livré, réconcilié écart 0,00 $, fonds libérés, non remboursé — les cinq ensemble.

## 5. Clients — prêt, rien envoyé, conditions d'entrée

**Condition commune : G3 atteint + produit vert (ou Blu Stream fiche/conditions confirmées) + adresse postale LCAP tranchée + autorisation Samira nommant vague + canal + texte final + liste.** Tant que ça ne tient pas ensemble, tout reste en préparation.

- **Blocage LCAP** : identification de l'expéditeur commercial exige une adresse postale valide; `bellabay.ca` seul risque de ne pas suffire. Aucune adresse inventée; messages marqués `[adresse postale LCAP approuvée]`. Décision Samira requise (adresse d'affaires dédiée, pas le domicile, ou canal non visé; avis juridique au besoin).
- Consentement documenté par personne (qui/quand/comment/texte/canal/source), désabonnement testé honoré ≤ 10 jours ouvrables, Loi 25 (minimum nécessaire, finalité, retrait), WhatsApp/SMS consentantes seulement, groupes admin seulement, avis intouchés, certification interne seulement, vidéos Academy 0/21 validées jamais vendues comme prêtes.
- Exclusions définitives : Lark, Marca College, CFP de Limoilou; anciens prospects et grandes chaînes déjà contactées retirés des vagues.

Vagues prêtes (détail, contacts, textes personnalisés : `CLIENTS-CAISSE-22DEC.md` et `execution-continuation3-22dec/02-PRODUIT-VERT-CLIENTS.md` §4–5) :
1. Consentantes V18 — petit lot pilote, lien Payhip, après vert.
2. Blu Stream B2B — 12 instituts/spas QC qualifiés; d'abord demande d'intérêt, « achetez » seulement fiche + paiement confirmés; A1–A5 un par un, relance unique à 5 jours ouvrables.
3. Boutiques cadeaux — 12; capsule Fourthwall seulement caisse ouverte et testée, avant cela critères de sélection seulement, aucun lien d'achat.
4. Academy employeurs — 12; manuels de perfectionnement, certification interne seulement, prix/accès confirmés avant paiement.
5. Élargissement — un produit vert à la fois, après premier dollar client et support maîtrisé.

Mesures honnêtes : consentements valides · envoyés · désabonnements · réponses · commandes clientes · remboursements · **net client libéré et réconcilié** · délai support réel. Objectif 50 ventes/jour = objectif, jamais promesse.

## 6. Prochaine action unique et autorisation précise requise

**Prochaine action unique : Samira envoie la décision G0/A0/A1 ci-dessous, les blancs remplis.** Rien d'autre ne démarre avant : ni fiche, ni coupon, ni test, ni vague cliente, ni envoi fournisseur.

> J'autorise, le ___ décembre 2026, la séquence A1 Payhip sur V18 https://payhip.com/b/V2l1A : (1) je valide le PDF V18 de 21 pages au prix de 29,99 $ CAD + taxes applicables et les textes remboursement (fichier défectueux/illisible/inaccessible ou double achat, demande sous 14 jours) et support (bellabay.coiffure@gmail.com, réponse sous 2 jours ouvrables); (2) remplacer la description publique par la fiche préparée; (3) créer un coupon 100 % usage unique pour le test de livraison 0 $ puis le désactiver; (4) créer un coupon privé usage unique de 24,99 $ de rabais et le paiement test réel par ___ (acheteur distinct consentant, moyen de paiement non lié à mon PayPal vendeuse), plafond 5,75 $ CAD taxes incluses, non remboursé, étiqueté test. Je déclare : je suis / je ne suis pas (rayer) inscrite aux fichiers TPS/TVQ. Aucun autre paiement, abonnement, contrat, changement de prix public, bancaire ou fiscal, ni envoi client n'est autorisé. Si un total dépasse le plafond ou qu'une étape échoue, on arrête et on me rapporte avant de continuer. — Samira Chamoun

Après réception : exécution G0→G1→G2 dans l'ordre, preuves datées, rapport avec écart de réconciliation et date de libération des fonds (G3, retenue PayPal possible jusqu'à 21 jours). Fourthwall reste caché (diagnostic lecture seule séparé quand Samira ouvre le bon compte); adresse postale LCAP à trancher avant tout envoi commercial; relances Silhouet-Tone (après réouverture le 4 janv.), Maurina et Blanka seulement sur autorisation nommée distincte.

**État final de ce chantier : inchangé et honnête — 0 $ ventes/commissions, 0 client payant, 0 produit vert, 0 encaissement prouvé, 0 fonds libérés. V18 publié 7/15, fiche publique à corriger, séquence complète prête et verrouillée par la décision ci-dessus.**
