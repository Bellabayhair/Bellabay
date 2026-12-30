# RAPPORT Bloc A — Vente / Fournisseur (25 déc. 2026)

## Périmètre compté par script
- CSV source : `40000-actions-benefiques-25dec.csv`, 40 000 lignes, ids **401 à 40 400** — **aucun id 1 à 400 dans le fichier** (déjà traités ailleurs ou absents; rien à exécuter sous ces ids ici).
- Familles Vente + Fournisseur : **8 890 lignes** (Vente 4 445, Fournisseur 4 445), **500 objets uniques**, 5 langues (FR/EN/IT/ES/AR, 1 778 chacune), 16 canaux.
- Statuts CSV : FAIT LOCAL 3 056 (Vente) · PRÊT autorisation Samira 1 111 (Vente) · EXTERNE requis 4 723 (Fournisseur 4 445 + Vente 278).
- Statuts catalogue du périmètre : BLEU 4 782, ROUGE 3 291, autres 817 — **0 produit vert**.

## Classification Bloc A (vérifiée dans `registre-bloc-a.csv`, 8 890 lignes)
- **Fait local : 3 056** — modèles/registres produits, non publiés.
- **Prêt, autorisation exacte Samira requise : 1 111** — textes prêts, non envoyés, non publiés.
- **Externe requis : 4 723** — texte local prêt, mais réponse/preuve externe manquante (fournisseur, canal, paiement).

## Livrables réels produits (budget 0 $, premium rose poudré-magenta-doré, bellabay.ca seulement)
1. `registre-bloc-a.csv` — les 8 890 lignes classées, livrable local et preuve manquante par ligne.
2. `vente/modeles-vente-premium.md` — 14 modèles de vente (fiche, argumentaire, FAQ, objection prix, panier abandonné, relance unique, fiche cadeau, bundle, offre croisée, liste d'attente, preuve sociale honnête, comparatif, UTM, registre) en 5 langues; aucun prix avant coût prouvé, aucun faux avis.
3. `vente/grille-marge-nette.csv` — 500 objets, formules de marge nette CAD, statut « bloqué — coût non prouvé ».
4. `vente/registre-premiere-vente.csv` — 500 objets, réconciliation 0,00 $ exigée, statut 0 vente.
5. `vente/utm-conversions.csv` — 500 liens ambassadrices préparés, non publiés.
6. `vente/fiches-objets-index.csv` — 500 fiches avec gates de publication.
7. `vente/checkout-test-plan.md` — plan de test prêt, exécution seulement sur autorisation écrite Samira.
8. `fournisseur/dossier-preuve-ecrite.md` — courriel maître FR/EN regroupant les 16 demandes fournisseur + relances FR/EN/IT/ES/AR, non envoyés.
9. `fournisseur/registre-fournisseurs.csv` — 500 objets × 16 cases de preuve, toutes « à prouver par écrit ».
10. `fournisseur/alternatives-5-solutions.md` — règle des 5 solutions, grille 20/20 pour passer vert.
11. `demarches-par-destinataire.md` — démarches prêtes par destinataire-type (fournisseur, cliente consentante, ambassadrices, canaux), non envoyées.

## Non dupliqué
Maurina Beauté (courriel approuvé envoyé le 25 déc. 2026), couverture V18 publiée sur Payhip, Kobo/Indigo en cours : aucun renvoi, aucune republication.

## Vérité commerciale
**0 vente, 0 $ encaissé, 0 commission, 0 produit vert, 0 paiement testé.** Rien de ce bloc n'est « terminé » au sens d'une vente : le local est fait, le reste attend preuves externes et autorisations.

## Blockers / prochaines décisions Samira
1. Aucun fournisseur 100 % vert : les 4 445 lignes Fournisseur attendent des réponses écrites; chaque envoi exige son autorisation exacte (destinataire + texte). Maurina reste la piste la plus avancée (réponse attendue au courriel du 25 déc.).
2. Paiements : Stripe suspendu, Fourthwall bloqué (au 25 déc.) — le checkout test ne peut pas réussir tant qu'un canal d'encaissement/versement n'est pas débloqué.
3. Aucun prix publiable : coûts livrés non prouvés pour les 500 objets; la grille de marge est prête à recevoir les chiffres dès les réponses fournisseurs.
4. Publication/envoi : 1 111 lignes prêtes attendent son autorisation exacte, une par destinataire-type.
