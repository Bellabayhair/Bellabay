# Chantier 3 — A1 Encaissement, premier produit vert, clients et preuves

**Bella Bay — Samira Chamoun — continuation 2, 22 décembre 2026**  
**Statut : préparation seulement. Aucun paiement, test d'achat, abonnement, contrat, changement financier/bancaire, publication sensible ni envoi client n'a été effectué pour produire ce document.**

Sources relues : `~/workspace/bella-bay/EXECUTION-CONTINUATION-22DEC.md` et `~/workspace/bella-bay/execution-continuation-22dec/03-A1-PRODUIT-VERT.md`.

## 1. Vérité de départ — 22 déc. 2026

| Élément | État | Interprétation stricte |
|---|---|---|
| Ventes et commissions | **0 $** | Aucun revenu prouvé |
| Clients payants | **0** | Aucun marché prouvé |
| Paiement de bout en bout | **0 testé** | L'encaissement n'est pas prouvé |
| Produit physique vert 15/15 | **0** | Rien de physique n'est prêt à vendre au sens « vert » |
| V18 maquillage de mariée, Payhip | Publié : https://payhip.com/b/V2l1A — **29,99 $ CAD**, PDF; checkout Canada vérifié à **31,49 $ CAD** sans achat; **0 commande** | Publié ≠ vert; checkout visible ≠ encaissement ni livraison |
| Taxes V18 | 29,99 $ × 1,05 = 31,49 $ : total observé compatible avec **+5 % (TPS seule)** | **TVQ Québec à trancher avant vente à une acheteuse au Québec** |
| Payhip / PayPal | Payhip Free + PayPal « Connected » selon l'état transmis | À re-vérifier à l'écran; aucun fonds reçu ni libéré |
| Fourthwall | Affiche/tasse/tote **cachés**; Stripe « Setup in progress »; versements bloqués; Samira ne fournira pas de code par téléphone à ce stade | Ne pas démasquer; aucun contournement de vérification à promettre |
| Awin — QP Jewellers | Approuvé, **8–15 %**, paiement incomplet, **0 $ prouvé** | Affiliation sur papier, pas un revenu ni un produit vert |
| BB AI Business Solutions | Premier moteur choisi, clientèle visée : salons/instituts/PME | Aucun envoi sans conformité LCAP/Loi 25 et autorisation de Samira |

**Règles de lecture, sans exception :** publié ≠ vert · commande ≠ fonds libérés · test ≠ vente cliente · commission approuvée ≠ commission payée · liste de prospects ≠ consentement.

## 2. Décision de séquence

**Voie A Payhip/PayPal d'abord.** C'est le chemin le plus court vers une preuve d'encaissement : produit numérique déjà publié, pas de stock, pas de livraison physique, plan gratuit. Fourthwall (voie B) dépend d'une vérification Stripe et possiblement d'une revue de boutique; Awin dépend d'un paiement à compléter par Samira et de ventes tierces. BB AI Business Solutions reste le premier moteur commercial visé, mais il ne doit pas précéder la preuve du rail d'encaissement : vendre un service avant de savoir recevoir, livrer, rembourser et réconcilier créerait un risque client sans preuve de machine.

Ordre verrouillé — **une porte prouvée avant la suivante** :

```text
G0 Gel V18 + taxe tranchée
  → G1 A0 livraison 0 $ (coupon usage unique)
    → G2 A1 encaissement réel plafonné (acheteur distinct)
      → G3 Fonds libérés + réconciliation écart 0,00 $
        → G4 V18 déclaré vert 15/15 (si et seulement si 15/15)
          → G5 Vague clients 1 (consentantes seulement)
            → G6 Premier dollar client au prix réel
              → G7 BB AI Business Solutions, vague salons consentante/qualifiée
```

Voies B et Awin avancent en parallèle **en lecture/préparation seulement**; elles ne bloquent pas la voie A et ne sont jamais présentées comme des revenus.

