# Bella Bay Academy — Tâche 2/4
## Manuels, exercices, examens, espace étudiant / enseignant — spécification du système complet
### 22 décembre 2026 — Samira Chamoun, bellabay.ca

> **Suivi visible**
> - **Procédure :** lecture de l'existant dans `~/workspace/bella-bay/academie/` (notamment `SYSTEME-ENSEIGNEMENT-COMPLET-22DEC.md`, `CADRE-PEDAGOGIQUE.md`, `MANUELS-LANGUES-BEAUTE-TECHNO-22DEC.md`, dossier `21-modules/`) puis spécification sans écraser ni republier l'existant. Aucun achat, abonnement, publication ni contact externe.
> - **Étapes :** 1) état vérifié 2) structure manuel 3) PDF/physique même pagination 4) traductions 5) exercices 6) évaluations/examens/pratique 7) seuils 8) espace étudiant 9) espace enseignant 10) architecture gratuite 11) sécurité d'accès 12) existe vs à construire.
> - **Résultat vérifié :** ce document de spécification, fondé sur les fichiers présents au 22 déc. 2026. Il ne prouve ni un manuel final, ni une vidéo validée, ni un accès étudiant fonctionnel.
> - **Blocage :** aucun PDF/EPUB final relu; tomes 3-4 en brouillon; vidéos 0/21 validées; espace étudiant mergé PR #13 mais déploiement à revérifier; code élève non testé; paiement non testé de bout en bout.
> - **Prochaine action :** valider un pilote complet de bout en bout (1 module : manuel relu → PDF → exercices → quiz → pratique photo → examen blanc → accès étudiant/enseignant testé) avant de généraliser aux 21 modules. Voir §12.

> **Règles non négociables**
> - **Certification interne seulement** : « Certification interne Bella Bay Academy — Coiffure, Esthétique et Cosmétologie » (et déclinaisons par formation). Jamais DEP, diplôme reconnu, accréditation ministérielle/québécoise/italienne/internationale, ni emploi garanti sans document officiel vérifié.
> - Module 1 = **« Santé, sécurité, hygiène »**, dans cet ordre, partout : manuel, vidéo, site, fichier, examen.
> - **Le manuel enseigne, la vidéo démontre dans le même ordre, l'étudiante pratique, l'évaluation vérifie.** Aucun maillon ne remplace l'autre.
> - Contenu **100 % original Bella Bay** : aucun texte, exercice, image, vidéo ou grille copié d'une autre école ou d'un examen officiel.
> - Adresse publique : **bellabay.ca** seulement, aucune adresse physique.
> - Préserver l'existant : on complète et on versionne, on n'écrase pas les sources.

---

## 1. État vérifié au 22 décembre 2026

| Composante | État | Preuve / limite |
|---|---|---|
| Manuels source | ~21 modules rédigés en source; tomes 3-4 en brouillon; ouvrages approfondis V05 (coupe femme) et V18 (maquillage mariée) seulement | Fichiers `21-modules/`, `manuels-ouvrages/` |
| PDF / EPUB final | **Aucun final relu et testé** | Aucun PDF final dans le dossier Academy |
| Manuel physique | Aucun imprimeur POD confirmé, aucun devis/épreuve | À sourcer par écrit avant tout prix |
| Vidéos | **0/21 validées**; V05 minutes 1-2 produites (2 min, sans narration FR parlée, continuité imparfaite) | `videos-v05-minute1/`, `videos-v05-minute2/` |
| Exercices | Dispersés dans les modules; pas de cahier relié paginé avec corrigé séparé | À consolider (§5) |
| Évaluations | Quiz/exercices prévus par module; banque, seuils et grilles à uniformiser | Seuils préparés §7 |
| Examens finaux | Aucun examen blanc/final complet chronométré validé | À construire (§6) |
| Espace étudiant | Nouveau, mergé PR #13, **déploiement à revérifier** | Ne pas annoncer « en ligne » avant test réel |
| Code élève | **Non testé** | Test bout en bout requis (§8, §12) |
| Paiement | Panier testé jusqu'à PayPal sans paiement; **aucun achat test bout en bout** | Aucune vente de formation avant ce test |
| Site affiché | Academy 32 cours / 884 h / 21 modules affichés (audit 14 déc.) | L'affichage ne prouve pas la livraison |

