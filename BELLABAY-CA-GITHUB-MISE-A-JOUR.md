# Bella Bay — mise à jour bellabay.ca via GitHub et affichage du site Web partout

**Date d'audit :** 14 décembre 2026, après-midi (America/Toronto)  
**Dépôt :** `Bellabayhair/Bellabay` — description GitHub : « Site web Bella bay »  
**Site :** https://bellabay.ca/ et https://bellabay.ca/academie.html, relus en direct le 14 déc. 2026 vers 19 h 29 UTC  
**Règle d'adresse :** bellabay.ca partout, aucune adresse physique.  
**Limites de cet audit :** lecture GitHub et lecture texte du site seulement. Aucun clic, aucun paiement, aucune connexion à Facebook/Instagram/Stripe/Google, aucune modification en direct, aucune fusion. Un sous-agent générique ne peut pas opérer le navigateur en direct ni modifier les profils connectés de Samira.

---

## 1. Verdict court

1. **Le site a beaucoup avancé sur `main` les 12, 13 et 14 décembre**, bien au-delà de l'état du rapport du 11 décembre. La tête de `main` observée pendant cet audit est `920e116` (14 déc. 18 h 34 UTC), et non plus `54fb59d` du matin.
2. **PR #6 n'est plus ouverte : elle a été fusionnée le 9 décembre.** Les anciennes notes qui la disent « ouverte, non fusionnée » sont périmées.
3. **PR #8, #9 et #10 sont toujours ouvertes.** #9 et #10 sont en brouillon avec « NE PAS MERGER sans validation Samira ». #8 contient 80 fichiers texte du 9 décembre et n'est pas fusionnée.
4. **Les 9 fichiers texte préparés depuis le 9 décembre (933 lignes, 90 485 octets) ne sont toujours pas poussés.** Les approbations de création de branche ont expiré ou été interrompues les 10, 11, 12, 13 et 14 décembre.
5. **Le site en direct affiche des promesses plus fortes que l'état vérifié du 11 décembre** : 258 produits, « trousse complète », « 21 modules vidéo », « 5,0/5 — Avis Google », livraison rapide/mondiale. Or l'état rapporté reste : ventes confirmées 0 $, produit boutique confirmé vendable 0, vidéos 0/21 validées, trousses 0/313, aucun fournisseur confirmé par écrit pour le modèle dropshipping à l'unité. Ces écarts doivent être corrigés ou prouvés avant campagne.
6. **Mission « site Web partout » : non accomplie de façon vérifiable.** Le seul canal où bellabay.ca est confirmé dans le contenu public préparé/publié est LesPAC (description des annonces) et le site lui-même. Google Business Profile, Facebook, Instagram, Pinterest, YouTube et WhatsApp Business : champ « Site Web » **non vérifié** dans cet audit, parce que les comptes ne sont pas connectés ici. Kijiji : aucune annonce publiée, identifiants rejetés le 8 décembre.

---

## 2. GitHub — état vérifié le 14 décembre 2026

### 2.1 Branche principale

- Tête observée : `920e11604a4feaa00663a0dd2078695f26ce933f`, 14 déc. 2026 18 h 34 UTC — « Espace étudiant : bandeau cadenas code étudiant + catalogue 31 vidéos (ajout seulement) ». Le message précise : aucun lien YouTube public complet.
- Racine du dépôt : 88 entrées observées, dont `index.html`, `academie.html`, `academie-en.html`, `academie-it.html`, `academy-internationale.html`, `demande.html`, `contact.html`, `panier.html`, `espace-etudiant.html`, `certificat-cadeau.html`, `langues.html`, `affiliations.html`, `application.html`, `manifest.json`, `manifest.webmanifest`, `feed`, `feeds`, `CNAME`, `.nojekyll`.
- `trousses.html` : présent dans le dépôt via la PR #6 fusionnée (voir ci-dessous); il n'apparaissait pas dans les 80 premiers noms alphabétiques tronqués de la racine, donc son existence repose sur la PR #6 fusionnée et les notes du 9 décembre, pas sur une relecture du fichier dans cet audit.

### 2.2 Travaux récents sur `main` (commits directs, hors PR)

