# Bella Bay — Modèles de vente premium (Bloc A, 25 déc. 2026)

**Statut : FAIT LOCAL, non publié, non envoyé.** Budget 0 $. Adresse publique unique : **bellabay.ca** (aucune adresse physique).
Direction visuelle : rose poudré → magenta, doré, même logo Bella Bay partout, qualité premium.
Règles non négociables : aucun prix avant coût livré prouvé par écrit · aucun faux avis, aucune fausse vente, aucun stock promis · envoi seulement à une cliente consentante (LCAP/Loi 25) · publication seulement après autorisation exacte de Samira (destinataire + texte + canal).
Vérité du jour : **0 vente, 0 $ encaissé, 0 produit vert.** Ces modèles servent dès qu'un produit devient vert.

Variables : `{{objet}}` `{{benefice_prouve}}` `{{prix_CAD}}` `{{delai_livraison_prouve}}` `{{politique_retours_prouvee}}` `{{lien}}`

---

## 1. Fiche de vente premium — bellabay.ca (FR / EN / IT / ES / AR)
- **FR** — Titre : `{{objet}} — Bella Bay`. Accroche : « Le soin premium, pensé au Québec, livré chez vous. » Sections : bénéfice prouvé `{{benefice_prouve}}` · pour qui · comment l'utiliser · contenu exact · livraison `{{delai_livraison_prouve}}` · retours `{{politique_retours_prouvee}}` · prix `{{prix_CAD}}` $ CAD + taxes applicables, affiché seulement après marge nette vérifiée (voir `grille-marge-nette.csv`).
- **EN** — “Premium care, designed in Québec, delivered to your door.” Same sections; price in CAD, taxes shown before payment.
- **IT** — «Cura premium, pensata in Québec, consegnata a casa tua.» Prezzo in CAD, tasse indicate prima del pagamento.
- **ES** — «Cuidado premium, pensado en Québec, entregado en tu casa.» Precio en CAD, impuestos indicados antes del pago.
- **AR** — «عناية فاخرة، مصممة في كيبيك، تصل إلى باب منزلك.» السعر بالدولار الكندي، والضرائب موضحة قبل الدفع.

## 2. Argumentaire bénéfice cliente — Google Shopping (5 langues)
Une phrase bénéfice prouvé + une preuve (composition, quantité, usage), jamais de promesse santé/beauté non prouvée, jamais « numéro 1 » sans source. FR : « {{objet}} : {{benefice_prouve}}. Expédié directement chez vous, suivi inclus. » EN/IT/ES/AR : même structure, traduction fidèle, aucun superlatif inventé.

## 3. FAQ achat — Facebook (5 langues, réponses à compléter avec preuves)
Livraison (coût, délai, suivi) · retours/défectueux · paiement sécurisé et taxes (TPS/TVQ selon destination) · aucun frais caché : le total est montré avant de payer. Tant qu'une réponse n'est pas prouvée par écrit, la FAQ affiche « information confirmée avant l'ouverture des ventes » — jamais un délai inventé.

## 4. Script réponse objection prix — bellabay.ca (5 langues)
« Je comprends. Le prix reflète {{benefice_prouve}}, la livraison suivie et notre politique de retours écrite. Aucun frais caché : vous voyez le total avant de payer. Si ce n'est pas le bon moment, la liste d'attente vous préviendra sans engagement. » Aucune fausse rareté, aucun compte à rebours inventé, aucun rabais non autorisé par Samira.

## 5. Séquence panier abandonné — Etsy (consentement prouvé seulement, 3 messages max)
J+1 rappel doux avec lien · J+3 bénéfice + FAQ · J+7 dernier message avec désinscription claire. Aucun envoi sans consentement documenté; arrêt immédiat sur demande.

## 6. Relance cliente consentante — Snapchat piinky_bay (une relance maximum)
« Bonjour, c'est Bella Bay. Vous aviez manifesté de l'intérêt pour {{objet}} : voici le lien {{lien}}. Aucune obligation, et je ne vous relancerai pas. » Version 5 langues, même retenue.

## 7. Fiche cadeau — Etsy (sans stock promis)
Message cadeau personnalisé, emballage premium rose poudré/doré seulement si le fournisseur le confirme par écrit; sinon ne pas le promettre. Date d'expédition = délai prouvé seulement.

## 8. Bundle premium — Facebook
Regrouper uniquement des produits verts déjà vendables; prix du bundle = somme vérifiée dans la grille de marge, économie affichée seulement si réelle et calculée.

## 9. Offre croisée — Snapchat (après autorisation)
Relier `{{objet}}` à un produit déjà en vente et livrable; jamais à un produit rouge/bleu présenté comme achetable.

## 10. Page liste d'attente — dossier Jean Coutu / bellabay.ca
Consentement explicite, double confirmation, usage unique (prévenir de l'ouverture), désinscription en un clic, aucune vente avant produit vert.

## 11. Preuve sociale honnête — Google Shopping
Aujourd'hui : **aucun avis client, 0 vente** — on l'écrit tel quel. Dès la première commande livrée : avis réel, daté, avec accord de la cliente, jamais acheté ni inventé. Preuves utilisables dès maintenant : INCI/fiche fournisseur reçue, photos autorisées, politique de retours écrite — chacune seulement si réellement détenue.

## 12. Comparatif honnête — Walmart Canada Marketplace
Critères sourcés et datés (quantité, composition, livraison, retours), sources citées, aucun dénigrement, aucun prix concurrent non vérifié le jour même.

## 13. UTM et suivi conversion — ambassadrices
Voir `utm-conversions.csv` (500 objets, liens préparés non publiés). Commission ambassadrice : 10 % sur montant payé non remboursé, seulement après réconciliation dans `registre-premiere-vente.csv`.

## 14. Registre première vente + checkout test
Voir `registre-premiere-vente.csv` et `checkout-test-plan.md`. Premier dollar prouvé = net disponible ≥ 1,00 $ CAD après frais et taxes à remettre, produit livré, écart de réconciliation 0,00 $.
