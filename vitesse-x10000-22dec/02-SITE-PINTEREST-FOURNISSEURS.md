# Bella Bay — Vitesse x10000, chantier 2 : site, Pinterest, fournisseurs — 22 décembre 2026

## Verdict en 30 secondes

- **Site / images accueil bellabay.ca (pas juste Academy) + sac + beauté : staging local revérifié exact, prêt, NON publié.** 4 fichiers, 902 082 octets, hashs conformes au manifeste, JS et XML OK. Aucun prix/bouton/stock promis dans le JS. Deux décisions Samira avant publication : mentions « 5 étoiles » dans les images sources, libellé « beauté et parfum » alors qu'aucun flacon n'est visible.
- **GitHub PR #23 : créée/relue, NON fusionnée** (branche `2026-12-22`, commit `f765a896d3566f001ca3e105463ecca1a4dfa33c`, 89 fichiers gelés selon contexte parent/mémoire). **Les 4 fichiers images ne sont pas prouvés dans PR #23** — ils forment un paquet séparé à pousser après décision PR #23. Limite GitHub 429 : non contournée, aucune lecture GitHub en rafale lancée ici.
- **Pinterest @bellabayca : flux public relu aujourd'hui, structure saine en surface ; ingestion compte toujours 0/0/0 (18–22 déc., contexte parent).** Cause non établie par la lecture publique. Échéance 25 déc. rapportée, non confirmée dans le compte. **Besoin parent navigateur** pour diagnostic compte + résultat de la relance déjà demandée. Aucune resoumission faite ici.
- **Merchant Center Canada : 259 approuvés / 0 refusé** (lecture 22 déc. transmise par le parent, non revérifiée ici — compte connecté requis). Ne rien resoumettre : l'état rapporté est sain.
- **Fournisseurs : 0 produit vert prêt à vendre.** Deux pistes les plus proches, toutes deux incomplètes : Maurina Beauté (sérum vitamine C 20 % 60 ml) et Silhouet-Tone (Blu Stream XV 410136). Brouillons de questions prêts ci-dessous, **aucun envoi, aucun contact fait ici**.

Garde-fous respectés dans ce chantier : aucune fusion, publication, resoumission Pinterest/Merchant, aucun contact/envoi fournisseur, aucun paiement/abonnement/contrat/finance/banque, aucun contournement 429, aucun navigateur live (besoins parent signalés explicitement).

---

## 1. Site — staging images accueil / sac / beauté : validation locale du 22 déc.

Dossier : `~/workspace/bella-bay/site/publish-images-sac-parfum-accueil-22dec/`
Rapport source : `~/workspace/bella-bay/SITE-IMAGES-SAC-PARFUM-ACCUEIL-22DEC.md`

### 1.1 Manifeste revérifié (recalculé ici, pas recopié)

| Fichier à pousser | Octets | SHA-256 (16 premiers) | Contrôle |
|---|---:|---|---|
| `accueil-2026.js` | 3 130 | `ed1b92891406c187` | `node --check` OK |
| `accueil-site.svg` | 314 072 | `59b3f9476b9e528c` | XML OK, conforme `manifest.json` |
| `img/bb-women-sac-bijoux.svg` | 281 996 | `306d0dab1c089b8f` | XML OK, conforme `manifest.json` |
| `img/bb-beauty.svg` | 302 884 | `b4be2229b03e3253` | XML OK, conforme `manifest.json` |
| **Total 4 fichiers** | **902 082** | — | = total annoncé dans le rapport source |

- Manifeste de poussée `site/publish-images-sac-parfum-accueil-22dec.paths` : 4 chemins séparés par NUL, exactement les 4 ci-dessus, rien d'autre. `manifest.json` (1 192 octets) et `preview.html` (375 octets) sont hors manifeste, appui local seulement — correct.
- Message de commit et corps de PR déjà rédigés (`…commit-message.txt`, `…pr-body.txt`) et honnêtes : « aucun prix, bouton d'achat ni produit présenté comme vendable », « mentions 5 étoiles à valider par Samira ». Réutilisables tels quels.
- Format SVG à JPEG intégré : suit le précédent local, poussable en texte UTF-8 via le connecteur GitHub (les PNG/WebP binaires ne le sont pas).

### 1.2 Contenu du JS relu ici