**Conclusion honnête : le système est spécifié et partiellement rédigé; il n'est pas encore livrable comme formation complète vendable.** Ne pas annoncer « 21 modules vidéo », « manuels prêts », « espace étudiant fonctionnel » ou « réussite garantie » avant les portes du §12.

---

## 2. Structure du manuel par formation

### 2.1 Arborescence type (chaque formation, chaque langue)

```
Formation (ex. Coiffure — 884 h / 32 cours / 21 modules au total Academy)
 └─ Tome (regroupement imprimable, ex. Tome 1 : V01–V04)
     └─ Module (ex. V01 Santé, sécurité, hygiène)
         └─ Chapitre / compétence (code stable BBA-COI-V01-C01)
             └─ 18 éléments (§2.3)
```

Codes stables partout — manuel, vidéo, exercice, quiz, grille, espace étudiant :
`BBA-<département>-V<module>-C<compétence>` (ex. `BBA-COI-V05-C03`).
Départements : COI coiffure, EST esthétique, COS cosmétologie/maquillage, VEN vente, GES gestion, TEC technologie, langues LFR/LEN/LAR/LIT/LES.

### 2.2 Pages liminaires de chaque manuel (par tome)

1. Couverture : logo Bella Bay, titre exact de la formation, tome, langue, version, année; signature rose poudré → magenta et doré.
2. Page de titre + mention **certification interne** + bellabay.ca.
3. Présentation de la formation : à qui elle s'adresse, prérequis, durée indicative, matériel requis, ce qu'elle ne promet pas (pas de diplôme reconnu).
4. Objectifs généraux mesurables de la formation et du tome.
5. Sommaire complet avec pagination (même pagination PDF/physique, §3).
6. Mode d'emploi : comment utiliser manuel + vidéo + exercices + évaluation, dans l'ordre; codes de compétence; renvois page ↔ minute vidéo ↔ exercice.
7. Liste maîtresse du matériel et des produits du tome (sans marque imposée sauf si documentée; alternatives acceptées).
8. Règles santé, sécurité, hygiène transversales + limites de pratique (contre-indications générales, quand référer).
9. Glossaire du tome.
10. Page version : numéro de version, date, changements; une correction = nouvelle version, jamais de modification silencieuse d'une pagination vendue.

### 2.3 Les 18 éléments de chaque chapitre (obligatoires, dans cet ordre)

