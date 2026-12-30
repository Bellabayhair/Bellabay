# Amazon Bella Bay — 01 Catalogue existant audité — 22 décembre 2026

**Entreprise :** Samira Chamoun, Bella Bay / Bella Bay Academy — adresse publique unique **https://bellabay.ca** (aucune adresse physique publique).
**Objectif transmis :** catalogue 254 existants + 200 produits IA = **454**.
**Périmètre de cet audit (Tâche A) :** lecture des fichiers originaux pertinents de `~/workspace/bella-bay` et des fiches mémoire fournisseurs/site. Aucun accès Amazon Seller Central, aucun accès navigateur en direct, aucun contact, aucune dépense, aucun stock, aucun abonnement, aucune publication, aucun import Amazon effectué ici. Les états « site relu », « compte restreint », « V18 publié » sont ceux **rapportés par les fichiers datés**, pas revérifiés en direct dans cette tâche.
**Règles appliquées :** aucun stock / MOQ / frais / abonnement sans autorisation; aucune fausse référence, certification, composition ou GTIN; aucune publication sans autorisation de Samira; fournisseur sans stock seulement avec entente écrite; conformité Canada/Québec; photos réelles avec droits écrits par canal; INCI + étiquetage FR/EN pour maquillage/soins; certificats par SKU pour enfants/jouets.

---

## 1. Verdict

| Question | Réponse vérifiée dans les fichiers |
|---|---|
| Produits physiques **100 % verts** (15/15 critères) prêts à lister sur Amazon | **0** |
| Produits prouvés en vente sur Amazon | **0** — rien de prouvé en vente Amazon |
| Ventes confirmées (tous canaux) | **0 $** |
| Paiement de bout en bout testé | **0** |
| Fournisseur dropshipping à l'unité complètement confirmé par écrit pour un SKU boutique | **0** |
| Articles **nommés un par un avec prix** (9 déc.) | **87**, dont seulement **46 physiques boutique/fête** (30 + 16); le reste = services, formations, manuels, licence, trousses, extras |
| Lignes du catalogue interne CSV | **12** (10 « à confirmer », 2 services « disponible », 0 produit boutique disponible) |
| Lignes du flux plateformes 21 déc. | **6**, liens et `image_link` **vides**, prix USD périmés — inutilisable tel quel pour Amazon |
| Compte Amazon vendeur | **Restreint**; cas **24269371901 fermé le 15 déc. faute de réponse**, fond non confirmé réglé |
| Seul produit publié prouvé hors site | **V18 numérique Payhip** (PDF, 29,99 $ CAD) — ne prouve ni produit physique, ni expédition, ni conformité Amazon |

**Conclusion : « 454 » est une arithmétique d'objectif (254 + 200), pas un catalogue Amazon importable. En l'état, le nombre de fiches Amazon publiables sans violer les règles est 0. Le travail utile n'est pas d'importer 254/258/379 lignes : c'est de réconcilier SKU par SKU, puis de rendre vert 1 produit, puis des vagues.**

---

## 2. Réconciliation 254 / 258 / 379 / 87 (et les autres chiffres qui circulent)

