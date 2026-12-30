# A1 — Encaissement sans téléphone + premier produit vert 15/15
## Bella Bay / BB Global — continuation du 22 décembre 2026

**Statut de ce document : analyse et plan seulement.** Aucun compte n’a été ouvert ou modifié, aucun support n’a été contacté, aucun produit n’a été publié, aucun paiement, échantillon, abonnement, contrat, stock ou engagement bancaire n’a été fait.

## 1. Vérité de départ — à ne pas embellir

- **0 produit vert 15/15.**
- **0 $ de ventes et 0 $ de commissions reçues.**
- **0 paiement testé de bout en bout.**
- Fourthwall : plan **Free**, mention transmise **« No charges »**, produits **cachés**.
- Versements Fourthwall/Stripe : **« Setup in progress »**, donc **non actifs**.
- Samira n’a pas présentement le téléphone requis pour recevoir/entrer le code.
- Une session Google sur le **mauvais compte** n’a pas accès à la boutique.
- Le bon compte transmis est **bellabay.coiffure@gmail.com**, accessible sur Android.
- Produits cachés transmis :
  - affiche **18×24 : 34,99 USD**, livraison Canada **6,35 USD**, net estimé **20,08 USD**;
  - tasse : **14,99 USD**;
  - tote : **27,99 USD**.

Conséquence : l’affiche est le **candidat n° 1**, pas encore un produit vert. La tasse et le tote restent cachés tant que leur net réel par variante n’est pas relu et corrigé.

---

## 2. Conclusion exécutive

### Décision recommandée

1. **Voie principale pour l’affiche : terminer Fourthwall → Stripe Connect Canada.**  
   C’est la seule voie qui conserve ensemble l’impression à la demande, l’expédition, le support acheteur, le rôle de marchand officiel pour les taxes de vente et l’absence de stock. Au Canada, Fourthwall n’offre **pas** PayPal ni bill.com comme méthode de versement : le tableau officiel indique **Canada : Stripe ✓, PayPal —, bill.com —**. PayPal ne peut donc pas débloquer les versements de cette boutique Fourthwall.

2. **Voie parallèle temporaire, seulement pour un produit numérique ou un service livrable par Bella Bay : PayPal direct ou Payhip + PayPal**, si le compte PayPal existant est déjà vérifié et accessible sans code téléphonique. Cette voie ne remplace pas Fourthwall pour l’affiche physique, car Payhip/Ko-fi/Gumroad ne fabriquent ni n’expédient l’affiche.

3. **Ne pas ouvrir un doublon** Fourthwall, Stripe, PayPal ou Google pour contourner le code. Un doublon crée un risque de boutique orpheline, de mauvais pays/devise, de vérification refusée et de solde coincé.

4. **Authenticator/passkey règle la connexion, pas nécessairement la vérification téléphonique Stripe Connect.** Il faut distinguer quatre blocages différents avant d’agir :
   - connexion Google;
   - connexion Fourthwall/2FA;
   - connexion Stripe/2FA;
   - onboarding Stripe Connect : identité, téléphone, taxes et banque.

5. **Aucun test de paiement sans autorisation écrite précise de Samira** indiquant le canal, le produit, le montant maximal total, qui paie, si l’article est conservé comme échantillon ou remboursé, et la date. Un achat de sa propre affiche n’est pas un « test gratuit » : c’est une vraie commande d’impression, avec production, livraison et taxes possibles, et le changement d’idée n’est pas un motif de retour documenté.

---

## 3. Le point technique central : « sans téléphone » ne veut pas dire la même chose partout

