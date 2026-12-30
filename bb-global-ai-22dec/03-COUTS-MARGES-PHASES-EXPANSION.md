# BB AI Business Solutions — Coûts réels, marges, phases et expansion

**Chantier 3/3 — 22 décembre 2026**
**Périmètre :** BB AI Business Solutions (services IA pour salons) → BB Business OS → BB Marketplace → Bella AI Global
**Prix test fournis :** installation 299 $ ; forfaits 99 $, 199 $/mois et 399 $/mois

> **Objectif de patrimoine personnel de 3 milliards $ : objectif de Samira, jamais garanti.** Ce document n'est ni un avis financier, ni un avis fiscal, ni un avis juridique. Tous les scénarios sont des hypothèses étiquetées, pas des prévisions.

---

## 0. Vérité de départ — à ne jamais maquiller

Au moment de ce document :

- **0 produit « vert »** confirmé vendable de bout en bout ;
- **0 $ de ventes et 0 $ de commissions** confirmés ;
- **Stripe / Fourthwall : « Setup in progress »** — l'encaissement n'est pas prouvé opérationnel ;
- **Awin : QP 8–15 %, paiement incomplet** — aucune commission encaissée à comptabiliser ;
- **GitHub : 89 fichiers en file** — le site n'est pas à jour de tout ce qui est préparé ;
- **Une démo n'est pas un système opérationnel.** Un écran qui s'affiche, un panier qui s'ouvre ou un lien de paiement créé ne prouvent ni encaissement, ni livraison du service, ni renouvellement ;
- **Aucun stock, aucune dépense, aucun abonnement, aucun contrat, aucune publicité sans autorisation de Samira ;**
- **Préserver bellabay.ca** : aucune phase ci-dessous ne justifie de casser le site actuel ;
- **Suivi visible** : chaque porte (section 12) exige une preuve vérifiable, pas une affirmation.

**Conséquence directe : la priorité absolue est A1 — l'encaissement.** Tant qu'un vrai paiement test n'est pas encaissé, remboursé proprement si c'est un test, et réconcilié, les marges ci-dessous restent de l'arithmétique, pas un modèle d'affaires prouvé.

---

## 1. Hypothèses de calcul — toutes étiquetées

### 1.1 Devise et taxes

