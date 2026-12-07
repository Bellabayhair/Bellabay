# Revue complète — Toutes les demandes de B, état vérifié le 2026-12-07

**Bella Bay Academy / Bella Bay (bellabay.ca) — lecture seule, sans dépense, sans publication, sans contact.**
**Emplacement public : Québec, Canada seulement — aucune adresse affichée (voir point 1).**

Cette revue couvre TOUTES les demandes de B : emplacement, machine de vente et service à la clientèle, livres de formation, boutique, fournisseurs, Squishytopia, GitHub, réseaux, ministère et objectif 1 000 000 $. Pour chaque demande : ce qui est demandé, ce qui est fait (avec fichier ou preuve), et ce qui MANQUE.

---

## 1. Emplacement public — enlever Laval

**Demandé :** enlever Laval comme emplacement ; tout se fait principalement en ligne ; B ne veut pas qu'on voie son adresse. Emplacement public : Québec, Canada seulement.

**Fait :**
- Retiré de tous les brouillons publics le 2026-12-07 (courriels fournisseurs, courriel Académie, fiches produits) — voir MEMORY.md.
- Les services à domicile Laval/Montréal/Rive-Nord existent mais ne sont plus présentés avec Laval comme base dans les nouveaux textes.

**MANQUE — important :**
- Le site en ligne mentionne encore Laval dans **21 fichiers HTML** du dépôt local (vérifié le 2026-12-07 par grep dans ~/workspace/bella-bay-repo) : `index.html` (JSON-LD `addressLocality: Laval`, méta-descriptions, « Services à domicile · Laval · Montréal · Rive-Nord »), `services.html` (7 occurrences), `academie.html`, `beauty.html`, `coffrets.html`, `livraison.html`, `contact.html`, etc.
- Correction = modifier ces fichiers dans le dépôt et pousser sur la branche principale (main) — **non faite**. La branche `academie-2026-12-07` (commit 69eadeba) ne touche pas au site en ligne.
- Restent aussi des mentions internes justifiées (audit qui cite le site, logistique, adresses de tiers comme Beauté Star / Capilex Laval) — celles-là ne sont pas publiques.

## 2. Machine de vente — boutique bellabay.ca

**Demandé :** tirer l'argent de la boutique le plus vite possible, sans pause ni bug ; boutique qui vend 24/7 ; trouver des clients, les faire acheter, les rediriger vers ce qu'ils veulent ; atteindre des records ; guider vers le million.

