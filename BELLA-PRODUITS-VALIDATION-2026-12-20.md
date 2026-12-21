# Bella Bay — Produits : encaissement, validation et décisions (2026-12-20)

Produits avant services. Aucun prix inventé. Aucune formule inventée. Preuves directes conservées : aucun fichier existant retiré.

## 1. Test panier / PayPal (sans payer) — constat vérifié sur bellabay.ca

- Catalogue annoncé : 258 produits, 29 pages.
- Test : ajout « Masque Glow — 25,00 $ CAD » au panier. Total affiché 25,00 $ CAD.
- Le dialogue panier de la page d'accueil n'offre que « Envoyer ma commande par écrit » et « Aucun paiement pris maintenant » : aucun bouton PayPal visible, code BELLA (-10 % produits physiques seulement, selon bella-panier-partage.js) non appliqué dans ce dialogue.
- Cause trouvée dans le code (Bellabayhair/Bellabay, main) : index.html ne charge ni bella-panier-partage.js ni bella-paiements.js. Ces fichiers existent et contiennent déjà le compte PayPal boutique (client-id dans bella-panier-partage.js) et la grille de paiement; panier.html charge bella-panier-partage.js, mais son panier (bella_cart_v1) ne voit pas l'article ajouté depuis la boutique.
- Branchement requis dans index.html (a faire hors editeur web GitHub : le fichier fait environ 8 Mo et l'editeur web l'affiche vide, ne pas y enregistrer) : ajouter avant la fin du body les scripts bella-paiements.js puis bella-panier-partage.js, verifier que le dialogue panier contient le conteneur bbPaypalButtons, puis retester : produit a prix reel -> panier -> bouton PayPal -> total CAD avec BELLA -10 % sur les physiques seulement, livraison 0,00 $ Canada / 14,99 $ USA / 29,99 $ International selon bella-panier-partage.js. Arreter avant tout paiement pendant le test.
- Produits numeriques deja approuves et encaissables via le module existant : manuels Academy (a partir de 69,00 $ CAD selon le site), livraison par courriel apres paiement PayPal confirme.

## 2. Liste exacte sans prix / fournisseur a decider (aucun prix invente)

Collections du site affichees « Bientot », 0 produit : HANDBAGS, FASHION, PIERCINGS.
Nouveaux produits physiques en validation, prix et fournisseur a decider :
- Bella Lips BB-001, BB-002, BB-003, BB-004, BB-005, BB-006, BB-007, BB-008, BB-009
- Masque capillaire Bella Bay (HAIR)
- SKIN : produits a definir
- NAILS : produits a definir
- SPA : produits a definir
Guides PDF numeriques, sujets proposes, prix a proposer puis a approuver avant vente :
- Guide LIPS, Guide HAIR, Guide SKIN, Guide NAILS, Guide SPA
Note : plusieurs fiches actuelles affichent un prix mais « INCI a confirmer »; leur conformite et leur fournisseur restent a confirmer avant de les declarer pleinement encaissables.

## 3. Dossiers reglementaires Bella Lips BB-001 a BB-009 et masque capillaire

Statut commun : EN VALIDATION — NON VENDU avant conformite. Page publique : produits-validation.html (designs originaux rose poudre / or rose, collections LIPS HAIR SKIN NAILS SPA).
Pour chaque produit (BB-001 a BB-009, masque capillaire), champs a completer, aucune formule inventee :
- Nom commercial et teinte (FR / EN) : a completer
- Fabricant et fournisseur, adresse : a completer
- Formule complete et INCI en ordre decroissant (FR / EN) : a completer
- Allergenes, avertissements, mode d'emploi (FR / EN) : a completer
- Donnees de securite : tests, stabilite, conservation, numero de lot : a completer
- Declaration cosmetique CNF aupres de Sante Canada : numero et date, a completer apres depot
- Etiquetage bilingue conforme (nom, contenu net, fabricant/importateur, ingredients) : a valider
- Prix CAD approuve et stock : a decider, seulement apres conformite

## 4. Produits numeriques

- Sujets proposes : guides LIPS, HAIR, SKIN, NAILS, SPA (page produits-validation.html).
- Prix : a proposer, validation avant vente si non approuve. Encaissables seulement au prix approuve existant.
- Livraison : par courriel apres paiement PayPal confirme.
