# Bella Bay — Vitesse x10000, continuation chantier 02 : site / Pinterest / fournisseurs — 22 décembre 2026

Lecture publique et préparation seulement. Aucun envoi fournisseur/client, aucune fusion, resoumission, publication sensible, paiement, abonnement, contrat ni finance/banque. Modèle avis non touché. Adresse publique : bellabay.ca seulement. Diagnostic compte Pinterest et toute action navigateur connectée : parent.

## Vérité inchangée

**Ventes 0 $, produit vert 15/15 : 0, fournisseur vert 0.** Affiché/approuvé ≠ vendable/vert. Shopify payant retiré.

## 1. Preuves relues dans cette continuation

### 1.1 Flux Pinterest public
- URL fournie relue par `browser.open` : `https://bellabay.ca/feed/pinterest-catalogue-254.csv`, crawl indiqué 2026-12-22 14:43 UTC, 1 463 lignes de texte extrait.
- En-tête : `id,title,description,link,image_link,price,availability,brand,product_type,custom_label_0,condition,google_product_category,alt_text`.
- Tête : `bb-coffret-trio` 99.99 CAD `in stock`, image `https://bellabay.ca/img/pinterest/img1-1000x1500.jpg` ; `bb-daily-repair-shampoo` 34.99 CAD, `img2-1000x1500.jpg` ; `bb-cils-bande` 19.99 CAD, `img39-1000x1500.jpg`.
- Queue relue lignes 1300–1431 : extensions/coffrets/bijoux, `image_link` .jpg absolu bellabay.ca en 1000x1500 dans le nom, prix CAD, `in stock`, marque Bella Bay.
- Recherche `.svg` dans le texte extrait : aucun résultat. Cela soutient « image_link .jpg » sur le texte lu, sans prouver chaque ligne, le binaire ni les droits de chaque image, ni le compte exact de 254 produits (nom du flux ≠ comptage revérifié ligne à ligne ici).
- Descriptions : « Expédié directement par le fournisseur… Aucun délai garanti » — ne pas durcir tant que l'exécution fournisseur n'est pas prouvée (0 vert).
- **Compte @bellabayca (contexte parent, non revérifié ici)** : ingestions 18–22 déc. échec 0/0/0, relance navigateur en attente de résultat parent, échéance 25 déc. non confirmée dans le compte. Cause non établie par la lecture publique. Aucune resoumission ici.

