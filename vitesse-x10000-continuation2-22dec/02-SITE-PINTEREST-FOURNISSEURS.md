# Bella Bay — Vitesse x10000 continuation 2, chantier 02 : site / Pinterest / fournisseurs — 22 décembre 2026

Lecture publique et préparation seulement. Aucun paiement, abonnement, contrat, finance/banque, envoi, fusion, resoumission ni publication sensible sans autorisation nommée de Samira. Modèle avis intact. Adresse publique : bellabay.ca seulement. Shopify payant retiré. Compte Pinterest/Merchant, GitHub distant et navigateur connecté : parent seulement.

## Vérité inchangée

**Ventes confirmées 0 $, commissions 0 $, produit vert 0, fournisseur vert 0, paiement de bout en bout testé 0.** Affiché (258), flux nommé 254, Merchant approuvé (259) ≠ vendable/vert.

## 1. Preuves relues dans cette continuation 2

### 1.1 Accueil bellabay.ca — lecture publique
- `browser.open https://bellabay.ca/` : crawl indiqué 2026-12-22 14:53 UTC (09:53 EST), 1 143 lignes extraites; site en ligne au moment du crawl, pas une preuve à la seconde.
- Affiché : « 258 produits », code BELLA −10 %, Academy « 32 cours… 884 heures », « 21 modules vidéo, 3 manuels, trousse complète », livraison suivie/mondiale, prix CAD, hero actuel Academy (`academy-hero-20261219.webp` dans la note d'images du crawl).
- Recherche `accueil-site` dans le texte extrait : aucun résultat → cohérent avec **staging images accueil site/sac/beauté prêt mais NON publié**. L'accueil visé est bien l'accueil du site, pas juste Academy.
- Surpromesses connues toujours visibles face à la vérité : « 21 modules vidéo » vs 0/21 validées, « trousse complète » vs trousses 0/313, 258 affichés vs 0 vert.
- Mention « ★★★★★ 5,0/5 — Avis Google » relevée seulement; **modèle avis non touché**.

### 1.2 Flux Pinterest public
- `browser.open https://bellabay.ca/feed/pinterest-catalogue-254.csv` : crawl indiqué 2026-12-22 14:43 UTC (09:43 EST), 1 463 lignes extraites.
- En-tête : `id,title,description,link,image_link,price,availability,brand,product_type,custom_label_0,condition,google_product_category,alt_text`.
- Tête : `bb-coffret-trio` 99.99 CAD, `image_link https://bellabay.ca/img/pinterest/img1-1000x1500.jpg`; `bb-daily-repair-shampoo` 34.99 CAD, `img2-1000x1500.jpg`. Queue relue lignes 1350–1463 : extensions/coffrets/bijoux/boxes, `image_link` .jpg absolu bellabay.ca `1000x1500`, prix CAD, `in stock`, marque Bella Bay; dernier produit lu `bb-box-spa-at-home` 149.97 CAD.
- Recherche `.svg` dans le texte extrait : aucun résultat. Soutient « flux public .jpg sain » sur le texte lu; ne prouve ni chaque binaire image, ni les droits, ni le compte exact de produits (254 = nom du flux, non recompté ligne à ligne ici).
- Descriptions : « Expédié directement par le fournisseur… Aucun délai garanti » — ne pas durcir tant que 0 fournisseur vert.
- **Compte Pinterest (contexte parent, non revérifié ici)** : ingestions 18–22 déc. en échec 0/0/0, aucun diagnostic image_link ni échéance visibles à la lecture navigateur du 22 déc., relance déjà demandée et en attente du parent. Cause non établie par la lecture publique. **Aucune resoumission ici.** L'échéance 25 déc. rapportée par courriel reste à confirmer/infirmer depuis le compte.

### 1.3 Staging images — revérifié localement, inchangé
Dossier `~/workspace/bella-bay/site/publish-images-sac-parfum-accueil-22dec/`, manifeste `site/publish-images-sac-parfum-accueil-22dec.paths` :

| Fichier dépôt | Octets | SHA-256 (début) |
|---|---:|---|
| `accueil-2026.js` | 3 130 | `ed1b92891406c187` |
| `accueil-site.svg` | 314 072 | `59b3f9476b9e528c` |
| `img/bb-women-sac-bijoux.svg` | 281 996 | `306d0dab1c089b8f` |
| `img/bb-beauty.svg` | 302 884 | `b4be2229b03e3253` |
| **Total** | **902 082** | 4 fichiers |

- `node --check accueil-2026.js` : OK dans cette continuation.
- JS : accueil seulement (`/` et `/index.html`), hero accueil site complet non zoomé, options carrées Voir Boutique / Voir Academy / Espace client (`espace-client-nouveau.html`) / Campus (`campus.html`), cartes « Les univers Bella Bay » sac/bijoux et BB Beauty, mentions « Présentation de l'univers Bella Bay », aucun prix/bouton d'achat/stock/délai promis.
- **Image beauté : trousse + miroir, aucun flacon de parfum visible.** Libellé d'univers « beauté et parfum » en présentation seulement, aucune affirmation produit parfum.
- **Mentions « 5 étoiles » incrustées** (accueil « 5 ÉTOILES », sac « QUALITÉ 5 ÉTOILES ») : standard interne visé, pas certification externe prouvée — **à valider par Samira avant toute publication**.
- Images générées de présentation : jamais produit réel livrable, ni preuve fournisseur/conformité.
- À vérifier en direct par le parent avant publication : les 4 cibles du hero, surtout `espace-client-nouveau.html` (PR #13 fusionnée 21 déc. mais page encore 404/non branchée à la vérification selon contexte).

### 1.4 GitHub / Merchant — contexte parent, rien touché ici
- PR #23, branche `2026-12-22`, commit `f765a896d3566f001ca3e105463ecca1a4dfa33c`, 89 fichiers, créée et relue, **non fusionnée**. Les 4 fichiers images ne sont pas prouvés dans PR #23 : paquet séparé après décision sur PR #23, ne pas empiler deux publications non relues.
- Limite GitHub 429 rencontrée : **non contournée**, ne pas marteler l'API; une lecture espacée à la fois, par le parent, en session interactive Samira pour toute approbation.
- Google Merchant Center Canada : 259 approuvés / 0 refusé (contexte parent). Approuvé ≠ vert. Ne rien resoumettre.
- Écarts de comptage à réconcilier dans un inventaire source unique (chantier séparé) : flux Pinterest 254 / site 258 / Merchant 259.

## 2. Décisions exactes à poser à Samira (prêtes, une réponse chacune)

Aucune publication/fusion/envoi avant réponses écrites.

1. **5 étoiles** — « Samira, pour les images d'accueil et de sac en attente : (A) vous validez par écrit la mention “5 étoiles” telle quelle, (B) on régénère les visuels sans la mention, ou (C) on retouche ? Recommandation : B, ou A en connaissance de cause. Rien ne sera publié avant votre choix. »
2. **Parfum** — « Samira, l'image beauté ne montre aucun flacon de parfum. (A) On garde le libellé d'univers “beauté et parfum” en présentation seulement, sans affirmation produit — état actuel du staging, recommandé — ou (B) on produit d'abord un vrai visuel parfum avant publication ? »
3. **PR #23 puis images** — « Samira, PR #23 (89 fichiers, branche 2026-12-22) est créée et relue, non fusionnée, et les 4 images accueil/sac/beauté n'y sont pas prouvées. Autorisez-vous : (A) relecture finale PR #23, fusion seulement sur votre accord explicite après aperçu, puis paquet images séparé avec aperçu mobile/ordinateur et fusion après votre validation ; (B) corrections d'abord (préciser) ; ou (C) pause ? » Vérifier dans la relecture si PR #23 corrige module 1 « Santé, sécurité, hygiène » (cet ordre), « trousse complète » vs 0/313, « 21 modules vidéo » vs 0/21.
4. **Envois fournisseurs** — « Samira, autorisez-vous par écrit l'envoi des deux brouillons du §3 tels quels — Maurina Beauté (8 questions) et Silhouet-Tone (6 questions, avant leur fermeture du 24 déc. au 4 janv., sinon le 5 janv.) ? Aucun envoi sans votre oui nommé pour chacun. »

## 3. Fournisseurs — 0 vert, brouillons prêts (aucun envoi fait)

Tranchés, ne pas rouvrir sans fait nouveau : Mutual, Asung, Canada Hair, IVY/MYLANA (dropshipping direct refusé); Blanka/viaGlamour (abonnement fulfillment); Costway (candidature refusée); Selfnamed (Canada refusé); Brands Warehouse (surtout parfums, sans photos ni autorisation de marque complète, INCI/étiquetage au revendeur); Aosom (bellabay.ca seulement tant que contradiction blogue/courriel non tranchée, certificats jouets incomplets); Awin QP Jewellers 8–15 %, paiement incomplet, 0 $ prouvé; FOREO code BELLABAY en attente Canada/commission.

### 3.1 Maurina Beauté — sérum vitamine C 20 % 60 ml (chemin le plus court)
Acquis écrits 17 déc. : revente autorisée, aucun minimum/stock, commission 30 %, photos/vidéos officielles utilisables. Manquent : prix CAD, qui encaisse/expédie, base/versement des 30 %, INCI complète, étiquetage FR/EN.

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

### 3.2 Silhouet-Tone — Blu Stream XV 410136 (fermés 24 déc.–4 janv.)
Acquis écrits 21 déc. : 410136 à 599 $ + taxes, base 410152 à 70 $, livraison vapo+base Laval/Montréal 48,75 $ + taxes, garantie 2 ans, listage sans stock autorisé sur bellabay.ca, compte + soumission approuvée par commande. Fiche staging locale `~/workspace/bella-bay/site/blu-stream-xv-410136.html` non publiée, prix envisagé 849 $ + taxes, aucun bouton actif, aucune photo/avis inventé.

> Objet : Blu Stream XV 410136 — photos, droits et confirmation avant publication sur bellabay.ca
>
> Bonjour Louis-Daniel, merci pour la confirmation du 21 décembre (410136 à 599 $ + taxes, base 410152 à 70 $, listage sans stock autorisé). Avant de publier la fiche à 849 $ + taxes, il me faut :
> 1. Photos officielles haute résolution du 410136 et de la base 410152, avec autorisation écrite d'usage sur bellabay.ca.
> 2. Ouverture/confirmation du compte Bella Bay et marche à suivre exacte par commande (soumission approuvée : délai de réponse ?).
> 3. Régions du Québec où la livraison est incluse à 849 $ + taxes, et prix final par région hors zone.
> 4. Délai d'expédition après soumission approuvée et paiement.
> 5. Confirmation écrite : documentation bilingue FR/EN et certification.
> 6. Procédure défaut/retour et dommage transport, par écrit.
> Adresse de la boutique : bellabay.ca. — Samira Chamoun, Bella Bay

Vert seulement après : compte confirmé + photos/droits écrits + prix final régional écrit + paiement testé.

## 4. Checklist parent (navigateur live / session Samira)

- **Pinterest compte** : capturer avant toute action URL de flux enregistrée, dernier statut, compteurs, messages d'erreur complets, date/heure, échéance affichée; comparer l'URL à `https://bellabay.ca/feed/pinterest-catalogue-254.csv` caractère par caractère; relever le résultat de la relance déjà demandée sans relancer en rafale; écriture seulement si écart prouvé + autorisation nommée de Samira, puis une seule relance; si URL correcte et 0/0/0 persistant, copier le diagnostic exact, vérifier domaine revendiqué, préparer sans envoyer un message support. Confirmer/infirmer l'échéance 25 déc. depuis le compte.
- **Site/GitHub** : décisions §2.1–2.3, une lecture PR #23 espacée (429), vérification live des 4 cibles hero, aperçu mobile/ordinateur, fusion seulement sur accord explicite, vérification live après déploiement, rollback = revert du commit images.
- **Merchant** : ne rien toucher (259/0). **Fournisseurs** : envois seulement sur oui nommé (§2.4), Silhouet-Tone avant le 24 déc. sinon 5 janv.

## Prochaine action unique

**Parent : diagnostic Pinterest compte en navigateur live (§4) et, dans le même échange avec Samira, poser les 4 décisions du §2 (5 étoiles, parfum, PR #23/images, envois Maurina + Silhouet-Tone).** Rien d'autre ne débloque ce chantier sans ces réponses.

## Limites

Fait ici : lecture publique accueil + flux Pinterest (tête/queue/recherches `.svg` et `accueil-site`), recalcul tailles/SHA-256 des 4 fichiers staging, `node --check`, relecture des fichiers de cadrage et du rapport continuation 1. Non fait (interdit/hors portée) : comptes Pinterest/Merchant, GitHub distant, navigateur live, envois, fusion, publication, resoumission, paiement. États de compte/PR = contexte parent 22 déc., non revérifiés dans les comptes.
