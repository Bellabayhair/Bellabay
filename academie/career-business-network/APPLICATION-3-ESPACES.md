# APPLICATION — TROIS ESPACES

**Bella Bay Academy to Career & Business Network — 9 décembre 2026**
**Adresse : bellabay.ca — pas d'adresse physique**
**Statut : spécification, non construite, non publiée**

L'application comporte trois espaces : professionnel, entreprise et administration Bella Bay. Elle doit être accessible sur téléphone et sur ordinateur.

---

## 1. Principes de l'application

- **Un seul compte, un seul rôle à la fois :** une personne est soit Professionnel, soit Entreprise, soit Administration. Une même personne peut avoir deux comptes distincts (par exemple, coiffeuse autonome et propriétaire de salon), mais jamais un compte qui mélange les deux rôles.
- **Téléphone d'abord :** la majorité des utilisatrices consultent sur téléphone. Chaque écran doit fonctionner sur un téléphone, avec des boutons assez grands, du texte lisible, et aucune action qui exige un ordinateur.
- **Ordinateur complet :** toutes les fonctions sont aussi disponibles sur ordinateur, avec des écrans plus larges pour l'administration et la rédaction des offres.
- **Gratuité de base :** inscription, profil, consultation des offres et candidatures gratuites. Tout service payant futur est annoncé avec son prix exact avant tout paiement.
- **Créer des emplois réels :** l'application met en avant les offres, les stages et les partenariats, pour que les diplômés trouvent un débouché. La mention suivante apparaît en petit sur chaque page d'offre : « Bella Bay crée des emplois et met en relation. L'embauche est la décision de l'entreprise qui offre le poste. »

---

## 2. Espace Professionnel

**Pour :** étudiantes, diplômées, chercheuses d'emploi, travailleuses autonomes.

### 2.1 Écrans

| Écran | Contenu |
|-------|---------|
| Accueil | Progression de la formation, attestations récentes, 3 offres recommandées, candidatures en cours |
| Mon profil | Informations, titre, spécialités, disponibilité, visibilité (public / limité / caché) |
| Mes formations | Modules V01 à V21, heures, attestations, numéro d'attestation, formation continue |
| Mon portfolio | Réalisations, photos avant/après, technique, module lié |
| Offres | Recherche par ville, métier, type (emploi, stage, collaboration), salaire |
| Mes candidatures | Liste, statut (reçue, vue, entrevue, essai, acceptée, refusée, retirée, sans réponse), historique |
| Messages | Messages des entreprises, demandes de collaboration, réponses |
| Paramètres | Consentements, notifications, retrait du profil, suppression du compte |

### 2.2 Parcours utilisateur — exemple

1. Marie crée son compte, gratuit, avec son courriel.
2. Elle complète son profil : coiffeuse, Laval, V01 à V08, spécialités carré dégradé et balayage.
3. Ses attestations V01 à V08 apparaissent, vérifiées par Bella Bay.
4. Elle ajoute 3 photos de portfolio, avec le consentement écrit de ses clientes.
5. Elle cherche « coiffeuse, Laval, temps plein » : 3 offres apparaissent.
6. Elle postule à 1 offre, avec son profil et son portfolio.
7. Statut : « Reçue », puis « Vue », puis « Entrevue proposée » pour le 15 janvier.
8. Elle accepte l'entrevue. Après l'entrevue, le statut devient « Acceptée » ou « Refusée ».
9. Si elle est acceptée, elle peut marquer « Embauche confirmée » — Bella Bay enregistre une mise en relation réussie, une embauche réelle créée par le réseau.

### 2.3 Maquette textuelle — Accueil professionnel (téléphone)

```
┌─────────────────────────────────┐
│ Bonjour, Marie                  │
│ Coiffeuse — Laval               │
│ Progression : 8/21 modules      │
│                                 │
│ Attestation récente :           │
│ V05 Coupe femme — vérifiée ✓    │
│                                 │
│ Offres pour toi (3)             │
│ • Coiffeuse, Salon Maumy        │
│   Montréal — 25 $/h             │
│ • Stage, Salon de Beauté Joly   │
│   Laval — stage 2 semaines      │
│ • Collaboration mariages        │
│   Aïcha, maquilleuse            │
│                                 │
│ Candidatures (1)                │
│ • Salon Maumy — Vue             │
│                                 │
│ [Voir les offres] [Mon profil]  │
└─────────────────────────────────┘
```