| Blocage possible | Ce que l’authenticator/passkey peut faire | Ce qui reste possiblement requis | Action sûre |
|---|---|---|---|
| Google demande une confirmation | Un appareil Android déjà connecté au bon compte peut approuver ou servir à ajouter une passkey, selon l’écran exact | Mot de passe et récupération du compte par Samira | Utiliser uniquement le bon compte `bellabay.coiffure@gmail.com`; ne jamais transmettre un code à Lia |
| Fourthwall 2FA | Fourthwall accepte passkeys et applications d’authentification TOTP | Accès initial au compte; deuxième méthode de secours | Une fois connectée : Account settings → Security → ajouter passkey **et** authenticator |
| Stripe Dashboard 2FA | Stripe accepte authenticator, passkey, clé de sécurité, Windows Hello/Touch ID selon l’appareil; code de secours unique | Accès initial; sauvegarde du code de secours hors ligne | Ajouter deux méthodes; ne pas dépendre seulement du SMS |
| Stripe Connect via Fourthwall | L’authenticator ne remplace pas automatiquement la vérification du numéro demandée pendant l’onboarding | Nom légal, date de naissance, adresse de domicile privée, pièce d’identité possible, courriel, téléphone par SMS/appel possible, banque canadienne | Terminer dans le navigateur comme propriétaire; si aucun téléphone n’est disponible, demander au support une voie de vérification alternative ou attendre d’avoir son propre numéro |
| PayPal 2FA | PayPal permet l’authenticator via navigateur | Vérification d’identité/banque et contrôles de risque peuvent encore demander téléphone ou documents | Configurer l’authenticator dès qu’une session légitime est ouverte; garder le numéro du compte à jour |

### Ce qu’il ne faut pas faire

- Ne pas utiliser le numéro de Lia, d’une proche, d’un employé ou d’un service de numéro virtuel.
- Ne pas demander à Samira d’envoyer un code SMS, un mot de passe, une pièce d’identité ou des coordonnées bancaires dans le clavardage.
- Ne pas créer une deuxième boutique dans le mauvais compte Google.
- Ne pas choisir un autre pays Stripe pour éviter une exigence : Fourthwall indique qu’un mauvais pays peut exiger l’archivage du compte Stripe par le support et un recommencement.
- Ne pas confondre l’adresse KYC privée demandée par Stripe avec l’adresse publique de Bella Bay. L’adresse publique demeure **bellabay.ca**; l’adresse de domicile, si Stripe la demande, reste une donnée privée de vérification et ne doit pas être publiée.

---

## 4. Comparaison des options d’encaissement

Les frais ci-dessous sont les tarifs publics relevés le 22 décembre 2026. Ils doivent être relus dans le compte avant publication, car le pays de la carte, la devise, les taxes et le type de transaction changent le net.

### 4.1 Tableau décisionnel

