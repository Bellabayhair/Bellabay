# Bella Bay — Premier dollar : séquence de preuve

**Date :** 22 décembre 2026  
**Priorité :** A1 — Encaissement  
**État de départ vérifié à ne pas embellir :** 0 vente confirmée, 0 paiement de bout en bout testé.  
**Voies envisagées :** Payhip comme vitrine/caisse alternative, PayPal comme moyen d'encaissement, bellabay.ca comme adresse officielle.  
**Nature du document :** protocole interne de vérification. Aucun contact, aucune publication, aucun envoi, aucun achat et aucune modification de compte ne sont autorisés par ce document.

---

## 1. Contrat d'exécution

### 1.1 Interdictions pendant cette mission

Sans autorisation explicite, distincte et préalable de Samira, il est interdit de :

- dépenser de l'argent, acheter un abonnement, payer de la publicité ou activer un service payant ;
- signer ou accepter un contrat, des conditions commerciales nouvelles ou un engagement récurrent ;
- acheter, réserver ou constituer du stock ;
- ouvrir, modifier ou fermer un compte bancaire ;
- publier un produit, une page, un message, une annonce ou une offre ;
- contacter un client, un fournisseur, une plateforme ou un partenaire ;
- demander, recevoir, transcrire ou conserver un mot de passe, un code d'authentification, un numéro complet de carte, un numéro complet de compte bancaire, un NIP, une clé secrète ou un jeton d'accès ;
- présenter une commande test, une capture d'écran, un panier, une autorisation de paiement ou un solde en attente comme une vente réelle ;
- fabriquer une fausse vente, un faux avis, une fausse preuve sociale ou un faux revenu.

### 1.2 Une mission terminée avant la suivante

La séquence avance par portes. Une porte n'est franchie que lorsque sa preuve est consignée dans le suivi visible. Si une porte échoue, on corrige cette porte ou on arrête proprement ; on ne compense pas en lançant en parallèle une autre boutique, une campagne, un produit ou un canal.

Ordre obligatoire :

1. **Porte 0 — Autorisation et périmètre**
2. **Porte 1 — Compte vérifié sans secrets**
3. **Porte 2 — Produit test licite et livrable**
4. **Porte 3 — Prix, taxes, frais et remboursement calculés avant paiement**
5. **Porte 4 — Test technique bout en bout**
6. **Porte 5 — Règlement et disponibilité des fonds**
7. **Porte 6 — Réconciliation comptable**
8. **Porte 7 — Test de remboursement ou décision documentée de ne pas rembourser le test**
9. **Porte 8 — Première vague de clientes consentantes**
10. **Porte 9 — Déclaration du premier dollar prouvé**

Le premier dollar ne peut être annoncé qu'à la porte 9.

### 1.3 Suivi visible

Un tableau unique doit rester visible pour Samira, avec une ligne par porte :

| Porte | Responsable | État | Preuve conservée | Date/heure America/Toronto | Blocage exact | Prochaine action unique |
|---|---|---|---|---|---|---|
| 0 à 9 | Nom ou rôle | Non commencé / En cours / Bloqué / Terminé / Échoué | Nom du fichier ou identifiant masqué | Horodatage | Fait observable, pas une opinion | Une seule action |

Règles du suivi :

- « Terminé » exige une preuve consultable, pas seulement une affirmation.
- Les identifiants de transaction sont masqués dans le suivi partagé ; l'identifiant complet, s'il doit être conservé, reste dans le dossier comptable restreint.
- Aucune capture ne doit montrer de secret, de numéro complet de carte, de solde sans rapport avec le test ou de donnée personnelle inutile.
- Toute correction d'un état antérieur est datée et expliquée ; on n'efface pas l'historique pour faire paraître la séquence parfaite.
- Le rapport à Samira commence par : porte actuelle, preuve obtenue, blocage éventuel, prochaine action unique.

---

## 2. Définitions : ce qui compte et ce qui ne compte pas

### 2.1 Vente brute

Une **vente brute** est le montant affiché ou facturé avant déductions, par exemple le prix du produit plus les taxes et les frais d'expédition facturés à la cliente.

Une vente brute ne prouve pas encore que Bella Bay a reçu de l'argent. Elle peut être annulée, refusée, remboursée, contestée ou retenue.

### 2.2 Paiement autorisé ou capturé

- **Autorisé :** l'émetteur a approuvé temporairement la transaction.
- **Capturé / complété chez le processeur :** le processeur indique que le paiement est passé à l'étape de capture ou de complétion selon son vocabulaire.
- **En attente / retenu :** les fonds existent peut-être dans le système, mais Bella Bay ne peut pas encore les utiliser.
- **Disponible :** les fonds sont dans le solde utilisable du compte d'encaissement.
- **Versé en banque :** les fonds sont arrivés dans le compte bancaire de destination. Cette étape est distincte de la disponibilité chez PayPal ou Payhip.

### 2.3 Premier dollar reçu — critère strict

Le **premier dollar reçu prouvé** est atteint seulement si toutes les conditions suivantes sont réunies :

