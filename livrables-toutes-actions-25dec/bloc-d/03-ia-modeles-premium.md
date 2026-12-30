# IA / BB AI — modèles premium groupés (Bloc D, 25 déc. 2026)

Couvre les **4 444 lignes IA** (16 types d'action; index : `00-index-bloc-d.csv`).
Budget 0 $, données **fictives** pour les démos, **aucun faux avis, aucune fausse
vente, aucun prix/stock inventé**. Rien n'est envoyé/publié : chaque usage externe
attend l'autorisation exacte de Samira (destinataire + texte + canal).
Vérité : **0 vente, 0 $ encaissé, 0 produit 100 % vert prouvé dans ce bloc**.

## Garde-fous communs (toutes les lignes IA)
L'IA ne dépense jamais, ne signe jamais, ne publie jamais, n'envoie jamais et ne
promet jamais seule (prix, délai, résultat, emploi, revenu). Humain valide avant
tout envoi. Prix CAD seulement s'il est prouvé par écrit; sinon « prix à confirmer ».
Aucune donnée cliente réelle dans les démos. Relecture native IT/ES/AR avant diffusion.

## 1. Démo assistant salon (données fictives)
Scénario prêt : salon fictif « Salon Exemple », cliente fictive demande horaires,
services, politique d'annulation. Réponses modèles courtes, ton premium, renvoi à
un humain pour prix/rendez-vous réel. Critère de réussite : aucune invention,
transfert humain en ≤ 2 échanges si incertitude. Gate : démo à un vrai salon =
autorisation Samira + texte exact.

## 2. Prompt service cliente (humain valide avant envoi)
Prompt prêt à copier : « Tu es l'assistante Bella Bay. Réponds en [langue], ton
chaleureux et premium, phrases courtes. N'invente jamais prix, stock, délai ni
promotion. Si l'information n'est pas dans la fiche fournie, écris : "Je vérifie
et je vous reviens." Ne promets aucun résultat. Termine par une question simple.
Un humain relit avant envoi. » Entrées : fiche objet prouvée seulement.

## 3. Automatisation FAQ (aucune réponse inventée)
Table FAQ modèle : question / réponse approuvée / source / date. Réponses
autorisées : adresse = bellabay.ca; certification = interne Bella Bay Academy;
prix/délai/stock = seulement si prouvés par écrit, sinon « à confirmer ».
Gate : brancher sur un canal réel = autorisation Samira.

## 4. Modèle rapport performance ventes/contenu
Sections : période, contenu publié (liens), vues si prouvées, commandes,
encaissé CAD, remboursements, net, écart, blockers, prochaine preuve.
État initial honnête : 0 / 0 $. Jamais de chiffre estimé présenté comme réel.

## 5. Assistant rendez-vous fictif
Flux testé sur données fictives : choix service → plages fictives → confirmation
fictive → rappel fictif. Aucun rendez-vous réel tant que l'outil (ex. Setmore)
n'est pas configuré et testé de bout en bout. Gate : activation réelle =
autorisation Samira.

## 6. Génération descriptions + contrôle qualité premium
Gabarit description : bénéfice concret, matière/usage, ce que ce n'est pas,
sécurité/conformité si prouvée, prix CAD seulement prouvé. Contrôle qualité :
orthographe FR, aucun superlatif non prouvé (« n° 1 », « garanti » interdits sans
preuve), logo/couleurs rose poudré-magenta-doré, alt-text.

## 7. Traduction assistée + relecture native
Flux : texte FR approuvé → brouillon EN/IT/ES/AR → relecture native → validation
Samira → seulement ensuite publication. Termes protégés non traduits : Bella Bay,
Bella Bay Academy, « Santé, sécurité, hygiène » (ordre exact).

## 8. Classement fournisseurs (score, preuves, blockers)
Grille prête : `registres/classement-fournisseurs.csv`. Score /100 : prix CAD
écrit 20, aucun minimum 15, aucun stock Bella Bay 15, expédition directe cliente
15, conformité/INCI/étiquetage FR-EN 20, droits photo 15. Un blocker critique
(pas de prix écrit, minimum, stock imposé) = non vert, quel que soit le score.

## 9. Détection erreurs fiche (prix, image, lien, conformité)
Checklist par fiche : prix CAD visible et cohérent, image = bon produit + droits,
lien vivant, titre exact, aucune promesse non prouvée, conformité documentée,
contraste/lisibilité mobile. Résultat : liste d'erreurs datée, correction locale
d'abord; republication = autorisation Samira.

## 10. Forfait Bella AI — hypothèse, prix test non promis
Structure d'offre à tester (aucun prix promis) : audit gratuit scénarisé,
assistant FAQ salon, modèles publications, tableau de bord. Prix seulement après
coût/temps prouvés et décision Samira reposée. Aucune promesse de revenu/clientèle.

## 11. Audit gratuit salon scénarisé
Script d'audit fictif : présence en ligne, réponses clientes, rendez-vous,
contenu, 3 recommandations gratuites, limites dites clairement. Aucun accès aux
comptes du salon sans son accord écrit. Gate : offrir à un vrai salon =
autorisation Samira + destinataire exact.

## 12. Tableau bord IA (ventes, encaissé, verts, blockers)
Registre prêt : `registres/tableau-bord-ia.csv`, ligne de vérité 25 déc. :
0 vente, 0,00 $, 0 vert. Mise à jour seulement sur preuve datée (paiement,
livraison, réponse écrite), jamais sur préparation.

## 13. Modèle publications salons (aucun faux avis)
Gabarits : avant/après seulement avec photos réelles et consentement écrit;
témoignage seulement réel, signé, daté; sinon contenu éducatif (astuce, geste,
entretien). Hashtags sobres, FR d'abord. Gate : publication = autorisation Samira.

## 14. Assistant ambassadrices (commission payé non remboursé)
Suivi modèle : lien personnel, ventes payées non remboursées seulement,
commission 10 % selon règle Samira, versement après délai de remboursement,
registre daté. Aucun recrutement envoyé sans autorisation exacte.

## 15. Spécification MVP (test avant opérationnel)
Fiche MVP : problème, utilisateur, fonction unique, entrées/sorties, garde-fous,
test d'acceptation, critère « opérationnel » = test réel réussi + preuve.
Rien n'est déclaré opérationnel sur la seule spécification.

## 16. Garde-fous IA (jamais dépenser/signer/publier/promettre seul)
Texte de garde-fou à coller en tête de tout prompt Bella Bay : budget 0 $ sans
autorisation Samira; aucun contrat/abonnement/stock/pub; aucune publication ni
envoi sans autorisation exacte (destinataire + texte + canal/vidéo); aucune
promesse de vente/revenu/emploi/résultat; « terminé » seulement avec preuve
réelle; en cas de doute, préparer localement et demander.
