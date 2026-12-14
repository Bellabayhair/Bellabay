/* ============================================================================
   bella-mesure.js — Mesure e-commerce Bella Bay (LOT 4 — Sales Engine)
   ----------------------------------------------------------------------------
   Module autonome (aucune dépendance) pour bellabay.ca (site statique).

   Rôle : envoyer à Google Tag Manager (conteneur GTM-WTHHWZRZ, déjà installé
   dans index.html) les 4 événements e-commerce GA4 qui manquent aujourd'hui
   (0 dataLayer.push constaté à l'audit du 3 déc. 2026) :
     1. view_item       — ouverture d'une fiche produit (bbOpenProduct)
     2. add_to_cart     — ajout au panier (addToCart, point de passage unique)
     3. begin_checkout  — clic sur le bouton PayPal (createOrder)
     4. purchase        — capture PayPal CONFIRMÉE (onApprove, après capture)

   RÈGLE ABSOLUE (purchase) : l'événement purchase ne se déclenche QUE si la
   capture PayPal est réellement terminée (statut COMPLETED) et avec le
   montant RÉELLEMENT capturé (pu.amount.value). Jamais sur un échec de
   capture, jamais sur un abandon, jamais sur le simple enregistrement local
   (bbRecordOrder), jamais avec un montant recalculé du panier. Une commande
   en attente, un paiement échoué et une commande payée ne sont JAMAIS
   confondus : seul le paiement capturé compte comme vente.
   De plus, un même identifiant de transaction PayPal n'est envoyé qu'une
   seule fois (garde-fou anti-doublon en mémoire de page).

   Le module ne fait RIEN si GTM / dataLayer est absent : il crée simplement
   window.dataLayer (tableau) et y pousse les événements. Aucun envoi réseau
   direct, aucune donnée personnelle transmise (ni nom, ni courriel, ni
   adresse — seulement id produit, prix et quantités). 0 $, aucune clé.

   Branchement (patch-02-index.html.diff) :
     - <script src="bella-mesure.js"></script> juste après bella-commandes.js
     - bbTrackViewItem(p)      dans bbOpenProduct()
     - bbTrackAddToCart(p, 1)  dans addToCart()
     - bbTrackBeginCheckout()  dans createOrder() de PayPal
     - bbTrackPurchase(bbOrder, details) dans onApprove(), après bbRecordOrder

   Le module inclut aussi le texte du panier pour WhatsApp (paniers
   abandonnés, avec consentement) : bbCartWhatsAppLink() construit le lien
   wa.me pré-rempli avec le contenu du panier — la cliente choisit d'envoyer,
   rien n'est envoyé automatiquement.

   VÉRIFICATION : node --check bella-mesure.js ; harnais harness-lot4.js
   (événements, garde-fou purchase, lien WhatsApp).
   ============================================================================ */
