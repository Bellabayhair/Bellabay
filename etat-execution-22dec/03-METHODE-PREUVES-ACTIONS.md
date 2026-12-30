# Bella Bay — Méthode résultats, preuves et registre d'actions

**Date d'état :** 22 décembre 2026
**Chantier :** 3 — Méthode résultats et registre preuves/actions
**Priorité immédiate :** A1 Payhip, jusqu'à la première commande réelle prouvée.
**Limites du présent chantier :** aucun paiement, aucun abonnement, aucun contrat, aucune opération financière ou bancaire, aucune publication sensible, aucun envoi externe.

---

## 1. Règle fondamentale : un rapport ne remplace jamais une action

### 1.1 Énoncé

> **Écrire qu'une chose devrait être faite, préparer un plan, rédiger un brouillon, ouvrir une page, créer une fiche ou produire un rapport ne vaut jamais exécution.**
>
> Une action n'est « faite » que lorsque son résultat observable est obtenu **et** que la preuve définie pour son type est versée au registre.

Un rapport sert uniquement à :

1. constater un état vérifié ;
2. nommer le blocage exact ;
3. désigner la prochaine action, son responsable et l'autorisation requise ;
4. conserver la preuve ou indiquer précisément quelle preuve manque.

Un rapport ne doit jamais transformer :

- une intention en réalisation ;
- une page affichée en produit achetable ;
- un checkout visible en paiement testé ;
- un paiement test en vente réelle ;
- une commande en fonds disponibles ;
- une commission annoncée en commission reçue ;
- une demande envoyée ou préparée en réponse obtenue ;
- une branche ou une PR en déploiement en production ;
- une relance demandée en relance effectuée.

### 1.2 Vocabulaire d'état obligatoire

Chaque ligne du registre porte **un seul** état, choisi dans cette liste :

| État | Signification exacte |
|---|---|
| **NON FAIT** | L'action n'a pas été exécutée. |
| **PRÉPARÉ** | Le brouillon, le fichier, la checklist ou le staging existe, mais l'action externe ou finale n'a pas eu lieu. |
| **EN COURS** | L'exécution a commencé et un résultat intermédiaire observable existe. |
| **BLOQUÉ** | L'exécution est arrêtée par un obstacle nommé, avec le détenteur du déblocage identifié. |
| **À AUTORISER** | L'action est prête à être décidée, mais exige l'autorisation écrite de Samira avant exécution. |
| **FAIT — À PROUVER** | L'exécution est rapportée, mais la preuve exigée n'est pas encore au registre. Ne compte pas comme résultat. |
| **FAIT — PROUVÉ** | Le résultat est observable et la preuve complète est au registre. Seul état qui compte comme résultat. |
| **ANNULÉ / ÉCARTÉ** | Décision explicite de ne pas faire, avec motif. Ne doit pas réapparaître comme action en attente. |

Interdits dans les rapports : « presque fait », « pratiquement prêt », « en bonne voie » comme état final, « devrait fonctionner », « prêt à vendre » sans preuve d'achatabilité, « vendu » sans commande et fonds réconciliés.

### 1.3 Règle de clôture

Une ligne ne passe à **FAIT — PROUVÉ** que si les quatre éléments suivants sont réunis :

1. **Résultat** : ce qui a changé dans le monde réel (compte, page, commande, fonds, livraison…).
2. **Preuve** : identifiant, reçu, capture datée, URL publique, journal ou relevé correspondant au critère du §3.
3. **Vérification indépendante** : relecture dans la source (tableau de bord, page publique, relevé), pas seulement le message de succès de l'action elle-même.
4. **Réconciliation** : pour tout montant, écart de **0,00 $** entre prix, taxes, frais, remboursement éventuel et montant net.

Si un seul élément manque, l'état reste **FAIT — À PROUVER** ou inférieur, et le rapport dit exactement lequel manque.

### 1.4 Anti-doublon et anti-répétition

- Un blocage déjà rapporté ne se re-rapporte pas comme progrès. Il ne réapparaît que si : l'obstacle a changé, une nouvelle preuve existe, ou une décision de Samira est requise.
- Chaque action a un **identifiant unique** (ex. `A1-03`). Les rapports citent l'identifiant au lieu de réécrire l'histoire.
- Une action bloquée par une autorisation ne bloque pas les actions sans intervention qui peuvent avancer en parallèle (§4.1).

---

## 2. Format du registre

Chaque action est une ligne avec les champs suivants :