| Chiffre | Date / source originale | Ce que c'est réellement | Ce que ça ne prouve pas |
|---:|---|---|---|
| **254** | 8 déc., `audit/AUDIT-DETAILLE.md` l.37,375; repris 9 déc. `REVENTE-TOUS-ARTICLES-2026-12-09.md` §0 | Accroche du site : « 254 produits de beauté Bella Bay — cheveux, extensions, maquillage, cils, bijoux, ongles et coffrets cadeaux », **8 collections**. Explicitement **non recomptée fiche par fiche** : le texte extrait ne listait pas 254 fiches. | Ni 254 SKU distincts, ni variantes dédupliquées, ni fournisseur, ni stock, ni droits photo, ni conformité. |
| **87** | 9 déc. 12 h 37 UTC, `REVENTE-TOUS-ARTICLES-2026-12-09.md` (accueil 1 123 lignes lu en entier + page Académie) | Seule sélection **nommée un par un avec prix** : 30 boutique + 16 fête + 21 services + 6 formations + 6 manuels + 1 licence + 3 trousses + 4 extras = **87**. Statuts d'alors : 56 « vendables sur le site », 14 à confirmer, 16 bloqués sur Kijiji/LesPAC/Marketplace. Plus 32 cours sans prix individuel = 119 lignes de sélection. | « Vendable sur le site » (9 déc.) ≠ vert 15/15 ≠ Amazon-compatible : aucun des 87 n'a fournisseur/INCI/droits/GTIN/coût livré documentés dans ce fichier. 254 − 87 = **167 non nommés**, dans les pages de collections non lues. |
| **258** | 14 déc. et relu 22 déc., `BELLABAY-CA-GITHUB-MISE-A-JOUR.md`; `MISSION-22DEC-AUDIT-254-200.md`; `ACTIVATION-SITE-BOUTIQUE-22DEC.md` | Compteur **affiché** sur bellabay.ca (mentions statiques), prix CAD, code BELLA −10 %. **+4 par rapport à 254, écart non expliqué fiche par fiche.** | Ni les 4 ajouts identifiés, ni vendabilité : produit boutique confirmé vendable **0**, ventes **0 $** aux mêmes dates. |
| **379** | PR n° 9 **en brouillon** (base 10 déc., « NE PAS MERGER sans validation Samira »), rapporté dans `BELLABAY-CA-GITHUB-MISE-A-JOUR.md` l.84 | Total **dans le code** alors connu : **258 `bbProducts` + 121 `bbExtProducts`** = 379. Patch compteur généré localement, mais `index.html` absent de la PR (HTTP 413); compteur public toujours 258 en direct le 14 déc. **0/379 fournisseur confirmé.** | Aucune liste SKU des 379 n'existe dans les fichiers lus : impossible de dédupliquer variantes, de savoir le recouvrement avec les 87 nommés, ni ce que contiennent exactement les 121 `bbExtProducts` (le nom suggère des extensions, **non documenté** — ne pas l'affirmer). PR en brouillon ≠ production. |
| **12** | `CATALOGUE-BELLA-BAY.csv` (relu ici ligne par ligne) | Catalogue interne réel : Manuel 4, Service 3, Trousse 2, Boutique 2, Formation 1. Disponibilité : **10 « à confirmer », 2 « disponible »** (2 services : coupe+brushing Laval 60 $ du 8–13 déc., coupe stylisée domicile 100 $). **4 lignes sans prix** (2 trousses, mèche 28 po, maquillage mariée service). | Ne prouve ni 254 ni 258; les 2 seules lignes « Boutique » sont à confirmer (coffret 49,99 $ contenu à confirmer; mèche Body Wave 28 po prix non fixé). |
| **6** | `flux-produits-plateformes-21dec.csv` | Flux brouillon Fourthwall : affiche ×2, tasse ×3, tote ×1. `link` et `image_link` **vides sur 6/6**; prix anciens (affiche 37,99/44,99 USD contre 29,99/34,99 USD actuels rapportés). | Aucun import possible (Amazon, Google, Pinterest) sans liens, images, prix actuels. |
| **176 → 97** | Google Merchant Center CA, 17 déc. (mémoire site/canaux) | Articles du flux Google, chute −44 %, cause inconnue, diagnostics à lire dans le compte. | Ce n'est pas une base catalogue; ne pas l'additionner aux autres chiffres. |
| **200 (×2 plans)** | `PLAN-GLOBAL-2026-2027.md` §2 et `bb-everyday/CATALOGUE-BB-EVERYDAY-200.csv` | **Deux plans de 200 différents** (voir §4) : beauté (objectifs de sélection) et BB EVERYDAY (CSV réel, 20 fiches remplies / 180 emplacements vides, 0 prêt à vendre). | Risque de double comptage : les fichiers ne tranchent pas si ce sont les mêmes 200 ou 400 distincts. |
| **454** | `PLAN-GLOBAL-2026-2027.md` §1 | **Objectif** : 254 annoncés + 200 à intégrer, « objectif de produits réellement commercialisables, pas état actuel », base « à réconcilier fiche par fiche avant tout total public ». | Sur les autres bases : 258 + 200 = **458**; 379 + 200 = **579**; 87 nommés + 200 = **287**; 46 physiques nommés + 200 = **246**. Aucun total public n'est défendable avant réconciliation SKU par SKU. |

**Écarts non résolus à trancher avant tout import :** (1) identité des +4 (254→258); (2) liste et déduplication des 379 du code vs 258 affichés vs 87 nommés; (3) les 167 non nommés du 9 déc. — toujours aucune liste; (4) 200 beauté vs 200 BB EVERYDAY; (5) variantes (teintes/longueurs/tailles) comptées comme produits ou comme variantes — inconnu, or Amazon exige une ligne par variante avec parent/enfants.