- **Hypothèse : prix en dollars canadiens (CAD), taxes en sus**, pour un client au Québec.
- TPS 5 % + TVQ 9,975 % = **14,975 %** sur le prix hors taxes (les deux taxes se calculent sur le prix avant taxes).
- Les taxes collectées **ne sont pas un revenu** : elles sont perçues pour être remises (sous réserve des crédits de taxes sur les intrants et du statut d'inscription — à valider avec un comptable ; seuil de petit fournisseur, numéros TPS/TVQ et lieu de fourniture changent le traitement).
- **Décision critique : afficher « taxes en sus » ou « taxes incluses » ?**
  - Taxes en sus : 199 $ → le client paie 228,80 $, Bella Bay garde 199 $ de revenu.
  - Taxes incluses : 199 $ payés → revenu réel = 199 ÷ 1,14975 = **173,08 $** (perte de 25,92 $/client/mois). Même écart : 99 $ → 86,11 $ ; 399 $ → 347,03 $ ; installation 299 $ → 260,06 $.
  - **Recommandation : prix B2B affichés taxes en sus**, comme c'est l'usage entre entreprises au Québec. À confirmer par Samira (décision D1).

### 1.2 Traitement du paiement

- Tarif public Stripe Canada vérifié le 22 déc. 2026 : **2,9 % + 0,30 $ CAD** par transaction carte nationale en ligne ; +0,8 % carte internationale ; +2 % si conversion de devise ; Stripe Billing (abonnements) **+0,7 %** du volume si ce produit est utilisé. Source : https://stripe.com/en-ca/pricing
- Le pourcentage s'applique au **montant total encaissé, taxes incluses** — donc on paie des frais même sur la part TPS/TVQ.
- PayPal ou autre processeur : frais différents, à vérifier au moment du choix. **Aucun compte ni contrat n'est ouvert par ce document.**

### 1.3 Valorisation du temps — hypothèse explicite, pas un salaire

Le temps est le vrai coût du modèle « service ». Deux lectures sont présentées partout :

- **Marge caisse** : ce qui reste après frais de paiement, outils et réserve, **sans** valoriser le temps. C'est l'argent qui entre moins l'argent qui sort — mais elle suppose que Samira et Lia travaillent gratuitement, ce qui n'est pas un modèle durable.
- **Marge économique** : la même, **après valorisation du temps** aux taux hypothétiques suivants :
  - **Lia (capacité IA + supervision/correction humaine du livrable) : 30 $/h** — hypothèse de coût d'opportunité de la capacité, pas un salaire versé ;
  - **Samira (fondatrice : validation, relation client, décisions) : 60 $/h** — hypothèse de valeur du temps de la fondatrice.
- Ces taux sont des **choix de modélisation à valider** (décision D2). Si Samira veut d'autres taux, toutes les marges économiques se recalculent mécaniquement.

### 1.4 Charge de service par forfait — hypothèse de départ, à mesurer dès le client n° 1

| Forfait | Installation (Lia / Samira) | Service mensuel (Lia / Samira) |
|---|---|---|
| 99 $/mois | 2 h / 0,5 h | 0,5 h / 0,1 h |
| 199 $/mois | 4 h / 1 h | 1,5 h / 0,25 h |
| 399 $/mois | 8 h / 2 h | 4 h / 0,5 h |

Ces heures incluent production, ajustements et support courant. **Elles doivent être chronométrées dès le premier client** (suivi visible) ; si le réel dépasse l'hypothèse de plus de 25 %, les prix ou le périmètre doivent être revus avant de vendre le client suivant.

### 1.5 Autres hypothèses

- **Outils alloués par client/mois (hypothèse) :** 2 $ (99 $), 5 $ (199 $), 10 $ (399 $) — part des outils payants éventuels. Au départ, objectif **0 $** avec des outils gratuits (section 2.2) ; l'allocation sert à ne pas découvrir le coût plus tard.
- **Réserve remboursements/impayés/litiges : 1 % du prix** (hypothèse). Un litige carte coûte en plus des frais fixes chez le processeur ; la réserve couvre le risque moyen, pas un incident majeur.
- **CAC (coût d'acquisition client) : 0 $ dans le modèle de base** — prospection organique seulement, aucune publicité sans autorisation. Sensibilités CAC en section 6.
- **Non inclus dans la marge par client :** coûts fixes (section 4), impôts sur le revenu, comptabilité, assurances, développement logiciel (Phase 2), salaires éventuels. La « marge nette par package » ci-dessous est donc une **contribution nette par client avant coûts fixes** — la nommer « profit » serait faux.

---

## 2. Coûts par client, poste par poste

### 2.1 Temps (le poste dominant)

| Poste | 99 $ | 199 $ | 399 $ | Installation 299 $ |
|---|---|---|---|---|
| Temps Lia valorisé (30 $/h) | 15,00 $ | 45,00 $ | 120,00 $ | selon forfait (voir 3.2) |
| Temps Samira valorisé (60 $/h) | 6,00 $ | 15,00 $ | 30,00 $ | selon forfait |
| **Total temps / mois** | **21,00 $** | **60,00 $** | **150,00 $** | — |

Le temps représente 21 % du prix à 99 $, 30 % à 199 $, 38 % à 399 $. **Le forfait 399 $ est le plus rentable en dollars, mais le moins rentable en pourcentage** tant qu'il est livré à la main — c'est exactement ce que la Phase 2 (logiciel) doit corriger.

### 2.2 Outils : gratuits d'abord, payants seulement sur autorisation

**Gratuits / déjà en place (cible Phase 1) :** site bellabay.ca existant, courriel existant, tableurs et documents, formulaires gratuits, pages de paiement du processeur une fois A1 terminé (pas de frais mensuels au tarif standard, seulement par transaction), réseaux sociaux organiques, modèles et gabarits internes réutilisables.

**Payants éventuels — aucun sans autorisation écrite de Samira, chacun avec déclencheur :**

| Catégorie | Ordre de grandeur à deviser (hypothèse) | Déclencheur d'achat |
|---|---|---|
| Automatisation / connecteurs (type Zapier/Make) | 20–100 $/mois | Tâche manuelle répétée > 5 h/mois prouvée |
| CRM / gestion clients | 0–50 $/utilisateur/mois | > 20 clients actifs ou pertes de suivi constatées |
| Téléphonie / SMS / WhatsApp Business API | à l'usage | Demande client prouvée + consentements en règle |
| IA / API (génération, voix, images) | à l'usage | Volume dépassant les quotas gratuits, coût par client mesuré |
| Hébergement / base de données (Phase 2) | 25–200 $/mois au départ | Passage logiciel validé (section 8) |
| Comptabilité / facturation | 20–60 $/mois | Dès les premiers revenus récurrents |
| Assurance responsabilité / cyber | à deviser | Contrats clients signés, données clients hébergées |
| Juridique (contrats, conditions, vie privée) | ponctuel | Avant le premier contrat payant signé |

Règle : **un outil payant doit prouver qu'il remplace plus d'heures valorisées qu'il ne coûte**, sinon on reste en gratuit.

### 2.3 Paiement, taxes, support

- **Paiement :** voir 1.2. Sur 199 $ + taxes (228,80 $ encaissés), frais carte nationale = **6,94 $** ; +1,60 $ si Stripe Billing est utilisé. Astuce à évaluer : le débit préautorisé canadien (PAD) est tarifé 1 % + 0,40 $ (plafond 5 $) chez Stripe — moins cher, mais adoption client et délais de règlement différents ; à tester après A1, pas avant.
- **Taxes :** collectées en sus, remises selon le statut ; elles augmentent les frais de paiement mais ne sont ni un revenu ni une marge. Prévoir une **réserve de trésorerie taxes** : ne jamais dépenser la part TPS/TVQ encaissée.
- **Support :** inclus dans les heures du tableau 1.4. Risque principal : un client « illimité » à 99 $ qui consomme 3 h/mois détruit sa marge économique (21 $ → 96 $ de temps). D'où des **plafonds écrits par forfait** (nombre de demandes, délais de réponse, ce qui est hors périmètre facturé à l'heure) dès le premier contrat.

---

## 3. Marges par package

### 3.1 Mensuel — contribution par client, avant coûts fixes

Prix hors taxes, taxes en sus, carte nationale, sans Stripe Billing (sensibilité Billing entre parenthèses) :

| Ligne | 99 $/mois | 199 $/mois | 399 $/mois |
|---|---|---|---|
| Revenu hors taxes | 99,00 $ | 199,00 $ | 399,00 $ |
| Total encaissé (TTC Québec) | 113,83 $ | 228,80 $ | 458,75 $ |
| dont TPS 5 % / TVQ 9,975 % à remettre | 4,95 $ / 9,88 $ | 9,95 $ / 19,85 $ | 19,95 $ / 39,80 $ |
| Frais de paiement (2,9 % + 0,30 $ sur TTC) | −3,60 $ | −6,94 $ | −13,60 $ |
| Outils alloués (hypothèse) | −2,00 $ | −5,00 $ | −10,00 $ |
| Réserve 1 % | −0,99 $ | −1,99 $ | −3,99 $ |
| **Marge caisse** (temps non valorisé) | **92,41 $ (93 %)** | **185,07 $ (93 %)** | **371,41 $ (93 %)** |
| Temps valorisé (Lia + Samira) | −21,00 $ | −60,00 $ | −150,00 $ |
| **Contribution économique nette** | **71,41 $ (72 %)** | **125,07 $ (63 %)** | **221,41 $ (55 %)** |
| Si Stripe Billing +0,7 % | 70,61 $ | 123,47 $ | 218,19 $ |

Lecture honnête : la marge caisse de 93 % est **trompeuse** — elle prix le travail à 0 $. La contribution économique est le chiffre de pilotage. Elle reste saine sur les trois forfaits **si les heures hypothétiques tiennent**.

### 3.2 Installation 299 $ — le point faible du forfait 399 $

Frais de paiement sur 343,78 $ TTC : 10,27 $. Contribution avant temps : 288,73 $.

| Installation pour… | Temps valorisé | Contribution économique |
|---|---|---|
| Forfait 99 $ (2 h Lia + 0,5 h Samira) | 90 $ | **+198,73 $** |
| Forfait 199 $ (4 h Lia + 1 h Samira) | 180 $ | **+108,73 $** |
| Forfait 399 $ (8 h Lia + 2 h Samira) | 360 $ | **−71,27 $** ⚠️ |

**Alerte : à périmètre 399 $, l'installation à 299 $ perd de l'argent en valeur temps.** Trois correctifs possibles (décision D3) : (a) installation différenciée — 299 $ / 299 $ / 499–599 $ ; (b) périmètre d'installation 399 $ plafonné à ~6 h Lia + 1 h Samira ; (c) installation 299 $ présentée comme offre de lancement limitée aux X premiers clients, en sachant qu'elle est subventionnée par le mensuel (récupérée en < 1 mois de contribution 399 $). L'option (c) est défendable commercialement, mais doit être **choisie en connaissance de cause**, pas subie.

### 3.3 Ce qui peut casser ces marges

- Heures réelles > hypothèse (cause n° 1) ; demandes hors périmètre non facturées ;
- Prix taxes incluses par erreur d'affichage (−13 % de revenu) ;
- Cartes internationales / conversion de devise (+0,8 % / +2 %) en expansion ;
- Remboursements et litiges au-delà de la réserve 1 % ;
- Outils payants empilés sans déclencheur ;
- Remises accordées sans contrepartie (durée d'engagement, prépaiement annuel).

---

## 4. Seuils de rentabilité (clients nécessaires)

Contribution économique par client : 71,41 $ (99 $) · 125,07 $ (199 $) · 221,41 $ (399 $).
Nombre de clients pour couvrir un niveau de **coûts fixes mensuels hypothétiques** (outils, comptabilité, assurances, etc. — hors rémunération de Samira au-delà du temps déjà valorisé) :

| Coûts fixes / mois | En clients 99 $ | En clients 199 $ | En clients 399 $ |
|---|---|---|---|
| 0 $ (tout gratuit) | 1er client rentable | 1er client rentable | 1er client rentable |
| 500 $ | 8 | 4 | 3 |
| 2 000 $ | 29 | 16 | 10 |
| 5 000 $ | 71 | 40 | 23 |
| 10 000 $ | 141 | 80 | 46 |
| 25 000 $ | 351 | 200 | 113 |

Deux vérités à garder ensemble : (1) avec des coûts fixes quasi nuls, **le modèle est rentable dès le premier client** — c'est la force du « aucun abonnement sans autorisation » ; (2) dès qu'on ajoute salaires, locaux ou publicité, le seuil grimpe vite et exige le logiciel (Phase 2) pour ne pas linéariser les heures.

**Objectif de trésorerie personnel de Samira** (revenu visé hors entreprise) : à définir par Samira (décision D4) — il se traduit en clients par la même division. Exemple purement arithmétique : 5 000 $/mois de contribution ≈ 40 clients à 199 $.

---

## 5. Scénarios 10 / 100 / 1 000 clients — hypothèses étiquetées

### 5.1 Scénario pur 199 $ (le forfait central)

| Clients | Revenu mensuel hors taxes | Contribution économique / mois | Heures Lia / mois | Heures Samira / mois |
|---|---|---|---|---|
| 10 | 1 990 $ | 1 251 $ | 15 h | 2,5 h |
| 100 | 19 900 $ | 12 507 $ | 150 h | 25 h |
| 1 000 | **199 000 $** (= 1 000 × 199 $, avant dépenses) | 125 075 $ | 1 500 h | 250 h |

- **1 000 × 199 $ = 199 000 $/mois de revenu brut avant dépenses** — hypothèse arithmétique, pas une prévision. Annualisé : 2,388 M$ de revenu, avant coûts fixes, salaires, impôts et développement. À comparer honnêtement à l'objectif patrimoine de 3 milliards $ : même ce scénario, répété, ne l'atteint pas par le seul revenu de service ; il faudrait la valeur d'entreprise (logiciel, marketplace, international, éventuelle transaction) — ce qui est précisément la logique des phases 2 à 4, sans aucune garantie.
- **Le mur de capacité est visible dans le tableau** : à 100 clients, 150 h/mois de Lia et 25 h de Samira ; à 1 000, 1 500 h et 250 h — **impossible en service manuel**. Le scénario 1 000 n'existe qu'avec le Business OS (Phase 2), de l'automatisation et probablement une équipe. Vendre 1 000 forfaits « service » sans logiciel serait vendre ce qu'on ne peut pas livrer.
- Installations non incluses ci-dessus : chaque nouveau client ajoute 299 $ (et ses heures) le premier mois ; en régime de croisière, les installations compensent partiellement le churn.

### 5.2 Scénario mixte (hypothèse : 50 % à 99 $, 35 % à 199 $, 15 % à 399 $)

Revenu moyen par client : 179 $/mois ; contribution moyenne : 112,69 $.

| Clients | Revenu / mois | Contribution éco. / mois |
|---|---|---|
| 10 | 1 790 $ | 1 127 $ |
| 100 | 17 900 $ | 11 269 $ |
| 1 000 | 179 000 $ | 112 692 $ |

Le mix réel sera mesuré, pas supposé : si le 99 $ domine, il faut plus de volume ; si le 399 $ domine sans logiciel, les heures explosent.

### 5.3 Sensibilités à surveiller

- **+50 % d'heures réelles** : contribution 199 $ tombe de 125,07 $ à ~95 $ ; 399 $ de 221,41 $ à ~146 $.
- **Taxes incluses au lieu d'en sus** : −25,92 $/client à 199 $ (contribution ~99 $).
- **Churn** : voir section 6 — c'est lui qui décide si les installations suffisent à croître.

---

## 6. Churn, support, valeur client (LTV) et acquisition

### 6.1 Churn — hypothèses et conséquences (forfait 199 $, contribution 125,07 $/mois)

| Churn mensuel | Durée de vie moyenne | LTV contribution (avant CAC et installation) | Clients à remplacer chaque mois à 100 clients |
|---|---|---|---|
| 3 % | ~33 mois | 4 169 $ | 3 |
| 5 % | 20 mois | 2 502 $ | 5 |
| 8 % | 12,5 mois | 1 563 $ | 8 |
| 10 % | 10 mois | 1 251 $ | 10 |

Un service aux salons (petites entreprises, trésorerie serrée, saisonnalité) doit **supposer un churn élevé au départ** et le mesurer dès le mois 2. Leviers : résultat visible dès les 30 premiers jours, rapport mensuel simple (« ce que le système a fait pour vous »), engagement initial de 3 mois contre installation réduite (à décider), prépaiement annuel avec rabais plafonné, sortie propre sans friction (la réputation vaut plus qu'un mois forcé).

### 6.2 CAC et délai de récupération

Modèle de base CAC = 0 $ (organique, prospection directe par Lia/Samira — mais ce temps de prospection doit être compté quelque part : le suivre en heures, sinon le CAC réel est caché). Sensibilité à 199 $ : CAC 100 $ récupéré en ~0,8 mois de contribution ; 300 $ en ~2,4 mois ; 500 $ en ~4 mois. **Règle proposée : aucun CAC payant tant que le churn réel n'est pas mesuré** — payer pour acquérir des clients qui partent en 3 mois détruit la caisse.

### 6.3 Risques support

- Client qui confond « services IA » et « employée illimitée » → plafonds écrits, file de demandes, délais annoncés ;
- Dépendance à des plateformes tierces (Meta, Google, processeur) : un compte restreint peut interrompre le service — procédure de secours et communication client préparées d'avance ;
- Données clients (listes, rendez-vous, messages) : minimisation, accès limité, sauvegardes, aucune revente de données, consentements ;
- Promesses de résultats (ventes, rendez-vous) : **ne jamais garantir** ce qui dépend du salon ; garantir seulement le livrable contrôlé (installation, contenus, délais) ;
- Saisonnalité salons (rentrée, Fêtes, été) : anticiper les demandes et les annulations.

---

## 7. Automatisations à prioriser

Ordre = retour sur heures d'abord, coût ensuite. Aucune ne requiert d'achat au départ.

**P0 — avant / dès le premier client (gratuit, gabarits)**
1. Gabarits d'installation par type de salon (checklist, textes, réponses types) — chaque installation rend la suivante plus rapide ;
2. Fiche client unique (forfait, accès, demandes, heures chronométrées) — le suivi visible ;
3. Modèles de messages et de rapports mensuels réutilisables ;
4. Facturation et rappels de paiement automatisés via le processeur (une fois A1 fait) ; relance d'échec de paiement (dunning) — protège le revenu récurrent ;
5. Bibliothèque de contenus salons (publications, réponses aux avis, promotions saisonnières) déclinable par client.

**P1 — dès ~10 clients payants (outils gratuits puis payants sur autorisation si le déclencheur est prouvé)**
6. Onboarding semi-automatisé : formulaire → fiche client → checklist générée ;
7. Planification de contenus en lot (un mois de publications par salon en une session) ;
8. Alertes : paiement échoué, client silencieux 14 jours, demande en attente > délai promis ;
9. Tableau de bord hebdomadaire : clients actifs, MRR, churn, heures/client, tickets.

**P2 — dès ~30–50 clients (prépare la Phase 2)**
10. Réponses assistées IA aux demandes fréquentes, avec validation humaine ;
11. Génération de rapports clients à partir des données d'activité ;
12. Détection des tâches répétées identiques entre clients → liste des fonctions du Business OS, classées par heures économisées.

**Critère d'achat d'un outil :** heures mensuelles économisées × taux valorisé > coût mensuel, prouvé sur 1 mois d'essai gratuit quand il existe, et autorisation de Samira.

---

## 8. Phase 2 — BB Business OS (du service au logiciel)

### 8.1 Idée

Transformer ce que Lia/Samira font à la main pour chaque salon en un **logiciel par abonnement** que le salon utilise lui-même, avec Bella Bay en soutien. C'est le passage d'un revenu limité par les heures à un revenu qui peut scaler — condition nécessaire (pas suffisante) des scénarios 100–1 000 clients.

### 8.2 Fonctions candidates (MVP d'abord, pas tout)

**MVP (les tâches les plus répétées de la Phase 1) :**
- Fiche salon et paramètres de marque (logo, couleurs, services, horaires) ;
- Générateur de contenus (publications, promotions, réponses aux avis) aux couleurs du salon ;
- Calendrier de publications et rappels ;
- Réponses types / assistant de messagerie avec validation du salon ;
- Rapport mensuel automatique ;
- Facturation d'abonnement intégrée, gestion des forfaits.

**Ensuite, seulement si demandées et payées :** rendez-vous et rappels clients, campagnes SMS/courriel avec consentements, gestion d'avis multi-plateformes, inventaire léger, formation du personnel (lien Academy), tableau de bord multi-succursales.

**Hors périmètre au départ :** comptabilité complète, paie, caisse/POS — des concurrents établis y sont forts ; s'intégrer plutôt que réinventer.

### 8.3 Déclencheur du passage service → logiciel (tous mesurables)

Ne pas construire sur une intuition. Passage autorisé quand **la majorité** de ces signaux sont vrais :

- **20–30 clients payants actifs** (hypothèse de seuil) avec churn mesuré sur ≥ 3 mois ;
- **≥ 70 % des tâches mensuelles identiques** d'un client à l'autre (mesuré dans les fiches P0) ;
- Heures/client qui ne baissent plus malgré les gabarits (plafond du manuel atteint) ;
- Demandes clients répétées pour « le faire nous-mêmes » ou accès direct ;
- Contribution mensuelle totale couvrant le coût de développement amorti sans mettre la caisse en danger ;
- A1 et la facturation récurrente fonctionnent sans incident depuis ≥ 3 cycles.

**Anti-déclencheur :** construire le logiciel avant d'avoir des clients payants. Un OS sans utilisateurs prouvés est une dépense, pas un actif.

### 8.4 Coûts de développement — hypothèses à deviser, rien d'engagé

| Voie | Ordre de grandeur (hypothèse) | Avantages / risques |
|---|---|---|
| Construction interne assistée IA (Lia + supervision Samira) | Temps valorisé surtout ; hébergement 25–200 $/mois | Contrôle, coût caisse faible ; risque qualité/sécurité à encadrer, temps long |
| Pigiste / petite agence MVP | 15 000–60 000 $ ponctuel (très variable) | Plus rapide ; exige cahier des charges, contrat, propriété du code |
| No-code / assemblage d'outils existants | 50–300 $/mois d'outils | Rapide à tester ; limites, dépendance, marges érodées par les abonnements |

Dans tous les cas : **aucun contrat ni abonnement sans autorisation**, propriété intellectuelle et code au nom de Bella Bay/Samira, sécurité (comptes, mots de passe, sauvegardes, données clients) dès la conception, et migration des clients Phase 1 sans rupture (le service continue pendant la construction).

### 8.5 Modèle de prix logiciel (hypothèse)

Le logiciel peut **baisser le prix ou augmenter la marge** : ex. garder 99/199/399 $ mais avec 3–5× moins d'heures, ou créer un palier libre-service moins cher (ex. 49–79 $) pour élargir le marché pendant que le service premium reste à 399 $. Décision à prendre avec les données Phase 1 (décision D5), pas maintenant.

---

## 9. Phase 3 — BB Marketplace

### 9.1 Idée

Une place de marché où les salons (et plus tard d'autres PME) achètent produits, services et formations — Bella Bay prend une **commission** sans stock : fournisseurs et prestataires livrent, Bella Bay apporte clients, confiance et paiement.

### 9.2 Conditions préalables (portes, section 12)

- Base de salons clients actifs (Phase 1/2) qui achètent déjà — une marketplace sans acheteurs ni vendeurs est une coquille vide ;
- Fournisseurs **confirmés par écrit** (dropshipping à l'unité, droits photos, conformité Canada) — au 22 déc., ce n'est pas le cas ; ne pas lister de produits « verts » imaginaires ;
- Encaissement, remboursements, litiges et service client éprouvés à petite échelle ;
- Règles claires : qui livre, délais, retours, qui répond au client, commission et délais de versement aux vendeurs.

### 9.3 Économie — hypothèses étiquetées

- Commission hypothétique : **8–20 %** selon catégorie (à comparer : Awin annonce 8–15 % en affiliation, paiement encore incomplet chez Bella Bay — une affiliation n'est pas une marketplace) ;
- Coûts : plateforme (développement ou solution existante), paiement (+ frais de versement aux vendeurs si Stripe Connect ou équivalent : à vérifier), support, fraude, retours ;
- Le vrai coût caché : **la confiance** — un vendeur qui livre mal abîme Bella Bay, pas seulement lui-même. Sélection des vendeurs, notes, exclusion rapide.

### 9.4 Séquence prudente

1. **Affiliation / recommandation** d'abord (commission sans gérer la transaction) — quand les paiements sont réellement reçus, pas annoncés ;
2. **Catalogue commandé via Bella Bay** pour quelques fournisseurs vérifiés (transaction maîtrisée, volume limité) ;
3. **Marketplace ouverte** seulement avec acheteurs, vendeurs vérifiés et support dimensionné.

---

## 10. Phase 4 — Bella AI Global

### 10.1 Idée

La marque-parapluie internationale : les mêmes moteurs (services IA, Business OS, Marketplace, Academy) déclinés par pays, langue et secteur — d'abord la beauté, ensuite d'autres PME de services si le modèle est prouvé.

### 10.2 Ce que « global » exige réellement

- Produit qui marche **sans Samira dans chaque vente** (logiciel + processus + support localisé) ;
- Marque déposée / protégée dans les pays visés (à valider juridiquement, coût par pays) ;
- Partenaires locaux ou représentants plutôt que des bureaux coûteux au départ ;
- Gouvernance : qui décide des prix, des promesses, de la qualité dans chaque pays ;
- Aucune promesse de patrimoine ou de rendement aux partenaires — jamais.

### 10.3 Déclencheur

Phase 4 seulement quand : modèle rentable et répété au Canada (clients, churn, marge mesurés), Business OS en production avec clients payants, et au moins un marché étranger testé à petite échelle (section 11) avec encaissement réel. « Global » est une **conséquence** d'un modèle prouvé, pas un point de départ.

---

## 11. Expansion internationale — pays, langues, devises, règles

### 11.1 Séquence proposée (chaque étape = une porte, section 12)

1. **Québec (FR)** — marché de départ, salons francophones, taxes TPS/TVQ ;
2. **Canada (FR/EN)** — autres provinces : TPS seule ou TVH selon la province de fourniture, lois anti-pourriel (LCAP/CASL) déjà applicables ;
3. **États-Unis (EN, USD)** — grand marché salons ; taxes de vente par État (nexus), règles consommateurs et vie privée par État (ex. Californie) ; frais carte internationale/conversion à intégrer aux prix ;
4. **France / Belgique / Suisse (FR, EUR/CHF)** — même langue, mais TVA, droit de la consommation, RGPD, facturation électronique en évolution ;
5. **Italie (IT, EUR)** — lien personnel de Samira, mais **aucun partenariat officiel n'existe à ce jour** ; à traiter comme un marché à construire, pas comme un acquis ;
6. **Espagne / Amérique latine (ES)** — seulement avec relecture native et support en espagnol ; ne pas vendre dans une langue qu'on ne peut pas soutenir.

### 11.2 Langues

FR d'abord (qualité irréprochable), EN ensuite (Canada/US), IT et ES quand le support suit. **Règle : pas de vente dans une langue sans support client dans cette langue** — une traduction automatique des pages ne suffit pas.

### 11.3 Devises et prix

- Prix par marché (pas une simple conversion) : pouvoir d'achat, concurrence locale, taxes incluses ou en sus selon l'usage local (en Europe, prix TTC souvent attendus même en B2B selon le contexte) ;
- Encaisser dans la devise du client quand possible ; intégrer +0,8 % (carte internationale) et +2 % (conversion) dans les marges si on encaisse en CAD ;
- Risque de change : ne pas promettre de prix fixes longue durée dans une devise étrangère sans marge de sécurité.

### 11.4 Règles à valider par pays avant la première vente (pas un avis juridique)

- **Taxes** : inscription TVA/GST/sales tax, seuils pour vendeurs étrangers, services numériques B2B vs B2C, facturation ;
- **Vie privée** : Loi 25 (Québec), LPRPDE/PIPEDA (Canada), RGPD (Europe), lois d'États US ; consentements, hébergement des données, droits des personnes ;
- **Anti-pourriel / prospection** : LCAP au Canada, règles UE et US (CAN-SPAM) ; consentement avant tout envoi commercial ;
- **Consommateur / contrats** : conditions de vente, renouvellement automatique, annulation, remboursements, langue des contrats (Charte de la langue française au Québec) ;
- **IA** : transparence quand un contenu ou un échange est généré par IA, selon les règles du marché ; jamais faire passer l'IA pour une humaine ;
- **Accessibilité et publicité** : affirmations vérifiables seulement, aucune promesse de résultats garantis ;
- **Paiement** : moyens locaux (cartes, débits, portefeuilles), litiges, fraude.

Chaque nouveau pays = **une vérification écrite courte** (taxes, vie privée, prospection, paiement) avant prospection, et un test d'encaissement réel avant lancement public.

---

## 12. Portes séquentielles — A1 d'abord, rien ne saute une porte

| Porte | Contenu | Critère de passage (preuve) |
|---|---|---|
| **A1 — Encaissement** | Stripe/Fourthwall : terminer « Setup in progress », identité, compte bancaire, taxes configurées, lien/page de paiement test | **Un paiement test réel encaissé et réconcilié** (montant, frais, taxes, versement), procédure de remboursement testée. Sans A1, rien d'autre ne compte. |
| **A2 — Offre vendable** | Périmètres 99/199/399 + installation écrits, plafonds support, conditions, prix taxes en sus affichés | Page/contrat relus, cohérents avec la capacité réelle ; aucune promesse de résultat garanti |
| **A3 — Premiers clients** | Prospection organique salons Québec, démos honnêtes (démo ≠ opérationnel, le dire) | **3–5 clients payants** ayant payé installation + 1er mois ; heures chronométrées |
| **A4 — Preuve de modèle** | 3 cycles de facturation, churn, support, marges réelles vs hypothèses | Renouvellements encaissés, churn mesuré, contribution réelle ≥ 70 % de l'hypothèse, sinon corriger prix/périmètre |
| **A5 — Automatisation P1** | Onboarding, rapports, alertes, tableau de bord | Heures/client en baisse mesurée, aucun outil payant sans déclencheur + autorisation |
| **B1 — Business OS MVP** | Déclencheurs section 8.3 réunis ; construction encadrée | Clients Phase 1 migrés/utilisateurs payants du logiciel, support tenu |
| **B2 — Échelle Canada** | FR/EN, autres provinces, prix et taxes par province | Encaissements réels hors Québec, churn stable |
| **C1 — Marketplace pilote** | Fournisseurs vérifiés par écrit, catalogue limité | Commandes livrées, retours gérés, commissions **reçues** |
| **C2 — Marketplace ouverte** | Vendeurs tiers sélectionnés, règles et support | Volume répété sans dégrader la confiance |
| **D1 — Premier marché étranger** | Vérification pays (11.4), langue supportée, devise locale | Premier encaissement étranger réconcilié, support tenu dans la langue |
| **D2 — Bella AI Global** | Déclinaison multi-pays/secteurs, marque protégée | Modèle répété dans ≥ 2 marchés étrangers rentables |

**Règles des portes :** on ne finance pas une porte lointaine avec l'argent d'une porte non franchie ; GitHub (89 fichiers en file) et le site sont préservés à chaque étape — publier par petits lots vérifiés plutôt que tout d'un coup ; chaque passage est rapporté à Samira avec les chiffres (suivi visible).

---

## 13. Décisions demandées à Samira

- **D1 — Taxes :** prix affichés « taxes en sus » (recommandé en B2B Québec) ou « taxes incluses » ?
- **D2 — Valorisation du temps :** valider ou ajuster Lia 30 $/h et Samira 60 $/h comme taux de pilotage (hypothèses, pas des salaires).
- **D3 — Installation 399 $ :** installation différenciée 499–599 $, périmètre plafonné, ou 299 $ de lancement assumé comme subventionné ?
- **D4 — Objectif de revenu personnel mensuel** à tirer de l'activité (pour traduire en nombre de clients cible) — distinct de l'objectif patrimoine long terme, jamais garanti.
- **D5 — Positionnement des forfaits :** que contient exactement chaque palier (livrables, plafonds support, délais) ? Proposition à valider avant A2.
- **D6 — Engagement client :** mois à mois, ou engagement initial 3 mois contre installation réduite ? Prépaiement annuel avec rabais (plafond %) ?
- **D7 — Outils payants :** confirmer la règle « aucun sans déclencheur prouvé + autorisation » et le plafond mensuel éventuel une fois les revenus réels.
- **D8 — Séquence pays :** valider Québec → Canada → US → FR/BE/CH → Italie → ES, ou réordonner (ex. Italie plus tôt pour raisons personnelles, en sachant que rien n'y est officiel).
- **D9 — Phase 2 :** quand les déclencheurs seront réunis, voie interne assistée IA, pigiste, ou no-code ? (Décision à reprendre avec les données, pas à figer maintenant.)
- **D10 — A1 :** qui fait quoi, et quand, pour terminer le « Setup in progress » Stripe/Fourthwall et le paiement test ? C'est le seul blocage qui rend tout le reste théorique.

---

## Annexe — Formules et suivi visible

**Formules**
- Revenu hors taxes = prix affiché (taxes en sus) ; TTC Québec = prix × 1,14975.
- Frais paiement = TTC × 2,9 % + 0,30 $ (+0,7 % du TTC si Stripe Billing ; +0,8 % carte internationale ; +2 % conversion).
- Contribution économique = revenu − frais paiement − outils − réserve 1 % − (heures Lia × 30 $ + heures Samira × 60 $).
- Seuil clients = coûts fixes mensuels ÷ contribution par client.
- LTV contribution ≈ contribution mensuelle ÷ churn mensuel.
- Clients à remplacer/mois = clients actifs × churn.

**Tableau de suivi hebdomadaire (à tenir dès le client n° 1)**
Clients actifs par forfait · MRR hors taxes · encaissé réel et frais · heures Lia/Samira par client · demandes support et délais · churn et motifs · installations vendues · contribution réelle vs hypothèse · état des portes A1→D2.

**Rappel final :** aujourd'hui, ventes 0 $, commissions 0 $, encaissement non prouvé. Le premier dollar encaissé et réconcilié vaudra plus que tous les scénarios de ce document — c'est A1, et c'est maintenant.
