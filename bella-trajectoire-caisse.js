/* Bella Bay — Trajectoire unique guidée vers la caisse (2026-12-23)
   Une seule trajectoire : Entrée → Magasin → Produit → Panier → Caisse → Merci.
   Bella IA guide chaque étape, étapes toujours visibles. Aucun paiement
   déclenché par ce script : il guide vers le panier et le bouton PayPal
   existant (un seul jeu PayPal + carte). Réversible. */
(function () {
  'use strict';
  var STEPS = [
    { id: 'entree',  fr: 'Entrée',  en: 'Entry' },
    { id: 'magasin', fr: 'Magasin', en: 'Shop' },
    { id: 'produit', fr: 'Produit', en: 'Product' },
    { id: 'panier',  fr: 'Panier',  en: 'Cart' },
    { id: 'caisse',  fr: 'Caisse',  en: 'Checkout' },
    { id: 'merci',   fr: 'Merci',   en: 'Thank you' }
  ];
  function lang() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'en' || q === 'fr') return q;
      return (document.documentElement.lang || 'fr').slice(0, 2) === 'en' ? 'en' : 'fr';
    } catch (e) { return 'fr'; }
  }
  /* Étape selon la page seule (testable sans DOM). 1..6 */
  function stepForPath(path) {
    var p = (path || '/').toLowerCase();
    if (/merci|thank/.test(p)) return 6;
    if (/bb-nails-100-designs|\/produit\/|produit-/.test(p)) return 3;
    if (/centre-virtuel|onglerie|bijoux|vitrine-500|bb-nails\.html|academie|academy|livres|services/.test(p)) return 2;
    return 1; /* accueil, portes FR/EN, tout le reste = entrée */
  }
  function cartCount() {
    try {
      var raw = localStorage.getItem('bbCart');
      if (!raw) return 0;
      var items = JSON.parse(raw);
      if (!Array.isArray(items)) return 0;
      return items.reduce(function (n, it) { return n + (Number(it && it.qty) || 1); }, 0);
    } catch (e) { return 0; }
  }
  function visible(el) {
    if (!el) return false;
    var s = getComputedStyle(el);
    return s.display !== 'none' && s.visibility !== 'hidden' && el.offsetParent !== null || el.classList.contains('open') || el.classList.contains('active');
  }
  function currentStep() {
    var success = document.getElementById('bbCartSuccess');
    if (success && visible(success) && success.textContent.trim().length > 3) return 6;
    var drawer = document.getElementById('bbCartDrawer');
    if (drawer && (drawer.classList.contains('open') || drawer.classList.contains('active') ||
        (visible(drawer) && /panier|cart/i.test(drawer.textContent.slice(0, 200))))) {
      var pay = document.getElementById('bbPaypalButtons');
      return (pay && pay.children.length > 0 && cartCount() > 0) ? 5 : 4;
    }
    if (location.hash === '#panier' || location.hash === '#cart') return cartCount() > 0 ? 5 : 4;
    return stepForPath(location.pathname);
  }
  var GUIDE = {
    fr: [
      null,
      { msg: 'Bienvenue chez Bella Bay. Choisissez votre porte : la boutique, l’Academy ou le centre commercial. Je vous guide jusqu’à la caisse.',
        cta: 'Choisir ma porte', sub: 'Une seule trajectoire, sans vous perdre.' },
      { msg: 'Vous êtes dans le magasin. Choisissez un produit qui vous plaît, je vous amène ensuite au panier.',
        cta: 'Voir les produits', sub: 'Prix exacts affichés, taxes confirmées avant paiement.' },
      { msg: 'Beau choix. Ajoutez-le au panier, puis je vous guide vers la caisse PayPal.',
        cta: 'Ajouter au panier', sub: 'PayPal et cartes acceptées à la caisse.' },
      { msg: 'Votre panier est prêt. Vérifiez vos articles, puis passez à la caisse.',
        cta: 'Passer à la caisse', sub: 'Livraison : frais et délais confirmés avant paiement.' },
      { msg: 'Dernière étape : payez en sécurité avec PayPal ou votre carte, juste ci-dessous.',
        cta: 'Aller au bouton PayPal', sub: 'Un seul paiement, aucun frais caché.' },
      { msg: 'Merci de nous avoir choisis, à très bientôt. Votre commande est confirmée.',
        cta: 'Continuer mes achats', sub: 'Besoin d’aide ? WhatsApp 514-582-2856.' }
    ],
    en: [
      null,
      { msg: 'Welcome to Bella Bay. Choose your door: the boutique, the Academy or the shopping centre. I will guide you to checkout.',
        cta: 'Choose my door', sub: 'One single path, no getting lost.' },
      { msg: 'You are in the shop. Pick a product you love, then I will take you to your cart.',
        cta: 'See the products', sub: 'Exact prices shown, taxes $0.' },
      { msg: 'Lovely choice. Add it to your cart, then I will guide you to PayPal checkout.',
        cta: 'Add to cart', sub: 'PayPal and cards accepted at checkout.' },
      { msg: 'Your cart is ready. Check your items, then go to checkout.',
        cta: 'Go to checkout', sub: 'Delivery fees and timing confirmed per item before payment; no free or express promise without written confirmation.' },
      { msg: 'Last step: pay securely with PayPal or your card, right below.',
        cta: 'Go to the PayPal button', sub: 'One single payment, no hidden fees.' },
      { msg: 'Thank you for choosing us, see you very soon. Your order is confirmed.',
        cta: 'Continue shopping', sub: 'Need help? WhatsApp 514-582-2856.' }
    ]
  };
  function scrollToEl(el) { if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  function openCart() {
    var btn = document.querySelector('[data-bb-open-cart],#bbCartBtn,.bb-cart-btn,#bb-panier-reel');
    if (btn) { btn.click(); return true; }
    if (typeof window.bbOpenCart === 'function') { window.bbOpenCart(); return true; }
    location.href = '/index.html#panier'; return false;
  }
  function act(step) {
    if (step === 1) {
      var doors = document.getElementById('univers') || document.querySelector('a[href*="centre-virtuel"],a[href="#boutique"]');
      if (doors) { scrollToEl(doors); } else { location.href = '/entree-portes-fr-en.html'; }
    } else if (step === 2) {
      var prod = document.getElementById('boutique') || document.querySelector('[data-bb-add],a[href*="bb-nails-100-designs"],a[href*="livres"]');
      if (prod) { scrollToEl(prod); } else { location.href = '/index.html#boutique'; }
    } else if (step === 3) {
      var add = document.querySelector('[data-bb-add],button[id*="add" i],button[class*="add-cart" i]');
      if (add) { add.click(); setTimeout(openCart, 450); } else { openCart(); }
    } else if (step === 4 || step === 5) {
      var pay = document.getElementById('bbPaypalButtons');
      if (pay) { scrollToEl(pay); } else { openCart(); }
    } else if (step === 6) {
      location.href = '/centre-virtuel.html';
    }
  }
  function render() {
    if (!document.body) return;
    var L = lang(), step = currentStep();
    var bar = document.getElementById('bbTrajBar');
    if (!bar) {
      bar = document.createElement('nav');
      bar.id = 'bbTrajBar';
      bar.setAttribute('aria-label', L === 'en' ? 'Your path to checkout' : 'Votre trajectoire vers la caisse');
      document.body.insertBefore(bar, document.body.firstChild);
    }
    var lis = STEPS.map(function (s, i) {
      var n = i + 1, cls = n < step ? 'done' : (n === step ? 'now' : '');
      return '<li class="' + cls + '"' + (n === step ? ' aria-current="step"' : '') +
        '><span class="n">' + (n < step ? '✓' : n) + '</span><span class="lbl">' + s[L] + '</span></li>';
    }).join('');
    bar.innerHTML = '<div class="bb-traj-inner"><span class="bb-traj-title">Bella Bay</span>' +
      '<ol id="bbTrajSteps">' + lis + '</ol></div>';
    if (sessionStorage.getItem('bbTrajGuideOff') === '1') return;
    var g = GUIDE[L][step];
    var card = document.getElementById('bbTrajGuide');
    if (!card) {
      card = document.createElement('aside');
      card.id = 'bbTrajGuide';
      card.setAttribute('aria-live', 'polite');
      document.body.appendChild(card);
    }
    card.innerHTML = '<button type="button" class="close" aria-label="' +
      (L === 'en' ? 'Close the guide' : 'Fermer le guide') + '">×</button>' +
      '<div class="who">Bella IA · ' + (L === 'en' ? 'Step ' : 'Étape ') + step + '/6</div>' +
      '<p class="msg">' + g.msg + '</p>' +
      '<button type="button" class="cta">' + g.cta + '</button>' +
      '<div class="sub">' + g.sub + '</div>';
    card.querySelector('.cta').addEventListener('click', function () { act(step); });
    card.querySelector('.close').addEventListener('click', function () {
      sessionStorage.setItem('bbTrajGuideOff', '1'); card.remove();
    });
  }
  var last = 0;
  function tick() { var s = currentStep(); if (s !== last) { last = s; render(); } }
  function init() {
    render(); last = currentStep();
    setInterval(tick, 2500); /* perf: était 900 ms */
    window.addEventListener('hashchange', tick);
    document.addEventListener('click', function () { setTimeout(tick, 350); }, true);
  }
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }
  var api = { STEPS: STEPS, stepForPath: stepForPath, GUIDE: GUIDE };
  if (typeof window !== 'undefined') window.BBTraj = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();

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
      /* premium visible : le mot premium reste tel quel en français */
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
  toutNettoyer(); /* perf 2026-12-27 : un seul scan complet (script defer, DOM prêt), l'observateur ciblé ci-dessous couvre le dynamique. Avant : 3 scans récursifs complets. */
  try {
    var obs = new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        if (m.type === 'characterData') nettoyerNoeud(m.target);
        m.addedNodes && m.addedNodes.forEach(nettoyerNoeud);
      });
    });
    var demarrer = function () { if (document.body) obs.observe(document.body, {childList:true, subtree:true, characterData:true}); };
    if (document.body) demarrer(); else document.addEventListener('DOMContentLoaded', demarrer);
  } catch (e) {}
})();

