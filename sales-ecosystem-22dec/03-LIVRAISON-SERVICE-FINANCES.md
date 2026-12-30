# Bella Bay Sales Ecosystem 3/3 — Livraison, service, fidélisation, visibilité et finances

**22 décembre 2026 — Samira Chamoun — adresse publique unique : https://bellabay.ca**
Aucune adresse physique publique. Aucun contact, aucune publication, aucun achat dans ce chantier.

## 0. État réel de départ — sans embellissement

- **0 produit vert, 0 $ de ventes confirmées.** Affiché ≠ publié ≠ vendu ≠ livré ≠ encaissé.
- **Fourthwall :** produits cachés, Stripe payouts « Setup in progress » — déblocage par Samira directement dans Stripe, jamais en clavardage. Affiche 29,99 / 34,99 USD, tasse 14,99 USD, tote 27,99 USD.
- **Blu Stream XV 410136 (Silhouet-Tone) :** 849 $ CAD + taxes choisi, fiche en staging seulement, bouton de demande d'intérêt, aucun paiement actif. Photo officielle/droits, compte, soumission finale, disponibilité/délai, paiement testé : manquants.
- **Règles non négociables :** aucun stock, aucun prépaiement fournisseur, aucun abonnement obligatoire, aucun frais caché, aucune publicité payante, aucun contrat sans autorisation explicite de Samira. Fournisseur payé après paiement cliente quand possible.
- **Avis intacts :** ne pas toucher au modèle d'avis — aucun faux avis, aucune note inventée, aucune sollicitation conditionnée à une note positive, aucun avis acheté.
- **Suivi visible :** chaque commande doit avoir un statut lisible par la cliente (confirmée → en production → expédiée → en transit → livrée / incident), sans qu'elle ait à écrire pour savoir où elle en est.

Sources internes lues : `FOURNISSEURS-LIVRAISON-22DEC.md`, `MISSION-22DEC-FOURTHWALL-PLATEFORMES.md`, `VENTES-DEVELOPPEMENT-22DEC.md`, `BELLA-AI-VENTES-STRATEGIE-ORGANIQUE-22DEC.md`, `MISSION-22DEC-DIVISIONS-AUTOMATISATION-FINANCES.md`, `site/BLU-STREAM-XV-410136-INTEGRATION.md`, `FOURTHWALL-VERIFICATION-OFFICIELLE.md`, tableau de bord finances CSV du 22 déc.

---

## 1. Livraison internationale — pays, frais, délais, douanes, taxes, retours, suivi

### 1.1 Principe : vendre seulement là où le prix livré est prouvé

On n'ouvre un pays que lorsque, pour ce produit précis, sont écrits et vérifiés : coût de base, frais de livraison cliente, délai production + transit, taxes/douanes (précollectées ou à la livraison), politique de retour applicable et suivi transporteur. Sinon le pays reste fermé sur la fiche — pas de « livraison mondiale » vague.

Ordre d'ouverture recommandé :

