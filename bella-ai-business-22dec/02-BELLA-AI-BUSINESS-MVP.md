# Bella AI Business — Projet complet, 8 outils et MVP Bella AI Beauty — 22 décembre 2026

**Chantier 2/3. Document de conception seulement : aucun code déployé, aucun compte créé, aucun contact, aucun abonnement, aucun paiement, aucune publication externe.**

## Suivi visible

- **Procédure :** lecture de l'existant avant réutilisation — `BB-GLOBAL-AI-PREMIER-MOTEUR-22DEC.md`, `BB-GLOBAL-AI-DIRECTION-RAPPORT-22DEC.md`, les 3 fichiers de `bb-global-ai-22dec/` (offre/démo, clients/processus, coûts/marges/phases) et `BELLA-BAY-DIGITAL-50-22DEC.md` — puis conception de la plateforme logicielle libre-service « Bella AI Business » à 8 outils, avec MVP prioritaire Bella AI Beauty.
- **Résultat :** projet complet spécifié (8 outils, plateforme, prix à tester, scénarios, architecture, étapes, critères), prêt à valider par Samira avant tout développement engageant.
- **Vérité : 0 $ de ventes, 0 client payant, 0 produit vert prouvé, 0 paiement de bout en bout testé, aucune division opérationnelle.** La démo « Salon Démo Bella Bay » (scénarios S1–S10, données fictives) est **spécifiée, non construite, non testée**. Tout prix, coût et scénario ci-dessous est une **hypothèse étiquetée à tester**, jamais une prévision ni une garantie.
- **Blocages connus :** encaissement (Stripe Fourthwall « Setup in progress »), adresse postale valide LCAP/CASL à régler (bellabay.ca seul n'est pas présumé suffisant), démo non construite.
- **Prochaine action unique :** A1 — Samira débloque Stripe ou choisit l'alternative, test de paiement autorisé encaissé et réconcilié. Le MVP logiciel ne se vend pas avant cette porte.

> Règle de lecture, reprise du rapport de direction : **projet ≠ prototype ≠ opérationnel ≠ commercialisable ≠ générateur de revenus.** Ce document est un projet. Il ne rend rien fonctionnel, testé ou vendable.

---

## 1. Positionnement : un logiciel, pas un service déguisé

**Bella AI Business** = plateforme logicielle par abonnement (libre-service) qui donne aux salons, instituts et PME un assistant IA personnalisable et 8 outils métier dans un seul compte entreprise, utilisable sur ordinateur et téléphone.

Elle prolonge — sans le remplacer — **BB AI Business Solutions**, le service accompagné déjà spécifié le 22 déc. (premier moteur : Lia/Samira font le travail avec le client). La logique déjà écrite dans `03-COUTS-MARGES-PHASES-EXPANSION.md` §8 tient toujours : le service prouve la demande et les tâches répétées; le logiciel les automatise ensuite. **Anti-déclencheur rappelé : construire le logiciel complet avant d'avoir des clients payants est une dépense, pas un actif.** Ce document prépare donc le MVP et son périmètre; il n'autorise ni ne lance la construction des 8 outils.

### 1.1 Réconciliation des prix — service accompagné vs logiciel libre-service (ne pas confondre)

Deux offres distinctes, deux économies distinctes. Les mélanger serait l'erreur principale à éviter.

| | **Service accompagné** (existant spécifié, 22 déc.) | **Logiciel libre-service** (nouveau, ce document) |
|---|---|---|
| Prix test | Installation **299 $** unique; **99 / 199 / 399 $/mois** | Gratuit; **Pro 19,99 $/mois**; **Business 49,99 $/mois** |
| Qui fait le travail | Lia/Samira : configuration, gabarits, brouillons, rapports, support humain plafonné | Le client lui-même, dans la plateforme; Bella Bay fournit l'outil, les quotas et un support limité |
| Temps humain inclus | Oui, c'est l'essentiel du prix (contribution estimée/client : 99 $→71,41 $; 199 $→125,07 $; 399 $→221,41 $, hypothèses du 22 déc.) | Non, sauf support de base; toute aide humaine est un service séparé |
| Installation | 299 $ (⚠️ perd −71,27 $ en valeur temps au palier 399 $ → 499–599 $ ou périmètre plafonné, décision Samira pendante) | Aucune installation incluse; démarrage guidé dans l'app. Un « onboarding accompagné » peut être vendu en option au tarif service, jamais promis inclus à 19,99/49,99 $ |
| Client visé | Salon qui veut du « fait pour moi » et peut payer 99–399 $/mois | Solo/micro-entreprise autonome qui veut un outil peu cher et se débrouille seule |
| Risque principal | Mur de capacité humaine (1 000 clients service = 1 500 h Lia + 250 h Samira/mois, impossible sans logiciel) | Coût variable par client (API IA, hébergement, paiement, support) qui peut dépasser 19,99/49,99 $ sans quotas stricts |
| État | Offre/démo/prix test spécifiés; 0 client | Concept spécifié ici; 0 ligne de code déployée |

**Règles de coexistence :**
1. Le logiciel à 49,99 $ ne doit **jamais** promettre ce que le service à 199/399 $ inclut (configuration par Bella Bay, brouillons relus, rapports interprétés, support prioritaire). Sinon, cannibalisation et perte sèche.
2. Le service reste le palier premium « fait pour vous »; le logiciel est le palier « faites-le vous-même ». Un client logiciel peut acheter le service en plus; un client service peut migrer vers le logiciel quand il est autonome.
3. Les noms doivent rester distincts pour éviter la confusion déjà signalée le 22 déc. (« incohérence noms de forfaits 99/199/399 à harmoniser ») : côté service, Essentiel/Pro/Avancé sont déjà utilisés — donc côté logiciel, « Pro » et « Business » doivent toujours être présentés avec la mention **logiciel libre-service**, ou renommés (ex. Solo / Entreprise) avant toute offre publique. **Décision Samira requise avant publication des prix.**
4. Tous ces prix sont des **prix test à valider** (volonté de payer réelle inconnue : 0 client payant). Aucun n'est un prix de marché prouvé.

### 1.2 Les 8 outils en un coup d'œil

| # | Outil | En une phrase | Priorité |
|---|---|---|---|
| 1 | **Bella AI Beauty** | Assistant IA du salon/institut : FAQ, demandes, brouillons, suivi | **MVP prioritaire** |
| 2 | **Bella AI Booking** | Demandes et, plus tard, réservations de rendez-vous avec rappels consentis | Après Beauty; intégrations à tester |
| 3 | **Bella AI Marketing** | Brouillons de publications, descriptions, campagnes consenties | Module du MVP en version brouillon |
| 4 | **Bella AI Customer Service** | Tri, réponses types et escalade des demandes clientes | Cœur partagé avec Beauty |
| 5 | **Bella AI Business PME** | Assistant généraliste pour PME de services hors beauté | Après preuve beauté |
| 6 | **Bella AI Website** | Mini-site / page entreprise générée depuis la fiche du compte | Version simple après MVP |
| 7 | **Bella AI Academy** | Formation : parcours, exercices, suivi — certification interne seulement | S'appuie sur l'Academy existante documentée |
| 8 | **Bella AI Kids** | Histoires et activités écran pour enfants, parent acheteur, aucune donnée enfant | Séparé, garde-fous renforcés |

Ordre de construction recommandé : **Beauty (avec Customer Service et Marketing-brouillon intégrés) → Booking-demande → Website simple → Academy → Business PME → Kids**. Construire les 8 en parallèle avant un premier client payant répéterait la dispersion déjà diagnostiquée le 22 déc.

---

## 2. Plateforme commune (les 8 outils partagent la même base)

### 2.1 Ordinateur et téléphone

- **Application web responsive d'abord (PWA)** : même compte, même tableau de bord, utilisable sur ordinateur (configuration, rapports) et téléphone (file d'approbation, réponses rapides). Une PWA évite au départ les frais et délais des boutiques d'applications natives.
- Application native iOS/Android : **plus tard seulement**, si des clients payants la demandent et si le coût (comptes développeur, maintenance, revues) est autorisé. Rien n'est promis à ce sujet.
- Exigences minimales : chargement rapide sur connexion mobile ordinaire, gros boutons tactiles, mode brouillon hors-ligne pour relire (pas d'envoi hors-ligne), accessibilité de base (contraste, taille de texte, navigation clavier sur ordinateur).

### 2.2 Comptes entreprises

- **Un compte = une entreprise** (salon, institut, PME, école, parent pour Kids). Isolation stricte des données entre entreprises : aucune entreprise ne voit les données d'une autre, y compris dans les journaux et les rapports.
- **Rôles** : Propriétaire (facturation, suppression, rôles), Admin (configuration, assistant), Employé (file d'approbation, demandes), Lecture seule (rapports). Droits minimaux par défaut.
- Authentification forte proposée (mot de passe robuste + second facteur), sessions révocables, journal des connexions sensibles.
- Export complet des données de l'entreprise (format lisible, ex. CSV/JSON) et suppression sur demande, selon la politique de rétention écrite (voir §2.5).
- Aucun compte ne doit être créé pour un tiers sans son autorisation; les comptes pilotes se créent avec le salon, jamais à son insu.

### 2.3 Tableau de bord

- Vue d'accueil : demandes en attente d'approbation, demandes sans réponse, rendez-vous demandés (statut honnête : demandé ≠ confirmé), brouillons à relire, usage des quotas du forfait, erreurs/escalades récentes.
- File d'approbation unique : chaque brouillon IA y passe tant que le niveau d'automatisation validé ne permet pas autre chose (voir §6.3).
- Rapports : volumes par sujet et par langue, délais de réponse humains, taux d'escalade, sujets inconnus fréquents (pour enrichir la base approuvée). **Aucun chiffre inventé; aucun « revenu généré par l'IA » sans mesure réelle.**
- Journal d'audit : qui a approuvé quoi, quand, sur quel canal, avec quelle version de la base de connaissances.

### 2.4 Personnalisation de l'assistant

Chaque entreprise configure, sans code :
- Nom de l'assistant, ton (formel/chaleureux), vouvoiement/tutoiement, signature;
- Logo et couleurs (charte Bella Bay rose poudré→magenta/doré pour les gabarits Bella Bay; couleurs du client pour son assistant);
- Services, prix fournis par l'entreprise, horaires, politiques (annulation, no-show, acompte), FAQ approuvées — **versionnées** : chaque réponse peut être reliée à la fiche utilisée;
- Langues activées (voir §2.5/§2.6), sujets interdits ou toujours escaladés (santé, allergie, plainte, remboursement, prix spécial);
- Niveau d'autonomie par type de demande : brouillon toujours / automatique seulement pour des cas étroits testés / jamais automatique;
- Bouton **pause** : suspension immédiate de l'assistant et retour au traitement manuel, à tout moment, par l'entreprise.

Règle héritée des 10 fonctions du 22 déc. : si l'information n'est pas dans la base approuvée, l'assistant dit qu'il ne sait pas et propose un humain. Il n'invente ni prix, ni disponibilité, ni délai, ni avis.

### 2.5 Multilingue

- **Français d'abord** (qualité irréprochable, marché Québec), **anglais ensuite** (Canada). Italien et espagnol seulement quand le support client et la relecture native suivent — règle déjà posée le 22 déc. : pas de vente dans une langue qu'on ne peut pas soutenir.
- Détection de la langue de la demande + choix manuel par la cliente; réponse dans la langue demandée si elle est activée et testée pour cette entreprise, sinon escalade humaine avec message prudent.
- Les gabarits sensibles (consentement, annulation, plainte) sont traduits et relus par un humain, pas générés à la volée sans contrôle.
- Interface de la plateforme : FR puis EN; chaque langue d'interface ajoutée est un engagement de support dans cette langue.

### 2.6 Protection des données (Loi 25, LCAP, transparence IA)

Ceci est un cadre de conception, **pas un avis juridique**; validation par une personne qualifiée avant le premier client payant.

- **Loi 25 (Québec)** : responsable de la protection des renseignements personnels désigné et joignable; collecte minimale et finalités énoncées; consentements séparés par finalité; politique de confidentialité claire en français; évaluation des facteurs relatifs à la vie privée (ÉFVP) avant tout traitement à risque ou transfert hors Québec; registre des incidents et procédure de notification; droits d'accès, de rectification, de retrait et de suppression honorés dans les délais; rétention limitée et suppression programmée; sous-traitants (hébergement, API IA, paiement) listés avec leurs conditions — **aucune donnée cliente réelle envoyée à un fournisseur IA dont les conditions de réutilisation/rétention n'ont pas été lues et acceptées**.
- **LCAP/CASL** : aucun message électronique commercial sans consentement valide (exprès ou tacite documenté), identification de l'expéditeur, mécanisme de désabonnement fonctionnel honoré sans délai, et **adresse postale valide — point bloquant déjà identifié : bellabay.ca seul n'est pas présumé suffisant, et aucun domicile personnel ne doit être publié**. Tant que l'adresse LCAP n'est pas réglée par Samira, la plateforme ne doit envoyer aucun message commercial; les rappels transactionnels (rendez-vous confirmé) restent eux aussi encadrés et consentis par canal.
- **Transparence IA** : l'assistant se présente comme une IA dès le premier échange (mention visible, pas en petits caractères), propose toujours un humain, et ne se fait jamais passer pour Samira ni pour une employée. Contenu généré par IA étiqueté là où la loi ou la plateforme l'exige.
- **Sécurité** : chiffrement en transit et au repos, sauvegardes testées (restauration réellement essayée), accès par rôle, secrets hors du code, journal d'audit, procédure d'incident et de révocation d'accès, test de restauration avant commercialisation.
- **Enfants (Kids)** : aucun compte enfant, aucune donnée personnelle d'enfant, parent acheteur et superviseur, aucun achat intégré, aucune publicité, aucun lien externe non contrôlé (voir §3.8).

---

## 3. Les 8 outils — client, fonctions, existant vs à construire, MVP, données, risques

État de départ commun, honnête : **spécifications et contenus documentés existent; aucun de ces 8 outils n'existe comme logiciel fonctionnel, testé ou commercialisable.** « Existant » ci-dessous veut dire documenté/préparé sur disque le 22 déc., pas en production.

### 3.1 Bella AI Beauty — assistant du salon/institut ⭐ MVP prioritaire

- **Client :** salons de coiffure indépendants (2–10 postes), instituts d'esthétique, spas, studios d'ongles, maquilleuses mariée — segments P1/P2 déjà définis; chaînes/franchises évitées au départ.
- **Fonctions :** réponses FAQ depuis la base approuvée (services, prix fournis, horaires, politiques); tri et résumé des demandes entrantes; brouillons de réponses avec approbation; demandes de rendez-vous structurées transmises à l'humain; brouillons de publications et descriptions; suivi des prospects avec relances seulement si consentement/base légale; rapport périodique (volumes, sujets, escalades, erreurs). C'est la version logicielle des 10 fonctions spécifiées le 22 déc.
- **Existant vs à construire :** *Existant* — les 10 fonctions détaillées (entrées/sorties/contrôle humain), démo S1–S10 spécifiée à données fictives, segments et qualification /16, scripts FR non envoyés, marges du service. *À construire* — tout le logiciel : comptes, base de connaissances versionnée, file d'approbation, moteur de règles/escalade, journal, rapports, facturation. La démo elle-même reste à construire et à exécuter.
- **MVP (périmètre exact en §6) :** compte entreprise + fiche salon + base approuvée + assistant brouillon FR/EN + file d'approbation + demande de rendez-vous structurée (sans confirmation de place) + rapport simple + pause. Aucun envoi automatique au départ.
- **Données :** fiche entreprise, services/prix/politiques fournis par le salon, demandes clientes (nom, coordonnées, service souhaité — minimales), consentements, journaux d'approbation. Aucune donnée de santé détaillée; mention d'allergie/contre-indication = escalade humaine, collecte minimale.
- **Risques :** réponse inventée (prix/dispo) → base approuvée + « je ne sais pas » + approbation; allégations beauté/santé non prouvées → gabarits interdits; confusion service/logiciel → libellés distincts (§1.1); coût IA par client > prix → quotas (§5).

### 3.2 Bella AI Booking — rendez-vous

- **Client :** mêmes salons/instituts; plus tard toute PME sur rendez-vous.
- **Fonctions :** collecte structurée de la demande (service, préférences, coordonnées); proposition de créneaux **seulement** depuis un calendrier réel vérifié; confirmation, annulation/report par la cliente; rappels transactionnels sur canal consenti; politiques no-show/acompte affichées avant confirmation; liste d'attente.
- **Existant vs à construire :** *Existant* — fonction « demandes de rendez-vous » spécifiée en mode collecte seulement, modèle de rappel et scénario démo S3/S5. *À construire* — intégrations calendrier/logiciels de rendez-vous du client, logique anti-double-réservation, fuseaux horaires, rappels réels, acompte/paiement éventuel. **Chaque intégration exige accès client autorisé et test de bout en bout.**
- **MVP :** demande structurée + statut visible (reçue / en attente humaine / confirmée par l'humain / refusée) + modèle de rappel approuvé, envoi contrôlé par l'humain. Pas de réservation automatique, pas d'acompte.
- **Données :** coordonnées, service, créneaux souhaités/confirmés, consentement au canal de rappel, historique d'annulation. Données sensibles par leur nature (habitudes, présence) : rétention courte et accès restreint.
- **Risques :** double réservation, place promise sans calendrier vérifié, rappel envoyé sans consentement (LCAP), no-show imputé à l'outil → statuts honnêtes, confirmation humaine tant que l'intégration n'est pas testée, journal complet.

### 3.3 Bella AI Marketing — contenu et campagnes

- **Client :** salons/instituts et PME qui publient sur les réseaux sociaux et envoient des infolettres consenties.
- **Fonctions :** brouillons de publications/légendes aux couleurs de l'entreprise; descriptions de services/produits depuis des faits fournis et sourcés; calendrier de contenu; idées de promotions honnêtes (conditions écrites); brouillons de campagnes courriel/SMS **uniquement vers des listes consenties** avec désabonnement; réponses types aux avis (brouillon, jamais faux avis).
- **Existant vs à construire :** *Existant* — fonctions publications/descriptions spécifiées en mode brouillon, scripts de prospection FR non envoyés, contenus Bella Bay documentés. *À construire* — générateur dans la plateforme, calendrier, connecteurs de publication directe, gestion des consentements/désabonnements synchronisée, mesure des résultats.
- **MVP :** brouillons seulement (publication, description, réponse à un avis), copie/export pour publication manuelle par l'entreprise. Aucune publication directe, aucun envoi de campagne.
- **Données :** thèmes, photos fournies par l'entreprise avec droits confirmés, ton de marque, listes de consentement (si campagnes plus tard). Aucune photo de cliente sans consentement écrit.
- **Risques :** allégations trompeuses/santé, droits d'image, faux avis, envoi commercial sans consentement ni adresse LCAP → approbation humaine obligatoire, faits sourcés, campagnes bloquées tant que LCAP n'est pas réglé.

### 3.4 Bella AI Customer Service — service à la clientèle

- **Client :** toute entreprise du compte (beauté d'abord, PME ensuite); c'est le moteur partagé derrière Beauty.
- **Fonctions :** accusé de réception, tri par sujet/urgence/sensibilité/langue, résumé, priorité et responsable suggéré; réponses types approuvées; escalade humaine (plainte, remboursement, santé, prix spécial, inconnu); suivi des demandes sans réponse; rapport qualité (escalades, erreurs, délais).
- **Existant vs à construire :** *Existant* — fonctions réponses/tri/rapports spécifiées, règles communes (inconnu = escalade, trace, bouton d'arrêt). *À construire* — boîte de réception unifiée, connecteurs courriel/messageries du client, moteur de règles, file d'approbation, métriques.
- **MVP :** demandes entrant par formulaire de la plateforme + saisie manuelle par l'entreprise; tri + brouillon + approbation + journal. Connexion à la vraie boîte courriel/page sociale = étape ultérieure, avec accès autorisé et testé.
- **Données :** messages clientes, catégories, statuts, délais, approbations. Minimisation : ne pas conserver le contenu complet plus longtemps que nécessaire au service et à la preuve.
- **Risques :** réponse automatique inappropriée, fuite de données entre entreprises, canal connecté sans droits minimaux → brouillon d'abord, isolation multi-entreprise testée, révocation d'accès documentée.

### 3.5 Bella AI Business PME — assistant généraliste PME

- **Client :** petites entreprises de services hors beauté (réparation, entretien, studios, services locaux) — seulement après preuve dans la beauté.
- **Fonctions :** mêmes briques que Beauty/Customer Service/Marketing, gabarits métier génériques : FAQ, demandes de soumission structurées, suivi de prospects, brouillons de publications, rapports. Hors périmètre : comptabilité, paie, caisse/POS (s'intégrer plutôt que réinventer, déjà posé pour Business OS).
- **Existant vs à construire :** *Existant* — concept BB Business OS et son MVP définis, déclencheurs mesurables écrits (20–30 clients payants, ≥70 % de tâches identiques, churn mesuré ≥3 mois). *À construire* — gabarits par métier, vocabulaire, exemples; rien avant le déclencheur ou une preuve équivalente.
- **MVP :** aucun MVP séparé au départ; réutiliser le moteur Beauty avec une fiche entreprise générique quand la demande PME sera prouvée par des clients, pas par une intuition.
- **Données :** comme Beauty, plus demandes de soumission (besoin, budget si volontairement donné). Aucune donnée financière des clientes de la PME au départ.
- **Risques :** dispersion hors du savoir-faire beauté de Samira, promesses métier non maîtrisées, support ingérable → séquence stricte : beauté prouvée d'abord.

### 3.6 Bella AI Website — présence web de l'entreprise

- **Client :** salon/institut/PME sans site ou avec un site désuet; aussi vitrine des autres outils (formulaire de demande, FAQ publique).
- **Fonctions :** mini-site généré depuis la fiche du compte (services, prix fournis, horaires, politiques, photos avec droits, formulaire de demande branché sur Customer Service/Booking); nom de domaine personnalisé plus tard; référencement de base honnête (titres, descriptions, données structurées); versions FR/EN relues.
- **Existant vs à construire :** *Existant* — bellabay.ca en ligne (258 produits affichés selon l'audit du 14 déc., panier jusqu'à PayPal sans paiement prouvé) : c'est le site de Bella Bay, **pas** un générateur de sites clients. *À construire* — gabarits, génération, hébergement multi-entreprise, domaines, certificats, formulaires anti-pourriel.
- **MVP :** page entreprise simple hébergée sous la plateforme (sous-domaine), générée depuis la fiche validée, formulaire de demande structurée. Pas de boutique transactionnelle pour le client au MVP.
- **Données :** contenu public fourni/approuvé par l'entreprise; demandes via formulaire (mêmes règles que Customer Service). Aucune adresse personnelle publiée sans décision éclairée de l'entreprise.
- **Risques :** contenu inexact publié au nom du client, droits d'image, accessibilité/langue (Charte de la langue française), hébergement qui devient un coût fixe → approbation avant publication, gabarits sobres, coûts mesurés par site.

### 3.7 Bella AI Academy — formation

- **Client :** étudiantes et professionnels beauté; salons formant leur personnel; à terme, écoles partenaires — sans aucune promesse de reconnaissance officielle.
- **Fonctions :** parcours par module, leçons et exercices, questions de révision, évaluations des connaissances, suivi de progression, attestations **internes**; assistant tuteur limité au contenu approuvé des manuels (répond depuis le cours, escalade sinon); espace entreprise pour former une équipe.
- **Existant vs à construire :** *Existant* — Academy documentée : 32 cours / 884 h / 21 modules affichés, manuels (tomes 3–4 en brouillon), V05 minutes 1–2 produites et vérifiées mais sans narration parlée FR, **vidéos 0/21 validées**, trousses 0/313, code élève non testé, prix d'ensemble 229/289 $ non décidé. *À construire* — plateforme d'apprentissage (comptes élèves, accès après paiement testé, progression, évaluations), tuteur IA borné au contenu, attestations vérifiables.
- **MVP :** un seul module pilote complet et validé par Samira (manuel + vidéo + exercice + évaluation cohérents, titre module 1 « Santé, sécurité, hygiène » dans cet ordre partout), accès manuel contrôlé, aucun paiement d'élève tant que l'encaissement et l'accès ne sont pas testés de bout en bout.
- **Données :** identité de l'élève, progression, résultats, attestations. Données d'apprentissage = renseignements personnels : minimisation, export, suppression.
- **Risques :** présenter une certification interne comme un diplôme reconnu (interdit : formule « Certification interne Bella Bay Academy — Coiffure, Esthétique et Cosmétologie » seulement), contenu copié d'autres écoles (originaux seulement), vidéo incomplète publiée, tuteur qui invente une technique → validation Samira module par module, sources du tuteur limitées au manuel approuvé.

### 3.8 Bella AI Kids — enfants, écran seulement

- **Client :** le **parent** est l'acheteur et le superviseur; l'enfant utilise sous supervision. Aucun compte enfant.
- **Fonctions :** histoires originales lues sur écran (texte + audio FR), coloriage à l'écran au doigt (priorité 6–12 ans), jeux simples hors ligne; thèmes et couleurs variés; **aucun imprimable maison, aucun bouton impression** (règle BB Kids déjà posée); vrais objets livrés relèvent de la boutique, pas de cet outil.
- **Existant vs à construire :** *Existant* — concept BB Kids (histoire quotidienne 5–7 min visée, coloriage), fiches produits numériques enfants écran seulement (histoires, jeux HTML, coloriages; prix test 4,99–19,99 $), histoire préparée; chaîne YouTube non vérifiée, aucun cahier prouvé en vente. *À construire* — lecteur écran sécurisé, catalogue, contrôle parental, modération du contenu, aucun lien externe.
- **MVP :** une histoire écran complète, relue et validée (texte, images, audio), lue dans un lecteur sans compte enfant, sans publicité, sans achat intégré, sans collecte de données d'enfant; vente seulement après encaissement testé et autorisation Samira.
- **Données :** compte parent seulement (achat, accès); **aucune donnée personnelle d'enfant, aucune voix/image d'enfant collectée, aucun profilage**. Toute fonction conversationnelle pour enfants est hors périmètre au départ (risque disproportionné).
- **Risques :** sécurité des enfants, contenu inapproprié généré, droits d'auteur des histoires/images, promesse « envoyé sur YouTube » sans vérification accès/qualité/droits/sécurité → contenu pré-produit et validé par un humain, jamais généré en direct pour un enfant sans contrôle.

---

## 4. Forfaits logiciel libre-service — hypothèses à tester

**Prix test seulement, en dollars canadiens, taxes en sus recommandées en B2B Québec (décision Samira pendante, déjà D1 le 22 déc.). Aucun abonnement ne doit être vendu avant : encaissement testé, conditions écrites (périmètre, quotas, support, annulation, remboursement, renouvellement), adresse LCAP réglée pour les messages commerciaux, et autorisation de Samira.**

| | **Gratuit** | **Pro — 19,99 $/mois** | **Business — 49,99 $/mois** |
|---|---|---|---|
| But | Découverte, acquisition, démo réelle limitée | Solo / très petite entreprise autonome | Salon/institut avec équipe |
| Comptes/utilisateurs | 1 entreprise, 1 utilisateur | 1 entreprise, jusqu'à 2 utilisateurs (hypothèse) | 1 entreprise, jusqu'à 5–10 utilisateurs (hypothèse) |
| Outils | Beauty limité (FAQ + brouillons), page démo | Beauty + Customer Service + Marketing brouillon + Booking-demande | Pro + Website simple + rapports avancés + rôles |
| Quota IA (hypothèse à calibrer) | Très bas, ex. 30 brouillons/mois | Ex. 300 brouillons/mois | Ex. 1 500 brouillons/mois |
| Langues | FR | FR/EN | FR/EN (+ langues soutenues) |
| Approbation humaine | Toujours | Toujours; automatique étroit seulement après tests | Idem, réglages par type de demande |
| Support | Documentation seulement | Courriel, délai annoncé | Courriel prioritaire, délai annoncé |
| Ce qui n'est **pas** inclus | Envoi réel, réservation confirmée, publication directe | Configuration par Bella Bay, rédaction relue, campagnes envoyées | Idem + aucun « fait pour vous » (c'est le service 99/199/399 $) |

- **Les quotas sont la condition de survie du modèle** : sans plafond d'usage IA et de support, un seul client intensif peut coûter plus que 49,99 $. Quotas affichés avant l'achat, compteur visible, dépassement = pause ou palier supérieur, jamais de facture surprise.
- Annulation simple en ligne, sans rétention forcée; export des données avant fermeture; renouvellement automatique seulement avec accord clair et rappels conformes.
- Rabais annuel éventuel : plus tard, seulement si la rétention réelle le justifie; aucun prépaiement poussé avant preuve de valeur.
- Le gratuit doit coûter presque rien à servir (quota bas, aucun support humain) sinon il devient une perte d'acquisition non mesurée.

### 4.1 Scénarios bruts à 49,99 $ — arithmétique, pas des prévisions

Hypothèse simplificatrice demandée : **tous** les clients payants au forfait Business 49,99 $/mois, **avant** frais de paiement, taxes à remettre, coûts IA/hébergement, support, remboursements, churn et impôts. Le mix réel (gratuit/Pro/Business) donnera un revenu par client inférieur.

| Clients payants à 49,99 $ | Revenu brut mensuel | Revenu brut annualisé (×12) |
|---:|---:|---:|
| 100 | 4 999,00 $ | 59 988,00 $ |
| 500 | 24 995,00 $ | 299 940,00 $ |
| 1 000 | 49 990,00 $ | 599 880,00 $ |
| 10 000 | 499 900,00 $ | 5 998 800,00 $ |

Lecture honnête :
- Ces montants sont du **chiffre d'affaires brut hypothétique**, pas du bénéfice, pas du patrimoine, et ils supposent 100 à 10 000 clients **payants et retenus** — aujourd'hui : **0**. Acquérir 10 000 salons/PME payants exigerait marketing, support, infrastructure et conformité à une échelle qui n'existe pas encore; le coût d'acquisition n'est pas inclus ci-dessus.
- À titre de comparaison interne : 100 clients service à 199 $ = 19 900 $/mois bruts, mais avec des heures humaines impossibles à grande échelle; 1 000 clients logiciel à 49,99 $ = 49 990 $/mois bruts, tenables seulement si le coût variable par client reste très inférieur au prix (§5).
- Aucun scénario ne doit être présenté à un client, partenaire ou investisseur comme un revenu attendu.

---

## 5. Architecture et coûts — 0 $ existant d'abord, gratuit non garanti

### 5.1 Ce qui peut se faire avec l'existant à 0 $ (préparer et démontrer)

Repris et adapté de l'analyse du 22 déc. : bellabay.ca existant, courriel existant, documents/tableurs, gabarits FR/EN, formulaire de demande structuré, registre de prospects/demandes contrôlé, calendrier de contenu, rapport modèle alimenté manuellement, démo à données fictives hors production.

**« Gratuit » ne veut pas dire illimité, permanent, ni adapté aux données réelles** : quotas, conditions d'utilisation, localisation des données, absence de garantie de service et changements de prix des fournisseurs peuvent fermer la porte sans préavis. Aucune donnée cliente réelle ne doit transiter par un outil gratuit dont les conditions de confidentialité n'ont pas été lues. **L'exploitation gratuite d'un logiciel multi-entreprises avec données réelles n'est pas garantie et ne doit pas être promise.**

### 5.2 Architecture cible du MVP (à construire, rien n'est déployé)

1. **Interface** : application web responsive/PWA (ordinateur + téléphone), FR/EN.
2. **Comptes et rôles** : authentification, isolation stricte par entreprise (testée), journal d'audit.
3. **Base de connaissances versionnée** : fiches services/prix/politiques/FAQ approuvées par l'entreprise; chaque brouillon cite intérieurement la fiche utilisée.
4. **Moteur de règles** : sujets sensibles, mots déclencheurs, langues activées, heures, niveaux d'autonomie, escalade, pause.
5. **Passerelle IA** : un seul point d'appel au fournisseur IA, avec quotas par entreprise, journal des coûts par client, filtrage des données envoyées (minimisation), et possibilité de changer de fournisseur sans réécrire la plateforme.
6. **File d'approbation** : brouillons, statuts, approbateur, historique.
7. **Données** : base de données avec sauvegardes et restauration testée, chiffrement, rétention/suppression programmées, export par entreprise.
8. **Facturation** : seulement après A1 et autorisation — pages de paiement du processeur, taxes configurées, reçus, annulation, remboursement testés de bout en bout.
9. **Observabilité** : erreurs, délais, coûts IA par client, alertes de quota; aucun tableau de bord de vanité.

Choix technologiques précis (hébergeur, base de données, fournisseur IA) : **à décider au moment de construire**, sur devis et conditions lues, propriété du code et des données au nom de Bella Bay/Samira. Voies déjà chiffrées en hypothèses le 22 déc. pour Business OS : interne assistée IA (temps surtout, hébergement 25–200 $/mois), pigiste/agence MVP (15 000–60 000 $ ponctuel, très variable), no-code (50–300 $/mois d'outils, dépendance). Aucune voie n'est engagée.

### 5.3 Coûts hypothèses étiquetées (à re-vérifier avant tout engagement)

| Poste | Hypothèse de départ | Déclencheur / remarque |
|---|---|---|
| Hébergement + base de données | 0 $ en démo fictive; 25–200 $/mois au départ en production (fourchette du 22 déc.) | Dès qu'il y a des données réelles; croît avec l'usage |
| API IA | À l'usage, inconnu tant que non mesuré; à modéliser par brouillon et par client | Quotas par forfait obligatoires; mesurer dès le pilote |
| Paiement | Hypothèse 22 déc. : carte Canada 2,9 % + 0,30 $ sur le TTC (à re-vérifier) | Sur 49,99 $ + taxes QC (57,48 $ TTC) ≈ 1,97 $ de frais; sur 19,99 $ + taxes (22,98 $) ≈ 0,97 $. Taxes collectées ≠ revenu |
| Courriel/SMS/messagerie | À l'usage, selon fournisseur | Seulement avec consentements et LCAP réglé |
| Automatisation/connecteurs | 20–100 $/mois (hypothèse 22 déc.) | Seulement si tâche manuelle > 5 h/mois prouvée |
| CRM/support/comptabilité | 0–60 $/mois selon poste (hypothèses 22 déc.) | Dès les premiers revenus récurrents |
| Juridique/assurance | Ponctuel, à deviser | Avant premier contrat payant et hébergement de données clientes |
| Support humain | Le poste caché : plafonds écrits par forfait | Un client « illimité » à 19,99 $ détruit la marge |

**Sensibilité coût IA/support par client Business (49,99 $, avant frais de paiement et fixes)** — purement arithmétique : coût variable de 5 $/client → 44,99 $ restants; 15 $ → 34,99 $; 30 $ → 19,99 $; 49,99 $ → 0 $. Au forfait Pro 19,99 $, un coût variable de 15 $ ne laisse que 4,99 $ avant tout le reste : d'où quotas bas et support limité, ou prix à revoir après mesure réelle. **Aucune marge logicielle n'est prouvée tant qu'un pilote réel n'a pas mesuré usage, support et churn.**

Règle inchangée : aucun abonnement, outil payant, contrat ou dépense sans autorisation de Samira; un outil payant doit prouver qu'il remplace plus d'heures valorisées qu'il ne coûte.

---

## 6. Première version réellement fonctionnelle — MVP Bella AI Beauty

### 6.1 Périmètre inclus (et seulement celui-là)

1. Compte entreprise (1 salon pilote type) avec rôles Propriétaire/Admin/Employé, connexion sécurisée, pause de l'assistant.
2. Fiche salon : services, prix fournis, horaires, politiques, FAQ approuvées, ton, langues FR/EN, sujets toujours escaladés — versionnée.
3. Assistant en mode **brouillon** : reçoit une demande (formulaire plateforme ou saisie par le salon), détecte langue/sujet/sensibilité, propose une réponse depuis la base approuvée ou escalade (« je ne sais pas » + humain), mention IA visible.
4. Demande de rendez-vous structurée transmise à la file humaine avec statuts honnêtes (reçue/en attente/confirmée par l'humain/refusée). **Aucune place confirmée par l'IA.**
5. Brouillons Marketing de base : publication et description depuis des faits fournis, approbation avant tout usage, export/copie manuelle.
6. File d'approbation unique + journal d'audit (qui, quoi, quand, quelle fiche).
7. Rapport simple : volumes, sujets, langues, escalades, demandes sans réponse, erreurs consignées.
8. Quotas d'usage visibles, export des données de l'entreprise, suppression sur demande.
9. Interface responsive ordinateur/téléphone, FR d'abord, EN ensuite.

### 6.2 Hors périmètre MVP (à ne pas promettre)

- Envoi automatique de réponses, courriels, SMS ou messages; publication directe sur les réseaux sociaux.
- Réservation confirmée automatiquement, synchronisation calendrier, acompte ou paiement par la cliente du salon.
- Connexion aux boîtes courriel/messageries réelles du salon (étape ultérieure, accès autorisé + tests).
- Campagnes marketing envoyées, relances commerciales automatiques.
- Voix, avatar, vidéo, imitation d'une personne; conseil santé/beauté personnalisé.
- Les 7 autres outils au-delà des brouillons intégrés ci-dessus; application native; multi-succursales.

### 6.3 Niveaux d'autonomie — progression seulement sur preuves

| Niveau | Description | Condition d'activation |
|---|---|---|
| N0 Démo | Données fictives « Salon Démo Bella Bay », aucun envoi réel | Étiquetage visible; scénarios S1–S10 exécutés avec journal d'erreurs |
| N1 Brouillon | L'IA propose, l'humain approuve et envoie | Base approuvée par le salon; pilotes formés à la file d'approbation |
| N2 Automatique étroit | Réponses automatiques seulement pour des FAQ précises, testées, journalisées | Taux d'erreur mesuré faible sur N1, procédure d'arrêt testée, accord écrit du salon |
| N3 Intégrations | Calendrier, canaux réels, rappels envoyés | Chaque intégration testée de bout en bout, consentements et LCAP en règle |

On ne saute pas de niveau. Le retour à N1/N0 (pause) doit toujours être possible immédiatement.

### 6.4 Étapes de développement, test, pilotes, correction, abonnements

Chaque étape se termine avant la suivante; aucune étape engageante sans autorisation de Samira.

1. **Validation du présent périmètre par Samira** (prix test, noms de forfaits, MVP) — décision, pas développement.
2. **Porte A1 encaissement** : Stripe débloqué ou alternative choisie par Samira, paiement test autorisé encaissé et réconcilié (frais/taxes/remboursement constatés). Sans A1, pas d'abonnement vendable.
3. **Démo construite** : Salon Démo Bella Bay, S1–S10 exécutés, journal d'erreurs, critères de réussite du 22 déc. (aucune donnée réelle, aucun envoi réel, escalades correctes, spectateur capable de dire ce qui est fictif/à construire).
4. **Prototype MVP** : périmètre §6.1 seulement, données fictives d'abord, tests d'isolation entre entreprises, de pause, d'export/suppression, de restauration de sauvegarde.
5. **Tests internes** : scénarios normaux, inconnus, sensibles (allergie, plainte, remboursement), langues FR/EN, téléphone et ordinateur, quotas, erreurs du fournisseur IA (panne = message prudent + humain, jamais d'invention).
6. **Salons pilotes** : petit nombre (proposition : 3 salons, à valider), recrutés seulement après autorisation de contact, consentement écrit, périmètre et durée écrits, niveau N1 brouillon, aucune promesse de résultat; mesure des heures, erreurs, escalades, satisfaction, usage IA réel par client.
7. **Correction** : journal d'erreurs priorisé, correctifs, re-tests; si les erreurs ou le coût par client dépassent les seuils fixés d'avance, on corrige le périmètre ou le prix avant de vendre — on ne vend pas pour découvrir.
8. **Préparation commerciale** : conditions d'abonnement écrites, politique de confidentialité, adresse LCAP réglée, support et délais annoncés, page de prix honnête (quotas, exclusions, taxes), facturation récurrente testée de bout en bout (inscription, renouvellement, échec de paiement, annulation, remboursement).
9. **Abonnements ouverts seulement après autorisation explicite de Samira**, vague par vague, avec plafond de clients tant que le support n'est pas dimensionné.
10. **Expansion outil par outil** (Booking intégré, Website, Academy, Business PME, Kids) seulement sur demande prouvée et portes franchies, jamais les 8 en bloc.

### 6.5 Critères : fonctionnel, testé, commercialisable

**Fonctionnel** (le logiciel fait ce qui est écrit, en environnement contrôlé) :
- [ ] Compte, rôles, fiche salon versionnée, assistant brouillon FR/EN, file d'approbation, demande de rendez-vous structurée, rapport, pause, export — tous utilisables sur ordinateur et téléphone.
- [ ] L'assistant répond depuis la base approuvée ou escalade; il n'invente ni prix, ni disponibilité, ni politique.

**Testé** (preuves, pas impressions) :
- [ ] S1–S10 exécutés avec journal d'erreurs et correctifs re-testés.
- [ ] Isolation entre entreprises vérifiée (aucune fuite croisée), restauration de sauvegarde essayée, pause testée, quotas testés, panne IA simulée.
- [ ] Pilotes réels au niveau N1 avec mesures : erreurs, escalades, heures de support, coût IA par client.
- [ ] Accessibilité et affichage téléphone vérifiés sur appareils réels ou émulation fidèle.

**Commercialisable** (peut être vendu sans risque indu) :
- [ ] A1 franchie : encaissement, taxes, remboursement et annulation testés de bout en bout et réconciliés à écart 0,00 $.
- [ ] Conditions écrites relues : périmètre, quotas, support, prix taxes en sus/incluses tranché, renouvellement, annulation, remboursement.
- [ ] Loi 25 : responsable désigné, politique publiée, ÉFVP faite si requise, sous-traitants listés, rétention/suppression en place. LCAP : consentements, identification, désabonnement, **adresse postale réglée**.
- [ ] Transparence IA visible dans le produit et la page de vente; aucune promesse interdite (§7).
- [ ] Support dimensionné et plafonds écrits; autorisation explicite de Samira pour ouvrir les abonnements.

Tant qu'une case « commercialisable » manque, le statut honnête est : **projet/prototype, non vendable**.

---

## 7. Ce qui ne doit pas être promis

- **Aucun rendez-vous réel confirmé, aucun paiement réel, aucun envoi réel** (courriel/SMS/message/publication) tant que l'intégration correspondante n'est pas branchée **et** testée de bout en bout avec le salon concerné. Une demande reçue n'est pas une place réservée.
- **Aucun résultat commercial garanti** : ni ventes, ni clientes, ni avis, ni classement, ni revenu. On mesure des indicateurs convenus; on ne promet pas leur niveau.
- **Aucune autonomie totale de l'IA** : contrôle humain par défaut, approbation des brouillons, escalade des sujets sensibles, pause toujours disponible. L'IA ne remplace ni le jugement du salon, ni Samira.
- **Aucun prix, disponibilité, délai, ingrédient ou bénéfice santé** non fourni et vérifié par l'entreprise; aucune allégation beauté/santé non prouvée.
- **Aucune certification reconnue** pour Academy : certification interne Bella Bay Academy seulement, sans diplôme ni reconnaissance ministérielle annoncés.
- **Aucune donnée d'enfant collectée, aucun compte enfant, aucune conversation IA libre avec un enfant** dans Kids au départ.
- **Aucune exploitation « gratuite pour toujours »**, aucun quota illimité, aucun support illimité à 19,99/49,99 $.
- **Aucun partenariat, logo client, témoignage ou chiffre de performance** qui n'existe pas; la démo reste étiquetée fictive partout.
- **Aucun message commercial** sans consentement valide et adresse postale LCAP réglée; bellabay.ca seul n'est pas présumé suffisant.
- **Aucun abonnement, contrat, compte, contact ou publication externe** sans autorisation de Samira — ce document n'en crée aucun.

---

## 8. Risques principaux et garde-fous (synthèse)

| Risque | Garde-fou |
|---|---|
| Construire 8 outils avant un client payant (dispersion déjà diagnostiquée) | MVP Beauty seul; portes séquentielles; déclencheurs mesurables pour la suite |
| Coût IA/support > 19,99/49,99 $ | Quotas durs, compteur visible, coût par client mesuré dès le pilote, prix révisable avant vente |
| Cannibalisation du service 99/199/399 $ | Libellés et périmètres distincts; le logiciel exclut le « fait pour vous » |
| Erreur IA devant une vraie cliente | Brouillon d'abord, base approuvée, escalade, journal, pause |
| Données personnelles / Loi 25 | Minimisation, isolation, ÉFVP, sous-traitants lus, rétention, export/suppression |
| LCAP sans adresse postale | Aucun envoi commercial tant que non réglé; consentements documentés |
| Encaissement bloqué (A1) | Aucune vente d'abonnement avant test encaissé/réconcilié |
| Fournisseur gratuit qui ferme/change ses conditions | Passerelle IA interchangeable, export des données, aucun verrouillage sans sortie |
| Support ingérable à bas prix | Plafonds écrits, documentation, vagues de clients plafonnées |

## 9. Décisions demandées à Samira (une à la fois)

1. **A1** : Stripe ou alternative, et quand — blocage n° 1, inchangé.
2. Valider le **périmètre MVP Beauty** (§6.1/6.2) et l'ordre des 8 outils.
3. Valider ou ajuster les **prix test logiciel** Gratuit / 19,99 $ / 49,99 $ et leurs quotas; trancher les **noms de forfaits** pour ne pas confondre avec le service Essentiel/Pro/Avancé 99/199/399 $.
4. **Adresse postale LCAP** sans publier un domicile personnel.
5. Taxes **en sus ou incluses** sur les prix logiciel (et service).
6. Installation service 299 $ au palier 399 $ : 499–599 $, périmètre plafonné, ou lancement subventionné assumé (décision pendante du 22 déc.).
7. Autorisation, le moment venu seulement : construire la démo, puis contacter des salons pilotes (nombre et canal), puis ouvrir les abonnements.

## Annexe — Sources internes réutilisées (lues le 22 décembre 2026)

- `~/workspace/bella-bay/BB-GLOBAL-AI-PREMIER-MOTEUR-22DEC.md` — premier moteur, prix test service, portes A1 et suivantes.
- `~/workspace/bella-bay/BB-GLOBAL-AI-DIRECTION-RAPPORT-22DEC.md` — états réels, définitions projet/prototype/commercialisable, blocages.
- `~/workspace/bella-bay/bb-global-ai-22dec/01-OFFRE-DEMO.md` — 10 fonctions, démo S1–S10, conformité Loi 25/LCAP/transparence IA.
- `~/workspace/bella-bay/bb-global-ai-22dec/02-CLIENTS-PROCESSUS-VENTE.md` — segments, qualification /16, processus pilote (scripts non envoyés).
- `~/workspace/bella-bay/bb-global-ai-22dec/03-COUTS-MARGES-PHASES-EXPANSION.md` — hypothèses de coûts/marges, Business OS phase 2, portes.
- `~/workspace/bella-bay/BELLA-BAY-DIGITAL-50-22DEC.md` — produits numériques beauté/B2B et enfants écran seulement, garde-fous Kids.

**Verdict :** Bella AI Business est un projet complet et cohérent sur papier — 8 outils, une plateforme, un MVP Beauty net, des prix test réconciliés avec le service accompagné. Il ne vaut rien commercialement tant que A1, la démo construite/testée, l'adresse LCAP et un pilote mesuré ne sont pas franchis. **Prochaine action unique : A1.**