/* Bella Bay — Correctif lisibilité 2026-12-25 (additif, réversible).
   Mesure le fond réel et corrige le contraste AA seulement là où il
   échoue. N'exclut jamais un prix ni un bouton d'achat ; ne touche
   ni #bbCartDrawer ni #bbPaypalButtons. */
(function () {
  'use strict';
  if (window.__bbFixLisibilite20261225) return;
  window.__bbFixLisibilite20261225 = true;
  var BORDEAUX = '#6d0f38', CREME = '#fdf3e3', BLANC = '#fffafa';
  var EXCLUS = '#bbCartDrawer,#bbPaypalButtons,iframe,script,style,svg,[data-bb-no-fix]';

  function parseRgb(s) {
    var m = /rgba?\(([^)]+)\)/.exec(s || '');
    if (!m) return null;
    var p = m[1].split(',').map(function (x) { return parseFloat(x); });
    return { r: p[0], g: p[1], b: p[2], a: (p.length > 3 ? p[3] : 1) };
  }
  function lum(c) {
    function f(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  }
  function ratio(c1, c2) {
    var l1 = lum(c1), l2 = lum(c2);
    if (l1 < l2) { var t = l1; l1 = l2; l2 = t; }
    return (l1 + 0.05) / (l2 + 0.05);
  }
  /* Fond effectif : couleur pleine, dégradé (toutes ses couleurs),
     image (inmesurable), en remontant les ancêtres. */
  function fond(el) {
    var n = el;
    while (n && n.nodeType === 1) {
      var s = getComputedStyle(n);
      var img = s.backgroundImage || 'none';
      if (img !== 'none') {
        if (/gradient/.test(img)) {
          var cols = [], m, re = /rgba?\([^)]+\)/g;
          while ((m = re.exec(img))) { var c = parseRgb(m[0]); if (c && c.a > 0.5) cols.push(c); }
          if (cols.length) return { type: 'degrade', cols: cols, hote: n };
        }
        return { type: 'image', hote: n };
      }
      var c = parseRgb(s.backgroundColor);
      if (c && c.a >= 0.85) return { type: 'plein', cols: [c], hote: n };
      n = n.parentElement;
    }
    return { type: 'plein', cols: [{ r: 255, g: 255, b: 255, a: 1 }], hote: document.body };
  }
  function texteDirect(el) {
    for (var i = 0; i < el.childNodes.length; i++) {
      var n = el.childNodes[i];
      if (n.nodeType === 3 && n.nodeValue.trim().length > 1) return true;
    }
    return false;
  }
  function corriger(el) {
    if (!texteDirect(el) || el.closest(EXCLUS)) return;
    var s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden') return;
    var fg = parseRgb(s.color);
    if (!fg) return;
    var taille = parseFloat(s.fontSize) || 16;
    var gras = parseInt(s.fontWeight, 10) >= 700 || s.fontWeight === 'bold';
    var seuil = (taille >= 24 || (taille >= 18.66 && gras)) ? 3 : 4.5;
    var f = fond(el);
    if (f.type === 'image') {
      /* Texte foncé ou doré pâle sur photo : fond plein noir derrière.
         Texte déjà blanc/crème : on ne touche à rien. */
      if (lum(fg) < 0.45) {
        el.classList.add('bb-fix-sur-image');
        el.style.setProperty('color', BLANC, 'important');
      }
      return;
    }
    var pire = Infinity;
    f.cols.forEach(function (c) { pire = Math.min(pire, ratio(fg, c)); });
    if (pire >= seuil) return;
    var fondSombre = lum(f.cols[0]) < 0.18;
    if (fondSombre && f.hote && /^(SECTION|DIV|FOOTER|HEADER|NAV|ASIDE|ARTICLE)$/.test(f.hote.tagName)) {
      f.hote.classList.add('bb-fix-dark');
    }
    if (f.type === 'degrade' && f.hote === el) {
      /* Bouton dégradé illisible : fond plein bordeaux, texte crème. */
      el.style.setProperty('background', BORDEAUX, 'important');
      el.style.setProperty('color', BLANC, 'important');
    } else {
      el.style.setProperty('color', fondSombre ? CREME : BORDEAUX, 'important');
      if (el.tagName === 'A') el.style.setProperty('text-decoration', 'underline', 'important');
    }
  }
  /* Guide au-dessus des boutons fixes réels (24/24 + panier), jamais dessus. */
  function placerGuide() {
    var bas = 24;
    ['#bb-ia24-btn', '#bbCartBtn', '.bb-cart-btn', '#bb-panier-reel', '[data-bb-open-cart]']
      .forEach(function (sel) {
        document.querySelectorAll(sel).forEach(function (el) {
          var s = getComputedStyle(el);
          if (s.position !== 'fixed' || s.display === 'none') return;
          var r = el.getBoundingClientRect();
          if (r.height > 0 && r.bottom > window.innerHeight * 0.5) {
            bas = Math.max(bas, window.innerHeight - r.top + 12);
          }
        });
      });
    document.documentElement.style.setProperty(
      '--bb-guide-bas', 'calc(' + Math.round(bas) + 'px + env(safe-area-inset-bottom))');
  }
  var minuteur = null;
  var passes = 0;
  /* Perf 2026-12-27 (suite) : meme passe bornee, mais en tranches de
     150 elements entre lesquelles le navigateur respire, au lieu d'un
     seul bloc synchrone de 2500 getComputedStyle. Meme correction. */
  var passeEnCours = false;
  function passe() {
    if (passeEnCours) return;
    passes++;
    passeEnCours = true;
    var els;
    try {
      els = document.querySelectorAll(
        'h1,h2,h3,h4,h5,h6,p,li,a,span,strong,em,small,td,th,label,button,.price,.bbp-eyebrow');
    } catch (e) { passeEnCours = false; return; }
    var total = Math.min(els.length, 2500), i = 0;
    (function tranche() {
      try {
        var fin = Math.min(i + 150, total);
        for (; i < fin; i++) corriger(els[i]);
        if (i < total) { setTimeout(tranche, 0); return; }
        placerGuide();
      } catch (e) { /* jamais bloquer la page ni la caisse */ }
      passeEnCours = false;
    })();
  }
  /* Perf 2026-12-27 : avant, un MutationObserver permanent sur tout le
     document relançait passe() (jusqu'à 2500 éléments, getComputedStyle
     + remontée des ancêtres + écritures de style = reflows forcés) à
     chaque mutation des autres scripts. Le fil principal ne se libérait
     jamais et la page restait illisible en navigateur frais.
     Même correction de contraste, bornée : passe au chargement, une
     passe après load, observateur débranché ensuite. Le redimensionnement
     relance une passe débouncée (action utilisatrice seulement). */
  function planifier() {
    if (passes >= 3) return;
    clearTimeout(minuteur);
    minuteur = setTimeout(passe, 600);
  }
  /* Lisibilite 2026-12-27 : premiere passe en inactivite (max 2 s), lecture d'abord, meme correction. */
  function passeIdle(){ if(window.requestIdleCallback) requestIdleCallback(passe,{timeout:2000}); else setTimeout(passe,800); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', passeIdle);
  else passeIdle();
  window.addEventListener('load', planifier);
  var minuteurResize = null;
  window.addEventListener('resize', function () {
    clearTimeout(minuteurResize);
    minuteurResize = setTimeout(passe, 600);
  });
  try {
    var obsLisibilite = new MutationObserver(function () {
      if (passes >= 2) { obsLisibilite.disconnect(); return; }
      planifier();
    });
    obsLisibilite.observe(document.documentElement,
      { childList: true, subtree: true });
    setTimeout(function () { obsLisibilite.disconnect(); }, 12000);
  } catch (e) {}
})();

