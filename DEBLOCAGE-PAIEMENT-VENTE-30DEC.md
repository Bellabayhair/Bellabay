# Déblocage paiement testé / première vente — Bella Bay — 30 décembre 2026

Préparation seulement. **Aucun achat, aucun envoi, aucune publication, aucun frais engagé dans cette mission.**

## 1. Vérité de départ (inchangée)

- Ventes confirmées : **0** · Revenus encaissés : **0 $** · Commissions : **0 $**
- Paiement de bout en bout testé : **0** — aucun achat test autorisé à ce jour
- Payhip Free Forever 0 $/mois, **PayPal connecté, devise CAD, Stripe non connecté**
- 3 produits réellement achetables vérifiés le 30 déc. (lecture publique, On Sale / InStock) :
  - Guide Maquillage des Fêtes — **9,99 $ CAD** — https://payhip.com/b/OBo3V — PDF 90 KB
  - V18 Maquillage de mariée, soirée, photographie — **29,99 $ CAD** — https://payhip.com/b/V2l1A — PDF 387 KB
  - Calculateur de marge — **24,99 $ CAD** — https://payhip.com/b/P1iQ4 — HTML 577 KB + PDF 428 KB
- Checkout Canada vérifié sans achat : Guide **10,49 $**, V18 **31,49 $** affichés, soit taxe observée **+5 %** (TPS seulement apparemment). Statut TPS/TVQ à régler : la TVQ québécoise n'est pas démontrée comme collectée; ne jamais présenter les taxes comme complètes avant règlement.
- Pinterest : 3 épingles premium publiées/vérifiées (Guide et V18 le 25 déc., Calculateur le 30 déc.), **0 commande**.
- Sources relues : `TEXTES-TRAFIC-GRATUIT-30DEC.md`, `VENTES-IMMEDIATES-OFFRES-30DEC.md` (30 déc. 2026).

## 2. Protocole d'achat test — distinct, refund-or-keep

### Principe non négociable
L'acheteur test doit être **distinct du compte vendeur** : pas d'auto-paiement du PayPal Bella Bay vers lui-même (boucle interdite par PayPal, preuve invalide, risque de gel). Acheteur = une personne réelle consentante avec son propre moyen de paiement, informée que c'est un test. Un achat test **n'est jamais compté comme première vente client**, même conservé : il est étiqueté « TEST INTERNE » partout.

### Produit test : le Guide à 9,99 $ CAD
Plus petit montant, fichier unique PDF, saison en cours. Coût réel du test = frais non récupérables seulement (voir §3).