## 3. Grille « vert » 15/15 — aucun score partiel vendable

Un produit est vert seulement si les **15 critères** sont prouvés par une pièce datée au dossier. Un critère rouge = pas vert, même à 14/15. Aucune compensation entre critères.

| # | Critère | Preuve exigée | V18 Payhip au 22 déc. |
|---|---|---|---|
| 1 | Produit final identifié et figé | Fichier + version + date + pages + empreinte (hash) | ⚠️ PDF candidat; gel + hash à consigner |
| 2 | Droits : original ou licence écrite | Déclaration d'originalité / licence au dossier | ? À documenter |
| 3 | Qualité vérifiée de bout en bout | Relecture complète page par page, erreurs corrigées, grille signée | ❌ Non prouvée au niveau vert |
| 4 | Prix CAD, taxes, frais, net calculés | Fiche de calcul, puis chiffres réels de transaction | ⚠️ 29,99 $ / 31,49 $ vus; net réel inconnu |
| 5 | Fiche exacte, sans surpromesse | Capture relue; aucune certification/reconnaissance non prouvée | ⚠️ Publiée; relecture anti-surpromesse à consigner |
| 6 | Visuels fidèles, droits confirmés | Sources + droits; aucun visuel trompeur | ? À confirmer |
| 7 | Compte au bon titulaire, propriétaire, pays correct | Capture des réglages, données sensibles masquées | ⚠️ À capturer |
| 8 | Checkout testé comme cliente | Navigation privée, déconnectée du compte vendeuse, jusqu'au total | ✅ Total Canada 31,49 $ vu sans achat |
| 9 | Encaissement actif et connecté | Statut actif du processeur + transaction réelle | ⚠️ PayPal Connected transmis; 0 transaction |
| 10 | Livraison testée | Courriel reçu, lien fonctionnel, PDF téléchargé et ouvert, version conforme | ❌ Non testée |
| 11 | Remboursement : procédure écrite et testable | Politique affichée + chemin dans le processeur | ? À vérifier/afficher |
| 12 | Support cliente fonctionnel | Contact testé par envoi réel, délai annoncé | ? À tester |
| 13 | Conformité taxes/mentions | Réglages TPS/TVQ capturés; décision TVQ écrite | ⚠️ +5 % observé; **TVQ à trancher** |
| 14 | Comptabilité : chaque dollar retracé | Registre de réconciliation, écart 0,00 $ | ❌ 0 commande, registre vide |
| 15 | Fonds libérés et retirables | Solde disponible (pas « en attente »), virement si applicable | ❌ 0 $ libéré |

**Conclusion au 22 déc. : V18 est le plus proche, mais il n'est pas vert.** Affiche/tasse/tote Fourthwall restent cachés à juste titre (critères 9 et 15 rouges, qualité/échantillon et marge non prouvés). QP Jewellers via Awin n'entre pas dans cette grille : ce n'est pas un produit Bella Bay.

### 3.1 Point taxe à trancher avant G1/G2 (décision Samira, avis comptable au besoin)

1. Lire à l'écran, dans Payhip : quelles taxes sont calculées, pour quelle province d'acheteuse, qui les remet (Payhip ou Bella Bay), et quel est le réglage TVQ.
2. Vérifier si Bella Bay est assujettie à la TVQ et si un numéro/une inscription est requis pour les ventes au Québec; ne pas présumer la réponse.
3. Tester l'affichage du total pour une adresse au Québec et une adresse hors Québec **sans payer**, et capturer les deux totaux avec le détail des taxes.
4. À titre d'arithmétique seulement : si TPS 5 % + TVQ 9,975 % s'appliquaient toutes deux à 29,99 $, le total serait d'environ 34,48 $ — ce n'est pas le total observé (31,49 $). L'écart doit être expliqué par le réglage réel, pas par une hypothèse.
5. Consigner la décision par écrit : « Pour une acheteuse au Québec, le checkout calcule ___; la remise est faite par ___; vérifié le ___ sur capture ___. »
6. Tant que ce point n'est pas tranché : aucun envoi client, aucune promotion ciblée Québec, et le test A1 se fait seulement si le traitement fiscal du test lui-même est compris et consigné.

