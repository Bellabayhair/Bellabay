/* ============================================================================
   bella-panier-partage.js — Panier partagé Bella Bay (2026-12-16)
   Un seul compteur, un seul calcul, partout : boutique, Academy, Bella IA.

   RÈGLE UNIQUE DU CODE BELLA (la même partout, écrite une seule fois) :
     code BELLA actif  →  rabais = 10 % du sous-total des produits
     PHYSIQUES seulement. Les manuels PDF (digital: true) sont exclus.
     Sans le code : aucun rabais. Taxes facturées : 0. Livraison : 0 $.

   Ce module est ADDITIF et défensif : il ne remplace ni addToCart, ni
   cartTotal, ni le paiement. Il lit le panier partagé localStorage
   « bbCart » et le code « bbPromo », met à jour tous les compteurs de la
   page en direct, et expose window.BellaPanier.total() pour que Bella IA,
   le récapitulatif et les messages WhatsApp annoncent EXACTEMENT le même
   total que le panier. Aucune dépendance, aucun coût, aucune donnée envoyée.

   Compteurs reconnus (au choix, tous mis à jour) :
     <span id="bbCartCount">0</span>
     <span data-bb-cart-count>0</span>   (ou class="bb-cart-count")
     tout lien/bouton/span affichant « Panier · 0 » / « Panier (0) »
   ============================================================================ */
