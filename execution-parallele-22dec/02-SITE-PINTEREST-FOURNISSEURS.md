# Bella Bay — Site images / Pinterest / Merchant / Fournisseurs — 22 décembre 2026

## Périmètre respecté

- Lecture et préparation locale réversible seulement, en sous-agent sans navigateur live.
- **Rien fait** : aucune publication, fusion GitHub, relance Pinterest, resoumission Merchant, dépense, abonnement, contrat, action finance/banque, ni contact fournisseur.
- GitHub 429 rencontré plus tôt le 22 déc. : non contourné, aucune rafale relancée ici.
- Shopify payant : retiré du chantier selon le contexte parent. Ne pas réactiver ni payer sans autorisation nommée de Samira.
- Sources lues : `SITE-IMAGES-SAC-PARFUM-ACCUEIL-22DEC.md`, `execution-continuation3-22dec/03-CANAUX-PINTEREST-SHOPIFY-SITE.md`, mémoire fournisseurs et GitHub au 22 déc., dossier staging local, flux Pinterest public.

## 1. Site bellabay.ca — images sac / beauté-parfum / accueil : staging prêt, non publié

### Vérifié ici en local (22 déc.)

Dossier : `site/publish-images-sac-parfum-accueil-22dec/`

| Fichier à pousser | Octets | Contrôle |
|---|---:|---|
| `accueil-2026.js` | 3 130 | `node --check` OK |
| `accueil-site.svg` | 314 072 | XML OK, SHA-256 `59b3f947…c520d` = manifeste |
| `img/bb-women-sac-bijoux.svg` | 281 996 | XML OK, SHA-256 `306d0dab…95a3` = manifeste |
| `img/bb-beauty.svg` | 302 884 | XML OK, SHA-256 `b4be2229…5156` = manifeste |
| **Total 4 fichiers** | **902 082** | Manifeste NUL `.paths` concordant |

- `accueil-2026.js` ne s'exécute que sur `/` et `/index.html` : hero accueil **du site** (pas juste Academy), image complète non zoomée (largeur 100 %, hauteur auto), options carrées Boutique / Academy / Espace client / Campus par-dessus le bas.
- Section « Les univers Bella Bay » : carte BB Women sac/bijoux, carte BB Beauty beauté/parfum, cadres dorés rectangulaires sans arrondi.
- Présentation seulement : aucun prix, aucun bouton d'achat, aucun stock, aucune livraison promise, mention « Présentation de l'univers Bella Bay ».
- **Sac** : présentation de l'univers, pas un article réel livrable prouvé (aucun fournisseur/stock derrière).
- **Beauté/parfum** : l'image source montre trousse + miroir doré + fleurs, **aucun flacon de parfum visible**. Le libellé « beauté et parfum » est un libellé d'univers; ne jamais le présenter comme photo d'un parfum réel. Si Samira veut un vrai visuel parfum, autre image requise.
- **Mentions « 5 étoiles »** dans les images sac et accueil : à valider par Samira avant publication; pas une certification externe prouvée.
- Corps de PR et message de commit déjà prêts localement (`.pr-body.txt`, `.commit-message.txt`), avec ces deux avertissements écrits dedans.
- Lecture publique antérieure du 22 déc. (rapport continuation3) : accueil live sans `bb-women-sac-bijoux`, cohérent avec « non publié ». Non revérifié en navigateur live ici.

### État GitHub transmis par le parent (non revérifié ici, 429)

- Branche `2026-12-22`, commit `f765a896d3566f001ca3e105463ecca1a4dfa33c`, PR #23 créée et relue, **non fusionnée** (file gelée de 89 fichiers).
- Les 4 fichiers images ne sont pas prouvés dans PR #23; leur branche/PR reste à créer en session interactive.

### Portes avant publication (parent + Samira)

1. Décider PR #23 d'abord (relire / fusionner ou non) — ne pas empiler la poussée images sans connaître la base.
2. Samira décide : mentions « 5 étoiles », libellé parfum sans flacon.
3. Approbations interactives Samira : branche, poussée des 4 fichiers du manifeste, création PR images.
4. Relire l'aperçu (mobile + ordinateur), fusionner seulement après validation.
5. Après déploiement : vérifier bellabay.ca en direct, accueil complet non zoomé, cartes visibles, aucun prix/bouton ajouté, flux Pinterest toujours répondant.
6. Respecter le 429 : une action GitHub à la fois, arrêt net si la limite réapparaît.