## 4. Séquence A1 — voie A Payhip prioritaire

### G0 — Gel et conformité (préparation, aucune autorisation financière)

- [ ] Relire V18 au complet, corriger, figer la version finale; consigner nom de fichier, date, pages, hash.
- [ ] Documenter l'originalité/les droits du contenu et des visuels.
- [ ] Relire la fiche Payhip : prix, promesses, public visé, ce qui est inclus/exclu, format PDF, langue, politique de remboursement, contact support, adresse publique **bellabay.ca** seulement (aucune adresse physique).
- [ ] Trancher le point taxe/TVQ (section 3.1).
- [ ] Préparer la fiche de calcul net (formule, pas de chiffres inventés) :

```text
Net vendeuse = prix hors taxes
             − remise éventuelle
             − frais Payhip (Free : 5 % par transaction, à confirmer sur la transaction)
             − frais PayPal (pourcentage + frais fixe, lus sur le détail PayPal)
             − taxes à remettre par Bella Bay (les taxes collectées ne sont pas du revenu)
```

- [ ] Vérifier à l'écran : Payhip Free actif (aucun abonnement payant), PayPal Connected, titulaire et pays du compte, courriel de notification des commandes.

**Sortie G0 :** critères 1, 2, 3, 5, 6, 11, 12, 13 documentés ou défauts listés avec responsable. Sans G0, A0/A1 prouveraient la machine sur un produit non figé — inutile.

### G1 — A0 : test de livraison 0 $ (autorisation écrite requise)

But : prouver le critère 10 (livraison) sans argent.

1. Samira autorise par écrit un coupon **100 %, usage unique, expirant le jour même, code non publié**.
2. Commande test en navigation privée, courriel distinct du compte vendeuse.
3. Vérifier : confirmation, courriel de livraison, lien de téléchargement, PDF ouvert, pages complètes, version = fichier gelé G0 (hash).
4. Désactiver/supprimer le coupon immédiatement; capture de la désactivation.
5. Inscrire au registre : **TEST 0 $** — jamais une vente, jamais un client.

**Arrêt :** si la livraison échoue ou livre une mauvaise version, corriger et refaire A0. Ne pas passer à A1.

### G2 — A1 : test d'encaissement réel plafonné (autorisation écrite séparée)

But : prouver les critères 9 et 14, puis 15 à G3.

Conditions cumulatives, toutes requises avant le paiement :

- [ ] Autorisation écrite de Samira nommant : produit, date, **plafond en $ CAD taxes incluses**, acheteur, et décision remboursement oui/non.
- [ ] Acheteur **distinct de Samira**, avec son propre moyen de paiement, **non lié** au PayPal vendeuse Bella Bay. Aucun auto-achat.
- [ ] Méthode propre : prix public inchangé à 29,99 $ + coupon privé usage unique, plutôt que baisser le prix public (fenêtre d'achat au prix test pour n'importe qui). Vérifier à l'écran que le coupon s'applique avant taxes et que le total est cohérent; sinon, repli documenté avant de payer.
- [ ] Montant de test choisi pour que le **net prévu après frais Payhip + PayPal + taxes à remettre reste ≥ 1,00 $ CAD avec marge de sécurité** (un montant trop petit peut être mangé par le frais fixe PayPal et ne rien prouver au sens du premier dollar).
- [ ] Décision remboursement prise **avant** : remboursé = flux prouvé mais net retombé, pas un premier dollar; non remboursé = étiqueté honnêtement **test**, pas vente cliente.
- [ ] Captures datées à chaque étape : fiche, checkout (total + détail taxes), confirmation Payhip, courriel de livraison, téléchargement, détail de transaction PayPal (brut, frais, taxes, net, statut), solde PayPal en attente vs disponible.
- [ ] Aucun autre paiement, abonnement, changement de prix ou de réglage financier couvert par cette autorisation.