| # | Élément | Contenu exigé |
|---|---|---|
| 1 | Présentation | Pourquoi cette compétence, où elle sert en salon/clientèle |
| 2 | Objectifs | Mesurables et observables (« à la fin, l'étudiante saura… » + critère) |
| 3 | Théorie détaillée | Explications complètes, pas un résumé; définitions, principes, pourquoi |
| 4 | Anatomie / physiologie | Si pertinent (cheveu, peau, ongle, œil…); sinon équivalent discipline (ex. psychologie cliente en vente) |
| 5 | Matériel et instruments | Liste exacte, fonction, entretien, alternatives |
| 6 | Produits et fonctions | Rôle de chaque produit, INCI/fonction quand documenté, limites; aucun produit recommandé sans dossier |
| 7 | Préparation du poste | Installation, ordre, hygiène du poste avant de commencer |
| 8 | Hygiène / salubrité / sécurité | Gestes, désinfection, EPI, élimination; critère éliminatoire en évaluation si danger |
| 9 | Contre-indications | Quand ne pas faire, quand reporter, quand référer; signaux d'arrêt |
| 10 | Démonstration | Description écrite de la démonstration, miroir exact de la vidéo (même ordre) |
| 11 | Étapes numérotées | Procédure pas à pas, angles/temps/quantités nommés (ex. 0°/45°/90°/135°/180° en coiffure) |
| 12 | Erreurs fréquentes | Erreurs réelles d'apprentissage, cause probable |
| 13 | Corrections et conseils | Comment corriger chaque erreur, trucs de professionnelle |
| 14 | Résultats attendus | À quoi ressemble un résultat réussi, critères visuels/tactiles, photos de référence originales |
| 15 | Exercices | Renvoi au cahier d'exercices (§5), même code de compétence |
| 16 | Questions de révision | Rappel actif, sans corrigé sur la même page |
| 17 | Évaluation des connaissances | Renvoi quiz formatif (§6), seuil §7 |
| 18 | Évaluation pratique | Renvoi grille pratique (§6.3), seuil §7 |

Illustrations : schémas et photos **originaux Bella Bay** (ou IA générés pour Bella Bay, étiquetés comme tels en interne); jamais d'image copiée d'une autre école/fournisseur sans droit écrit. Chaque illustration porte le code de compétence et une légende pédagogique. Ne pas mélanger photo commerciale authentique et image IA sans distinction interne.

### 2.4 Fin de module et fin de tome

- Résumé du module (1 page : l'essentiel à retenir).
- Tableau de correspondance : objectif → page manuel → minute vidéo → exercice → question d'évaluation. C'est la preuve de cohérence manuel/vidéo/exercice/évaluation.
- Évaluation de module (§6.2) et conditions de passage au module suivant.
- Fin de tome : évaluation finale du tome, index, bibliographie interne des sources consultées (sans copier leur contenu), page « version et corrections ».

---

## 3. PDF téléchargeable + version physique, même pagination

**Principe : une seule source maîtresse, deux sorties.** Le PDF et l'imprimé partagent contenu, codes et pagination; l'étudiante et l'enseignante citent « V05-C03, p. 47 » sans ambiguïté, quel que soit le support.

| Exigence | PDF téléchargeable | Physique (impression à la demande) |
|---|---|---|
| Source | Même fichier source versionné (Markdown/maquette) | Même source, export impression |
| Pagination | Identique à l'imprimé; sommaire cliquable en plus | Identique au PDF; sommaire imprimé |
| Liens | Cliquables : vidéo, exercice, quiz (vers espace étudiant connecté) | QR code + URL courte bellabay.ca par compétence (vers page connectée, pas vers vidéo publique) |
| Lisibilité | Téléphone et ordinateur; texte sélectionnable; taille raisonnable par tome | Épreuve papier relue par Samira avant vente |
| EPUB | Quand le format s'y prête (texte surtout); pagination de référence conservée en renvoi, EPUB non paginé par nature | — |
| Arabe | RTL testé réellement (ordre, ponctuation, tableaux, sommaire) avant publication | Même test sur épreuve |
| Livraison | Après paiement confirmé, via espace étudiant (pas de lien public permanent) | POD sans stock; délai/retours seulement après devis écrit de l'imprimeur |
| Prix | Décidé par Samira (ensemble 229 $ vs 289 $ toujours à trancher) | Idem, après coût livré écrit; aucun prix affiché pour un produit non prêt |
| Protection | Filigrane discret nom/code élève + version; sans bloquer l'usage légitime (impression personnelle permise) | — |

Règles : aucune version « finale » sans relecture complète (orthographe, cohérence des codes, renvois page/vidéo/exercice vérifiés un par un); toute correction après vente = errata daté + nouvelle version téléchargeable pour les acheteuses.

---

## 4. Traductions — FR base, puis EN/ES/AR/IT/DE/PT

### 4.1 Ordre de priorité

Base Samira : **FR → EN → AR → IT → ES**, puis extensions **DE → PT** seulement après demande prouvée et relecture native disponible.

| Rang | Langue | Rôle | Condition de publication |
|---|---|---|---|
| 1 | Français (FR) | Langue source, référence de pagination et de codes | Relecture complète Samira/enseignante |
| 2 | Anglais (EN) | Première traduction, marché Canada/USA/international | Relecture bilingue/native |
| 3 | Arabe (AR) | Base Samira; gabarit RTL à tester avant rédaction finale | Relecture native + test RTL PDF/imprimé |
| 4 | Italien (IT) | Base Samira; aucun partenariat accrédité en Italie n'existe — ne rien annoncer | Relecture native |
| 5 | Espagnol (ES) | Base Samira; relecture native (plan « autrement ») | Relecture native |
| 6 | Allemand (DE) | Extension | Demande prouvée + relecture native |
| 7 | Portugais (PT) | Extension | Demande prouvée + relecture native |

### 4.2 Règles de traduction

- On traduit à partir de la **version FR gelée et versionnée**; jamais d'un brouillon en mouvement.
- Glossaire métier par langue d'abord (termes coiffure/esthétique/maquillage figés), puis traduction, puis **relecture native** (personne de langue maternelle ou équivalent démontré), puis contrôle des codes/pagination/renvois.
- La traduction IA seule ne suffit jamais pour publier; elle peut préparer un brouillon de travail.
- Même structure 18 éléments, mêmes codes; pagination propre à chaque langue (le texte traduit change de longueur) mais **correspondance par code de compétence**, avec tableau de correspondance inter-langues.
- Vidéos : narration FR d'abord (accent français), puis EN/IT relues; autres langues seulement avec voix/relecture vérifiées. Sous-titres ne remplacent pas une narration fausse.
- Langues enseignées (départements LFR/LEN/LAR/LIT/LES) ≠ langues de traduction des manuels beauté : ne pas confondre les deux chantiers; niveaux A1–C1 en repère descriptif seulement, aucun niveau officiel promis.
- Aucune langue annoncée « disponible » sur bellabay.ca avant relecture native terminée et PDF testé.

---

## 5. Exercices — théoriques, QCM, cas, pratiques, photo

Un **cahier d'exercices par tome/département**, virtuel + physique, même pagination de référence que le manuel, corrigé séparé.

### 5.1 Types d'exercices (chaque compétence en combine plusieurs)

| Type | Format | Correction |
|---|---|---|
| Théorique | Questions ouvertes courtes, définitions, « explique pourquoi », schémas à légender | Corrigé séparé après remise; enseignante pour les réponses ouvertes |
| QCM | 4 choix, 1 bonne réponse, distracteurs plausibles d'erreurs réelles; banque originale renouvelée | Automatique avec explication par question |
| Étude de cas | Cliente fictive originale : diagnostic, contre-indications, plan, produits, prix/temps; variantes avec piège sécurité | Grille critériée, correction enseignante ou corrigé détaillé |
| Pratique guidée | Pas à pas sur tête malléable/modèle, cases à cocher dans l'ordre du manuel/vidéo | Auto-évaluation + soumission photo |
| Pratique autonome | Même compétence sans guide, temps cible, résultat attendu | Grille pratique §6.3 |
| Photo | Avant / pendant (angle imposé) / après; erreurs à repérer sur photos originales Bella Bay; comparaison au résultat attendu | Enseignante; critères observables, pas d'impression vague |
| Révision espacée | Questions des modules précédents mélangées, avant examen blanc | Automatique + explications |

Langues : compréhension/production orale et écrite, dialogues au salon, vocabulaire, grammaire en contexte; arabe : écriture RTL guidée. Vente/gestion/techno : simulations, gabarits à remplir, calculs, tâche numérique réelle.

### 5.2 Règles du cahier

- Chaque exercice porte : code de compétence, renvoi page manuel + minute vidéo, objectif visé, temps estimé, matériel.
- **Corrigé jamais collé sous la question** dans la version élève; corrigé élève débloqué après remise, version enseignante avec critères et erreurs types.
- Espace notes et photos de pratique dans la version physique; soumission photo dans l'espace étudiant pour la version virtuelle.
- Exercices 100 % originaux; aucune question copiée d'un examen officiel ou d'une autre école.

---

## 6. Évaluations de module, examens finaux, validation pratique

### 6.1 Évaluation formative (par compétence)

Quiz de connaissances (QCM + questions courtes) + exercice pratique noté. Rétroaction précise par critère, pas seulement une note. Reprise ciblée de la compétence échouée seulement, après révision guidée (renvoi page/minute exactes).

### 6.2 Évaluation de module

- Théorie : QCM + cas, couvrant tous les objectifs du module (tableau de correspondance §2.4).
- Pratique : au moins une compétence manuelle du module évaluée en grille (§6.3) quand le module en comporte.
- Résultat consigné dans l'espace étudiant; module suivant débloqué selon §7.

### 6.3 Validation pratique distincte des compétences manuelles

La théorie ne valide **jamais** un geste. Chaque compétence manuelle (coupe, coloration, épilation, ongles, maquillage, massage, appareils…) exige une validation pratique séparée :

- Preuve : série photo imposée (avant/pendant/après, angles nommés) et, quand le geste l'exige, courte vidéo de pratique de l'étudiante; ou évaluation en direct si un cadre présentiel/partenaire vérifié existe un jour — ne pas le promettre avant.
- Grille critériée identique partout, chaque critère 0–4 avec descripteurs observables : **sécurité/hygiène (éliminatoire si danger)**, préparation du poste, ordre des étapes, précision du geste, résultat, communication cliente, respect du temps, rangement/nettoyage.
- Note sur 20, seuil §7; commentaire écrit par critère; reprise possible après pratique guidée supplémentaire.
- Limites écrites : appareils/produits à risque (cire, gel/acrylique, colle cils, décolorant…) — pratique seulement avec matériel documenté et consignes de sécurité du chapitre; en cas de doute, évaluation théorique + simulation, jamais d'encouragement à improviser.

### 6.4 Examens finaux chronométrés

- **Examen blanc** par module et par programme avant le final : conditions réelles, chronométré, théorie + pratique/simulation, aucune aide; puis correction complète expliquée question par question et geste par geste.
- **Examen final interne** par formation : théorie chronométrée (banque renouvelée, ordre mélangé, temps par section affiché, sauvegarde automatique des réponses) + validation pratique distincte (§6.3) + cas synthèse.
- Accès au final seulement si : progression ≥ 80 % (§7), exercices remis, examens blancs réussis au seuil.
- Anti-triche proportionné et honnête : questions tirées d'une banque, ordre aléatoire, temps limité, une tentative à la fois, reprise après délai et révision; ne pas prétendre à une surveillance d'examen qui n'existe pas.
- Résultat : attestation **interne** Bella Bay Academy avec formation, modules, résultats, date, code de vérification interne; formulation sans ambiguïté sur la non-reconnaissance officielle.
- Préparation à un examen externe officiel = module « préparation » séparé, sans promesse de réussite ni de reconnaissance.

---

## 7. Seuils internes (déjà préparés — à appliquer uniformément)

| Porte | Seuil | Conséquence |
|---|---|---|
| Quiz formatif de compétence | **70 %** | En dessous : révision guidée ciblée puis reprise |
| Exercice / validation pratique | **14/20** | En dessous : pratique guidée supplémentaire puis nouvelle soumission |
| Sécurité/hygiène en pratique | **Éliminatoire si danger** | Échec immédiat quel que soit le total; reprise après révision du chapitre sécurité |
| Déblocage module suivant / accès examen final | **80 %** de progression (leçons + exercices remis) et portes ci-dessus franchies | En dessous : le suivant reste verrouillé, chemin de reprise affiché |
| Examen blanc | Même seuil que le final visé (70 % théorie, 14/20 pratique) | Réussite requise avant le final |
| Examen final interne | 70 % théorie **et** 14/20 pratique, séparément | Les deux requis; une moyenne ne compense pas un échec pratique ou sécurité |

Ces seuils sont **internes Bella Bay Academy**; ils ne correspondent à aucune norme ministérielle et ne doivent pas être présentés comme tels. Toute modification = décision écrite de Samira, appliquée à partir d'une date, sans rétroactivité défavorable aux étudiantes en cours.

---

## 8. Espace étudiant individuel

Un compte personnel par étudiante, téléphone et ordinateur, en français d'abord (langues selon §4 quand relues).

| Fonction | Spécification |
|---|---|
| Tableau de bord | Formations achetées, progression % par formation/module, prochaine leçon, échéances, derniers résultats |
| Formations / chapitres | Parcours dans l'ordre, verrouillage selon §7, reprise où elle s'était arrêtée |
| Vidéos | Intégrées à côté du chapitre (même ordre que le manuel), chapitres horodatés, progression cochée après visionnement **et** exercice remis — pas au simple clic |
| Manuels | Lecture en ligne + PDF téléchargeable (§3), par tome, version affichée |
| Exercices | Cahier en ligne (§5), QCM auto-corrigés avec explications, cas et questions ouvertes en soumission |
| Soumissions | Texte, photo (avant/pendant/après), courte vidéo de pratique; accusé de réception, statut (reçu / en correction / corrigé / à refaire) |
| Résultats | Notes par compétence/module, commentaires par critère, historique des tentatives |
| Refaire | Reprise ciblée d'une compétence échouée, avec renvois de révision exacts; jamais tout recommencer pour un seul échec |
| Examens | Blancs et finaux chronométrés (§6.4), conditions affichées avant de commencer |
| Progression % | Calcul transparent : leçons terminées + exercices remis + portes franchies; affiché par module et par formation |
| Attestations | Téléchargeables après final réussi, code de vérification interne |
| Compte | Code élève unique, récupération de compte, courriel de confirmation; accès seulement après paiement confirmé |

État : espace mergé PR #13, **déploiement à revérifier, code élève non testé, paiement non testé bout en bout** — aucune de ces fonctions n'est annoncée comme fonctionnelle avant le test §12.

---

## 9. Espace enseignant

| Fonction | Spécification |
|---|---|
| Cours | Créer/éditer formations, modules, chapitres, ordre, verrouillages §7; brouillon vs publié |
| Vidéos | Ajouter/remplacer une vidéo par compétence, chapitres horodatés, statut de validation Samira (aucune publication sans sa confirmation pour cette vidéo) |
| Manuels | Déposer PDF par tome/langue/version, errata, retirer une version fautive |
| Exercices | Banque QCM/cas/pratiques par code de compétence, corrigés séparés, difficulté |
| Correction | File des soumissions (texte/photo/vidéo), grille critériée 0–4, note /20, commentaire par critère, « à refaire » avec consignes |
| Suivi | Liste des étudiantes, progression %, dernière activité, portes bloquées, relance ciblée |
| Résultats | Notes par compétence/module/formation, taux de réussite par question (repérer les questions trop faciles/difficiles ou mal enseignées) |
| Évaluations | Composer examens blancs/finaux depuis la banque, durée, seuils §7, fenêtres d'accès, reprises |
| Rôles | Samira = administratrice; enseignante = correction/suivi de ses groupes; aucun accès enseignant aux paiements au-delà du statut « accès actif » |

---

## 10. Architecture technique — gratuite / sans abonnement d'abord

Principe Bella Bay : **gratuit en priorité, aucun abonnement inutile, aucun stock, aucun frais caché.** On construit sur l'existant (bellabay.ca / GitHub) avant d'acheter quoi que ce soit.

| Couche | Option gratuite d'abord | Limite honnête / déclencheur de changement |
|---|---|---|
| Site + espaces | Pages statiques bellabay.ca (GitHub) + logique côté navigateur pour l'interface | Le statique seul ne protège pas un contenu payant (§11) |
| Comptes / progression / soumissions | Fichiers structurés versionnés pour le pilote; puis base gratuite (palier gratuit d'un service) seulement si le volume l'exige et après comparaison écrite | Tout palier gratuit a des limites (volume, requêtes, sauvegarde); les vérifier avant de promettre |
| Quiz / QCM | Banque en fichiers structurés (JSON) par code de compétence, correction côté serveur quand disponible | Correction uniquement côté navigateur = réponses visibles dans le code; acceptable en formatif, pas en examen final |
| Examens chronométrés | Minuteur + sauvegarde locale pour le blanc; final seulement avec enregistrement serveur des réponses et du temps | Sans serveur, pas d'examen final « sécurisé » — le dire |
| Fichiers PDF/photo/vidéo pratique | Stockage du palier gratuit choisi, liens signés à durée limitée | Quotas et bande passante à vérifier; sauvegardes à prévoir |
| Vidéos de cours | Hébergement selon §11 (jamais « non répertorié = privé ») | Voir §11 |
| Paiement | PayPal déjà en place dans le panier, à tester bout en bout; aucun nouvel abonnement sans décision Samira | Retenue possible 21 jours déjà notée; taxes/remboursement écrits avant vente |
| Sauvegarde | Export régulier des données étudiantes et de la banque de questions, hors plateforme | Une plateforme gratuite peut changer ses conditions |

Aucun achat/abonnement dans cette tâche. Toute option payante future : comparaison écrite (coût, limite gratuite atteinte, alternative) et décision de Samira seulement.

---

## 11. Sécurité d'accès — YouTube non répertorié ≠ privé sécurisé

- Une vidéo **YouTube « non répertoriée »** est accessible à **quiconque possède le lien**, transmissible, retrouvable si le lien fuit; ce n'est **pas** un accès privé réservé aux étudiantes payantes. Une vidéo YouTube « privée » exige un compte Google invité nommément (limites et gestion lourdes à l'échelle).
- Conséquence : les vidéos de formation payantes ne doivent pas reposer uniquement sur un lien non répertorié présenté comme « sécurisé ». Options honnêtes, par ordre gratuit d'abord :
  1. Vidéos publiques/non répertoriées assumées comme **vitrine/marketing** (extraits, présentations), formation complète ailleurs.
  2. Intégration dans l'espace étudiant connecté avec lien signé à durée limitée depuis un stockage contrôlé (palier gratuit vérifié).
  3. Hébergeur vidéo avec restriction de domaine/compte, seulement après comparaison écrite et décision Samira (souvent payant).
- Même logique pour les PDF : pas de lien public permanent; téléchargement depuis le compte connecté, lien expirant, filigrane code élève.
- Comptes : mot de passe personnel, récupération par courriel, un code élève = une personne; partage de compte = conditions écrites avant vente, sans surveillance intrusive.
- Données étudiantes : minimum nécessaire (nom, courriel, progression, soumissions); photos de pratique utilisées seulement pour la correction, jamais en marketing sans consentement écrit séparé.
- Examens : banque non exposée côté navigateur pour le final (§10); ne pas annoncer une anti-triche qui n'existe pas.

---

## 12. Ce qui existe vs à construire — et portes de validation

### 12.1 Existe (vérifié dans les fichiers, 22 déc. 2026)

- Sources manuels ~21 modules, ouvrages V05/V18, scripts vidéo 21 modules (FR/EN/IT), storyboards, fiches V01–V21, cadre pédagogique, chaîne YouTube spécifiée (6 playlists), seuils préparés (70 % / 14/20 / 80 %), V05 minutes 1-2, espace étudiant mergé PR #13 (déploiement à revérifier), panier jusqu'à PayPal.

### 12.2 À construire / à terminer

| # | Chantier | Fini quand |
|---|---|---|
| 1 | Tomes 3-4 : sortir du brouillon, 18 éléments par chapitre | Relecture complète signée |
| 2 | PDF final par tome (FR d'abord), même pagination que physique | PDF testé téléphone/ordinateur, renvois vérifiés |
| 3 | Imprimeur POD : devis écrit, épreuve relue, livraison/retours écrits | Épreuve approuvée par Samira |
| 4 | Cahier d'exercices relié par tome + corrigés séparés | Chaque compétence couverte §5 |
| 5 | Banque QCM/cas originale + examens blancs/finaux chronométrés | Testés en conditions réelles |
| 6 | Grilles pratiques uniformes + soumission photo | Correction testée de bout en bout |
| 7 | Vidéos : 21 leçons complètes, narration FR, même ordre manuel, validées une par une par Samira | 21/21 validées (aujourd'hui 0/21) |
| 8 | Espace étudiant déployé + code élève + progression % | Compte test réel, parcours complet |
| 9 | Espace enseignant : correction, suivi, résultats | Soumission test corrigée de bout en bout |
| 10 | Paiement bout en bout : achat test, accès débloqué, courriel, remboursement écrit, échec géré | Transaction test vérifiée |
| 11 | Traductions EN → AR → IT → ES (puis DE/PT) avec relecture native | PDF relu par langue (§4) |
| 12 | Titre V01 « Santé, sécurité, hygiène » corrigé partout sur le site | Vérification page par page |
| 13 | Prix ensemble manuels tranché (229 $ vs 289 $) et affiché seulement pour le prêt | Décision Samira écrite |

### 12.3 Porte pilote (prochaine action)

Avant de généraliser : **un module pilote complet** (suggestion : V01 « Santé, sécurité, hygiène », fondation de tout le reste, ou V05 déjà avancé) franchissant toutes les portes — chapitre 18 éléments relu → PDF paginé → exercices + QCM → soumission photo corrigée en grille → examen blanc chronométré → accès étudiant et enseignant testés → paiement test. Le pilote validé par Samira devient le gabarit des 20 autres modules. Tant que le pilote n'est pas franchi, on ne vend pas la formation comme complète et on n'annonce ni vidéos ni espace comme fonctionnels.

---

*Document de spécification — tâche 2/4, 22 décembre 2026. Aucun achat, abonnement, publication ni envoi effectué. Certification interne seulement. bellabay.ca.*
