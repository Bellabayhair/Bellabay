/* Bella Bay — neutralisation du double bouton PayPal de l'accueil (2026-12-23).
   Audit paiement : ce script rendait un SECOND jeu de boutons PayPal sur
   index.html (zone « Envoyer ma commande », sinon #bbPaypalButtons qu'il
   vidait avec innerHTML=''), avec un total relu dans le DOM, un article
   générique « Commande Bella Bay » sans SKU, et un onApprove qui vidait le
   panier SANS enregistrer la commande (bbOrdersV1) et SANS afficher les
   liens PDF. Une cliente payant par ce bouton payait sans recevoir son PDF
   ni sa commande dans « Mes commandes ».
   Le parcours unique et complet est celui d'index.html : initPayPal() →
   #bbPaypalButtons → bbBuildPayPalPayload() (bella-commandes.js) →
   capture → bbRecordOrder() → écran de succès avec liens PDF.
   Ce fichier devient donc un garde-fou inerte : aucun bouton ajouté,
   aucun SDK chargé, aucun panier touché. Réversible : restaurer l'ancien
   fichier depuis l'historique Git si un jour ce parcours redevient utile
   après branchement de bbRecordOrder + liens PDF dans son onApprove. */
(function () {
  'use strict';
  if (window.__bbPaypalAccueil) return;
  window.__bbPaypalAccueil = true;
  /* Intentionnellement inerte : voir l'en-tête. Le paiement clientes se fait
     uniquement par les boutons PayPal/cartes du tiroir panier d'index.html. */
})();