### G3 — Fonds libérés et réconciliation

- Suivre le statut jusqu'à **disponible/retirable**. Si PayPal retient les fonds (retenue possible), le critère 15 reste rouge jusqu'à libération réelle; noter la date annoncée et revérifier ce jour-là sur capture datée.
- Remplir le registre (section 7) au cent. **Écart ≠ 0,00 $ = porte fermée** jusqu'à explication écrite (arrondi, frais fixe, conversion, taxe mal classée).
- Seulement alors : jalon T (section 6) et, si G0 est complet, V18 peut être déclaré vert 15/15.

### Texte d'autorisation A (à copier/adapter par Samira — rien ne démarre sans lui)

> J'autorise le test A0 (coupon 100 % usage unique, commande test 0 $) et/ou le test A1 (paiement réel, plafond ___ $ CAD taxes incluses, acheteur : ___, moyen de paiement non lié à mon PayPal vendeuse, remboursement : oui/non) sur le produit V18 Payhip https://payhip.com/b/V2l1A, le ___ décembre 2026. Aucun autre paiement, abonnement, contrat ou changement de prix n'est autorisé.

## 5. Voies parallèles — préparation seulement

### 5.1 Voie B Fourthwall / Stripe (sans téléphone)

État : produits cachés, Stripe « Setup in progress », versements bloqués. Direction de Samira : connecter, pas arrêter — mais sans code par téléphone à ce stade.

1. **Diagnostic en lecture seule d'abord** : ouvrir le bon compte Fourthwall (courriel/mot de passe bellabay.coiffure@gmail.com; le Google personnel mène à un compte sans boutique), Settings > Billing and payouts, noter exactement l'étape manquante, capture données masquées. Ne pas présumer que le blocage est le téléphone : courriel, identité, fiscalité ou banque peuvent aussi bloquer.
2. Compléter seulement ce qui ne demande ni téléphone ni saisie sensible déléguée. Toute saisie d'identité/banque/fiscalité est faite par Samira elle-même, présente, jamais par courriel.
3. Si la vérification téléphonique Stripe est l'étape bloquante : **aucun contournement légitime à promettre** (pas de numéro emprunté, d'une autre personne ou fictif). Options propres, décision Samira : (a) fournir son propre numéro pour le code, (b) demander par écrit au support Fourthwall une vérification alternative/manuelle ou une option de versement pour le Canada, (c) laisser Fourthwall en pause et concentrer le vert sur la voie A.
4. Même Stripe terminé, prévoir une possible revue de boutique Fourthwall avant le premier versement : Stripe actif ≠ fonds libérés (critère 15).
5. Affiche/tasse/tote restent **cachés** tant que 9 et 15 sont rouges et que fichier d'impression, échantillon inspecté, marge nette, livraison Canada et retours/défauts ne sont pas documentés.

Brouillon support (**non envoyé**; envoi seulement avec autorisation de Samira) :

> Hello, I'm completing payout setup for my Fourthwall shop (Canada). My Stripe Connect setup shows "in progress" and I'm blocked at the phone verification step — I can't complete verification by phone. Is there an alternative identity verification, a manual review, or a PayPal payout option for a Canadian shop? Please tell me exactly which step is incomplete on my account. Thank you. — Bella Bay (bellabay.ca)

### 5.2 Awin — QP Jewellers 8–15 %

- [ ] Lire les conditions du programme : produits admissibles, cookie, validation/refus, interdictions.
- [ ] Confirmer seuil et calendrier de paiement Awin; identifier exactement ce qui manque dans « paiement incomplet » — **complétion par Samira seule** (changement financier).
- [ ] Avant tout lien publié : divulgation d'affiliation claire FR/EN sur la page porteuse; aucune publication sans autorisation.
- [ ] Registre séparé en quatre chiffres distincts : clics / ventes validées / commissions approuvées / **commissions payées**. Seul le dernier est de l'argent; aujourd'hui : 0 $.

