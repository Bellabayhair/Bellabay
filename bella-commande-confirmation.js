/* ============================================================================
   bella-commande-confirmation.js — Écran chaleureux après paiement PayPal
   Bella Bay · 2026-12-16 · 100 % statique, 0 $, aucune donnée envoyée
   automatiquement.

   POURQUOI : sur un site statique, Bella Bay ne reçoit pas la commande toute
   seule. La commande payée vit dans le navigateur de la cliente (bbOrdersV1,
   voir bella-commandes.js). Cet écran rend la dernière étape évidente,
   douce et en un toucher : WhatsApp ou courriel pré-rempli.

   HONNÊTETÉ : ce fichier n'envoie RIEN tout seul et ne prétend jamais le
   contraire. Quand la cliente touche un bouton, on note localement
   (bbConfirmationV1) qu'elle a OUVERT WhatsApp / son courriel, et on lui
   rappelle gentiment de toucher « Envoyer ». La preuve du paiement reste
   le reçu PayPal + le message reçu par Bella Bay.

   BRANCHEMENT (coordinateur) :
     1. Charger après bella-commandes.js :
        <script src="bella-commandes.js"></script>
        <script src="bella-commande-confirmation.js"></script>
     2. Dans le onApprove PayPal, après bbRecordOrder(...) :
        bbAfficherConfirmationCommande(order);   // order = retour bbRecordOrder
        (sans argument, le module relit la dernière commande bbOrdersV1)
     3. Optionnel : un conteneur <div id="bbConfirmationCommande"></div>
        à l'endroit voulu; sinon un panneau plein écran doux s'affiche.
   ============================================================================ */