1. Une commande réelle et traçable existe, avec produit, prix, taxes, devise et horodatage.
2. Le paiement est marqué complété/capturé par le processeur, sans statut d'échec, d'annulation ou de retenue active.
3. Le **montant net disponible** attribuable à Bella Bay, après frais de plateforme et de processeur, est d'au moins **1,00 $ CAD**.
4. Les taxes perçues pour le gouvernement ne sont pas comptées comme revenu de Bella Bay. Si le net disponible comprend des taxes à remettre, le revenu net avant impôt sur le revenu doit être calculé séparément et rester d'au moins 1,00 $ CAD pour déclarer « premier dollar de revenu net disponible ».
5. La transaction est réconciliée dans le registre décrit à la section 8.
6. Le produit a été livré ou l'accès promis a été fourni, avec preuve de livraison ou d'accès.
7. Aucun remboursement, renversement ou litige n'est ouvert au moment de la déclaration.
8. La transaction n'est pas une fausse vente destinée à tromper une plateforme, une cliente, un investisseur ou le public.

Deux étiquettes doivent rester distinctes :

- **Premier dollar technique :** un test interne ou une transaction d'essai consentie prouve que la tuyauterie fonctionne. Ce n'est pas une preuve de demande du marché.
- **Premier dollar client :** une cliente indépendante, informée du prix et des conditions, paie pour recevoir le produit sans promesse cachée de remboursement destiné à simuler une vente.

Seul le premier dollar client peut être présenté comme première vente du marché. Le premier dollar technique peut seulement être présenté comme test d'encaissement réussi.

### 2.4 Ce qui ne suffit jamais

Ne suffisent pas, seuls ou ensemble :

- une page produit publiée ;
- un ajout au panier ;
- une redirection vers PayPal ;
- une capture du bouton de paiement ;
- un courriel de commande sans paiement complété ;
- un solde « en attente » ;
- une promesse de versement ;
- une commande créée par Bella Bay pour elle-même présentée comme cliente ;
- un montant brut supérieur à 1 $ dont le net disponible est inférieur à 1 $ ou inconnu ;
- un test en mode sandbox présenté comme de l'argent réel.

---

## 3. Porte 0 — Autorisation et périmètre

Avant tout test réel, Samira doit autoriser par écrit, dans un message conservé :

- la plateforme exacte : par exemple Payhip, bellabay.ca ou une autre caisse nommée ;
- le compte vendeur exact, identifié par son nom d'affichage ou son courriel masqué, jamais par son mot de passe ;
- le produit test exact et son prix ;
- le montant maximal du test, taxes et frais compris ;
- l'identité ou le rôle de l'acheteuse test ;
- si le test doit être remboursé ou conservé comme achat réel ;
- la date ou la fenêtre d'exécution ;
- ce qui peut être publié, s'il y a lieu, et ce qui doit rester privé ;
- la personne qui exécute et la personne qui vérifie.

Sans cette autorisation, seules les vérifications documentaires et les calculs hors ligne sont permis.

**Preuve de fin de porte 0 :** autorisation datée, périmètre rempli, montant maximal inscrit au suivi.

---

## 4. Porte 1 — Vérification du compte sans demander de secrets

### 4.1 Principe

Samira se connecte elle-même. L'assistant ne reçoit jamais ses identifiants et ne lui demande jamais de les dicter, de les photographier ou de les coller dans un message.

La vérification porte sur des **états** visibles, pas sur des secrets :

- compte au nom de la bonne personne ou entreprise ;
- courriel de compte confirmé ;
- authentification à deux facteurs activée, sans montrer les codes ni les codes de secours ;
- compte PayPal confirmé et apte à recevoir des paiements ;
- aucune restriction active empêchant de recevoir, de retirer ou de rembourser ;
- devise principale et devises acceptées ;
- méthode de retrait configurée, montrée seulement par ses derniers chiffres ou son libellé masqué ;
- limites de réception, de retrait ou de retenue affichées ;
- identité, adresse d'affaires et informations fiscales demandées par la plateforme : statut « complété », « en révision » ou « manquant », sans transmettre les documents dans le suivi ordinaire ;
- connexion Payhip–PayPal active, si Payhip est retenu ;
- courriel de notification des commandes fonctionnel ;
- paramètres de taxes, de remboursement et de livraison ou d'accès numérique visibles et cohérents.

### 4.2 Méthode sûre

1. Samira ouvre elle-même le site officiel en tapant l'adresse ou en utilisant son signet habituel. Elle ne suit pas un lien de connexion reçu par courriel ou message pour cette vérification.
2. Elle se connecte seule et complète seule l'authentification à deux facteurs.
3. Elle affiche uniquement les pages d'état nécessaires : résumé du compte, restrictions, méthodes de paiement masquées, paramètres de la boutique, connexion au processeur et paramètres de taxes.
4. Avant toute capture, elle masque : mots de passe, codes, numéros complets, soldes sans rapport, adresses personnelles inutiles et données de clientes.
5. La capture ou la note de vérification indique la date, l'heure, la plateforme, le statut observé et le nom de la personne qui a observé.
6. Si la plateforme demande un document d'identité, un relevé ou une information fiscale, Samira le transmet directement à la plateforme par son interface officielle. Le document ne transite pas par le suivi Bella Bay.
7. Si un statut est ambigu, on le classe « non prouvé », pas « probablement correct ».