| Option | Adaptée à quoi | Coût public | Versement | Sans téléphone? | Risques / limites | Verdict A1 |
|---|---|---:|---|---|---|---|
| **Fourthwall Free + Stripe Connect Canada** | Affiche/tasse/tote en impression à la demande, sans stock | Aucun abonnement Free transmis; coût produit déduit; traitement carte estimé autour de 2,9 % + 0,30 USD, surcharge internationale possible selon carte | Mensuel, minimum **25** dans la devise du solde; tentative dans les premiers jours du mois suivant, jusqu’à 7 jours ouvrables après la fin du mois, puis délai bancaire | Connexion oui avec passkey/authenticator; onboarding peut exiger SMS/appel | KYC/banque par Samira; une seule affiche à ~20,08 USD net ne franchit pas le seuil de 25; conversion USD→CAD possible | **Voie principale** |
| **PayPal direct : lien, facture ou checkout bellabay.ca** | Produit numérique, consultation, service, produit expédié par Bella Bay | Canada, transaction commerciale domestique : **2,90 % + 0,30 CAD**; +0,80 % acheteur US, +1,00 % autre pays; conversion de devise coûteuse | Solde PayPal, retrait bancaire selon compte; retenues possibles pour nouveau vendeur/risque | Authenticator possible après connexion; vérifications de risque possibles | Ne fabrique/expédie rien; litiges et retenues; taxes à gérer; ne débloque pas Fourthwall Canada | **Plan B numérique seulement** |
| **Payhip Free + PayPal** | Téléchargement, cours, manuel numérique; physique seulement si Bella Bay expédie | **5 % Payhip + frais PayPal**; aucun abonnement sur Free | Directement au compte PayPal au moment de la vente, sous réserve des retenues PayPal | Oui si PayPal déjà accessible/vérifié; authenticator PayPal recommandé | Payhip ne fait pas la production; TVQ du Québec signalée comme exception à vérifier; fiche et support à Bella Bay | **Meilleur plan B structuré** |
| **Payhip Free + Stripe direct** | Numérique et physique auto-expédié | **5 % + environ 2,9 % + 0,30** selon pays/devise | Compte Stripe de Samira, calendrier Stripe | Même enjeu KYC/téléphone que Stripe | Ne règle pas le blocage actuel; taxes partiellement gérées, TVQ à confirmer | Plus tard, après Stripe actif |
| **Ko-fi Shop + PayPal** | Numérique ou physique auto-expédié | **5 % boutique + frais PayPal**; Gold payant à écarter pour l’instant | Directement PayPal/Stripe | Oui si PayPal accessible | Pas marchand officiel pour les taxes; pas de production; audience à amener | Possible, mais Payhip est plus complet |
| **Gumroad** | Numérique surtout; marchand officiel | **10 % + 0,50 USD + traitement environ 2,9 % + 0,30**; Discover 30 % | Minimum **100 USD**, retenue d’au moins 7 jours, versement bancaire Canada possible | Compte et identité/banque requis; pas de solution magique sans vérification | Frais élevés; seuil de 100 USD; inadapté comme moteur de l’affiche POD | À écarter pour le premier produit |
| **Square Online / lien de paiement Canada** | Service, numérique ou physique auto-expédié | En ligne **2,8 % + 0,30 CAD**; +1,5 % carte émise hors Canada; plan Free sans mensuel | Dépôt bancaire selon Square | Compte, identité et banque requis; contrôles possibles | Taxes, livraison, support et conformité à Bella Bay; pas de POD intégré dans ce plan | Alternative propre plus tard, pas le déblocage immédiat |
| **Stripe Payment Links direct** | Numérique/service/physique auto-expédié | Canada domestique **2,9 % + 0,30 CAD**, suppléments international/conversion possibles | Premier versement souvent 7–14 jours, puis environ 3 jours ouvrables au Canada | Authenticator pour connexion; KYC/téléphone/banque pour activer | Même blocage que Fourthwall, sans production ni marchand officiel | Ne pas dupliquer maintenant |
| **Interac e-Transfer** | Vente manuelle Canada seulement | Selon banque; aucun tarif universel | Compte bancaire | Courriel/téléphone du destinataire et sécurité bancaire | Manuel, fraude/usurpation, pas de checkout, pas adapté international, preuves et remboursements à gérer | **Non recommandé en boutique publique** |
| **Lemon Squeezy** | Numérique seulement | Historiquement 5 % + 0,50 USD + suppléments | Banque/PayPal | Non pertinent | Nouvelles inscriptions arrêtées le 16 nov. 2026 selon les sources relevées; produits physiques interdits | **Exclu** |

### 4.2 Exemple chiffré — produit numérique de 20,00 CAD, acheteur canadien, avant taxes

| Canal | Frais estimés | Net avant taxes/impôt sur le revenu |
|---|---:|---:|
| PayPal direct | 0,58 + 0,30 = **0,88 CAD** | **19,12 CAD** |
| Square en ligne | 0,56 + 0,30 = **0,86 CAD** | **19,14 CAD** |
| Payhip Free + PayPal | 1,00 + 0,88 = **1,88 CAD** | **18,12 CAD** |
| Ko-fi + PayPal | 1,00 + 0,88 = **1,88 CAD** | **18,12 CAD** |
| Gumroad, ordre de grandeur USD | 10 % + 0,50 + 2,9 % + 0,30 | Beaucoup plus coûteux et seuil de versement de 100 USD |

Lecture : PayPal direct est le moins cher, mais Payhip apporte livraison numérique, fiche, codes et une partie de la gestion fiscale. Pour un premier produit numérique, le surcoût de 5 % peut être justifié si la livraison et les taxes sont réellement configurées. Pour l’affiche physique, ni l’un ni l’autre ne remplace Fourthwall.

### 4.3 Taxes : ne pas mélanger les canaux

- **Fourthwall** se présente comme **marchand officiel** pour les produits vendus dans sa boutique : il calcule, perçoit et remet les taxes de vente/TVA applicables. Samira demeure responsable de déclarer ses versements comme revenu. Les droits de douane ne sont pas automatiquement réglés partout : le checkout doit être lu pour le Canada et les États-Unis, ligne par ligne, avant publication.
- **Payhip** annonce la prise en charge de plusieurs taxes, dont TPS/TVH/TVP canadiennes, mais les sources relevées signalent la **TVQ du Québec comme exception**. Avant de vendre à une cliente québécoise via Payhip, il faut confirmer dans le compte et, au besoin, avec Revenu Québec ou un comptable, qui perçoit et remet la TVQ selon le statut d’inscription de Samira.
- **PayPal, Square, Ko-fi et Stripe direct** ne transforment pas Bella Bay en marchand officiel : la responsabilité fiscale reste à configurer selon le produit, la destination et le seuil d’inscription. Le seuil général de petit fournisseur de 30 000 $ ne doit pas être utilisé comme excuse pour ne pas documenter la décision.
- Aucune de ces plateformes ne dispense de déclarer le revenu.