---

## 3. Catégories du catalogue existant

### 3.1 Les 87 nommés du 9 déc. (`REVENTE-TOUS-ARTICLES-2026-12-09.md`)

| Famille | Nb | Détail / prix CAD affichés alors | Nature |
|---|---:|---|---|
| Boutique marque propre Bella Bay | **30** | Capillaire Daily Repair ×5 (shampooing 237 mL 34,99 $, conditioner 34,99 $, spray 34,99 $, mousse 44,99 $, masque 25 $); sérum niacinamide 34,99 $, beurre karité 39,99 $, sérum cils 33,30 $; mascara 19 $, rouges à lèvres ×2 teintes 19,99 $, cils bande 3D / individuels 19,99 $, cils magnétiques 24,99 $, coffret cils 49,99 $, pinceau 34,99 $; extension Body Wave 22 po 100 g 139,99 $; bracelet cubain doré fantaisie 24,99 $; bougie 49,99 $, savon 19,99 $, parfum solide 19,99 $; coffrets ×6 (99,99 $ à 244,96 $); boîtes cadeau ×3 (11,99/14,99/19,99 $) | **Physique** |
| Fête / Party (source Aosom, images `img-us.aosomcdn.com`) | **16** | Arches ×6 (63,99–161,99 $), Halloween ×2 (67,99/81,99 $), tentes ×3 (120,99–181,99 $), chaises ×2 lots de 4 (154,99/168,99 $), tables glacières ×2 (144,99/178,99 $), tonnelle 314,99 $; réfs type 84J-208V00GD, « stock Canada 1 à 9 jours » affiché | **Physique, tiers** |
| Services à domicile | **21** | 19 à prix fixe/« dès » (75–225 $) + promo Laval 60 $ (8–13 déc., expirée) + maquillage mariée prix non fixé | Service — **hors Amazon Seller** |
| Formations Académie | **6** | Programmes 10 000 / 4 500 / 3 500 / 2 500 $; vidéo 21 modules 997 $; module individuel 69 $ | Numérique/service — vidéos **0/21 validées** |
| Manuels | **6** | Tomes 89/89/69/69 $; lots 229/289 $ (prix du lot à décider, non affiché le 14 déc.; tomes 3–4 en brouillon) | Numérique PDF — KDP éventuel, pas Seller physique |
| Licence école | **1** | 1 495 $/an + 19 $/élève/cours | B2B — hors Amazon |
| Trousses | **3** | Coiffure 32 articles, esthétique 36 articles, maquillage; prix non fixés; **0/313 articles** au total rapporté | Physique — **non constituées** |
| Extras catalogue | **4** | Coffret 49,99 $ (contenu à confirmer), mèche 28 po (prix non fixé), coffrets 50/100/250 $ (contenu non détaillé), coffret LesPAC 249,99 $ #228574601 (contenu non détaillé, sans équivalent site) | Physique — **non documentés** |
| **Total nommé** | **87** | 56 « vendables site » / 14 à confirmer / 16 bloqués marketplaces (statuts 9 déc.) | **46 physiques boutique+fête** |

Hors des 87 : **32 cours Academy** (13 coiffure + 11 esthétique + 8 gestion, 884 h = 385 + 352 + 147), sans prix individuel, manifestation d'intérêt seulement; certification **interne seulement**.

### 3.2 Classification boutique du 21 déc. (`bb-everyday/DOSSIER-CAPTURES-21DEC.md` §8)

- **A Coiffure** : shampooings, revitalisants, masques, sérums, outils, accessoires, professionnel (BaBylissPRO, Beaver Pro — seulement avec autorisation de revente et photos écrites).
- **B Extensions et perruques** (signature) : clips, Tape-in, adhésives, Halo, bandes, perruques, bouclés/lisses/ondulés, accessoires — fiche obligatoire : photo réelle, longueur, poids, couleur, texture, méthode, entretien, prix, disponibilité, fournisseur, délai; aucun « 100 % humain / Remy / vierge » sans preuve par SKU.
- **C Maquillage** : lèvres, visage, sourcils — INCI, FR/EN, photo, prix livré écrits avant vente; visuels de marques tierces = inspiration seulement.
- **I Bijoux fantaisie** séparés : jamais or/argent/diamant sans preuve; composition exacte par SKU.
- Épilation (cire/chauffe-cire/bandes) : bloquée sans source confirmée. Lip Care Collection : concept seulement.