### 4.3 Signaux d'arrêt immédiat

Arrêter et ne pas lancer de paiement si :

- le compte est restreint, limité ou en révision sans explication claire ;
- le bénéficiaire n'est pas Bella Bay ou Samira selon la structure choisie ;
- la méthode de retrait pointe vers une destination inconnue ;
- la plateforme demande un paiement externe pour « débloquer » le compte ;
- un message suspect demande un code, un mot de passe ou un transfert ;
- les conditions exigent un abonnement, un stock, un contrat ou un engagement non autorisé ;
- le produit ne peut pas être livré légalement ou comme promis.

**Preuve de fin de porte 1 :** liste de statuts datée, captures masquées si nécessaires, restrictions connues inscrites au suivi, aucun secret conservé.

---

## 5. Porte 2 — Produit test licite et livrable

Le premier test doit porter sur le produit le plus simple à livrer honnêtement, pas sur le catalogue entier.

Critères du produit test :

- Bella Bay détient les droits de vente du contenu, des images et des textes ;
- le produit existe déjà sous forme livrable ; pas de promesse « à venir » déguisée en produit prêt ;
- la description dit exactement ce que l'acheteuse reçoit, le format, la langue, la durée ou le contenu, les limites et ce qui n'est pas inclus ;
- aucune allégation de diplôme reconnu, de certification officielle, de résultat garanti, de revenu garanti ou d'emploi garanti ;
- si c'est une formation : accès, durée, niveau, prérequis, support et conditions d'attestation interne sont écrits sans ambiguïté ;
- si c'est un produit physique : fournisseur, délai, expédition, retours, conformité et coût livré sont confirmés avant publication ; à défaut, le produit physique n'est pas admissible au premier test ;
- si c'est un produit numérique : fichier ou accès testé, lien fonctionnel, limite de téléchargement ou d'accès connue, procédure en cas d'échec d'accès écrite ;
- prix affiché en CAD pour le Canada, sauf décision écrite contraire avec conversion et frais expliqués ;
- politique de remboursement et coordonnées de soutien visibles avant paiement ;
- aucune image de fournisseur utilisée sans droit confirmé ; aucune image générée présentée comme photo réelle du produit livré.

**Preuve de fin de porte 2 :** fiche produit finale, fichier ou accès testé hors paiement, droits et limites notés, politique de remboursement prête.

---

## 6. Porte 3 — Prix, taxes, frais et seuil net

### 6.1 Calcul avant paiement

Avant le test, remplir ce calcul avec les tarifs affichés dans le compte au moment du test. Ne pas utiliser un tarif mémorisé ou vu dans un article sans le revérifier dans le compte ou les conditions officielles en vigueur.

| Élément | Montant |
|---|---:|
| Prix du produit avant taxes | ____ $ CAD |
| TPS/TVH ou autre taxe facturée à la cliente | ____ $ CAD |
| TVQ, si applicable | ____ $ CAD |
| Expédition facturée, si applicable | ____ $ CAD |
| **Total payé par la cliente** | **____ $ CAD** |
| Frais Payhip | − ____ $ CAD |
| Frais PayPal ou autre processeur | − ____ $ CAD |
| Frais de conversion, si applicable | − ____ $ CAD |
| Taxes perçues à remettre, non comptées comme revenu | − ____ $ CAD |
| **Net de revenu attendu avant impôt sur le revenu** | **____ $ CAD** |
| Montant attendu disponible chez le processeur | ____ $ CAD |
| Délai ou retenue annoncée | ____ |

Le test n'est utile pour le « premier dollar » que si le net attendu peut atteindre 1,00 $ CAD. Un produit à 1,00 $ brut peut produire moins de 1,00 $ net après frais ; il prouverait un paiement, pas un dollar net reçu.

### 6.2 Taxes Québec/Canada — points à trancher avant vente

Ce document n'est pas un avis fiscal. Avant la première vente réelle, Bella Bay doit confirmer sa situation avec les sources officielles de l'ARC et de Revenu Québec et, au besoin, un comptable. Les questions à trancher et à consigner sont :

1. **Statut d'inscription TPS/TVH et TVQ :** Bella Bay est-elle inscrite, doit-elle s'inscrire, ou est-elle sous le seuil de petit fournisseur applicable ? Le seuil et son calcul doivent être vérifiés dans les règles en vigueur, en tenant compte des fournitures taxables des périodes pertinentes et des entreprises associées, s'il y en a.
2. **Nature de la fourniture :** produit numérique, service de formation, produit physique, ou ensemble mixte. La qualification change le lieu de fourniture et les taxes applicables.
3. **Lieu de la cliente :** province ou territoire canadien, ou cliente hors Canada. Pour les produits et services numériques, l'adresse de facturation ou les indicateurs de localisation peuvent déterminer la taxe.
4. **Rôle de la plateforme :** Payhip, PayPal ou une autre plateforme perçoit-elle et remet-elle certaines taxes pour Bella Bay, ou Bella Bay reste-t-elle responsable ? La réponse doit venir des paramètres et conditions du compte, pas d'une supposition. PayPal, en tant que processeur, ne doit pas être présumé remettre les taxes de vente de Bella Bay.
5. **Affichage du prix :** taxes incluses ou ajoutées à la caisse, mention claire avant paiement, facture ou reçu montrant le détail et les numéros d'inscription si Bella Bay est inscrite.
6. **Remise et registres :** période de déclaration, date limite, compte de taxes à remettre séparé dans le registre, conservation des factures et preuves de localisation.
7. **Ventes hors Québec et hors Canada :** TVH des provinces harmonisées, TPS/TVQ selon le cas, taxes étrangères sur produits numériques, douanes et droits pour produits physiques. Aucune expansion internationale avant que la règle par destination soit écrite.
8. **Impôt sur le revenu :** le revenu net d'entreprise reste imposable selon la structure de Bella Bay ; les frais de plateforme et de processeur doivent être conservés comme dépenses documentées.
9. **Remboursements et taxes :** lorsqu'une vente est remboursée, l'ajustement des taxes perçues et remises doit suivre la règle applicable et être réconcilié, pas simplement effacé.

