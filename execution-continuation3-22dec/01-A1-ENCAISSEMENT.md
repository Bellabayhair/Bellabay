# A1 Encaissement — Bella Bay — 22 décembre 2026

**Chantier A1 seulement. Aucun paiement, achat test, abonnement, contrat, changement bancaire/fiscal ni publication sensible effectué. Vérifications publiques (lecture web) et locales seulement, le 22 déc. 2026 vers 09 h 55 EST.**

## Vérité inchangée

0 $ ventes/commissions, 0 commande, 0 paiement de bout en bout testé, 0 produit vert 15/15, 0 fonds libérés. V18 Payhip publié, Fourthwall caché. Publié ≠ vert, checkout visible ≠ encaissement, test ≠ vente cliente.

## 1. Preuves vérifiées aujourd'hui

### Payhip V18 — public, revérifié
- Page publique relue : https://payhip.com/b/V2l1A — titre « V18 Maquillage de mariée, de soirée et pour la photographie », **29,99 $ CAD**, « You will get a PDF (387KB) file », description visible limitée à « Manuel Bella Bay Academy — certification interne. »
- Fichier local correspondant : `bb-global-100-22dec/Bella-Bay-Academy-V18-Maquillage-mariee-soiree-photographie.pdf`, 21 pages, **396 767 octets** (≈387 Kio, cohérent avec les 387 KB affichés), SHA-256 `874f9736f4be4de164e00cde829efbb6128f8bc144e50118f98ca942650a7ee5` (recalculé aujourd'hui, identique à la fiche locale).
- **Défaut de fiche à corriger avant toute vague cliente** : la description publique ne dit ni 21 pages, ni guide écrit sans vidéo/photo, ni inclus/non inclus, ni remboursement/support. La fiche complète prête existe déjà dans `bb-global-100-22dec/01-V18-PDF-FICHE.md` §4. Ne pas promouvoir la fiche actuelle telle quelle.
- Checkout Canada 31,49 $ CAD : état transmis, non revérifié en navigateur live dans ce chantier (interdit ici). Arithmétique : 29,99 × 1,05 = 31,49 $ → **TPS 5 % seule, aucune TVQ dans le total observé**.

### Taxes Payhip / TVQ — tranché côté plateforme, reste le statut de Samira
- Payhip officiel (aide, maj 11 déc. 2026) : depuis le 1er juill. 2026, Payhip collecte et remet TPS/TVH et TVP au Canada comme exploitant de plateforme numérique; **exception Québec : la TVQ reste à la vendeuse si elle est tenue de la percevoir**. Source : https://help.payhip.com/article/393-canada-sales-tax?fp_ref=filip-4cfb9a
- Revenu Québec : petit fournisseur si fournitures taxables mondiales (associés inclus) ≤ 30 000 $ par trimestre civil et sur les 4 trimestres précédents; alors pas d'obligation d'inscription ni de perception TPS/TVQ (sauf activités visées, non applicables ici). Inscription volontaire possible, minimum 1 an. Source : https://www.revenuquebec.ca/fr/entreprises/taxes/tpstvh-et-tvq/inscription-aux-fichiers-de-la-tps-et-de-la-tvq/petit-fournisseur/
- **Donc la question TVQ se réduit à un fait que seule Samira connaît** : est-elle inscrite aux fichiers TPS/TVQ (volontairement ou obligatoirement) ou petit fournisseur non inscrit?
  - Non inscrite + petit fournisseur → aucune TVQ à percevoir; le total 31,49 $ (TPS Payhip) est cohérent. Consigner la déclaration.
  - Inscrite → elle doit configurer/percevoir/remettre la TVQ elle-même dans Payhip avant vente au Québec; total QC attendu ≈ 34,48 $ (29,99 × 1,14975). Vente QC bloquée jusque-là.
- Ceci n'est pas un avis fiscal; en cas de doute, comptable/Revenu Québec avant vague cliente. Le revenu reste à déclarer dans tous les cas.

### Frais et net estimé (hypothèses publiques, à confirmer sur transaction réelle)
- Payhip Free : 0 $/mois, 5 % par vente + frais du processeur.
- PayPal Canada domestique : 2,90 % + 0,30 $ CAD par transaction commerciale (barème officiel maj 4 nov. 2026).
- Vente plein prix, acheteuse Canada hors TVQ vendeuse : prix 29,99 $ − Payhip ≈1,50 $ − PayPal ≈1,21 $ (si calculé sur 31,49 $) = **net estimé ≈27,28 $ CAD** avant impôt sur le revenu. L'assiette exacte des frais sera lue sur le détail Payhip/PayPal de la transaction test, pas présumée.
- PayPal, nouveaux vendeurs : retenue possible **jusqu'à 21 jours** sur les premiers paiements; l'accès accéléré (limite mensuelle de libération) exige notamment un cellulaire principal confirmé — **Samira sans téléphone = pas d'accès accéléré par cette voie; prévoir l'attente, marquer la commande intangible « Completed » si PayPal l'offre, et ne compter le jalon qu'à fonds disponibles**. Source : https://www.paypal.com/ca/cshelp/article/new-paypal-account-%E2%80%93-payments-on-hold-and-accessing-your-money-quicker-help848

### Fourthwall / Stripe — blocage précisé, voie lente même débloquée
- Fourthwall officiel (maj 2 déc. 2026) : **Canada = Stripe Connect seulement; versement PayPal et bill.com non offerts au Canada**. L'ancien brouillon demandant un versement PayPal au Canada est donc sans objet — ne pas l'envoyer. Source : https://help.fourthwall.com/frequently-asked-questions/payments-and-pricing/payout-methods-by-country
- Stripe peut demander, entre autres : identité avec pièce photo, coordonnées bancaires, confirmation courriel et **vérification de numéro de téléphone par code SMS ou appel**. Aucune alternative sans téléphone n'est documentée publiquement. Source : https://help.fourthwall.com/frequently-asked-questions/payments-and-pricing/stripe-account-setup-and-issues
- « Setup in progress » = configuration Stripe commencée non terminée; Fourthwall ne peut verser qu'après achèvement. **L'étape exacte bloquante reste inconnue** : seul l'écran du bon compte (courriel/mot de passe bellabay.coiffure@gmail.com, pas le Google personnel sans boutique) peut la nommer. Ne pas présumer que c'est le téléphone.
- Même Stripe terminé : versement mensuel seulement, **seuil 25 $**, envoi jusqu'à 7 jours ouvrables après fin de mois + 7 à 10 jours ouvrables bancaires possibles. Une seule affiche (net estimé ≈20 USD) ne déclenche pas nécessairement un versement. **Fourthwall ne peut donc pas prouver le premier dollar rapidement; produits cachés maintenus.**
- Aucun contournement : pas de numéro emprunté/fictif, pas de saisie identité/banque par une autre personne, pas de code partagé.

## 2. Actions préparées, prêtes à exécuter dès l'autorisation (sans payer d'avance)

### Séquence A1 voie A (Payhip) — verrouillée, arrêt à chaque échec
1. **Contrôles écran (Samira présente, captures masquées datées)** : Payhip plan Free, PayPal « Connected », devise CAD, courriel de notification; PayPal : aucune limitation visible, banque/carte liée (oui/non seulement, aucun numéro en chat).
2. **Fiche V18** : remplacer la description publique par la fiche §4 déjà rédigée (21 pages, sans vidéo/photo, inclus/non inclus, remboursement/support approuvés, bellabay.ca seule adresse). Capture avant/après.
3. **A0 livraison 0 $** : coupon 100 %, **usage unique (limite 1)**, expiration le jour même (attention : expiration Payhip en UTC), code jamais publié; commande en navigation privée avec courriel distinct du compte vendeuse; vérifier courriel de livraison, lien, PDF téléchargé = 396 767 octets / hash ci-dessus; désactiver le coupon, capture. Étiquette registre : TEST 0 $. Coupons Payhip : limite d'usages et expiration confirmées dans l'aide officielle.
4. **A1 encaissement plafonné** : coupon privé usage unique de **24,99 $ de rabais** → prix test 5,00 $ CAD avant taxes; total attendu 5,25 $ (TPS seule) ou ≈5,75 $ si TVQ vendeuse applicable; **plafond dur 5,75 $ taxes incluses — si le checkout dépasse, on arrête, on ne paie pas**. Acheteur distinct de Samira, moyen de paiement non lié à son PayPal vendeuse, aucun auto-achat. Net estimé ≈4,30 $ CAD : assez au-dessus de 1,00 $ pour prouver le jalon malgré le frais fixe, assez petit pour limiter le risque. **Non remboursé** (décidé avant; remboursé = flux prouvé mais pas de premier dollar, et frais possiblement non retournés), étiqueté TEST A1, jamais vente cliente.
5. **Preuves à chaque étape** : fiche, checkout (total + détail taxes), confirmation Payhip, courriel livraison, détail transaction PayPal (brut/frais/taxes/net/statut), solde en attente puis disponible, coupon désactivé.
6. **Réconciliation au cent** dans le registre ci-dessous; écart ≠ 0,00 $ = porte fermée jusqu'à explication écrite. Jalon T seulement quand fonds **disponibles/retirables**, livrés, réconciliés, non remboursés. Retenue PayPal jusqu'à 21 jours possible : noter la date annoncée, revérifier ce jour-là.

### Registre de réconciliation (vide, prêt)
| Ligne | Montant CAD | Preuve |
|---|---|---|
| Prix affiché / coupon test | | Capture fiche + checkout |
| Taxes collectées (TPS/TVQ, par qui remises) | | Checkout + détail commande |
| Total payé par l'acheteur test | | Confirmation Payhip |
| − Frais Payhip | | Détail commande |
| − Frais PayPal | | Détail transaction |
| = Net calculé / net vu au solde / **écart (0,00 $ exigé)** | | Capture solde |
| Statut fonds : en attente / disponible / viré + dates | | Captures datées |
| Étiquette : TEST 0 $ / TEST A1 / CLIENTE | | Registre |

### Fourthwall — diagnostic lecture seule préparé (parallèle, ne bloque pas la voie A)
Samira ouvre le bon compte, Settings > Billing and payouts, et rapporte **le titre exact de l'écran/étape bloquante** (capture données sensibles masquées, aucun code). Ensuite seulement : compléter ce qui ne demande ni téléphone ni saisie déléguée; si l'étape est la vérification téléphonique Stripe, options propres = (a) son propre numéro le jour où elle en a un, (b) demande écrite au support Fourthwall nommant l'étape exacte et demandant une revue manuelle (sans demander PayPal Canada, non offert), (c) pause Fourthwall, vert concentré sur Payhip. Envoi support seulement avec autorisation nommant le texte.

## 3. Blocages exacts restants
1. **Autorisation Samira absente** pour : corriger la fiche publique, créer les coupons, A0, A1 plafonné. Rien ne démarre sans elle.
2. **Statut TPS/TVQ de Samira inconnu** (inscrite ou petit fournisseur non inscrit) — décide si la TVQ doit être configurée avant vente QC.
3. **Acheteur test distinct non nommé** (personne consentante, paiement non lié).
4. **État écran Payhip/PayPal non revérifié** (Free/Connected/limitation/banque) — lecture compte requise, Samira présente.
5. **Étape Stripe/Fourthwall bloquante inconnue**; si téléphone, aucune alternative publique documentée; Samira sans téléphone.
6. Délais incompressibles même en cas de succès : retenue PayPal possible jusqu'à 21 jours; Fourthwall mensuel + seuil 25 $.

## 4. Prochaine autorisation unique (texte prêt — Samira remplit les 3 blancs et l'envoie)

> J'autorise, le ___ décembre 2026, la séquence A1 Payhip sur V18 https://payhip.com/b/V2l1A : (1) remplacer la description publique par la fiche préparée; (2) créer un coupon 100 % usage unique pour le test de livraison 0 $ puis le désactiver; (3) créer un coupon privé usage unique de 24,99 $ de rabais et le paiement test réel par ___ (acheteur distinct, moyen de paiement non lié à mon PayPal vendeuse), plafond 5,75 $ CAD taxes incluses, non remboursé, étiqueté test. Je déclare : je suis / je ne suis pas (rayer) inscrite aux fichiers TPS/TVQ. Aucun autre paiement, abonnement, contrat, changement de prix public, bancaire ou fiscal n'est autorisé. Si un total dépasse le plafond ou qu'une étape échoue, on arrête et on me rapporte avant de continuer.

Après réception : exécution dans l'ordre, preuves datées, rapport avec écart de réconciliation et date de libération des fonds. Fourthwall reste caché; diagnostic lecture seule séparé quand Samira ouvre le bon compte.

## Sources publiques lues le 22 déc. 2026
- Payhip V18 : https://payhip.com/b/V2l1A
- Payhip taxes Canada : https://help.payhip.com/article/393-canada-sales-tax?fp_ref=filip-4cfb9a
- Revenu Québec petit fournisseur : https://www.revenuquebec.ca/fr/entreprises/taxes/tpstvh-et-tvq/inscription-aux-fichiers-de-la-tps-et-de-la-tvq/petit-fournisseur/
- PayPal retenues nouveaux vendeurs : https://www.paypal.com/ca/cshelp/article/new-paypal-account-%E2%80%93-payments-on-hold-and-accessing-your-money-quicker-help848
- Fourthwall versements par pays : https://help.fourthwall.com/frequently-asked-questions/payments-and-pricing/payout-methods-by-country
- Fourthwall configuration Stripe : https://help.fourthwall.com/frequently-asked-questions/payments-and-pricing/stripe-account-setup-and-issues
- Fichiers locaux : `EXECUTION-CONTINUATION2-22DEC.md`, `ARRANGE-DISTRIBUTION-22DEC.md`, `execution-continuation2-22dec/03-A1-PRODUIT-VERT-CLIENTS.md`, `bb-global-100-22dec/01-V18-PDF-FICHE.md`