**Fait :**
- Diagnostic complet de la boutique endormie — `diagnostic-boutique-endormie-2026-12-07.md` (254 fichiers produit vérifiés, page d'accueil 5,6 Mo, preuve WhatsApp obligatoire, français/CAD/PayPal seulement, Portofino 120 $ vs 214,04 $).
- Plan de ventes 7–14 décembre 2026, un héros par jour, textes prêts — `plan-ventes-7-14-decembre-2026.md`.
- Flux Google Merchant Center, 8 produits héros — `google-merchant-8-heros.csv`.
- Pack de 3 vidéos Noël 15 secondes — `pack-surprise-noel-videos.md`.
- Campagne de Noël — `sandbox://workspace/your_files/Bella-Bay-Campagne-Noel-2026.md`.
- Tour autonome n° 1 (11 décisions pour/contre, 10 cibles Québec) — `tour-autonome-1-2026-12-07.md`.
- Audit public du site (10 pages, 10 corrections prioritaires) — `audit-bellabay-2026-12-07.md`.

**MANQUE :**
- Rien n'est publié : aucun post Instagram/Facebook/TikTok publié (comptes non liés dans Muse), flux Merchant Center non soumis (nécessite le compte Google de B), aucune vidéo tournée.
- Les 5 corrections site urgentes ne sont pas appliquées : (1) preuve WhatsApp obligatoire après PayPal toujours en place ; (2) Portofino toujours 120 $ vs 214,04 $, sans bouton d'achat ; (3) nombre de produits non unifié (254 / 243 / 186) ; (4) livraison express sans prix, taxes hors Québec/Canada non clarifiées ; (5) liens directs et contenu des coffrets non corrigés, Halloween/Party toujours en haut, note interne sur animaux.html toujours visible.
- Pas de version anglaise de la boutique (seul `academie-en.html` existe) ; Stripe « bientôt disponible » ; page d'accueil toujours 5,6 Mo.
- Aucune vente confirmée : trafic, paniers abandonnés, commandes et revenus non vérifiables sans Analytics / Search Console / PayPal (3 derniers mois) et GTM.
- Conflit non résolu : le 8 décembre a deux contenus préparés (shampooing seul dans le plan de ventes ; duo Rouge + Bracelet dans le tour / pack vidéos) — ne pas publier les deux le même jour.

## 3. Service à la clientèle

**Demandé :** gérer la machine de vente et le service à la clientèle ; rediriger chaque cliente vers ce qu'elle veut.

**Fait :**
- Contacts publics vérifiés : WhatsApp 514-582-2856, bellabay.coiffure@gmail.com, code BELLA -10 %.
- Bella IA (conseillère beauté) et PINKY (sécurité) existent dans le code du site.

**MANQUE :**
- Confirmation de commande non automatique : après PayPal, la cliente doit envoyer sa preuve sur WhatsApp avant que Bella Bay confirme — incompatible avec la vente 24/7 et internationale.
- Pas de suivi automatisé (panier abandonné, confirmation, suivi de livraison) ; suivi par WhatsApp seulement.
- Pas de FAQ / service client structuré sur le site ; pas de page de vente des livres ; pas de parcours « trouver ce que je veux » au-delà des catégories existantes.
- Squishytopia : relance unique à envoyer au nouveau courriel (voir point 7) — en attente du « envoie » de B.

## 4. Livres de formation — Coiffure, Esthétique (spa), Cosmétologie

**Demandé :** livres terminés, complets dans les trois langues (FR puis EN puis IT), affichés et à vendre partout dans le monde avec prix affiché et lien de paiement direct PayPal.

**Fait :**
- 10 chapitres prioritaires rédigés en français seulement, heures vérifiées : Tome 1 Coiffure 345 h (permanente standard 105 h, correction de couleur 90 h, teinte pastel 60 h, communication 45 h, vente 45 h) ; Tome 2 Esthétique 615 h (produits cosmétiques 90 h, programmes de soins 60 h, stage 75 h, maquillage 165 h, épilation et soins spécifiques 225 h) ; total 960 h, 10 fichiers vérifiés présents.
- Plan détaillé du Tome 3 Cosmétologie : 6 modules, 105 h — `plan-tome-3-cosmetologie.md`.
- Anglais : seul le manuel BBA-COI-101 est confirmé par un vrai fichier (25 pages, créé 2026-12-06). Italien : rien.
- Assemblage des 3 tomes en français : EN COURS (3 rédacteurs en parallèle, décembre 2026).

**MANQUE :**
- Aucun tome assemblé avant aujourd'hui (en cours) ; aucune traduction EN ou IT ; aucune mise en page, aucune image / photo pas à pas dans les fichiers ; aucune version physique imprimée.
- Manuels réels de B non déposés dans Google Drive (elle a dit les avoir avec elle) — comparaison sur le contenu réel non faite ; Drive fouillé le 2026-12-07 : seul `index_bellabay_complet` visible.
- Heures 532 h / 499 h des courriels aux écoles toujours à corriger partout (vrais chiffres : Coiffure 385 h, Esthétique 352 h, Gestion 147 h séparée).
- Pages de vente des livres non créées ; aucun lien de paiement PayPal ; rien n'est en vente. Ne pas vendre ce qui n'est pas fini, ne pas promettre un DEP.
- Français 32/32 affirmé sur le site et dans les courriels, mais aucun fichier français vu — à ne pas affirmer tant que les fichiers ne sont pas vérifiés.

## 5. Formation privée accélérée — 500 h, 9 mois, 10 000 $

**Demandé :** formation condensée, accélérée, en un gros bloc des trois mondes, 9 mois, 10 000 $, trousse et manuels inclus, précise, bien encadrée, bien expliquée, avec images, belle, propre, accessible, manuels aussi en physique.

**Fait :**
- Analyse vérifiée du marché privé (Québec, Canada, É.-U., France) — `formation-acceleree-condensee-analyse.md`.
- Définition de la formation — `formation-bella-bay-9-mois-10000.md`.
- Validation des heures et du prix : 60 + 170 + 140 + 80 + 50 = 500 h exactes ; prix cohérent avec le privé (repère Saint-Laurent 10 000 $ / 9 mois) — `validation-programme-500h.md`.
- Système d'apprentissage visuel (vidéo → marotte → modèle → clientèle réelle → stage) et journal de pratique — `systeme-apprentissage-visuel-coiffure-1070h.md`, `journal-pratique-coiffure-1070h.csv`.

**MANQUE (cases non cochées de la validation) :**
- Coût réel de la trousse et des manuels physiques, avec échantillons vus et sentis (PU vs cuir, rose poudré / noir / rose marbré).
- Coût réel de la livraison des manuels et de la trousse ; délai réel écrit avant l'inscription.
- Taxes : 10 000 $ avant ou après taxes ? Non précisé.
- Modalités de paiement et politique de remboursement, écrites.
- Questions écrites au ministère sur la vente d'une formation privée sans permis — non envoyées.
- Test de demande : prévente / liste d'attente / dépôt, compter les inscriptions réelles — non fait.
- Vidéos : aucune tournée ; manuels sans images pour l'instant.

## 6. Fournisseurs — obtenir tout ce qui est recherché

**Demandé :** confirmer avec tous les fournisseurs dropshipping disponibles dans le monde, ne pas s'arrêter tant que tout n'est pas trouvé ; tout certifié et labellisé pour l'Occident ; s'inspirer de Revlon.

**Fait :**
- Vague 1 (dropshipping) : 5 familles vérifiées, 26 brouillons d'enquêtes — `rapport-fournisseurs-dropshipping-2026-12-07.md`.
- Vague 2 (« COMMENT obtenir ») : chaque produit a une voie concrète, procédure, certifications et chiffres publiés — `rapport-fournisseurs-vague-2-comment-obtenir-2026-12-07.md`.
- Modèle Revlon comme gabarit de la gamme coloration (nuancier, développeurs 10/20/30/40 vol, FDS UN2984, INCI, CNF, CPNP, distribution pro) — `revlon-modele-gamme-coloration.md`.
- Confirmés : CJ Dropshipping (MOQ 0, gratuit), Eprolo (gratuit, sans MOQ), Aosom Canada B2B (gratuit, Canada). Oxydants 10/20 vol achetables au Canada dès aujourd'hui (Mat&Max dès 8,99 $) ; 20 vol = premier oxydant à mettre en ligne.
- Kit 300+ : fiches pour 301 produits sur papier ; onglerie : 54 fiches, total 355 sur papier — `fiches-onglerie-gamme-complete.md`.

**MANQUE :**
- Aucune enquête envoyée (26 brouillons prêts, CJ en premier) ; aucune réponse écrite reçue ; aucun échantillon commandé ; aucun devis reçu ; aucun compte pro ouvert (CosmoProf / SalonCentric / Modern Beauty — licence à clarifier par écrit) ; aucune commande fournisseur.
- Ne pas annoncer 301 ou 355 produits : rien n'est en ligne avec photo authentique et prix confirmé.
- Vernis 29 : voie private label LuxeFormula (MOQ 100/couleur, ~8 700 $ US pour 29 SKU, acompte 50 % à clarifier) — décision de B requise, aucun engagement pris.
- Trousse rose poudré + coquillage : fabrication sur mesure seulement (Solton MOQ 100 recommandé) — tech pack et échantillon non demandés.
- NeeDoh : compte revendeur Schylling à demander ; coquillage sur mesure : devis à demander (SentiaPlay / LINHAO).

## 7. Squishytopia / BB Kids

**Demandé :** obtenir le squishy coquillage en gros, dropshipping, sans stock.

**Fait :**
- Courriel du 1er déc. (renvoyé 6 déc.) à info@squishytopia.ca jamais livré — serveur muet depuis le 2 déc., échec définitif 4 déc., Gmail réessaie jusqu'au 9 déc. ~7 h 56.
- Formulaire « Get In Touch » soumis le 7 déc. à 12 h 53, confirmation à l'écran, aucun numéro de confirmation.
- Correction vague 2 : le formulaire n'est PAS un canal officiel selon la page Livraison de Squishytopia ; vrai courriel : customerservice.squishytopia@gmail.com ; gros dumpling 24 unités 400 $ CAD.

**MANQUE :**
- Relance unique à envoyer à customerservice.squishytopia@gmail.com, puis classer. Brouillon exact montré à B le 2026-12-07, en attente de son « envoie ».
- Ne pas faire de Squishytopia le plan principal : détaillant montréalais, pas fabricant ni distributeur agréé Schylling publié ; marge faible ; authenticité à prouver.

## 8. GitHub et site en ligne

**Demandé :** envoyer toutes les modifications sur GitHub.

**Fait :**
- 42 fichiers envoyés le 2026-12-07 sur la branche `academie-2026-12-07`, commit 69eadeba, vérifié en lecture (10 chapitres, plans, fiches, sourcing, audit, diagnostic, plans de ventes). Fichier de suivi : `bella-bay-repo.muse-github-snapshot-sync.json`.

**MANQUE :**
- Rien n'est sur la branche principale (main) : le site en ligne n'est pas modifié.
- Les 5 corrections site urgentes et le retrait de Laval du site (point 1) ne sont pas poussés.
- Les nouveaux fichiers de cette revue (tomes assemblés, traductions, pages de vente) restent à pousser sur GitHub après vérification.

## 9. Réseaux sociaux et connexions

**Demandé :** faire connaître Bella Bay, trouver des clients partout.

**Fait :**
- Comptes vérifiés existants : Instagram @bella.bay.beauty, Facebook @bellabay.coiffure (205 abonnés), YouTube @BB_Kids_story, TikTok @bella.bay82 (45 abonnés). Gmail et Google Drive connectés ; GitHub OAuth réussi.
- Positionnement défini : ne jamais présenter Bella Bay comme nouvelle / en cours de construction ; entreprise solide, qualité, confiance.

**MANQUE :**
- Instagram et Facebook non liés dans Muse — aucune publication possible depuis Muse ; aucune publication faite le 2026-12-07.
- Pinterest : contradiction @bellabayca (B) vs @bellabaybeauty (lien du site) — non tranchée.
- Square absent du site — réservations par WhatsApp seulement.
- Amazon Seller : compte bloqué depuis le 4 déc. (vérification d'identité) — suivi non fait.
- LesPAC : annonce de coffrets refusée (doublons) — annonce unique corrigée non publiée.
- Etsy : compte en cours de création, coordonnées bancaires demandées — ne jamais envoyer de coordonnées bancaires par chat.
- Amazon Associates (bellabay0c-20) : seul Portofino mappé ; Awin 3144389 absent du code ; eBay / CJ : aucune trace publique.

## 10. Ministère, DEP et Académie B2B

**Demandé :** trois manuels complets, prêts pour validation par le ministère ; vendre la formation et les manuels.

**Fait :**
- Analyses complètes : DEP Coiffure 5245 (1 455 h, 21 compétences, écart 1 070 h), DEP Esthétique 5339 (1 305 h, 18 compétences, écart 953 h) — `plan-dep-coiffure-5245.md`, `plan-dep-esthetique-5339.md`.
- Profit du permis : droits 1 275 $ (à partir du 1er juillet 2026), seuil 12 élèves à 10 000 $, profit hypothétique 75 250 $ avec 20 élèves, premiers revenus septembre 2028 au plus tôt — `analyse-profit-permis-ministere.md`.
- Voies pour les élèves : attestation interne, RAC en CFP public, partenariat avec école agréée — `ou-valider-examens-en-attendant.md`.
- Analyse pour/contre privé vs ministère (options A/B/C) — `analyse-pour-contre-prive-vs-ministere.md`.
- Courriels Académie envoyés le 2026-12-07 à des collèges/écoles (dont Algonquin, Marca), avec BBA-COI-101 EN joint ; version révisée sans encadré préparée — `email-academie-revise-sans-encadre.md`.

**MANQUE :**
- Questions écrites au ministère non envoyées (catégorie, formation d'appoint, B2B, hybride, stage partenaire, échéance 2028-2029).
- Dossier ETAPE non préparé ; dépôt avant le 1er septembre 2027 ; droits 1 275 $ non payés (normal : pas maintenant) ; cautionnement : lettre d'intention d'assureur à obtenir.
- Aucune école confirmée comme acheteuse payante (licence 1 495 $/an + 19 $/élève/cours ; cible 3 à 5 licences avant d'engager les coûts du permis) ; relance des écoles non faite — et les heures 532 h / 499 h doivent être corrigées avant toute relance.
- Pas de DEP Cosmétologie au Québec — ne jamais le promettre ; le Tome 3 est un approfondissement interne.

## 11. Objectif 1 000 000 $ de chiffre d'affaires

**Demandé :** faire de Bella Bay une marque internationale de beauté, 1 000 000 $ de revenus ; atteindre des records remarquables en quelques heures / jours.

**Fait :**
- Objectif créé : Bella Bay — 1 000 000 $ de chiffre d'affaires ; travail quotidien autonome planifié chaque matin.
- Modèle financier (hypothèse, pas prévision) : à 75 $ de panier moyen, 13 333 commandes/an (~37/jour) ; à 100 $, 27/jour. Mix illustratif : direct 600 k$ + formation 300 k$ + affiliation 100 k$ de commissions.

**MANQUE — dit honnêtement :**
- Aucune vente confirmée, aucun revenu mesuré le 2026-12-07 ; le modèle est une hypothèse, pas une prévision.
- Aucun record ne peut être promis « en quelques heures / jours » : le trafic est quasi nul aujourd'hui, les corrections du site et les publications ne sont pas faites, les livres ne sont pas en vente, les fournisseurs ne sont pas confirmés.
- Ce qui peut réellement générer des revenus à court terme, dans l'ordre : (1) corriger le parcours d'achat et publier le plan de ventes ; (2) vendre les manuels en B2B aux écoles ; (3) mettre en ligne les produits sourcés et confirmés ; (4) lancer la formation privée 500 h une fois les cases de validation cochées.

---

## Synthèse — ce qui est terminé, ce qui ne l'est pas

**Terminé et vérifié :** diagnostic boutique, plans de ventes et campagne Noël, audit du site, analyses DEP et ministère, analyses financières, 10 chapitres prioritaires FR (960 h), plan Tome 3, système d'apprentissage visuel, vérification fournisseurs vagues 1 et 2, modèle Revlon, fiches produits 301 + 54 onglerie (sur papier), 42 fichiers sur GitHub (branche séparée).

**En cours dans cette revue :** assemblage des 3 tomes en français, puis traductions EN puis IT, puis pages de vente préparées avec prix et structure de lien PayPal.

**Pas commencé / bloqué (besoin d'une action réelle, pas d'un fichier) :** publications et soumission Merchant Center ; corrections du site (dont retrait de Laval) ; envoi des enquêtes fournisseurs ; relance Squishytopia ; suivi Amazon Seller ; connexion Instagram/Facebook ; dépôt des manuels réels de B dans Drive ; échantillons trousse vus et sentis ; coûts réels et taxes ; questions au ministère ; test de demande de la formation.