Les **8 collections** du site ne sont jamais énumérées nominativement dans les fichiers lus (accroche 8 déc. : cheveux, extensions, maquillage, cils, bijoux, ongles, coffrets). Impossible de mapper collections → catégories Amazon sans l'export du code.

### 3.3 Candidats physiques hors des 87 (22 déc., tous non verts)

| Candidat | État rapporté | Blocage Amazon |
|---|---|---|
| Fourthwall affiche 12×16 29,99 USD / 18×24 34,99 USD, tasse 14,99 USD, tote 27,99 USD | Préparés, **cachés, non publiés**; Stripe Connect « Setup in progress », versements bloqués | Pas de compte/versement actif, CAD/taxes/douanes checkout Canada non vérifiés, aucun achat test; mockups Fourthwall ≠ photos réutilisables ailleurs sans droits |
| Blu Stream XV **410136** (Silhouet-Tone) 849 $ CAD + taxes envisagé | Listage **sans stock autorisé sur bellabay.ca** (écrit 21 déc.), coût livré 717,75 $ + taxes Laval-Montréal, garantie 2 ans, fermés 24 déc.–4 janv. | Autorisation limitée à bellabay.ca — **Amazon non couvert**; photos/droits demandés 22 déc., compte, soumission finale, paiement testé manquants |
| Équipro Vapoderm 850 $ / Infraderm 590 $ (revente) | Expédition directe Amérique du Nord acceptée en principe, garantie 2 ans | Formulaire compte, photos/descriptions, prix final, autorisation canal Amazon : manquants |
| Sérum vitamine C 20 % 60 ml (Maurina Beauté) | Revente, aucun minimum/stock, commission 30 %, photos/vidéos utilisables (17 déc.) | Prix CAD, qui encaisse/expédie, INCI, FR/EN, canal Amazon : manquants |
| Extensions Tape-in toutes couleurs | Objectif Google Shopping; Superhairpieces exige compte pro + documents de Samira | Aucun devis SKU, composition/photos/GTIN/FR-EN manquants; colle/remover 🔴 sans dossier conformité Canada |

---

## 4. Les « 200 IA » : deux plans, aucun produit prêt

**Plan beauté** (`PLAN-GLOBAL-2026-2027.md` §2) : visage 25, lèvres 15, capillaires 25, maquillage 20, onglerie 20, accessoires coiffure 15, spa/esthétique 15, bijoux 15, enfants 15, bébés 10, animaux 10, équipements pro 15 = **200 objectifs de sélection**; aucun SKU sourcé/validé dans ce plan.

**BB EVERYDAY** (`bb-everyday/CATALOGUE-BB-EVERYDAY-200.csv`, recompté ici) : **200 lignes** BBE-001→200; catégories réelles du CSV : cuisine 22, rangement 22, femmes 22, bébé/famille 22, enfants/jouets 17, extérieur 16, hiver 16, électronique 16, hommes 15, bureau/voyage 13, animaux 11, maison/déco 8. ⚠️ Cette répartition **diffère** de celle proposée dans `DOSSIER-CAPTURES-21DEC.md` §2 (maison 25, cuisine 20, rangement 20, femmes 20, bébé 20, enfants 15, extérieur 15, hiver 15, électronique 15, hommes 15, animaux 10, bureau 10) — à harmoniser. **20/200 fiches remplies** (nom, description, prix envisagés 6,99–14,99 $ CAD, coût prévisionnel 0,00 $ = hypothèse numérique); **180/200 emplacements vides** « conçu — à documenter » (nom/description/prix absents sur 180 lignes, vérifié par comptage des champs). Les 10 PDF brouillons ont été reclassés **concepts** après la correction Samira du 21 déc. : vrais objets livrés, pas d'imprimables maison comme produit final. **0 prêt à vendre.**

**Conséquence Amazon :** aucun des deux plans de 200 ne fournit aujourd'hui une seule ligne importable. Additionner 254 + 200 avant de trancher quel 200, et avant la réconciliation de base, produirait un fichier d'import fictif — interdit par les règles (fausse référence/disponibilité).

---

