# Plan de test checkout — Bloc A (prêt, non exécuté)

**Gate : exécution seulement sur autorisation écrite exacte de Samira. Aucun achat test sans son accord, budget 0 $ par défaut.**

## Préconditions (toutes requises)
1. Produit **vert** : preuve écrite fournisseur complète (voir `../fournisseur/registre-fournisseurs.csv`, 16 cases).
2. Prix fixé depuis `grille-marge-nette.csv` avec marge nette positive vérifiée.
3. Canal de paiement fonctionnel et versements débloqués (Stripe/Fourthwall : bloqués au 25 déc. 2026 — ne pas tester dessus tant que non résolu).
4. Politiques publiées : livraison, retours, taxes TPS/TVQ, confidentialité (Loi 25).

## Étapes du test (une seule commande, montant minimal réel)
1. Ouvrir la fiche publique, vérifier prix + taxes + livraison affichés avant paiement.
2. Payer avec le moyen autorisé par Samira; capturer confirmation et numéro de commande.
3. Vérifier réception du paiement (brut, frais, net, taxes à remettre) dans le tableau de bord du canal.
4. Vérifier déclenchement expédition fournisseur + numéro de suivi transmis à la cliente.
5. À la livraison : preuve datée, état du produit, conformité à la fiche (photos, étiquetage FR/EN).
6. Remplir `registre-premiere-vente.csv`; écart de réconciliation exigé : **0,00 $**.
7. Tester le parcours retour/remboursement sur papier (sans l'exécuter) et le courriel de confirmation.

## Critère de réussite
Net disponible ≥ 1,00 $ CAD après frais et taxes à remettre, produit livré conforme, réconciliation à 0,00 $. Sinon : produit repasse rouge, cause écrite dans le registre, aucune vente publique.