| Champ | Contenu |
|---|---|
| **ID** | Identifiant stable (A1 = Payhip prioritaire, BB = boutique/site, FIN = fonds, CAN = canaux). |
| **Action** | Verbe + objet + résultat attendu, en une phrase. |
| **Responsable** | Parent / agent / Samira. |
| **Autorisation** | `Aucune` ou `Samira — écrite` avec le périmètre exact autorisé. |
| **Preuve attendue** | Critère du §3 applicable, nommé avant l'exécution. |
| **Preuve obtenue** | Lien, identifiant, montant, date — ou `—` si absente. |
| **État** | Un état du §1.2. |
| **Prochaine étape / blocage** | Une seule, avec son détenteur. |

Règle : **la preuve attendue se définit avant d'agir**, jamais après coup pour faire correspondre ce qu'on a obtenu.

---

## 3. Critères de preuve par type

### 3.1 Compte actif

**Prouvé quand :**

- connexion réussie au bon compte (identifiant du compte noté, jamais le mot de passe) ;
- tableau de bord accessible sans écran de vérification bloquant ;
- les fonctions nécessaires à l'usage visé sont déverrouillées (vendre, encaisser, retirer — selon le cas) ;
- aucune restriction, suspension ou « setup in progress » affectant l'usage visé.

**Insuffisant :** compte créé, courriel de bienvenue, inscription soumise, candidature en attente, connexion à un compte sans la boutique/le service visé.

*Application 22 déc. :* Payhip (plan Free, PayPal connecté) = compte actif pour vendre. Fourthwall/Stripe = **non actif pour encaisser** : « Setup in progress », vérification demandée, paiements suspendus depuis le 26 oct. 2026 selon l'avis du 20 déc. Awin = compte approuvé pour QP Jewellers, mais **paiement incomplet** : actif pour promouvoir, non prouvé pour recevoir des fonds.

### 3.2 Produit achetable

**Prouvé quand :**

- page produit publique accessible sans connexion, avec prix, devise et taxes affichés tels que la cliente les verra ;
- bouton d'achat fonctionnel menant à un checkout réel (pas un mode test, pas une maquette) ;
- checkout affichant le total exact, les taxes applicables et le moyen de paiement ;
- produit livrable : le fichier, l'accès ou le stock promis existe et correspond à la description ;
- conditions de remboursement et canal de soutien indiqués ;
- droits sur le contenu, les images et les marques vérifiés pour ce produit.

**Insuffisant :** fiche créée en brouillon, produit affiché sur le site sans checkout fonctionnel, prix sans taxes clarifiées, image de remplacement, « 258 produits affichés ».

*Application 22 déc. :* A1 Payhip — produit publié à 29,99 $ CAD, checkout Canada vérifié à 31,49 $ **sans achat**, 0 commande. Donc : produit **affiché et checkout visible**, mais achetable **de bout en bout non prouvé** tant que le test de paiement autorisé (§5) n'a pas eu lieu. Le statut TVQ/taxes de Samira est **inconnu** : le traitement fiscal affiché au checkout ne peut pas être déclaré correct tant que ce statut n'est pas confirmé.

### 3.3 Paiement

**Prouvé quand :**