## 6. Preuve du premier dollar — deux jalons à ne jamais fusionner

| Jalon | Définition | Ce qu'il prouve |
|---|---|---|
| **T — Encaissement prouvé (test)** | Test A1 autorisé, net disponible ≥ 1,00 $ CAD, livré, réconcilié écart 0,00 $, fonds libérés, non remboursé | La machine fonctionne |
| **1 — Premier dollar client** | Vraie cliente, prix réel, mêmes exigences, non remboursée | Le marché a payé |

Un dollar est **prouvé** seulement si les cinq conditions tiennent **ensemble** :

1. **Net disponible ≥ 1,00 $ CAD** après frais plateforme, frais processeur et taxes à remettre.
2. **Produit livré** : téléchargement reçu et ouvert (ou objet expédié et suivi, pour un physique futur).
3. **Réconciliation à écart 0,00 $**, au cent, sources à l'appui.
4. **Fonds libérés** : solde disponible/retirable — pas « payé », pas « en attente », pas une retenue.
5. **Non remboursé / non annulé** à la date de constat; un remboursement ultérieur retire le jalon des rapports.

Aucun rapport ne présente un test, une commande en attente, un solde en retenue ou une commission non payée comme un revenu.

## 7. Registre de réconciliation (modèle vide — à remplir sur transaction réelle)

| Ligne | Montant (CAD) | Source / preuve |
|---|---|---|
| Prix affiché | | Capture fiche |
| Remise/coupon (test seulement) | | Capture checkout |
| Taxes collectées (détail TPS/TVQ/autre) | | Capture checkout + détail commande |
| **Total payé par l'acheteur** | | Confirmation Payhip |
| − Taxes à remettre / déjà remises par la plateforme | | Détail commande Payhip |
| − Frais Payhip | | Détail commande Payhip |
| − Frais PayPal | | Détail transaction PayPal |
| − Coût produit/livraison (physique seulement) | | Facture |
| **= Net vendeuse calculé** | | Calcul |
| Net vu au solde du processeur | | Capture solde |
| **Écart (doit être 0,00 $)** | | — |
| Statut des fonds : en attente / disponible / viré + date | | Capture solde + virement |
| Étiquette : TEST 0 $ / TEST A1 / CLIENTE | | Registre |

## 8. Clients par vagues — préparation sans aucun envoi

**Règle absolue de ce chantier : aucun envoi, aucun message, aucune publication client sans autorisation écrite de Samira nommant la vague, le canal, le texte final et la liste.** Ce qui suit prépare les vagues; il ne les lance pas.

### 8.1 Garde-fous LCAP (Canada) et Loi 25 (Québec) — à valider avant tout envoi

- **Consentement d'abord (LCAP)** : message électronique commercial seulement avec consentement exprès, ou consentement tacite valide et documenté (relation d'affaires/non commerciale existante, dans les délais applicables). Pas de liste achetée, pas d'adresses moissonnées/scrapées, pas de courriels devinés.
- **Identification et désabonnement (LCAP)** : chaque message identifie l'expéditeur (Bella Bay, bellabay.ca), donne un moyen de contact valide et un mécanisme de désabonnement fonctionnel, honoré sans délai indu.
- **Preuve du consentement** : qui, quand, comment, texte exact accepté, canal. Sans preuve consignée, la personne n'est pas dans la vague.
- **Loi 25** : collecter le minimum nécessaire, finalité annoncée, consentement libre/éclairé/spécifique, conservation limitée, accès/rectification/retrait possibles, mesures de sécurité proportionnées, responsable de la protection des renseignements personnels identifiable, registre d'incidents. Aucune donnée sensible (santé, biométrie, financière) dans le CRM de prospection.
- **Canaux** : WhatsApp/SMS seulement aux personnes ayant consenti à ce canal; groupes seulement avec accord de l'admin; aucun message de masse déguisé en message personnel.
- **BB AI Business Solutions** : divulguer l'usage de l'IA quand il est matériel, aucune promesse de revenu/résultat, aucun accès aux données d'un salon sans entente écrite et finalité précise.
- Ceci est un cadre de préparation, pas un avis juridique; faire valider les textes et formulaires avant la première vague réelle.