## 5. Compatibilité Amazon par famille

Cadre déjà documenté le 22 déc. (`international-distribution-22dec/01-PLATEFORMES-CANADA-US.md` ligne 11; `DOSSIER-UNIVERSEL-FOURNISSEUR-BB-22DEC.md`) : Amazon.ca **Individuel 1,49 $ CAD/article vendu, aucun abonnement** (seule voie compatible avec les règles) vs Professionnel **29,99 $ CAD/mois = abonnement refusé**; commission beauté **8 % ≤ 15 $ CAD, 15 % au-delà** (min. 0,40 $); **FBA = stock envoyé à Amazon, refusé**; dropshipping seulement si **Bella Bay vendeuse de record**, entente fournisseur écrite, emballage sans marque tierce, retours assumés par Bella Bay; achat chez un autre détaillant expédié à la cliente **interdit**; identité/carte/banque/taxes vérifiées; approbations catégories/marques (beauté/santé souvent restreintes) à obtenir; compte **restreint**, cas 24269371901 fermé sans fond réglé — **pas de double compte**. À revalider sur les pages officielles Amazon avant toute inscription/soumission (frais et politiques changent).

| Famille (nb nommé) | Amazon ? | Raisons / conditions |
|---|---|---|
| Cosmétiques marque propre (capillaire, sérums, beurre, savon, parfum, bougie, maquillage, cils) | 🔴 aujourd'hui | INCI/étiquetage FR-EN **non confirmés par SKU**, notification Santé Canada, responsable/contact sur étiquette, péremption/PAO, allégations : tout manque. Eprolo : pas de liste INCI (décolorant/oxydant/couleurs fantasy bloqués). Catégorie beauté potentiellement restreinte + approbation marque inconnue. Aucun fournisseur écrit. |
| Extension Body Wave 22 po + mèches/Tape-in | 🔴 | Composition non documentée (« 100 % humain » non prouvé par SKU), longueur/poids/couleur/texture par variante, photos réelles/droits, GTIN, fournisseur : manquants. Colle/remover 🔴 sans conformité Canada. |
| Bijoux fantaisie (bracelet 24,99 $) | 🔴 | Composition exacte par SKU non documentée (alliage doré/rhinestone selon le site — à prouver), jamais présenté comme or; fournisseur/droits/GTIN manquants. Diamo Jewels : affiliation seulement, aucun droit photo automatique. |
| Coffrets / boîtes cadeau (9 lignes) | 🔴 | Contenu exact de plusieurs coffrets non détaillé (Pink Luxury Box, Accessories Box 5e article à 27,10 $ non nommé, coffrets 50/100/250 $, LesPAC 249,99 $); un coffret Amazon exige composants conformes un par un + emballage/étiquetage du lot. |
| Fête Aosom (16) | ⛔ **Interdit en l'état** | Autorisation Grace Xu (9 déc.) : revente **partout sauf Amazon**; blogue Aosom Canada : site propre/magasin seulement, marketplaces interdites — contradiction non tranchée, règle stricte **bellabay.ca seulement**. Photos = CDN Aosom, droits Amazon absents. Certificats jouets incomplets (aucun pour F21-002BN, F20/F30). |
| Services (21), licence (1) | ❌ Hors périmètre | Amazon Seller = produits; services à domicile et licence B2B ne s'y listent pas. |
| Formations / manuels PDF (12) | ❌ Seller physique; KDP séparé | Vidéos 0/21, tomes 3–4 brouillon, lot 229/289 $ à décider, code élève non testé. Un ebook relèverait d'Amazon **KDP** (gratuit, redevance 35/70 % selon prix — `developpement-affaires/MISSION-REVENUS-BELLA-BAY.md`), décision et droits distincts, pas un import catalogue. V18 est déjà sur Payhip. |
| Trousses Academy (3) | 🔴 | 0/313 articles, prix non fixés, INCI/FDS colle/cire/gel/appareils non sourcés, choix gauchers/droitiers non implémenté. |
| POD Fourthwall (affiche/tasse/tote) | 🟡 plus proches, pas Amazon-prêts | Produits cachés, Stripe versements bloqués, aucun achat test; vendre le même POD via Amazon exigerait production/expédition/retours sous Bella Bay vendeuse de record avec délais Amazon — non documenté ni autorisé. |
| Équipements pro (Blu Stream, Équipro) | 🟡 conditionnel | Autorisations actuelles limitées à bellabay.ca / compte à ouvrir; canal Amazon, photos/droits, prix final, retours écrits à obtenir avant tout listage. Ticket élevé + marge Blu Stream mince (849 − 717,75 = 131,25 $ avant taxes/frais) : commission Amazon 15 % l'effacerait — recalcul obligatoire. |
| Enfants / bébés / jouets (plans 200) | 🔴 | Certificats sécurité par SKU, âge, avertissements FR/EN : absents. Aucun jouet sans certificat. Coloriage : livre seul possible via Lulu/KDP, 800 pages impossible, stickers/crayons non prouvés. |
| BB EVERYDAY objets réels (200) | 🔴 | 180 fiches vides, 20 concepts numériques reclassés, aucun prestataire/fournisseur écrit par objet, coûts publics seulement. |