Au Québec, les taux généralement à vérifier au moment de la vente sont la TPS de 5 % et la TVQ de 9,975 % lorsque les deux s'appliquent. Le taux combiné ne doit jamais être appliqué automatiquement à toutes les clientes sans déterminer le lieu et la nature de la fourniture.

### 6.3 Règle de prudence

Si la responsabilité des taxes n'est pas claire, le test technique peut être préparé, mais la vente publique ne commence pas. On ne « réglera les taxes plus tard » pas après avoir encaissé de clientes réelles.

**Preuve de fin de porte 3 :** calcul net signé, statut fiscal noté, responsable de la perception/remise identifié, prix final affiché à la cliente vérifié.

---

## 7. Porte 4 — Test bout en bout autorisé

### 7.1 Choisir le type de test

Par ordre de préférence :

1. **Mode test/sandbox officiel**, s'il existe pour la combinaison choisie : prouve le parcours, les courriels et la livraison, mais ne prouve aucun dollar réel.
2. **Transaction réelle minimale avec acheteuse test informée et consentante** : prouve l'encaissement réel. Elle doit savoir qu'il s'agit d'un test, connaître le montant, recevoir le produit et savoir si un remboursement suivra.
3. **Achat par Samira elle-même** : seulement si les conditions de la plateforme et du processeur le permettent clairement et sans contournement. Même alors, c'est un test interne, jamais une vente client. Si les conditions sont ambiguës ou si le paiement à soi-même peut déclencher une restriction, ne pas le faire.

Interdits : utiliser la carte ou le compte d'une autre personne sans son consentement éclairé ; créer de faux comptes ; diviser des paiements pour contourner une limite ; demander à une cliente de payer « hors plateforme » pour éviter les frais ou les règles.

### 7.2 Scénario de test

1. Partir d'une session propre ou d'un appareil/navigateur qui simule une cliente, sans accès administrateur à la boutique.
2. Ouvrir la fiche produit exacte autorisée.
3. Vérifier : nom, description, prix, devise, taxes, total, politique de remboursement, coordonnées de soutien et promesse de livraison.
4. Ajouter au panier ou cliquer l'achat, selon le parcours réel.
5. Payer avec le moyen autorisé, sans transmettre les données de carte à l'assistant.
6. Observer chaque écran : confirmation, numéro de commande masqué, courriel de reçu, courriel de livraison ou accès, facture si émise.
7. Livrer le produit ou ouvrir l'accès comme une cliente le ferait. Tester le fichier, le lien, la lecture ou l'accès jusqu'au contenu promis.
8. Vérifier côté vendeur : commande, statut du paiement, montant brut, frais, taxes, net, devise, retenue éventuelle et date prévue de disponibilité.
9. Consigner les horodatages en America/Toronto et conserver les preuves masquées.
10. Ne pas répéter le paiement en cas d'écran ambigu avant d'avoir vérifié si la première transaction existe déjà. Une double charge est un échec de contrôle, pas une preuve de demande.

### 7.3 Critères de réussite technique

Le test technique réussit seulement si :

- un seul paiement a été créé pour un seul achat intentionnel ;
- le total payé correspond au calcul de la porte 3, ou l'écart est expliqué par une ligne précise ;
- la confirmation et le reçu sont reçus ;
- le produit ou l'accès est livré sans intervention manuelle cachée non prévue dans l'offre ;
- la commande vendeur et le paiement processeur se correspondent ;
- aucun secret n'a été partagé ;
- le statut des fonds — disponible, en attente ou retenu — est connu.

### 7.4 Échecs à classer sans les maquiller

- Paiement refusé : noter le motif affiché, sans demander à l'acheteuse ses données bancaires.
- Paiement complété mais produit non livré : échec de livraison ; corriger et, si nécessaire, rembourser.
- Produit livré mais paiement non retracé : échec de réconciliation ; ne pas déclarer de vente.
- Fonds retenus : encaissement en attente, pas dollar disponible.
- Double charge : remboursement immédiat du doublon selon la procédure de la section 9 et incident consigné.

**Preuve de fin de porte 4 :** journal du test, confirmation masquée, preuve de livraison, statut vendeur/processeur, écarts expliqués.