### 8.2 Vagues préparées (entrée conditionnelle, jamais automatique)

| Vague | Public | Condition d'entrée | Offre / action préparée | Taille |
|---|---|---|---|---|
| **0 — Interne** | Samira + acheteur test A1 | Autorisations G1/G2 | A0 puis A1; aucun marketing | 1 test |
| **1 — Consentantes V18** | Personnes ayant déjà consenti expressément à recevoir des offres Bella Bay (preuve au registre) | V18 vert 15/15 + taxe tranchée + texte approuvé par Samira | V18 au prix réel 29,99 $ CAD + taxes applicables; lien Payhip; désabonnement | Petit lot pilote, capacité support vérifiée d'abord |
| **2 — Audience organique** | Abonnées des canaux Bella Bay déjà connectés | Vague 1 livrée sans incident; support tient les délais annoncés | Contenu éducatif maquillage de mariée + fiche V18; divulgations requises | Selon canal, sans publicité payante |
| **3 — Salons BB AI** | Salons/instituts/PME ayant consenti ou relation documentée; qualification ville par ville | Rail d'encaissement prouvé (G3) + offre BB AI écrite + entente type approuvée | Diagnostic/découverte BB AI Business Solutions; prix et périmètre écrits avant tout engagement | Pilote restreint, suivi manuel |
| **4 — Élargissement** | Nouveaux segments | Jalon 1 atteint + remboursements/support maîtrisés + deuxième produit vert ou offre BB AI prouvée | Catalogue vert élargi, un produit à la fois | Croissance mesurée |

Chaque vague a un **critère d'arrêt** : plainte de consentement, désabonnements anormaux, échec de livraison, remboursement, écart de réconciliation, délai support dépassé → pause, correction, décision Samira avant reprise.

### 8.3 Matériel à préparer maintenant (brouillons, non envoyés, non publiés)