**Aucune famille n'est 🟢.** Les plus proches d'un premier produit physique (tous canaux) restent Fourthwall (après Stripe) puis Blu Stream (après photos/compte) — et même eux ne sont pas autorisés/documentés pour Amazon.

---

## 6. Fournisseurs et droits (état au 22 déc., sources mémoire + `FOURNISSEURS-LIVRAISON-22DEC.md`)

**0 fournisseur 100 % vert. 0 dropshipping unitaire complètement confirmé par écrit.**

| Fournisseur | Modèle rapporté | Droit de revente / photos | Blocage principal |
|---|---|---|---|
| Fourthwall (POD) | Affiche/tasse/tote, production 3–5 j ouvrables + transit, défaut 30 j | Design original Bella Bay; mockups plateforme | Stripe Connect versements « Setup in progress », produits cachés, CAD/taxes/douanes, achat test |
| Silhouet-Tone | Blu Stream XV 410136, direct Québec Purolator, sans stock **sur bellabay.ca** | Photos/droits demandés 22 déc. | Compte, soumission, disponibilité, paiement; fermés 24 déc.–4 janv.; Amazon non couvert |
| Équipro | Direct Amérique du Nord après paiement, garantie 2 ans | Photos après formulaire compte | Formulaire, prix final, canal Amazon |
| Maurina Beauté | Sérum vit. C, commission 30 %, sans minimum/stock | Photos/vidéos utilisables (canal à préciser) | Prix CAD, encaissement/expédition, INCI, FR/EN |
| Brands Warehouse | Dropshipping Québec sans minimum, surtout parfums (6 574 produits, médian 72,10 $ CAD + 15 $ emballage/commande) | **Aucune photo, pas d'autorisation de marque complète**, INCI/étiquetage au revendeur, ventes finales sauf erreur 72 h | Incompatible Amazon en l'état (photos/marque/retours) |
| Aosom | Fête/maison/jouets | Courriel : partout **sauf Amazon**, sans marques; blogue : site propre seulement | Contradiction non tranchée; certificats jouets incomplets; règle bellabay.ca seulement |
| Eprolo / CJ | Cosmétiques, divers; unité annoncée | Licence photo CJ non reçue (3 articles cités le 9 déc.) | Pas d'INCI, pas de devis SKU, conformité Canada absente; tickets CJ fermés |
| Superhairpieces / IVY / MYLANA / Canada Hair / Asung | Extensions | — | Compte pro + documents (Samira directement) ou refus dropshipping direct; aucun devis |
| Chalut / Novyco | Pro coiffure / Insight | Photos Chalut sans galerie | Rencontre diplômes / expédition adresse du compte seulement (Novyco incompatible direct cliente) |
| Blanka / viaGlamour | Maquillage marque privée | INCI publique partielle (Blanka) | Fulfillment = abonnement (39 $/mois dès Blanka, 99 $ US/mois viaGlamour) — refusé; concentrations/FR-EN/photos/coût CAD manquants |
| Printify / Printful / Spreadshop / Art of Where | POD | Designs originaux | Comptes/taxes/retours/marges CAD non vérifiés dans les comptes |
| Refus/incompatibles | Selfnamed (refuse Canada), Hertwill (pas Canada), Pera (gros par boîte), Mutual (refuse devis unitaire), Costway (candidature refusée), Diamo (affiliation seulement) | — | Écartés sauf changement écrit |
| Awin QP Jewellers / FOREO | Affiliation 8–15 % / code BELLABAY | — | Paiement Awin incomplet, 0 $ prouvé; ce n'est pas du catalogue Amazon |

