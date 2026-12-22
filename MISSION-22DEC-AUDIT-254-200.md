# Bella Bay — Audit complet 22 décembre 2026 : 254 / 258 / 200 / 454

**Adresse publique unique : https://bellabay.ca**
**Périmètre respecté :** lecture des fichiers existants dans `~/workspace/bella-bay` seulement. Aucune dépense, aucun stock, aucune publicité, aucune publication définitive, aucun changement bancaire, aucun contact, aucun test de paiement effectué dans cet audit. Modèle avis non touché et non évalué. Les affirmations du site sont rapportées comme affirmations, jamais comme faits vérifiés.

## Verdict chiffré

| Indicateur | Chiffre vérifié dans les fichiers | Sens réel |
|---|---:|---|
| Produits annoncés le 8 déc. | **254** | Affirmation du site, jamais recomptée fiche par fiche |
| Articles nommés avec prix sur l'accueil le 9 déc. | **87** (dont services, manuels, formations, trousses) | Seule sélection nommée un par un; 254 − 87 = **167 non nommés** dans les collections non lues |
| Produits affichés le 14 et le 22 déc. | **258** | +4 par rapport à 254, écart non expliqué fiche par fiche |
| Produits dans le code selon PR n° 9 en brouillon | **379** = 258 `bbProducts` + 121 `bbExtProducts` | Compteur public incohérent avec le code; 0/379 fournisseur confirmé |
| Catalogue interne `CATALOGUE-BELLA-BAY.csv` | **12 lignes** : 10 « à confirmer », 2 « disponible » (2 services, pas des produits boutique) | Ne prouve ni 254 ni 258 produits |
| Nouveaux produits planifiés | **200** | Objectif de sélection, pas produits trouvés/validés |
| Total visé | **454** = 254 + 200 | Arithmétique du plan seulement. Sur les autres bases : 258 + 200 = **458**; 379 + 200 = **579**. Aucun total public n'est défendable avant réconciliation SKU par SKU |
| Produits **100 % verts** (15/15 critères) | **0** | Aucun produit prêt à encaisser sans risque aujourd'hui |
| Ventes confirmées | **0 $** | Aucune vente comptée sans confirmation écrite de paiement; aucune n'est documentée |
| Paiement de bout en bout testé | **0** | Panier rapporté testé jusqu'à PayPal sans paiement; aucun test à 1 $ vérifié |
| Fournisseur dropshipping à l'unité complètement confirmé par écrit | **0** | Prix + INCI/étiquetage + droits photo + coût livré + expédition directe : jamais réunis pour un SKU boutique |
| Trousses Academy complètes | **0/313** articles | « Trousse complète incluse » du site = surpromesse à corriger |
| Vidéos Academy validées | **0/21** | V05 minutes 1-2 produites, pas une leçon complète validée |

**Conclusion : l'affichage (258) n'est pas la vendabilité (0 vert). Ne pas activer la caisse ni pousser du trafic vers les 258 fiches. La première vente réelle passe par 3 produits Fourthwall presque verts, puis 1 produit pro documenté (Blu Stream), activés un par un.**

---

## 1. Terminé / fonctionne (prouvé dans les fichiers)

