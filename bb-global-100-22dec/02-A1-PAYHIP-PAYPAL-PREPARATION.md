# A1 — Encaissement Payhip Free + PayPal : dossier d'exécution porte 0

**Date de préparation :** 22 décembre 2026
**Statut : PRÉPARÉ seulement.** Aucun compte créé, aucune publication, aucune dépense, aucun contrat, aucune modification bancaire ou administrative dans le cadre de ce dossier.
**Vérité de départ (inchangée) :** 0 produit vert, 0 $ de ventes, 0 paiement testé. Stripe Fourthwall « Setup in progress », mauvais compte Google sans accès boutique, aucune boutique créée, aucun frais engagé.

> Distinctions obligatoires dans tout ce dossier : **préparé ≠ testé ≠ publié ≠ commercialisé.** Rien ici ne prouve une vente. Le premier dollar ne sera prouvé que selon les critères de la section 8.

---

## 1. Faits vérifiés sur sources officielles (22 déc. 2026)

### Payhip
- **Free Forever : 0 $/mois + 5 % par transaction**, toutes les fonctionnalités, produits et revenus illimités. Plus 29 $/mois + 2 %, Pro 99 $/mois + 0 %. Par défaut, un nouveau compte est sur Free Forever.
  Source officielle : https://help.payhip.com/article/102-payhip-pricing-plans (mis à jour le 4 nov. 2026)
- **Un seul processeur suffit** : « You only need to connect at least one payment processor to start selling on Payhip » ; Stripe et PayPal sont disponibles dans tous les pays d'activité soutenus. Payhip ne traite pas les paiements lui-même ; l'argent est crédité instantanément au processeur connecté.
  Source officielle : https://help.payhip.com/article/396-resolve-payment-issues-as-a-seller
- **Canada : compte PayPal personnel ou entreprise accepté** (le Canada figure dans la liste des pays où un compte personnel peut être connecté).
  Sources officielles : https://help.payhip.com/article/64-connecting-your-paypal-account ; https://help.payhip.com/article/376-cant-connect-paypal
- **Conditions de connexion PayPal** : compte PayPal **entièrement vérifié** + **moyen de paiement lié** (compte bancaire ou carte de crédit/débit). Sans cela, la connexion peut échouer.
  Source officielle : https://help.payhip.com/article/376-cant-connect-paypal
- **Taxes Canada** : depuis le 1er juillet 2026, Payhip, comme exploitant de plateforme numérique, **perçoit et remet la TPS/TVH et la TVP** (PST). **Exception Québec : la TVQ reste à la charge de la vendeuse** si elle est tenue de la percevoir (déclarer, percevoir, remettre elle-même). Choix dans Tax Settings : taxe **ajoutée au prix** ou **incluse dans le prix**. Si déjà inscrite à la TPS/TVH : formulaire GST506 conjoint via la page Tax Settings.
  Source officielle : https://help.payhip.com/article/393-canada-sales-tax (mis à jour le 11 déc. 2026)
- **Livraison numérique** : après paiement, l'acheteuse est dirigée vers sa page de téléchargement et reçoit un courriel avec le lien ; le paiement est déposé au compte PayPal/Stripe ; la vendeuse reçoit une notification de vente.
  Source officielle : https://help.payhip.com/article/132-how-payhip-works
- **Remboursement** : il se fait **dans PayPal** (Activity > All Transactions > ⋯ > Refund, total ou partiel) et se reflète ensuite dans Payhip.
  Source officielle : https://help.payhip.com/article/147-how-do-i-refund-a-transaction
- **Retraits PayPal** : manuels par défaut ; transferts automatiques possibles pour comptes Premier/Entreprise.
  Source officielle : https://help.payhip.com/article/64-connecting-your-paypal-account

