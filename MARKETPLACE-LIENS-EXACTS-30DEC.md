# Marketplace — liens exacts prêts — Bella Bay — 30 décembre 2026

**Règle appliquée (demande Samira) : chaque article Marketplace lie `bellabay.ca`, redirigé directement vers l'article du site (page d'achat du produit précis) — jamais la page d'accueil, jamais un lien générique.**
**Aucun envoi, aucune publication, aucun frais dans cette préparation.** Publication seulement après le « Oui » exact de Samira, un article à la fois.

## Vérité d'inventaire (source : `CATALOGUE-500-VERITE-30DEC.csv`, 500 fiches)

| Statut | Nombre | Marketplace |
|---|---|---|
| **VERT — réellement achetable** | **3** (Guide, V18, Calculateur, Payhip) | **Listables maintenant** (textes exacts ci-dessous) |
| ORANGE — proche, bloqué | 43 (21 Academy numérique, 7 dropshipping, 6 affiliation, 5 POD, 2 physique pro, 1 affiliation/commission, 1 commande à l'unité) | **Ne pas lister** : validation Samira/prix/fournisseur/checkout manquants |
| ROUGE — fiches catalogue à compléter | 454 (coffrets, extensions, soins, coiffure, maquillage, spa, ongles, bijoux, maison, enfants, animaux…) | **Ne pas lister** : aucun prix validé, aucun fournisseur confirmé par écrit, aucun lien d'achat |

Commandes prouvées au 30 déc. : 0. Paiement de bout en bout testé : 0.

## Architecture de lien (une redirection par article)

Chaque annonce affiche un lien court `bellabay.ca/mp/<slug>` qui redirige (302) directement vers la page d'achat Payhip du produit, UTM Marketplace intégrés dans la cible. Avantage : si la page d'achat change, on corrige la redirection, pas les annonces.

| Article Marketplace | Lien affiché dans l'annonce | Redirige directement vers (cible exacte) |
|---|---|---|
| Guide Maquillage des Fêtes — 9,99 $ CAD | `https://bellabay.ca/mp/guide-fetes` | `https://payhip.com/b/OBo3V?utm_source=facebook&utm_medium=marketplace&utm_campaign=guide_fetes_2026&utm_content=listing_guide` |
| Manuel V18 Mariée/soirée/photo — 29,99 $ CAD | `https://bellabay.ca/mp/manuel-v18` | `https://payhip.com/b/V2l1A?utm_source=facebook&utm_medium=marketplace&utm_campaign=v18_2026&utm_content=listing_v18` |
| Calculateur de marge — 24,99 $ CAD | `https://bellabay.ca/mp/calculateur-marge` | `https://payhip.com/b/P1iQ4?utm_source=facebook&utm_medium=marketplace&utm_campaign=calculateur_marge&utm_content=listing_calculateur` |

### ⚠️ Étape manquante avant publication (honnête)
Ces 3 redirections `/mp/…` **n'existent pas encore sur bellabay.ca** (aucune trace dans les fichiers du site). Elles doivent être ajoutées au site puis testées une par une avant de publier les annonces — sinon le lien affiché mènera à une page introuvable. Règles prêtes à coller (format `_redirects` Netlify, hébergeur du site) :

```
/mp/guide-fetes        https://payhip.com/b/OBo3V?utm_source=facebook&utm_medium=marketplace&utm_campaign=guide_fetes_2026&utm_content=listing_guide  302
/mp/manuel-v18         https://payhip.com/b/V2l1A?utm_source=facebook&utm_medium=marketplace&utm_campaign=v18_2026&utm_content=listing_v18  302
/mp/calculateur-marge  https://payhip.com/b/P1iQ4?utm_source=facebook&utm_medium=marketplace&utm_campaign=calculateur_marge&utm_content=listing_calculateur  302
```

Test après déploiement (obligatoire, 3 clics) : chaque `bellabay.ca/mp/…` doit atterrir sur la bonne page Payhip, bon produit, bon prix (9,99 / 29,99 / 24,99 $ CAD), UTM visibles dans l'URL. Tant que ce test n'est pas fait, les annonces restent en brouillon.

**Convention pour tout le catalogue (454 + 43) :** quand une fiche passe VERT (fournisseur écrit + prix + checkout testé), on crée `bellabay.ca/mp/<slug-produit>` → page d'achat du produit avec `utm_source=facebook&utm_medium=marketplace&utm_campaign=<slug>&utm_content=listing_<slug>`, puis seulement on liste. Aucune fiche ROUGE/ORANGE ne reçoit d'annonce ni de redirection publique.

## Règles Marketplace à respecter à la publication
- Produits **numériques** : le dire clairement dans le titre et le texte (« PDF », « téléchargement »), aucun envoi postal promis, aucune adresse physique (bellabay.ca seulement).
- État : **Neuf**. Prix affiché = prix réel Payhip (+ taxes mentionnées dans le texte).
- Vérifier au moment de publier que la catégorie choisie accepte les produits numériques et les liens externes; ne pas contourner un refus, ne pas déguiser en produit physique.
- Images premium existantes (ci-dessous), logo Bella Bay, rose poudré → magenta et doré.

---

## 1. Guide Maquillage des Fêtes — 9,99 $ CAD
- Image : `refait-premium-25dec/pinterest-guide-fetes-PREMIUM-1000x1500.png`
- Lien dans l'annonce : `https://bellabay.ca/mp/guide-fetes`

**Titre exact :**
```
Guide maquillage des Fêtes en 15 minutes — Bella Bay Academy (PDF)
```
**Description exacte :**
```
Maquillage des Fêtes en 15 minutes, minute par minute : 3 versions (naturelle, glamour, photo flash), erreurs à éviter et corrections, kit retouche 2 minutes, checklist écran.

Guide numérique PDF Bella Bay Academy — 9,99 $ CAD + taxes. Produit numérique : aucun envoi postal, téléchargement automatique après paiement.

Achat direct : https://bellabay.ca/mp/guide-fetes
Bella Bay Academy — bellabay.ca — Certification interne Bella Bay Academy.
```
**Mots-clés :** maquillage des fêtes, maquillage Noël, maquillage Nouvel An, guide maquillage PDF, Bella Bay Academy

**EN — Title:** `Holiday Makeup in 15 Minutes Guide — Bella Bay Academy (PDF)`
**EN — Description:**
```
Holiday makeup in 15 minutes, minute by minute: 3 versions (natural, glam, flash photo), mistakes to avoid and corrections, 2-minute touch-up kit, on-screen checklist.

Digital PDF guide, Bella Bay Academy — CAD 9.99 + taxes. Digital product: no shipping, automatic download after payment.

Buy here: https://bellabay.ca/mp/guide-fetes
Bella Bay Academy — bellabay.ca — Internal Bella Bay Academy certification.
```

## 2. Manuel V18 — Maquillage de mariée, soirée et photographie — 29,99 $ CAD
- Image : `refait-premium-25dec/pinterest-v18-mariee-PREMIUM-1000x1500.png` (+ `couvertures-manuels-22dec/V18-couverture-premium.jpg`)
- Lien dans l'annonce : `https://bellabay.ca/mp/manuel-v18`

**Titre exact :**
```
Manuel maquillage mariée, soirée et photographie V18 — Bella Bay Academy (PDF)
```
**Description exacte :**
```
Techniques professionnelles détaillées pour la mariée, la soirée et la photographie : préparation de la peau, tenue longue durée, corrections et retouches.

Manuel numérique PDF Bella Bay Academy (V18) — 29,99 $ CAD + taxes. Produit numérique : aucun envoi postal, téléchargement automatique après paiement.

Achat direct : https://bellabay.ca/mp/manuel-v18
Bella Bay Academy — bellabay.ca — Certification interne Bella Bay Academy — Coiffure, Esthétique et Cosmétologie.
```
**Mots-clés :** maquillage mariée, maquillage soirée, maquillage photographie, manuel maquillage PDF, formation maquillage, Bella Bay Academy

**EN — Title:** `Bridal, Evening & Photography Makeup Manual V18 — Bella Bay Academy (PDF)`
**EN — Description:**
```
Detailed professional techniques for bridal, evening and photography makeup: skin preparation, long-lasting wear, corrections and touch-ups.

Digital PDF manual, Bella Bay Academy (V18) — CAD 29.99 + taxes. Digital product: no shipping, automatic download after payment.

Buy here: https://bellabay.ca/mp/manuel-v18
Bella Bay Academy — bellabay.ca — Internal Bella Bay Academy certification.
```

## 3. Calculateur de marge Bella Bay — 24,99 $ CAD
- Image : `refait-premium-25dec/pinterest-calculateur-marge-PREMIUM-1000x1500.png`
- Lien dans l'annonce : `https://bellabay.ca/mp/calculateur-marge`

**Titre exact :**
```
Calculateur de marge Bella Bay — outil HTML + guide 10 pages
```
**Description exacte :**
```
Calcule ta marge avant de vendre : outil HTML de calcul de marge accompagné d'un guide de 10 pages, pour salons, instituts et vendeuses.

Produit numérique Bella Bay — 24,99 $ CAD + taxes. Aucun envoi postal, téléchargement automatique après paiement.

Achat direct : https://bellabay.ca/mp/calculateur-marge
Bella Bay — bellabay.ca
```
**Mots-clés :** calculateur de marge, marge salon de coiffure, prix de vente, outil entreprise beauté, Bella Bay

**EN — Title:** `Bella Bay Margin Calculator — HTML tool + 10-page guide`
**EN — Description:**
```
Calculate your margin before you sell: HTML margin calculator with a 10-page guide, for salons, spas and sellers.

Digital product, Bella Bay — CAD 24.99 + taxes. No shipping, automatic download after payment.

Buy here: https://bellabay.ca/mp/calculateur-marge
Bella Bay — bellabay.ca
```

---

## Ordre recommandé (après création + test des 3 redirections, et « Oui » exact de Samira par article)
1. Guide (saison Nouvel An, prix d'entrée 9,99 $).
2. V18 (29,99 $, mariée/soirée).
3. Calculateur (24,99 $, salons/vendeuses).
Mesure par UTM `utm_medium=marketplace`; vente prouvée seulement si Payhip confirme un paiement. Rien n'a été envoyé ni publié.
