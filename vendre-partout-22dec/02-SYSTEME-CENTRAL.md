# Bella Bay — Système central de distribution « vendre partout »
**22 décembre 2026 · Chantier 2/3 · Conception seulement — aucune publication, dépense, contrat ni inscription autorisés par ce document**

## 0. Vérité de départ (ne jamais contourner)
- Samira Chamoun, adresse publique unique : **bellabay.ca** (aucune adresse physique inventée).
- **454 produits visés, non réconciliés SKU par SKU** : ce n'est pas un catalogue vendable, c'est un périmètre à réconcilier.
- **0 produit physique vert 15/15 · 0 $ de ventes prouvées · 0 paiement de bout en bout testé.**
- V18 Payhip publié (numérique, 29,99 $ CAD) ≠ produit physique vert, ≠ vente prouvée.
- Fourthwall : versements Stripe bloqués (« Setup in progress ») → canal **rouge** tant que non débloqué par Samira.
- Règles dures : aucun stock, aucun minimum, aucun abonnement, aucune dépense, aucun contrat, aucune publication sans autorisation explicite de Samira. IA conçoit ; fabrication, test et conformité réels avant vente. Photo réelle avec droits écrits. Cosmétiques Canada : INCI + étiquette FR/EN. Enfants : certificat par SKU. **Ne rien inventer** : tout champ inconnu = `INCONNU`, jamais une valeur plausible.

Principe directeur : **un catalogue unique, des sorties filtrées**. On ne « met pas 454 produits partout » ; on publie, par canal et par pays, uniquement les tuples (variante × fournisseur × pays × canal) passés verts. Tout le reste reste brouillon invisible.

---

## 1. Architecture

```
SOURCES                CŒUR (source de vérité unique)              SORTIES FILTRÉES
─────────              ───────────────────────────────              ─────────────────
Site bellabay.ca  ┐    ┌─ Catalogue maître (produits/variantes) ┐  bellabay.ca (boutique)
Listes 454        ├─►  ├─ Offres fournisseur (par pays)         ├─► Google Merchant / Pinterest / Meta
Fournisseurs POD  │    ├─ Conformité + médias + droits          │  Marketplaces (voir §7)
Dropshipping      ┘    ├─ Prix par pays/devise/canal            │  Payhip / Fourthwall (numérique/POD)
                       ├─ Traductions validées                  │  Affiliation (liens, pas de stock)
                       └─ Moteur de portes (vert/ambre/rouge)   ┘
                                    ▲   │
              Commandes ◄───────────┘   └──► Grand livre (bénéfice par pays/SKU)
              Expéditions / retours / remboursements / réconciliation
```

Règles d'architecture :
1. **Écriture unique** : toute modification se fait dans le catalogue maître, jamais directement dans une marketplace. Les canaux sont des projections régénérables.
2. **Statut par tuple, pas par produit** : un même SKU peut être vert au Canada sur bellabay.ca, ambre aux États-Unis, rouge sur Amazon. Le statut = f(variante, fournisseur, pays de destination, canal).
3. **Désactivation d'urgence** : un interrupteur par tuple et un interrupteur global par fournisseur/SKU ; propagation cible < 1 h vers tous les canaux, journalisée.
4. **Idempotence** : chaque export porte `export_id` + empreinte du contenu ; réexporter ne crée ni doublon ni fiche orpheline.
5. **Journal d'audit** : qui/quoi/quand pour chaque changement de prix, statut, droit photo, certificat. Aucune suppression physique : archivage avec motif.
6. **Démarrage 0 $** : tableur structuré/CSV versionné d'abord ; base de données seulement quand le volume de commandes réelles le justifie et avec autorisation. Pas d'outil payant par anticipation.

---

## 2. Catalogue unique 454 — réconciliation puis schéma