---

## 3. Espace Entreprise

**Pour :** salons, spas, boutiques, écoles, entreprises partenaires.

### 3.1 Écrans

| Écran | Contenu |
|-------|---------|
| Accueil | Offres actives, candidatures reçues, stages, messages |
| Mon entreprise | Fiche, secteur, ville, taille, statut « Partenaire vérifié » |
| Publier une offre | Formulaire complet (titre, type, lieu, salaire, horaire, compétences, dates) |
| Mes offres | Liste, statut (brouillon, en vérification, publiée, expirée), nombre de candidatures |
| Candidatures reçues | Profils, portfolio, statut, réponse (entrevue, essai, refus) |
| Recherche de profils | Recherche par métier, ville, module, spécialité — coordonnées visibles seulement avec consentement |
| Messages | Réponses aux candidatures, contacts aux profils, collaborations |
| Paramètres | Contact, notifications, retrait du répertoire |

### 3.2 Parcours utilisateur — exemple

1. Le Salon Maumy crée un compte Entreprise, remplit sa fiche, joint son site.
2. L'administration Bella Bay vérifie sous 5 jours ouvrables et marque « Partenaire vérifié ».
3. Le salon publie une offre : « Coiffeuse, temps plein, Montréal, 25 $/h, dès février, V05 et V07 demandées ».
4. Bella Bay vérifie l'offre, puis la publie pour 30 jours.
5. 4 candidatures arrivent. Le salon ouvre les profils, voit les portfolios.
6. Il propose une entrevue à 2 candidates, un essai à 1 candidate, et refuse 1 candidature avec un motif.
7. Il embauche 1 candidate. Il marque « Embauche confirmée » dans le suivi.

### 3.3 Maquette textuelle — Publier une offre (téléphone)

```
┌─────────────────────────────────┐
│ Publier une offre               │
│                                 │
│ Titre : Coiffeuse               │
│ Type : [Emploi temps plein ▾]   │
│ Lieu : Montréal                 │
│ Salaire : 25 $/h                │
│ Horaire : 35 h, mar. au sam.    │
│ Compétences : V05, V07          │
│ Début : février 2027            │
│ Limite : 31 janvier 2027        │
│                                 │
│ Description :                   │
│ Coupe, couleur, accueil clients │
│                                 │
│ Bella Bay met en relation.      │
│ L'embauche est votre décision.  │
│ Bella Bay crée des emplois.     │
│ L'embauche est la décision de   │
│ l'entreprise qui offre le poste.│
│                                 │
│ [Soumettre pour vérification]   │
└─────────────────────────────────┘
```

---

## 4. Espace Administration Bella Bay

**Pour :** Samira Chamoun et l'équipe Bella Bay seulement. Accès restreint, journalisé.

### 4.1 Écrans

| Écran | Contenu |
|-------|---------|
| Tableau de bord | Profils actifs, entreprises vérifiées, offres publiées, candidatures, mises en relation, stages |
| Vérification des profils | Attestations à vérifier, preuves jointes, accepter / refuser avec motif |
| Vérification des entreprises | Demandes d'inscription, preuves, accepter / refuser avec motif |
| Vérification des offres | Offres soumises, conformité, publier / refuser avec motif |
| Suivi des candidatures | Toutes les candidatures, statuts, délais de réponse, « sans réponse » après 14 jours |
| Modération | Signalements, photos sans consentement, offres trompeuses, comptes à suspendre |
| Formation continue | Création des modules, prix, inscriptions, attestations |
| Statistiques | Mises en relation, stages, embauches constatées, par mois, par ville, par métier — anonymes |
| Paramètres | Textes officiels, mentions légales, tarifs futurs, responsables |

### 4.2 Règles d'administration

- Aucune vérification n'est automatique : chaque entreprise, chaque offre et chaque attestation externe est vérifiée par une personne.
- Chaque refus est motivé par écrit.
- Chaque action de modération est journalisée : qui, quand, quoi, pourquoi.
- Les statistiques ne nomment personne sans consentement.
- Samira seule décide des tarifs futurs, des partenariats majeurs et de l'élargissement à un nouveau secteur.