---

## 8. Portes 5 et 6 — Règlement, disponibilité et réconciliation

### 8.1 Règlement

Après le paiement, suivre séparément :

1. statut chez Payhip ou la caisse ;
2. statut chez PayPal ou le processeur ;
3. date de disponibilité annoncée ;
4. solde disponible avant et après, si l'observation est nécessaire et peut être masquée ;
5. retrait vers la banque, seulement si Samira l'autorise et si les frais, le minimum et le délai sont connus ;
6. arrivée bancaire, confirmée par le relevé ou l'écran bancaire de Samira, sans transmettre le numéro complet du compte.

Une retenue possible — par exemple une retenue de fonds chez PayPal pour un nouveau vendeur ou une transaction inhabituelle — doit être traitée comme un délai de preuve, pas comme un échec automatique ni comme de l'argent disponible. Pendant la retenue, l'état exact est : **« paiement complété, fonds non encore disponibles »**.

Ne jamais payer un tiers qui promet de « libérer » des fonds contre un transfert, un code ou des frais externes. Toute demande de ce type est traitée comme suspecte jusqu'à vérification par le canal officiel ouvert manuellement par Samira.

### 8.2 Registre de réconciliation

Chaque transaction reçoit une ligne unique. Aucune ligne n'est supprimée ; les corrections sont ajoutées avec date et motif.

| Champ | Contenu |
|---|---|
| ID interne Bella Bay | Ex. BB-2026-0001 |
| Date/heure de commande | America/Toronto |
| Canal | Payhip / bellabay.ca / autre |
| Produit et version | Nom exact, format, langue |
| Type | Test interne / Test consentant / Cliente réelle |
| Cliente | Identifiant minimal nécessaire ; pas de donnée superflue |
| Province/pays de fourniture | Selon la preuve de localisation conservée |
| Prix avant taxes | CAD |
| TPS/TVH facturée | CAD |
| TVQ facturée | CAD |
| Expédition facturée | CAD |
| Total payé | CAD |
| Frais de plateforme | CAD |
| Frais de processeur | CAD |
| Conversion de devise | Taux et montant, si applicable |
| Net disponible attendu | CAD |
| Net disponible réel | CAD |
| Taxes à remettre | CAD |
| Revenu net avant impôt sur le revenu | CAD |
| Statut du paiement | Autorisé / Complété / En attente / Retenu / Remboursé / Contesté |
| Date de disponibilité | Date réelle observée |
| Date de retrait et d'arrivée bancaire | Si applicable |
| Livraison | Date, méthode, preuve |
| Remboursement/litige | Date, montant, motif, statut |
| Preuves | Noms de fichiers des reçus et captures masquées |
| Écart | Montant et explication ; zéro si réconcilié |

### 8.3 Réconciliation en trois points

Une transaction est réconciliée lorsque ces trois sources concordent au cent près, ou que chaque écart est nommé :

1. **Commande** chez Payhip ou bellabay.ca ;
2. **Paiement** chez PayPal ou le processeur ;
3. **Registre Bella Bay**, puis relevé bancaire si un retrait a eu lieu.

Contrôles :

- total cliente = prix + taxes + expédition facturée ;
- net processeur = total − frais − retenues temporaires expliquées ;
- revenu net = prix et expédition revenant à Bella Bay − frais − remboursements, hors taxes à remettre ;
- taxes à remettre = taxes facturées − ajustements documentés ;
- aucun doublon d'ID de commande ou de paiement ;
- devise et taux de conversion consignés si le paiement n'est pas en CAD.

**Preuve de fin des portes 5 et 6 :** fonds disponibles ou retenue datée, registre rempli, écart de 0,00 $ ou écart expliqué et accepté par Samira.

---

## 9. Porte 7 — Remboursement

### 9.1 Politique avant la première vente

La politique affichée avant paiement doit dire, en langage clair :

- ce qui est remboursable et ce qui ne l'est pas, dans le respect des droits des consommatrices ;
- le délai pour demander un remboursement, s'il y en a un ;
- comment demander : courriel ou formulaire, informations minimales à fournir ;
- qui décide et dans quel délai Bella Bay répond ;
- le mode de remboursement : en principe vers le moyen de paiement d'origine, par la plateforme ou le processeur ;
- le délai de traitement bancaire après l'émission du remboursement, sans promettre un délai que Bella Bay ne contrôle pas ;
- le traitement des produits numériques déjà accédés ou téléchargés, sans clause abusive ou contraire à la loi ;
- quoi faire en cas de double charge, de produit non livré ou d'accès défectueux : correction ou remboursement, sans obliger la cliente à contester auprès de sa banque d'abord.

La politique ne doit pas promettre « satisfait ou remboursé » si Bella Bay n'est pas prête à l'honorer, et ne doit pas annoncer « aucun remboursement » comme si cela éteignait tous les droits légaux.

### 9.2 Procédure d'un remboursement