**Droits photo :** aucun SKU du catalogue existant n'a de droits écrits couvrant **Amazon** dans les fichiers. Images Aosom (CDN tiers), visuels IA/designs v2 (présentations, pas photos produit), mockups Fourthwall et captures d'inspiration ne sont pas des photos commerciales Amazon. Règle : photo réelle du produit exact + autorisation écrite nommant le canal, ou photo Bella Bay originale.

---

## 7. Champs d'import Amazon manquants

### 7.1 Ce que contiennent les fichiers actuels

| Fichier | Colonnes | Complétude |
|---|---|---|
| `CATALOGUE-BELLA-BAY.csv` | 8 : code, nom, catégorie, prix_CAD, disponibilité, description, lien, contact | 12 lignes; prix absent 4/12; lien = bellabay.ca générique 12/12; aucun GTIN, image, fournisseur, coût, dimensions, INCI |
| `flux-produits-plateformes-21dec.csv` | 11 : id, title, description, link, image_link, availability, price, brand, condition, shipping, returns | 6 lignes; **link vide 6/6, image_link vide 6/6**, prix USD périmés, availability « preorder » |
| `bb-everyday/CATALOGUE-BB-EVERYDAY-200.csv` | 15 : numéro, catégorie, nom, description, caractéristiques, visuel, prix envisagé, coût prévisionnel, marge, public, plateformes, conditions, niveau, statut, preuve | Nom/description/prix présents **20/200**; 180 lignes sans nom ni prix; visuel = « à produire »; aucun GTIN/fournisseur/photo réelle |

### 7.2 Champs requis par SKU/variante pour un import Amazon.ca (et état actuel)

Référence interne : les **26 champs obligatoires par SKU** de `dossier-universel-22dec/02-DOSSIER-MODELES.md` §3.1 (SKU fournisseur, nom FR/EN, marque, catégorie, descriptions FR/EN avec droits, **GTIN officiel par variante — jamais inventé**, variantes une ligne chacune, coût CAD, PDSF, MAP, commission, expédition unitaire, poids/dimensions produit+emballage, stock/disponibilité, délais préparation+livraison, pays d'origine/expédition, photos, vidéos, INCI, mode d'emploi/avertissements FR/EN, étiquetage FR/EN prouvé, conformité/certifications, péremption/PAO, garantie, retours, restrictions d'âge/usage). S'y ajoutent côté Amazon : SKU vendeur, type/valeur d'identifiant produit (GTIN ou exemption GTIN approuvée — statut inconnu), titre FR conforme, marque/fabricant, nœud de navigation/catégorie Amazon, puces + description, URL d'images principales/secondaires aux normes Amazon avec droits, prix CAD + taxes, quantité ou délai de manutention honnête (sans stock = fabrication/expédition fournisseur documentée), état « neuf », modèle d'expédition et zones/délais, thème de variation parent/enfants, ingrédients/avertissements/âge selon catégorie, adresse de retour réelle (bellabay.ca n'est pas une adresse de retour), informations vendeur/taxes/banque vérifiées.

**État : pour les 87 nommés, les 258 affichés et les 379 du code, aucun de ces champs n'est documenté SKU par SKU dans les fichiers** — pas de GTIN (0 champ GTIN dans les 3 CSV), pas d'image URL avec droits, pas de coût fournisseur, pas de dimensions/poids d'emballage, pas de pays d'origine, pas d'INCI, pas de certificat, pas de délai/retour par SKU (les délais du site « livraison gratuite mondiale 7–15 j, express 3–5 j, stock Canada 1–9 j » sont des affirmations non prouvées, contredites par les modèles réels Fourthwall/Silhouet-Tone). Un fichier d'import construit aujourd'hui serait donc rempli d'inventions ou de vides : **interdit**.

---

## 8. Bloqués — raisons, par porte