### 2.1 Réconciliation des 454 (avant tout le reste)
Pour chaque ligne visée : (a) dédupliquer (même produit sous 2 noms = 1 SKU, alias conservés) ; (b) classer : physique / numérique / POD / service-formation ; (c) rattacher catégorie + variante ; (d) marquer source de la ligne (site, liste, capture, idée IA) ; (e) statut initial **rouge** pour tout physique tant que §6 n'est pas prouvé. Livrable : 454 lignes → N SKU uniques réconciliés, écart expliqué ligne par ligne (doublons, abandons, fusions). Tant que ce compte n'est pas fermé, aucun chiffre « 454 produits en vente » ne doit être affirmé.

### 2.2 Schéma — tables et champs

**`produits`** (1 ligne / produit conceptuel)
`sku_parent` (permanent, jamais réutilisé, format `BB-<CAT>-<NNNN>`), `nom_interne_fr`, `categorie`, `sous_categorie`, `type` (physique/numérique/POD), `marque` (Bella Bay / tierce + preuve d'autorisation), `description_base_fr`, `description_base_en`, `public_cible`, `restrictions` (âge, usage pro, etc.), `statut_global`, `date_creation`, `source_ligne_454`.

**`variantes`** (1 ligne / SKU vendable)
`sku` (= sku_parent + suffixe variante), `attributs` (taille, couleur, format, parfum…), `gtin` + `gtin_type` (EAN/UPC/ISBN) + `gtin_preuve` — **GTIN légitime seulement** : émis par GS1 au nom du fabricant/marque ou fourni par écrit par le fournisseur autorisé ; jamais inventé, jamais « emprunté » à un autre produit ; à défaut : `gtin = AUCUN` + `exemption_canal` documentée par canal, `mpn_fabricant`, `poids_g`, `dimensions_cm`, `matieres_ingredients_ref` (lien INCI si cosmétique), `pays_origine`, `code_sh_douane` (si connu, sinon INCONNU).

**`offres_fournisseur`** (1 ligne / variante × fournisseur × pays de destination)
`fournisseur_id`, `mode` (POD/dropshipping/affiliation), `prix_unitaire` + `devise`, `frais_expedition` + `delai_min/max_jours` + `transporteur_suivi` (oui/non), `pays_desservis`, `retours_adresse_pays`, `retours_qui_paie`, `moq` (doit = 0/1), `abonnement_requis` (doit = non), `paiement_apres_cliente` (oui/non + délai), `score_15` (voir §6), `preuves` (liens E0–E4), `date_derniere_verification`, `statut_tuple`.

**`conformite`** (1 ligne / variante × pays)
`exigences_categorie`, `inci_complet` (cosmétiques), `etiquette_fr_en` (fichier + validation), `notification_sante_canada` (si applicable, n° ou INCONNU), `certificat_enfant_sku` (norme, organisme, n°, date — par SKU, pas par famille), `avertissements_obligatoires`, `claims_interdits` (aucune allégation santé/beauté non prouvée), `document_preuve`, `date_expiration`.

**`medias`** (1 ligne / fichier)
`sku`, `type` (photo réelle / rendu IA / vidéo), `fichier`, `droits` (propriétaire, licence écrite, canaux/territoires/durée), `photo_reelle_produit_exact` (oui/non). Règle : **une fiche physique vendable exige ≥1 photo réelle du produit exact avec droits écrits** ; un rendu IA ne peut jamais simuler le produit livré.

**`traductions`** — voir §3. **`prix`** — voir §4. **`fiches_canal`** — voir §7. **`commandes / expeditions / retours / grand_livre`** — voir §8–§9.

Champs interdits : prix « estimé » présenté comme réel, délai inventé, avis/notes non réels, stock fictif, GTIN fabriqué, certificat générique copié d'un autre SKU.

---

## 3. Traduction
1. **Base FR + EN** obligatoire pour toute fiche (Canada/Québec : FR d'abord, EN complet, étiquette FR/EN pour cosmétiques). Aucune fiche publiée dans une langue non relue.
2. **Langues de marché ensuite, par vague pays** (ex. ES, IT, DE…) seulement quand le tuple pays est candidat vert — jamais traduire 454 fiches « au cas où ».
3. Pipeline : texte source FR verrouillé (versionné) → traduction (IA en brouillon) → **relecture native humaine** (ou relecteur qualifié) → validation termes réglementés (ingrédients, avertissements, tailles/unités converties) → statut `validee` + nom/date du relecteur. Sans relecture native : statut `brouillon`, non publiable.
4. Glossaire Bella Bay verrouillé (marque, « Certification interne Bella Bay Academy », noms de catégories) pour cohérence ; unités métriques + équivalent local si le canal l'exige.
5. Toute modification du FR source invalide les traductions liées (retour en `a_relire`) — pas de fiche désynchronisée.

---

## 4. Devises et prix par pays — formule du prix livré

Un prix par **(variante × pays × canal × devise)**, jamais une simple conversion du prix CAD. Le prix affiché doit couvrir, dans la devise de vente :

```
Coûts à couvrir (par commande unitaire, devise de vente) :
  C1 produit fournisseur            C5 frais plateforme (commission % + fixe)
  C2 expédition vers la cliente     C6 frais paiement (% + fixe, conversion incluse)
  C3 taxes/droits selon régime      C7 provision retours/remboursements (taux réel, sinon prudente et étiquetée hypothèse)
     (TPS/TVQ, TVA, sales tax,     C8 change : écart de conversion + marge de sécurité change
      droits de douane DDP/DDU)     C9 marge nette plancher (montant ou %, fixé par Samira)
```

**Formule (résolution du prix affiché TTC `P`)** — les frais en % s'appliquent à `P`, donc on divise, on n'additionne pas :

```
P = (C1 + C2 + C3_fixe + C5_fixe + C6_fixe + C7 + C8 + C9_plancher)
    ─────────────────────────────────────────────────────────────────
    (1 − taux_taxe_incluse − C5_% − C6_% − C9_%_si_marge_en_%)

puis : arrondi psychologique local (ex. ,99) → RE-VÉRIFIER que marge nette ≥ plancher après arrondi.
si marge nette < plancher ou < 0 → tuple NON vendable à ce prix/pays/canal (rouge), pas de « on verra ».
```

Règles :
- **Taxes** : régime par pays documenté avant publication (inscription TPS/TVQ, TVA OSS/IOSS, marketplace facilitator, DDP vs DDU). Si le régime est INCONNU → pas de vente dans ce pays. Jamais promettre « taxes incluses » sans preuve du mécanisme.
- **Change** : taux daté + source, révisé à cadence fixe ; écart défavorable absorbé par C8, pas par la marge plancher. Prix figé par marché entre révisions (pas de prix qui bouge chaque jour).
- **Marge nette plancher** : paramètre unique décidé par Samira (montant CAD minimal par commande et/ou % minimal) ; aucun tuple publié sous le plancher, aucune promotion qui passe sous le plancher sans autorisation.
- **Premier dollar prouvé** (définition déjà établie) : net disponible ≥ 1,00 $ CAD après frais et taxes à remettre, produit livré, réconciliation à écart 0,00 $. Tout le système vise ce jalon avant l'élargissement.
- Chaque prix conserve sa **fiche de calcul** (entrées, taux, date, auteur) : un prix sans calcul traçable = prix invalide.

---

## 5. (Réservé — voir fournisseurs §6)

## 6. Fournisseurs locaux/régionaux POD & dropshipping — critères 15/15
Préférence : fournisseur **dans le pays/région de destination** (délai, retours, douane, empreinte) quand il passe les mêmes 15 critères ; sinon régional, sinon international — jamais l'inverse au détriment de la conformité.

Un tuple n'est **vert** que si les 15 sont prouvés par écrit (E2 minimum, §10) :
1. Identité légale du fournisseur vérifiable (nom, pays, contact).
2. Autorisation écrite de revente : SKU, canaux et territoires nommés.
3. Aucun stock à acheter, aucun minimum (MOQ 0/1 à l'unité).
4. Aucun abonnement ni frais caché obligatoire.
5. Prix unitaire écrit par SKU et devise, durée de validité.
6. Expédition directe à la cliente : coût, délai, suivi, pays desservis — écrits.
7. Retours : adresse (pays), qui paie, délai de remboursement — écrits.
8. Photos réelles du produit exact + droits d'utilisation écrits (canaux/territoire/durée).
9. Marque/IP : droit d'utiliser marque, logo, textes — ou produit marque Bella Bay (POD) avec design original.
10. Conformité catégorie : cosmétiques = INCI complet + étiquette FR/EN (+ notification Santé Canada si applicable) ; enfants = certificat par SKU ; autres = normes du pays de destination.
11. GTIN légitime fourni ou exemption canal documentée (jamais inventé).
12. Paiement après paiement cliente (ou commission nette écrite en affiliation) ; aucun prépaiement de stock.
13. Qualité réelle : échantillon reçu/testé ou preuve équivalente avant première vente (IA ne remplace pas le test).
14. Rupture/SLA : notification de rupture, délai de réponse, procédure de désactivation.
15. Fiscal/logistique transfrontalier : taxes, DDP/DDU, qui est importateur de record, données cliente partagées limitées au nécessaire.

Score : `x/15` par tuple ; **inconnu = 0**. Ambre = 12–14 avec plan de fermeture daté ; rouge = <12 ou tout critère 2, 3, 8, 10 non prouvé (critères éliminatoires). Aucun « presque vert » publié.

---

## 7. Fiches par marketplace
- Une fiche = projection du catalogue maître selon le gabarit du canal : titre (limites canal), attributs obligatoires, catégorie canal, images aux specs, prix du §4 pour ce pays/canal, délai et retours **réels du fournisseur**, avertissements légaux.
- Table `fiches_canal` : `sku, canal, pays, langue, id_externe, url, statut_canal (brouillon/soumise/approuvée/refusée/suspendue), motif_refus, date_sync, empreinte_contenu`.
- **Inscription ≠ acceptation ≠ autorisation de vendre** : trois statuts suivis séparément, par canal.
- Contenu : aucun avis fabriqué, aucune allégation non prouvée, aucune photo IA présentée comme réelle, certification Academy toujours « interne » seulement.
- Ordre d'ouverture (rappel, soumis à autorisation) : bellabay.ca d'abord → canaux gratuits compatibles sans stock → marketplaces seulement après premier produit vert et compte en règle (ex. Amazon : compte restreint à régler, pas de double compte ; Fourthwall : Stripe à débloquer).

## 8. Synchronisation commandes / stocks / expéditions / retours
- **Commande** : ingestion par canal → `commande_id` interne unique, idempotence par `id_externe`, états : `recue → payee → transmise_fournisseur → expediee (suivi) → livree → close` ; branches `annulee / remboursee / retour`.
- **Stock** : pas de stock Bella Bay ; disponibilité = signal fournisseur. Sans flux temps réel fiable : disponibilité prudente + désactivation dès rupture signalée ; ne jamais afficher un stock inventé. POD : capacité/délai de production affichés tels que prouvés.
- **Transmission fournisseur** : seulement après paiement confirmé ; données minimales (nom, adresse de livraison, SKU) ; accusé fournisseur exigé, sinon alerte et remboursement cliente selon politique publiée.
- **Expédition** : n° de suivi remonté au canal et à la cliente ; délai réel mesuré vs promis (KPI §9) ; retard > seuil → message cliente + option remboursement.
- **Retours** : procédure par pays publiée avant vente (adresse, frais, délai) ; remboursement seulement selon politique et état reçu, sauf obligation légale contraire ; chaque retour alimente la provision C7 réelle.
- **Rapprochement** : quotidien (quand ventes il y a) : commandes ↔ paiements ↔ versements plateforme ↔ factures fournisseur ↔ taxes à remettre ; écart ≠ 0,00 $ = anomalie ouverte, pas d'élargissement tant qu'elle persiste.

## 9. Bénéfices par pays/SKU et tableaux de bord
Grand livre par commande : prix encaissé, taxes collectées/à remettre, frais plateforme, frais paiement/change, coût produit, expédition, retours, **marge nette réelle** (devise + équivalent CAD au taux du jour). Agrégations : par SKU, par pays, par canal, par fournisseur, par mois.
Tableaux de bord (lecture seule, chiffres datés, jamais de projection présentée comme résultat) :
1. **Vérité commerciale** : ventes prouvées $, net disponible, écart de réconciliation, tuples verts/ambre/rouge (sur 454 réconciliés).
2. **Par pays/SKU** : commandes, marge nette unitaire et totale, taux de retour, délai réel vs promis.
3. **Fournisseurs** : score 15/15, ruptures, délais, litiges.
4. **Canaux** : fiches par statut, refus/suspensions, frais réels vs prévus.
5. **Conformité** : certificats/étiquettes expirant, traductions en attente de relecture, droits photo expirant.
Alertes : marge sous plancher, écart de réconciliation, certificat expiré, rupture fournisseur, compte canal suspendu.

## 10. Preuves E0–E4
- **E0** Idée/capture/liste — aucune valeur commerciale.
- **E1** Source publique (page fournisseur, tarif public) — piste seulement.
- **E2** Écrit du fournisseur/plateforme nommant SKU, prix, canal, territoire, droits, retours — base du vert documentaire.
- **E3** Réel vérifié : échantillon reçu/testé, photo réelle conforme, fiche brouillon acceptée, checkout testé (sans achat non autorisé).
- **E4** Vente réelle livrée et réconciliée : net ≥ 1,00 $ CAD, écart 0,00 $ — seul niveau qui prouve « ça vend ».
Chaque affirmation du système cite son niveau E ; un tableau de bord mélangeant E1 et E4 est interdit.

## 11. Portes d'autorisation (Samira)
| Porte | Déclencheur | Sans autorisation |
|---|---|---|
| G1 | Envoyer un dossier à un fournisseur / ouvrir un compte canal | Rien n'est envoyé ni ouvert |
| G2 | Publier une fiche (chaque canal/pays, premier SKU puis par vague) | Brouillon seulement |
| G3 | Toute dépense : échantillon, abonnement, outil, publicité, GTIN GS1 | 0 $ dépensé |
| G4 | Contrat, exclusivité, engagement de volume, changement bancaire/fiscal | Aucun engagement |
| G5 | Achat test / paiement de bout en bout | Aucun achat |
| G6 | Élargir pays/langue/canal après E4 | On reste au périmètre prouvé |
Chaque porte : demande courte (quoi, coût, risque, preuve E), décision datée consignée. Le silence ≠ oui.

## 12. Séquence d'exécution proposée
1. Réconcilier les 454 → SKU uniques classés (rouge par défaut). 2. Fermer les champs légaux/fiscaux `[À REMPLIR]` du dossier universel. 3. Vague 1 fournisseurs sans stock (G1) → premier tuple 15/15 (E2→E3). 4. Fiche bellabay.ca brouillon FR/EN relue, prix calculé §4 (G2). 5. Paiement test (G5) → E4 premier dollar. 6. Élargir par vagues pays/canal/langue (G6), chaque vague repassant les 15 critères. Jamais l'inverse : pas de traduction de masse, pas d'ouverture de 10 marketplaces à 0 produit vert.

## 13. Blocages actuels
- 454 non réconciliés ; 0 tuple vert 15/15 ; aucun fournisseur confirmé par écrit pour l'unité sans stock au périmètre complet.
- Champs légaux/fiscaux Bella Bay incomplets (NEQ, TPS/TVQ, etc. `[À REMPLIR]`) → bloque marketplaces et régimes de taxes par pays.
- Fourthwall/Stripe bloqué ; compte Amazon restreint à régler ; Facebook/Instagram/Kijiji à connecter/corriger (selon mémoire 22 déc.).
- Marge nette plancher, territoires prioritaires et langues de vague 1 : décisions Samira en attente.
- Échantillons/tests réels : aucune dépense autorisée à ce jour → E3 physique inaccessible sans G3.
