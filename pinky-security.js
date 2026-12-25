/* Pinky Security — boutons de paiement PayPal (Bella Bay)
   Essentiel 99 $ CAD, Complet 306 $ CAD, paiement unique.
   Après capture, l'activation se fait par courriel par Bella Bay. */
(function () {
  'use strict';

  function confirmBox(html) {
    var box = document.getElementById('pinky-confirm');
    if (!box) return;
    box.innerHTML = html;
    box.style.display = 'block';
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function makeButton(selector, label, amount) {
    var el = document.querySelector(selector);
    if (!el) return; if (typeof paypal === 'undefined') { el.textContent = 'Paiement PayPal momentanément indisponible. Écrivez à bellabay.coiffure@gmail.com avant de payer.'; return; }
    paypal.Buttons({
      style: { layout: 'vertical', shape: 'rect', label: 'pay' },
      createOrder: function (data, actions) {
        return actions.order.create({
          purchase_units: [{
            description: label + ' — Bella Bay (bellabay.ca)',
            amount: { currency_code: 'CAD', value: amount }
          }]
        });
      },
      onApprove: function (data, actions) {
        return actions.order.capture().then(function (details) {
          confirmBox('🐾 Merci ! Ton paiement pour <strong>' + label + '</strong> est confirmé' +
            (details && details.id ? ' (commande ' + details.id + ')' : '') +
            '.<br>Ton accès Pinky Security sera activé par courriel. Garde ton reçu PayPal, Pinky veille sur toi !');
        });
      },
      onCancel: function () { confirmBox('Paiement annulé : aucun montant confirmé. Vous pouvez recommencer sur bellabay.ca.'); }, onError: function () {
        confirmBox('Le paiement n\'a pas pu se terminer. Réessaie dans quelques instants, ou écris-nous à partir de bellabay.ca et on s\'en occupe avec toi.');
      }
    }).render(selector);
  }

  makeButton('#paypal-essentiel', 'Pinky Security Essentiel', '99.00');
  makeButton('#paypal-complet', 'Pinky Security Complet', '306.00');
})();
