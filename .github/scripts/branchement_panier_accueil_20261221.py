# Bella Bay - branchement panier accueil PayPal (21 dec. 2026)
# Hors editeur web : insertions seulement dans index.html, rien retire.
# Sauvegarde = branche creee par le workflow avant execution.
import re
from pathlib import Path

INDEX = Path('index.html')
PARTAGE = Path('bella-panier-partage.js')
ACCUEIL_JS = Path('bella-paypal-accueil.js')

JS = r'''
/* Bella Bay - PayPal du panier de l'accueil (21 dec. 2026).
   Reutilise bbCart et les totaux exacts de bella-panier-partage.js
   (window.BellaPanier.total) : promo BELLA -10 % produits physiques,
   livraison 0 $, taxes 0 $, CAD. Panier manuels seulement : laisse
   bella-panier-partage.js rendre ses boutons dans #bbPaypalButtons. */
(function () {
  'use strict';
  if (window.__bbPaypalAccueil) return;
  window.__bbPaypalAccueil = true;
  var CLIENT_ID = '__CLIENT_ID__';
  var sdkPromise = null;
  var renderedKey = '';
  function cart() {
    try {
      var c = []; var keys = ['bbCart','bellaBayCartV1','bella_cart','cart']; for (var k = 0; k < keys.length; k++) { try { var v = JSON.parse(localStorage.getItem(keys[k]) || '[]'); if (Array.isArray(v) && v.length) { c = v; break; } } catch (e2) {} } c = c.map(function (i) { return { id: i.id || i.sku || i.nom || i.name, nom: i.nom || i.name || i.title || 'Produit Bella Bay', prix: Number(i.prix != null ? i.prix : (i.price != null ? i.price : i.montant) || 0), qty: Number(i.qty || i.quantite || i.quantity || 1), type: i.type || i.categorie }; });
      if (Array.isArray(c) && c.length && c.some(function (i) { return i && i.type !== 'demande' && Number(i.prix) > 0; })) return c; var els = document.querySelectorAll('button,a'); for (var j = 0; j < els.length; j++) { if ((els[j].textContent || '').indexOf('Envoyer ma commande') > -1) { var n = els[j]; for (var d = 0; d < 7 && n; d++) { var m = (n.innerText || '').match(/Total estim[^0-9]*([0-9]+[.,][0-9]{2})/); if (m) { var prix = parseFloat(m[1].replace(',', '.')); if (prix > 0) return [{ id: 'panier-accueil', nom: 'Commande Bella Bay', prix: prix, qty: 1, type: 'dom' }]; } n = n.parentNode; } } } return [];
    } catch (e) { return []; }
  }
  function payables() {
    return cart().filter(function (i) {
      return i && i.type !== 'demande' && Number(i.prix) > 0;
    });
  }
  function totals() {
    /* totaux sur panier normalise, memes regles que BellaPanier */
    var sous = 0, phys = 0;
    cart().forEach(function (i) {
      var l = Number(i.prix || 0) * (i.qty || 1);
      sous += l;
      if (i.type !== 'manuel' && i.type !== 'demande' && i.type !== 'dom') phys += l;
    });
    var promo = '';
    try { promo = (localStorage.getItem('bbPromo') || '').toUpperCase(); } catch (e) {}
    var rabais = promo === 'BELLA' ? Math.round(phys * 0.10 * 100) / 100 : 0;
    return { sousTotal: sous, rabais: rabais, total: Math.round((sous - rabais) * 100) / 100 };
  }
  function loadSdk() {
    if (window.paypal && window.paypal.Buttons) return Promise.resolve();
    if (sdkPromise) return sdkPromise;
    sdkPromise = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = 'https://www.paypal.com/sdk/js?client-id=' + encodeURIComponent(CLIENT_ID) +
        '&currency=CAD&intent=capture&components=buttons&locale=fr_CA';
      s.onload = res;
      s.onerror = rej;
      document.head.appendChild(s);
    });
    return sdkPromise;
  }
  function render() {
    function zoneAccueil(){var els=document.querySelectorAll('button,a');for(var k=0;k<els.length;k++){if((els[k].textContent||'').indexOf('Envoyer ma commande')>-1&&els[k].parentNode){var b=document.getElementById('bbPaypalAccueilZone');if(!b){b=document.createElement('div');b.id='bbPaypalAccueilZone';b.setAttribute('aria-label','Paiement PayPal du panier');}if(b.parentNode!==els[k].parentNode||b.nextSibling!==els[k]){els[k].parentNode.insertBefore(b,els[k]);}return b;}}return document.getElementById('bbPaypalButtons');} var box = zoneAccueil();
    if (!box) return;
    var items = cart();
    var manuelsSeulement = items.length > 0 && items.every(function (i) { return i && i.type === 'manuel'; });
    if (manuelsSeulement) return;
    var its = payables();
    var aDemande = items.some(function (i) { return i && i.type === 'demande'; });
    if (!its.length || aDemande) {
      if (box.dataset.bbPaypalAccueil) {
        box.innerHTML = '';
        delete box.dataset.bbPaypalAccueil;
        renderedKey = '';
      }
      return;
    }
    var t = totals();
    if (!(t.total > 0)) return;
    var key = JSON.stringify([its.map(function (i) { return [i.id, i.nom, i.prix, i.qty || 1]; }), t.total]);
    if (key === renderedKey && box.querySelector('iframe')) return;
    loadSdk().then(function () {
      if (!window.paypal || !window.paypal.Buttons) return;
      var t2 = totals();
      box.innerHTML = '';
      box.dataset.bbPaypalAccueil = '1';
      renderedKey = key;
      var titre = document.createElement('p');
      titre.textContent = 'Payer avec PayPal - total ' + t2.total.toFixed(2).replace('.', ',') + ' $ CAD';
      titre.style.cssText = 'font-weight:700;text-align:center;margin:14px 0 8px;';
      box.appendChild(titre);
      var zone = document.createElement('div');
      box.appendChild(zone);
      window.paypal.Buttons({
        style: { layout: 'vertical', color: 'gold', shape: 'pill', label: 'paypal' },
        createOrder: function (data, actions) {
          var tt = totals();
          var lignes = payables();
          var itemTotal = lignes.reduce(function (s, i) { return s + Number(i.prix) * (i.qty || 1); }, 0);
          return actions.order.create({
            intent: 'CAPTURE',
            purchase_units: [{
              description: 'Commande Bella Bay (bellabay.ca)',
              amount: {
                currency_code: 'CAD',
                value: tt.total.toFixed(2),
                breakdown: {
                  item_total: { currency_code: 'CAD', value: itemTotal.toFixed(2) },
                  discount: { currency_code: 'CAD', value: (tt.rabais || 0).toFixed(2) }
                }
              },
              items: lignes.map(function (i) {
                return {
                  name: String(i.nom || 'Produit Bella Bay').slice(0, 127),
                  quantity: String(i.qty || 1),
                  unit_amount: { currency_code: 'CAD', value: Number(i.prix).toFixed(2) }
                };
              })
            }]
          });
        },
        onApprove: function (data, actions) {
          return actions.order.capture().then(function (details) {
            try {
              localStorage.removeItem('bbCart');
              localStorage.removeItem('bbPromo');
            } catch (e) {}
            box.innerHTML = '<p style="font-weight:700;text-align:center">Merci! Paiement PayPal confirme' +
              (details && details.id ? ' (no ' + details.id + ')' : '') +
              '. Bella Bay te contactera pour la suite.</p>';
            renderedKey = '';
            if (window.BellaPanier && window.BellaPanier.mettreAJourCompteurs) {
              window.BellaPanier.mettreAJourCompteurs();
            }
          });
        },
        onError: function (err) { console.error('PayPal Bella Bay', err); }
      }).render(zone);
    }).catch(function (e) { console.error('PayPal Bella Bay', e); });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
  window.addEventListener('storage', render);
  setInterval(render, 1200);
})();
'''


