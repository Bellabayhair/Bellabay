/* ============================================================================
   PayPal direct — manuels Academy (2026-12-20, ajout seulement, rien retiré)
   Panier Academy (bellaBayCartV1) de manuels seuls à prix confirmé : boutons
   PayPal directs dans le tiroir, même compte PayPal que la boutique, sans
   passer par le courriel. Le bouton « Envoyer mon panier » reste en place.
   Formations, prix non confirmés et paniers mixtes : aucun bouton ajouté.
   Taxes 0 $ (petit fournisseur), livraison 0 $ (PDF), code BELLA exclu.
   ============================================================================ */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.__bbPaypalManuels) return;
  window.__bbPaypalManuels = true;
  var CLIENT_ID = 'BAA04xc5CjNOEUwin0GjvZ-j1WLYTATg0iL1LLlIMVv1CxGwSo1-IuOzw-Taz-UwZww7LBXSLy8A4nGB9Q';
  function lire(cle, defaut) {
    try { var v = JSON.parse(localStorage.getItem(cle)); return v == null ? defaut : v; }
    catch (e) { return defaut; }
  }
  function sansAccents(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function idCanonique(id, titre) {
    var s = sansAccents(id + ' ' + titre);
    if (s.indexOf('manuel') === -1) return null;
    if (s.indexOf('lot') !== -1 && s.indexOf('4') !== -1) return 'lot-4-manuels';
    if (s.indexOf('lot') !== -1 && s.indexOf('3') !== -1) return 'lot-3-manuels';
    if (s.indexOf('coiffure') !== -1) return 'manuel-1-coiffure';
    if (s.indexOf('esthetique') !== -1) return 'manuel-2-esthetique';
    if (s.indexOf('cosmetologie') !== -1) return 'manuel-3-cosmetologie-vente-gestion';
    if (s.indexOf('gestion') !== -1) return 'manuel-4-gestion';
    return null;
  }
  function lignesManuels() {
    var cart = lire('bellaBayCartV1', []);
    var lignes = [];
    if (Array.isArray(cart) && cart.length) {
      for (var i = 0; i < cart.length; i++) {
        var l = cart[i] || {};
        if (l.confirmed === false || l.confirmed === '0' || l.confirmed === 0) return null;
        var titre = String(l.name || l.title || '');
        var canon = idCanonique(l.id || '', titre);
        var prix = Number(l.price);
        if (!canon || !(prix > 0)) return null;
        lignes.push({ id: canon, titre: titre || canon, prix: Math.round(prix * 100) / 100,
          qty: Math.max(1, parseInt(l.qty, 10) || 1) });
      }
      return lignes;
    }
    cart = lire('bbCart', []);
    if (!Array.isArray(cart) || !cart.length) return null;
    var registre = lire('bbCustomProductsV1', {});
    for (var j = 0; j < cart.length; j++) {
      var ligne = cart[j] || {};
      var p = (ligne.product && typeof ligne.product === 'object') ? ligne.product : registre[ligne.id];
      if (!p || p.academyRequest || p.confirmed === false || p.confirmed === '0') return null;
      var t = String(p.title || p.name || '');
      var c = idCanonique(ligne.id, t);
      var pr = Number(p.priceCAD != null ? p.priceCAD : p.price);
      if (!c || !(pr > 0)) return null;
      lignes.push({ id: c, titre: t || c, prix: Math.round(pr * 100) / 100,
        qty: Math.max(1, parseInt(ligne.qty, 10) || 1) });
    }
    return lignes;
  }
  function total(lignes) {
    return Math.round(lignes.reduce(function (s, l) { return s + l.prix * l.qty; }, 0) * 100) / 100;
  }
  function boutonCourriel() {
    var el = document.getElementById('bb-cart-send');
    if (el && el.getClientRects().length) return el;
    var els = document.querySelectorAll('button, a');
    for (var i = 0; i < els.length; i++) {
      if ((els[i].textContent || '').trim().indexOf('Envoyer mon panier') === 0 &&
          els[i].getClientRects().length) return els[i];
    }
    return null;
  }
  function chargerSdk(cb) {
    if (window.paypal && window.paypal.Buttons) { cb(); return; }
    var s = document.getElementById('bb-paypal-sdk-manuels');
    if (s) { s.addEventListener('load', cb); return; }
    s = document.createElement('script');
    s.id = 'bb-paypal-sdk-manuels';
    s.src = 'https://www.paypal.com/sdk/js?client-id=' + CLIENT_ID +
      '&currency=CAD&intent=capture&components=buttons&locale=fr_CA';
    s.onload = cb;
    document.head.appendChild(s);
  }
  function enregistrer(details, lignes) {
    var articles = [];
    lignes.forEach(function (l) {
      var ids = l.id === 'lot-3-manuels'
        ? ['manuel-1-coiffure', 'manuel-2-esthetique', 'manuel-3-cosmetologie-vente-gestion']
        : l.id === 'lot-4-manuels'
          ? ['manuel-1-coiffure', 'manuel-2-esthetique', 'manuel-3-cosmetologie-vente-gestion', 'manuel-4-gestion']
          : [l.id];
      ids.forEach(function (id) {
        articles.push({ id: id, title: l.titre, qty: l.qty, price: l.prix, digital: true });
      });
    });
    var commandes = lire('bbOrdersV1', []);
    if (!Array.isArray(commandes)) commandes = [];
    commandes.push({ id: details.id, date: new Date().toISOString(), statut: details.status,
      total: total(lignes), currency: 'CAD', source: 'paypal-direct-manuels', articles: articles });
    try { localStorage.setItem('bbOrdersV1', JSON.stringify(commandes)); } catch (e) {}
  }
  function rendre(zone, lignes) {
    var boite = zone.querySelector('.bb-paypal-manuels-boutons');
    var message = zone.querySelector('.bb-paypal-manuels-message');
    boite.innerHTML = '';
    chargerSdk(function () {
      if (!window.paypal || !window.paypal.Buttons || !document.body.contains(zone)) return;
      window.paypal.Buttons({
        style: { layout: 'vertical', color: 'gold', shape: 'rect', label: 'paypal' },
        createOrder: function (data, actions) {
          var actuelles = lignesManuels();
          if (!actuelles) return Promise.reject(new Error('Panier modifié'));
          var t = total(actuelles).toFixed(2);
          return actions.order.create({
            intent: 'CAPTURE',
            purchase_units: [{
              description: 'Bella Bay Academy — manuels numériques (PDF)',
              amount: { currency_code: 'CAD', value: t,
                breakdown: { item_total: { currency_code: 'CAD', value: t } } },
              items: actuelles.map(function (l) {
                return { name: l.titre.slice(0, 127), sku: l.id, quantity: String(l.qty),
                  category: 'DIGITAL_GOODS',
                  unit_amount: { currency_code: 'CAD', value: l.prix.toFixed(2) } };
              })
            }],
            application_context: { shipping_preference: 'NO_SHIPPING', user_action: 'PAY_NOW' }
          });
        },
        onApprove: function (data, actions) {
          return actions.order.capture().then(function (details) {
            enregistrer(details, lignesManuels() || lignes);
            try { localStorage.setItem('bellaBayCartV1', '[]'); } catch (e) {}
            try { localStorage.setItem('bbCart', '[]'); } catch (e) {}
            if (Array.isArray(window.bbCart)) window.bbCart.length = 0;
            var items = document.getElementById('bb-cart-items');
            if (items) items.innerHTML = '<p style="font:600 14px Montserrat,Arial,sans-serif;">Panier payé ✓</p>';
            var tot = document.getElementById('bb-cart-total');
            if (tot) tot.textContent = 'Total estimé : 0,00 $ CAD';
            var envoi = document.getElementById('bb-cart-send');
            if (envoi) envoi.disabled = true;
            zone.dataset.paye = '1';
            boite.innerHTML = '';
            message.textContent = 'Paiement confirmé ✓ Commande PayPal ' + details.id +
              '. Vos manuels sont débloqués sur cet appareil (section Mes manuels).';
          });
        },
        onError: function () {
          message.textContent = 'PayPal n\'a pas pu terminer. Réessayez, ou utilisez « Envoyer mon panier » ci-dessous.';
        }
      }).render(boite);
    });
  }
  function verifier() {
    var zone = document.getElementById('bb-paypal-manuels');
    if (zone && zone.dataset.paye === '1') return;
    var lignes = lignesManuels();
    var bouton = boutonCourriel();
    if (!lignes || !bouton) { if (zone) zone.remove(); return; }
    var signature = lignes.map(function (l) { return l.id + 'x' + l.qty + '@' + l.prix; }).join('|');
    if (zone && zone.dataset.signature === signature) return;
    if (!zone) {
      zone = document.createElement('div');
      zone.id = 'bb-paypal-manuels';
      zone.style.cssText = 'margin:12px 0;';
      zone.innerHTML = '<p style="font:700 14px Montserrat,Arial,sans-serif;margin:0 0 8px;">' +
        'Payer directement par PayPal — sans courriel</p>' +
        '<div class="bb-paypal-manuels-boutons"></div>' +
        '<p class="bb-paypal-manuels-message" style="font:600 13px Montserrat,Arial,sans-serif;margin:8px 0 0;"></p>';
      bouton.parentNode.insertBefore(zone, bouton);
    }
    zone.dataset.signature = signature;
    rendre(zone, lignes);
  }
  setInterval(verifier, 1000);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', verifier);
  else verifier();
})();
