# Activation site et boutique Bella Bay — 22 décembre 2026
## Audit public + corrections staging prêtes — rien publié dans cet audit

Site relu en texte le 22 déc. 2026 : https://bellabay.ca/ (page crawlée le jour même). Le rendu visuel mobile/bureau (image complète, bande rose, titre blanc, options carrées dorées, plaque comptoir) ne peut pas être confirmé par lecture texte : vérification navigateur en direct requise avant de dire « parfait ».

## Verdict
- **0 produit 100 % vert prêt à encaisser aujourd'hui.** Affichage ≠ vendable.
- Le site affiche **258 produits**, prix CAD, code BELLA -10 %, PayPal/carte via PayPal, livraison gratuite mondiale, retours 14 jours, « En stock au Canada · Livraison 1 à 9 jours » sur les articles Aosom, avis Google 5,0/5.
- Aucun fournisseur dropshipping à l'unité complètement confirmé par écrit; aucun paiement de bout en bout testé; ventes confirmées 0 $.
- **Ne pas activer la caisse sur les 258 produits.** Activer par vagues, produit par produit, quand les 15 critères verts sont vérifiés : nom, catégorie, photo authentique autorisée, description, caractéristiques, prix fournisseur, prix vente, marge, disponibilité, fournisseur vérifié, délais, retours, livraison Canada, paiement fonctionnel, lien d'achat testé.

## Produits par niveau

### 🟡 Presque verts — vague 0
1. **Fourthwall affiche mate** 12×16 29,99 USD / 18×24 34,99 USD; **tasse** 14,99 USD toutes tailles; **tote** 27,99 USD. Cachés. Livraison cliente en plus (Canada affiche 18×24 6,35 / tasse 8,09 / tote 7,29 USD). Défaut 30 jours avec photos; pas de changement d'idée; douanes Canada possiblement à la livraison.
   - Blocage : Stripe payouts Fourthwall « Setup in progress », vérification compte bancaire par Samira directement dans Stripe. Ensuite publier, tester panier/taxes/CAD, achat test autorisé, brancher liens réels sur bellabay.ca.
   - Affiche encadrée dorée FP-01 : brouillon non créé, prix 54/79 USD envisagés non validés, ne pas annoncer.
2. **Blu Stream XV 410136 + base — 849 $ CAD + taxes.** Silhouet-Tone écrit 21 déc. : lister sans stock autorisé, expédition directe Québec, garantie 2 ans, FR/EN, coût livré Laval-Montréal 717,75 $ + taxes. Fiche staging non publiée `site/blu-stream-xv-410136.html`.
   - Manquent : photo officielle/droits (demandés 22 déc.), compte fournisseur, prix final par soumission, disponibilité/délai, paiement testé.

### 🔴 Affichés mais non vendables comme vérifiés
- 258 produits du site, dont cosmétiques marque propre (shampooing 34,99 $, rouge 19,99 $, sérum 34,99 $, beurre 39,99 $), extension Body Wave 22 po 139,99 $, coffrets 99,99–244,96 $, articles fête Aosom 63,99–314,99 $ « En stock au Canada ».
- Raisons : INCI/étiquetage FR-EN non confirmés produit par produit; composition extensions non documentée; Aosom autorisation écrite contradictoire (revente partout sauf Amazon vs blogue site propre/magasin seulement) et certificats jouets incomplets; aucun coût livré/marge/retour confirmé par SKU; paiement non testé.
- LesPAC coffrets #228574601 249,99 $ et #228582599 49,99 $ : visibilité jamais vérifiée, contenu/paiement non confirmés. Pas une caisse.