def main():
    html = INDEX.read_text(encoding='utf-8')
    print('index.html octets avant:', len(html.encode('utf-8')))
    assert len(html) > 1000000, 'index.html anormalement petit : arret, rien touche'
    for ancre in ('bella-panier-partage.js', 'bella-paiements.js', 'bbPaypalButtons', 'Envoyer ma commande', '</body>'):
        print('ancre', repr(ancre), ':', html.count(ancre))
    [print('contexte', a, repr(html[max(0, m.start()-100):m.start()+160])) for a in ('bellaBayCartV1','bbCart','bbPaypalButtons','bella-panier-partage.js') for m in list(re.finditer(re.escape(a), html))[:3]]; partage = PARTAGE.read_text(encoding='utf-8')
    m = re.search(r"CLIENT_ID\s*=\s*'([^']+)'", partage)
    assert m, 'CLIENT_ID PayPal introuvable dans bella-panier-partage.js'
    ACCUEIL_JS.write_text(JS.replace('__CLIENT_ID__', m.group(1)).lstrip('\n'), encoding='utf-8')
    print('bella-paypal-accueil.js ecrit, CLIENT_ID repris du script partage')
    nouveau = html
    if 'bbPaypalButtons' not in nouveau:
        zone = ('<!-- Bella Bay : zone PayPal du panier accueil (21 dec. 2026) -->\n'
                '<div id="bbPaypalButtons" aria-label="Paiement PayPal du panier"></div>\n')
        idx = nouveau.find('Envoyer ma commande')
        debut = -1
        if idx > 0:
            debut = max(nouveau.rfind('<button', 0, idx), nouveau.rfind('<a ', 0, idx))
        if debut > 0:
            nouveau = nouveau[:debut] + zone + nouveau[debut:]
            print('zone #bbPaypalButtons inseree avant le bouton Envoyer ma commande')
        else:
            pos = nouveau.rfind('</body>')
            assert pos > 0
            nouveau = nouveau[:pos] + zone + nouveau[pos:]
            print('zone inseree avant /body (ancre bouton absente)')
    nouveau = nouveau.replace('bella-paypal-accueil.js?v=20261221d', 'bella-paypal-accueil.js?v=20261221e'); scripts = ''
    for nom in ('bella-panier-partage.js', 'bella-paiements.js', 'bella-paypal-accueil.js'):
        if not re.search(r'<script[^>]+src=[^>]*' + re.escape(nom), nouveau):
            scripts += '<script src="/' + nom + '?v=20261221" defer></script>\n'
            print('script ajoute :', nom)
        else:
            print('script deja present :', nom)
    if scripts:
        pos = nouveau.rfind('</body>')
        assert pos > 0, '/body introuvable : arret'
        bloc = '<!-- Bella Bay : panier partage + paiements + PayPal accueil (21 dec. 2026) -->\n' + scripts
        nouveau = nouveau[:pos] + bloc + nouveau[pos:]
    assert len(nouveau) >= len(html), 'le fichier retrecirait : arret'
    INDEX.write_text(nouveau, encoding='utf-8')
    print('index.html octets apres:', len(nouveau.encode('utf-8')))
    print('OK branchement panier accueil')


if __name__ == '__main__':
    main()