### PayPal Canada
- **Frais domestiques (transactions commerciales) : 2,90 % + 0,30 CAD** quand émetteur et receveuse sont résidents du même marché (Canada) et que le montant est reçu en CAD. Supplément international : **+0,80 % (États-Unis), +1,00 % (autres pays)**. Conversion de devise : 4,00 % au-dessus du taux de base pour les paiements reçus convertis.
  Source officielle : https://www.paypalobjects.com/marketing/ua/OA/merchant-fees/en-CA-110426.pdf (page des frais marchands PayPal Canada, mise à jour le 4 nov. 2026)
- **Vérification du compte** : ajouter et confirmer un **compte bancaire** OU une **carte de débit/crédit**.
  Source officielle : https://www.paypal.com/ca/cshelp/article/how-do-i-verify-my-paypal-account-help434
- **Confirmation bancaire** : instantanée via connexion bancaire (fournisseur tiers), OU **2 micro-dépôts de moins de 1,00 CAD** sous 3 jours ouvrables, montants exacts à saisir dans Wallet ; dépôts temporaires retirés ensuite.
  Source officielle : https://www.paypal.com/ca/cshelp/article/how-do-i-confirm-my-bank-account-with-paypal-help185
- **Retenue nouveau vendeur** : paiements initiaux retenus **jusqu'à 21 jours** ; révision mensuelle du compte. La **limite mensuelle de libération anticipée** exige : compte bancaire ou carte actif et confirmé **ET cellulaire comme téléphone principal, actif et confirmé**, plus d'autres étapes possibles (nombre de ventes, montant total, période sans litige).
  Source officielle : https://www.paypal.com/ca/cshelp/article/new-paypal-account-%E2%80%93-payments-on-hold-and-accessing-your-money-quicker-help848
- **Remboursement** : aucun frais pour rembourser, mais **les frais PayPal de la transaction initiale ne sont pas retournés**. Si le solde est insuffisant, PayPal retire le montant complet du compte bancaire ; délai jusqu'à 5 jours ouvrables (banque) ou 2 à 30 jours (carte).
  Source officielle : https://www.paypal.com/ca/cshelp/article/common-questions-about-issuing-refunds-and-troubleshooting-tips-pcc104
- **Vérification en 2 étapes** : configurable dans un navigateur web (pas dans l'app) via **application d'authentification** (ex. Google Authenticator, Microsoft Authenticator) : Settings > Security > Set Up à côté de « 2-step verification » > choisir le mode > Set it Up.
  Source officielle : https://www.paypal.com/va/cshelp/article/what-is-2-step-verification-and-how-do-i-turn-it-on-or-off-help167

### Taxes — seuil petit fournisseur (à confirmer par Samira / comptable)
- Seuil général : **30 000 $** de fournitures taxables mondiales sur un trimestre civil ou quatre trimestres consécutifs ; en dessous, statut de petit fournisseur, inscription non obligatoire (volontaire possible, minimum 1 an). Au Québec, Revenu Québec administre TPS (5 %) et TVQ (9,975 %), même seuil de 30 000 $.
- **Statut de Samira : INCONNU au 22 déc. 2026.** Aucune hypothèse n'est faite dans ce dossier. Ce point doit être tranché avant l'exécution (voir porte 0, champ taxes), car il détermine si la TVQ doit être configurée et remise par Samira pour les acheteuses québécoises.
- Note : même si Samira est petit fournisseur non inscrite, Payhip perçoit/remet quand même TPS/TVH/TVP comme exploitant de plateforme selon sa page officielle ; l'effet exact sur le prix affiché aux acheteuses canadiennes doit être constaté sur le reçu du test, pas supposé.

---

## 2. Préconditions avant toute exécution (porte 0 fermée tant qu'une case manque)

- [ ] Autorisation écrite de Samira signée (texte section 6), avec produit, prix/plafond, canal, acheteuse test nommée.
- [ ] Produit V18 au statut **vert** (contenu final, droits, fichier livrable vérifié) — aujourd'hui : 0 produit vert, donc porte 0 ne peut pas s'ouvrir sur V18 tant que ce statut n'est pas atteint et documenté.
- [ ] Statut fiscal tranché : petit fournisseur oui/non ; inscrite TPS/TVH et/ou TVQ oui/non ; numéros si applicable (jamais en chat — saisis par Samira dans les formulaires officiels seulement).
- [ ] Compte PayPal Canada de Samira : existant ou à créer par elle seule ; courriel confirmé ; banque ou carte liée et confirmée ; identité confirmée si PayPal l'exige.
- [ ] Plan sans téléphone validé (section 4) : authenticator configuré OU acceptation écrite de la retenue jusqu'à 21 jours sans libération anticipée.
- [ ] Acheteuse test consentante **distincte de Samira**, avec son propre moyen de paiement, informée du remboursement ou de la conservation (section 6).
- [ ] Aucune dépense : plan Free Forever confirmé à l'écran, aucun upgrade Plus/Pro, aucun domaine payant, aucun module payant.

---

## 3. Étapes exactes Payhip Free (à exécuter seulement après autorisation porte 0)

> Samira seule saisit identité, banque, carte et codes. Aucun code ne transite par le chat. L'agent guide écran par écran si Samira le demande, sans recevoir les secrets.

### 3.1 Création du compte (par Samira)
1. Aller sur le site officiel Payhip, créer le compte avec le courriel d'entreprise choisi par Samira (à confirmer dans l'autorisation ; le courriel connu est bellabay.coiffure@gmail.com — à valider par Samira, ne pas supposer).
2. Mot de passe unique créé par Samira, conservé par elle seule.
3. Confirmer le courriel via le lien reçu.
4. Vérifier à l'écran : plan **Free Forever, 0 $/mois**. Refuser tout upgrade proposé.
5. Choisir le nom/URL de boutique prévu dans l'autorisation (ex. bellabay — disponibilité à constater, ne pas inventer d'alternative sans accord).