### Étapes, dans l'ordre, une seule fois
1. **Avant** : capture Payhip connecté (registre commandes = 0, solde) et capture solde PayPal vendeur. Noter date/heure America/Toronto. Aucune donnée de carte dans les captures.
2. Acheteur distinct ouvre https://payhip.com/b/OBo3V (sans UTM, pour ne pas polluer la mesure trafic), vérifie prix 9,99 $ + taxes affichées = total attendu **10,49 $** (si le total diffère, STOP, noter, ne pas payer).
3. Paiement PayPal par l'acheteur. Capturer : confirmation Payhip (n° de commande), courriel de livraison, lien de téléchargement reçu.
4. Télécharger le PDF, l'ouvrir, vérifier qu'il s'agit bien du Guide complet et lisible. Noter taille du fichier reçu.
5. Côté vendeur : capture registre Payhip (1 commande TEST), capture transaction PayPal entrante (montant brut, frais PayPal, net, devise CAD, statut, retenue éventuelle — PayPal peut retenir jusqu'à 21 jours).
6. Remplir le tableau de réconciliation (§3) au centime. Écart doit être **0,00 $** avant toute conclusion.
7. **Décision refund-or-keep, prise par Samira avant le test** (voir ci-dessous), exécutée une seule fois.
8. Archiver les preuves (captures + tableau) dans `workspace/bella-bay/preuves-paiement-test/` avec date. Ne jamais republier le n° de transaction complet en public.

### Refund-or-keep : les deux branches, chiffrées d'avance
| | KEEP (conserver) | REFUND (rembourser) |
|---|---|---|
| Ce que ça prouve | Paiement + livraison + fonds reçus | Paiement + livraison + chemin de remboursement |
| Argent | Acheteur paie 10,49 $; vendeur reçoit le net (~8,9 $ estimé, §3); coût famille = taxes remises + frais ≈ 1,5-1,6 $ | Acheteur récupère 10,49 $ si remboursement intégral; frais Payhip/PayPal possiblement **non retournés** = perte sèche possible du même ordre, à vérifier sur le relevé |
| Étiquette comptable | « TEST INTERNE conservé », jamais « vente client » | « TEST INTERNE remboursé », net final 0 $ ou négatif des frais |
| Risque | Aucun, si étiqueté honnêtement | Délai de remboursement, frais perdus, double manipulation |

**Recommandation : KEEP.** Même coût ou moins, une manipulation de moins, et la preuve « fonds libérés » reste visible dans PayPal. Le remboursement ne se teste que le jour d'un vrai litige client, ou si Samira veut spécifiquement prouver ce chemin en acceptant la perte de frais possible.

### Conditions d'arrêt
Total checkout ≠ 10,49 $ · devise ≠ CAD · acheteur = compte vendeur · demande de frais/abonnement · fichier livré illisible ou mauvais produit → STOP, captures, rapport à Samira, aucun second essai sans nouveau oui.

## 3. Réconciliation 0,00 $ et premier dollar net

### Frais attendus (à confirmer sur les relevés réels, jamais présentés comme preuve)
Payhip Free Forever : **5 % par vente** + frais de traitement PayPal standards en sus (taux PayPal Canada exact à lire sur la transaction réelle). Les taxes collectées au checkout ne sont **pas** un revenu : elles sont remises.

### Estimation Guide (ordre de grandeur seulement)
| Ligne | Montant estimé |
|---|---:|
| Prix produit | 9,99 $ |
| Taxe collectée (+5 % observé) | +0,50 $ |
| **Payé par l'acheteur** | **10,49 $** |
| Taxe à remettre (non-revenu) | −0,50 $ |
| Frais Payhip 5 % de 9,99 $ | −0,50 $ |
| Frais PayPal (estimé ~2,9 % + fixe) | ≈ −0,60 $ |
| **Net vendeur estimé** | **≈ 8,89 $ CAD** |

### Tableau à remplir avec les chiffres réels (écart obligatoire 0,00 $)
| # | Ligne | Source de preuve | Montant réel |
|---|---|---|---:|
| A | Total payé par l'acheteur | Reçu PayPal acheteur / confirmation Payhip | ___ $ |
| B | Taxes collectées | Détail commande Payhip | ___ $ |
| C | Prix produit (A − B, doit = 9,99 $) | Calcul | ___ $ |
| D | Frais Payhip | Détail commande Payhip | ___ $ |
| E | Frais PayPal | Transaction PayPal vendeur | ___ $ |
| F | Net reçu vendeur (A − B − D − E) | Solde PayPal, fonds **libérés** (pas seulement en attente) | ___ $ |
| G | Écart de réconciliation (A − B − D − E − F) | Calcul | **doit = 0,00 $** |

### Définition verrouillée du premier dollar prouvé
Premier dollar = **net disponible ≥ 1,00 $ CAD après frais et taxes à remettre, produit livré à un acheteur client réel (pas le test), fonds libérés, réconciliation écart 0,00 $**. Une commande en attente, une retenue PayPal non libérée, un achat test ou un montant brut ne comptent pas. Sur les 3 produits, même le Guide à 9,99 $ dégage un net estimé très supérieur à 1,00 $ : une seule vraie vente suffit, si elle est prouvée ainsi.

## 4. L'action gratuite la plus probable : Snapchat Guide Nouvel An

Comparaison des canaux prêts (textes exacts déjà préparés, relus ce jour) :

| Canal | Coût | Audience/intention | Obstacle | Probabilité |
|---|---|---|---|---|
| **Snapchat piinky_bay, Story Guide** | 0 $ | **6,6 k abonnés existants**, saison Nouvel An 30-31 déc., prix le plus bas 9,99 $ | Téléverseur Web refusé le 25 déc. → **application mobile, geste de Samira** | **La plus élevée** |
| Kijiji V18 / Calculateur | 0 $ si catégorie gratuite confirmée | Intention d'achat locale, mais aucun public existant | Lien externe permis à vérifier; produit à 24,99-29,99 $ | Moyenne |
| LesPAC Guide | **10,33 $ panier en attente** (version gratuite sans lien refusée par Samira) | Intention locale | Payant, aucun portefeuille connecté | Écarté : pas gratuit |
| YouTube bande-annonce 25 s | 0 $ | Aucune audience établie démontrée | Validation vidéo précise par Samira d'abord | Faible à court terme |
| Pinterest (déjà publié ×3) | 0 $ | Épingles vérifiées | 0 commande à ce jour | Déjà fait, ne pas répéter |

**Choix : Snapchat Story Guide Nouvel An, aujourd'hui ou demain 31 déc. au plus tard** — c'est la seule action qui combine audience existante, saison qui expire, prix d'impulsion et coût 0 $. Elle exige le téléphone de Samira (application mobile), donc son geste ou sa présence; aucun agent ne peut la publier à sa place via le Web (refus du 25 déc. déjà constaté).

### Texte exact proposé (repris du fichier prêt, une correction signalée)
Image : `refait-premium-25dec/snapchat-guide-fetes-PREMIUM-1080x1920.png`
- Écran 1 : « Maquillage des Fêtes en 15 minutes ✨ »
- Écran 2 : « 3 looks : naturelle · glamour · photo flash + kit retouche 2 min »
- Écran 3 : « Guide Bella Bay Academy 9,99 $ CAD — bellabay.ca »
- Lien (autocollant lien) : https://payhip.com/b/OBo3V?utm_source=snapchat&utm_medium=story&utm_campaign=nouvelan2026

Correction signalée à Samira : le texte préparé disait « glisse vers le haut 👆 »; Snapchat fonctionne maintenant par autocollant lien, pas par balayage. La version ci-dessus retire la mention; Samira approuve la version qu'elle veut, mot pour mot.

## 5. Dossier « oui exact » — deux décisions séparées, jamais groupées

### Décision A — achat test (preuve paiement)
Phrase exacte à approuver ou refuser :
> « Oui, achat test du Guide à 9,99 $ CAD + taxes (total attendu 10,49 $) par un acheteur distinct consentant, branche KEEP, étiqueté TEST INTERNE, réconciliation écart 0,00 $ avant conclusion. »

Effet du oui : le protocole §2 s'exécute une fois, preuves archivées, rapport chiffré à Samira. Aucune autre dépense, aucun second essai.

### Décision B — trafic gratuit (première vente possible)
Phrase exacte à approuver ou refuser :
> « Oui, publie la Story Snapchat Guide Nouvel An exacte ci-dessus (3 écrans + autocollant lien UTM nouvelan2026) sur piinky_bay via l'application mobile. »

Effet du oui : publication unique de ce texte exact; mesure par UTM; une vente ne compte qu'avec confirmation Payhip/PayPal + livraison + fonds libérés + écart 0,00 $.

Ordre suggéré : **B d'abord** (la fenêtre Nouvel An expire le 31 déc.; le test peut suivre), ou A d'abord si Samira veut la preuve paiement avant tout trafic. Les deux oui sont indépendants : l'un n'autorise jamais l'autre.

## 6. Ce qui n'a pas été fait
Aucun achat, aucun remboursement, aucun envoi, aucune publication, aucune modification Payhip/Pinterest/Snapchat, aucun frais. Vérité inchangée au 30 déc. 2026 : **0 vente, 0 $, 0 paiement testé**, en attente des décisions A et/ou B de Samira.
