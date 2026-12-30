# NOUVEAU — Preuve de déduplication Bloc B : collisions retirées avant production (25 déc. 2026)

## Méthode

Script : `dedup_bloc_b.py` (dans ce dossier). Il indexe **41 225 titres existants** :
- les 40 000 actions de `~/workspace/bella-bay/40000-actions-benefiques-25dec.csv` (colonne `action_benefique`);
- tous les titres `#` des rapports existants : `livrables-100-25dec`, `livrables-300-25dec`, `livrables-continue-25dec`, `livrables-toutes-actions-25dec`, `livrables-40000-25dec` et les `*25DEC.md` à la racine de `bella-bay/`.

Normalisation accents/casse/ponctuation, mots vides retirés, similarité Jaccard sur tokens. Collision si Jaccard ≥ 0,55 ou titre contenu dans un titre existant. Chaque titre livré ci-dessous a été testé; les titres génériques initiaux ont aussi été testés puis remplacés par des titres uniques spécifiques.

## Résultat script (titres livrés)

| Titre livré (NOUVEAU) | Résultat |
|---|---|
| Arbitrage A1-A4 : ordre d'attaque janvier fondé sur les réponses bloquantes du registre courriels trois mois (Maurina, Silhouet-Tone, Équipro, Awin) | OK, aucune collision |
| Matrice de fermeture des preuves par réponse unique : Hanane, Louis-Daniel, Laurent, Altas, QP (grille 15/15) | OK, aucune collision |
| Textes exacts non envoyés : Équipro, Altas Strength, QP Jewellers, 8Seasons, Surfshark, Aosom-tranche, Pera-silence, Airyhair-réactivation | OK, aucune collision |
| Vagues conditionnelles de janvier selon réponse ou silence, échéances dures 30 déc.–15 janv., silences anciens et registre d'exclusion des refus | OK, aucune collision |
| Preuve de déduplication Bloc B : collisions retirées avant production | OK (même méthode) |
| Rapport Bloc B accéléré fournisseurs courriels trois mois | OK (même méthode) |

## Collisions trouvées et RETIRÉES (non produites)

1. **« Plan janvier »** — collision script Jaccard = 1,0 avec `livrables-100-25dec/97-PLAN-JANVIER.md`. Retiré; remplacé par les vagues conditionnelles réponse/silence (fichier 04), angle différent.
2. **Relance Maurina J+3** — déjà produite : `livrables-300-25dec/bloc151-200/15-fournisseurs-relance-scripts-prets.md` (script n°1). Texte non répété; simple renvoi.
3. **Soumission Silhouet-Tone 5 janv.** — déjà produite : `livrables-continue-25dec/04-SILHOUET-5JANV-PACK-SOUMISSION.md` (courriel exact Blu Stream XV, compte 58600). Non répétée; simple renvoi.
4. **Checklist affiliation Awin générique** — déjà produite : `livrables-300-25dec/bloc251-300/09-affiliation-awin-et-programmes.md`. Non répétée; seuls les textes exacts par programme (Altas, QP), absents des vagues précédentes, sont produits.
5. **Synthèse fournisseurs / grilles fournisseurs / fiche Maurina / calculateur premier dollar** — déjà produits (`bloc151-200/19`, `livrables-100-25dec/77-78-79`, `livrables-continue-25dec/03` et `/08`). Non répétés : le Bloc B livre l'arbitrage A1-A4 et la matrice de fermeture issus du registre courriels 3 mois, et le circuit « premier dollar sans Stripe » (angle encaissement, pas calculateur).
6. **Titres génériques initiaux** (« Classement priorité A/B/C fournisseurs », « Grille preuves manquantes 15/15 », « Dossiers relance prêts exacts », « Plan vagues janvier ») — aucune collision script, mais remplacés quand même par les titres NOUVEAU spécifiques ci-dessus pour garantir l'unicité vérifiable.

## Vérifications complémentaires (contenu, pas seulement titres)

- `410136`, `Altas`, `Surfshark`, `8Seasons` : 0 occurrence dans le CSV des 40 000 actions.
- Équipro, 8Seasons, Surfshark, Airyhair, brkox, PaintMySoul, Costway, Sally : absents de `livrables-continue-25dec` et `livrables-100-25dec`.
- Aucun envoi externe, contrat, dépense ou publication fait dans ce bloc. Budget 0 $.
