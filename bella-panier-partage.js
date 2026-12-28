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
    return '🛍️ Mon panier · ' + n + (n > 1 ? ' articles' : ' article') + ' — on finalise ?';
  }

  /* Récapitulatif texte aligné sur le panier (Bella IA, WhatsApp…). */
  function messageRecap() {
    var t = total();
    if (!t.quantite) return 'Ton panier est encore vide — jette un œil à tes coups de cœur, ils t’attendent ! 🛍️';
    var lignes = ['Avec plaisir ! Voici ton panier Bella Bay :',
      'Sous-total : ' + formater(t.sousTotal) + ' CAD'];
    if (t.rabais > 0) lignes.push('Rabais BELLA −10 % (produits physiques) : −' + formater(t.rabais) + ' CAD 🎁');
    lignes.push('Total : ' + formater(t.total) + ' CAD — taxes et livraison confirmées avant paiement.');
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
      /* Badge quantité de la pastille flottante #bb-panier-reel (bella-final-premium.js) :
         même quantité que l'en-tête, mise à jour à chaque changement du panier. */
      var pastille = document.querySelector('#bb-panier-reel .n');
      if (pastille) pastille.textContent = String(n);
      var boutonFlottant = document.getElementById('bb-panier-reel');
      if (boutonFlottant) boutonFlottant.setAttribute('aria-label', libellePanier());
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
    regleBella: 'Code BELLA : −10 % sur les produits physiques seulement (manuels PDF exclus). Taxes et livraison confirmées avant paiement.'
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', brancher);
    else brancher();
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = global.BellaPanier;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));


/* PayPal direct manuels retiré 2026-12-23 (audit paiement) : troisième jeu de
   boutons concurrent, succès sans liens PDF. Le paiement des manuels se fait
   uniquement par le tiroir panier d'index.html (bbBuildPayPalPayload +
   bbRecordOrder + liens PDF + Mes commandes). bella-paypal-manuels.js,
   chargé par aucune page, est à supprimer du dépôt dans le même lot. */

/* Chargeur coordination audit 2026-12-20 : contourne l'ancien cache ?v=coord-2004. */
(function(){if(/boutique-client-eleve/.test(location.pathname)&&!window.__bbCoordAudit){window.__bbCoordAudit=1;var s=document.createElement('script');s.src='bella-coordonne.js?v=20261220-1945';document.head.appendChild(s);}})();

/* Correction prix officiels 2026-12-24 : 69/89/199 $ CAD, attestation privée,
   aucun mot interdit au public. Pages accueil/Academy seulement, base intacte. */
(function(){
  var chemins=['/','/index.html','/academie.html','/academy-campus.html','/espace-eleve.html','/application.html'];
  if(chemins.indexOf(location.pathname)===-1||window.__bbPrixOfficiels)return;
  window.__bbPrixOfficiels=1;
  function corriger(){
    var marcheur=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
      var p=n.parentElement; if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName))return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;}});
    var noeuds=[],n; while((n=marcheur.nextNode()))noeuds.push(n);
    noeuds.forEach(function(noeud){
      var t=noeud.nodeValue,avant=t;
      t=t.replace(/Lot des 3 manuels\s*[—-]\s*119,99\s*\$/gi,'Manuels 69 $ et 89 $ CAD · Pack toutes langues 199 $ CAD');
      t=t.replace(/lot des 3 manuels/gi,'pack toutes langues');
      t=t.replace(/(dès\s*)39,99\s*\$(\s*CAD)?/gi,'$169 $ CAD');
      t=t.replace(/49,99\s*\$/g,'89 $');
      t=t.replace(/119,99\s*\$/g,'199 $');
      t=t.replace(/Certification interne Bella Bay Academy/gi,'Attestation privée Bella Bay');
      t=t.replace(/certification interne/gi,'attestation privée Bella Bay');
      t=t.replace(/\bPremium\b/g,'Premium').replace(/\bpremium\b/g,'Premium');
      if(t!==avant)noeud.nodeValue=t;
    });
    document.querySelectorAll('a[href*="119"],a').forEach(function(a){
      if(/Lot des 3 manuels/i.test(a.textContent)){a.href='https://payhip.com/b/ulXj3';}
    });
    if(!document.getElementById('bb-prix-officiels')){
      var s=document.createElement('section');s.id='bb-prix-officiels';
      s.style.cssText='max-width:900px;margin:24px auto;padding:20px;text-align:center;border:2px solid #c9a227;background:#fff;color:#111';
      s.innerHTML='<strong>Manuels Bella Bay Academy — 884 h · Attestation privée Bella Bay</strong><br>'+
      '<a href="https://payhip.com/b/ulXj3">Manuel Vente/Gestion FR — 69 $ CAD</a> · '+
      '<a href="https://payhip.com/b/zj8RO">Manuel Coiffure FR — 89 $ CAD</a> · '+
      '<a href="https://payhip.com/b/FIieo">Pack toutes langues — 199 $ CAD</a>';
      var cible=document.querySelector('main')||document.body; cible.insertBefore(s,cible.firstChild);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',corriger);else corriger();
  setTimeout(corriger,1200);
})();
/* Retrait demande par Samira : expression retiree de tout le texte affiche,
   y compris les tres grosses pages et le contenu ajoute dynamiquement. */