- Ne s'exécute que sur l'accueil (`/` et `/index.html` selon rapport source) ; hero `/accueil-site.svg?v=20261222`, image complète `width:100%;height:auto`, aucun recadrage/zoom CSS — conforme à la priorité « accueil du site aussi, pas juste Academy, image complète non zoomée ».
- Options carrées par-dessus (bordure dorée, `border-radius:0`) : Voir Boutique, Voir Academy (`/academie`), Espace client (`/espace-client-nouveau.html`), Campus (`/campus.html`). **À vérifier avant publication : ces 4 cibles existent-elles en direct ?** Notamment `espace-client-nouveau.html` : la PR #13 espace client a été fusionnée le 21 déc. mais la page était encore 404/non branchée à la vérification (mémoire 22 déc.). Un lien hero vers un 404 serait visible dès la page d'accueil — contrôle parent navigateur ou lecture publique ciblée avant fusion.
- Section « Les univers Bella Bay » : carte BB Women sac/bijoux, carte BB Beauty « beauté et parfum », chacune avec « Présentation de l'univers Bella Bay ». Aucun prix, bouton d'achat, stock ou délai dans le code relu. Alt texts présents et descriptifs.
- Ces images sont des présentations générées, pas des photos d'articles réels livrables : elles ne prouvent ni produit, ni fournisseur, ni conformité.

### 1.3 Décisions Samira bloquantes avant publication (inchangées)

1. **« 5 ÉTOILES » / « QUALITÉ 5 ÉTOILES »** incrustés dans l'image accueil et l'image sac : standard interne visé, pas une certification externe prouvée. Publier tel quel = affirmation publique. Options : (a) valider explicitement, (b) régénérer les visuels sans la mention, (c) retoucher. Recommandation : (b) ou validation écrite consciente — ne pas publier par défaut.
2. **Parfum** : l'image BB Beauty montre une trousse et un miroir, aucun flacon. Garder le libellé d'univers « beauté et parfum » sans affirmation produit (état actuel du staging) ou produire un vrai visuel parfum. Recommandation : garder l'état actuel, zéro affirmation fausse.
3. Zone pâle au bas de l'image accueil conservée (anti-zoom) : options posées par-dessus, conforme au modèle existant.

### 1.4 Checklist publication site (ordre strict, réversible jusqu'à la fusion)