## Surpromesses à corriger en staging avant trafic
Remplacements prêts, à appliquer seulement après validation Samira et vérification paiement/fournisseur :
1. « 258 produits … livrés partout dans le monde » → « Catalogue Bella Bay en activation par sélection vérifiée. Chaque fiche indique prix, délai et disponibilité confirmés avant paiement. »
2. « ★★★★★ 5,0/5 — Avis Google / Avis vérifiés Google » : ne pas toucher au modèle avis; vérifier source/nombre d'avis réels avant tout affichage de note. Sans preuve lisible, retirer la note agrégée, garder lien avis réel seulement.
3. « 21 modules vidéo, 3 manuels, trousse complète » → « Certification interne Bella Bay Academy — Coiffure, Esthétique et Cosmétologie. Manuels et modules publiés progressivement; seuls les contenus accessibles après paiement sont annoncés. » (Vidéos 0/21 validées, trousses 0/313.)
4. Titre module 1 partout : « Santé, sécurité, hygiène » dans cet ordre.
5. « Livraison gratuite partout dans le monde / normale 7 à 15 jours, express 3 à 5 jours » → délai et frais par fiche, confirmés avant paiement; ne jamais promettre gratuit si fournisseur facture.
6. « En stock au Canada » Aosom → « Sur commande, disponibilité et délai confirmés avant paiement » tant que stock/dropshipping écrit non prouvé.
7. « Produits authentiques Vérifiés un par un » → seulement pour SKU avec preuve fournisseur/photo/INCI.
8. Paiement : garder la mention honnête déjà présente « Un seul moyen actif : PayPal; Stripe bientôt » jusqu'à test réel; retirer « Paiement sécurisé PayPal ou carte » ambigu si carte passe seulement via PayPal.
9. Taxes : mention petit fournisseur sans TPS/TVQ à revalider avec comptable avant ventes; ne pas l'étendre aux produits Fourthwall/Silhouet-Tone où taxes/douanes diffèrent.
10. Concours 250 $ tirage 25 déc. 2026, parrainage/infolettre/coffrets 50/100/250 $ : vérifier règlement, consentement, disponibilité réelle ou retirer.
11. Adresse publique : https://bellabay.ca partout, aucune adresse physique, aucune zone précise. Retirer « Laval, Québec » comme adresse boutique si présenté comme lieu; services mobiles zone sur demande seulement si Samira confirme.
12. Certification : interne seulement. Aucune certification Italie/Québec officielle annoncée sans document officiel vérifié; RAC/RCMO = démarche de reconnaissance des compétences, pas certification Bella Bay.

## Accueil visuel — critères d'acceptation
- Image complète, aucun zoom/recadrage, aucune grande bande rose, aucun titre blanc « Bella Bay Academy » superposé.
- Options carrées, cadres dorés rectangulaires, descendues pour plaque comptoir visible.
- Rose poudré → magenta + doré, belles couleurs, rien de laid/gris, aucun texte fautif.
- Liens directs testés : Boutique, Academy, Manuels, Espace client, panier, WhatsApp, courriel.
- Mobile et bureau vérifiés en navigateur en direct, captures avant publication.

## Boutique — structure d'activation
- Section « Sélection vérifiée » en premier : seulement produits verts avec photo réelle/mockup autorisé, prix total ou livraison séparée écrite, délai, retours, bouton caisse réel.
- Catalogue 258 en « aperçu / sur confirmation » sans bouton payer tant que SKU non vert; ou masquer les non vérifiés de la caisse.
- Chaque fiche : prix CAD ou USD clairement, taxes/douanes, livraison, retours, fournisseur modèle sans stock, confirmation avant paiement si sur commande.
- Code BELLA -10 % seulement où il s'applique vraiment à la caisse testée.
- Liens directs UTM par canal après caisse testée : LinkedIn, Pinterest, Google, LesPAC, Kijiji, Facebook, Instagram, TikTok, YouTube, Etsy, eBay vers fiche exacte, pas seulement accueil.

## Caisse — portes obligatoires
1. Stripe payouts Fourthwall actifs par Samira; ou PayPal bellabay.ca testé de bout en bout avec autorisation et montant présenté.
2. Publier vague 0, lire prix/coûts/livraison/taxes dans le compte, pas estimer.
3. Achat test, courriel confirmation, suivi, défaut/remboursement, versement.
4. Brancher bellabay.ca aux liens réels; tester panier mobile/bureau.
5. Flux Google Merchant/Pinterest corrigés images PNG/JPEG réelles, prix/devise cohérents, échéance Pinterest 25 déc. 2026.
6. Seulement ensuite pamphlets, réseaux, groupes avec accord admin, WhatsApp consentantes, clientes vers fiche verte.

## Actions Samira qui débloquent
- Terminer vérification compte bancaire Stripe Fourthwall directement dans Stripe.
- Autoriser achat test après publication, montant exact présenté avant.
- Connecter/corriger Facebook, Instagram, Pinterest, Kijiji.
- Fournir documents seulement directement aux fournisseurs/plateformes, jamais dans le clavardage.