- **Site en ligne** : https://bellabay.ca relu en texte le 22 déc. (258 produits affichés, prix CAD, code BELLA −10 %, mentions PayPal, retours 14 jours). Rendu visuel mobile/bureau **non** confirmé par lecture texte.
- **Academy structurée** : 32 cours inventoriés (13 coiffure + 11 esthétique + 8 gestion), 884 h par addition vérifiée (385 + 352 + 147), certification interne seulement affichée. Aucun achat direct par fiche : bouton « Manifester mon intérêt », inscription par courriel/WhatsApp puis PayPal manuel. Pas d'espace étudiant en ligne (le site le déclare).
- **Fourthwall vague 0 préparée, cachée, non publiée** : affiche mate 12×16 29,99 USD / 18×24 34,99 USD, tasse 14,99 USD (11/15/20 oz), tote 27,99 USD; design affiche 5400×7200 px, 300 DPI vérifié dans l'éditeur (source agrandie, qualité grande taille à confirmer).
- **Blu Stream XV 410136 documenté** : Silhouet-Tone, écrit du 21 déc. — listage sans stock autorisé, expédition directe Québec (Purolator), garantie 2 ans, FR/EN, coût livré 717,75 $ + taxes (Laval-Montréal, avec base), 725,25–732,75 $ autres régions. Prix choisi : 849 $ CAD + taxes. Fiche staging non publiée : `site/blu-stream-xv-410136.html`.
- **BB EVERYDAY conçu** : CSV de 200 emplacements BBE-001 à BBE-200; 50 présentations premium v2 retenues (présentations, pas photos produit); top 30 jaune; 10 PDF brouillons reclassés concepts après correction Samira (vrais objets livrés, pas d'imprimables maison comme produit final).
- **Flux plateformes brouillon** : `flux-produits-plateformes-21dec.csv`, 6 lignes (affiche ×2, tasse ×3, tote) — mais liens et `image_link` vides, anciens prix (37,99/44,99 USD affiche contre 29,99/34,99 actuels) : inutilisable tel quel.
- **Prospection préparée** : 12 instituts/spas qualifiés pour Blu Stream, 12 boutiques cadeaux, 12 employeurs Academy (`CLIENTS-CAISSE-22DEC.md`), messages prêts, aucun envoi fait dans les audits du 22 déc.

## 2. Les 200 nouveaux : deux plans différents, risque de double comptage

| Plan | Répartition des 200 | État réel |
|---|---|---|
| Plan global 2026-2027 (beauté) | Visage 25, lèvres 15, capillaires 25, maquillage 20, onglerie 20, accessoires coiffure 15, spa/esthétique 15, bijoux 15, enfants 15, bébés 10, animaux 10, équipements pro 15 = **200** | Objectifs de sélection; aucun SKU sourcé/validé dans ce plan |
| BB EVERYDAY (quotidien) | CSV réel : cuisine 22, rangement 22, femmes 22, bébé/famille 22, enfants/jouets 17, extérieur 16, hiver 16, électronique 16, hommes 15, bureau/voyage 13, animaux 11, maison/déco 8 = **200 lignes** | Seulement **20/200 fiches remplies** (nom, description, prix 6,99–14,99 $ CAD envisagés); **180/200 = emplacements vides** « conçu — à documenter »; 0 prêt à vendre |

⚠️ **Décision requise avant tout total public :** les 200 du plan beauté et les 200 BB EVERYDAY sont-ils les mêmes 200, ou 400 distincts? Les fichiers ne le tranchent pas. Tant que ce n'est pas tranché et que la base (254/258/379) n'est pas réconciliée, « 454 produits » reste un objectif interne, pas un chiffre à annoncer.

## 3. Critères verts — 15 points, état par famille

Critères obligatoires (tous requis) : 1 nom commercial, 2 catégorie, 3 photo authentique autorisée, 4 description pro, 5 caractéristiques/conformité, 6 prix fournisseur écrit, 7 prix de vente, 8 marge nette, 9 disponibilité, 10 fournisseur vérifié, 11 délais, 12 retours, 13 livraison Canada (coût livré, taxes/douanes), 14 paiement fonctionnel testé, 15 lien d'achat testé de bout en bout.

| Famille | Statut | Critères qui bloquent |
|---|---|---|
| Fourthwall affiche/tasse/tote | 🟡 plus proches | 14-15 : versements Stripe Connect « Setup in progress », produits cachés, CAD/taxes/douanes au checkout Canada non vérifiés, aucun achat test, liens bellabay.ca non branchés |
| Affiche encadrée dorée FP-01 | 🔴 | Brouillon non créé dans le bon compte, prix 49-59 / 69-89 USD envisagés non validés |
| Blu Stream XV 849 $ + taxes | 🟡 | 3 photo officielle/droits (demandés 22 déc.), compte fournisseur, prix final par soumission, disponibilité/délai, 14-15 paiement non testé |
| Équipro (Vapoderm 850 $, Infraderm 590 $) | 🟡 | Formulaire compte, photos/descriptions, prix final, paiement |
| 258 fiches site (cosmétiques marque propre, extension Body Wave 22 po 139,99 $, coffrets 99,99–244,96 $) | 🔴 comme vérifiées | 3, 5, 6, 8, 10, 13 : INCI/étiquetage FR-EN non confirmés par SKU, composition extensions non documentée, aucun coût livré/marge/retour par SKU |
| Articles fête Aosom 63,99–314,99 $ « En stock au Canada » | 🔴 | Autorisation écrite contradictoire (revente partout sauf Amazon vs blogue : site propre/magasin seulement), certificats jouets incomplets (aucun pour F21-002BN, F20, F30), stock/dropshipping non prouvé |
| Extensions Tape-in toutes couleurs | 🟡 / colle-remover 🔴 | Aucun devis SKU écrit (Superhairpieces : compte pro + documents par Samira directement), composition/photos/GTIN/FR-EN manquants; colle/remover sans dossier conformité Canada |
| BB EVERYDAY 200 | 🔴 0 vert, top 30 🟡 | 180 fiches vides; coûts publics seulement (aucun compte vérifié au 21 déc.), devise/taxes/retours/intégration non confirmés |
| LesPAC coffrets #228574601 (249,99 $) et #228582599 (49,99 $) | 🟡/🔴 | Visibilité jamais vérifiée, contenu du 249,99 $ non détaillé et sans équivalent site, pas une caisse |
| Academy formations/manuels/trousses | 🔴 bout en bout | Vidéos 0/21, trousses 0/313, manuels tomes 3-4 brouillon, lot 229/289 $ à décider, code élève non testé, accès/paiement non testés; manuels vendables par tome via PayPal selon le site, pas à l'unité malgré l'annonce |

## 4. PayPal, commandes, paiements, livraisons

- **PayPal** : seul moyen annoncé actif sur le site (carte via PayPal); actif avec retenue possible de 21 jours rapportée; panier testé jusqu'à PayPal **sans paiement**; aucun test à 1 $ vérifié; destinations réelles des boutons non vérifiées en lecture texte. Commande Academy = manuelle (courriel/WhatsApp → confirmation écrite → PayPal → envoi par courriel), aucun déblocage automatique, aucun compte étudiant.
- **Stripe (bellabay.ca)** : paiements/versements suspendus depuis le 26 oct. 2026 jusqu'à documents fournis par Samira directement dans Stripe. « Stripe bientôt disponible » du site = pas actif.
- **Stripe Connect Fourthwall** : versements « Setup in progress »; vérification identité/taxes/banque par Samira directement dans Stripe — blocage caisse n° 1. Base Fourthwall en USD; CAD en affichage/paiement client possible si activé (conversion + tampon 2 %); versement Canada en CAD après conversion.
- **Commandes** : 0 commande, 0 client, 0 inscription urgente documentés jusqu'au 21-22 déc. Une vente = confirmation écrite de paiement seulement, puis rapporter payé, frais, coût, profit net, versement, expédition, retour.
- **Livraisons annoncées vs prouvées** : site = « gratuite partout dans le monde, normale 7-15 j, express 3-5 j, stock Canada 1-9 j » — **non prouvé** et contredit par les modèles réels (Fourthwall : livraison payée par la cliente en plus, production 3-5 j ouvrables + transit, douanes Canada possiblement à la livraison; Blu Stream : coût livré inclus dans le calcul fournisseur, délai à confirmer). À remplacer par délai/frais par fiche, confirmés avant paiement.
- **Retours** : site = 14 jours, changement d'idée en crédit boutique seulement, endommagé/défectueux = échange/crédit/remboursement, boucles d'oreilles et personnalisés vente finale. Fourthwall = défaut/dommage sous 30 jours avec photos, pas de changement d'idée. Blu Stream = défectueux retour d'abord aux frais de la cliente, crédité si défaut confirmé; dommage transport = réclamation cliente, remplacement discrétionnaire. Ces trois régimes doivent être écrits par fiche, pas mélangés.
- **Taxes** : mention « petit fournisseur sans TPS/TVQ » du site à revalider avec comptable avant ventes; ne pas l'étendre à Fourthwall/Silhouet-Tone (taxes/douanes différentes).
- **Flux** : Google Merchant Center Canada 176 → 97 articles rapporté le 17 déc. (−44 %), cause inconnue, diagnostics à lire dans le compte. Pinterest `image_link` PNG/JPEG : échéances contradictoires dans les fichiers (22, 23 et 25 déc. selon les sources; 25 déc. = plus récente rapportée le 21-22 déc.), seulement 4 images démontrées corrigées le 14 déc.

## 5. Revenus et coûts (vérifiés, pas de prévision)

- **Revenus confirmés : 0 $. Coûts engagés dans cet audit : 0 $.** Objectif 50 ventes/jour et scénarios hebdomadaires = objectifs, jamais prévisions ni garanties.
- **Fourthwall, profit avant traitement par article** (livraison payée par la cliente en plus) : affiche 12×16 18,99 USD (63,3 % du prix), 18×24 21,99 USD (62,8 %); tasse 11 oz 9,04 USD (60,3 %), 15 oz 6,49 USD (43,3 %), 20 oz 4,49 USD (30,0 %); tote 9,68 USD (34,6 %). Total cliente Canada connu : affiche 18×24 41,34 USD, tasse 23,08 USD, tote 35,28 USD (avant taxes/douanes éventuelles). Profit net réel inconnu tant que frais, conversion CAD, taxes/douanes et retours ne sont pas lus dans le compte.
- **Blu Stream** : 849 − 717,75 = **131,25 $** de marge brute avant taxes/frais (15,5 % du prix) en Laval-Montréal; 116,25 $ dans la région la plus chère (732,75 $). Marge mince : un retour défectueux ou des frais de paiement peuvent l'effacer — prix final et frais à verrouiller avant publication.
- **Coûts publics POD comparés (21 déc., aucun compte)** : tasse livrée estimée 19,97–21,36 $ CAD, affiche 16,43 $ CAD, tote 27,14 $ CAD, hoodie femmes 64,74 $ CAD — estimations publiques, pas des coûts compte vérifiés; ne pas en déduire de marge vendable.
- **BB EVERYDAY 20 fiches modèle A** : prix envisagés 6,99–14,99 $ CAD, coût prévisionnel 0,00 $ inscrit — hypothèse numérique invalidée comme produit final par la correction Samira (objets réels livrés) : marge réelle = inconnue.

## 6. Ventes immédiates possibles

**Aujourd'hui : aucune sans risque.** Dès déblocage, dans cet ordre :
1. **Vague 0 Fourthwall** (affiche, tasse, tote) — après versements Stripe actifs, publication, vérification CAD/taxes/douanes, achat test autorisé au montant exact présenté, liens réels sur https://bellabay.ca.
2. **Blu Stream XV 849 $ + taxes** en B2B Québec (12 instituts qualifiés prêts) — après photo/droits, compte, prix final, disponibilité, paiement testé. D'ici là : demande d'intérêt seulement, pas « achetez maintenant ».
3. **Services et manuels par tome** seulement avec confirmation écrite des modalités avant paiement, sans annoncer vidéos/trousses prêtes.

## 7. Blocages

- **Samira seulement** : vérification Stripe Connect Fourthwall et documents Stripe bellabay.ca (directement dans Stripe, jamais en clavardage); autorisation d'achat test (montant exact); connexion/correction Facebook, Instagram, Pinterest, Kijiji, Shopify 2FA; documents fournisseurs (Superhairpieces, Chalut, Équipro) directement chez eux; décision 200 beauté vs 200 BB EVERYDAY; prix lot manuels 229/289 $; validation vidéo par vidéo.
- **Fournisseurs** : aucun dropshipping unitaire complet écrit; Aosom contradictoire; Eprolo/CJ sans INCI ni devis; Novyco incompatible expédition directe; Selfnamed refuse le Canada.
- **Site** : surpromesses à corriger en staging avant trafic (258/mondial, livraison gratuite, « en stock au Canada », trousse complète, 21 modules vidéo, titre module 1 « Santé, sécurité, hygiène » dans cet ordre, code BELLA seulement où il s'applique à une caisse testée, concours 250 $ du 25 déc. à vérifier ou retirer). Adresse publique https://bellabay.ca partout, aucune adresse physique.

## 8. Actions (ordre d'exécution)

1. **Geler** trafic et annonces vers les fiches non vertes; corriger les surpromesses en staging, publier après validation.
2. **Réconcilier le catalogue** : export SKU par SKU des 379 du code, dédupliquer variantes, statut vert/jaune/rouge 15 critères; trancher base 254/258/379 et les deux plans de 200; ne publier un total qu'après.
3. **Débloquer l'argent** : Stripe Connect Fourthwall jusqu'à versements actifs (Samira, en direct).
4. **Publier la vague 0**, lire coûts/livraison/taxes dans le compte, brancher https://bellabay.ca aux liens réels, mettre à jour le flux 6 lignes (prix actuels, liens, images PNG/JPEG réelles).
5. **Achat test autorisé** de bout en bout : confirmation, production, suivi, douanes, défaut/remboursement, versement.
6. **Blu Stream** : photo/droits, compte Silhouet-Tone, soumission finale, fiche publiée, puis vague B2B 5 contacts/jour personnalisés.
7. **Flux** : diagnostics Merchant Center (176→97), Pinterest avant l'échéance la plus récente rapportée (25 déc.), seulement produits verts.
8. **Élargir par vagues** : Équipro, puis familles conformes des 258 (non réglementées d'abord), Tape-in après devis écrit, cosmétiques seulement avec INCI/étiquetage FR-EN par SKU.
9. **Mesurer** : clic fiche → panier → paiement confirmé; rapport par vente (date, SKU, plateforme, payé, livraison/taxes, frais, coût, profit net confirmé, versement, expédition/retour). Aucun chiffre non vérifié rapporté.

## Sources lues pour cet audit

`MANDAT-GLOBAL-22DEC-EXECUTION.md`, `ACTIVATION-SITE-BOUTIQUE-22DEC.md`, `VENTES-CAISSE-22DEC.md`, `CLIENTS-CAISSE-22DEC.md`, `FOURNISSEURS-LIVRAISON-22DEC.md`, `PLAN-GLOBAL-2026-2027.md`, `REVENTE-TOUS-ARTICLES-2026-12-09.md`, `audit/AUDIT-DETAILLE.md` (8 déc.), `BELLABAY-CA-GITHUB-MISE-A-JOUR.md`, `FOURTHWALL-VERIFICATION-OFFICIELLE.md`, `CATALOGUE-BELLA-BAY.csv` (12 lignes), `flux-produits-plateformes-21dec.csv` (6 lignes), `bb-everyday/CATALOGUE-BB-EVERYDAY-200.csv` (200 lignes, 20 remplies), `bb-everyday/DOSSIER-CAPTURES-21DEC.md`, `bb-everyday/CATALOGUE-PREMIUM-COMPLET-VALIDATION.md`, `bb-everyday/COUTS-VERIFIES-10-PRODUITS.md`. Aucun accès compte, navigateur en direct, Gmail ou GitHub en direct dans cet audit : les états « relu le 22 déc. » sont ceux rapportés par les fichiers du 22 déc.
