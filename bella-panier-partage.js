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

  function brancher() {
    majCompteurs();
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
    try { setInterval(majCompteurs, 1500); } catch (e) {}
  }

  global.BellaPanier = {
    __partage: true,
    total: total,
    quantite: quantite,
    formater: formater,
    libellePanier: libellePanier,
    messageRecap: messageRecap,
    majCompteurs: majCompteurs,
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
