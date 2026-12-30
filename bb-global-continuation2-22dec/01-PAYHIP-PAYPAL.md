# A1 — Alternative Payhip + PayPal pour un produit numérique Bella Bay

**Date de vérification : 22 décembre 2026 (America/Toronto)**
**Périmètre respecté :** recherche sur sources officielles seulement pour les faits décisionnels; **aucun compte créé, rien publié, aucune dépense, aucun contrat accepté, aucun stock, aucune donnée bancaire/identité transmise.**
**Contexte fourni :** Samira, 0 vente confirmée, Stripe/Fourthwall bloqué sans téléphone. Ce rapport ne présume ni que son PayPal est vérifié, ni qu'elle est inscrite TPS/TVQ, ni qu'un produit est prêt à vendre.

## Verdict

### GO conditionnel — comme canal de test à 0 $ fixe, pas comme vente prête aujourd'hui

Payhip Free + PayPal est une alternative crédible à Stripe/Fourthwall **si et seulement si** Samira peut, elle seule, compléter la vérification PayPal (courriel confirmé, moyen de paiement/banque lié, identité CIP si demandée, téléphone si PayPal l'exige) et trancher la question TVQ. Aucun abonnement n'est requis pour commencer. En revanche :

- **NO-GO immédiat pour publier/vendre** tant que : (1) le compte PayPal n'est pas confirmé « fully verified » et connectable, (2) le statut TPS/TVQ de Samira n'est pas connu, (3) la politique de remboursement/conditions en français n'est pas rédigée, (4) un achat test réel n'a pas prouvé livraison + montant net + remboursement.
- Payhip **ne contourne pas** un blocage d'identité/téléphone : il déplace le KYC vers PayPal. Si le blocage « sans téléphone » s'applique aussi à PayPal, cette voie bloque au même endroit.
- Payhip ne détient pas l'argent et ne rembourse pas à la place de Samira : elle reste marchande responsable (produit, description, remboursements, litiges, TVQ le cas échéant).

## 1. Plan Free et frais — faits officiels

Source Payhip, article « Billing and Upgrading », **dernière mise à jour 4 novembre 2026**, consulté le 22 déc. 2026 :
https://help.payhip.com/article/102-payhip-pricing-plans

- Par défaut, nouveau compte = **Free Forever : 0 $/mois**, toutes les fonctionnalités, produits illimités, revenus illimités, **frais Payhip de 5 % sur toute transaction** traitée via le site Payhip.
- Plus = 29 $/mois + 2 %; Pro = 99 $/mois + 0 % Payhip. Mêmes fonctionnalités sur les trois plans; seule la commission change. **Ne pas prendre Plus/Pro** (règle no subscription; à 0 vente, Free est le seul choix rationnel).
- « Payment processors such as PayPal and Stripe will still charge their standard transaction fees » : les frais PayPal s'ajoutent sur tous les plans.
- Devise des prix de plans : l'article affiche « $ » sans préciser CAD/USD dans le texte lu — **inconnue à confirmer à l'écran d'inscription** (sans incidence sur Free à 0 $).

### Frais PayPal Canada (officiel)

Source PayPal, grille marchande Canada, **mise à jour 9 février 2026** (PDF officiel) :
https://www.paypalobjects.com/marketing/ua/pdf/CA/en/ca-en-merchant-fees-09-feb-2026.pdf

- Transaction commerciale domestique (expéditeur et receveur résidents du même marché, ici Canada) : **2,90 % + frais fixe**; frais fixe en CAD = **0,30 CAD**.
- International : **+0,80 %** si l'acheteur est aux États-Unis; **+1,00 %** autres pays (en plus du taux domestique).
- Conversion de devise, litiges/chargebacks : frais distincts prévus à la grille (à relire avant publication; ne pas chiffrer sans la ligne exacte applicable au type de transaction Payhip, qui n'est pas documentée dans les pages lues).

### Exemples nets illustratifs (calcul, pas une promesse)

Hypothèses : prix en CAD, acheteur canadien, paiement PayPal commercial domestique, avant taxes de vente et avant conversion. Payhip 5 % + PayPal 2,90 % + 0,30 CAD.

| Prix affiché | Payhip 5 % | PayPal 2,9 % + 0,30 | Net illustratif |
|---:|---:|---:|---:|
| 9,99 CAD | 0,50 | 0,59 | **8,90 CAD** |
| 19,99 CAD | 1,00 | 0,88 | **18,11 CAD** |
| 49,00 CAD | 2,45 | 1,72 | **44,83 CAD** |

Inconnues qui changent le net réel : taxe ajoutée par-dessus vs incluse dans le prix (voir §4), pays de l'acheteur (+0,8/+1 %), devise de la boutique et conversion PayPal, remboursement (voir §6), litige.

## 2. PayPal requis? Vérification

Source Payhip, « Resolve Payment Issues as a Seller », consulté le 22 déc. 2026 :
https://help.payhip.com/article/396-resolve-payment-issues-as-a-seller

- Il faut connecter **au moins un** processeur pour vendre. Stripe et PayPal sont offerts « across all supported business locations ». Donc PayPal seul suffit en principe — **Stripe n'est pas requis** si PayPal est connecté. C'est le point qui rend l'alternative utile vu le blocage Stripe/Fourthwall.
- Payhip ne traite pas les paiements directement; les restrictions/vérifications relèvent du processeur, et Payhip ne peut pas lever une restriction PayPal.

Source Payhip, « Unable to Connect PayPal », consulté le 22 déc. 2026 :
https://help.payhip.com/article/376-cant-connect-paypal

Conditions de connexion énoncées par Payhip :
1. **Compte PayPal entièrement vérifié** (« fully verified »); courriel de confirmation PayPal à compléter.
2. **Moyen de paiement lié** au PayPal : compte bancaire **ou** carte de crédit/débit, avant connexion à une plateforme externe.
3. **Canada = compte personnel accepté** pour se connecter (le Canada figure dans la liste des pays où un compte personnel peut être connecté; un compte Business n'est pas exigé par Payhip pour le Canada selon cette page). Attention : « personnel accepté pour connecter » ≠ « aucune vérification d'identité » et ≠ avis fiscal/juridique sur le type de compte approprié pour une activité commerciale.
4. Connexion préférablement depuis un ordinateur (mobile/tablette peut causer des échecs d'authentification/redirection).

Source Payhip, « Connect Your PayPal Account » :
https://help.payhip.com/article/64-connecting-your-paypal-account
- Parcours : Payhip Account → Settings → Payment Details → Connect → saisir le **courriel PayPal** (pas un lien PayPal.me) → redirection PayPal → se connecter → « Agree and Connect » → retour Payhip. Sans compte PayPal, PayPal propose d'en créer un gratuitement dans ce parcours. **Non exécuté ici.**

### Identité / KYC PayPal Canada (officiel)

Source PayPal CA, « How do I confirm my identity? (CIP) », consulté le 22 déc. 2026 :
https://www.paypal.com/ca/cshelp/article/how-do-i-confirm-my-identity-cip-help606

- Pour des raisons réglementaires, PayPal confirme les informations personnelles (nom, adresse, nationalité, numéro d'identité, date de naissance) ou d'entreprise — Customer Identification Process (CIP). D'abord via bases de données nationales; si impossible, **téléversement de documents** demandé.
- Documents possibles (combinaison selon demande) : preuve d'identité avec photo émise par un gouvernement (permis de conduire, passeport, carte de citoyenneté, carte de résident permanent, carte d'identité provinciale, certificat de naissance), preuve d'adresse (p. ex. relevé ARC, avis de cotisation), preuve financière (relevé bancaire/carte). Le même document ne peut pas servir pour deux catégories. Documents les plus récents.
- Révision : PayPal vise 48 h, parfois plus.
- Sans compléter le CIP : fonctionnalités limitées, possibilité d'être empêchée d'envoyer/recevoir des paiements. Chaque compte a son propre CIP.

**Conséquence directe :** Samira seule peut fournir ces documents/codes. Personne d'autre ne doit les demander, les recevoir ou les saisir. Prévoir aussi qu'une adresse personnelle réelle peut être exigée par PayPal même si l'adresse publique Bella Bay reste bellabay.ca — ne jamais mettre bellabay.ca comme adresse d'identité/bancaire.

## 3. Payout (versement)

Sources : Payhip « Resolve Payment Issues as a Seller » (ci-dessus) et PayPal CA « New PayPal Sellers: Payments on Hold » :
https://www.paypal.com/ca/cshelp/article/new-paypal-account-%E2%80%93-payments-on-hold-and-accessing-your-money-quicker-help848

- À l'achat, les fonds sont **crédités instantanément au processeur connecté** (ici le solde PayPal de Samira), nets des frais. Payhip ne transfère **pas** directement à la banque; aucun calendrier/minimum de payout Payhip n'est énoncé dans les pages lues, parce qu'il n'y a pas de payout Payhip.
- Retrait PayPal → banque : action de Samira dans PayPal, selon les règles/délais PayPal en vigueur (délai exact de retrait standard non confirmé dans les pages officielles lues le 22 déc. — **inconnue**, à vérifier dans son compte).
- **Retenue nouveau vendeur :** PayPal retient les premiers paiements d'un nouveau vendeur (ou après une longue pause) **jusqu'à 21 jours**, le temps de couvrir d'éventuelles plaintes. Révision mensuelle; limite mensuelle de libération possible ensuite, au-delà de laquelle les paiements retournent en retenue jusqu'à 21 jours.
- Conditions énoncées pour la limite de libération : compte bancaire ou carte actif et confirmé; **cellulaire comme téléphone principal, actif et confirmé**; plus, selon PayPal, nombre de ventes/montant/période sans litige à atteindre. ← Point critique vu le contexte « sans téléphone » : même si la connexion Payhip réussit, l'accès rapide à l'argent peut exiger un cellulaire confirmé.
- Pour un produit intangible/numérique, PayPal indique que marquer la commande « Completed » peut libérer la retenue 7 jours après confirmation (page d'aide PayPal sur les paiements non disponibles immédiatement; à revalider dans le compte, car l'intégration Payhip peut marquer le statut automatiquement ou non — **inconnue**).

Donc : « payée instantanément » = solde PayPal, **pas** argent disponible à la banque le jour même, surtout au démarrage.

## 4. Taxes TPS/TVH, TVP et TVQ — le point décisif au Québec

Source Payhip, « Canada Sales Tax », **dernière mise à jour 11 décembre 2026**, consulté le 22 déc. 2026 :
https://help.payhip.com/article/393-canada-sales-tax?fp_ref=filip-4cfb9a

- **Depuis le 1er juillet 2026**, Payhip dit gérer la taxe de vente au Canada pour le vendeur : responsable de percevoir et payer **TPS/TVH (GST/HST) et TVP (PST)**, à titre d'« opérateur de plateforme numérique » au Canada.
- **Exception Québec : la TVQ (QST) reste à Samira** — « you will still need to report, collect and remit QST yourself if you are obliged to ». Payhip ne règle donc **pas** la TVQ.
- Choix dans Tax Settings : taxe **ajoutée par-dessus** le prix ou **incluse** dans le prix. Ce choix change le net et l'affichage; à décider avant publication (recommandation de prudence : ajoutée par-dessus, pour ne pas absorber la taxe dans un petit prix — décision Samira).
- Si déjà inscrite TPS/TVH : formulaire dans Tax Settings (« Edit GST/HST Settings ») pour transférer la responsabilité de perception/déclaration/remise TPS/TVH à Payhip. Ne pas signer sans connaître son statut.
- Frais Payhip pour cette gestion fiscale canadienne : **non énoncés** sur la page Canada lue — inconnue; ne pas affirmer « gratuit » pour le Canada sur la base d'autres pages.

### Seuil petit fournisseur (officiel Québec)

Source Revenu Québec, « Particularités concernant le petit fournisseur », consulté le 22 déc. 2026 :
https://www.revenuquebec.ca/fr/entreprises/taxes/tpstvh-et-tvq/inscription-aux-fichiers-de-la-tps-et-de-la-tvq/petit-fournisseur/

- Petit fournisseur si le total des fournitures taxables mondiales (elle + associés) **n'excède pas 30 000 $** dans un trimestre civil donné ni sur les quatre trimestres civils précédents (hors taxes, services financiers, immobilisations).
- Petit fournisseur : **pas d'obligation de s'inscrire** aux fichiers TPS/TVH et TVQ ni de percevoir ces taxes (sauf situations particulières énumérées, p. ex. taxi, certains produits — un produit numérique beauté/formation n'y figure pas dans l'extrait lu, mais la qualification exacte du produit reste à confirmer).
- Inscription volontaire possible; au Québec, inscription TVQ ⇒ aussi TPS/TVH, minimum un an, perception/remise obligatoires ensuite.
- Dépassement du seuil : perte du statut (immédiate si dépassement en un seul trimestre), inscription et perception requises.

**Application prudente (pas un avis fiscal) :** à 0 vente, Samira est vraisemblablement sous le seuil **pour cette activité**, mais le seuil compte **toutes** ses fournitures taxables mondiales et celles d'associés, toutes activités confondues — inconnu ici. Et même petit fournisseur non inscrit, il faut vérifier comment Payhip affichera/percevra TPS/TVH/TVP sur une vente québécoise/canadienne et si la TVQ doit apparaître ou non sur la facture. **Question à trancher avant la première vente, idéalement par écrit (Revenu Québec ou comptable) :** statut d'inscription actuel de Samira + traitement TVQ d'une vente numérique via Payhip à un acheteur au Québec.

Taux à titre de repère seulement (à revalider) : TPS 5 %, TVQ 9,975 %. Ne pas coder ces taux dans une fiche sans confirmation du traitement Payhip.

## 5. Livraison numérique

- Payhip est conçu pour les téléchargements numériques, cours, memberships, coaching et produits physiques (pages officielles de plans/aide lues). Pour un fichier numérique, la livraison attendue est l'accès/téléchargement après paiement confirmé, avec reçu courriel à l'acheteur.
- **Preuve manquante :** aucune page officielle lue le 22 déc. ne documente ici, de façon citable, les limites exactes (taille de fichier, nombre de téléchargements, expiration du lien, PDF stamping, hébergement vidéo/cours) pour le produit précis envisagé. **Inconnues à vérifier dans le compte (sans publier) ou auprès du support Payhip :** format/taille max, tentatives de téléchargement, réémission de lien, protection anti-partage, langue de la boutique/checkout (français?), devise CAD affichable, domaine personnalisé sur Free.
- Règle de sécurité produit : ne publier qu'avec le fichier final attaché et testé; un produit payé sans fichier livrable = remboursement/litige presque assuré. Le test d'achat réel (voir checklist) est la seule preuve de livraison.
- Si paiement en attente/retenu côté processeur, l'accès acheteur peut être différé jusqu'à confirmation — à vérifier lors du test, car cela affecte la promesse « accès immédiat » à ne pas écrire avant preuve.

## 6. Remboursement et litiges

Sources Payhip :
- « How Do I Refund a Transaction? », **dernière mise à jour 10 avril 2024** : https://help.payhip.com/article/147-how-do-i-refund-a-transaction
- « How to Contact the Seller », mise à jour 17 mars 2026 : https://help.payhip.com/article/120-how-to-contact-the-seller
- « Protect Yourself Against Chargebacks » : https://help.payhip.com/article/287-protect-yourself-against-chargebacks

Faits :
- **Payhip ne rembourse pas directement** : l'argent va directement au vendeur; la demande se fait auprès de Samira.
- Remboursement PayPal : Samira se connecte à **son** PayPal → Activity → All Transactions → transaction → Refund (total ou partiel). Le remboursement se reflète ensuite dans Payhip.
- **Inconnues financières :** les pages lues ne disent pas si le 5 % Payhip est retourné lors d'un remboursement, ni le traitement exact des frais PayPal d'origine et des taxes perçues par Payhip lors d'un remboursement. À demander par écrit à Payhip/PayPal avant de promettre une politique; budgéter prudemment comme si les frais n'étaient pas récupérés.
- Payhip recommande d'ajouter **sa propre** politique de remboursement + conditions, avec case d'acceptation au checkout, pour se protéger des chargebacks; Payhip ne fournit pas de modèle. Donc Bella Bay doit rédiger la sienne (en français d'abord pour le Québec).
- Litige PayPal/chargeback : Samira répond elle-même dans PayPal avec preuves (description, acceptation des conditions, journal de téléchargement). Frais de litige possibles selon grille PayPal — montant exact applicable non confirmé ici.

### Cadre Québec (officiel, résumé non juridique)

Source Office de la protection du consommateur :
https://www.opc.gouv.qc.ca/en/consumer/topic/purchase/online-purchase/tip-sheet
et https://www.opc.gouv.qc.ca/en/consumer/topic/purchase/online-purchase/cancelling

- La loi n'oblige pas en général à rembourser un simple changement d'idée; le commerçant fixe sa politique mais **doit la respecter**.
- Obligations si produit défectueux/non conforme/dangereux : réparer, échanger ou rembourser.
- Vente à distance : informations obligatoires avant achat, copie du contrat, droits d'annulation dans des cas précis (non-livraison, informations manquantes, etc.), remboursement dans les délais prévus si annulation valide. Une politique « aucun remboursement, vente finale » ne peut pas écarter ces droits.
- Conséquence : ne jamais copier une politique « all sales final » d'une autre boutique Payhip; rédiger une politique Bella Bay conforme, claire, en français, indiquant prix total/taxes, livraison numérique, conditions d'annulation/remboursement, contact.

## 7. Inconnues / non prouvé (à ne pas présenter comme fait)

1. Statut réel du PayPal de Samira : existe-t-il, personnel ou Business, courriel confirmé, banque/carte liée, CIP complété, restrictions, téléphone confirmé?
2. Le blocage « sans téléphone » touche-t-il PayPal (création, 2FA, confirmation cellulaire, limite de libération)?
3. Statut TPS/TVQ de Samira (inscrite ou petit fournisseur, toutes activités), et traitement TVQ exact d'une vente Payhip à un acheteur québécois; frais éventuels de Payhip pour la gestion TPS/TVH/TVP au Canada.
4. Devise de boutique CAD possible sur Free, affichage français du checkout/reçus, domaine personnalisé, limites fichier/téléchargement, PDF stamping.
5. Remboursement : retour ou non du 5 % Payhip et des frais PayPal/taxes; délai de retrait PayPal → banque au Canada; frais de litige exacts.
6. Produit numérique précis : droits/contenu final, prix, promesse, conformité (aucune allégation de diplôme reconnu, de revenu ou de résultat).
7. Conditions d'utilisation Payhip complètes pour vendeurs (produits interdits, fermeture de compte, propriété des données clients, export) : non lues intégralement ici; à lire par Samira avant acceptation — **aucun contrat ne doit être accepté par un agent à sa place.**

## 8. Checklist exacte — Samira seule (identité, banque, codes)

> Ne transmettre à personne : mot de passe, code SMS/courriel, numéro de carte/banque complet, NAS, photos de pièces d'identité. Un agent peut guider à l'écran, mais Samira tape et valide elle-même chaque étape sensible.

**Étape 0 — Décisions avant tout compte**
- [ ] Confirmer le produit numérique unique de test (fichier final, droits, prix CAD, description sans promesse interdite).
- [ ] Confirmer par écrit son statut TPS/TVQ (inscrite? numéros? petit fournisseur toutes activités?) et le traitement TVQ; décider taxe ajoutée vs incluse.
- [ ] Approuver le texte français : description, politique de remboursement, conditions, contact, mention livraison numérique.

**Étape 1 — PayPal (Samira seule, ordinateur de préférence)**
- [ ] Se connecter à son PayPal existant ou décider d'en créer un (personnel accepté au Canada pour Payhip; Business = son choix éclairé, pas une exigence Payhip lue).
- [ ] Confirmer le courriel PayPal (lien reçu dans sa boîte).
- [ ] Lier et confirmer banque **ou** carte à son nom; saisir elle-même les codes/dépôts de confirmation si demandés.
- [ ] Compléter le CIP si demandé : téléverser elle-même pièce d'identité/preuve d'adresse/preuve financière demandées; attendre la révision (visée 48 h, parfois plus).
- [ ] Confirmer le cellulaire si PayPal le demande (2FA / limite de libération); noter si c'est le point de blocage.
- [ ] Vérifier : aucune restriction/limitation ouverte dans le Resolution Center; solde/devise CAD; retrait vers banque testable.

**Étape 2 — Payhip (création par Samira, seulement après GO explicite)**
- [ ] Créer le compte Payhip avec le courriel Bella Bay qu'elle contrôle; mot de passe unique + 2FA si offert, codes gardés par elle.
- [ ] Rester sur **Free Forever**; refuser tout upgrade Plus/Pro et tout essai payant.
- [ ] Lire et accepter elle-même les conditions Payhip (contrat = sa signature).
- [ ] Account → Settings → Payment Details → connecter PayPal avec le **courriel PayPal**; valider « Agree and Connect » dans PayPal elle-même.
- [ ] Régler pays d'activité = Canada, devise, Tax Settings (TPS/TVH selon statut; TVQ selon décision écrite; taxe ajoutée/incluse).
- [ ] Créer le produit en **brouillon/non publié** : fichier attaché, prix, description FR, politique/conditions liées, case d'acceptation checkout.

**Étape 3 — Preuve avant annonce publique**
- [ ] Achat test réel (montant minimal convenu, payeur distinct si les règles l'exigent; ne pas se payer soi-même si interdit par PayPal/Payhip — vérifier avant) : noter prix, taxes affichées, frais Payhip, frais PayPal, net au solde, retenue éventuelle et sa durée, courriel/reçu, lien de téléchargement, fichier ouvert.
- [ ] Test remboursement de cette transaction test dans PayPal : noter montant retourné, frais récupérés ou perdus, taxes, délai.
- [ ] Test retrait solde PayPal → banque (si solde libéré) : noter délai et frais réels.
- [ ] Seulement après ces preuves : publier, relier depuis bellabay.ca, annoncer. Sans preuve, dire « en préparation », jamais « en vente ».

**Arrêt immédiat si :** PayPal exige un téléphone/documents que Samira ne peut pas fournir, TVQ non tranchée, frais/taxes affichés différents des exemples, fichier non livré au test, ou demande d'abonnement/paiement pour « débloquer ».

## 9. Conclusion opérationnelle

Payhip Free + PayPal est la meilleure alternative **à tester** parmi les options sans abonnement : 0 $ fixe, 5 % Payhip + 2,90 % + 0,30 CAD PayPal (domestique), TPS/TVH/TVP gérées par Payhip depuis le 1er juillet 2026, mais **TVQ, identité PayPal, remboursements et litiges restent à Samira**, avec retenue possible jusqu'à 21 jours au démarrage. Le prochain pas n'est pas de publier : c'est la checklist Samira seule, puis un achat test documenté. Tant que ces preuves n'existent pas, statut honnête : **0 vente, canal non prouvé, GO conditionnel seulement.**