1. Vérifier l'ID interne, la commande et le paiement ; ne jamais rembourser sur la seule base d'une capture envoyée par courriel.
2. Confirmer le montant : total ou partiel, taxes incluses, frais non récupérables connus.
3. Obtenir l'autorisation de Samira si le remboursement dépasse le seuil qu'elle a fixé ; pour un double charge ou un produit non livré, appliquer la politique sans délai inutile.
4. Émettre le remboursement depuis la commande ou le processeur officiel, vers le moyen d'origine.
5. Consigner : date, montant, motif, statut, frais conservés ou rendus, ajustement de taxes, effet sur le net.
6. Aviser la cliente par le canal déjà consenti, avec le montant et le délai bancaire estimé sans garantie.
7. Révoquer ou ajuster l'accès seulement si la politique et la loi le permettent et si c'est annoncé.
8. Réconcilier à nouveau la ligne ; le revenu net après remboursement remplace le net initial dans les KPI.

### 9.3 Test de remboursement

Si le test de la porte 4 devait être remboursé, le remboursement fait partie du test et doit être mené jusqu'au statut final observable. Le résultat prouve alors : paiement, livraison, remboursement et réconciliation. Il ne prouve pas un dollar conservé.

Si le test est un achat réel conservé par l'acheteuse consentante, Samira peut décider de ne pas rembourser ; la décision, le consentement et la livraison sont consignés. On ne force pas un remboursement pour « tester » au détriment d'une acheteuse qui veut garder le produit.

**Preuve de fin de porte 7 :** remboursement complété et réconcilié, ou décision écrite de conservation avec consentement de l'acheteuse.

---

## 10. Risques : fraude, contestation et rétrofacturation

### 10.1 Risques principaux

- **Carte volée ou paiement non autorisé :** la cliente légitime conteste ; Bella Bay peut perdre le montant et payer des frais de litige.
- **Produit numérique livré puis contesté :** l'accès a été consommé, mais le paiement est renversé.
- **Description ambiguë :** la cliente affirme ne pas avoir reçu ce qui était promis ; le risque augmente si la formation, l'attestation ou le produit physique est survendu.
- **Double charge ou total inattendu :** contestation évitable par un calcul et un affichage exacts.
- **Compte vendeur restreint :** activité inhabituelle, informations manquantes, plaintes ou retraits rapides peuvent déclencher une révision ou une retenue.
- **Hameçonnage :** faux courriels PayPal/Payhip, faux avis de paiement, fausses captures de virement, demandes de remboursement vers un autre compte.
- **Remboursement frauduleux :** demande de remboursement hors plateforme, vers un autre moyen, ou avec une fausse preuve.
- **Chargeback après remboursement :** la cliente reçoit un remboursement puis conteste aussi le paiement initial ; la preuve du remboursement devient essentielle.

### 10.2 Prévention proportionnée

- Vendre un seul produit clair au départ, livré immédiatement et décrit sans exagération.
- Garder la preuve de commande, de paiement, de livraison ou d'accès, de la description affichée et de la politique acceptée.
- Ne jamais expédier un produit physique ni ouvrir un accès coûteux sur la base d'une capture de paiement envoyée par l'acheteuse ; vérifier dans le compte vendeur.
- Refuser les demandes de paiement hors plateforme, de surpaiement suivi d'un remboursement de la différence, ou de remboursement vers un tiers.
- Répondre vite aux demandes légitimes ; un remboursement juste coûte souvent moins qu'un litige.
- Ne pas multiplier les transactions test rapprochées, les montants ronds inhabituels ou les achats entre comptes liés sans raison documentée.
- Activer l'authentification à deux facteurs et garder les accès administrateur au minimum de personnes.
- Surveiller les alertes de litige dans le compte officiel ; respecter les délais de réponse du processeur, car un délai manqué peut faire perdre le litige automatiquement.

### 10.3 Si un litige survient

1. Noter la date limite de réponse dès la réception.
2. Geler la ligne au registre : statut « contesté », montant à risque, frais possibles.
3. Rassembler : commande, description au moment de l'achat, reçu, preuve de livraison ou d'accès, communications, politique de remboursement et preuve de remboursement si déjà émis.
4. Répondre par l'interface officielle du processeur seulement.
5. Ne pas contacter la cliente de façon harcelante et ne pas lui demander de retirer une contestation contre une promesse non autorisée.
6. Après décision, réconcilier le résultat final et classer la cause : fraude, description, livraison, double charge, insatisfaction ou inconnue.
7. Si la cause est corrigeable, corriger la fiche, le parcours ou la livraison avant d'augmenter le volume.

Le premier dollar n'est plus « prouvé conservé » si la transaction qui l'a produit est ensuite remboursée ou renversée. Le suivi doit alors repasser à l'état exact : dollar reçu puis renversé, nouveau premier dollar à prouver.

---

## 11. Porte 8 — Première vague de clientes sans spam

### 11.1 Principe

La première vague n'est pas un envoi de masse. C'est un petit nombre de personnes qui ont déjà une relation légitime avec Bella Bay ou qui demandent explicitement à être informées, jointes une à une ou par un canal auquel elles ont consenti.

Aucun contact n'est fait dans le cadre du présent document. Cette section définit seulement les règles pour le moment où Samira autorisera la vague.

### 11.2 LCAP / Loi canadienne anti-pourriel

Pour tout message électronique commercial — courriel, message texte ou message direct à caractère commercial — Bella Bay doit pouvoir prouver :