---

## 5. Affiche 18×24 — économie et risques

### 5.1 Calcul transmis et contrôle

- Prix : **34,99 USD**
- Livraison Canada payée par la cliente : **6,35 USD**
- Total avant taxes/droits éventuels : **41,34 USD**
- Net estimé transmis : **20,08 USD**
- Profit avant traitement rapporté dans les fichiers Bella Bay : **21,99 USD**, ce qui implique un coût de base d’environ **13,00 USD** et un traitement implicite d’environ **1,91 USD**.

Contrôle de sensibilité :

- À 2,9 % + 0,30 USD sur 41,34 USD : traitement ≈ **1,50 USD**, net ≈ **20,49 USD**.
- Avec une surcharge internationale de 1 % : traitement ≈ **1,91 USD**, net ≈ **20,08 USD**.
- Avec une surcharge de 1,5 % : traitement ≈ **2,12 USD**, net ≈ **19,87 USD**.

Donc **20,08 USD est plausible comme estimation**, mais il doit être relu dans le bon compte avec l’option des frais de traitement estimés, pour une adresse canadienne et une adresse américaine. Il ne faut pas le présenter comme garanti.

### 5.2 Le seuil de versement change la lecture du « premier produit »

Le minimum Fourthwall est **25**. Une seule affiche à environ 20,08 USD de profit estimé laisse le solde **sous le seuil** : l’argent reste reporté au mois suivant jusqu’à atteindre 25. Ce n’est pas une perte, mais ce n’est pas encore un versement bancaire prouvé.

Pour prouver le versement, il faudra soit :

- au moins deux ventes rentables cumulées;
- ou une vente plus profitable;
- ou accepter que la preuve bancaire arrive plus tard.

Il ne faut pas gonfler artificiellement le prix ni faire un achat de complaisance seulement pour franchir le seuil.

### 5.3 Tasse et tote : rester cachés

- **Tasse 14,99 USD** : les profits avant traitement rapportés selon taille sont trop faibles pour le grand format et le prix unique écrase la marge. À différencier par taille et à relever après lecture des coûts.
- **Tote 27,99 USD** : profit avant traitement rapporté d’environ 9,68 USD; après traitement, il passe vraisemblablement sous le repère interne de 10 USD. À relire et repricer avant affichage.
- **Affiche 12×16** : ne pas l’activer automatiquement avec le 18×24. Chaque variante doit passer son propre calcul.

### 5.4 Qualité du fichier

Les fichiers Bella Bay indiquent une affiche préparée en **5400×7200 px, 300 DPI**, à partir d’une source 1280×1920 agrandie par logiciel, avec texte lisible en aperçu et mention « Good / 300 DPI » rapportée dans l’éditeur. Limite honnête : l’agrandissement ne crée pas le détail natif. Avant le vert complet, il faut :

1. relire l’avertissement qualité dans le bon compte;
2. vérifier le recadrage, les marges de sécurité et l’absence de texte coupé;
3. documenter que le design est original ou que Bella Bay détient les droits d’utilisation commerciale;
4. décider si un échantillon physique autorisé est exigé avant promotion large. Sans échantillon, on peut vendre prudemment si l’éditeur ne signale pas de défaut, mais on ne doit pas annoncer une qualité « premium prouvée » non inspectée.

---

## 6. Grille « produit vert 15/15 » proposée pour l’affiche

Un critère vaut **1 seulement avec preuve lisible** : capture ou lecture dans le bon compte, lien public, reçu, commande, versement ou document daté. Une intention, un brouillon ou un produit caché vaut 0 pour le critère concerné.