### 4.3 Maquette textuelle — Tableau de bord administration (ordinateur)

```
┌──────────────────────────────────────────────────────┐
│ Administration — Bella Bay Academy to Career         │
│                                                      │
│ Profils actifs : 42    Entreprises vérifiées : 12    │
│ Offres publiées : 18   Candidatures : 57             │
│ Mises en relation : 23  Stages : 6                   │
│                                                      │
│ À vérifier aujourd'hui :                             │
│ • 2 entreprises (Salon X, Spa Y)                     │
│ • 3 offres (dont 1 salaire à clarifier)              │
│ • 1 signalement (photo sans consentement)            │
│                                                      │
│ Sans réponse depuis 14 jours : 4 candidatures        │
│ [Vérifier] [Modérer] [Statistiques]                  │
└──────────────────────────────────────────────────────┘
```

---

## 5. Données

### 5.1 Données conservées

- **Professionnel :** nom, courriel, téléphone (facultatif), ville, titre, spécialités, disponibilité, formations et attestations, portfolio, candidatures, messages, consentements.
- **Entreprise :** nom, secteur, ville, contact, preuve d'existence, offres, candidatures reçues, messages.
- **Mise en relation :** qui, quand, pour quelle offre ou collaboration, statut, résultat.
- **Administration :** journal des vérifications, des refus et des modérations.

### 5.2 Données non conservées

- Aucune donnée bancaire des personnes formées dans l'application (les paiements, s'il y en a, passent par un prestataire distinct, à décider).
- Aucune adresse physique publiée : l'adresse est bellabay.ca.
- Aucune donnée transmise à une entreprise sans consentement, offre par offre.

### 5.3 Confidentialité

- Profil privé par défaut.
- La personne choisit sa visibilité : public, limité, caché.
- Elle peut modifier ou retirer son profil à tout moment, et demander la suppression de son compte.
- Les messages entre une personne et une entreprise ne sont visibles que par elles, et par l'administration en cas de signalement.
- Politique de confidentialité et conditions d'utilisation à faire valider par un professionnel du droit avant le lancement (voir `EXIGENCES-LEGALES-QUEBEC.md`).

---

## 6. Accessibilité téléphone et ordinateur

| Exigence | Téléphone | Ordinateur |
|----------|-----------|------------|
| Consulter les offres | Oui | Oui |
| Postuler | Oui | Oui |
| Créer / modifier son profil | Oui | Oui |
| Ajouter une photo de portfolio | Oui, depuis la galerie ou l'appareil photo | Oui |
| Publier une offre | Oui | Oui, écran plus large |
| Répondre à une candidature | Oui | Oui |
| Vérifier une entreprise ou une offre | Oui, en lecture | Oui, écran de travail principal |
| Consulter les statistiques | Lecture seulement | Complet |

**Exigences techniques à respecter lors de la construction :**

- Texte lisible sans zoom sur téléphone.
- Boutons d'au moins 44 pixels de hauteur.
- Aucune action qui exige un téléchargement obligatoire.
- Temps de chargement raisonnable sur une connexion mobile.
- Français d'abord, anglais et italien ensuite, comme les manuels.

---

## 7. Sécurité et modération

- Chaque compte est vérifié par courriel.
- Chaque entreprise est vérifiée par l'administration avant de publier.
- Chaque offre est vérifiée avant publication.
- Signalement en un clic : offre trompeuse, comportement inapproprié, photo sans consentement.
- Suspension possible d'un compte, avec motif écrit, par l'administration.
- Aucun paiement direct entre utilisatrices dans l'application en phase 1 ; les rémunérations se règlent entre les parties, par contrat écrit (voir `PARTENARIATS-ET-STAGES.md`).

---

## 8. Ce qui n'est pas dans la version 1

- Pas de paiement en ligne dans l'application.
- Pas de messagerie vidéo.
- Pas de recommandation automatique par intelligence artificielle.
- Pas de traduction automatique des offres.
- Pas d'ouverture internationale avant la phase 3 (voir `DIVISION-CAREER-BUSINESS-NETWORK.md`).

Ces fonctions pourront être ajoutées plus tard, seulement si elles sont utiles et vérifiées.