- **Consentement :** consentement exprès de préférence pour la première vague. Le consentement tacite, lorsqu'il existe, doit reposer sur une relation d'affaires ou autre relation reconnue par la loi, être encore valide et être documenté avec sa source et sa date.
- **Identification :** le message identifie clairement Bella Bay et la personne qui l'envoie, avec des coordonnées valides permettant de joindre Bella Bay.
- **Désabonnement :** mécanisme simple, gratuit et fonctionnel, honoré sans délai et au plus tard dans le délai légal applicable ; aucune relance après désabonnement.
- **Objet honnête :** pas d'objet trompeur, pas de fausse urgence, pas de faux « re: », pas de prix caché.
- **Preuve :** source du consentement, date, formulation acceptée et historique des désabonnements conservés.

Interdits pour la première vague :

- listes achetées, louées, grattées ou copiées depuis des annuaires, réseaux sociaux ou sites de salons ;
- messages directs en masse à des inconnues ;
- ajout de personnes à une infolettre parce qu'elles ont visité le site, aimé une page ou donné leur carte pour un autre motif ;
- envoi depuis une adresse personnelle pour contourner les règles ;
- demandes d'avis positifs, d'achats simulés ou de partages en échange d'un avantage non divulgué ;
- relances répétées à une personne qui n'a pas répondu, au-delà de ce que son consentement permet.

Les groupes, communautés et pages de tiers ne sont utilisés qu'avec l'accord de l'administration du groupe et dans le respect de ses règles, conformément à la direction déjà donnée par Samira.

### 11.3 Loi 25 et protection des renseignements personnels au Québec

Avant de recueillir la moindre donnée de cliente, Bella Bay doit avoir :

- une **finalité précise** : traiter la commande, livrer le produit, fournir le soutien, respecter les obligations fiscales ;
- une collecte **minimale** : seulement les données nécessaires à cette finalité ;
- un **consentement** clair lorsque requis, distinct pour l'infolettre et les communications marketing ;
- une politique de confidentialité accessible, en français, nommant les catégories de données, les fournisseurs qui les traitent — par exemple Payhip et PayPal —, la durée de conservation et les droits d'accès, de rectification et de retrait ;
- une personne responsable de la protection des renseignements personnels identifiée selon les exigences applicables ;
- des mesures de sécurité proportionnées : accès restreints, authentification à deux facteurs, aucun mot de passe partagé, aucune liste de clientes dans un fichier public ;
- une procédure en cas d'incident de confidentialité : contenir, évaluer le risque, aviser les personnes et autorités lorsque requis, consigner l'incident ;
- une attention particulière aux données sensibles : Bella Bay n'a pas besoin de données de santé, de photos avant/après ou de documents d'identité pour vendre le produit test ; ne pas les demander.

Les données de carte sont traitées par le processeur ; Bella Bay ne les voit pas, ne les demande pas et ne les conserve pas.

### 11.4 Composition de la première vague

Critères d'inclusion, tous documentés :

- relation ou consentement vérifiable ;
- intérêt réel pour le produit précis offert, pas seulement pour la beauté en général ;
- langue de communication connue ; offre en français d'abord pour le Québec, autres langues seulement si le produit et le soutien existent réellement dans cette langue ;
- capacité de payer le prix affiché sans pression, sans crédit déguisé et sans promesse de revenu ;
- aucun ciblage fondé sur une vulnérabilité, une donnée sensible ou une inférence intrusive.

Taille prudente : commencer par un très petit groupe que Samira peut servir personnellement, par exemple 5 à 20 personnes consentantes, puis arrêter et mesurer avant d'élargir. Ce nombre est un plafond de prudence opérationnelle, pas un objectif à remplir avec des inconnues.

### 11.5 Message de première vague — éléments obligatoires

Sans rédiger ni envoyer de message ici, tout futur message autorisé devra contenir :

- qui écrit et au nom de quelle entreprise ;
- pourquoi cette personne reçoit le message, en lien avec son consentement ou sa relation ;
- le produit exact, ce qu'il contient et ce qu'il ne contient pas ;
- le prix total ou la façon dont les taxes s'ajoutent, avant le clic d'achat ;
- la livraison ou l'accès, le délai et le soutien offert ;
- la politique de remboursement ;
- le lien officiel bellabay.ca ou la page Payhip autorisée ;
- le mécanisme de désabonnement ou la façon simple de dire « ne plus me contacter » ;
- aucune promesse de diplôme reconnu, d'emploi, de revenu, de résultat beauté garanti ou de rareté inventée.

**Preuve de fin de porte 8 :** liste de consentements vérifiée, message approuvé par Samira, mécanisme de désabonnement testé, envois et réponses consignés sans donnée superflue. Cette porte ne commence qu'après les portes 0 à 7.

---

## 12. KPI et seuils de décision

### 12.1 KPI de preuve — avant tout KPI de croissance