| # | Critère | Preuve exigée | État au 22 déc. | Point |
|---:|---|---|---|---:|
| 1 | Bon compte et rôle propriétaire | Session dans le bon compte Bella Bay, rôle owner/super admin confirmé | Mauvais compte Google signalé; bon compte Android à utiliser | 0 |
| 2 | Droits du design | Design original ou licence commerciale documentée | À documenter formellement | 0 |
| 3 | Fichier d’impression | 18×24, 300 DPI, recadrage et marges vérifiés dans l’éditeur | 5400×7200 px et aperçu rapportés; à relire dans le bon compte | 1* |
| 4 | Variante et prix exacts | Une seule variante 18×24 à 34,99 USD, autres variantes cachées ou validées | Prix transmis, produit caché | 1* |
| 5 | Coût de base lu | Coût par variante lu dans le bon compte | Environ 13,00 USD déduit, pas relu ici | 0 |
| 6 | Marge nette suffisante | Net estimé ≥ 10 USD et ≥ 20 % du prix après traitement réaliste | ~20,08 USD transmis; à confirmer CA/US | 1* |
| 7 | Livraison et délais | Livraison Canada 6,35 USD, US et délais relus par destination | Canada transmis; US/délai à relire dans le bon compte | 1* |
| 8 | Taxes et douanes au checkout | Checkout Canada et US lu jusqu’avant paiement : taxes, droits, total | Non prouvé | 0 |
| 9 | Retours et défauts | Politique défaut/dommage, délai, photos, remplacement/remboursement affichée | Règle rapportée : défaut/dommage sous 30 jours avec photos; à afficher | 1* |
| 10 | Fiche exacte FR/EN et devise | Titre, dimensions, matière, cadre non inclus si applicable, production, livraison, CAD en affichage si activé | Non prouvée publiquement | 0 |
| 11 | Encaissement/versement actif | Stripe Connect Canada terminé, aucun « Setup in progress », banque connectée par Samira | **Setup in progress** | 0 |
| 12 | Lien public et intégration | Produit visible, URL publique testée, lien depuis bellabay.ca sans surpromesse | Produit caché | 0 |
| 13 | Paiement/commande test autorisé | Commande réelle autorisée ou première commande cliente, confirmation et suivi reçus | Aucun paiement testé | 0 |
| 14 | Remboursement, litige et seuil compris | Procédure support/remboursement; seuil de 25 et calendrier mensuel documentés | Documenté ici, pas encore éprouvé | 0 |
| 15 | Comptabilité et flux propres | Revenu à déclarer, registre de vente, image/lien de flux réels, aucune annonce de vente avant preuve | Non fait | 0 |

**Score strict actuel : 5/15**, avec des points marqués * fondés sur les faits transmis et les fichiers Bella Bay, à relire dans le bon compte. Si la relecture contredit un fait transmis, le score baisse. L’affiche ne doit pas être appelée « verte », « prête à vendre » ou « en vente » avant 15/15.

### Définition de « vert » en deux temps

- **Vert vendable** : critères 1 à 12 et 14–15 préparés, produit visible et checkout vérifié jusqu’au bouton de paiement. Cela permet d’ouvrir prudemment.
- **Vert prouvé 15/15** : critère 13 aussi satisfait par une commande réelle autorisée ou cliente, confirmation reçue, production/suivi visibles et procédure de support connue. Le versement bancaire peut rester en attente du seuil de 25 et du calendrier mensuel; il doit alors être dit « vente prouvée, versement en attente », pas « argent reçu ».

---

## 7. Plan d’exécution exact — Samira vs Lia

### Étape 0 — Identifier l’écran exact, sans partager de secret

**Samira**
- Dire seulement le titre de l’écran et le texte du blocage, par exemple : « Google demande… », « Fourthwall demande… », « Stripe demande un numéro… ».
- Ne pas envoyer code, mot de passe, pièce d’identité ou coordonnées bancaires.

**Lia**
- Classer le blocage dans l’une des quatre catégories du §3.
- Donner la séquence correspondante, une action à la fois.

### Étape 1 — Rentrer dans le bon compte

**Samira**
1. Sur Android, vérifier que le compte actif est bien `bellabay.coiffure@gmail.com`.
2. Ouvrir Fourthwall dans le navigateur, pas seulement l’application, car la configuration des versements se fait dans le tableau de bord Web.
3. Confirmer que la boutique affichée est la bonne et que son rôle permet **Settings → Billing and payouts**.
4. Si Google demande une confirmation, l’approuver seulement si elle vient de sa propre tentative de connexion.