1. **Canada (Québec d'abord)** — marché de départ, français d'abord.
2. **États-Unis** — Fourthwall y produit/livre déjà; vérifier taxes de vente par État au checkout (Fourthwall marchand officiel).
3. **International sélectif** — seulement les pays où Fourthwall/POD produit localement ou livre avec taxes précollectées; sinon délai 2–4 semaines et douanes à la cliente = expérience à annoncer clairement avant paiement, jamais en surprise.

### 1.2 Fourthwall / POD (affiche, tasse, tote, encadrée, vêtements, papeterie)

| Élément | État vérifié 22 déc. | À afficher à la cliente |
|---|---|---|
| Production | Affiche 3–5 j ouvrables (compte : 3–7), tasse 4–8, tote 5–7 | « Fabriqué à la commande » + fourchette production, séparée du transit |
| Livraison cliente CA | Affiche 6,35 USD, tasse 8,09 USD, tote 7,29 USD | Montant exact au checkout, avant paiement; jamais « gratuite » sans calcul (déduite du profit) |
| Délai total | Majorité 5–8 jours; tasses US 7–10 jours; international souvent 2–4 semaines après production | Fourchette totale par pays, mise à jour si retard |
| Devise | Base USD non modifiable; affichage/paiement CAD possible (Settings > Checkout > Local currencies), conversion auto + tampon 2 %; profit conservé en USD; versement Stripe Canada en CAD après conversion, frais possibles | Prix CAD affiché = prix payé; ne pas promettre un taux |
| Taxes | Fourthwall marchand officiel : collecte/remise taxes de vente US et autres pays selon ses pages; Samira déclare les versements comme revenu au Canada | Taxes calculées au checkout; comptable local pour TPS/TVQ sur les revenus |
| Douanes | Commandes internationales possiblement assujetties à droits/taxes d'importation; précollectés ou avis au checkout selon destination; **ne jamais promettre « aucun frais de douane »** | Mention claire par pays avant paiement |
| Retours | Pas de retour remords/taille (sur demande). Dommage, défaut d'impression, mauvais article/taille : signalement ≤ 30 jours après livraison, photos obligatoires, remplacement sans coût créateur si approuvé, remboursement si remplacement impossible; droits légaux réservés. Colis perdu : remplacement après 2 semaines sans suivi (US), 3 semaines (international) | Politique en français simple sur la fiche + page retours |
| Suivi | Numéro de suivi transporteur transmis par Fourthwall | Bella Bay renvoie le lien de suivi dans la confirmation et l'espace cliente |

Blocages avant vert Fourthwall : Stripe payouts actifs, lecture des coûts de base par variante dans le compte, CAD activé et prix convertis vérifiés, checkout CA/US testé (taxes/douanes), décision sur la carte « How we charge you » retirée (protection contre débits vs exigence de lancement), achat test autorisé au montant exact, liens branchés depuis bellabay.ca (sous-domaine boutique.bellabay.ca recommandé, DNS seulement par Samira), affiche encadrée dorée FP-01 à créer dans le bon compte.

### 1.3 Blu Stream XV 410136 — Québec (Silhouet-Tone, Purolator)

- **Prix :** 849 $ CAD + taxes, livraison Québec incluse pour les régions couvertes — région, délai et prix final confirmés **par écrit avant paiement**, jamais après.
- **Coût livré de référence (avant taxes) :** 717,75 $ Laval–Montréal; 725,25 $ et 732,75 $ autres régions rapportées.
- **Expédition :** directe chez la cliente par le fournisseur, après paiement fonctionnel et confirmation écrite de disponibilité. Aucun stock chez Bella Bay.
- **Garantie :** 2 ans; documentation bilingue FR/EN; certification QPS rapportée par Silhouet-Tone.
- **Défaut soupçonné :** retour initial aux frais de la cliente, crédité si défaut de fabrication/composant confirmé après vérification.
- **Dommage/perte en transport :** photos et avis sans délai, réclamation transporteur selon politique fournisseur, remplacement discrétionnaire et non garanti — Bella Bay accompagne et documente, sans promettre ce que le fournisseur n'a pas promis.
- **Hors Québec / international :** fermé tant que coût livré, délai, taxes et retours ne sont pas écrits par région. Un équipement de 849 $ ne s'expédie pas « à l'aveugle ».

### 1.4 Autres fournisseurs — statut livraison (résumé des audits)

- **Équipro** (🟡) : expédition directe Amérique du Nord après paiement, traitement 12–24 h, expédition ~24 h, transport QC 40–90 $ (vapozone/base) et 20–35 $ (haute fréquence), garantie équipements 2 ans. Manque : formulaire de compte, photos/descriptions, prix final, paiement.
- **Printify** (🟡) : POD, tasse Canada 9,57 CAD + 11,79 livraison (public), production 1,6 j + transit 2–5 j. Manque : canal de vente lié, devise/taxes/douanes, étiquette FR/EN, publication test.
- **Spreadshop** (🟡) : boutique brouillons, marge/retours à lire dans le compte, checklist 0/3.
- **Chalut** (🟡) : livraison 10,75 $, aucun minimum; rencontre diplômes requise; expédition directe cliente à confirmer.
- **Novyco** (🔴 modèle actuel) : adresse du compte seulement (15,95 $ + taxes), incompatible direct-cliente sauf changement écrit.
- **Aosom, Eprolo, CJ, Superhairpieces, IVY, Maurina, Brands Warehouse** : aucun coût livré confirmé produit par produit, ou INCI/certificats/droits photos manquants — **non vendables** tant que ce n'est pas écrit. Aosom : contradiction revente marketplaces vs blogue, certificats jouets manquants (F21-002BN, F20, F30).

### 1.5 Règles d'affichage livraison sur chaque fiche

1. Prix tout inclus là où la loi l'exige (Québec : prix affiché = prix payé, taxes en sus annoncées clairement), devise explicite (CAD ou USD).
2. Délai = production + transit, en fourchette, par pays.
3. Douanes/taxes d'importation : précollectées ou à la livraison — dit avant le bouton payer.
4. Retours : ce qui est accepté, délai, qui paie le retour, remboursement ou remplacement.
5. Suivi : lien transmis automatiquement; statut visible dans l'espace cliente.
6. Aucune promesse de date garantie tant que le fournisseur ne la garantit pas par écrit.

---

## 2. Service après-vente — Bella AI + transfert humain

### 2.1 Rôle de Bella AI (assistante, pas remplaçante de Samira)

Bella AI répond vite et juste sur ce qui est documenté; elle transfère à l'humain dès que l'argent, la sécurité ou un litige entre en jeu. Elle ne promet jamais ce qu'un fournisseur n'a pas promis, n'invente ni délai, ni remboursement, ni disponibilité.

| Situation | Bella AI fait seule | Transfert humain (Samira) |
|---|---|---|
| Question produit (taille, matière, entretien, compatibilité) | Répond depuis la fiche vérifiée FR/EN (IT ensuite), cite la fiche | Question hors fiche ou allégation santé/sécurité |
| Confirmation de commande | Envoie confirmation : n° commande, produit, prix payé, taxes, délai estimé, lien suivi dès expédition | Paiement échoué, double débit, montant contesté |
| Suivi | Donne le statut transporteur, explique production vs transit, alerte si retard > fourchette | Colis perdu au-delà des seuils (2 sem. US / 3 sem. intl), adresse erronée |
| Retour / défaut | Ouvre le dossier : photos demandées, délai 30 j (Fourthwall) ou procédure Blu Stream, n° de dossier, prochaines étapes | Décision remboursement, geste commercial, retour hors politique |
| Réclamation / plainte | Accuse réception, résume, joint les preuves, donne un délai de réponse humaine | Toute plainte, menace légale, demande de remboursement, avis négatif à traiter |
| Academy | Accès, mot de passe, progression, où trouver le module | Certification, évaluation contestée, remboursement formation |
| Données personnelles | Explique quoi/ pourquoi, lien politique | Demande d'accès/suppression Loi 25, incident |

### 2.2 Parcours type, de la commande à la livraison

1. **Confirmation immédiate** (courriel + espace cliente) : merci, n° de commande, détail payé, délai production + transit, politique retour en 3 lignes, contact https://bellabay.ca.
2. **En production** : statut visible; message seulement si retard.
3. **Expédiée** : lien de suivi transporteur + date estimée.
4. **Livrée** : message de bienvenue, entretien du produit, invitation honnête à laisser un avis (sans incitatif lié à la note — modèle d'avis intact).
5. **Incident** : dossier ouvert avec photos, délai de traitement annoncé, suivi jusqu'à remplacement ou remboursement confirmé.

### 2.3 Garde-fous

- Français d'abord au Québec, anglais ensuite; ton chaleureux, réponses brèves et concrètes.
- Aucune donnée cliente transmise au fournisseur au-delà du minimum nécessaire à l'expédition (Loi 25 / PIPEDA).
- Journal de chaque dossier : date, commande, problème, preuves, décision, montant. C'est ce journal qui alimente les provisions retours en finances (§6).
- Délai de réponse humaine annoncé et tenu (ex. 1 jour ouvrable) plutôt qu'une promesse instantanée intenable.

---

## 3. Paniers abandonnés — consentement CASL / Loi 25

Règle d'or des audits : **relance seulement si consentement explicite, 1 relance maximum, puis arrêt.**

1. **Capture au panier/checkout :** courriel ou téléphone + case de consentement **distincte, non précochée**, texte clair (« M'aviser une fois si je laisse mon panier »). Horodatage, source, langue et texte exact conservés (preuve CASL + Loi 25).
2. **Contenu de l'unique relance :** rappel du produit laissé, prix et livraison identiques à la fiche, lien direct vers le panier, lien de désinscription fonctionnel, identification Bella Bay + https://bellabay.ca. Aucun faux compte à rebours, aucun « stock presque épuisé » inventé (modèle sans stock).
3. **Interdits :** relance sans consentement (tolérance zéro), achat de listes, relances en chaîne, SMS sans consentement exprès distinct, réutilisation du consentement panier pour l'infolettre (consentements séparés).
4. **Loi 25 :** finalité limitée, conservation minimale (purge des paniers non convertis après délai court défini), responsable des renseignements personnels identifié, droit d'accès/retrait honoré.
5. **Mesure :** taux de récupération sur relances consenties seulement; si le consentement est faible, on améliore la fiche (prix/livraison clairs) plutôt que de forcer la relance.

---

## 4. Fidélisation — points, récompenses, coupons, parrainage, VIP, pro

À activer **après** les premières ventes réelles, avec des marges mesurées — jamais financée par des prix gonflés ni par des promesses non provisionnées.

### 4.1 Points et récompenses

- Points gagnés sur commandes **payées et non remboursées** seulement (ex. 1 point / 1 $ CAD net de taxes), valeur de rachat fixe et affichée (ex. 100 points = 5 $), expiration annoncée à l'avance.
- Provision comptable dès l'émission : chaque point émis est une dette future dans le tableau de bord.
- Exclusions écrites : équipements pro à faible marge (Blu Stream), cartes-cadeaux, frais de livraison/taxes ne génèrent pas de points sauf décision contraire chiffrée.

### 4.2 Coupons

- Coupons à usage unique, traçables (source, campagne, marge après rabais vérifiée ≥ seuil), jamais cumulables par défaut.
- Sur Fourthwall, vérifier que le rabais ne fait pas passer la commande en négatif (carte de facturation de secours retirée = risque de débit ou de blocage; trancher avant publication).
- Aucun coupon « -50 % » sur un produit dont la marge nette réelle n'est pas connue.

### 4.3 Parrainage et ambassadrices

- Ambassadrices : **10 % sur le payé non remboursé** (plan « autrement » du 11 déc.), code personnel, versement après délai de retour écoulé, registre par ambassadrice.
- Parrainage cliente : récompense des deux côtés seulement après livraison + délai retour; anti-auto-parrainage (même adresse/paiement).
- Équipement pro et Academy : taux séparés ou exclus, car 10 % sur 849 $ (84,90 $) absorberait l'essentiel de la marge Blu Stream (voir §6.3).

### 4.4 VIP et pro

- **VIP cliente :** accès anticipé aux nouveautés, guides gratuits, points bonifiés — pas de rabais permanent non provisionné.
- **Pro / instituts / salons :** prix pro sur demande vérifiée (diplôme/entreprise), conditions écrites, facturation claire, aucun crédit sans entente. Career & Business Network : profils, portfolio, offres, candidatures — sans jamais rien dire sur une garantie d'emploi (règle Samira).
- **Academy :** diplômées = statut pro automatique dans le réseau, formation continue, répertoire d'entreprises partenaires.

---

## 5. Visibilité gratuite — aucun dollar de pub sans autorisation

Chaque produit vert devient une porte d'entrée organique. On ne publie que du vrai : produit vert, prix = fiche, image réelle ou mockup autorisé.

| Canal | Action gratuite | État / blocage 22 déc. |
|---|---|---|
| Google Merchant Center | Flux produits verts seulement, prix/devise/livraison/retours identiques à la fiche, images PNG/JPEG réelles | Compte à diagnostiquer; chute Canada rapportée 176 → 97 articles le 17 déc., cause inconnue |
| Pinterest | Épingles produits verts, `image_link` PNG/JPEG réels, domaine revendiqué | Échéances contradictoires dans les dossiers (23 / 25 déc.); seulement 4 images démontrées corrigées le 14 déc. — traiter comme urgent |
| YouTube | Academy (6 playlists), BB Kids histoire quotidienne 5–7 min, démos produits; titre/description/chapitres soignés | Accès chaîne, qualité, droits, sécurité enfants à vérifier; vidéos Academy 0/21 validées; ne dire « envoyé sur YouTube » que si prouvé |
| Instagram / Facebook | Contenu prêt publié après connexion, boutique/vitrine quand les comptes le permettent, groupes seulement avec accord de l'admin | Comptes à connecter/corriger par Samira |
| TikTok | Vidéos courtes démos/guides, lien https://bellabay.ca | Accès à confirmer; TikTok Shop Canada annoncé 1re moitié 2027 — pas un canal de vente actuel |
| SEO bellabay.ca | Fiches FR/EN complètes, guides (routine cheveux, couleur maison avec avertissements allergie, maquillage mariée, extensions), pages catégories propres, liens UTM par canal | 23 corrections prêtes non publiées rapportées; module 1 doit lire « Santé, sécurité, hygiène » partout |
| Guides gratuits | Aimants courriel avec consentement distinct; chaque guide mène à un produit vert, jamais l'inverse | Guides à produire (prix envisagés 12,99–19,99 $ pour versions payantes) |
| Créateurs / ambassadrices | Produit ou commission 10 % sur payé non remboursé, contenu authentique, divulgation partenariat | Aucun contact sans autorisation; aucune fausse vente/avis |
| Petites annonces / profils | LesPAC, Kijiji (identifiants à corriger), Google Business Profile (site web https://bellabay.ca), profils partout | bellabay.ca confirmé seulement sur LesPAC + GitHub au 14 déc.; le reste à connecter/vérifier |

Règle de mesure : sessions → fiche → panier → paiement confirmé. À conversion 1 %, 3 ventes/jour = 300 sessions qualifiées/jour; 50/jour = 5 000. Les leviers gratuits sont donc : plus de SKU verts, fiches qui convertissent (photo/prix/livraison clairs), ambassadrices, B2B récurrent, répétition clientes, nouveaux pays/langues — pas plus de spam.

---

## 6. Gestion financière par vente — formule et exemples chiffrés

### 6.1 Formule unique, identique partout

```
Bénéfice net réel (par commande) =
    Prix produit payé par la cliente (hors taxes collectées pour l'État)
  + Livraison facturée à la cliente (si Bella Bay la conserve)
  − Coût de base produit / coût fournisseur
  − Livraison payée au fournisseur/transporteur (si non facturée à la cliente)
  − Commission plateforme (% sur la base prévue au contrat)
  − Frais de traitement de paiement (% + fixe, sur le TOTAL payé : produit + livraison + taxes)
  − Commission ambassadrice/parrainage (10 % du payé non remboursé, si applicable)
  − Provision retours/remboursements (taux réel observé, jamais 0 par optimisme)
  − Provision points fidélité émis
  − Don provisionné (1 $/commande si confirmé par Samira — bénéficiaire et règles à écrire avant annonce)
  − Perte de conversion de devise (USD→CAD, tampon et frais Stripe)
  Taxes collectées ≠ revenu. USD et CAD jamais mélangés dans une même ligne.
```

Seuils de travail (audits) : net ≥ 10 USD et ≥ 20 % par article POD (repère Fourthwall); marge nette cible numérique ≥ 70 %, physique ≥ 30 % — à valider par Samira sur les chiffres réels. En dessous : relever le prix, différencier les formats, regrouper en bundle, ou ne pas publier.

### 6.2 Exemples Fourthwall (USD, avant taxes cliente et conversion CAD)

Données des audits : profit avant traitement = prix − coût de base. Traitement carte internationale 3,9 % + 0,30 USD (domestique US 2,9 % + 0,30), calculé sur produit + livraison (les taxes au total le réduiraient encore : ce sont des plafonds optimistes). Commission plateforme merch physique : 0 % (coût de base forfaitaire). Numérique : 5 % sur Free.

| Produit | Prix | Profit avant traitement | Livraison CA cliente | Total cliente avant taxes | Traitement intl 3,9 % + 0,30 | **Net estimé avant taxes/conversion** | Verdict |
|---|---:|---:|---:|---:|---:|---:|---|
| Affiche 12×16 | 29,99 | 18,99 | 6,35* | 36,34 | 1,72 | **≈ 17,27** | ✅ au-dessus du seuil 10 $ |
| Affiche 18×24 | 34,99 | 21,99 | 6,35 | 41,34 | 1,91 | **≈ 20,08** | ✅ meilleur de la vague 0 |
| Tasse petit format | 14,99 | 9,04 | 8,09 | 23,08 | 1,20 | **≈ 7,84** | ⚠️ sous le seuil 10 $ |
| Tasse format moyen | 14,99 | 6,49 | 8,09 | 23,08 | 1,20 | **≈ 5,29** | 🔴 relever/différencier |
| Tasse grand format | 14,99 | 4,49 | 8,09 | 23,08 | 1,20 | **≈ 3,29** | 🔴 ne pas publier à ce prix |
| Tote | 27,99 | 9,68 | 7,29 | 35,28 | 1,68 | **≈ 8,00** | ⚠️ sous le seuil, à relever ou bundle |

\* Livraison affiche CA rapportée à 6,35 USD; à relire par format dans le compte avant publication.

Lectures :

- La tasse à prix unique tous formats écrase la marge des grands formats : différencier 11 oz / 15 oz et relever le prix, ou la vendre en bundle avec l'affiche/tote.
- Toute livraison « gratuite » promotionnelle sort du profit : sur la tasse grand format, elle rendrait la vente négative.
- Le versement arrive en CAD (Stripe Canada) après conversion : le net CAD réel dépend du taux du jour et des frais de conversion — à enregistrer commande par commande, jamais estimé au taux du jour de la fiche.
- Provision retours : défauts remplacés sans coût créateur si approuvés par Fourthwall; provisionner quand même le temps de traitement et les cas non couverts.

### 6.3 Exemple Blu Stream XV 410136 (CAD, Québec)

| Ligne | Laval–Montréal | Autres régions QC |
|---|---:|---:|
| Prix de vente avant taxes | 849,00 | 849,00 |
| TPS 5 % + TVQ 9,975 % facturées à la cliente | 42,45 + 84,69 = 127,14 | 127,14 |
| Total payé par la cliente | 976,14 | 976,14 |
| Coût livré fournisseur avant taxes | 717,75 | 725,25 à 732,75 |
| **Marge brute avant frais** | **131,25 (15,5 %)** | **123,75 à 116,25** |
| Frais de paiement illustratifs 2,9 % + 0,30 sur 976,14 (à confirmer selon le moyen réel : Stripe/PayPal) | −28,61 | −28,61 |
| **Net avant temps, retours, don, commission** | **≈ 102,64** | **≈ 95,14 à 87,64** |

Points de vigilance :

- **Taxes :** si Bella Bay est inscrite TPS/TVQ, les taxes payées au fournisseur sont récupérables (CTI/RTI) et seule la taxe nette est remise (ici ≈ 19,65 $ en Laval–Montréal); sinon le calcul change complètement. Statut fiscal à confirmer avec un comptable avant la première vente — ce document ne remplace pas cet avis.
- **Commission 10 % ambassadrice = 84,90 $** : elle laisserait ≈ 18 $ avant temps/retours. Donc : exclure l'équipement pro du 10 %, ou taux pro fixe réduit, écrit avant toute promotion.
- **Retour défectueux :** retour initial aux frais cliente puis crédité si défaut confirmé — provisionner les cas contestés et le temps de dossier.
- **Don 1 $/commande** (si confirmé) et points fidélité : à provisionner dès la commande, pas à la fin du mois.

### 6.4 Registre et tableau de bord

- **Une ligne par commande :** transaction_id, date, division, SKU, plateforme, UTM, langue/pays, consentement relance, brut, taxes, frais plateforme/paiement, coût produit/livraison, commission, remboursement, don provisionné, net, versement reçu/en attente, expédition/livraison/retour.
- **Tableau de bord par division** (modèle CSV du 22 déc. déjà créé) : produits verts, unités, commandes payées, revenu brut, taxes collectées, frais, coûts, remboursements, don, marge nette — aujourd'hui 0 partout, et c'est ce 0 honnête qui sert de base.
- **Alertes rouges :** marge sous seuil, remboursement, plainte, lien mort, prix fiche ≠ flux Merchant/Pinterest, relance sans consentement, allégation non prouvée.

---

## 7. Priorités d'exécution

1. **Produits existants → ventes réelles.** Débloquer Stripe Fourthwall (Samira), lire les coûts par variante, ajuster tasse/tote au seuil, activer CAD, tester checkout CA/US, publier la vague 0, brancher bellabay.ca, achat test autorisé. En parallèle : photo/droits + compte + soumission Blu Stream, puis paiement testé avant bouton d'achat. Corriger Pinterest/Merchant pour ne diffuser que du vert.
2. **Affiliation.** Ambassadrices 10 % sur payé non remboursé, codes traçables, registre; affiliation marques seulement avec autorisation écrite (affiliation ≠ dropshipping, aucune marque tierce présentée comme Bella Bay sans écrit).
3. **Marketplace.** Phase 2 seulement : Etsy via sync Fourthwall (production déclarée, prix majorés pour absorber ≈ 10–11 % + 0,20 USD/fiche), KDP sans exclusivité pour livres/coloriage, Payhip Free pour numérique Academy. Non maintenant : Amazon.ca (compte restreint, stock/expédition), Walmart CA (retour CA/US + inventaire), Uber Eats/DoorDash (lieu physique + produits en main exigés).
4. **Pro.** Instituts/salons pour Blu Stream et équipements (demande d'intérêt d'abord, envoi un par un après approbation du texte exact), prix pro vérifiés, Career & Business Network pour diplômées et entreprises partenaires.
5. **Automatisation.** Bella AI service client, confirmations/suivi automatiques, relance panier consentie unique, registre finances alimenté à chaque commande, alertes marges/flux — chaque automatisation avec sa porte d'autorisation : publication, dépense et contact restent humains tant que Samira n'a pas autorisé.

---

## 8. Par division — revenus, partenaires, commissions, frais, admission, intégrations, blocages, actions

Légende admission : conditions pour qu'un produit de la division devienne **vert** (vendable). Partout : coût livré écrit, droits photos, conformité Canada, prix tout inclus clair, paiement testé, retours écrits, suivi visible.

### 8.1 Bella Beauty — coiffure et soins capillaires (P0/P1)
- **Revenus :** vente unitaire dropshipping/POD, bundles routine, affiliation autorisée.
- **Partenaires :** Fourthwall (accessoires POD), Équipro, Chalut (compte), Superhairpieces/IVY (extensions, compte pro), Maurina (commission rapportée 30 %, à confirmer).
- **Commissions/frais :** Fourthwall 0 % merch + traitement; Maurina 30 % rapporté (base/paiement à écrire); ambassadrices 10 %.
- **Admission :** INCI complète, étiquetage bilingue FR/EN, notification Santé Canada, composition extensions documentée, colle/remover seulement avec dossier conformité complet.
- **Intégrations :** fiches bellabay.ca, Merchant/Pinterest, guides cheveux SEO/YouTube.
- **Blocages :** aucun fournisseur unitaire confirmé par écrit; Eprolo sans INCI/devis; comptes pro/documents en attente.
- **Actions :** vague 0 Fourthwall d'abord; devis SKU par SKU; extensions Tape-in toutes couleurs seulement après composition + droits photos + GTIN/MPN.

### 8.2 Nails — ongles (P2)
- **Revenus :** POD accessoires, guides numériques, affiliation.
- **Partenaires :** à qualifier (aucun vert).
- **Commissions/frais :** selon plateforme (Fourthwall/Payhip 5 % numérique Free).
- **Admission :** conformité chimique/UV prouvée, INCI, sécurité électrique si lampe.
- **Intégrations :** catégorie séparée, guides, Pinterest.
- **Blocages :** gamme à construire, conformité non prouvée.
- **Actions :** commencer par numérique/guides; physique seulement après dossier conformité.

### 8.3 Makeup — maquillage (P1)
- **Revenus :** vente unitaire conforme, guides mariée/soirée (16,99 $ envisagé), affiliation.
- **Partenaires :** à qualifier; Lip Care Collection = concept seulement.
- **Commissions/frais :** plateforme + traitement; ambassadrices 10 %.
- **Admission :** INCI, étiquetage bilingue, Santé Canada, aucune allégation non prouvée.
- **Intégrations :** classification lèvres/visage/sourcils déjà faite; YouTube démos.
- **Blocages :** INCI non confirmé, 0 produit vert.
- **Actions :** guide numérique d'abord; produit physique après INCI écrit.

### 8.4 Spa — esthétique, épilation, bien-être (P2, équipements P1 via Blu Stream)
- **Revenus :** équipements pro (Blu Stream 849 $), Équipro (Vapoderm Digipro 850 $, base 90 $, Infraderm 590 $ rapportés), sous-catégories épilation (chauffe-cire, bandes, accessoires, avant/après, équipement pro).
- **Partenaires :** Silhouet-Tone, Équipro.
- **Commissions/frais :** marge équipement ≈ 116–131 $ brute; paiement ≈ 28,61 $ illustratif; exclure du 10 % ambassadrice ou taux pro réduit.
- **Admission :** photo officielle + droits, compte, soumission finale, disponibilité/délai Purolator, garantie/retours écrits, paiement testé.
- **Intégrations :** fiche staging prête, demande d'intérêt instituts, pro/VIP.
- **Blocages :** photo/droits, compte, prix final par région.
- **Actions :** fermer les 3 blocages Blu Stream; Équipro formulaire + photos.

### 8.5 Kids — BB Kids (P1, cœur; profit non prioritaire)
- **Revenus :** coloriages (KDP/POD), histoires numériques lues sur écran, jeux gratuits (trafic), accessoires conformes.
- **Partenaires :** KDP (imprimé 60 % du prix − impression; ebook 70/35 %), Fourthwall POD.
- **Commissions/frais :** KDP sans frais de publication, divulgation contenu IA, pas d'exclusivité Select par défaut.
- **Admission :** sécurité jouets CCPSA/SOR/2011-17, avertissements FR/EN, certificats par SKU; publicité < 13 ans au Québec très encadrée — commerce dans l'espace parents, aucun appel à acheter dans l'histoire/jeu; Loi 25 consentement parental < 14 ans, zéro donnée enfant visé.
- **Intégrations :** YouTube histoire quotidienne 5–7 min (accès/droits/sécurité à vérifier), coloriage 6–12 ans priorité, rose sparkly gardé 12+.
- **Blocages :** 0 produit vert; aucun cahier 800 pages prouvé en vente/imprimé.
- **Actions :** un coloriage KDP propre et vérifié avant toute annonce; prix enfants au plus bas possible sans baisser la qualité.

### 8.6 Baby — bébé/famille (P2)
- **Revenus :** BB EVERYDAY bébé/famille (20 emplacements), POD/dropship conforme.
- **Partenaires :** à qualifier; Aosom bloqué (certificats jouets incomplets).
- **Commissions/frais :** plateforme + traitement; bundles pour absorber le port CA.
- **Admission :** certificats sécurité par SKU, traçabilité, FR/EN; exclure au départ berceaux/poussettes/sièges auto.
- **Intégrations :** catégorie séparée, guides parents.
- **Blocages :** certificats manquants, 0 vert.
- **Actions :** aucun produit bébé sans certificat écrit; commencer par accessoires secs à faible risque documenté.

### 8.7 Academy — Bella Bay Academy + Career & Business Network (P0)
- **Revenus :** formations, manuels (lot 229/289 $ à décider), guides, memberships (Fourthwall 5 %), licences, réseau pro.
- **Partenaires :** Payhip Free (5 % + traitement), Fourthwall numérique (5 % Free), KDP livres, YouTube.
- **Commissions/frais :** 5 % plateforme numérique + traitement; ambassadrices à taux séparé.
- **Admission :** contenu original, certification **interne seulement** (« Certification interne Bella Bay Academy — Coiffure, Esthétique et Cosmétologie »), test complet inscription → paiement → accès → vidéo → quiz → progression, code élève testé, module 1 « Santé, sécurité, hygiène » partout.
- **Intégrations :** espace cliente/étudiante, 6 playlists YouTube, Career & Business Network (profils, portfolio, offres, candidatures).
- **Blocages :** vidéos 0/21 validées, trousses 0/313, manuels tomes 3–4 en brouillon, prix du lot indécis.
- **Actions :** une leçon complète validée par Samira avant de scaler; numérique vendable avant physique.

### 8.8 Digital — produits numériques (P0)
- **Revenus :** guides, planificateurs lus sur écran, manuels numériques, histoires; 20 fiches modèle A + 10 PDF brouillons (concepts).
- **Partenaires :** Fourthwall (5 % Free), Payhip (5 % Free), Gumroad (10 % + 0,50 $ + traitement — plus cher, Discover 30 % seulement pour l'audience).
- **Commissions/frais :** 5 % + traitement 2,9/3,9 % + 0,30; marge cible ≥ 70 %.
- **Admission :** fichier final, droits, prix/devise, livraison instantanée testée, taxes gérées (Fourthwall/Gumroad marchand; Payhip à revérifier), remboursement numérique écrit.
- **Intégrations :** liens depuis bellabay.ca, guides gratuits → payants, Pinterest/SEO.
- **Blocages :** rien de publié, vente non testée; correction Samira : vrais objets livrés pour BB EVERYDAY physique — le numérique écran reste pour livres/histoires/guides, pas de fiches imprimables maison comme produit final.
- **Actions :** publier 1 guide payant testé de bout en bout; mesurer avant d'élargir.

### 8.9 Innovation — IA, Pinky, nouveaux revenus (P2)
- **Revenus :** services IA, licences, Bella AI (service/vente), concepts à tester.
- **Partenaires :** aucun engagé; aucun contrat sans autorisation.
- **Commissions/frais :** à définir par offre; aucun abonnement obligatoire imposé aux clientes.
- **Admission :** guide retrouvé, activation non forgeable, permis si alarme/surveillance (BSP), Loi 25, soutien — Pinky **non vendable** en l'état (ni militaire, ni certifié, ni prêt).
- **Intégrations :** Bella AI §2, automatisation §7.5.
- **Blocages :** conformité/permis, produit non prouvé.
- **Actions :** Bella AI service d'abord (valeur immédiate), Pinky seulement après dossier complet.

### 8.10 Home — BB EVERYDAY maison/quotidien (P1/P2)
- **Revenus :** POD maison/cuisine/rangement, tote/affiche/tasse vague 0, bundles.
- **Partenaires :** Fourthwall, Printify, Spreadshop, Gelato/Art of Where (Montréal) à qualifier.
- **Commissions/frais :** coût de base + traitement; port CA unitaire écrase les petits accessoires → bundles obligatoires.
- **Admission :** coût livré par SKU/pays, mockups autorisés, qualité 5 étoiles interne (sans l'annoncer certifiée), couleurs belles (rose poudré→magenta/doré signature, variations permises, éviter gris/laideur).
- **Intégrations :** catalogue 200 emplacements (12 catégories), Merchant/Pinterest, SEO.
- **Blocages :** 0 prêt à vendre; compte/taxes/douanes/retours/intégration bellabay.ca non confirmés.
- **Actions :** vague 0 Fourthwall; puis top produits un par un au seuil de marge.

### 8.11 Pets — animaux (P3)
- **Revenus :** accessoires POD/dropship (10 emplacements BB EVERYDAY).
- **Partenaires :** à qualifier.
- **Commissions/frais :** plateforme + traitement; bundles.
- **Admission :** sécurité matériaux, aucune allégation santé animale non prouvée.
- **Intégrations :** catégorie séparée, contenu organique.
- **Blocages :** 0 vert, priorité basse.
- **Actions :** après Home/Beauty verts; accessoires secs d'abord.

### 8.12 Jewelry — bijoux fantaisie (P2)
- **Revenus :** POD catalogue Fourthwall, dropship conforme; **séparés impérativement** des autres gammes.
- **Partenaires :** Fourthwall catalogue; autres à qualifier (Walmart bijoux referral 20 % = non maintenant).
- **Commissions/frais :** coût de base + traitement.
- **Admission :** composition documentée, plomb/cadmium (enfants < 15 ans : limites strictes), photos réelles, longueur/poids/couleur sur fiche.
- **Intégrations :** page dédiée, Pinterest/Instagram.
- **Blocages :** 0 vert, composition non documentée.
- **Actions :** catalogue POD d'abord (conformité plateforme), import seulement avec rapports SKU.

### 8.13 Business — services entreprises, réseau, affiliation (P2)
- **Revenus :** affiliation 10 % ambassadrices (coût, pas revenu), partenariats autorisés, services B2B, Career & Business Network.
- **Partenaires :** instituts/salons/employeurs — aucun contact sans autorisation; Marca College a refusé les manuels (14 déc.), ne pas relancer sur ce sujet.
- **Commissions/frais :** écrites par entente; aucune marque tierce présentée partenaire sans écrit.
- **Admission :** entente écrite, base de commission, délai de paiement, droits d'image/marque.
- **Intégrations :** codes UTM/ambassadrice, registre, espace pro.
- **Blocages :** aucune entente active; prospection chiffres incohérents à corriger avant usage.
- **Actions :** affiliation interne (ambassadrices) après 1re vente; B2B pro Blu Stream en demande d'intérêt.

### 8.14 Wholesale — gros / revente B2B (P3)
- **Revenus :** revente B2B sans stock (commande après paiement), licences Academy.
- **Partenaires :** aucun canal gros actif; Pera = gros par boîte seulement (incompatible unitaire), Novyco/Chalut compte pro.
- **Commissions/frais :** marge B2B écrite par commande; aucun minimum imposé à Bella Bay sans autorisation.
- **Admission :** prix gros écrit, expédition directe ou adresse compte clarifiée, retours B2B écrits.
- **Intégrations :** espace pro, facturation.
- **Blocages :** modèle sans stock vs exigences gros; aucun stock sans autorisation.
- **Actions :** seulement des commandes fermes payées d'avance par le client B2B; sinon fermé.

### 8.15 Services — consultation et services cliente (P2)
- **Revenus :** consultation (49 $ rapporté, décision requise), services Academy/réseau.
- **Partenaires :** Samira/Bella AI avec transfert humain.
- **Commissions/frais :** traitement paiement; annulation/remboursement écrits avant vente.
- **Admission :** périmètre, durée, livrable, prix tout inclus, consentement enregistrement si applicable.
- **Intégrations :** réservation, espace cliente, suivi dossier.
- **Blocages :** aucun service actif prouvé; prix/décision en attente.
- **Actions :** décider la consultation 49 $ (oui/non, périmètre) avant toute annonce.

---

## 9. Ce qui ne se fera pas sans Samira

Déblocage Stripe/banque/identité, achat test (montant exact), connexion Facebook/Instagram/Pinterest/Kijiji/Shopify 2FA, documents fournisseurs (Superhairpieces, Chalut, Équipro, Silhouet-Tone), DNS boutique.bellabay.ca, décision carte de facturation Fourthwall, prix lot manuels 229/289 $, consultation 49 $, don 1 $ (bénéficiaire/règles), validation vidéo par vidéo, tout contact externe, toute publication, toute dépense.

**Prochaine vente verte visée :** affiche Fourthwall 18×24 (net estimé ≈ 20,08 USD avant taxes/conversion) ou Blu Stream Québec (≈ 87,64–102,64 $ CAD net avant temps/retours) — selon lequel débloque ses portes en premier. Ensuite paliers honnêtes : 1 → 5 → 10 → 25 → 50 ventes/jour, mesurés sur paiements confirmés seulement.