- transaction réelle traitée par le fournisseur de paiement, avec identifiant de transaction ;
- montant, devise, taxes et frais concordant avec le checkout ;
- statut final « réussi/capturé » dans le tableau de bord du fournisseur (pas seulement l'écran de confirmation) ;
- pour un test : autorisation écrite préalable de Samira précisant montant, moyen, produit et sort du test (conservé ou remboursé).

**Insuffisant :** checkout ouvert, carte saisie sans soumission, paiement en mode test/sandbox présenté comme réel, capture d'écran sans identifiant.

**Distinction obligatoire :** un **paiement test** prouve le mécanisme ; il n'est **pas une vente**. Il se comptabilise séparément et ne doit jamais gonfler les chiffres de ventes.

### 3.4 Livraison

**Prouvé quand :**

- pour un produit numérique : courriel/lien de livraison reçu à une adresse de test ou cliente, fichier téléchargeable, contenu conforme à la description (pages, format, lisibilité vérifiés après téléchargement) ;
- pour un produit physique : numéro de suivi actif, puis confirmation de livraison du transporteur ;
- délai réel mesuré entre paiement et accès/réception.

**Insuffisant :** « livraison automatique activée » dans les réglages, fichier téléversé sans téléchargement de contrôle, étiquette créée sans prise en charge.

### 3.5 Fonds

**Prouvé quand :**

- montant **net disponible** visible dans le solde retirable du fournisseur (PayPal, Stripe…) ;
- frais du fournisseur et taxes à remettre déduits ou identifiés séparément ;
- aucun blocage, retenue ou réserve affectant ce montant, ou retenue explicitement datée (ex. retenue PayPal possible de 21 jours) ;
- réconciliation à écart **0,00 $** : prix + taxes − frais − remboursements = net.

**Insuffisant :** « paiement reçu » sans solde disponible, solde en attente présenté comme disponible, montant brut présenté comme net.

### 3.6 Vente

**Prouvée quand toutes les conditions suivantes sont réunies :**

1. commande d'une **cliente tierce réelle** (pas Samira, pas un test, pas un proche agissant pour tester) ;
2. paiement réussi et capturé (§3.3) ;
3. produit livré (§3.4) ;
4. fonds nets disponibles ou en retenue datée et identifiée (§3.5) ;
5. délai de remboursement écoulé ou remboursement déduit si survenu ;
6. réconciliation complète à écart 0,00 $.

**Premier dollar prouvé (définition Bella Bay) :** net disponible d'au moins **1,00 $ CAD** après frais et taxes à remettre, produit livré, réconciliation à écart 0,00 $.

**Insuffisant :** commande sans paiement, paiement test, « intérêt » d'une cliente, ajout au panier, visite de page.

*État 22 déc. : ventes confirmées **0 $**, produit vert prêt à vendre **0**, paiement de bout en bout testé **0**. Ces zéros restent la référence jusqu'à preuve contraire au sens ci-dessus.*

### 3.7 Commission

**Prouvée quand :**

- vente affiliée attribuée dans le tableau de bord du réseau (identifiant de transaction) ;
- commission **validée** (période de retour/annulation écoulée), pas seulement « en attente » ;
- seuil de paiement atteint et coordonnées de paiement complètes ;
- montant effectivement **reçu** sur le moyen de paiement, réconcilié à 0,00 $.

**Insuffisant :** programme approuvé, taux annoncé (ex. 8–15 %), clics, commission « pending », code promo émis sans vente attribuée.

*Application 22 déc. :* Awin/QP Jewellers approuvé, paiement incomplet, **0 $ prouvé**. FOREO (code BELLABAY) en attente de réponses Canada/commission : aucune commission n'existe à ce stade.

---

## 4. File d'actions : sans intervention vs autorisation de Samira

### 4.1 Actions sans intervention (autonomes, réversibles, aucun envoi, aucune dépense)

Ces actions avancent sans attendre, y compris pendant qu'une autorisation est en attente :

| ID | Action | Preuve de fin |
|---|---|---|
| A1-01 | Relire la page publique A1 Payhip et le checkout (sans payer) : prix, devise, taxes affichées, total 31,49 $, moyens de paiement, mentions de remboursement/soutien. | Capture datée + écarts listés ou « aucun écart ». |
| A1-02 | Vérifier le fichier livrable A1 hors ligne : intégrité, pages, lisibilité, correspondance avec la description vendue. | Rapport de contrôle du fichier local. |
| A1-03 | Préparer la fiche de test de paiement : montant exact, étapes, preuves à recueillir, sort du test (remboursement ou conservation), modèle de réconciliation. | Fiche prête à autoriser (§5, étape 3). |
| A1-04 | Préparer la question unique TVQ/statut fiscal à poser à Samira, avec les options et leurs effets sur le checkout. | Question rédigée, prête à poser. |
| BB-01 | Relire PR #23 (branche 2026-12-22) : contenu, écarts, ce qui changerait en production si fusionnée. Aucune fusion. | Liste de relecture avec recommandation. |
| BB-02 | Préparer les images en staging : noms, formats, droits, correspondance produit — sans publication. | Dossier staging inventorié. |
| CAN-01 | Préparer le dossier Pinterest (flux, ingestions en échec 18–22 déc., diagnostics) pour la relance assurée par le parent. Aucun envoi par ce chantier. | Dossier transmis au parent. |
| FIN-01 | Inventorier ce qui manque à Awin (paiement incomplet) et à Fourthwall/Stripe (vérification) sans saisir de donnée bancaire ni document d'identité. | Liste exacte des pièces/champs manquants. |
| GEN-01 | Tenir le registre à jour : états, preuves, blocages, sans réécrire l'historique. | Registre daté. |

### 4.2 Actions exigeant l'autorisation écrite de Samira

Aucune de ces actions ne démarre sans un « oui » écrit nommant l'action et son périmètre. Un accord général antérieur ne couvre pas une action nouvelle.

| ID | Action | Ce que l'autorisation doit préciser |
|---|---|---|
| A1-05 | **Test de paiement réel A1** | Produit, montant total exact, moyen de paiement, qui paie, sort du test (remboursé/conservé), plafond. |
| A1-06 | Modification du prix, des taxes ou des conditions de remboursement A1 | Nouvelle valeur et date d'effet. |
| A1-07 | Confirmation du statut TVQ/fiscal et ajustement du checkout en conséquence | Statut déclaré par Samira (ou son comptable) ; l'agent ne le devine pas. |
| BB-03 | Fusion de PR #23 ou toute mise en production bellabay.ca | PR nommée, périmètre, moment. |
| BB-04 | Publication des images staging sur le site ou les canaux | Jeu d'images nommé, destination. |
| FIN-02 | Compléter le paiement Awin (coordonnées bancaires/fiscales) | Saisie par Samira elle-même ou en sa présence ; jamais par l'agent seul. |
| FIN-03 | Vérification Fourthwall/Stripe (identité, banque, documents) | Documents fournis par Samira ; compte visé confirmé (courriel/mot de passe bellabay.coiffure@gmail.com, pas le Google personnel). |
| CAN-02 | Tout envoi externe : relance fournisseur, publication, message cliente | Destinataire, texte final, canal. |
| GEN-02 | Tout abonnement, achat, contrat, dépense publicitaire, stock | Montant, durée, conditions de sortie. |

### 4.3 Jamais sans autorisation, sans exception

Paiement (même « petit test »), abonnement, contrat, saisie bancaire, changement de coordonnées de versement, publication sensible, envoi au nom de Bella Bay, fusion en production. En cas de doute sur la catégorie d'une action, elle est traitée comme **§4.2** jusqu'à clarification.

---

## 5. Ordre de déblocage immédiat — première commande

Principe : **un seul chemin critique, A1 Payhip.** Fourthwall/Stripe, Awin, Pinterest et GitHub avancent en parallèle sans bloquer A1, et A1 ne les attend pas.

### Étape 1 — Figer le périmètre (sans intervention)
A1 est le seul produit du chemin critique. Aucun nouveau produit, canal ou fournisseur ne s'ajoute avant la première commande prouvée.
*Preuve :* registre à jour, A1 en tête, reste en file parallèle.

### Étape 2 — Vérifier l'achetable visible (sans intervention) — A1-01, A1-02
Page publique, checkout jusqu'au total, fichier livrable contrôlé, remboursement/soutien affichés.
*Preuve :* captures datées + contrôle du fichier. Tout écart devient une ligne du registre, pas une note perdue.

### Étape 3 — Trancher les deux inconnues qui bloquent (Samira)
1. **TVQ/statut fiscal inconnu** (A1-04 → A1-07) : une seule question, options préparées. Tant que le statut est inconnu, le checkout ne peut pas être déclaré fiscalement correct.
2. **Autorisation écrite du test de paiement** (A1-03 → A1-05) : fiche prête, montant exact, sort du test.

*Preuve :* réponses écrites de Samira versées au registre. Sans elles, l'état reste **À AUTORISER** — et les actions §4.1 continuent.

### Étape 4 — Exécuter le test de paiement autorisé (A1-05)
Paiement réel du montant autorisé, puis collecte immédiate des preuves : identifiant de transaction, statut capturé, courriel de livraison, téléchargement de contrôle, solde PayPal, frais, taxes, retenue éventuelle datée.
*Preuve :* §3.3 + §3.4 + §3.5 réunis, réconciliation 0,00 $. Le test est comptabilisé comme **test**, jamais comme vente. Si remboursement prévu : remboursement exécuté et prouvé de la même façon.

### Étape 5 — Déclarer A1 achetable de bout en bout (ou corriger)
Si l'étape 4 passe : A1 devient le premier produit **achetable prouvé**. Si elle échoue : le point de rupture exact devient l'action prioritaire, corrigée puis retestée sous la même autorisation si elle le couvre, sinon nouvelle autorisation.

### Étape 6 — Première commande réelle
Diffusion du lien A1 par les canaux déjà ouverts et gratuits (aucune publicité payante sans autorisation GEN-02), avec suivi au registre : visites → checkout → commande → livraison → fonds → réconciliation selon §3.6.
*Preuve de fin du chemin critique :* première vente prouvée au sens du §3.6, premier dollar net ≥ 1,00 $ CAD disponible, écart 0,00 $.

### File parallèle (ne bloque jamais les étapes 1–6)

| Chantier | État 22 déc. | Prochaine action | Détenteur |
|---|---|---|---|
| Pinterest | Flux public avec `image_link` .jpg ; ingestions 18–22 déc. en échec 0/0/0 ; aucun diagnostic ni échéance visibles à la lecture du 22 déc. | Relance | **Parent** (CAN-01 : dossier préparé ici, envoi par le parent) |
| GitHub PR #23 | Branche 2026-12-22 poussée, PR créée et relue, **non fusionnée** | Relecture finale (BB-01), images en staging (BB-02) ; fusion seulement sur autorisation BB-03 | Agent, puis Samira |
| Fourthwall / Stripe | Encaissement bloqué : « Setup in progress », vérification demandée, paiements suspendus depuis le 26 oct. 2026 | Inventaire des pièces manquantes (FIN-01) ; vérification par Samira (FIN-03) | Samira |
| Awin | QP Jewellers approuvé 8–15 %, paiement incomplet, 0 $ prouvé ; FOREO en attente | Inventaire des champs manquants (FIN-01) ; complétion par Samira (FIN-02) | Samira |

---

## 6. Registre initial au 22 décembre 2026

| ID | Action | Resp. | Autorisation | Preuve obtenue | État | Prochaine étape |
|---|---|---|---|---|---|---|
| A1-00 | Publier A1 sur Payhip (29,99 $ CAD) | Parent | Samira (« Publie », 22 déc.) | Page Payhip publique ; checkout Canada 31,49 $ vérifié sans achat ; 0 commande | FAIT — PROUVÉ (publication seulement) | A1-01 |
| A1-01 | Vérifier page + checkout sans payer | Agent | Aucune | — | NON FAIT | Exécuter |
| A1-02 | Contrôler le fichier livrable | Agent | Aucune | — | NON FAIT | Exécuter |
| A1-03 | Préparer la fiche de test de paiement | Agent | Aucune | — | NON FAIT | Exécuter |
| A1-04 | Préparer la question TVQ/statut | Agent | Aucune | — | NON FAIT | Exécuter |
| A1-05 | Test de paiement réel | Parent/Samira | **Samira — écrite** | — | À AUTORISER | A1-03 puis demande |
| A1-07 | Confirmer statut TVQ et ajuster checkout | Samira | **Samira — écrite** | Statut inconnu au 22 déc. | BLOQUÉ | A1-04 puis question |
| A1-08 | Première vente réelle prouvée (§3.6) | — | Diffusion gratuite seulement | Ventes 0 $ au 22 déc. | NON FAIT | Étapes 1–6 du §5 |
| BB-01 | Relire PR #23 sans fusionner | Agent | Aucune | PR créée et relue, non fusionnée | EN COURS | Relecture finale |
| BB-02 | Images en staging | Agent | Aucune | — | NON FAIT | Préparer |
| BB-03 | Fusionner PR #23 | Parent | **Samira — écrite** | — | À AUTORISER | BB-01 puis demande |
| CAN-01 | Dossier Pinterest pour relance parent | Agent | Aucune | Flux public ; ingestions en échec | EN COURS | Transmettre au parent |
| FIN-01 | Inventaire manquants Awin + Fourthwall/Stripe | Agent | Aucune | Awin paiement incomplet ; Stripe vérification demandée | NON FAIT | Exécuter |
| FIN-02 | Compléter paiement Awin | Samira | **Samira — écrite** | 0 $ commission prouvé | À AUTORISER | FIN-01 puis Samira |
| FIN-03 | Vérification Fourthwall/Stripe | Samira | **Samira — écrite** | Paiements suspendus depuis le 26 oct. 2026 | BLOQUÉ | FIN-01 puis Samira |

---

## 7. Règle de rapport

Chaque rapport d'avancement suit ce format, dans cet ordre :

1. **Prouvé depuis le dernier rapport** — uniquement des lignes passées à FAIT — PROUVÉ, avec preuve.
2. **Changé sans être prouvé** — états modifiés, blocages nouveaux ou levés.
3. **En attente de Samira** — décisions demandées, une par ligne, avec l'ID et le périmètre exact.
4. **Prochaine action** — une seule par chantier, avec responsable.

Un rapport qui ne contient aucun élément au point 1 doit le dire en première ligne : « Aucun résultat prouvé nouveau. » Il ne compense pas par du volume.

---

*Document de méthode et registre initial. Il ne prouve par lui-même aucune action : seules les preuves versées au registre comptent.*