**Lia**
- Préparer la liste de contrôle de lecture : nom de boutique, rôle, plan Free, produits cachés, prix, coûts, livraison, taxes.
- Ne pas demander les identifiants et ne pas se connecter à sa place avec ses secrets.

**Preuve de fin d’étape** : Samira confirme le nom de la boutique et voit « Billing and payouts ». Aucun produit n’est encore affiché.

### Étape 2 — Sécuriser la connexion pour ne plus dépendre d’un SMS

**Samira, une fois connectée**
1. Fourthwall : initiales → nom → **Account settings → Security**.
2. Ajouter une **passkey** si l’appareil le propose.
3. Ajouter aussi une **application d’authentification** et conserver le moyen de récupération selon les instructions de la plateforme.
4. Google : ajouter passkey/authenticator et codes de secours du bon compte; conserver les codes hors ligne.
5. PayPal, si utilisé : navigateur → **Settings → Security → 2-step verification → authenticator app**.
6. Stripe, si un tableau de bord Stripe est accessible : **Personal details → Two-step authentication → Add authentication method**; ajouter authenticator et, si possible, passkey/clé; écrire le code de secours unique et le ranger hors ligne.

**Lia**
- Fournir les chemins de menu et vérifier verbalement que deux méthodes existent.
- Ne jamais recevoir ni conserver les codes de secours.

**Risque à éviter** : une seule méthode sur un seul téléphone. La perte de l’appareil recrée le blocage.

### Étape 3 — Terminer Stripe Connect Canada

**Samira seulement**
1. Fourthwall navigateur → **Settings → Billing and payouts → Set up your payouts**.
2. Choisir **Canada** dès le début si elle vit et banque au Canada.
3. Entrer elle-même, directement dans Stripe : identité légale, date de naissance, adresse de domicile privée, pièce d’identité si demandée, courriel, téléphone si demandé, banque canadienne.
4. Confirmer le courriel Stripe.
5. Revenir dans Fourthwall et vérifier que « Setup in progress » a disparu ou noter le message exact restant.

**Lia**
- Rester sur la séquence et les messages d’erreur non sensibles.
- Ne pas voir, recevoir ou transcrire les données KYC/bancaires.

**Si le téléphone bloque encore**
- Essayer uniquement les options offertes à Samira pour **son propre numéro** : SMS ou appel vocal si proposé.
- Vérifier format international, délai avant renvoi et que le numéro est bien celui de Samira.
- Si elle n’a pas accès à ce téléphone, arrêter proprement et passer à l’étape 4. Ne pas improviser un numéro.

### Étape 4 — Support, seulement avec autorisation de Samira

Aucun contact n’est autorisé par le présent document. Si Samira autorise l’envoi, le message doit partir du courriel associé à la boutique ou inclure l’URL de la boutique, sans pièce d’identité ni coordonnées bancaires dans le premier courriel.

**Texte prêt à autoriser — Fourthwall/Stripe**

> Bonjour, je suis la propriétaire de la boutique Bella Bay. Dans Settings → Billing and payouts, mes versements Stripe Connect Canada restent à « Setup in progress ». Je n’ai présentement pas accès au téléphone pour recevoir le code de vérification. Pouvez-vous me dire quelle voie officielle de vérification alternative est disponible, ou comment reprendre la configuration avec une passkey/application d’authentification sans créer un deuxième compte? Le pays de résidence et de banque est le Canada. Merci de ne pas archiver ni réinitialiser le compte sans ma confirmation écrite.

**Questions précises à poser**
1. Le blocage est-il la connexion Fourthwall, la 2FA Stripe ou la vérification téléphonique Stripe Connect?
2. Une vérification par document/courriel/appel est-elle possible?
3. Le compte Stripe commencé est-il bien au Canada et rattaché à la bonne boutique?
4. Faut-il archiver un compte commencé dans le mauvais pays/compte avant de recommencer?
5. La boutique peut-elle vendre avant la fin des versements, et que devient le solde? Ne pas supposer que oui.

**Lia** peut préparer le texte; **Samira** autorise et envoie, ou autorise explicitement Lia à l’envoyer depuis le canal approuvé.

### Étape 5 — Relire l’affiche dans le bon compte, toujours cachée