### 3.2 Réglages de boutique (champs à remplir, valeurs à valider par Samira)
- Nom affiché : Bella Bay (ou nom exact autorisé).
- Pays d'activité : Canada. Devise : **CAD**.
- Adresse affichée : **bellabay.ca** partout, aucune adresse physique (règle Samira). Si un champ exige une adresse légale/fiscale, **STOP** : Samira décide seule quoi y inscrire ; ne rien inventer.
- Courriel de contact/support : celui autorisé.
- Langue de boutique : français si disponible ; sinon noter l'écart, ne pas publier une fiche trompeuse.
- Politiques : remboursement (texte section 3.6), confidentialité, conditions — textes préparés à l'avance, validés par Samira avant publication. Aucune promesse de diplôme reconnu ; certification interne seulement si mentionnée.

### 3.3 Connexion PayPal (PayPal seul, pas de Stripe)
1. Payhip : **Account > Settings > Payment Details**.
2. Cliquer **Connect** sur PayPal, saisir le courriel PayPal de Samira, **Continue**.
3. Vérifier le courriel, **Confirm PayPal Account**, se connecter à PayPal (Samira seule saisit ses identifiants), **Agree and Connect**, puis **Go Back to Payhip Limited**.
   (Chemin officiel : https://help.payhip.com/article/64-connecting-your-paypal-account)
4. Constater l'état « connecté » par capture d'écran sans données sensibles.
5. Si échec : vérifier dans l'ordre — compte PayPal entièrement vérifié ? moyen de paiement lié ? ordinateur plutôt que mobile ? déconnecter/reconnecter ? (https://help.payhip.com/article/376-cant-connect-paypal). Ne pas créer de deuxième compte PayPal ni de compte Stripe pour contourner.
6. **Ne pas connecter Stripe** dans ce chantier (Fourthwall « Setup in progress » reste hors périmètre ; aucun frais, aucune boutique).

### 3.4 Taxes (Tax Settings)
1. Ouvrir **Tax Settings**.
2. Choisir le flux : **« Add sales tax on top of product price »** (recommandé pour le test : le prix V18 29,99 $ CAD reste le prix avant taxes, les taxes s'ajoutent visiblement ; l'alternative « incluse » réduit le net et brouille la réconciliation).
3. Constater la prise en charge TPS/TVH/TVP par Payhip (depuis le 1er juil. 2026).
4. **TVQ Québec** : selon le statut tranché en précondition —
   - Si Samira doit percevoir la TVQ : configurer la TVQ dans les réglages prévus, avec son numéro saisi par elle seule, et prévoir déclaration/remise à Revenu Québec.
   - Si petit fournisseur non inscrite : ne pas configurer de TVQ, mais documenter la décision et sa source (avis comptable ou Revenu Québec) dans le dossier de test.
   - Si déjà inscrite TPS/TVH : suivre le chemin GST506 indiqué dans Tax Settings.
5. Capturer l'écran des réglages taxes (sans numéros complets visibles dans le dossier partagé).

### 3.5 Fiche produit V18 et livraison numérique
Champs à remplir exactement comme autorisés (aucun champ inventé au moment de l'exécution) :
- Titre exact autorisé ; description exacte autorisée (aucune allégation non prouvée, aucune reconnaissance officielle).
- Prix : **29,99 $ CAD**, avant taxes ajoutées (selon 3.4).
- Fichier numérique final téléversé (format, taille et version consignés ; limite Payhip à constater à l'écran).
- Image de couverture : fichier autorisé, droits vérifiés.
- Visibilité : **brouillon / non publié** jusqu'au moment du test autorisé ; publication limitée au test si l'autorisation le prévoit (lien direct seulement, pas d'annonce publique sans autorisation distincte).
- Livraison : automatique par Payhip (page de téléchargement + courriel avec lien). Vérifier qu'aucune livraison physique/frais d'expédition n'est configuré.
- Aucun coupon, aucune affiliation, aucun upsell activé pour le test (réconciliation propre).
- Quantité/stock : illimité numérique, aucune rareté artificielle.

### 3.6 Remboursement (réglage et texte)
- Texte boutique proposé (à valider par Samira) : remboursement demandé par courriel à l'adresse de contact, traité via PayPal sur la transaction d'origine ; délai bancaire/carte selon PayPal (jusqu'à 5 jours ouvrables banque, 2 à 30 jours carte) ; les frais de traitement initiaux ne sont pas retournés par PayPal.
- Procédure interne : PayPal > Activity > All Transactions > ⋯ > Refund (total ou partiel) ; vérifier le reflet dans Payhip ; consigner l'ID de transaction de remboursement.
- Pour le test porte 0 : remboursement ou conservation selon le choix écrit dans l'autorisation (section 6). Aucun remboursement « surprise » ni conservation sans accord de l'acheteuse test.

---

## 4. Vérifications PayPal Canada sans téléphone

Constat : Samira n'a pas de téléphone pour recevoir un code. Alternatives officielles et limites réelles :

| Besoin | Voie sans téléphone | Source / limite |
|---|---|---|
| Confirmer le courriel | Lien de confirmation par courriel ; renvoi depuis les réglages du compte | Payhip signale que PayPal envoie un courriel de vérification ; sinon demander un renvoi dans le compte, puis support PayPal |
| Vérifier le compte (statut vérifié) | Ajouter et confirmer **banque OU carte** | https://www.paypal.com/ca/cshelp/article/how-do-i-verify-my-paypal-account-help434 |
| Confirmer la banque | Connexion instantanée OU **2 micro-dépôts < 1,00 CAD** (3 jours ouvrables), montants saisis dans Wallet | https://www.paypal.com/ca/cshelp/article/how-do-i-confirm-my-bank-account-with-paypal-help185 |
| Sécuriser la connexion (2 étapes) | **Application d'authentification** (Google/Microsoft Authenticator) configurée dans un navigateur : Settings > Security > Set Up | https://www.paypal.com/va/cshelp/article/what-is-2-step-verification-and-how-do-i-turn-it-on-or-off-help167 — nécessite un appareil capable d'exécuter l'app d'authentification ; si aucun appareil disponible, le noter comme blocage, ne pas contourner |
| Récupération d'accès | « Try another way » à la connexion si proposé (courriel, détails financiers liés) ; sinon **support PayPal officiel** | Ne jamais passer par un tiers ; PayPal ne demande jamais le mot de passe ni un code par courriel/téléphone |
| Libération anticipée des fonds (limite mensuelle) | **Impossible sans cellulaire confirmé** selon la page officielle : cellulaire principal actif et confirmé exigé | Conséquence acceptée : retenue **jusqu'à 21 jours** sur les premiers paiements ; révision mensuelle par PayPal |
| Retrait vers la banque | Manuel depuis PayPal une fois les fonds disponibles ; banque confirmée requise | Transferts automatiques : comptes Premier/Entreprise seulement |

Règles : aucun code en chat, aucun numéro de téléphone d'une autre personne, aucun service de réception de SMS, aucune fausse identité. Si PayPal exige un cellulaire à une étape bloquante (création, confirmation d'identité, limitation), **STOP**, consigner l'écran exact, et passer par le support PayPal officiel pour demander l'alternative documentée. Le test porte 0 ne doit pas dépendre d'une libération anticipée : le calendrier accepte jusqu'à 21 jours de retenue.

---

## 5. Calculs nets V18 — 29,99 $ CAD (estimations à réconcilier sur reçus)

Hypothèses explicites : prix avant taxes 29,99 $ CAD ; Payhip 5 % calculé sur le prix avant taxes (= 1,50 $ arrondi) ; PayPal 2,90 % + 0,30 CAD calculé sur le **montant brut chargé** (taxes ajoutées incluses) ; arrondis au cent. La base exacte du 5 % Payhip et l'ordre des déductions seront **constatés sur le reçu du test**, pas supposés définitifs.

| Scénario acheteuse | Brut chargé | Payhip 5 % | PayPal | Net économique Samira* |
|---|---:|---:|---:|---:|
| Sans taxe ajoutée (référence) | 29,99 $ | 1,50 $ | 1,17 $ | **27,32 $** |
| Québec, TPS 5 % ajoutée (Payhip remet), TVQ non perçue (petit fournisseur non inscrite — à confirmer) | 31,49 $ | 1,50 $ | 1,21 $ | **27,28 $** |
| Québec, TPS 5 % + TVQ 9,975 % ajoutées (TVQ à remettre par Samira : 2,99 $) | 34,48 $ | 1,50 $ | 1,30 $ | **27,19 $** après remise TVQ |
| Ontario, TVH 13 % ajoutée (Payhip remet) | 33,89 $ | 1,50 $ | 1,28 $ | **27,21 $** |
| Acheteuse États-Unis, sans taxe ajoutée, supplément PayPal +0,80 % (3,70 % + 0,30) | 29,99 $ | 1,50 $ | 1,41 $ | **27,08 $** |
| Acheteuse autre pays, sans taxe ajoutée, supplément +1,00 % (3,90 % + 0,30) | 29,99 $ | 1,50 $ | 1,47 $ | **27,02 $** |

\* Net économique = prix avant taxes − frais Payhip − frais PayPal, taxes perçues pour remise exclues. Hors conversion de devise (4 % si conversion), hors litiges (frais de dispute possibles selon la grille PayPal), hors impôts sur le revenu.

**Coût d'un remboursement complet après test** (scénario Québec TPS seule) : l'acheteuse récupère 31,49 $ ; les frais PayPal de 1,21 $ ne sont **pas** retournés ; le sort des 1,50 $ Payhip sur transaction remboursée doit être constaté sur les relevés (ne pas supposer). Perte nette du test remboursé : au minimum 1,21 $, possiblement 2,71 $ si Payhip ne retourne pas sa part. Ce coût doit figurer au plafond autorisé.
**Conservation** (acheteuse garde le produit, pas de remboursement) : net conservé selon le scénario, mais ce n'est alors plus un simple test technique — c'est une vente réelle à comptabiliser comme telle.

---

## 6. Texte d'autorisation porte 0 — à signer par Samira avant toute exécution

> **Autorisation porte 0 — Test d'encaissement Payhip Free + PayPal**
>
> Je soussignée, Samira Chamoun, autorise l'exécution du test d'encaissement décrit ci-dessous, et rien d'autre :
>
> 1. **Canal** : boutique Payhip (plan Free Forever, 0 $/mois) connectée uniquement à mon compte PayPal Canada. Aucun compte Stripe, aucun upgrade payant, aucun domaine payant, aucune dépense.
> 2. **Produit** : V18 — [titre exact : __________], fichier version [__________], au statut vert documenté le [date : ______].
> 3. **Prix et plafond** : 29,99 $ CAD avant taxes ajoutées ; une seule transaction de test ; plafond total chargé à l'acheteuse test : [______ $ CAD taxes incluses] ; perte maximale acceptée en cas de remboursement (frais non retournés) : [______ $ CAD].
> 4. **Acheteuse test** : [nom : __________], personne distincte de moi, consentante, payant avec son propre moyen de paiement, informée qu'il s'agit d'un test.
> 5. **Issue du test** (cocher une seule case) :
>    - ☐ Remboursement complet via PayPal dans les [__] jours suivant la réconciliation ; l'acheteuse test supprime le fichier reçu.
>    - ☐ Conservation : l'acheteuse test garde le produit ; la transaction est comptabilisée comme une vente réelle.
> 6. **Taxes** : mon statut est [petit fournisseur non inscrite / inscrite TPS-TVQ n° saisi par moi dans les formulaires officiels seulement]. Réglage Payhip : taxes ajoutées au prix ; TPS/TVH/TVP par Payhip ; TVQ [non perçue / perçue et remise par moi].
> 7. **Délais acceptés** : retenue PayPal possible jusqu'à 21 jours ; aucune libération anticipée exigée ; aucun téléphone fourni pour code.
> 8. **Publication** : fiche visible uniquement pour le test (lien direct) ; aucune annonce publique, aucun envoi marketing sans autorisation distincte.
> 9. **Secrets** : je saisis seule identité, banque, carte et codes ; aucun code ne transite par le chat.
> 10. **Arrêt** : tout écart (frais inattendu, demande de cellulaire bloquante, champ d'adresse physique exigé, produit non vert) arrête l'exécution et m'est rapporté avant de continuer.
>
> Signé le [date] : ____________________  Samira Chamoun

Sans ce texte rempli et signé (ou équivalent écrit explicite reprenant chaque champ), la porte 0 reste fermée.

---

## 7. Protocole de test paiement encaissé / réconcilié — écart 0,00 $

### Avant le paiement
1. Captures : plan Free Forever, PayPal connecté, Tax Settings, fiche V18 (prix 29,99 $, brouillon), solde PayPal initial.
2. Tableau de réconciliation vierge préparé (colonnes ci-dessous), scénario fiscal attendu choisi selon la province de l'acheteuse test.
3. Acheteuse test briefée : montant maximal, remboursement/conservation, conservation des reçus, aucun litige bancaire (le remboursement suit le protocole).

### Paiement
4. Publication limitée au test (lien direct), achat par l'acheteuse test avec son propre moyen de paiement via PayPal.
5. Constater : page de téléchargement, courriel de reçu avec lien, fichier téléchargeable et conforme à la version autorisée, notification de vente à Samira.
6. Retirer la fiche de la visibilité test dès l'achat confirmé, sauf autorisation distincte de vente publique.

### Réconciliation (écart exigé : 0,00 $)
Pour chaque ligne, source = document, jamais mémoire :
| Ligne | Attendu (section 5) | Constaté | Source |
|---|---:|---:|---|
| Prix avant taxes | 29,99 $ | | Fiche Payhip / reçu |
| Taxes ajoutées (détail TPS/TVH/TVP/TVQ) | selon scénario | | Reçu Payhip |
| Brut chargé à l'acheteuse | | | Relevé acheteuse test |
| Frais Payhip 5 % | 1,50 $ | | Relevé Payhip |
| Frais PayPal | selon scénario | | Détail transaction PayPal |
| Net crédité PayPal (disponible ou retenu) | | | PayPal Activity |
| TVQ à remettre (si applicable) | | | Reçu + registre |
| **Écart total** | | **0,00 $ exigé** | |

7. Tout écart ≠ 0,00 $ : expliquer ligne par ligne (arrondi, base de calcul du 5 %, conversion, supplément international) jusqu'à écart expliqué de 0,00 $. Un écart inexpliqué = test non validé.
8. Suivre la retenue : date de libération annoncée par PayPal consignée ; à libération, retrait manuel vers la banque confirmée ; constater le crédit bancaire (montant, date) — c'est l'encaissement complet.
9. Issue selon autorisation : remboursement (consigner ID, montant, frais perdus, reflet Payhip, confirmation acheteuse) OU conservation (comptabiliser comme vente).
10. Rapport de test : captures sans secrets, tableau réconcilié, dates, IDs de transaction (partiels si partage externe), décision : porte 1 ouverte ou non, et pourquoi.

---

## 8. Critères du « premier dollar prouvé »

Le premier dollar est prouvé seulement si **toutes** les conditions suivantes sont documentées :
1. Transaction réelle d'une acheteuse distincte de Samira, via le canal autorisé, au prix autorisé.
2. Produit livré et conforme (fichier reçu par l'acheteuse).
3. Réconciliation complète écart **0,00 $** (section 7), taxes traitées selon le statut fiscal documenté.
4. Fonds **libérés** dans PayPal puis **crédités au compte bancaire** de Samira (un solde PayPal retenu ne suffit pas ; un crédit bancaire constaté, si).
5. Issue conforme à l'autorisation : si remboursement, le dollar n'est **pas** un revenu — c'est un test technique réussi, à nommer ainsi ; si conservation, c'est une vente réelle de 29,99 $ avant taxes, net selon réconciliation.
6. Aucune dépense non autorisée, aucun compte créé hors périmètre, aucun code partagé.

Tant qu'un critère manque, les formulations autorisées sont : « préparé », « test en cours », « paiement reçu mais retenu », « test technique remboursé ». Jamais « ventes lancées » ni « produit commercialisé ».

---

## 9. Blocages connus et risques

1. **Produit V18 non vert** (0 produit vert au 22 déc.) — bloque l'ouverture de la porte 0.
2. **Statut fiscal inconnu** (petit fournisseur 30 000 $ / inscription TPS-TVH / TVQ) — bloque le réglage taxes définitif.
3. **Pas de téléphone** — libération anticipée PayPal impossible selon la page officielle ; retenue jusqu'à 21 jours à accepter ; risque d'étape bloquante exigeant un cellulaire (création/identité/limitation) → support PayPal officiel, arrêt du test.
4. **Compte PayPal entièrement vérifié + banque/carte liée exigés** par Payhip — à constater ; micro-dépôts = jusqu'à 3 jours ouvrables.
5. **Frais perdus en cas de remboursement** : PayPal ne retourne pas ses frais ; part Payhip à constater.
6. **Base exacte du 5 % Payhip** (avant/après taxes) et flux de remise des taxes : à constater sur reçu, d'où la réconciliation obligatoire.
7. **Stripe Fourthwall** : hors périmètre, « Setup in progress », mauvais compte Google, aucune boutique, aucun frais — ne rien y toucher dans ce chantier.

## 10. Prochaine action unique

**Samira tranche et signe l'autorisation porte 0 (section 6)** — en commençant par les deux champs bloquants : statut fiscal et produit V18 vert (ou produit de substitution vert nommé). Sans cette signature, aucune étape des sections 3–4 ne démarre.