1. **Compte** : Amazon vendeur restreint; cas 24269371901 fermé le 15 déc. faute de réponse, fond non confirmé réglé (un cas antérieur 24054843571 « santé du compte » était cité le 9 déc.). Déblocage par Samira dans Seller Central seulement; pas de double compte; identité/banque/taxes par Samira directement, jamais en clavardage.
2. **Produit vert** : 0/15 critères complets pour tout SKU physique; 0 $ ventes, 0 paiement testé.
3. **Fournisseur** : 0 entente écrite complète (prix CAD livré + expédition directe cliente + retours + canal Amazon nommé). Aosom exclut Amazon; Silhouet-Tone autorise bellabay.ca seulement.
4. **Droits** : photos réelles + autorisation écrite par canal absentes pour tout le catalogue; marques tierces (Aosom, BaBylissPRO, parfums Brands Warehouse) sans autorisation complète.
5. **Conformité Canada/Québec** : INCI + étiquetage FR/EN + notification cosmétique, certificats enfants par SKU, composition extensions/bijoux, colle/remover/cire/gel/appareils : dossiers absents.
6. **Identifiants** : GTIN officiels absents, exemption GTIN/approbation marque-catégorie Amazon inconnues; ne jamais inventer de code.
7. **Économie** : coût livré et marge nette après commission Amazon (beauté 8/15 %), frais Individuel 1,49 $/article, expédition et retours : incalculables sans prix fournisseur. Professionnel 29,99 $/mois et FBA/stock refusés par les règles.
8. **Logistique/retours** : vendeuse de record, emballage sans tiers, délais courts, adresse de retour réelle, service client FR : non en place.
9. **Catalogue** : base non réconciliée (254/258/379/87, 167 non nommés, variantes inconnues, deux plans de 200).
10. **Autorisation** : aucune publication/import sans autorisation explicite de Samira, produit par produit.

---

## 9. Séquence recommandée (préparation seulement, rien sans autorisation)

1. **Exporter le code** (379) SKU par SKU depuis la source du site, dédupliquer variantes, croiser avec les 87 nommés et les 258 affichés; trancher la base et le plan de 200 retenu. Ne publier aucun total avant.
2. **Classer** chaque SKU vert/jaune/rouge sur les 15 critères + champs Amazon §7.2; geler tout SKU Aosom hors bellabay.ca, tout cosmétique sans INCI/FR-EN, tout enfant sans certificat.
3. **Rendre 1 produit vert** (voie Fourthwall après Stripe, ou Blu Stream après photos/compte — canal par canal), avec coût livré CAD, photo/droits, retours, paiement testé autorisé.
4. **Débloquer Amazon** avec Samira présente (compte restreint, plan Individuel seulement), vérifier approbations catégorie/marque et GTIN/exemption sur les pages officielles.
5. **Demander par écrit** à chaque fournisseur retenu : autorisation nommant Amazon.ca, prix CAD livré, expédition directe, emballage neutre/Bella Bay, retours, photos/droits, GTIN, INCI/certificats — questionnaire 26 champs du dossier universel.
6. **Importer par vagues** (1 → 10 → 50) seulement des SKU verts, prix recalculés après commission/frais, délais honnêtes, puis mesurer ventes/retours avant d'élargir vers 454.

---

## 10. Sources lues pour cet audit

Originaux : `REVENTE-TOUS-ARTICLES-2026-12-09.md`, `CATALOGUE-BELLA-BAY.csv` (12 lignes recomptées), `flux-produits-plateformes-21dec.csv` (6 lignes), `bb-everyday/CATALOGUE-BB-EVERYDAY-200.csv` (200 lignes, champs recomptés), `MISSION-22DEC-AUDIT-254-200.md`, `BELLABAY-CA-GITHUB-MISE-A-JOUR.md`, `ACTIVATION-SITE-BOUTIQUE-22DEC.md`, `PLAN-GLOBAL-2026-2027.md`, `bb-everyday/DOSSIER-CAPTURES-21DEC.md`, `ARTICLES-REELS-VENTE-22DEC.md` (+ 01/02/03), `FOURNISSEURS-LIVRAISON-22DEC.md`, `DOSSIER-UNIVERSEL-FOURNISSEUR-BB-22DEC.md`, `dossier-universel-22dec/02-DOSSIER-MODELES.md`, `international-distribution-22dec/01-PLATEFORMES-CANADA-US.md`, `audit/AUDIT-DETAILLE.md` (extraits), `developpement-affaires/MISSION-REVENUS-BELLA-BAY.md` (extraits KDP/Amazon), fiches mémoire `~/memory/topics/fournisseurs-bella-bay.md` et `~/memory/topics/bellabay-ca-github.md`, `MEMORY.md` injecté. Aucun accès compte, navigateur en direct, Gmail ou GitHub en direct dans cette tâche.