### 1.2 Page d'accueil bellabay.ca en lecture publique
- Relue par `browser.open`, crawl indiqué 2026-12-22 14:53 UTC, 1 143 lignes extraites. Site en ligne.
- Affiché en direct : « 258 produits », Academy « 32 cours… 884 heures », « 21 modules vidéo, 3 manuels, trousse complète », code BELLA -10 %, livraison suivie/mondiale, prix CAD. **Surpromesses connues toujours visibles** face à la vérité : 21 modules vidéo vs 0/21 validées, trousse complète vs 0/313, 258 affichés ≠ vendables (0 vert).
- Mention avis affichée « ★★★★★ 5,0/5 — Avis Google » : relevée seulement, **modèle avis non touché** conformément à l'interdit.
- Recherche `accueil-site` dans le texte extrait : aucun résultat — cohérent avec **staging images NON publié**. Hero actuel lu : image Academy (`academy-hero-20261219.webp` selon la note d'images du crawl), pas le nouveau hero accueil du site.

### 1.3 Staging local revérifié
Dossier : `~/workspace/bella-bay/site/publish-images-sac-parfum-accueil-22dec/`

| Fichier | Octets | SHA-256 (début) | Contrôle |
|---|---:|---|---|
| `accueil-2026.js` | 3 130 | `ed1b92891406c187` | `node --check` OK |
| `accueil-site.svg` | 314 072 | `59b3f9476b9e528c` | conforme manifest.json |
| `img/bb-women-sac-bijoux.svg` | 281 996 | `306d0dab1c089b8f` | conforme manifest.json |
| `img/bb-beauty.svg` | 302 884 | `b4be2229b03e3253` | conforme manifest.json |
| **Total** | **902 082** | — | 4 fichiers, inchangé |

- JS relu : accueil seulement (`/` et `/index.html`), hero `/accueil-site.svg?v=20261222` image complète `width:100%;height:auto` sans zoom/recadrage, options carrées Voir Boutique (`#boutique`), Voir Academy (`/academie`), Espace client (`/espace-client-nouveau.html`), Campus (`/campus.html`) ; cartes « Les univers Bella Bay » sac/bijoux et « BB Beauty — beauté et parfum », chacune « Présentation de l'univers Bella Bay », aucun prix/bouton/stock/délai. Alt beauté : trousse et miroir, aucun flacon.
- Images = présentations générées, jamais produit réel, ni preuve produit/fournisseur/conformité.
- À vérifier en direct avant toute publication (parent) : les 4 cibles du hero, surtout `/espace-client-nouveau.html` (PR #13 fusionnée 21 déc. mais page encore 404/non branchée à la vérification selon contexte).
- Blu Stream staging présent : `~/workspace/bella-bay/site/blu-stream-xv-410136.html` (6 988 octets), non publié.

### 1.4 GitHub / Merchant (contexte parent, rien touché ici)
- Branche `2026-12-22`, PR #23 créée/relue **NON fusionnée**, 89 fichiers, commit `f765a896d3566f001ca3e105463ecca1a4dfa33c`. Les 4 fichiers images ne sont pas prouvés dans PR #23 : paquet séparé après décision PR #23. Limite GitHub 429 rencontrée : ne pas contourner, ne pas marteler l'API, une lecture espacée à la fois par le parent.
- Google Merchant Center Canada : 259 approuvés / 0 refusé (contexte parent). Approuvé ≠ vert. Ne rien resoumettre. Écarts de comptage 254 (flux Pinterest) / 258 (site) / 259 (Merchant) à réconcilier dans un inventaire source unique, chantier séparé.

## 2. Décisions exactes à demander à Samira (formulations prêtes)

Poser telles quelles, une réponse par décision. Aucune publication/fusion/envoi avant réponses écrites.

1. **« 5 étoiles » dans les images staging** (accueil + sac, mentions incrustées « 5 ÉTOILES » / « QUALITÉ 5 ÉTOILES », standard interne visé, pas une certification externe prouvée) :
   « Samira, pour les images d'accueil et de sac en attente : (A) vous validez par écrit la mention “5 étoiles” telle quelle, (B) on régénère les visuels sans la mention, ou (C) on retouche ? Recommandation : B, ou A en connaissance de cause. Rien ne sera publié avant votre choix. »
2. **Parfum / libellé beauté** (image BB Beauty = trousse + miroir, aucun flacon visible, présentation seulement) :
   « Samira, l'image beauté ne montre aucun flacon de parfum. (A) On garde le libellé d'univers “beauté et parfum” en présentation seulement, sans aucune affirmation produit — état actuel du staging, recommandé — ou (B) on produit d'abord un vrai visuel parfum avant publication ? »
3. **PR #23 puis images** (ordre strict, ne pas empiler deux publications non relues) :
   « Samira, PR #23 (89 fichiers, branche 2026-12-22) est créée et relue, non fusionnée, et les 4 images d'accueil/sac/beauté n'y sont pas prouvées. Autorisez-vous : (A) relecture finale PR #23 puis fusion seulement sur votre accord explicite après aperçu, ensuite paquet images séparé avec aperçu mobile/ordinateur et fusion après votre validation ; (B) corrections d'abord (préciser) ; ou (C) pause ? »
   À vérifier dans cette relecture : PR #23 corrige-t-elle les surpromesses connues (module 1 « Santé, sécurité, hygiène » dans cet ordre, « trousse complète » vs 0/313, « 21 modules vidéo » vs 0/21 validées) ou non, avant fusion.
4. **Envois fournisseurs** (voir §3) :
   « Samira, autorisez-vous par écrit l'envoi des deux brouillons ci-dessous, tels quels — Maurina Beauté (8 questions) et Silhouet-Tone (6 questions, avant leur fermeture du 24 déc. au 4 janv., sinon le 5 janv.) ? Aucun envoi sans votre oui nommé pour chacun. »

## 3. Fournisseurs — 0 vert, brouillons prêts à envoyer sur autorisation (aucun envoi fait)

Refus/incompatibles déjà tranchés, ne pas rouvrir sans fait nouveau : Mutual, Asung, Canada Hair, IVY/MYLANA (dropshipping direct refusé) ; Blanka/viaGlamour (abonnement fulfillment) ; Costway (candidature refusée) ; Selfnamed (Canada refusé) ; Brands Warehouse (surtout parfums, sans photos ni autorisation de marque complète) ; Aosom (bellabay.ca seulement tant que la contradiction blogue/courriel n'est pas tranchée, certificats jouets incomplets) ; Awin QP Jewellers 8–15 %, paiement incomplet, 0 $ prouvé.

### 3.1 Maurina Beauté — sérum vitamine C 20 % 60 ml (chemin le plus court)
Acquis écrits 17 déc. : revente autorisée, aucun minimum/stock, commission 30 %, photos/vidéos utilisables. Manquants : prix CAD, encaissement/expédition, base/versement des 30 %, INCI, étiquetage FR/EN.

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

Vert seulement après : 8 réponses écrites + fiche honnête publiée + paiement testé de bout en bout.

### 3.2 Silhouet-Tone — Blu Stream XV 410136 (calendaire : fermés 24 déc.–4 janv.)
Acquis écrits 21 déc. : 410136 à 599 $ + taxes, base 410152 à 70 $, livraison vapo+base Laval/Montréal 48,75 $ + taxes, garantie 2 ans, listage sans stock autorisé sur bellabay.ca, compte + soumission approuvée par commande. Fiche staging locale prête (prix choisi 849 $ CAD + taxes, aucun bouton actif, emplacement photo vide assumé, aucune photo/avis inventé ; écart brut 131,25 $ avant frais/taxes nettes/retours ≠ profit net).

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

Vert seulement après : compte confirmé + photos/droits écrits + prix final régional écrit + paiement testé.

## 4. Blocages et checklist parent

- **Pinterest compte (parent navigateur live, Samira présente si connexion requise)** : capturer avant toute action URL de flux enregistrée, dernier statut, compteurs, messages d'erreur complets, date/heure, échéance affichée ; comparer l'URL à `https://bellabay.ca/feed/pinterest-catalogue-254.csv` caractère par caractère ; relever le résultat de la relance déjà demandée sans relancer en rafale ; écriture seulement si écart prouvé + autorisation nommée de Samira, puis une seule relance ; si URL correcte et 0/0/0 persistant, copier le diagnostic exact, vérifier domaine revendiqué, préparer sans envoyer un message support. Confirmer/infirmer l'échéance 25 déc. depuis le compte.
- **Site** : décisions §2.1–2.3, vérification live des 4 cibles hero, aperçu, fusion seulement sur accord explicite, vérification live mobile/ordinateur après déploiement, rollback = revert du commit images.
- **GitHub** : une lecture PR #23 espacée (429), pas de rafale ni contournement.
- **Merchant** : ne rien toucher (259/0).

## Prochaine action unique

**Parent : diagnostic Pinterest compte en navigateur live (§4) et, dans le même échange avec Samira, poser les 4 décisions exactes du §2 (5 étoiles, parfum, PR #23/images, envois Maurina + Silhouet-Tone avant le 24 déc.).** Rien d'autre ne débloque ce chantier sans ces réponses ; aucun envoi/fusion/resoumission avant elles.

## Limites

Fait ici : relecture des 2 fichiers de cadrage, lecture publique flux Pinterest (tête/queue/recherche .svg) et accueil bellabay.ca, recalcul tailles/hashs des 4 fichiers staging, `node --check`, relecture JS. Non fait (interdit/hors portée) : compte Pinterest/Merchant, GitHub distant, navigateur live, envois, fusion, publication, resoumission. États de compte = contexte parent 22 déc., non revérifiés dans les comptes.