## 2. Pinterest — flux public en .jpg, ingestion compte toujours 0/0/0

### Vérifié ici en public (22 déc.)

- URL lue : `https://bellabay.ca/feed/pinterest-catalogue-254.csv` — crawl indiqué 2026-12-22 14:43 UTC, 1 463 lignes de texte extrait.
- En-tête : `id,title,description,link,image_link,price,availability,brand,product_type,custom_label_0,condition,google_product_category,alt_text`.
- Exemples début de flux : `bb-coffret-trio` → `https://bellabay.ca/img/pinterest/img1-1000x1500.jpg`, 99.99 CAD, `in stock`; `bb-daily-repair-shampoo` → `img2-1000x1500.jpg`, 34.99 CAD; `bb-cils-bande` → `img39-1000x1500.jpg`, 19.99 CAD.
- Recherche `.svg` dans le flux extrait : **aucun résultat**. Soutient « image_link .jpg » sur le texte lu; ne prouve ni chaque ligne, ni la validité binaire/droits de chaque image, ni l'acceptation Pinterest.

### État compte transmis par le parent (non revérifié ici)

- Ingestions 18–22 déc. : échec, compteurs **0/0/0**; aucun diagnostic `image_link` ni échéance visibles à la lecture navigateur du 22 déc.; relance demandée par le parent navigateur, résultat en attente.
- Échéance 25 décembre 2026 : rapportée par avis répétés, non confirmée dans le compte. Traiter comme urgente, ne pas l'affirmer comme prouvée.
- Cause inconnue sans diagnostic du compte. Aucune correction à l'aveugle.

### Portes navigateur (parent, Samira présente si connexion requise)

1. Capturer avant toute action : URL de flux exacte enregistrée dans Pinterest, dernier statut, compteurs, erreurs complètes, date/heure, échéance affichée.
2. Comparer l'URL enregistrée à `https://bellabay.ca/feed/pinterest-catalogue-254.csv` caractère par caractère; corriger seulement si écart prouvé + autorisation nommée de Samira pour cette écriture.
3. Attendre le résultat de la relance déjà demandée; pas de rafale de relances.
4. Si 0/0/0 persiste malgré le flux .jpg : support Pinterest avec preuves datées (URL, en-tête, exemples, captures diagnostic), pas de modification catalogue au hasard.
5. Sortie prouvée : produits acceptés > 0 et diagnostic bloquant à 0, par compteurs/capture. Tant que 0/0/0, Pinterest n'est pas un canal de vente actif.

## 3. Google Merchant Center Canada — 259 approuvés / 0 refusé (lecture parent)

- Lecture parent 22 déc. : **259 approuvés, 0 non approuvé** (Canada). Historique 176 → 97 (17 déc.) → 259 inexpliqué, transition introuvable dans l'historique.
- Approuvé ≠ produit vert : fournisseur, droits images, conformité Canada, encaissement/expédition et paiement de bout en bout restent des portes séparées. État réel au 22 déc. : 0 produit vert, 0 $ ventes/commissions, 0 paiement de bout en bout testé.
- Porte parent navigateur, lecture seule : source de flux, pays, dernière ingestion, avertissements par attribut, historique de la transition. Aucune resoumission/modification tant que 0 refusé tient, sauf diagnostic nommé + autorisation Samira.

## 4. Fournisseurs — 0 vert; deux pistes incomplètes; aucun contact fait ici

### Maurina Beauté — piste la plus proche, incomplète