**14 décembre 2026**
- `920e116` 18 h 34 UTC — Espace étudiant : bandeau cadenas code étudiant + catalogue verrouillé 31 vidéos (V01-V21 + E01-E10), mailto code étudiant, retour Academy.
- `d0ed79a`, `7ecb235`, `fc9b4b2` — Grille de paiement au panier : PayPal, Visa, Mastercard, Débit via PayPal sans compte. Stripe et Google Pay non affichés car non actifs/intégrés.
- `596a915` — Application Bella Bay : manifest complet, icônes logo officiel, service worker, page et bouton « Télécharger l'application ».
- `f5965eb` — Flux : JPEG forcé (`format=pjpg`) pour 4 images Shopify servies en AVIF, en réponse à l'avertissement Pinterest. **Cela ne prouve pas que tout le flux Pinterest est corrigé**; l'échéance rapportée reste le 22 décembre 2026 pour les `image_link` PNG/JPEG.
- `22935ec`, `82e910b`, `22f71fa`, `1b95e24`, `d10ae80`, `de57db8` — Affiliations #pub ajoutées par catégories (QP Jewellers, NordVPN, NordPass, Hair & Beauty Canada 10-15 %, etc.).
- `54fb59d`, `f5d26b1` — `langues.html` : menu toutes langues, 5 prêtes (français, anglais, espagnol, italien, portugais), autres en liste d'attente sans paiement.
- `55f8778` — Bella IA : questions carte-cadeau, paiement, service client.
- `8fcad14`, `827fdac` — `certificat-cadeau.html` : montant libre et boutons 50 $, 100 $, 200 $, PDF numéroté après PayPal confirmé, sans expiration.

