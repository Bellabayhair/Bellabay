# Opérations — modèles premium groupés (Bloc D, 25 déc. 2026)

Couvre les **4 444 lignes Opérations** (16 types d'action; index :
`00-index-bloc-d.csv`). Budget 0 $, **aucun envoi, aucune publication, aucun
contrat** sans autorisation exacte de Samira. Vérité : **0 vente, 0 $ encaissé**;
« préparé » n'est jamais « terminé ». Registres prêts dans `registres/`.

## 1. Checklist 15/15 (preuve par critère)
Critères : 1 prix CAD écrit 2 aucun minimum 3 aucun stock Bella Bay 4 expédition
directe cliente 5 délai écrit 6 retours écrits 7 conformité/INCI 8 étiquetage
FR/EN 9 droits photo/vidéo 10 taxes/expédition claires 11 paiement fournisseur
après paiement cliente si possible 12 image premium 13 description vérifiée
14 lien/checkout testé 15 réconciliation possible. Registre :
`registres/checklist-15-15.csv`. Vert = 15/15 avec preuves datées, sinon non vert.

## 2. Journal des décisions Samira
Registre : `registres/journal-decisions-samira.csv` (date, sujet, autorisation
exacte, destinataire/canal, résultat, preuve, statut). Règle : une autorisation
vaut pour ce destinataire/texte/canal/vidéo seulement; silence ≠ oui.

## 3. Sauvegarde fiche/image/lien
Procédure locale : exporter fiche + image + lien, nommer `AAAA-MM-JJ_objet_canal`,
copie dans le dossier du bloc, vérifier ouverture du fichier, noter la source et
les droits. Aucun téléversement externe sans autorisation.

## 4. Contrôle qualité prix CAD visible et contraste
Vérifier : prix en CAD visible sans clic, taxes/expédition dites, contraste
texte/fond suffisant, lisible sur mobile, bouton d'achat seulement si produit
vert et checkout testé. Erreur trouvée = correction locale + note datée.

## 5. Plan 5 solutions par blocker
Gabarit : blocker, cause prouvée, 5 alternatives gratuites, test le plus petit,
preuve attendue, décision Samira si engagement. Jamais de solution payante
proposée comme seule option; budget 0 $ par défaut.

## 6. Suivi commande modèle
Registre : `registres/suivi-commandes.csv` (confirmation, expédition, livraison,
retour, remboursement, preuve). Aucune commande fictive présentée comme réelle;
état actuel : aucune commande.

## 7. Service après-vente (FR/EN/IT/ES/AR)
Modèles de réponse : accusé réception, question de précision, solution proposée,
délai honnête, escalade humaine. Relecture native IT/ES/AR avant envoi; envoi
seulement avec autorisation et destinataire exacts.

## 8. Revue prix concurrents datée (sources notées)
Table modèle : date, concurrent, produit comparable, prix CAD, taxes/expédition,
source (lien), écart. Aucun prix concurrent inventé; si source inaccessible,
écrire « non vérifié » plutôt qu'estimer.

## 9. Rapport preuve hebdomadaire (fait / prêt / externe)
Format : fait local prouvé, prêt en attente d'autorisation exacte, externe en
attente de preuve, chiffres réels (ventes/encaissé/verts), blockers, prochaine
preuve. Jamais de préparé compté comme terminé.

## 10. Inventaire premium (image, droits, statut, prochaine preuve)
Colonnes : objet, image présente?, droits écrits?, statut vert/orange/rouge/bleu,
prochaine preuve manquante, responsable, date. Un objet sans droits photo écrits
n'est pas publiable.

## 11. Procédure remboursement conforme Québec
Étapes modèle : recevoir la demande, vérifier commande/paiement réels, appliquer
la politique affichée au moment de l'achat et les règles québécoises applicables
(à confirmer au cas réel), rembourser par le moyen d'origine, consigner au
registre, réconcilier. Aucun remboursement fictif; aucun avis juridique inventé.

## 12. Contrôle sécurité compte (aucun code en chat)
Checklist : 2FA activée, mot de passe unique via gestionnaire, sessions revues,
aucun code/mot de passe en chat ni dans les fichiers, accès partagés révoqués si
inutiles. Tout changement bancaire/administratif = Samira seulement.

## 13. Accessibilité fiche (alt-text, contraste, lisibilité)
Alt-text descriptif FR (puis EN), contraste vérifié, titres hiérarchisés,
texte ≥ lisible mobile, aucune information portée par la couleur seule.

## 14. Plan janvier / jalon suivant
Gabarit : jalon unique, preuve de réussite, dépendances externes, date de revue,
plan B gratuit. Un jalon à la fois visible pour Samira; le reste en arrière-plan.

## 15. Réconciliation registre (écart 0,00 $)
Registre : `registres/reconciliation.csv`. Premier dollar prouvé seulement si :
net disponible ≥ 1,00 $ CAD après frais et taxes à remettre, produit livré,
écart 0,00 $. État 25 déc. : brut 0,00 $, net 0,00 $, écart 0,00 $, 0 commande.

## 16. Archiver preuve et blocker (sans déclarer terminé le préparé)
Archive locale datée : preuve reçue, blocker restant, prochaine action, gate.
Statuts autorisés : fait local / prêt autorisation / externe requis. « Terminé »
réservé au résultat externe prouvé (vente, paiement, livraison, réponse écrite).