| KPI | Définition | Cible de la séquence |
|---|---|---|
| Portes terminées avec preuve | Portes 0 à 9 au statut Terminé avec preuve consultable | 10/10 avant annonce du premier dollar client |
| Transactions réconciliées | Lignes concordant commande + paiement + registre | 100 % |
| Écart de réconciliation | Somme des écarts non expliqués | 0,00 $ |
| Net disponible | Fonds utilisables après frais, hors taxes à remettre | ≥ 1,00 $ CAD pour le premier dollar |
| Délai paiement → disponibilité | Heures ou jours entre paiement complété et fonds disponibles | Mesuré, sans cible inventée |
| Délai paiement → livraison | Temps entre paiement et produit/accès reçu | Mesuré ; immédiat si promis |
| Taux d'échec de paiement | Paiements échoués / tentatives | Mesuré avec motifs |
| Taux de remboursement | Montant remboursé / montant brut vendu | Mesuré ; tout remboursement expliqué |
| Taux de litige | Litiges / transactions complétées | 0 visé ; tout litige analysé |
| Secrets partagés | Mots de passe, codes ou numéros complets transmis | 0, sans exception |

### 12.2 KPI de première vague

| KPI | Définition | Lecture prudente |
|---|---|---|
| Personnes consentantes jointes | Envois à des personnes au consentement documenté | Dénominateur honnête de la vague |
| Taux de réponse | Réponses / personnes jointes | Signal d'intérêt, pas une vente |
| Visites de la fiche | Visites attribuables à la vague | À mesurer sans pistage intrusif |
| Ajouts au panier | Ajouts / visites | Intention, pas revenu |
| Achats complétés | Paiements complétés / personnes jointes | Conversion réelle |
| Revenu net disponible | Net après frais et remboursements, hors taxes à remettre | Seul KPI monétaire de réussite |
| Panier net moyen | Revenu net disponible / commandes conservées | Après remboursements |
| Désabonnements et plaintes | Nombre et taux par envoi | Tout signal négatif est examiné avant élargissement |
| Questions de soutien par commande | Demandes / commandes | Révèle les ambiguïtés de la fiche |
| Délai de première réponse soutien | Temps médian de réponse | Qualité de service, pas seulement vitesse |

### 12.3 Seuils d'arrêt ou de correction

Arrêter l'élargissement et corriger si :

- un paiement est complété sans livraison ;
- un écart de réconciliation reste inexpliqué ;
- un litige survient pour description trompeuse ou double charge ;
- une plainte de spam ou un désabonnement révèle un consentement douteux ;
- les fonds sont retenus sans date ni motif compréhensible ;
- le net par vente est négatif ou inférieur au seuil visé après frais ;
- le soutien ne peut pas répondre dans la langue vendue ;
- la responsabilité des taxes devient incertaine pour une nouvelle province ou un nouveau pays.

On n'achète pas de publicité, on n'ajoute pas de canal et on n'élargit pas le catalogue pour masquer un échec de ces KPI.

---

## 13. Dossier de preuve du premier dollar

Le dossier final, conservé dans un emplacement restreint, contient :

1. Autorisation de Samira et périmètre du test.
2. Statuts de compte vérifiés, sans secrets.
3. Fiche produit finale et politique de remboursement affichées au moment de la vente.
4. Calcul prix/taxes/frais/net de la porte 3.
5. Journal du test bout en bout.
6. Confirmation de commande et reçu, masqués pour le suivi, complets seulement si nécessaire au dossier comptable restreint.
7. Preuve de livraison ou d'accès.
8. Statut du paiement et date de disponibilité des fonds.
9. Ligne de réconciliation avec écart de 0,00 $ ou écart expliqué.
10. Remboursement éventuel ou décision de conservation.
11. Consentement de l'acheteuse test ou preuve qu'il s'agit d'une cliente indépendante.
12. Déclaration finale datée, avec l'étiquette exacte : premier dollar technique ou premier dollar client.

Aucune donnée de carte, aucun mot de passe, aucun code d'authentification et aucun document d'identité ne font partie du dossier.

---

## 14. Déclaration finale permise

Lorsque toutes les portes sont terminées, la déclaration doit ressembler à ceci, avec les faits réels seulement :

> Le [date], Bella Bay a complété [un test d'encaissement / sa première vente cliente] pour [produit], au prix brut de [montant] $ CAD taxes comprises. Après [frais], le net de revenu disponible était de [montant] $ CAD, hors [montant] $ CAD de taxes à remettre. Le produit a été livré le [date], la transaction est réconciliée sans écart, et aucun remboursement ni litige n'était ouvert au moment de cette déclaration.

Si le test a été remboursé, la déclaration honnête est :

> Le parcours paiement → livraison → remboursement → réconciliation a été prouvé le [date]. Aucun dollar n'a été conservé ; le premier dollar client reste à prouver.

Si les fonds sont retenus, la déclaration honnête est :

> Un paiement de [montant] $ CAD a été complété le [date], mais les fonds ne sont pas encore disponibles. Le premier dollar reçu n'est pas encore prouvé.

---

## 15. Prochaine action unique

La prochaine action n'est ni un contact ni une publication. C'est la **porte 0** : Samira nomme la plateforme, le produit test, le prix, le montant maximal, l'acheteuse test et la décision de remboursement ou de conservation. Tant que cette autorisation n'existe pas, l'état demeure :

**0 vente confirmée, 0 paiement testé, premier dollar non prouvé.**