**Samira ou Lia selon l’accès autorisé, sans publier**
1. Ouvrir l’affiche 18×24 seulement.
2. Lire coût de base, profit avant traitement, profit avec frais estimés.
3. Vérifier fichier, recadrage, marges, avertissement qualité.
4. Lire livraison et délai Canada et États-Unis.
5. Vérifier que tasse, tote et autres tailles restent cachés.
6. Préparer fiche FR/EN : dimensions en pouces et centimètres, affiche non encadrée si c’est le cas, production à la demande, délai, livraison en sus, retours défaut/dommage, taxes/droits selon checkout.
7. Activer l’affichage CAD seulement si le compte le permet et si le prix de base USD reste compris; ne pas annoncer un prix CAD fixe si Fourthwall le convertit.

**Preuve** : valeurs relues datées et capture sans données personnelles.

### Étape 6 — Checkout à blanc, sans payer

1. Ajouter l’affiche au panier dans un parcours de prévisualisation ou après autorisation d’affichage temporaire.
2. Tester une adresse canadienne et une adresse américaine jusqu’à l’écran avant paiement.
3. Noter prix, livraison, taxes, droits de douane, total, devise et délai.
4. S’arrêter avant de payer.
5. Si une ligne est ambiguë, corriger la fiche ou demander au support avant ouverture.

Ce test ne prouve pas l’encaissement; il prouve seulement le total présenté.

### Étape 7 — Décision d’ouverture

Samira autorise séparément :
- afficher l’affiche 18×24;
- lier bellabay.ca vers la boutique;
- utiliser le texte FR/EN final;
- ou garder le produit caché.

Sans cette autorisation, rien n’est publié.

### Étape 8 — Test de paiement, seulement si autorisé par écrit

Autorisation minimale à obtenir :

> J’autorise un test réel le [date] sur [Fourthwall/Payhip/PayPal], pour [produit], montant total maximal [X, taxes et livraison incluses], payé par [personne], avec [conservation comme échantillon / remboursement demandé après confirmation], et arrêt immédiat si le total dépasse le plafond.

**Choix recommandé selon l’objectif**
- Pour prouver **Fourthwall de bout en bout** : une vraie commande d’affiche autorisée comme échantillon, conservée et inspectée. Coût attendu : 34,99 + 6,35 = **41,34 USD avant taxes/droits éventuels**. Ce n’est pas remboursable pour simple changement d’idée selon la politique rapportée. Le profit estimé d’environ 20,08 USD resterait sous le seuil de versement de 25.
- Pour prouver **PayPal/Payhip à petit coût** : un produit numérique réel à petit prix, acheté par une personne consentante, livraison vérifiée, puis remboursement seulement si Samira l’autorise et si les conditions le permettent. Les frais de traitement peuvent ne pas être rendus intégralement; le test a donc un coût net possible.
- Ne pas faire de paiement à soi-même en le présentant comme une vente cliente. Un échantillon doit être étiqueté échantillon dans les registres.

**Preuves à conserver** : confirmation de commande, total, taxes, suivi, état de production, courriels acheteur, solde Fourthwall/PayPal, remboursement s’il y en a un, et date d’admissibilité au versement.

---

## 8. Plan B si Stripe reste bloqué plus longtemps

### B1 — Produit numérique Payhip + PayPal

Conditions préalables :
- PayPal existant accessible et vérifié par Samira;
- authenticator PayPal activé;
- produit numérique original terminé, livrable immédiatement;
- prix, remboursement, taxes/TVQ et support écrits;
- aucun abonnement Payhip payant;
- autorisation de publier.

Avantage : encaissement possible sans attendre Fourthwall.  
Limite : cela crée un premier produit numérique, pas le produit affiche vert. Il ne faut pas mélanger les deux preuves.

### B2 — PayPal direct depuis bellabay.ca

Conditions : lien/facture exact, produit livrable, taxes configurées, page de confirmation et support.  
Avantage : frais les plus bas.  
Limite : plus de travail manuel et de risque d’erreur fiscale/livraison que Payhip.

### B3 — Attendre le téléphone de Samira

Si l’affiche est la priorité et qu’aucun produit numérique n’est prêt, attendre l’accès au propre téléphone de Samira peut être plus propre que multiplier les comptes. Pendant l’attente, Lia peut préparer fiche, droits, calculs, textes et registre, sans publier.

### À ne pas faire comme plan B