**13 décembre 2026**
- `9667c48` — Services : ajout de la note 5,0/5 — Avis Google.
- `b1607d5` — Services : avis 5,0/5 non vérifié retiré (plus tôt le même jour; l'ordre réel est retrait 16 h 28 UTC, puis ajout 21 h 07 UTC).
- `745d1a2` — Noël : délais honnêtes, promesse du 10 déc. expirée retirée.

**12 décembre 2026**
- Photos « star coiffure projecteur » boutique et Academy, grandes photos produits et textes vendeurs sur `boutique-academy-usa.html`, `boutique-client-eleve.html`, `academie.html`, vente panier sur ces pages et `demande.html`.

**Conclusion GitHub :** le développement du site se fait surtout par commits directs sur `main` (par Samira ou un autre agent avec accès web GitHub), pendant que les PR de documentation/corrections (#8, #9, #10) restent en attente. Il y a donc deux vitesses : site public qui change vite, corrections honnêtes et documentation qui ne fusionnent pas.

### 2.3 Pull requests — état exact

| PR | État vérifié 14 déc. | Contenu | Action |
|---|---|---|---|
| #10 | **Ouverte, brouillon**, tête `visuel-luxe-2026-12-10` `6272bab`, base `2b6430a`, créée 10 déc. 14 h 07 UTC | Visuel luxe coordonné, `bella-luxe.css`, pages trousses/bella-ia/pinky-security/bb-kids-story/contact/faq harmonisées. « NE PAS MERGER sans validation visuelle Samira sur téléphone » | Validation visuelle Samira sur téléphone, puis rebase sur `main` actuel avant tout merge, car la base date du 10 déc. |
| #9 | **Ouverte, brouillon**, tête `feu-vert-2026-12-10-vague1` `03165b7`, base `2b6430a`, créée 10 déc. 13 h 19 UTC | Widget Bella IA sur 9 pages, pages manquantes `notre-histoire.html` et `conditions.html`, durées harmonisées à 884 h dans academie/academie-faq, trousse « incluse » reformulée honnêtement. `index.html` absent de la PR (push refusé HTTP 413, patch local prêt selon la PR). « NE PAS MERGER sans validation explicite de Samira » | Valider formulations 884 h/trousse, prévisualiser mobile, appliquer le patch index.html par un canal qui accepte 5,7 Mo, rebase, puis merge seulement après validation explicite |
| #8 | **Ouverte, non brouillon**, tête `2026-12-09` `fac0144`, base `1eeb7b9`, créée 9 déc. 17 h 00 UTC | 80 fichiers texte : audit, académie 21 modules, fiches école V01-V21, trousses, ventes, développement des affaires. 2,12 Mio, 19 241 lignes dans les fichiers poussés selon la PR | Décider : fusionner la documentation (aucun fichier site .html de production selon la description) ou fermer si `main` a déjà absorbé l'essentiel par commits directs. Vérifier les conflits, la base est vieille de 5 jours |
| #7 | **Fermée, fusionnée** 8 déc. 18 h 01 UTC, tête `2026-12-08` `4a13065` | 19 fichiers : contrôle ministère, ventes, promotion 60 $ Laval, corrections site, catalogue, ouvrages V05/V18 | Rien |
| #6 | **Fermée, fusionnée** 9 déc. 12 h 49 UTC, tête `trousses-base-2026-12-08` `23b0567` | Page `trousses.html`, trousses de base Coiffure et Esthétique | Corriger les notes périmées; vérifier la page en direct avant de la promouvoir, car prix/disponibilité/paiement de bout en bout restent non vérifiés |
| #5 à #1 | Fermées, fusionnées (3 au 7 déc.) | Corrections Phase 1, machine de ventes v2 et Noël, refonte visuelle Noël et son revert | Rien |

### 2.4 Fichiers en attente de poussée depuis le 9 décembre

- **9 fichiers, 933 lignes, 90 485 octets**, vérifiés absents de `main` le matin du 14 déc. (tête alors `54fb59d`; à revérifier, `main` est maintenant `920e116`) :
  1. `fournisseurs/BROUILLONS-PRINTIFY-SILHOUET-TONE-2026-12-12.md`
  2. `fournisseurs/2026-12-12-selfnamed-trendsi-brouillons.md`
  3. `academie/21-modules/KINOSLIDE-21-MODULES.md`
  4. `academie/21-modules/videos-v05-minute2/VERIFICATION-MINUTE-2.md`
  5. `developpement-affaires/100-occasions/PLAN-CROISSANCE-10K-100K.md`
  6. `developpement-affaires/100-occasions/TABLEAU-100-OCCASIONS.md`
  7. `developpement-affaires/100-occasions/TOP-10-SELECTION.md`
  8. `developpement-affaires/100-occasions/TOP-3-PLANS-LANCEMENT.md`
  9. `trousses/NOVYCO-SUIVI-2026-12-10.md`
- Manifeste, message de commit et corps de PR prêts dans `~/workspace/goals/bella-bay-academy-audit-development-and-launch/hidden_files/2026-12-14.*`.
- Blocage : chaque écriture GitHub demande une approbation fraîche. Séquence = 3 approbations (créer la branche datée, pousser en un commit, créer la PR). Les tentatives des 10, 11, 12, 13 et 14 décembre ont expiré ou été interrompues pendant l'attente, sans approbation en attente après coup.
- **Ce fichier d'audit s'ajoute à la file** : `BELLABAY-CA-GITHUB-MISE-A-JOUR.md` à la racine de `~/workspace/bella-bay/`. La prochaine poussée interactive devrait donc porter **10 fichiers** (les 9 ci-dessus + cet audit), après revérification de leur absence sur le nouveau `main`.
- Aucune PR n'a été créée dans cet audit : sans approbation interactive, elle expirerait comme les précédentes. L'ask unique qui débloque tout : **Samira approuve la création de branche quand la demande apparaît en session interactive**, puis la poussée, puis la PR.

### 2.5 Les « 23 corrections prêtes non publiées » et le compteur incohérent

- Les corrections C-01 à C-10 sont écrites dans `CORRECTIONS-SITE-2026-12-08.md` et `academie/21-modules/CORRECTIONS-SITE.md` : heures 884 h seulement, trousse non complète, annulation/remboursement (paramètres à décider par Samira), taxes, manuels par tome, Tome 3/maquillage, accès par courriel, PayPal manuel/Stripe bientôt, licence, matériel bloqué « théorie seulement ».
- Une partie est entrée dans la PR #9 (884 h et trousse honnête dans academie/academie-faq), toujours en brouillon non fusionnée.
- Le rapport du 11 décembre parle de **23 corrections prêtes non publiées** et d'un **compteur incohérent**. La PR #9 documente le compteur : mentions statiques 258, vrai total code connu alors 379 produits (258 `bbProducts` + 121 `bbExtProducts`), 0/379 fournisseur confirmé, patch compteur généré prêt localement mais `index.html` absent de la PR (HTTP 413).
- En direct le 14 déc., l'accueil affiche toujours **« 258 produits »** à plusieurs endroits. Le compteur n'est donc pas démontré corrigé en direct.

---

## 3. Site en direct — ce qui est affiché le 14 décembre

### 3.1 Accueil https://bellabay.ca/

Vérifié en lecture texte, page de 1 131 lignes :

- Code BELLA −10 % sur services et boutique.
- **258 produits** annoncés, 8 collections, prix CAD.
- **★★★★★ 5,0/5 — Avis Google**, avec avis nommés Amanda, Candy, Elena, Alain T plus bas. Aucune preuve indépendante de ces avis n'a été vérifiée dans cet audit; le 13 déc., un commit a retiré un « avis 5,0/5 non vérifié » des Services, puis un autre a ajouté la note 5,0/5 le même jour.
- Academy : **32 cours, programme complet de 884 heures**, manuels PDF dès 69 $, attestation interne, **21 modules vidéo, 3 manuels, trousse complète**, RAC/RCMO mentionnées pour une reconnaissance officielle au Québec après la formation.
- Coffrets : Pink Luxury 163,97 $, Hair Transformation 244,96 $, Spa at Home 149,97 $, Beauty Essentials 127,27 $, Accessories 122,06 $, Trio Capillaire 99,99 $. Le texte dit honnêtement que chaque article est expédié directement par les fournisseurs, sans stock, et peut arriver séparément.
- Fête/Party : arches, tentes, Halloween, « En stock au Canada · Livraison 1 à 9 jours », images `aosomcdn.com`. Aosom a autorisé par écrit la revente partout sauf Amazon, sans logo ni marques (9 déc.), ce qui couvre la vente sur bellabay.ca; les certificats jouets restent à obtenir via la liste à envoyer à Grace Xu.
- Paiement : « Paiement sécurisé PayPal ou carte bancaire », carte via PayPal sans compte. Stripe/Google Pay non affichés, cohérent avec Stripe non connecté.
- Livraison : « rapide partout au Canada et dans le monde », gratuite, mondiale 7 à 15 jours, express 3 à 5 jours, douane/taxes du pays à la charge de la cliente. Certains produits sur commande 7 à 15 jours.
- Contact affiché : courriel bellabay.coiffure@gmail.com, site bellabay.ca, téléphone/WhatsApp 514-582-2856, lien WhatsApp de suivi.
- **Aucune mention Instagram trouvée dans le texte extrait de l'accueil.** Les liens sociaux, s'ils sont en icônes seulement, ne sont pas vérifiables en lecture texte.

### 3.2 Academy https://bellabay.ca/academie.html

Page relue en entier, 192 lignes extraites. Elle a été simplifiée depuis l'audit du 8 décembre (2 227 lignes alors) :

- **32 cours, 884 h, 21 modules vidéo, Canada + international, diplôme privé Bella Bay Academy.**
- Coiffure 13 cours, 385 h, 4 500 $ CAD. Esthétique 11 cours, 352 h, 3 500 $ CAD, maquillage 36 h inclus. Maquillage seul 36 h, 2 500 $ CAD. Complet 32 cours, 884 h, 10 000 $ CAD.
- Manuels numériques : Coiffure 89 $, Esthétique 89 $, Cosmétologie · Ventes 69 $. **Le 4e tome Gestion à 69 $ et les lots 229 $/289 $ ne sont pas affichés sur cette page relue**; le prix de l'ensemble 229/289 $ reste donc à décider/afficher de façon cohérente.
- Trousse logo BB : « En constitution. Contenu confirmé par écrit avant paiement. Rien promis inclus avant confirmation. » C'est honnête et cohérent avec trousses 0/313, mais contredit l'accueil qui dit « trousse complète ».
- 21 modules listés, mais **numérotation et titres différents des manuels V01-V21** : module 1 « Hygiène et sécurité » alors que le titre exigé par Samira est « Santé, sécurité, hygiène », dans cet ordre, partout. Modules 1-7 coiffure, 8-13 esthétique, 14-17 cosmétologie, 18-21 gestion/ventes.
- Examens : questionnaire 4/5, pratique 14/20, hygiène éliminatoire, code personnel requis, espace élève.
- Inscription : formulaire sur le site, Bella IA génère le dossier, paiement confirmé puis code élève personnel. Modalités, taxes et paiement confirmés par écrit avant tout paiement.
- **Aucune vidéo n'est montrée ni liée sur cette page relue.** « 21 modules vidéo » est une annonce, pas une preuve; vidéos validées : 0/21.

### 3.3 Écarts accueil ↔ Academy ↔ état vérifié

| Sujet | Accueil | Academy | État vérifié/rapporté |
|---|---|---|---|
| Heures | 884 h | 884 h | Cohérent enfin sur ces 2 pages; anciennes mentions 500 h/1 582 h/1 638 h à harmoniser sur EN/IT/FAQ/manuels selon PR #9 |
| Trousse | « trousse complète » | « En constitution, rien promis inclus » | Trousses 0/313; aucune trousse complète confirmée |
| Vidéos | « 21 modules vidéo » | « 21 modules », code requis, aucune vidéo liée | 0/21 validées; V05 minutes 1-2 seulement, 2 min, sans narration parlée |
| Produits | 258 produits, livraison rapide | — | Produit boutique confirmé vendable : 0; compteur code connu 379 selon PR #9; aucun fournisseur confirmé par écrit pour le dropshipping à l'unité |
| Avis | 5,0/5 Avis Google, 4 avis nommés | — | Aucune vente confirmée, aucun avis vérifié de façon indépendante dans cet audit |
| Manuels | PDF dès 69 $, 3 manuels | 89 $/89 $/69 $, pas de lot affiché | Tomes 3-4 en brouillon selon rapport 11 déc.; lot 229/289 $ à décider |
| Paiement | PayPal ou carte | Confirmation écrite avant paiement | PayPal actif, retenue possible 21 jours; Stripe non connecté; panier testé jusqu'à PayPal sans paiement; aucun test de paiement à 1 $ vérifié |

---

## 4. Fait, manquant, bloqué — avec preuves

### 4.1 Fait et vérifié

- Site en ligne sur GitHub/Netlify, `main` actif jusqu'au 14 déc. 18 h 34 UTC, 88 entrées à la racine.
- Academy affichée : 32 cours, 884 heures, 21 modules, diplôme privé seulement.
- Formulaire `demande.html` présent dans le dépôt; page Academy internationale FR/EN/IT (`academie-en.html`, `academie-it.html`, `academy-internationale.html`) présente.
- Coffrets Noël/fêtes et code BELLA −10 % affichés; panier testé jusqu'à PayPal sans paiement (rapport 11 déc., non retesté ici).
- Coloriage enfants et défilé coiffure rapportés faits et vérifiés le 11 déc.; pages enfants présentes dans le dépôt (`enfants.html`, `jeux-enfants.html`, `bb-kids-story.html`).
- PR #6 trousses fusionnée le 9 déc.; PR #7 documentation fusionnée le 8 déc.
- Espace étudiant avec cadenas code étudiant et catalogue 31 vidéos ajouté le 14 déc., sans lien YouTube public complet.
- Application Bella Bay : manifest, icônes, service worker, page de téléchargement ajoutés le 14 déc.
- Certificat-cadeau, langues.html (5 langues prêtes), affiliations #pub ajoutés les 13-14 déc.
- LesPAC : annonce « Coupe + Brushing — 60 $ — Laval » confirmée en ligne le 12 déc.; coffrets cils 49,99 $ #228582599 et capillaire 249,99 $ #228574601 créés le 8 déc., visibilité en direct non revérifiée depuis.
- Aosom : autorisation écrite de revente partout sauf Amazon, sans logo ni marques, 9 déc.
- Search Console : propriété bellabay.ca vérifiée; pages non indexées pour « Autre page avec balise canonique » signalées les 9-10 déc.

### 4.2 Manquant

- **Vidéos : 0/21 validées.** V05 minutes 1 et 2 existent (2 min 00 au total, 6 clips distincts par minute, étapes 1 à 10 montrées au moins une fois), sans narration parlée en français, continuité visuelle imparfaite, enseignes « Salon Academy » et affiches Wella à remplacer. Minute 3 planifiée, non générée. Kinoslide évalué : bon pour la théorie seulement, ne montre pas les mains/cheveux/gestes/outils.
- **Manuels tomes 3-4 en brouillon** (rapport 11 déc.); 29 ouvrages restants après V05 et V18; 42 illustrations décrites, non créées; relecture EN/IT incomplète.
- **Prix de l'ensemble 229 $/289 $ à décider** et à afficher de façon cohérente; la page Academy relue n'affiche ni lot ni tome Gestion.
- **Code élève non testé** de bout en bout; espace étudiant ajouté le 14 déc. mais parcours inscription → paiement → code → vidéos → examens non vérifié.
- **Trousses 0/313**; choix ciseaux gauchers/droitiers non implémenté; vente individuelle de chaque objet non vérifiée.
- **23 corrections prêtes non publiées**, compteur 258 incohérent avec le total code 379 documenté dans PR #9.
- **Titre module 1 faux en direct** : « Hygiène et sécurité » au lieu de « Santé, sécurité, hygiène ».
- **Aucun fournisseur confirmé par écrit** pour le modèle dropshipping à l'unité : Eprolo sans INCI ni devis complet, Selfnamed refuse le Canada, Novyco et Chalut exigent compte/rencontre, Équipro accepte l'expédition directe aux étudiants, Pera wholesale par boîte seulement, Printify prix de base du tote non chiffré et étiquette bilingue non garantie, Silhouet-Tone demande un certificat d'établissement, Mutual sans devis, Hertwill ne livre pas au Canada.
- **Ventes confirmées : 0 $. Produit boutique confirmé vendable : 0.**
- **Avis vérifiés : aucun** de façon indépendante; l'accueil affiche pourtant 5,0/5 Avis Google.
- Pinterest : `image_link` à corriger en URL PNG/JPEG avant le **22 décembre 2026**, sinon certains produits cesseront d'être publiés. Le commit du 14 déc. force le JPEG pour 4 images Shopify; le reste du flux n'est pas démontré corrigé.
- Shopify : authentification à deux facteurs à faire avant le **14 décembre 2026**; aucune confirmation qu'elle l'a été.

### 4.3 Bloqué

- **Facebook, Instagram et Stripe restent à connecter par Samira.** Aucun agent ne doit les connecter à sa place ni demander ses mots de passe dans le chat.
- **Poussées GitHub quotidiennes bloquées** par les approbations qui expirent en run non interactif (10 au 14 déc.). Il faut une session interactive où Samira approuve.
- **PR #9 et #10 bloquées** par la validation visuelle/formulations de Samira et par leur base vieille (10 déc.) face à un `main` qui a beaucoup bougé.
- **Kijiji bloqué** : identifiants sauvegardés rejetés le 8 déc.; aucune annonce publiée. Correction des identifiants dans le coffre sécurisé par Samira requise.
- **CJ Dropshipping : 3 tickets en attente** de réponse dans le portail; Amazon demande une capture d'écran, compte vendeur restreint/désactivé.
- **Paiement** : PayPal actif avec retenue possible de 21 jours; Stripe non connecté; consultation à 49 $ en attente de décisions.
- **Données** : limite hebdomadaire gratuite utilisée à 92 % le 9 déc., réinitialisation le 15 déc. à 9 h 49; privilégier le texte léger jusque-là.

---

## 5. Mission principale — afficher « Site Web : bellabay.ca » partout

Samira veut que partout où il y a les options **Aperçu, Avis, Contact, etc.** — c'est l'interface d'une fiche d'entreprise, typiquement **Google Business Profile** — il y ait aussi **Site Web : bellabay.ca**. Voici l'état par canal, sans inventer ce qui n'a pas pu être vu.

### 5.1 État par canal

| Canal | Profil Bella Bay | Site Web bellabay.ca affiché ? | Preuve / limite |
|---|---|---|---|
| **Google Business Profile** (Aperçu, Avis, Contact…) | **Non vérifié** | **Non vérifié — c'est le point à corriger en priorité** | Search Console bellabay.ca est vérifiée, mais aucune fiche d'entreprise Bella Bay (Laval/Montréal) n'a été retrouvée dans les recherches web de cet audit; les résultats « Bella Bay » sont des homonymes (restaurant à Nice, institut en Belgique, hôtel aux États-Unis). Cela ne prouve pas l'absence de fiche, mais prouve qu'elle ne ressort pas. À vérifier par Samira dans son compte Google |
| **Google Search / Maps** | Site indexé partiellement | bellabay.ca est le site lui-même | Pages non indexées « Autre page avec balise canonique » signalées; avis 5,0/5 affichés sur le site sans lien vérifiable vers la fiche Google dans le texte extrait |
| **Facebook (Page Bella Bay)** | Page existante | **Non vérifié** | Connecteur Facebook non connecté; Facebook reste à connecter par Samira. Le champ Site Web de la Page n'a pas pu être lu |
| **Instagram @bellabay.coiffure** | Compte existant, environ 130 abonnés le 6 déc. | **Non vérifié** | Instagram reste à connecter par Samira; le lien en bio n'a pas pu être lu. Aucune mention Instagram dans le texte de l'accueil bellabay.ca |
| **LesPAC** | Compte actif, 3 annonces créées | **Oui, dans la description** | Annonce service #228623240 : description avec bellabay.ca, WhatsApp, dates; LesPAC a refusé le courriel dans la description. Coffrets #228574601 et #228582599 créés. Le champ « site Web » du profil vendeur, s'il existe, n'est pas vérifié |
| **Kijiji** | Compte tenté, identifiants rejetés | **Non — aucune annonce** | 2 tentatives rejetées le 8 déc., message d'authentification invalide. Rien à afficher tant que Samira n'a pas corrigé les identifiants dans le coffre sécurisé |
| **Pinterest** | Flux produits actif, avertissements reçus | **Partiellement : le flux pointe vers bellabay.ca, domaine revendiqué non vérifié** | Avertissements flux Google Shopping/Pinterest les 12 et 14 déc., échéance 22 déc. pour les images PNG/JPEG. La revendication du domaine bellabay.ca dans Pinterest n'est pas vérifiée |
| **YouTube Bella Bay Academy** | Chaîne à ouvrir/vérifier | **Non vérifié** | 6 playlists préparées, 0 vidéo publiée, 0/21 validées. Description de chaîne prête avec bellabay.ca dans COMPTES-A-OUVRIR.md |
| **WhatsApp Business 514-582-2856** | Numéro de contact public | **Non vérifié** | Lien WhatsApp présent sur bellabay.ca; le profil WhatsApp Business (champ site Web, catalogue) n'a pas pu être lu |
| **GitHub Bellabayhair** | Compte « bella bay », blog www.bellabay.ca observé le 8 déc. | **Oui** | Profil GitHub : blog `www.bellabay.ca`, dépôt « Site web Bella bay » |
| **bellabay.ca lui-même** | En ligne | **Oui** | Courriel, WhatsApp et bellabay.ca affichés; liens sociaux non vérifiables en texte |

### 5.2 Étapes exactes pour ajouter le site Web partout

**A. Google Business Profile — priorité 1, c'est là que sont « Aperçu, Avis, Contact »**
1. Samira se connecte à business.google.com avec le compte Google Bella Bay (bellabay.coiffure@gmail.com ou bella.chamoun001@gmail.com, celui qui détient la fiche).
2. Chercher « Bella Bay » : si la fiche existe, la revendiquer/gérer; sinon « Ajouter votre entreprise », nom **Bella Bay**, catégorie principale salon de coiffure ou école de coiffure, catégories secondaires institut de beauté/formation.
3. **Aucune adresse physique** : choisir « Je livre des biens et services à mes clients » / zone de service Laval et Montréal, masquer l'adresse. L'adresse publique reste bellabay.ca.
4. Dans **Contact** : téléphone 514-582-2856, **Site Web : https://bellabay.ca**, courriel bellabay.coiffure@gmail.com si le champ existe.
5. Vérifier que l'onglet **Aperçu** montre le bouton Site Web, que **Avis** est actif, et ajouter horaires, description avec « Certification interne Bella Bay Academy — Coiffure, Esthétique et Cosmétologie », photos Bella Bay, et le lien Academy https://bellabay.ca/academie.html en lien secondaire si Google le permet.
6. Ne pas afficher de note 5,0/5 sur le site tant que les avis Google réels de cette fiche ne sont pas visibles et comptés.

**B. Facebook — à connecter par Samira**
1. Samira connecte Facebook dans Muse, ou ouvre elle-même la Page Bella Bay dont elle est administratrice.
2. Paramètres de la Page → informations : **Site Web : https://bellabay.ca**, courriel bellabay.coiffure@gmail.com, WhatsApp 514-582-2856, aucune adresse physique, zone Laval/Montréal.
3. Bouton d'action de la Page : « Visiter le site Web » vers https://bellabay.ca, ou WhatsApp pour les réservations, un seul bouton principal.
4. Lier Instagram @bellabay.coiffure dans les paramètres.

**C. Instagram — à connecter par Samira**
1. Samira connecte Instagram, ou ouvre @bellabay.coiffure → Modifier le profil.
2. **Site Web / lien : https://bellabay.ca** (ou https://bellabay.ca/academie.html pendant une campagne Academy, un seul lien principal).
3. Bio : Bella Bay, coiffure/esthétique/maquillage, Laval/Montréal, bellabay.ca, WhatsApp. Compte professionnel gratuit si ce n'est pas fait.

**D. Pinterest**
1. Paramètres → Comptes revendiqués → revendiquer **bellabay.ca** (balise ou fichier de vérification à ajouter au site via GitHub, PR à valider).
2. Corriger les `image_link` du flux en URL PNG/JPEG avant le 22 décembre 2026; vérifier que le commit du 14 déc. (JPEG forcé, 4 images) couvre tout le flux, sinon compléter.
3. Chaque épingle produit doit pointer vers la fiche produit bellabay.ca correspondante.

**E. LesPAC**
1. Déjà fait dans les descriptions : bellabay.ca présent. Vérifier dans « Mes annonces » que #228623240, #228574601 et #228582599 sont visibles en direct.
2. Si le profil vendeur LesPAC a un champ site Web, y mettre https://bellabay.ca. Ne pas recréer les annonces existantes.
3. Attention : le coffret capillaire LesPAC à 249,99 $ ne correspond à aucun coffret du site (Trio 99,99 $, Hair Transformation 244,96 $); corriger le contenu/prix avant de le promouvoir.

**F. Kijiji**
1. Samira corrige d'abord ses identifiants Kijiji dans le coffre sécurisé; ne jamais donner le mot de passe dans le chat.
2. Ensuite seulement, annonce service gratuite avec bellabay.ca dans la description si Kijiji l'autorise. Aosom autorise maintenant la revente partout sauf Amazon, sans logo ni marques, mais les certificats jouets restent à obtenir.

**G. YouTube et WhatsApp Business**
1. YouTube : créer/vérifier la chaîne Bella Bay Academy, description et liens de chaîne avec https://bellabay.ca et https://bellabay.ca/academie.html, 6 playlists préparées, ne publier que des vidéos validées par Samira, une par une.
2. WhatsApp Business : profil → site Web https://bellabay.ca, courriel, description, catalogue avec seulement les produits confirmés vendables.

**H. Sur bellabay.ca lui-même**
1. Ajouter des liens sociaux visibles et lisibles (Facebook, Instagram, Pinterest, YouTube, Google avis) dans le pied de page, en texte et pas seulement en icônes, pour que les clientes et Google fassent le lien.
2. Corriger les écarts du tableau 3.3, le titre « Santé, sécurité, hygiène », le compteur 258, et harmoniser EN/IT/FAQ.
3. Ces changements passent par branche + PR, validation Samira, jamais par modification directe sans validation.

### 5.3 Ce que Samira doit connecter elle-même

- **Facebook** puis **Instagram** : connexion par Samira, ensuite seulement les champs Site Web peuvent être vérifiés et remplis.
- **Stripe** : connexion par Samira; en attendant, ne pas afficher Stripe/Google Pay comme actifs.
- **Google Business Profile** : accès au compte Google propriétaire de la fiche par Samira.
- **Kijiji** : correction des identifiants dans le coffre sécurisé par Samira.
- **Shopify 2FA** avant le 14 décembre 2026 : par Samira, aucune confirmation reçue.

---

## 6. Ce qui peut être rajouté maintenant, sans fusionner

Préparé dans cet audit, rien fusionné, rien publié :

1. **Ce fichier** `BELLABAY-CA-GITHUB-MISE-A-JOUR.md`, à pousser avec les 9 fichiers en attente, total 10 fichiers, en session interactive avec approbations de Samira.
2. **Ordre de traitement recommandé des PR** :
   - D'abord revérifier l'absence des 10 chemins sur le nouveau `main` (`920e116` ou plus récent), pousser, créer la PR documentation.
   - PR #9 : valider les formulations honnêtes 884 h/trousse, prévisualiser, rebase, appliquer le patch compteur/SON-MUET de `index.html` par un canal adapté aux gros fichiers.
   - PR #10 : validation visuelle téléphone par Samira, rebase, merge seulement après.
   - PR #8 : fusionner la documentation du 9 déc. ou la fermer si doublon, après vérification des conflits.
3. **Corrections de contenu à préparer en PR séparée, validation Samira avant merge** : titre « Santé, sécurité, hygiène », accueil « trousse complète » → formulation honnête de la page Academy, compteur produits généré, avis 5,0/5 seulement si prouvés sur la fiche Google, liens sociaux en pied de page, lots manuels 229/289 $ selon la décision de Samira, harmonisation EN/IT/FAQ des heures.
4. **Aucune vidéo complète n'est prétendue exister. Aucun produit n'est présenté comme vendable** dans ce fichier : ventes 0 $, produit confirmé vendable 0, vidéos 0/21, trousses 0/313.

---

## 7. Prochaines actions, par priorité

1. **Samira, en session interactive : approuver la création de branche GitHub** pour pousser les 10 fichiers en attente, puis la poussée, puis la PR. Sans cela, la file continuera d'expirer chaque jour.
2. **Samira : ouvrir Google Business Profile** et vérifier/ajouter **Site Web : https://bellabay.ca** dans Contact, zone de service sans adresse physique. C'est la mission principale demandée.
3. **Samira : connecter Facebook puis Instagram**, puis remplir le champ Site Web https://bellabay.ca sur la Page et dans la bio.
4. **Pinterest avant le 22 décembre 2026** : flux images PNG/JPEG et revendication du domaine bellabay.ca.
5. **Shopify 2FA** : confirmer si fait avant le 14 décembre.
6. **Valider PR #9 et #10** ou demander leur rebase sur le `main` actuel; décider PR #8.
7. **Décider** : prix ensemble manuels 229/289 $, consultation 49 $, paramètres annulation/remboursement C-03, offre maquillage C-06.
8. **Prouver ou retirer** : avis 5,0/5, 258 produits, trousse complète, 21 modules vidéo, livraison rapide, tant que ventes, fournisseurs, vidéos et trousses restent à 0 confirmé.