- [ ] Samira tranche « 5 étoiles » et libellé parfum (décisions 1–2 ci-dessus).
- [ ] Décision PR #23 d'abord (voir §2) — ne pas empiler deux publications non relues.
- [ ] Vérifier en direct les 4 cibles du hero (`#boutique`, `/academie`, `/espace-client-nouveau.html`, `/campus.html`) ; corriger le JS si 404 prouvé, re-hasher, mettre à jour le manifeste.
- [ ] Session interactive Samira présente : approbation branche → poussée des 4 fichiers du manifeste `.paths` → création PR avec le corps déjà rédigé. Une action GitHub à la fois (limite 429 récente, ne pas contourner, espacer).
- [ ] Relire l'aperçu déploiement (mobile + ordinateur) : hero non zoomé, options lisibles par-dessus la zone pâle, cartes sac/beauté, aucun débordement.
- [ ] Fusion seulement après validation explicite Samira de cet aperçu.
- [ ] Après déploiement : vérifier bellabay.ca en direct (accueil mobile + ordinateur, cache `?v=20261222`), liens hero, temps de chargement (902 Ko d'images, acceptable mais à confirmer sur mobile).
- [ ] Rollback prêt : revert du commit images = retour à l'accueil actuel, aucun autre fichier touché par ce paquet.

---

## 2. GitHub — PR #23 et file gelée : état transmis, rien touché ici

- Contexte parent/mémoire 22 déc. : file gelée de 89 fichiers poussée en session interactive Samira, branche `2026-12-22`, commit `f765a896d3566f001ca3e105463ecca1a4dfa33c`, PR #23 créée et relue, **non fusionnée** ; PR #8 ouverte, #9/#10 en brouillon (ne pas fusionner sans validation Samira).
- **Point critique confirmé par les rapports locaux** (`EXECUTION-PARALLELE-22DEC.md`) : les 4 fichiers images accueil/sac/beauté **ne sont pas prouvés dans PR #23**. Ne pas annoncer « images incluses dans la PR » ; c'est un second paquet, après décision sur PR #23.
- Limite GitHub 429 rencontrée le 22 déc. : non contournée ici, aucune lecture GitHub lancée dans ce chantier. Toute vérification distante (état PR #23, aperçus Netlify, checks) = parent, espacée, une à la fois.
- Delta local post-gel en croissance (124 fichiers au dernier comptage rapporté) : ne pas l'ajouter en silence aux 89 ; geler une file suivante après PR #23.

### Checklist décision PR #23 (parent + Samira)

- [ ] Parent : relire PR #23 (89 fichiers, base/head, aperçu) — une lecture, pas de rafale.
- [ ] Samira : valider ou demander corrections, notamment surpromesses site connues (module 1 « Hygiène et sécurité » vs « Santé, sécurité, hygiène », « trousse complète » vs 0/313, « 21 modules vidéo » vs 0/21 validées) — vérifier si PR #23 les corrige ou non avant fusion.
- [ ] Fusion seulement sur accord explicite ; puis vérification live bellabay.ca.
- [ ] Ensuite seulement : paquet images (§1.4), puis gel de la file suivante.

---

## 3. Pinterest @bellabayca — flux public sain en surface, ingestion compte à diagnostiquer

### 3.1 Preuves publiques vérifiées ici le 22 déc. (lecture texte, pas navigateur live)

- URL lue : `https://bellabay.ca/feed/pinterest-catalogue-254.csv` — récupérée, crawl indiqué 2026-12-22 14:43 UTC, 1 463 lignes de texte extrait.
- En-tête : `id,title,description,link,image_link,price,availability,brand,product_type,custom_label_0,condition,google_product_category,alt_text`.
- Tête de flux : `bb-coffret-trio` → `https://bellabay.ca/img/pinterest/img1-1000x1500.jpg`, 99.99 CAD, `in stock` ; `bb-daily-repair-shampoo` → `img2-1000x1500.jpg`, 34.99 CAD ; `bb-cils-bande` → `img39-1000x1500.jpg`, 19.99 CAD.
- Queue de flux relue aussi (lignes 1300–1463) : extensions, coffrets exclusifs, bijoux, boxes — toujours `image_link` `.jpg` absolu sur bellabay.ca en 1000×1500 dans le nom, prix CAD, `in stock`, marque Bella Bay. Dernier produit lu : `bb-box-spa-at-home`, 149.97 CAD.
- Recherche `.svg` dans le flux extrait : aucun résultat. Cela soutient « image_link .jpg » sur le texte lu, sans prouver chaque ligne ni la validité binaire/droits de chaque image.
- Descriptions honnêtes sur la livraison (« Expédié directement par le fournisseur… Aucun délai garanti ») — cohérent avec 0 fournisseur vert : ne pas durcir ces promesses tant que l'exécution n'est pas prouvée.

### 3.2 État compte transmis par le parent (non revérifié ici — navigateur live requis)

- Ingestions 18–22 déc. : échec, compteurs 0/0/0.
- Lecture navigateur parent du 22 déc. : flux public .jpg confirmé, mais aucun diagnostic `image_link` ni échéance visibles dans le compte ; relance d'ingestion demandée, résultat en attente.
- Échéance 25 déc. : rapportée par avis antérieurs, **non confirmée dans le compte**. La traiter comme urgente sans l'affirmer comme prouvée.

### 3.3 Diagnostic préparé — hypothèses à trancher dans le compte, pas à l'aveugle

Le flux public semble présent et structuré, Pinterest n'ingère rien. Causes possibles, par ordre de vérification dans le compte :

1. URL de source de données enregistrée dans Pinterest ≠ URL publique (ancienne URL, faute, http vs https).
2. Domaine bellabay.ca non revendiqué/vérifié dans le compte @bellabayca, ou revendiqué par un autre compte.
3. Format/encodage refusé (délimiteur, encodage caractères accentués, taille) — le message d'erreur exact du compte le dira.
4. Images rejetées en bloc (accessibilité crawler Pinterest, droits, qualité) malgré l'extension .jpg.
5. Politique catalogue / compte en restriction (avis image_link répétés).
6. Simple délai de retraitement après la relance déjà demandée.

Aucune correction ni resoumission à l'aveugle : chaque hypothèse se tranche par le message d'erreur du compte.

### 3.4 Checklist parent navigateur (Samira présente si connexion requise)

- [ ] Rouvrir Pinterest Catalogs / sources de données ; capturer AVANT toute action : URL de flux enregistrée, dernier statut, compteurs, messages d'erreur complets, date/heure, échéance affichée s'il y en a une.
- [ ] Comparer l'URL enregistrée à `https://bellabay.ca/feed/pinterest-catalogue-254.csv` caractère par caractère.
- [ ] Relever le résultat de la relance déjà demandée ; ne pas relancer en rafale.
- [ ] Si écart d'URL prouvé : corriger seulement après autorisation nommée de Samira pour cette écriture, puis une seule relance, puis relever compteurs.
- [ ] Si URL correcte et échec 0/0/0 persistant : copier le diagnostic exact, vérifier domaine revendiqué, et préparer (sans envoyer) un message support Pinterest citant flux public, dates d'ingestion et compteurs.
- [ ] Confirmer ou infirmer l'échéance 25 déc. depuis le compte ; rapporter la preuve, pas le souvenir.

**Besoin parent explicite : tout le §3.4 exige le navigateur live / compte connecté, hors de portée de ce sous-agent.**

---

## 4. Merchant Center Canada — sain selon lecture transmise, ne pas toucher

- Lecture 22 déc. transmise : **259 produits Canada approuvés, 0 non approuvé** (contre 176 → 97 rapportés le 17 déc. ; transition introuvable dans l'historique lu).
- Non revérifié ici (compte connecté). Aucune resoumission, aucun correctif : un état 259/0 ne se « répare » pas.
- Seul suivi utile (parent, lecture) : confirmer que le flux Merchant et le flux Pinterest décrivent le même catalogue (254 dans le nom du flux Pinterest vs 259 approuvés Merchant vs 258 affichés site — écarts de comptage connus, à réconcilier dans un inventaire source unique, chantier séparé).
- Rappel vérité : approbation Merchant ≠ produit vert ≠ vente. Fournisseurs 0 vert, ventes confirmées 0 $ au 22 déc.

---

## 5. Fournisseurs — 0 vert, deux pistes proches, brouillons prêts (aucun envoi)

État mémoire au 22 déc. : **0 fournisseur 100 % vert prêt à vendre.** Résumé des refus/incompatibles déjà tranchés (ne pas rouvrir sans fait nouveau) : Mutual, Asung, Canada Hair, IVY/MYLANA refusent le dropshipping direct ; Blanka et viaGlamour exigent un abonnement fulfillment ; Costway a refusé la candidature ; Selfnamed refuse le Canada ; Brands Warehouse : dropshipping Québec sans minimum mais surtout parfums, sans photos ni autorisation de marque complète, INCI/étiquetage au revendeur ; Aosom : bellabay.ca seulement tant que la contradiction blogue/courriel n'est pas tranchée, certificats jouets incomplets ; Awin QP Jewellers approuvé 8–15 %, paiement incomplet, 0 $ prouvé.

### 5.1 Maurina Beauté — sérum vitamine C 20 % 60 ml (le plus proche du modèle)

Acquis écrits (17 déc., Hanane Ben Khay) : revente autorisée, aucun minimum/stock, commission 30 %, photos/vidéos officielles utilisables.
Manquants bloquants : prix CAD, qui encaisse et qui expédie, base et versement des 30 %, INCI complète, étiquetage FR/EN. Ils demandent nom légal, enregistrement et adresse complète — adresse affichée Bella Bay : bellabay.ca (pas d'adresse physique).

**Brouillon de questions — PRÊT, NON ENVOYÉ (envoi = autorisation Samira) :**

> Objet : Sérum vitamine C 20 % 60 ml — confirmation écrite avant mise en vente sur bellabay.ca
>
> Bonjour Hanane, merci pour votre réponse du 17 décembre. Pour publier la fiche sur bellabay.ca, il me faut par écrit :
> 1. Prix de vente CAD exact du sérum 60 ml, taxes incluses ou en sus ?
> 2. Qui encaisse le paiement de la cliente : Bella Bay ou Maurina Beauté ?
> 3. Qui expédie à la cliente, depuis où, délai et frais de livraison au Québec ?
> 4. Commission 30 % : calculée sur quel montant (avant/après taxes et livraison), versée comment et à quelle fréquence ?
> 5. Liste INCI complète du produit.
> 6. Étiquetage bilingue français/anglais conforme Canada : oui/non, photo de l'étiquette ?
> 7. Retours : qui les reçoit, qui paie le retour, délai de remboursement ?
> 8. Photos/vidéos officielles : fichiers haute résolution et confirmation d'usage sur bellabay.ca et nos réseaux.
> Adresse de la boutique : bellabay.ca. Dès vos réponses, je publie la fiche. — Samira Chamoun, Bella Bay

Critère vert Maurina : réponses écrites aux 8 points + fiche publiée sans promesse non confirmée + paiement testé de bout en bout. Avant cela : non vert, ne pas annoncer.

### 5.2 Silhouet-Tone — Blu Stream XV 410136 (fiche staging prête, bloquée photos/compte)

Acquis écrits (21 déc., Louis-Daniel Simard) : Blu Stream XV 410136 à 599 $ + taxes, base 410152 à 70 $, livraison vapo+base Laval/Montréal 48,75 $ + taxes, garantie 2 ans, listage sans stock autorisé sur bellabay.ca, compte + soumission approuvée par commande, **fermés 24 déc.–4 janv.** Relance du 22 déc. pour photos haute résolution et droits d'usage (état transmis).
Staging local revérifié ici : `~/workspace/bella-bay/site/blu-stream-xv-410136.html` (6,9 Ko) + note `BLU-STREAM-XV-410136-INTEGRATION.md`. Prix choisi 849 $ CAD + taxes, aucun bouton commande/paiement actif (demande de confirmation par courriel seulement), emplacement photo officielle vide et assumé, aucune photo/avis inventé. Coût livré Laval–Montréal 717,75 $ avant taxes → écart brut 131,25 $ à 849 $, avant frais de paiement/taxes nettes/retours : ce n'est pas un profit net.

**Brouillon de questions — PRÊT, NON ENVOYÉ (à envoyer avant la fermeture du 24 déc. si Samira autorise, sinon le 5 janv.) :**

> Objet : Blu Stream XV 410136 — photos, droits et confirmation avant publication sur bellabay.ca
>
> Bonjour Louis-Daniel, merci pour la confirmation du 21 décembre (410136 à 599 $ + taxes, base 410152 à 70 $, listage sans stock autorisé). Avant de publier la fiche à 849 $ + taxes, il me faut :
> 1. Photos officielles haute résolution du 410136 et de la base 410152, avec autorisation écrite d'usage sur bellabay.ca.
> 2. Ouverture/confirmation du compte Bella Bay et marche à suivre exacte par commande (soumission approuvée : délai de réponse ?).
> 3. Régions du Québec où la livraison est incluse à 849 $ + taxes, et prix final par région hors zone.
> 4. Délai d'expédition Purolator après soumission approuvée et paiement.
> 5. Confirmation écrite : documentation bilingue FR/EN et certification QPS.
> 6. Procédure défaut/retour et dommage transport, par écrit.
> Adresse de la boutique : bellabay.ca. — Samira Chamoun, Bella Bay

Critère vert Silhouet-Tone : compte confirmé + photos/droits écrits + prix final régional écrit + paiement testé. Avant cela : fiche staging seulement, non publiée, aucun bouton actif — état actuel correct.

### 5.3 Ordre de fermeture recommandé (vitesse réelle, pas volume)

1. **Maurina d'abord** : aucun minimum/stock, commission, photos acquises — 8 réponses écrites suffisent à publier une fiche honnête. C'est le chemin le plus court vers un premier produit physique vert.
2. **Silhouet-Tone en parallèle mais calendaire** : fenêtre avant fermeture 24 déc.–4 janv. ; sinon reprise 5 janv. sans perdre la fiche staging.
3. Ne pas rouvrir les refus tranchés ; ne pas payer d'abonnement fulfillment (Blanka/viaGlamour) sans autorisation Samira — modèle Bella Bay : gratuit d'abord, aucun stock, aucun minimum.

---

## 6. Séquence unique recommandée au parent (une action à la fois)

1. **Parent navigateur** : diagnostic Pinterest compte (§3.4) + résultat de la relance ; confirmer/infirmer échéance 25 déc. Lecture d'abord, écriture seulement si écart prouvé + autorisation Samira nommée.
2. **Samira** : autoriser ou non l'envoi des deux brouillons fournisseurs (§5.1, §5.2 — Silhouet-Tone avant le 24 déc. si oui).
3. **Samira + parent** : décision PR #23 (relecture espacée, fusion seulement sur accord explicite), vérification live.
4. **Samira** : trancher « 5 étoiles » et parfum ; puis paquet images 4 fichiers (§1.4), aperçu, fusion après validation, vérification live mobile/ordinateur.
5. Merchant : ne rien toucher (259/0) ; réconciliation des comptages 254/258/259 dans un inventaire source séparé.

## Preuves et limites de ce chantier

- Fait ici : recalcul tailles/hashs des 4 fichiers staging + manifeste NUL, `node --check`, parse XML des 3 SVG, relecture du JS et des textes commit/PR, lecture publique du flux Pinterest (tête, queue, recherche .svg), relecture des rapports locaux site/GitHub/Pinterest et de la mémoire fournisseurs au 22 déc., contrôle du staging Blu Stream.
- Non fait (interdit ou hors portée) : fusion/publication GitHub, resoumission Pinterest/Merchant, contact/envoi fournisseur, paiement/abonnement/contrat, contournement 429, navigateur live. États de compte (Pinterest 0/0/0, Merchant 259/0, PR #23) = contexte parent/mémoire 22 déc., non revérifiés dans les comptes.
- Vérité commerciale inchangée : 0 produit vert, 0 $ ventes/commissions confirmées, 0 paiement bout en bout testé au 22 déc. Ce chantier prépare et prouve l'état ; il ne crée ni vente ni produit vert à lui seul.