- [ ] Fiche V18 relue (G0) + page de questions fréquentes : contenu, format, langue, accès, remboursement, support, taxes.
- [ ] Texte vague 1 FR (et EN si le public l'exige) : identification Bella Bay / bellabay.ca, raison de la réception (« vous avez consenti le ___ »), prix taxes en sus/applicables sans ambiguïté, lien, désabonnement. Aucune urgence fabriquée, aucune certification promise.
- [ ] Formulaire de consentement exprès : finalité, canal, fréquence indicative, retrait, conservation; case non pré-cochée.
- [ ] Registre de consentement et CRM minimal (section 8.4).
- [ ] Script de réponse support : livraison non reçue, lien expiré, remboursement, question taxe — réponses types approuvées par Samira.
- [ ] Offre BB AI Business Solutions une page : problème salon, périmètre du diagnostic, livrables, ce qui n'est pas inclus, prix ou « sur devis écrit », données demandées et pourquoi, divulgation IA, aucune garantie de résultat.
- [ ] Grille de qualification salon : type d'établissement, ville, taille, outils actuels, douleur principale, décideur, consentement/canal, prochaine étape. Aucune donnée sensible.

### 8.4 Registre clients/consentement — colonnes minimales

```text
id | nom | type (cliente/salon) | courriel ou canal | consentement (exprès/tacite, date, source, texte) |
vague | produit/offre | commande (TEST/CLIENTE, n°) | total payé | taxes | frais | net |
livraison (date, preuve) | fonds (en attente/disponible/viré, date) | remboursement (oui/non, date) |
désabonnement (date) | notes support | écart réconciliation
```

Règles : une ligne par commande; TEST et CLIENTE jamais mélangés dans les totaux; accès limité; export seulement si nécessaire; suppression/rectification sur demande selon la Loi 25.

### 8.5 Mesures honnêtes par vague

Consentements valides · messages envoyés (0 tant que non autorisé) · désabonnements · clics · commandes clientes · remboursements · net disponible libéré · écart de réconciliation · délai support réel. **Le chiffre qui compte : net client libéré et réconcilié**, pas les clics ni les commandes en attente.

## 9. Dossier de preuves (à créer au moment des tests, pas avant)

```text
preuves-a1/
  01-v18-fiche-prix.png
  02-v18-checkout-total-taxes-qc.png
  03-v18-checkout-total-taxes-hors-qc.png
  04-decision-tvq.txt
  05-g0-version-gelee-hash.txt
  06-a0-autorisation-samira.txt
  07-a0-coupon-usage-unique.png
  08-a0-courriel-livraison.png
  09-a0-pdf-telecharge-version.txt
  10-a0-coupon-desactive.png
  11-a1-autorisation-samira.txt
  12-a1-confirmation-commande.png
  13-a1-transaction-paypal-detail.png
  14-a1-solde-en-attente.png
  15-a1-fonds-liberes.png
  16-reconciliation.csv
  17-fourthwall-etape-bloquante.png
  18-fourthwall-support-reponse.txt
  19-awin-paiement-manquant.png
  20-registre-consentement-vague1.csv
```

Règles : masquer mots de passe, numéros de compte/carte, pièces d'identité; jamais de capture d'écran de saisie bancaire; chaque pièce datée; une capture sans date ne prouve pas un état actuel.

## 10. Portes de décision et responsabilités

| Porte | Décision/action | Qui | Sortie |
|---|---|---|---|
| G0 | Gel V18, droits, fiche, remboursement, support, **TVQ tranchée** | Samira valide; équipe prépare | Critères documentaires prêts |
| G1 | A0 livraison 0 $ | Autorisation écrite Samira | Critère 10 prouvé ou défaut corrigé |
| G2 | A1 encaissement réel plafonné, acheteur distinct | Autorisation écrite séparée; paiement par l'acheteur | Critères 9, 14 prouvés |
| G3 | Fonds libérés + réconciliation 0,00 $ | Vérification sur captures datées | Jalon T; V18 vert si 15/15 |
| G4 | Diagnostic Fourthwall lecture seule; support si autorisé | Samira pour toute saisie sensible | Étape bloquante nommée; produits cachés |
| G5 | Compléter paiement Awin | Samira seule | Commission recevable le jour venu |
| G6 | Vague 1 consentantes, texte + liste approuvés | Autorisation écrite Samira | Premières clientes possibles |
| G7 | Jalon 1, puis vague salons BB AI | Marché + autorisation Samira | Premier dollar client; moteur BB AI |

## 11. Interdits rappelés

- Aucun paiement/test d'achat, abonnement, contrat, changement bancaire/fiscal, publication sensible ou envoi client sans autorisation écrite de Samira nommant l'action.
- Aucun auto-achat lié au processeur vendeuse; aucun coupon public/réutilisable; aucun prix test public.
- Aucune donnée d'identité/banque saisie par une autre personne que Samira, ni envoyée par courriel; aucun contournement de vérification Stripe/téléphone.
- Aucune liste achetée/scrapée; aucun envoi sans consentement documenté LCAP/Loi 25; WhatsApp aux consentantes seulement; groupes avec accord de l'admin.
- Aucun rapport ne présente un test, une attente de fonds ou une commission non payée comme un revenu. Aujourd'hui : **0 $ ventes, 0 $ commissions, 0 client payant, 0 produit vert.**