(function (global) {
    'use strict';

    var CURRENCY = 'CAD';
    var WHATSAPP_NUMBER = '15145822856';           /* WhatsApp public Bella Bay */

    /* Déjà envoyés dans cette page (anti-doublon purchase). */
    var purchaseSent = {};

    /* ---------- Utilitaires ------------------------------------------------ */
    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function moneyFR(n) {
        return Number(n).toFixed(2).replace('.', ',') + ' $';
    }
    function priceOf(p) {
        if (!p) return null;
        if (typeof p.priceCAD === 'number') return p.priceCAD;
        if (typeof p.price === 'number') return p.price;
        return null;
    }
    function titleOf(p) {
        if (!p) return '';
        if (typeof global.bbTranslateTitle === 'function' && typeof global.bbLang === 'string') {
            try { return global.bbTranslateTitle(p.title, global.bbLang); } catch (e) { /* repli */ }
        }
        return String(p.title || p.id || '');
    }
    function findProduct(id) {
        if (typeof global.bbFindProduct === 'function') {
            try { return global.bbFindProduct(id); } catch (e) { return null; }
        }
        return null;
    }
    function round2(n) { return Math.round(Number(n) * 100) / 100; }

    /* ---------- dataLayer ----------------------------------------------------
       Pousse un événement dans window.dataLayer (créé si absent). Ne lève
       jamais d'exception : la mesure ne doit jamais casser la vente.        */
    function bbDataLayerPush(obj) {
        try {
            global.dataLayer = global.dataLayer || [];
            global.dataLayer.push(obj);
            return true;
        } catch (e) { return false; }
    }

    /* ---------- Article GA4 -------------------------------------------------- */
    function bbEcomItem(p, qty) {
        if (!p) return null;
        var price = priceOf(p);
        return {
            item_id: String(p.id || ''),
            item_name: titleOf(p),
            item_category: String(p.category || p.tag || ''),
            item_brand: String(p.brand || 'Bella Bay'),
            price: price != null ? round2(price) : undefined,
            quantity: Math.max(1, parseInt(qty, 10) || 1)
        };
    }

    /* Résout un produit (objet ou id) puis applique fn(p). */
    function withProduct(productOrId, fn) {
        var p = (productOrId && typeof productOrId === 'object')
            ? productOrId
            : findProduct(productOrId);
        if (!p) return false;
        try { fn(p); return true; } catch (e) { return false; }
    }

    /* ======================================================================
       1. bbTrackViewItem(productOrId)
       Fiche produit ouverte (bbOpenProduct). Ne mesure que l'ouverture
       réelle de la fiche, pas le simple survol ni le défilement.
       ====================================================================== */
    function bbTrackViewItem(productOrId) {
        return withProduct(productOrId, function (p) {
            var item = bbEcomItem(p, 1);
            bbDataLayerPush({
                event: 'view_item',
                currency: CURRENCY,
                value: item.price != null ? item.price : undefined,
                items: [item]
            });
        });
    }

    /* ======================================================================
       2. bbTrackAddToCart(productOrId, qty)
       Ajout au panier. Appelé depuis addToCart() : tous les boutons
       « + Panier » du site passent par cette fonction unique.
       ====================================================================== */
    function bbTrackAddToCart(productOrId, qty) {
        return withProduct(productOrId, function (p) {
            var q = Math.max(1, parseInt(qty, 10) || 1);
            var item = bbEcomItem(p, q);
            bbDataLayerPush({
                event: 'add_to_cart',
                currency: CURRENCY,
                value: item.price != null ? round2(item.price * q) : undefined,
                items: [item]
            });
        });
    }

    /* ======================================================================
       3. bbTrackBeginCheckout(cart, opts)
       Paiement commencé : la cliente a cliqué sur le bouton PayPal
       (createOrder). Le panier est lu tel qu'il est à ce moment-là.
       opts (tests) : { cart, total, promo } — sinon lecture des globaux.
       ====================================================================== */
    function bbTrackBeginCheckout(cart, opts) {
        opts = opts || {};
        var c = cart || global.bbCart || [];
        var items = [];
        var value = null;
        try {
            if (typeof opts.total === 'number') { value = round2(opts.total); }
            else if (typeof global.cartTotal === 'function') { value = round2(global.cartTotal()); }
        } catch (e) { value = null; }
        (c || []).forEach(function (l) {
            var p = findProduct(l.id);
            if (p) items.push(bbEcomItem(p, l.qty));
        });
        if (!items.length) return false;
        var evt = {
            event: 'begin_checkout',
            currency: CURRENCY,
            items: items
        };
        if (value != null) evt.value = value;
        if (opts.promo || global.bbPromo) evt.coupon = String(opts.promo || global.bbPromo || '');
        return bbDataLayerPush(evt);
    }

    /* ======================================================================
       4. bbTrackPurchase(order, details)
       Commande payée — UNIQUEMENT sur capture PayPal confirmée.
       - details : objet retourné par actions.order.capture().
       - order   : enregistrement bbRecordOrder() (optionnel, pour les
                   articles ; la valeur vient TOUJOURS de PayPal).
       Conditions de déclenchement (toutes obligatoires) :
         a. une capture existe avec le statut COMPLETED, ou le statut de la
            commande PayPal est COMPLETED ;
         b. un montant capturé (purchase_units[0].amount.value) est présent ;
         c. cet identifiant de transaction n'a pas déjà été envoyé.
       Valeur = montant réellement capturé par PayPal (jamais le total du
       panier recalculé). transaction_id = identifiant de commande PayPal
       (details.id). Retourne true si l'événement a été poussé, false sinon
       (échec de capture, montant absent, doublon, données incomplètes).
       ====================================================================== */
    function bbTrackPurchase(order, details) {
        try {
            var d = details || {};
            var pu = (d.purchase_units && d.purchase_units[0]) || {};
            var capture = (pu.payments && pu.payments.captures && pu.payments.captures[0]) || {};
            var captureCompleted = capture.status === 'COMPLETED';
            var orderCompleted = d.status === 'COMPLETED';
            if (!captureCompleted && !orderCompleted) return false;   /* pas une vente */
            if (!d.id) return false;                                  /* sans id, pas de vente traçable */
            if (purchaseSent[d.id]) return false;                     /* anti-doublon */
            var capturedValue = (pu.amount && pu.amount.value != null)
                ? Number(pu.amount.value) : NaN;
            if (isNaN(capturedValue)) return false;                  /* jamais de valeur inventée */
            var items = [];
            if (order && Array.isArray(order.articles)) {
                order.articles.forEach(function (a) {
                    var p = findProduct(a.id);
                    var item = p ? bbEcomItem(p, a.quantite)
                        : { item_id: String(a.id || ''), item_name: String(a.titre || a.id || ''), price: round2(a.prixUnitaire), quantity: Math.max(1, parseInt(a.quantite, 10) || 1) };
                    if (item) items.push(item);
                });
            }
            var evt = {
                event: 'purchase',
                currency: (pu.amount && pu.amount.currency_code) || CURRENCY,
                transaction_id: String(d.id),
                value: round2(capturedValue),
                items: items
            };
            if (order && order.codePromo) evt.coupon = String(order.codePromo);
            if (!bbDataLayerPush(evt)) return false;
            purchaseSent[d.id] = true;
            return true;
        } catch (e) { return false; }
    }

    /* ======================================================================
       5. Panier abandonné — lien WhatsApp (avec consentement)
       bbCartWhatsAppText(cart, opts) : texte pré-rempli avec le contenu du
       panier (même présentation que la transmission de commande), SANS
       aucune donnée personnelle : seulement les articles, les montants et
       le total. bbCartWhatsAppLink() : lien wa.me correspondant.
       Rien n'est envoyé automatiquement : c'est la cliente qui touche le
       bouton dans le toast de rappel, puis qui envoie le message.
       ====================================================================== */
    function bbCartWhatsAppText(cart, opts) {
        opts = opts || {};
        var c = cart || global.bbCart || [];
        var lines = [];
        var subtotal = 0;
        (c || []).forEach(function (l) {
            var p = findProduct(l.id);
            if (!p) return;
            var q = Math.max(1, parseInt(l.qty, 10) || 1);
            var price = priceOf(p) || 0;
            subtotal += price * q;
            lines.push('• ' + q + ' × ' + titleOf(p) + ' — ' + moneyFR(price * q));
        });
        if (!lines.length) return '';
        var promo = (opts.promo != null ? opts.promo : global.bbPromo) || '';
        var discount = (String(promo).toUpperCase() === 'BELLA') ? subtotal * 0.10 : 0;
        var total = subtotal - discount;
        var L = [];
        L.push('Bonjour Bella Bay ! Voici mon panier :');
        L.push('');
        L.push(lines.join('\n'));
        L.push('');
        L.push('Sous-total : ' + moneyFR(subtotal) + ' CAD');
        if (discount > 0) { L.push('Rabais (BELLA -10 %) : −' + moneyFR(discount) + ' CAD'); }
        L.push('TOTAL : ' + moneyFR(total) + ' CAD');
        L.push('');
        L.push('Je voudrais finaliser ma commande — pouvez-vous me confirmer la disponibilité et la livraison ? (bellabay.ca)');
        return L.join('\n');
    }
    function bbCartWhatsAppLink(cart, opts) {
        var texte = bbCartWhatsAppText(cart, opts);
        if (!texte) return '';
        return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(texte);
    }

    /* ---------- API publique ------------------------------------------------ */
    var api = {
        bbDataLayerPush: bbDataLayerPush,
        bbEcomItem: bbEcomItem,
        bbTrackViewItem: bbTrackViewItem,
        bbTrackAddToCart: bbTrackAddToCart,
        bbTrackBeginCheckout: bbTrackBeginCheckout,
        bbTrackPurchase: bbTrackPurchase,
        bbCartWhatsAppText: bbCartWhatsAppText,
        bbCartWhatsAppLink: bbCartWhatsAppLink
    };
    Object.keys(api).forEach(function (k) { global[k] = api[k]; });
    global.BellaMesure = api;

    if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
/* bella-paiements.js — Moyens de paiement coordonnés Bella Bay (2026-12-14)
   Réels seulement : PayPal, Visa, Mastercard, Débit via PayPal sans compte PayPal.
   Google Pay NON affiché : non intégré au paiement (SDK PayPal sans composant googlepay). */
(function(){
  function pill(txt,color){return '<span style="display:inline-block;border:1px solid #d8b98a;border-radius:999px;padding:3px 12px;margin:2px;background:#fff;font-weight:700;color:'+color+';">'+txt+'</span>';}
  function badges(){return pill('PayPal','#003087')+pill('VISA','#1a1f71')+pill('Mastercard','#eb001b')+pill('Débit','#5b2333');}
  function run(){
    if(document.getElementById('bbPaiementsCoordonnes'))return;
    // 1) Panier : ajouter le badge Débit manquant à côté de PayPal/VISA/Mastercard
    var ps=document.querySelectorAll('p');
    for(var i=0;i<ps.length;i++){
      if(ps[i].textContent.indexOf('Moyens de paiement acceptés')>-1 && ps[i].textContent.indexOf('Débit')===-1){
        var br=ps[i].querySelector('br');
        var tmp=document.createElement('span');tmp.innerHTML=pill('Débit','#5b2333');
        if(br)ps[i].insertBefore(tmp.firstChild,br);else ps[i].appendChild(tmp.firstChild);
      }
    }
    // 2) Pied de page coordonné sur toutes les pages qui chargent ce script
    var bloc=document.createElement('div');
    bloc.id='bbPaiementsCoordonnes';
    bloc.style.cssText='text-align:center;padding:14px 10px;font-size:13px;color:#5b2333;';
    bloc.innerHTML='<strong>Moyens de paiement acceptés :</strong> '+badges()+'<br><span style="font-size:12px;color:#766d70;">Carte Visa, Mastercard ou débit acceptée via PayPal, sans compte PayPal nécessaire.</span>';
    var footer=document.querySelector('footer');
    if(footer)footer.appendChild(bloc);else document.body.appendChild(bloc);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

/* Bella Bay — bouton « Télécharger l'application » (2026-12-14).
   Android/Chrome : installation directe. iPhone : lien vers les
   instructions. Masqué si l'application est déjà ouverte installée. */
(function () {
  try {
    var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
    if (standalone) return;
    if (localStorage.getItem('bb-app-refuse') === '1') return;
    var promptDiffere = null;

    function creerBouton() {
      if (document.getElementById('bb-app-btn')) return;
      var barre = document.createElement('div');
      barre.id = 'bb-app-btn';
      barre.setAttribute('style', 'position:fixed;left:12px;right:12px;bottom:12px;z-index:99990;background:#0d0d0d;border:1px solid #d4af37;border-radius:16px;padding:12px 14px;display:flex;align-items:center;gap:12px;box-shadow:0 8px 30px rgba(0,0,0,.45);font-family:Georgia,serif');
      barre.innerHTML =
        '<img src="/logo-bb.png" alt="Bella Bay" style="width:46px;height:46px;border-radius:11px;flex:0 0 auto">' +
        '<div style="flex:1;color:#f7e8ee;font-size:14px;line-height:1.35"><strong>L\'application Bella Bay</strong><br><span style="color:#d8b9c8">Boutique et Academy, toujours à jour.</span></div>' +
        '<button id="bb-app-install" style="background:linear-gradient(135deg,#ff4da6,#d4af37);color:#fff;border:none;border-radius:999px;padding:11px 16px;font-weight:bold;font-size:14px;cursor:pointer;flex:0 0 auto">📲 Télécharger</button>' +
        '<button id="bb-app-fermer" aria-label="Fermer" style="background:none;border:none;color:#b79aa7;font-size:18px;cursor:pointer;flex:0 0 auto;padding:4px">✕</button>';
      document.body.appendChild(barre);
      document.getElementById('bb-app-fermer').addEventListener('click', function () {
        localStorage.setItem('bb-app-refuse', '1');
        barre.remove();
      });
      document.getElementById('bb-app-install').addEventListener('click', function () {
        if (promptDiffere) {
          promptDiffere.prompt();
          promptDiffere.userChoice.then(function (choix) {
            if (choix.outcome === 'accepted') barre.remove();
            promptDiffere = null;
          });
        } else {
          window.location.href = '/application.html';
        }
      });
    }

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      promptDiffere = e;
      creerBouton();
    });
    /* iPhone/iPad : pas d'installation automatique, on montre le bouton
       qui mène aux instructions honnêtes. */
    if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', creerBouton);
      else creerBouton();
    }
    window.addEventListener('appinstalled', function () {
      var barre = document.getElementById('bb-app-btn');
      if (barre) barre.remove();
    });
  } catch (e) { /* ne jamais casser la boutique */ }
})();