- Vendre l’affiche par PayPal puis commander manuellement chez un imprimeur non vérifié : cela ajoute données d’adresse, paiement fournisseur, taxes, retours et risque de perte.
- Ouvrir Shopify ou un abonnement pour contourner un code.
- Acheter du stock.
- Promettre livraison gratuite : sur Fourthwall, une promotion de livraison gratuite peut être déduite du profit.
- Activer un rabais avant de recalculer le net et le seuil de versement.

---

## 9. Registre de décision A1

| Décision | Recommandation | Qui décide | État |
|---|---|---|---|
| Voie affiche | Fourthwall + Stripe Connect Canada | Samira | En attente du déblocage |
| PayPal pour versements Fourthwall Canada | Impossible selon le tableau officiel Canada | — | Écarté |
| Plan B numérique | Payhip Free + PayPal si PayPal déjà vérifié | Samira | Non autorisé/non publié |
| Tasse/tote | Garder cachés et repricer | Samira | Cachés |
| Affiche 18×24 | Candidat n° 1, 5/15 strict | Samira pour afficher | Cachée |
| Test paiement | Échantillon réel autorisé ou attendre première cliente | Samira, par écrit | **Non autorisé** |
| Contact support | Texte prêt, envoi seulement après autorisation | Samira | **Non envoyé** |
| Abonnement/dépense/stock/banque | Aucun | Samira | **Aucun engagement** |

## 10. Prochaine action unique

**Samira, sur Android avec le bon compte `bellabay.coiffure@gmail.com`, ouvre Fourthwall dans le navigateur et dit à Lia le titre exact de l’écran de blocage, sans envoyer aucun code.**  
À partir de ce titre, Lia donne la séquence exacte : passkey/authenticator si c’est une connexion, reprise Stripe Connect si c’est l’onboarding, ou demande d’autorisation support si la vérification téléphonique est incontournable.

---

## Sources publiques consultées le 22 décembre 2026

- Fourthwall Help — Stripe Account Setup and Issues : https://help.fourthwall.com/frequently-asked-questions/payments-and-pricing/stripe-account-setup-and-issues
- Fourthwall Help — Two-Factor Authentication for Your Account : https://help.fourthwall.com/getting-started/setting-up-your-shop/get-started/two-factor-authentication-for-your-account
- Fourthwall Help — Which payout methods are available in my country? : https://help.fourthwall.com/frequently-asked-questions/payments-and-pricing/payout-methods-by-country
- Fourthwall Help — Understanding payout timing and schedules : https://help.fourthwall.com/frequently-asked-questions/payments-and-pricing/understanding-payout-timing-schedules-and-troubleshooting
- Fourthwall Help — Creator tax information FAQ : https://help.fourthwall.com/frequently-asked-questions/payments-and-pricing/creator-tax-information
- Fourthwall Help — How much shipping costs for your customers : https://help.fourthwall.com/frequently-asked-questions/shipping-and-orders/shipping-costs
- Stripe Support — Can’t complete two-step authentication? : https://support.stripe.com/questions/can-t-complete-two-step-authentication
- Stripe Support — Backup codes for two-step authentication : https://support.stripe.com/questions/backup-codes-for-two-step-authentication
- Stripe Support — What can I do to make my account more secure? : https://support.stripe.com/questions/what-can-i-do-to-make-my-account-more-secure
- PayPal Canada — frais marchands, PDF relevé : https://www.paypalobjects.com/marketing/ua/pdf/CA/en/ca-en-merchant-fees-09-feb-2026.pdf
- PayPal Help — 2-step verification : https://www.paypal.com/kg/cshelp/article/what-is-2-step-verification-and-how-do-i-turn-it-on-or-off-help167
- Square Canada — Understanding Our Fees : https://squareup.com/ca/en/payments/our-fees
- Square Canada — Pricing : https://squareup.com/ca/en/pricing
- Ko-fi Help — Does Ko-fi take a fee? : https://help.ko-fi.com/hc/en-us/articles/360002506494-Does-Ko-fi-take-a-fee
- Ko-fi Pricing : https://ko-fi.com/pricing

Les tarifs Payhip, Gumroad et Lemon Squeezy ci-dessus proviennent de pages publiques et de revues datées de novembre–décembre 2026 relevées pendant l’analyse; ils doivent être confirmés dans le compte avant toute ouverture. Aucune source publique ne remplace la lecture du checkout et du solde dans le bon compte Bella Bay.
