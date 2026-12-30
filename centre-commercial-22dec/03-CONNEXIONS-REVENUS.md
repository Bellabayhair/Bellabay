# Bella Bay — Centre commercial en ligne
## Chantier C : Connexions, commandes, livraison, clients et revenus

**Date :** 22 décembre 2026  
**Adresse unique :** https://bellabay.ca — aucune adresse physique.  
**Règle d'or :** aucun frais fixe, aucun stock acheté d'avance, aucun minimum, aucun abonnement, aucune publicité payante, aucun contrat, aucun changement bancaire/financier et aucune publication sensible sans autorisation explicite de Samira Chamoun.

> **Périmètre de ce chantier :** architecture, branchements à préparer, preuves à exiger et ordre d'ouverture.  
> **Non fait ici, volontairement :** paiement, abonnement, contrat, ouverture/ modification de compte bancaire ou financier, envoi d'argent, publication définitive sensible. Ces gestes restent à Samira, un par un.

---

## 1. Vérité de départ au 22 déc. 2026 — ne pas embellir

| Élément | État vérifié | Conséquence |
|---|---|---|
| Ventes confirmées | **0 $** | Aucun revenu n'est prouvé |
| Commissions reçues | **0 $** | L'affiliation n'a encore rien rapporté |
| Produit « vert » prêt à vendre | **0** | Afficher ≠ vendre |
| Paiement de bout en bout testé | **0** | Aucun test à 1 $ vérifié |
| Produits affichés sur bellabay.ca | 258 (audit 14 déc.) | Catalogue vitrine, pas catalogue vendable |
| PayPal | Actif, retenue possible de 21 jours | Encaissement possible, trésorerie à prévoir |
| Payhip | Free, PayPal connecté ; V18 maquillage de mariée publié le 22 déc. après « Publie » de Samira : 29,99 $ CAD, checkout Canada 31,49 $ vérifié **sans achat**, 0 commande | Premier canal digital testable, pas encore prouvé par une vente |
| Stripe / Fourthwall | Versements bloqués (« Setup in progress », vérification demandée, paiements suspendus depuis le 26 oct. 2026 selon l'avis du 20 déc.) ; affiche/tasse/tote Fourthwall cachés | Ne rien vendre par Fourthwall tant que le versement n'est pas débloqué |
| Google Merchant Center CA | 259 produits Canada approuvés, 0 non approuvé à la lecture du 22 déc. | Visibilité Shopping oui, vente prouvée non |
| Pinterest | Flux public `https://bellabay.ca/feed/pinterest-catalogue-254.csv` avec `image_link` .jpg, mais ingestions 18–22 déc. en échec 0/0/0 | Canal non fonctionnel tant que l'ingestion n'est pas verte |
| LinkedIn compagnie | Créée le 21 déc. : linkedin.com/company/bella-bay | Présence B2B, pas un canal de vente |
| ChatGPT merchants | Candidature soumise le 21 déc., sélection en attente | À suivre, rien à promettre |
| Fournisseur 100 % vert | **0** ; Maurina Beauté est le plus avancé (sérum vitamine C 20 % 60 ml, revente, aucun minimum/stock, commission 30 %, photos/vidéos — mais prix CAD, encaissement/expédition, INCI et étiquetage FR/EN manquants) | Aucun dropship ne peut ouvrir avant le dossier vert complet |
| Silhouet-Tone | Blu Stream XV 410136 à 599 $ + base 70 $ + taxes, listage sans stock autorisé sur bellabay.ca ; photos/droits et compte à régler (fermés 24 déc.–4 janv.) | Candidat direct haut de gamme, pas encore vendable |
| Printify | Plan gratuit confirmé (0 $/mois, aucun minimum, paiement par commande) ; prix de base, étiquette bilingue FR/EN et couleur signature non garantis sur le modèle étudié | POD possible seulement produit par produit, après épreuve |

**Conclusion honnête :** le centre commercial existe en vitrine. Le chantier C le transforme en machine à commandes prouvée, canal par canal, produit vert par produit vert.

---

## 2. Architecture du centre commercial — un seul centre, plusieurs portes

```
                    ┌─────────────────────────────┐
   Google Shopping  │                             │  Pinterest / Meta
   ChatGPT merchants│      CATALOGUE CENTRAL      │  Etsy / eBay / LesPAC / Kijiji
   LinkedIn (B2B) ──┤   (source unique de vérité) ├─ Payhip / Gumroad / KDP (digital)
                    │                             │  Affiliation (Awin, FOREO…)
                    └──────────────┬──────────────┘
                                   │
                        bellabay.ca (mobile d'abord)
                                   │
              ┌────────────────────┼────────────────────┐
           Bella AI           Commandes             Clients
        (conseil, panier,   (statuts, preuves)   (compte, historique,
         suivi, relance)                          formations, favoris)
                                   │
              ┌────────────────────┼────────────────────┐
           PayPal             Fournisseur / POD     Livraison + suivi
        (encaissement)       (expédie direct)      (transporteur, retours)
```

**Principe :** on ne saisit jamais un produit deux fois. Le catalogue central alimente bellabay.ca et chaque plateforme par flux. Si un produit n'est pas vert dans le catalogue central, il n'apparaît nulle part en vente.

### 2.1 Catalogue central — fiche unique obligatoire

Chaque produit = une fiche, un SKU Bella Bay, ces champs avant toute diffusion :

1. SKU, nom FR / EN (+ IT, ES quand traduits), catégorie du centre commercial
2. Type de revenu : direct / dropship / POD / affiliation / digital / service / abonnement / formation
3. Fournisseur ou prestataire, contact, preuve écrite d'autorisation de revente
4. Prix d'achat ou commission, prix de vente CAD, taxes, marge nette calculée
5. Qui encaisse, qui expédie, délai réel, pays desservis, frais de livraison cliente
6. Photos/vidéos : droits d'utilisation écrits, fichiers sources
7. Conformité Canada : INCI/ingrédients si cosmétique, étiquetage FR/EN, avertissements, certificats si jouet/électrique
8. Retours : qui paie, adresse de retour du fournisseur, délai de remboursement
9. Stock : « sans stock » confirmé par écrit, ou quantité réelle — jamais inventée
10. Statut : `concept` → `en vérification` → `vert prêt à vendre` → `en vente` → `suspendu`
11. Preuves : lien checkout testé, commande test, suivi, remboursement testé
12. Dernière vérification : date + par qui

**Règle verte :** un produit passe « vert » seulement si les 12 champs sont remplis et prouvés. Un seul champ manquant = pas en vente, sur aucune plateforme.

### 2.2 Flux de diffusion (à brancher dans cet ordre)

| Priorité | Canal | Mode | État / condition d'ouverture |
|---|---|---|---|
| 1 | bellabay.ca | Boutique principale | En ligne ; ne vendre que le vert |
| 2 | Google Merchant Center / Shopping | Flux catalogue | 259 approuvés ; brancher seulement les verts en achat direct |
| 3 | Payhip (+ PayPal) | Digital, formations, livres écran | V18 en ligne ; prouver par 1re commande réelle |
| 4 | Pinterest | Flux CSV | Corriger l'ingestion 0/0/0 avant tout effort créatif |
| 5 | Meta (Facebook/Instagram) | Catalogue + boutique | Comptes à connecter/corriger par Samira |
| 6 | Etsy, eBay Canada, LesPAC, Kijiji | Fiches sélectionnées | Seulement produits verts, frais de transaction uniquement, aucun abonnement |
| 7 | Gumroad, Amazon KDP | Livres/histoires lus sur écran | Digital seulement, pas de fiches imprimables à la maison |
| 8 | Awin, FOREO, affiliations | Liens tracés `#pub` | QP Jewellers approuvé 8–15 % (paiement incomplet) ; FOREO code BELLABAY en attente Canada/commission |
| 9 | ChatGPT merchants | Catalogue IA | Candidature en attente de sélection |
| 10 | Amazon.ca / Walmart | Marketplace | Plus tard : compte Amazon vendeur restreint, cas 24269371901 fermé sans fond réglé |
| — | TikTok Shop Canada | — | Refusé avant 2027 selon l'analyse du 21 déc. |

Chaque flux est généré depuis le catalogue central : même SKU, même prix, même statut. Prix différent selon la plateforme = seulement si les frais de la plateforme l'exigent, et documenté dans la fiche.

---

## 3. Connexions à établir — qui fait quoi

### 3.1 bellabay.ca ↔ PayPal (encaissement principal)

- PayPal actif, connecté à Payhip ; grille PayPal/Visa/Mastercard/Débit via PayPal déjà préparée côté site (14 déc.).
- À prouver : commande test complète → argent reçu → retenue éventuelle (21 jours possibles) → remboursement test → réconciliation à 0,00 $ d'écart.
- Règle trésorerie : tant que la retenue PayPal est possible, ne jamais payer un fournisseur avec de l'argent non libéré. Le modèle visé : fournisseur payable après réception du paiement client quand possible ; sinon marge et délai écrits avant la mise en vente.
- Aucun changement de compte bancaire, de bénéficiaire ou de réglage financier sans Samira en session interactive.

### 3.2 bellabay.ca ↔ Bella AI (le vendeur du centre)

Bella AI n'est pas un gadget : c'est l'employée du centre commercial, 24/7, multilingue.

| Fonction | Ce qu'elle fait | Garde-fou |
|---|---|---|
| Accueil et orientation | Demande le besoin, propose la bonne « boutique » du centre (coiffure, extensions-perruques signature, maquillage, bijoux fantaisie séparés, BB EVERYDAY, Academy…) | Ne propose que des produits verts |
| Conseil produit | Compare, explique INCI/usage/contre-indications depuis la fiche centrale | N'invente ni prix, ni stock, ni délai |
| Panier assisté | Ajoute, applique le code valide, mène au checkout PayPal | Ne prend jamais de numéro de carte dans le clavardage |
| Suivi de commande | Donne le statut et le numéro de suivi dès qu'ils existent | Dit « pas encore expédié » quand c'est vrai |
| Après-vente | Retours, échange, remboursement selon la fiche produit | Escalade à Samira dès qu'il y a litige ou argent à sortir |
| Formation | Oriente vers Academy, manuels, vidéos ; rappelle les objectifs | Certification interne seulement, jamais « diplôme reconnu » |
| Relance douce | Panier abandonné, nouveautés, avec consentement | Aucun envoi sans consentement ; WhatsApp aux consentantes seulement |
| B2B / partenariats | Qualifie salons, écoles, fournisseurs ; prend rendez-vous | Aucun contrat, aucun prix ferme sans Samira |

**Preuve exigée avant ouverture publique de Bella AI :** 20 conversations test (FR/EN) sans prix inventé, sans produit non vert proposé, sans promesse de délai non écrite dans la fiche ; journal des escalades vérifié par Samira.

### 3.3 Commandes — le parcours unique

1. **Panier** sur bellabay.ca (ou plateforme) → prix, taxes, livraison affichés avant paiement, en CAD (et devise locale à l'international, voir §5).
2. **Paiement** PayPal (ou paiement de la plateforme) → confirmation immédiate à la cliente + copie dans le registre des commandes.
3. **Validation** : produit toujours vert ? fournisseur toujours en mesure d'expédier ? Sinon remboursement immédiat et produit suspendu.
4. **Transmission** au fournisseur/POD : commande à l'unité, adresse cliente, sans stock Bella Bay.
5. **Expédition** par le fournisseur → numéro de suivi saisi dans le registre → cliente informée automatiquement.
6. **Livraison** confirmée par le transporteur → délai réel consigné dans la fiche produit (on corrige le délai promis si le réel diffère).
7. **Après-vente** : fenêtre de retour selon la fiche ; remboursement par le canal d'origine ; commission/marge réconciliée.
8. **Réconciliation** : chaque commande = prix payé − frais − coût fournisseur − taxes à remettre = marge nette. Écart toléré : 0,00 $.

**Registre des commandes (un seul tableau, dès la première vente) :** n° commande, date, canal, SKU, cliente, pays, montant payé, frais, coût fournisseur, taxes, marge nette, statut, n° suivi, date livraison, retour/remboursement, preuve (capture ou export). Aucune vente « de mémoire ».

### 3.4 Livraison et retours

- **Qui expédie :** le fournisseur dropship ou le prestataire POD, directement chez la cliente. Bella Bay ne tient pas de stock, pas d'entrepôt.
- **Délais affichés :** uniquement les délais écrits du fournisseur, par pays. Interdit : « livraison mondiale gratuite 7 à 15 jours » généralisée tant qu'elle n'est pas prouvée produit par produit (écart déjà relevé à l'audit du 14 déc.).
- **Frais de livraison :** affichés avant paiement ; « gratuit » seulement si intégré au prix et à la marge.
- **Suivi :** numéro obligatoire pour passer une commande en « expédiée ». Pas de suivi = pas expédiée, on le dit à la cliente.
- **Retours :** adresse et payeur écrits dans la fiche avant la mise en vente ; produit sans solution de retour claire = pas vert.
- **Douanes/international :** droits et taxes à la charge de qui ? Écrit sur la fiche et au checkout, par pays desservi.

### 3.5 Clients — compte et relation

- **Espace cliente** (PR #13 fusionnée le 21 déc. mais page encore 404/non branchée à la vérification) : tableau de bord, profil, commandes, suivi livraisons, favoris, adresses, formations, Pinky, campus. À brancher et tester avant de le promettre.
- **Données minimales :** nom, courriel, adresse de livraison, historique de commandes/formations. Consentements séparés : commande ≠ marketing.
- **Avis :** ne toucher à rien au modèle avis ; ne jamais afficher un avis non prouvé. Le « 5,0/5, 4 avis nommés sans preuve indépendante » relevé le 14 déc. doit être prouvé ou retiré.
- **Codes et cartes-cadeaux :** code BELLA −10 % et certificats 50/100/200 $ préparés côté site ; n'activer que si la marge du produit vert les absorbe et si le remboursement d'une commande payée par certificat est testé.
- **Ambassadrices :** 10 % sur le payé non remboursé, selon le plan du 11 déc. ; paiement seulement après délai de retour écoulé.

---

## 4. Mobile d'abord

La majorité des clientes arriveront par téléphone (Pinterest, Meta, Google). Exigences avant ouverture d'un canal :

- [ ] Fiche produit lisible et achetable sur petit écran : prix, livraison, délai, bouton d'achat visibles sans zoom
- [ ] Checkout PayPal testé sur mobile réel (pas seulement émulateur)
- [ ] Images légères, chargement rapide ; application/manifest et service worker déjà préparés côté site (14 déc.) — à vérifier en production
- [ ] Bella AI utilisable au pouce, réponses courtes, boutons plutôt que longs textes
- [ ] Aucun champ obligatoire inutile au checkout ; adresse autocomplétée si possible
- [ ] Test FR et EN sur mobile avant chaque ouverture de canal

---

## 5. International et multilingue

**Ordre d'expansion :** Québec → Canada → États-Unis → Europe francophone → international, pays par pays, seulement là où le fournisseur livre réellement.

| Couche | Règle |
|---|---|
| Langues | FR d'abord, EN ensuite ; IT et ES quand la traduction est relue nativement (relecture native ES déjà au plan). `langues.html` 5 langues préparée le 14 déc. — ne publier une langue que si fiches, checkout, retours et Bella AI la parlent vraiment |
| Devises | CAD de référence ; affichage local seulement si le taux et les frais sont ceux du paiement réel |
| Étiquetage | FR/EN obligatoire au Canada pour cosmétiques ; pays cible = règles du pays cible, vérifiées avant vente |
| Taxes/douanes | TPS/TVQ et équivalents traités par canal ; jamais « taxes incluses » sans calcul |
| Livraison | Délai et frais par pays dans la fiche ; pays non desservi = produit invisible dans ce pays |
| Formation | Vidéos FR/EN/IT visées ; narration accent français ; ne vendre une langue que si la vidéo de cette langue est validée |

---

## 6. Les 9 moteurs de revenus — sans frais fixes

| # | Moteur | Modèle sans frais fixes | Exemple Bella Bay | Preuve d'ouverture |
|---|---|---|---|---|
| 1 | **Direct** | Marge sur produit listé sans stock, fournisseur expédie | Silhouet-Tone Blu Stream XV 410136 (599 $ + base 70 $ + taxes) une fois photos/droits/compte réglés | Fiche verte + commande test |
| 2 | **Dropship** | Achat à l'unité après paiement cliente, aucun minimum | Maurina Beauté sérum vitamine C 20 % 60 ml, commission 30 % — dossier à compléter | Prix CAD, INCI, étiquette FR/EN, expédition écrits |
| 3 | **POD** (impression à la demande) | Prestataire fabrique/expédie par commande, plan gratuit | Printify gratuit confirmé ; vrais objets livrés BB EVERYDAY, couleurs rose poudré→magenta et doré | Épreuve physique reçue et photographiée |
| 4 | **Affiliation** | Commission % sur vente tracée, 0 stock, 0 encaissement | Awin QP Jewellers 8–15 % ; FOREO code BELLABAY | Lien tracé testé + seuil/paiement écrits |
| 5 | **Digital** | Fichier livré automatiquement après paiement | V18 Payhip 29,99 $ CAD ; livres/histoires lus sur écran | 1re commande réelle + accès livré |
| 6 | **Services** | Prestation vendue à l'acte ou en forfait, livrée par Bella AI + Samira | BB AI Business Solutions pour salons/instituts/PME (premier moteur BB Global choisi) | Pilote payé, livrable accepté |
| 7 | **Abonnements** | Récurrent seulement si valeur mensuelle réelle, annulation simple | Cercle Academy / contenu continu — **à ne lancer qu'après** formations vendables | Test d'inscription + annulation + remboursement |
| 8 | **Formations** | Manuels, vidéos, certification interne Bella Bay Academy | Academy 32 cours/884 h/21 modules affichés ; manuels 89/89/69 $ ; lot 229/289 $ à décider | 1 module complet validé par Samira, accès élève testé |
| 9 | **Partenariats** | Commission, co-création, distribution — jamais de frais d'entrée | Salons, écoles, marques ; propositions Bella Bay Express (Loblaw/Sobeys/Metro) sans réponse de fond au 22 déc. | Entente écrite signée par Samira |

**Interdits transversaux :** abonnement fournisseur pour « débloquer » le fulfillment (Blanka dès 39 $/mois, viaGlamour 99 $ US/mois — refusés), achat de stock, minimum de commande, publicité payante sans autorisation, frais cachés. Un moteur qui exige un frais fixe avant la première vente est écarté ou renégocié.

**Fournisseurs écartés ou bloqués (ne pas rouvrir sans fait nouveau) :** Mutual, Asung, Canada Hair, IVY/MYLANA (refus dropship direct), Costway (candidature refusée), Selfnamed (refuse le Canada), Hertwill (ne livre pas au Canada), Aosom (bellabay.ca seulement tant que la contradiction blogue/courriel n'est pas tranchée ; certificats jouets incomplets).

---

## 7. Preuves de fonctionnement — la porte d'ouverture

Aucun canal, aucun produit, aucun moteur ne s'ouvre sur une promesse. Chaque ouverture exige ses preuves, consignées avec date et capture/export :

### Porte 1 — Produit vert
- [ ] Fiche centrale complète (12 champs, §2.1)
- [ ] Autorisation de revente + droits photos/vidéos par écrit
- [ ] Conformité Canada (INCI, FR/EN, certificats) vérifiée
- [ ] Marge nette positive après frais, livraison, taxes, retours estimés

### Porte 2 — Paiement prouvé
- [ ] Commande test de bout en bout (montant réel, petit) autorisée par Samira
- [ ] Argent reçu, frais et retenue constatés, remboursement test réussi
- [ ] Réconciliation à 0,00 $ d'écart dans le registre
- [ ] **Premier dollar prouvé** = net disponible ≥ 1,00 $ CAD après frais/taxes à remettre, produit livré, écart 0,00 $

### Porte 3 — Livraison prouvée
- [ ] Commande test expédiée avec suivi, reçue dans le délai promis
- [ ] Emballage, étiquette FR/EN et état du produit photographiés
- [ ] Retour test ou procédure de retour écrite et acceptée par le fournisseur

### Porte 4 — Canal ouvert
- [ ] Flux accepté par la plateforme (ex. ingestion Pinterest ≠ 0/0/0)
- [ ] Fiche mobile FR/EN achetée en test depuis le canal lui-même
- [ ] Prix, délai et retours identiques au catalogue central
- [ ] Bella AI répond correctement sur ce produit et ce canal

### Porte 5 — Revenu récurrent (abonnements/partenariats)
- [ ] Inscription, renouvellement, annulation et remboursement testés
- [ ] Entente écrite, commission et délai de paiement écrits
- [ ] Aucun frais fixe avant le premier revenu net

**Rythme :** un produit vert → un canal → une preuve → on élargit. Objectif de fond (50 ventes/jour, 1 000–3 000 exemplaires) = cap de Samira, jamais une prévision à annoncer.

---

## 8. Ordre d'exécution recommandé (sans dépense)

1. **Compléter le dossier Maurina** (prix CAD, encaissement/expédition, INCI, FR/EN) — candidat vert n° 1.
2. **Relancer Silhouet-Tone dès le 5 janv.** (photos/droits, compte) — candidat direct n° 1.
3. **Prouver Payhip/PayPal** par la première commande V18 réelle ; sinon commande test autorisée par Samira.
4. **Corriger l'ingestion Pinterest** et brancher le flux uniquement sur les verts.
5. **Brancher l'espace cliente** (404 actuel) et le registre des commandes avant la première vente physique.
6. **Tester Bella AI** sur les fiches vertes (20 conversations FR/EN) avant ouverture publique.
7. **Débloquer Stripe/Fourthwall** en session interactive Samira (courriel/mot de passe bellabay.coiffure@gmail.com ; Google personnel = mauvais compte) — connecter, pas arrêter.
8. **Connecter Facebook puis Instagram** (plan « autrement »), catalogue Meta limité aux verts.
9. **Affiliation** : compléter le paiement Awin QP Jewellers ; obtenir réponses FOREO Canada/commission/photos.
10. **POD** : une épreuve Printify (ou équivalent gratuit) reçue et validée avant toute fiche BB EVERYDAY en vente.

---

## 9. Décisions qui appartiennent à Samira

- Autoriser la première commande test payante (montant, produit, canal)
- Débloquer Stripe/Fourthwall et tout réglage financier, en session interactive
- Connecter Facebook/Instagram et corriger Kijiji (identifiants dans le coffre sécurisé)
- Prix du lot manuels Academy : 229 $ ou 289 $
- Lancer ou non un abonnement, et son prix, une fois les formations vendables
- Signer tout partenariat ; valider chaque vidéo avant publication

---

## 10. Ce que « ouvert et vérifié » voudra dire

Le centre commercial sera déclaré **ouvert** quand, preuves à l'appui :

- au moins **1 produit vert** vendu et livré via bellabay.ca, payé par PayPal, réconcilié à 0,00 $ ;
- au moins **1 canal externe** (Google, Pinterest, Meta ou Payhip) ayant produit une commande réelle ;
- **Bella AI** répondant sans inventer prix, stock ni délai ;
- l'**espace cliente** montrant commande, suivi et formation ;
- le tout **sans frais fixe, sans stock, sans abonnement** — et chaque nouveau produit passant les mêmes portes.

Tant que ces preuves n'existent pas, le statut officiel reste celui du 22 déc. 2026 : **vitrine en ligne, 0 produit vert, 0 $ de ventes, 0 paiement de bout en bout testé** — et le travail continue, porte par porte.