(function (global) {
  'use strict';

  var WHATSAPP_NUMBER = '15145822856';            /* WhatsApp public Bella Bay */
  var ORDER_EMAIL = 'bellabay.coiffure@gmail.com';
  var ORDERS_KEY = 'bbOrdersV1';
  var ETAT_KEY = 'bbConfirmationV1';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function money(n) {
    var v = Number(n);
    if (isNaN(v)) return '—';
    return v.toFixed(2).replace('.', ',') + ' $';
  }
  /* Numéro de commande local, court et facile à dire au téléphone.
     Dérivé de l'identifiant PayPal (stable, unique) : BB-XXXXXXXX.
     Le numéro PayPal complet reste affiché en dessous, en petit. */
  function numeroLocal(order) {
    var brut = String((order && (order.captureId || order.orderId)) || '');
    var propre = brut.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    if (propre.length >= 6) return 'BB-' + propre.slice(-8);
    var d = order && order.date ? new Date(order.date) : new Date();
    return 'BB-' + d.getFullYear()
      + String(d.getMonth() + 1).padStart(2, '0')
      + String(d.getDate()).padStart(2, '0');
  }
  function derniereCommande() {
    try {
      if (typeof global.bbGetOrders === 'function') {
        var toutes = global.bbGetOrders() || [];
        if (toutes.length) return toutes[toutes.length - 1];
      }
    } catch (e) { /* on retombe sur la lecture directe */ }
    try {
      var arr = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
      return Array.isArray(arr) && arr.length ? arr[arr.length - 1] : null;
    } catch (e) { return null; }
  }
  function liens(order) {
    /* Réutilise les liens officiels de bella-commandes.js quand ils existent,
       pour ne jamais avoir deux textes de commande différents. */
    if (typeof global.bbOrderHandoffLinks === 'function') {
      try { return global.bbOrderHandoffLinks(order); } catch (e) { /* repli */ }
    }
    var L = ['NOUVELLE COMMANDE BELLA BAY — ' + numeroLocal(order),
      'Commande PayPal : ' + (order.orderId || '—'),
      'Statut PayPal : ' + (order.statutPayPal || '—'), '', 'ARTICLES :'];
    (order.articles || []).forEach(function (a) {
      L.push('• ' + a.quantite + ' × ' + a.titre
        + (a.variante ? ' (' + a.variante + ')' : '')
        + ' — ' + money(a.totalLigne));
    });
    L.push('', 'TOTAL PAYÉ : ' + money(order.total) + ' ' + (order.devise || 'CAD'));
    if (order.adresseLivraison && order.adresseLivraison.complete) {
      L.push('Livraison : ' + order.adresseLivraison.complete);
    }
    var texte = L.join('\n');
    return {
      whatsapp: 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(texte),
      courriel: 'mailto:' + ORDER_EMAIL
        + '?subject=' + encodeURIComponent('Commande Bella Bay ' + numeroLocal(order))
        + '&body=' + encodeURIComponent(texte),
      texte: texte
    };
  }
  function noterOuverture(order, canal) {
    try {
      var etat = JSON.parse(localStorage.getItem(ETAT_KEY) || '{}');
      etat[order.orderId || numeroLocal(order)] = {
        canal: canal, ouvertLe: new Date().toISOString()
        /* « ouvert », pas « envoyé » : seul le message reçu par Bella Bay prouve l'envoi. */
      };
      localStorage.setItem(ETAT_KEY, JSON.stringify(etat));
    } catch (e) { /* silencieux : l'écran reste utilisable */ }
  }

  var CSS = [
    '.bbconf{font-family:Montserrat,system-ui,sans-serif;background:linear-gradient(160deg,#fff5f8,#fffaf0);border:1.5px solid #c9a45c;border-radius:20px;padding:26px 20px;margin:18px auto;max-width:640px;color:#5b2333;box-shadow:0 12px 34px rgba(91,35,51,.14);text-align:center}',
    '.bbconf h2{font-family:"Cormorant Garamond",serif;font-size:30px;line-height:1.2;margin:6px 0 8px;color:#292126}',
    '.bbconf .bbconf-sous{font-size:15px;line-height:1.65;margin:0 0 14px}',
    '.bbconf .bbconf-num{display:inline-block;background:#fff;border:1px dashed #c9a45c;border-radius:999px;padding:6px 16px;font-weight:700;font-size:15px;margin:2px 0 4px}',
    '.bbconf .bbconf-paypal{font-size:12px;color:#766d70;margin:0 0 14px;word-break:break-all}',
    '.bbconf table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #ead9c2;border-radius:12px;overflow:hidden;font-size:14px;text-align:left;margin:0 0 10px}',
    '.bbconf th{background:#fdf2f5;padding:8px 10px}.bbconf td{padding:8px 10px;border-top:1px solid #f3e2e8}',
    '.bbconf .bbconf-total{font-size:17px;margin:6px 0 16px}',
    '.bbconf .bbconf-btn{display:block;width:100%;box-sizing:border-box;padding:16px 18px;border-radius:999px;text-decoration:none;font-weight:800;font-size:16px;margin:10px 0;border:0;cursor:pointer;font-family:inherit}',
    '.bbconf .bbconf-wa{background:#25D366;color:#fff}',
    '.bbconf .bbconf-mail{background:#241a1f;color:#f5d98b}',
    '.bbconf .bbconf-copie{background:transparent;color:#d63384;font-size:14px;text-decoration:underline;padding:8px}',
    '.bbconf .bbconf-note{font-size:13px;line-height:1.65;color:#766d70;margin:12px 0 0}',
    '.bbconf .bbconf-merci{display:none;background:#eafaf0;border:1px solid #25D366;border-radius:12px;padding:12px 14px;font-size:14px;line-height:1.6;margin:14px 0 0}',
    '@media(max-width:480px){.bbconf h2{font-size:25px}.bbconf{padding:20px 14px}}'
  ].join('\n');

  function html(order) {
    var l = liens(order);
    var rows = (order.articles || []).map(function (a) {
      return '<tr><td>' + esc(a.titre)
        + (a.variante ? '<br><span style="color:#766d70;font-size:12px">' + esc(a.variante) + '</span>' : '')
        + '</td><td style="text-align:center">' + esc(a.quantite) + '</td>'
        + '<td style="text-align:right">' + esc(money(a.totalLigne)) + '</td></tr>';
    }).join('');
    var prenom = order.client && order.client.nom
      ? ' ' + esc(String(order.client.nom).split(' ')[0]) : '';
    var numerique = !!order.numerique;
    return '<div class="bbconf" role="region" aria-label="Confirmation de commande">'
      + '<div style="font-size:40px;line-height:1" aria-hidden="true">🐚✨</div>'
      + '<h2>Merci' + prenom + ' !<br>Une dernière petite étape pour qu’on prépare ta commande avec soin</h2>'
      + '<p class="bbconf-sous">Ton paiement PayPal est bien reçu. Il ne reste qu’à nous '
      + 'transmettre ta commande en <strong>un toucher</strong> — le message est déjà écrit pour toi, '
      + 'tu n’as qu’à l’envoyer. C’est à ce moment-là qu’on confirme ta commande et qu’on commence '
      + (numerique ? 'l’envoi de tes manuels.' : 'à préparer ton colis.') + '</p>'
      + '<div class="bbconf-num">Numéro de commande : ' + esc(numeroLocal(order)) + '</div>'
      + '<p class="bbconf-paypal">Commande PayPal : ' + esc(order.orderId || '—')
      + ' · Statut : ' + esc(order.statutPayPal || '—') + '</p>'
      + (rows ? '<table><thead><tr><th>Article</th><th style="text-align:center">Qté</th>'
        + '<th style="text-align:right">Total</th></tr></thead><tbody>' + rows + '</tbody></table>' : '')
      + '<p class="bbconf-total">Total payé : <strong>' + esc(money(order.total))
      + ' ' + esc(order.devise || 'CAD') + '</strong>'
      + (numerique ? '' : ' · Livraison : frais affichés au panier, délai confirmé par article') + '</p>'
      + '<a class="bbconf-btn bbconf-wa" data-bbconf="whatsapp" href="' + esc(l.whatsapp)
      + '" target="_blank" rel="noopener">💬 Envoyer ma commande sur WhatsApp</a>'
      + '<a class="bbconf-btn bbconf-mail" data-bbconf="courriel" href="' + esc(l.courriel)
      + '">✉️ Envoyer ma commande par courriel</a>'
      + '<button type="button" class="bbconf-btn bbconf-copie" data-bbconf="copie">'
      + 'Copier le résumé de ma commande</button>'
      + '<div class="bbconf-merci" data-bbconf-merci></div>'
      + '<p class="bbconf-note">Ton reçu officiel PayPal t’est envoyé par courriel par PayPal — '
      + 'garde-le précieusement. Tu peux aussi retrouver cette commande sur cet appareil dans '
      + '<a href="mes-commandes.html" style="color:#d63384;font-weight:600">Mes commandes</a>. '
      + 'Une question ? WhatsApp 514-582-2856, on est là pour toi. 💗</p>'
      + '</div>';
  }

  function brancher(conteneur, order) {
    var merci = conteneur.querySelector('[data-bbconf-merci]');
    function dire(texte) {
      if (merci) { merci.textContent = texte; merci.style.display = 'block'; }
    }
    conteneur.querySelectorAll('[data-bbconf]').forEach(function (el) {
      el.addEventListener('click', function () {
        var canal = el.getAttribute('data-bbconf');
        if (canal === 'copie') {
          var texte = liens(order).texte;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(texte).then(function () {
              dire('Résumé copié ! Tu peux le coller dans WhatsApp ou un courriel à Bella Bay. 💗');
            }, function () { dire('La copie n’a pas fonctionné — utilise plutôt le bouton WhatsApp ou courriel ci-dessus.'); });
          } else {
            dire('La copie n’est pas offerte sur cet appareil — utilise le bouton WhatsApp ou courriel ci-dessus.');
          }
          return;
        }
        noterOuverture(order, canal);
        dire(canal === 'whatsapp'
          ? 'WhatsApp s’ouvre avec ton message déjà écrit : touche simplement « Envoyer » et c’est fait ! On te confirme dès qu’on le reçoit. 💗'
          : 'Ton courriel s’ouvre avec le message déjà écrit : touche simplement « Envoyer » et c’est fait ! On te confirme dès qu’on le reçoit. 💗');
      });
    });
  }

  /* API publique ---------------------------------------------------------- */
  function bbAfficherConfirmationCommande(order, conteneur) {
    order = order || derniereCommande();
    if (!order) return null; /* aucune commande locale : on n'invente rien */
    if (!document.getElementById('bbConfirmationStyle')) {
      var st = document.createElement('style');
      st.id = 'bbConfirmationStyle'; st.textContent = CSS;
      (document.head || document.documentElement).appendChild(st);
    }
    var cible = conteneur
      || document.getElementById('bbConfirmationCommande')
      || null;
    if (!cible) {
      cible = document.createElement('div');
      cible.id = 'bbConfirmationCommande';
      document.body.appendChild(cible);
    }
    cible.innerHTML = html(order);
    brancher(cible, order);
    try { cible.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { /* ok */ }
    return order;
  }

  global.bbAfficherConfirmationCommande = bbAfficherConfirmationCommande;
  global.bbNumeroCommandeLocal = numeroLocal;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      bbAfficherConfirmationCommande: bbAfficherConfirmationCommande,
      bbNumeroCommandeLocal: numeroLocal
    };
  }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