(function (global) {
  'use strict';
  if (global.BellaPanier && global.BellaPanier.__partage) return;

  var CLE_PANIER = 'bbCart';
  var CLE_PROMO = 'bbPromo';
  var CODE = 'BELLA';
  var TAUX = 0.10;

  function arrondi(n) { return Math.round(Number(n) * 100) / 100; }

  function lireStockage(cle) {
    try {
      if (typeof localStorage !== 'undefined') return localStorage.getItem(cle);
    } catch (e) { /* stockage bloqué : on continue sans lui */ }
    return null;
  }

  /* Lignes du panier partagé : globale bbCart si présente, sinon localStorage. */
  function lignesPanier() {
    try {
      if (typeof global.bbCart !== 'undefined' && Array.isArray(global.bbCart)) return global.bbCart;
    } catch (e) { /* on retombe sur le stockage */ }
    try {
      var brut = lireStockage(CLE_PANIER);
      var lignes = brut ? JSON.parse(brut) : [];
      return Array.isArray(lignes) ? lignes : [];
    } catch (e) { return []; }
  }

  /* Code promo actif : globale bbPromo ou localStorage (les deux, toujours). */
  function codePromo() {
    var code = '';
    try {
      if (typeof global.bbPromo !== 'undefined' && global.bbPromo) code = String(global.bbPromo);
    } catch (e) { /* repli stockage ci-dessous */ }
    if (!code) code = lireStockage(CLE_PROMO) || '';
    return String(code).trim().toUpperCase();
  }

  function quantiteLigne(l) {
    var q = parseInt(l && l.qty, 10);
    return (isFinite(q) && q > 0) ? q : 1;
  }

  function produitDe(l) {
    if (!l) return null;
    if (l.product && typeof l.product === 'object') return l.product;
    try {
      if (typeof global.bbFindProduct === 'function' && l.id) return global.bbFindProduct(l.id);
    } catch (e) { /* catalogue absent : repli ci-dessous */ }
    try {
      var cat = global.bbProducts;
      if (Array.isArray(cat) && l.id) {
        for (var i = 0; i < cat.length; i++) if (cat[i] && cat[i].id === l.id) return cat[i];
      }
    } catch (e) { /* idem */ }
    try { var reg=JSON.parse(lireStockage('bbCustomProductsV1')||'{}'); if(l.id&&reg[l.id])return reg[l.id]; } catch(e) {}
    return null;
  }

  function prixLigne(l, p) {
    var candidats = [l && l.priceCAD, l && l.prix, p && p.priceCAD, p && p.price];
    for (var i = 0; i < candidats.length; i++) {
      if (typeof candidats[i] === 'number' && isFinite(candidats[i])) return candidats[i];
    }
    return null;
  }

  function estNumerique(l, p) {
    if (l && typeof l.digital !== 'undefined') return !!l.digital;
    return !!(p && p.digital);
  }

  /* ------------------------------------------------------------------------
     BellaPanier.total([lignes], [promo])
       Sans argument : lit bbCart + bbPromo (le vrai panier de la cliente).
       Avec lignes  : calcule sur ces lignes {id?, qty, priceCAD?, digital?}
                      (produit résolu via le catalogue si le prix manque).
       promo        : 'BELLA' pour forcer le code, '' pour le retirer,
                      omis = code réellement actif dans le panier.
     Retourne toujours le même objet, montants arrondis au centime :
       { quantite, sousTotal, sousTotalPhysique, sousTotalNumerique,
         rabais, total, taxes: 0, livraison: 0, promoBella, lignesInconnues }
     ------------------------------------------------------------------------ */
  function total(lignes, promo) {
    var liste = Array.isArray(lignes) ? lignes : lignesPanier();
    var code = (promo == null) ? codePromo() : String(promo).trim().toUpperCase();
    var promoBella = (code === CODE);
    var quantite = 0, physique = 0, numerique = 0, inconnues = 0;
    liste.forEach(function (l) {
      var q = quantiteLigne(l);
      quantite += q;
      var p = produitDe(l);
      var prix = prixLigne(l, p);
      if (prix == null) { inconnues++; return; }
      if (estNumerique(l, p)) numerique += prix * q;
      else physique += prix * q;
    });
    var sousTotal = arrondi(physique + numerique);
    var rabais = promoBella ? arrondi(physique * TAUX) : 0;
    return {
      quantite: quantite,
      sousTotal: sousTotal,
      sousTotalPhysique: arrondi(physique),
      sousTotalNumerique: arrondi(numerique),
      rabais: rabais,
      total: arrondi(sousTotal - rabais),
      taxes: 0,
      livraison: 0,
      promoBella: promoBella,
      lignesInconnues: inconnues
    };
  }

  function quantite() {
    return lignesPanier().reduce(function (s, l) { return s + quantiteLigne(l); }, 0);
  }

  /* Format monétaire CAD en français du Canada : « 31,49 $ ». */
  function formater(n) {
    var v = Number(n) || 0;
    try {
      return new Intl.NumberFormat('fr-CA', { style: 'currency', currency: 'CAD' }).format(v);
    } catch (e) {
      return v.toFixed(2).replace('.', ',') + ' $';
    }
  }

  /* Libellé chaleureux et vendeur, sans jamais promettre un rabais absent. */
  function libellePanier() {
    var n = quantite();
    if (!n) return '🛍️ Mon panier · 0 — tes coups de cœur t’attendent !';
    return '🛍️ Mon panier · ' + n + (n > 1 ? ' articles' : ' article') + ' — on finalise en douceur ?';
  }

  /* Récapitulatif texte aligné sur le panier (Bella IA, WhatsApp…). */
  function messageRecap() {
    var t = total();
    if (!t.quantite) return 'Ton panier est encore vide — jette un œil à tes coups de cœur, ils t’attendent ! 🛍️';
    var lignes = ['Avec plaisir ! Voici ton panier Bella Bay :',
      'Sous-total : ' + formater(t.sousTotal) + ' CAD'];
    if (t.rabais > 0) lignes.push('Rabais BELLA −10 % (produits physiques) : −' + formater(t.rabais) + ' CAD 🎁');
    lignes.push('Total : ' + formater(t.total) + ' CAD — taxes 0 $, livraison 0 $.');
    lignes.push('On finalise ensemble ? Ton total ici est exactement celui de ton panier. 💖');
    return lignes.join('\n');
  }

  /* ---------------- Compteur universel, mise à jour en direct ------------ */
  var derniereSignature = null;

  function majCompteurs() {
    if (typeof document === 'undefined') return quantite();
    var n = quantite();
    var signature = n + '|' + codePromo();
    /* L'intervalle léger repasse souvent : ne toucher au DOM que si ça change,
       sauf premier passage (la page peut afficher un « 0 » périmé). */
    var premier = (derniereSignature === null);
    if (!premier && signature === derniereSignature) return n;
    derniereSignature = signature;
    try {
      var cibles = document.querySelectorAll('#bbCartCount, [data-bb-cart-count], .bb-cart-count');
      Array.prototype.forEach.call(cibles, function (el) { el.textContent = String(n); });
      /* Compteurs « Panier · 0 » écrits en texte dans l'en-tête (Academy…) :
         on ne remplace que le nombre, le reste du libellé est conservé. */
      var zones = document.querySelectorAll('a, button, span');
      Array.prototype.forEach.call(zones, function (el) {
        if (el.children && el.children.length) return;
        var txt = el.textContent || '';
        var m = txt.match(/^(.*\bPanier\s*[·•\-:(]\s*)\d+(\s*\)?\s*)$/i);
        if (m) el.textContent = m[1] + n + m[2];
      });
      /* Accessibilité + ton chaleureux sur le lien du compteur, si présent. */
      var liens = document.querySelectorAll('a[href*="#panier"], a[href*="panier.html"]');
      Array.prototype.forEach.call(liens, function (a) {
        if (/panier/i.test(a.textContent || '')) a.setAttribute('aria-label', libellePanier());
      });
    } catch (e) { /* un compteur absent ne doit jamais casser la page */ }
    return n;
  }


  /* ---------- Ajout Academy / trousses au panier boutique partagé ----------
     Même panier bbCart que la boutique. Aucun courriel ni PayPal direct :
     la cliente peut ajouter plusieurs articles, continuer ses achats, puis
     ouvrir le panier boutique. Prix non confirmé = demande dans le panier,
     jamais facturée 0 $ : la caisse est bloquée jusqu'à confirmation. */
  function slug(s){return String(s||'article').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,80)||'article';}
  function lireJSON(cle,defaut){try{var v=JSON.parse(lireStockage(cle)||'null');return v==null?defaut:v;}catch(e){return defaut;}}
  function ecrireJSON(cle,v){try{localStorage.setItem(cle,JSON.stringify(v));return true;}catch(e){return false;}}
  function ajouter(article){
    article=article||{};
    var titre=String(article.title||article.name||'Article Bella Bay Academy').trim();
    var prix=Number(String(article.priceCAD==null?(article.price==null?0:article.price):article.priceCAD).replace(',','.'));
    if(!isFinite(prix)||prix<0)prix=0;
    var confirme=article.confirmed!==false && article.confirmed!=='0' && prix>0;
    var id=String(article.id||('bb-academy-'+slug(titre)));
    var registre=lireJSON('bbCustomProductsV1',{});
    if(!registre||typeof registre!=='object'||Array.isArray(registre))registre={};
    registre[id]={id:id,title:confirme?titre:(titre+' — prix confirmé avant paiement'),priceCAD:confirme?prix:0,brand:'Bella Bay Academy',img:article.img||'logo-bb.png',digital:!!article.digital,contactOnly:!confirme,academyRequest:!confirme};
    ecrireJSON('bbCustomProductsV1',registre);
    var panier=lireJSON(CLE_PANIER,[]); if(!Array.isArray(panier))panier=[];
    var ligne=null; panier.forEach(function(l){if(l&&l.id===id)ligne=l;});
    if(ligne)ligne.qty=quantiteLigne(ligne)+1; else panier.push({id:id,qty:1});
    ecrireJSON(CLE_PANIER,panier);
    try{if(Array.isArray(global.bbCart)){global.bbCart.length=0;panier.forEach(function(l){global.bbCart.push(l);});}}catch(e){}
    derniereSignature=null; majCompteurs(); gardeCaisse(); montrerAjout(titre,confirme);
    return {id:id,quantite:quantite(),confirme:confirme,panier:panier};
  }
  function montrerAjout(titre,confirme){
    if(typeof document==='undefined'||!document.body)return;
    var ancien=document.getElementById('bb-panier-ajout'); if(ancien)ancien.remove();
    var boite=document.createElement('div'); boite.id='bb-panier-ajout'; boite.setAttribute('role','status');
    boite.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:100000;background:#171014;color:#fdf2f5;border:1px solid #c9a45c;border-radius:16px;padding:14px 16px;font:600 14px Montserrat,Arial,sans-serif;box-shadow:0 16px 40px rgba(0,0,0,.35);max-width:min(94vw,560px);text-align:center';
    var texte=document.createElement('div');
    texte.textContent='🛍️ '+titre+' ajouté au panier boutique'+(confirme?'':' — prix confirmé avant paiement')+'. Tu peux continuer tes achats.';
    var actions=document.createElement('div'); actions.style.cssText='display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px';
    var continuer=document.createElement('button'); continuer.type='button'; continuer.textContent='Continuer mes achats';
    continuer.style.cssText='border:1px solid #c9a45c;background:transparent;color:#fdf2f5;border-radius:999px;padding:9px 14px;font-weight:700;cursor:pointer';
    continuer.onclick=function(){boite.remove();};
    var voir=document.createElement('a'); voir.textContent='Voir mon panier boutique';
    voir.href=(/(^|\/)index\.html$/.test(location.pathname)||location.pathname==='/')?'#panier':'index.html#panier';
    voir.style.cssText='background:#c9a45c;color:#171014;border-radius:999px;padding:9px 14px;font-weight:800;text-decoration:none';
    actions.appendChild(continuer); actions.appendChild(voir); boite.appendChild(texte); boite.appendChild(actions); document.body.appendChild(boite);
  }
  function gardeCaisse(){
    if(typeof document==='undefined')return false;
    var registre=lireJSON('bbCustomProductsV1',{});
    var demande=lignesPanier().some(function(l){var p=registre&&registre[l.id];return !!(p&&p.academyRequest);});
    var boutons=document.getElementById('bbPaypalButtons');
    var note=document.getElementById('bb-panier-demande-note');
    if(boutons)boutons.style.display=demande?'none':'';
    if(demande&&boutons&&!note){
      note=document.createElement('p'); note.id='bb-panier-demande-note';
      note.textContent='💎 Une trousse de ton panier attend la confirmation de son prix avant paiement. Garde-la dans ton panier, continue tes achats, et on te confirme le total exact avant de payer.';
      note.style.cssText='background:#fff8e6;border:1px solid #c9a45c;border-radius:12px;padding:12px;color:#5b2333;font:600 14px Montserrat,Arial,sans-serif';
      boutons.parentNode.insertBefore(note,boutons);
    } else if(!demande&&note){note.remove();}
    return demande;
  }
  function brancherAjouts(){
    if(typeof document==='undefined')return;
    document.addEventListener('click',function(e){
      var el=e.target&&e.target.closest?e.target.closest('.bb-add-cart,[data-bb-add]'):null;
      if(!el)return;
      e.preventDefault(); e.stopPropagation(); if(e.stopImmediatePropagation)e.stopImmediatePropagation();
      var d=el.dataset||{};
      ajouter({id:d.bbId||d.id||'',title:d.bbTitle||d.name||el.textContent.trim(),price:d.bbPrice||d.price||0,confirmed:d.bbConfirmed||d.confirmed,img:d.bbImg||'',digital:d.bbDigital==='1'||d.digital==='1'});
    },true);
  }

  function brancher() {
    majCompteurs(); brancherAjouts(); gardeCaisse();
    try { global.addEventListener('storage', function (e) {
      if (!e || e.key === CLE_PANIER || e.key === CLE_PROMO || e.key === null) {
        derniereSignature = null; majCompteurs();
      }
    }); } catch (e) {}
    try { global.addEventListener('pageshow', function () { derniereSignature = null; majCompteurs(); }); } catch (e) {}
    try { global.addEventListener('focus', majCompteurs); } catch (e) {}
    try {
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', function () {
          if (!document.hidden) majCompteurs();
        });
      }
    } catch (e) {}
    /* Même onglet : localStorage n'émet pas « storage » chez l'émetteur.
       Un intervalle léger (1,5 s, lecture seule, DOM touché si changement)
       garde le compteur juste après un ajout boutique, sans backend. */
    try { setInterval(function(){majCompteurs();gardeCaisse();}, 1500); } catch (e) {}
  }

  global.BellaPanier = {
    __partage: true,
    total: total,
    quantite: quantite,
    formater: formater,
    libellePanier: libellePanier,
    messageRecap: messageRecap,
    majCompteurs: majCompteurs,
    ajouter: ajouter,
    gardeCaisse: gardeCaisse,
    codePromo: codePromo,
    lignes: lignesPanier,
    regleBella: 'Code BELLA : −10 % sur les produits physiques seulement (manuels PDF exclus). Taxes 0 $, livraison 0 $.'
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', brancher);
    else brancher();
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = global.BellaPanier;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));


