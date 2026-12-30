# Bella Bay — Créer et vendre partout : 30 pays prioritaires, extension 50+

**Date : 22 décembre 2026 — rapport complété, suivi visible**

Détails :
- [01 Pays et plateformes](sandbox://workspace/bella-bay/vendre-partout-22dec/01-PAYS-PLATEFORMES.md) — 223 lignes
- [02 Système central](sandbox://workspace/bella-bay/vendre-partout-22dec/02-SYSTEME-CENTRAL.md) — 190 lignes
- [03 Séquence et risques](sandbox://workspace/bella-bay/vendre-partout-22dec/03-SEQUENCE-RISQUES.md) — 262 lignes

## Procédure
3 chantiers terminés complètement : pays/plateformes, système central, séquence/risques. Aucune inscription, soumission, publication, dépense, stock, abonnement, contrat ni modification bancaire faite. Soumissions seulement après autorisation écrite de Samira, une vague terminée et prouvée avant la suivante.

## Vérité de départ
- **0 produit physique vert 15/15, 0 $ ventes, 0 $ commissions reçues, 0 paiement de bout en bout testé, 0 client payant.**
- Catalogue visé **454 produits** (254 existants annoncés + 200 nouveaux IA), mais totaux non réconciliés : 258 affichés sur bellabay.ca, 379 en code selon PR #9. Aucun total public défendable avant réconciliation SKU par SKU.
- Seul produit publié vérifié : **V18 Payhip** « Maquillage de mariée, de soirée et pour la photographie », 29,99 $ CAD, checkout Canada 31,49 $ CAD, PayPal présent, 0 commande, aucun achat test.
- Fourthwall affiche/tasse/tote cachés, Stripe « Setup in progress ». Awin QP Jewellers 8–15 % seul affilié approuvé, paiement incomplet, 0 $ reçu.
- Distinctions strictes : inscription ≠ acceptation ≠ autorisation de vendre un produit ≠ rayon en magasin physique. Marketplace d'enseigne ≠ tablette. L'IA conçoit ; fabrication, test et conformité sont réels avant vente. Photo réelle du produit exact avec droits écrits seulement. GTIN/EAN légitimes seulement, jamais inventés. bellabay.ca seule adresse publique.

## 30 pays prioritaires, extension 50+
66 pays cartographiés : 30 prioritaires détaillés (admissibilité vendeur canadien, compatibilité sans stock, taxes/TVA/import/normes, langue/devise, priorité) + 36 en extension vers 50+.

- **P0 = 5** : Canada, États-Unis, France, Royaume-Uni, Allemagne — d'abord, dans cet ordre, un pays à la fois.
- **P1 = 8** : Belgique, Suisse, Espagne, Italie, Pays-Bas, Irlande, Australie, Mexique.
- **P2 = 17** : Pologne, Autriche, Portugal, Suède, Japon, Émirats arabes unis, Brésil, et les autres détaillés en 01.

**Top 20 classé** : 1 Canada · 2 États-Unis · 3 France · 4 Royaume-Uni · 5 Allemagne · 6 Belgique · 7 Suisse · 8 Espagne · 9 Italie · 10 Pays-Bas · 11 Irlande · 12 Australie · 13 Mexique · 14 Pologne · 15 Autriche · 16 Portugal · 17 Suède · 18 Japon · 19 Émirats arabes unis · 20 Brésil.

La présence d'une plateforme dans un pays ne garantit pas qu'une entreprise canadienne puisse y ouvrir directement un compte vendeur : admissibilité, taxes, frais, importations et normes sont vérifiés pays par pays avant tout engagement.

## 10–15 plateformes : retenues, veille, écartées
14 plateformes analysées (+8 locales en veille) ; 4 à 6 actives maximum jusqu'à preuve de ventes répétées.

- **P0** : Amazon Global (compte unifié CA/US/MX/BR, dropshipping conditionnel vendeuse de record, plan Pro = abonnement à autoriser, compte Bella Bay restreint à régler par voie officielle, aucun double compte) ; Walmart Canada (n° d'entreprise, retours/dropshipping à prouver par écrit avant inscription) ; eBay ; Etsy **numérique/POD design original seulement** (revente/dropshipping interdits).
- **P1/P2/veille** : Walmart US (sélection, historique demandé), Noon Émirats/Arabie (licence + TVA locale), Allegro Pologne (non-EEE : consentement, 1 compte, ≤500 offres, PLN), TikTok Shop (pas d'inscription vendeur Canada au 22 déc. 2026, lancement rapporté 2027, organique seulement).
- **X en l'état (7)** : Faire (pas de dropshipping, stock/minimums), Mercado Libre (Global Selling US/Chine/Hong Kong seulement, Canada exclu), Shopee (aucune voie canadienne directe), Lazada (licences Asie de l'Est seulement), Bol (entité UE + potentiel 500 k€ + service néerlandais), Kaufland (abonnement + TVA par pays + EAN + stock UE), Cdiscount (stock en main + abonnement + sélection stricte). Uber Eats/DoorDash : commerce local licencié avec stock local, incompatible.

## Système central de distribution
- **Catalogue maître unique** (source de vérité, écriture unique, journal d'audit, archivage sans suppression) → sorties filtrées par canal/pays : bellabay.ca, Google/Pinterest/Meta, marketplaces, Payhip/Fourthwall, affiliation. Démarrage 0 $ : CSV versionné avant toute base payante.
- **Statut vert/ambre/rouge par tuple (variante × fournisseur × pays × canal)**, jamais par produit seul. Désactivation d'urgence par tuple/fournisseur. Les 454 sont d'abord réconciliés (déduplication, classification physique/numérique/POD, source de chaque ligne, rouge par défaut).
- **Schéma** : produits (SKU parent `BB-<CAT>-<NNNN>`), variantes (poids/dimensions, GTIN légitime seulement sinon `AUCUN` + exemption canal documentée), offres fournisseur (prix/devise, expédition, retours, MOQ 0, score 15/15, preuves), conformité (INCI, étiquette FR/EN, notification Santé Canada, certificat enfant par SKU, claims interdits), médias (photo réelle + droits écrits), traductions, prix, fiches canal, commandes/expéditions/retours/grand livre. Inconnu = `INCONNU`, jamais une valeur plausible.
- **Traduction** : FR+EN de base obligatoires ; langues de marché par vague seulement pour tuples candidats verts ; brouillon IA → relecture native → validation réglementaire ; modifier le FR invalide les traductions liées.
- **Prix par pays** (jamais simple conversion CAD) : `P = (produit + expédition + taxes fixes + frais fixes plateforme/paiement + provision retours + sécurité change + marge plancher) / (1 − taxe incluse − % plateforme − % paiement − % marge)`, arrondi local, re-vérification marge ≥ plancher sinon tuple rouge. Régime fiscal par pays inconnu = pas de vente dans ce pays. Chaque prix garde sa fiche de calcul traçable.
- **Fournisseurs locaux/régionaux 15/15** : identité, autorisation revente SKU/canal/territoire, zéro stock/MOQ, zéro abonnement, prix écrit, expédition directe suivie, retours, photos réelles + droits, IP, conformité INCI/FR-EN ou certificat enfant SKU, GTIN/exemption, paiement après cliente, échantillon/test réel, SLA rupture, fiscal transfrontalier. Inconnu = 0 ; autorisation/sans-stock/photos/conformité éliminatoires ; fournisseur du pays de destination préféré à critères égaux.
- **Commandes/stocks/bénéfices** : commandes idempotentes, transmission fournisseur après paiement confirmé seulement, suivi remonté, retours selon politique publiée avant vente, rapprochement quotidien écart 0,00 $, grand livre par commande → marge nette réelle par SKU/pays/canal/fournisseur, 5 tableaux de bord (vérité commerciale, pays/SKU, fournisseurs, canaux, conformité).
- **Preuves E0–E4** : idée → source publique → écrit fournisseur → échantillon/checkout vérifié → vente livrée réconciliée (net ≥ 1,00 $ CAD, écart 0,00 $). Portes d'autorisation Samira : envoi fournisseur/compte, publication, toute dépense, contrat/bancaire, achat test, élargissement. Silence ≠ oui.

## Taxes, import, normes — blocages connus
- Cosmétiques = X partout sans dossier par SKU : Canada notification Santé Canada + étiquetage FR/EN ; UE personne responsable + CPNP ; UK personne responsable + SCPN ; US FDA/MoCRA ; enregistrements locaux Japon/Corée/Brésil/Golfe. Enfants : certificat par SKU, jamais générique.
- Fin du de minimis US 800 $ depuis le 29 août 2025 : droits sur chaque envoi. IOSS via intermédiaire UE, TVA UK marketplace redevable ≤135 £, GST Australie/Nouvelle-Zélande, TVA Golfe.
- Champs légaux/fiscaux `[À REMPLIR]` (NEQ, TPS/TVQ, statut petit fournisseur) bloquent marketplaces et régimes de taxes ; adresse de retour locale exigée par certaines plateformes à résoudre sans inventer d'adresse.

## Séquence d'exécution
- **Vague 0 — Réparer** : Pinterest `image_link` avant l'échéance rapportée du 25 déc. 2026, diagnostic Google Merchant 176→97, preuve V18 complète, Stripe/Fourthwall, paiement Awin/QP. Amazon hors jeu. Sortie : chaque canal classé vert/orange/rouge.
- **Vague 1 — Canada** : bellabay.ca, Google Merchant CA, Pinterest, Meta, Payhip, Awin ; V18 numérique d'abord, un seul produit physique candidat à la fois.
- **Vague 2 — États-Unis**, puis **Vague 3 — France → Royaume-Uni → Allemagne**, un pays à la fois, portes repassées localement.
- **Vague 4** : compléter les 20 marchés. **Vague 5** : 30 pays prioritaires. **Vague 6** : 50+ seulement après ventes répétées prouvées.
- Portes G0–G8 avec preuve exigée, KPI et règle d'échec en 03 ; checklist par pays × plateforme × produit (admissibilité, taxes/douane, frais/marge, normes/étiquetage, opérations). Calendrier en objectifs non garantis. Premier dollar prouvé seulement net disponible ≥1,00 $ CAD après frais, hors taxes à remettre, produit livré, réconciliation écart 0,00 $, aucun remboursement/litige.

## Prochaine action unique
**Décision Samira : autoriser ou non la correction des `image_link` Pinterest avant l'échéance rapportée du 25 décembre 2026** — seule échéance datée du plan. Ensuite A1 encaissement et premier produit vert 15/15 avant toute soumission aux réseaux internationaux. Rien d'autre ne démarre avant.