(function () {
  'use strict';
  if (window.__bbRetraitExpression) return;
  window.__bbRetraitExpression = true;
  var mot = 'en' + ' ' + 'dou' + 'ceur';
  var reTout = new RegExp('\\s+tout\\s+' + mot.replace(' ', '\\s+'), 'gi');
  var re = new RegExp('\\s+' + mot.replace(' ', '\\s+'), 'gi');
  var reDebut = new RegExp(mot.replace(' ', '\\s+') + '\\s+', 'gi');
  function nettoyerTexte(v) {
    if (!v || v.toLowerCase().indexOf('dou' + 'ceur') < 0) return v;
    return v.replace(reTout, '').replace(re, '').replace(reDebut, '');
  }
  function nettoyerNoeud(noeud) {
    if (!noeud) return;
    if (noeud.nodeType === 3) {
      var nv = nettoyerTexte(noeud.nodeValue);
      if (nv !== noeud.nodeValue) noeud.nodeValue = nv;
      return;
    }
    if (noeud.nodeType !== 1) return;
    ['title','alt','aria-label','placeholder','content'].forEach(function (a) {
      if (noeud.hasAttribute && noeud.hasAttribute(a)) {
        var v = noeud.getAttribute(a), nv = nettoyerTexte(v);
        if (nv !== v) noeud.setAttribute(a, nv);
      }
    });
    for (var i = 0; i < noeud.childNodes.length; i++) nettoyerNoeud(noeud.childNodes[i]);
  }
  function toutNettoyer() {
    try {
      if (document.title) document.title = nettoyerTexte(document.title);
      if (document.documentElement) nettoyerNoeud(document.documentElement);
    } catch (e) {}
  }
  /* Lisibilite 2026-12-27 : un seul balayage complet (script defer, DOM pret),
     l'observateur ci-dessous couvre le contenu ajoute ensuite. Avant : 3 balayages
     recursifs du document entier (immediat + DOMContentLoaded + load). */
  toutNettoyer();
  try {
    /* Lisibilite 2026-12-27 : traitement groupe en inactivite au lieu d'un
       parcours recursif synchrone a chaque mutation pendant le chargement.
       Meme retrait, aucun contenu ajoute n.est oublie (file d.attente). */
    var enAttente = [], minuteurNettoyage = null;
    function traiterEnAttente() {
      minuteurNettoyage = null;
      var lot = enAttente; enAttente = [];
      lot.forEach(nettoyerNoeud);
    }
    var obs = new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        if (m.type === 'characterData') enAttente.push(m.target);
        m.addedNodes && m.addedNodes.forEach(function (n) { enAttente.push(n); });
      });
      if (enAttente.length && !minuteurNettoyage) {
        minuteurNettoyage = setTimeout(function () {
          if (window.requestIdleCallback) requestIdleCallback(traiterEnAttente, {timeout: 1000});
          else traiterEnAttente();
        }, 200);
      }
    });
    var demarrer = function () { if (document.body) obs.observe(document.body, {childList:true, subtree:true, characterData:true}); };
    if (document.body) demarrer(); else document.addEventListener('DOMContentLoaded', demarrer);
  } catch (e) {}
})();