- Écrit le 17 déc. : sérum vitamine C 20 % 60 ml, revente autorisée, aucun minimum/stock, commission 30 %, photos/vidéos officielles utilisables.
- **Manquent avant tout « vert »** : prix CAD, qui encaisse, qui expédie (délais/coûts Québec), base et versement des 30 %, INCI complète, étiquetage FR/EN, retours/garantie.
- Ils demandent nom légal, enregistrement, adresse complète — adresse affichée de Samira : bellabay.ca (pas d'adresse physique). Toute transmission d'informations d'entreprise = autorisation nommée de Samira.
- Score rapporté : 5/15. Ne rien publier/vendre avant réponses écrites.

### Silhouet-Tone — prix écrits, compte/photos/droits ouverts

- Écrit le 21 déc. : Blu Stream XV 410136 à 599 $ + taxes, base 410152 à 70 $, listage sans stock autorisé sur bellabay.ca, garantie 2 ans, livraison vapo+base Laval/Montréal 48,75 $ + taxes; fiche envisagée 849 $ + taxes (coût livré rapporté 717,75 $ + taxes).
- **Manquent** : photos haute résolution + droits d'usage écrits, ouverture de compte, soumission approuvée par commande, qui encaisse/expédie exactement, retours.
- Fermés 24 déc.–4 janv. : fenêtre de réponse avant fermeture ou reprise en janvier. Marge insuffisante pour remise pro/ambassadrice 10 % selon rapport continuation3.
- Ouverture de compte / soumission = autorisation nommée de Samira; aucun engagement ici.

### Reste du paysage (mémoire 22 déc., inchangé ici)

- Brands Warehouse : dropshipping Québec sans minimum, surtout parfums, mais aucune photo ni autorisation de marque complète, INCI/étiquetage au revendeur — pas vert.
- Aosom : règle stricte bellabay.ca seulement tant que la contradiction blogue/courriel n'est pas tranchée; certificats jouets incomplets.
- Refus dropshipping direct : Mutual, Asung, Canada Hair, IVY/MYLANA. Abonnement exigé pour fulfillment : Blanka, viaGlamour — exclus par le modèle gratuit/sans abonnement. Costway candidature refusée; Selfnamed refuse le Canada.
- Awin : QP Jewellers approuvé 8–15 %, paiement incomplet, 0 $ prouvé; FOREO code BELLABAY en attente réponses Canada/commission.
- Shopify payant retiré : ne pas le remettre comme solution fournisseur/canal sans autorisation.

### Questions prêtes à envoyer (brouillon local, envoi = autorisation nommée seulement)

Maurina : prix CAD du sérum 60 ml; qui encaisse le paiement client; qui expédie, délais et coûts au Québec; 30 % calculés sur quoi, versés quand/comment; INCI complète; étiquette FR/EN conforme Canada; retours produit défectueux; confirmation écrite photos/vidéos sur bellabay.ca.
Silhouet-Tone : photos haute résolution Blu Stream XV 410136 + base et droits d'usage écrits pour bellabay.ca; étapes exactes d'ouverture de compte sans frais; soumission par commande — délais; qui encaisse et qui expédie; retours/garantie 2 ans en pratique; confirmation prix 599 $ + 70 $ + livraison 48,75 $ + taxes tenue jusqu'à quand.

## Tableau de bord

| Chantier | Prouvé | Bloqué par | Prochaine porte |
|---|---|---|---|
| Images site | Staging 4 fichiers / 902 082 octets, JS+XML+hashes OK ici | PR #23 non fusionnée, 429, validation 5 étoiles/parfum | Samira : PR #23 → PR images → aperçu → fusion → vérif live |
| Pinterest | Flux public .jpg, 0 occurrence .svg (ici) | Ingestion compte 0/0/0, cause inconnue | Parent navigateur : diagnostic + résultat relance; support si persiste |
| Merchant CA | 259/0 (lecture parent) | Transition inexpliquée; ≠ produit vert | Lecture seule historique/source; aucune resoumission |
| Maurina | Modèle coché par écrit 17 déc. | Prix/encaissement/expédition/INCI/FR-EN manquants | Autorisation Samira pour envoyer les questions prêtes |
| Silhouet-Tone | Prix + listage sans stock écrits 21 déc. | Photos/droits, compte; fermés 24 déc.–4 janv. | Autorisation Samira; questions prêtes avant fermeture |
| Ventes | 0 $, 0 vert, 0 paiement testé | Portes fournisseur/paiement | Aucun canal annoncé « actif » avant produit vert + paiement testé |

## Blocages à remonter au parent

1. **Navigateur live (parent)** : résultat relance Pinterest + diagnostic exact; Merchant lecture seule (source/historique); vérification live bellabay.ca après tout déploiement.
2. **Autorisation Samira nommée** : fusion PR #23; branche/poussée/PR images; mentions « 5 étoiles » et libellé parfum; toute écriture Pinterest/Merchant; envoi des questions Maurina/Silhouet-Tone et toute info d'entreprise transmise; ouverture de compte fournisseur.
3. **Interdits maintenus** : paiement, abonnement (dont Shopify payant retiré), contrat, finance/banque, publication sensible, contact fournisseur — rien sans autorisation explicite.