/* ============================================================================
   PayPal direct — manuels Academy (2026-12-20, ajout seulement, rien retiré)
   Panier de manuels seuls (prix confirmé) : boutons PayPal directs dans le
   tiroir Academy, même compte PayPal que la boutique, sans passer par le
   courriel. Le bouton « Envoyer mon panier » reste en place. Formations,
   trousses à prix non confirmé et paniers mixtes : aucun bouton ajouté.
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
    var cart = lire('bbCart', []);
    if (!Array.isArray(cart) || !cart.length) return null;
    var registre = lire('bbCustomProductsV1', {});
    var lignes = [];
    for (var i = 0; i < cart.length; i++) {
      var l = cart[i] || {};
      var p = (l.product && typeof l.product === 'object') ? l.product : registre[l.id];
      if (!p || p.academyRequest || p.confirmed === false || p.confirmed === '0') return null;
      var titre = String(p.title || p.name || '');
      var canon = idCanonique(l.id, titre);
      var prix = Number(p.priceCAD != null ? p.priceCAD : p.price);
      if (!canon || !(prix > 0)) return null;
      lignes.push({ id: canon, titre: titre || canon, prix: Math.round(prix * 100) / 100,
        qty: Math.max(1, parseInt(l.qty, 10) || 1) });
    }
    return lignes;
  }
  function total(lignes) {
    return Math.round(lignes.reduce(function (s, l) { return s + l.prix * l.qty; }, 0) * 100) / 100;
  }
  function boutonCourriel() {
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
            try { localStorage.setItem('bbCart', '[]'); } catch (e) {}
            if (Array.isArray(window.bbCart)) window.bbCart.length = 0;
            if (window.BellaPanier && window.BellaPanier.majCompteurs) window.BellaPanier.majCompteurs();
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

/* Chargeur coordination audit 2026-12-20 : contourne l'ancien cache ?v=coord-2004. */
(function(){if(/boutique-client-eleve/.test(location.pathname)&&!window.__bbCoordAudit){window.__bbCoordAudit=1;var s=document.createElement('script');s.src='bella-coordonne.js?v=20261220-1945';document.head.appendChild(s);}})();
