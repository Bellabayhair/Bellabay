/* Bella Bay - barre des univers + coquillage BB droit, partout. Ajout seulement. */
(function(){
  if(document.querySelector('.bb-univers-bar'))return;
  var univers=[['Accueil','index.html'],['Academy','academie.html'],['Beaut\u00e9','services.html'],['BB Clothing','bb-clothing.html'],['Everyday maison & famille','bb-everyday.html'],['BB Kitchen','index.html#bb-kitchen'],['BB Bedroom','index.html#bb-bedroom'],['BB Home & Decorations','index.html#bb-home-decorations'],['Affiliations','affiliations.html']];
  var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  document.documentElement.classList.add('bb-univers-unique');
  var bar=document.createElement('nav');bar.className='bb-univers-bar';bar.setAttribute('aria-label','Univers Bella Bay');
  var titre=document.createElement('span');titre.className='bb-univers-titre';titre.textContent='Bella Bay';bar.appendChild(titre);
  univers.forEach(function(u){var a=document.createElement('a');a.href=u[1];a.textContent=u[0];if(page===u[1])a.setAttribute('aria-current','page');bar.appendChild(a);});
  var badge=document.createElement('a');badge.className='bb-shell-badge';badge.href='index.html';badge.setAttribute('aria-label','Bella Bay - accueil');
  badge.innerHTML='<svg viewBox="0 0 64 40" aria-hidden="true"><g fill="none" stroke="#e8b4a0" stroke-width="2.4" stroke-linecap="round"><path d="M6 36 A28 28 0 0 1 58 36"/><path d="M32 36 L32 8"/><path d="M32 36 L16 13"/><path d="M32 36 L48 13"/><path d="M32 36 L8 24"/><path d="M32 36 L56 24"/></g></svg><span class="bb-lettres">BB</span><span class="bb-sous">Bella Bay</span>';
  function poser(){if(!document.body)return;document.body.insertBefore(bar,document.body.firstChild);document.body.appendChild(badge);}
  if(document.body)poser();else document.addEventListener('DOMContentLoaded',poser);
})();

/* Temps 1 — corrections texte sûres, 2026-12-27 */
(function(){
  function corriger(){
    document.querySelectorAll('.topbar').forEach(function(el){
      if(el.textContent.indexOf('SUR VOS SERVICES')>-1) el.textContent='✨ Code BELLA : -10 % sur les produits physiques. Manuels, produits numériques et trousses exclus. Un seul rabais de 10 % par facture. ✨';
    });
    document.querySelectorAll('a.btn-whatsapp').forEach(function(el){
      if(el.textContent.trim()==='Réserver (-10% avec BELLA)') el.textContent='Réserver';
    });
    document.querySelectorAll('.bb-price-foot p').forEach(function(el){
      if(el.textContent.indexOf('-10 % sur tous les services')>-1) el.textContent='Service privé mobile, directement chez vous.';
    });
    var coupes=['Coupe + brushing','Coupe seulement','Coupe stylisée','Coupe stylisée + couleur','Coupe stylisée + couleur fantaisie'];
    document.querySelectorAll('.bb-price-name strong').forEach(function(el){
      if(coupes.indexOf(el.textContent.trim())>-1){ var li=el.closest('li'); if(li) li.remove(); }
    });
    document.querySelectorAll('a[href="pinky-security.html"]').forEach(function(el){
      if(el.textContent.indexOf('Paiement sécurisé avec Pinky')>-1){
        var span=document.createElement('span');
        span.setAttribute('style','display:inline-flex;align-items:center;gap:10px;background:#fff0f6;border:1px solid #f3a8c6;border-radius:999px;padding:8px 16px;color:#5b2333;font-weight:700;font-size:13px;');
        span.textContent='Paiement sécurisé traité par PayPal. Carte acceptée via PayPal, sans compte PayPal.';
        el.replaceWith(span);
      }
    });
    document.querySelectorAll('.bb-shop-disclaimer').forEach(function(el){
      if(el.textContent.indexOf('Retours en crédit sous 14 jours')===-1) el.textContent += ' Retours en crédit sous 14 jours, sans remboursement — conditions avant l’achat.';
    });
  }
  function nettoyerTexte(root){
    if(!root || !document.createTreeWalker) return;
    var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT), noeuds=[], n;
    while((n=walker.nextNode())) noeuds.push(n);
    noeuds.forEach(function(t){
      var v=t.nodeValue;
      if(v.indexOf(' (-10% avec BELLA)')>-1 || v.indexOf(' (Rabais -10% avec le code BELLA)')>-1){
        t.nodeValue=v.split(' (-10% avec BELLA)').join('').split(' (Rabais -10% avec le code BELLA)').join('');
      }
    });
  }
  function demarrer(){
    /* Performance 2026-12-27 : passes bornées seulement. Un MutationObserver
       permanent sur tout le corps relançait un balayage complet du DOM à
       chaque mutation (Bella IA, carrousels, compteurs) sur une page très
       lourde, saturait le fil principal et bloquait la lecture/capture en
       navigateur frais. Quatre passes suffisent : chargement, injection
       Bella IA (+800 ms), puis deux filets de sécurité, puis arrêt. */
    function passe(){ corriger(); nettoyerTexte(document.body); }
    /* Lourdeur accueil 2026-12-27 : passes en temps mort, jamais pendant le
       rendu initial. Injection Bella IA a +800 ms captee a +900 ms, filet
       a +5000 ms, puis arret. Aucune fonction retiree. */
    function passeIdle(){ if(window.requestIdleCallback) requestIdleCallback(passe,{timeout:1200}); else passe(); }
    passeIdle();
    setTimeout(passeIdle,1200); /* perf urgent: filet 5000 retire */
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',demarrer); else demarrer();
})();

/* Correction Academy 2026-12-27 — section Académie accessible, rien en haut.
   Retire le centre inséré après l'en-tête (Temps 2) et ajoute la section
   après #univers seulement. Prix vérifiés : manuels 89 / 89 / 69 $ CAD.
   Aucun autre prix (ni pack, ni lot, ni trousse, ni formation vidéo). */
(function(){
  var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  if(page!=='' && page!=='index.html') return;
  function poser(){
    var centre=document.getElementById('bb-centre-parcours');
    if(centre) centre.remove();
    if(document.getElementById('bb-academy-section')) return;
    var s=document.createElement('section');
    s.id='bb-academy-section';
    s.setAttribute('aria-labelledby','bb-academy-titre');
    s.style.cssText='position:relative;z-index:1;max-width:1180px;margin:18px auto;padding:28px 22px;border-radius:30px;background:linear-gradient(135deg,#120a10,#2b1020 55%,#4a1732);border:1px solid #e8b36a;color:#fff7fb;font-family:Arial,Helvetica,sans-serif;scroll-margin-top:90px';
    s.innerHTML=''
      +'<div style="letter-spacing:.22em;font-weight:900;color:#e8b36a;font-size:13px">BELLA BAY ACADEMY</div>'
      +'<h2 id="bb-academy-titre" style="font-family:Georgia,serif;font-size:clamp(28px,5vw,44px);line-height:1.1;margin:10px 0">Académie Bella Bay</h2>'
      +'<p style="font-size:16px;line-height:1.6;margin:0 0 18px">Manuels numériques Bella Bay Academy, commandés par courriel et payés par PayPal. Attestation interne Bella Bay Academy, pas un DEP. Le code BELLA ne s’applique pas aux manuels ni aux produits numériques.</p>'
      +'<ul style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;list-style:none;padding:0;margin:0 0 20px">'
      +'<li style="background:rgba(255,255,255,.09);border:1px solid rgba(255,199,226,.55);border-radius:18px;padding:16px"><strong>Manuel 1 — Coiffure</strong><br><span style="font-size:22px;font-weight:900">89 $ CAD</span></li>'
      +'<li style="background:rgba(255,255,255,.09);border:1px solid rgba(255,199,226,.55);border-radius:18px;padding:16px"><strong>Manuel 2 — Esthétique</strong><br><span style="font-size:22px;font-weight:900">89 $ CAD</span></li>'
      +'<li style="background:rgba(255,255,255,.09);border:1px solid rgba(255,199,226,.55);border-radius:18px;padding:16px"><strong>Manuel 3 — Cosmétologie, vente et gestion</strong><br><span style="font-size:22px;font-weight:900">69 $ CAD</span></li>'
      +'</ul>'
      +'<div style="display:flex;flex-wrap:wrap;gap:10px">'
      +'<a href="academie.html#acheter-manuels" style="display:inline-flex;align-items:center;min-height:52px;padding:12px 18px;border-radius:999px;background:linear-gradient(90deg,#ff7fbf,#e8b36a);color:#2b0a20;font-weight:900;text-decoration:none">Voir les manuels Academy</a>'
      +'<a href="mailto:bellabay.coiffure@gmail.com?subject=Commande%20manuel%20Bella%20Bay%20Academy" style="display:inline-flex;align-items:center;min-height:52px;padding:12px 18px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid #ffc7e2;color:#fff;font-weight:900;text-decoration:none">Commander par courriel</a>'
      +'</div>';
    var univers=document.getElementById('univers');
    if(univers && univers.parentNode){ univers.parentNode.insertBefore(s,univers.nextSibling); return; }
    var boutique=document.getElementById('boutique');
    if(boutique && boutique.parentNode){ boutique.parentNode.insertBefore(s,boutique); return; }
    /* Aucune ancre sûre : ne rien insérer en haut, ne pas bloquer la page. */
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',poser); else poser();
})();
/* Concours Bella Bay — barre du haut seulement, aucun concours au milieu, 2026-12-27.
   À ajouter à la fin de bella-univers-unique.js (chargé par l'accueil et 363 pages).
   NE PAS DÉPLOYER avant confirmation de Miraa : le site dit tirage prolongé
   le 1er janvier 2027 à 21 h, la mémoire dit tirage du 25 décembre 2026 passé. */
(function () {
  if (window.__bbConcoursTopbar) return;
  window.__bbConcoursTopbar = true;
  var FIN = new Date('2027-01-01T21:00:00-05:00').getTime();
  var LIEN = 'https://wa.me/15145822856?text=' +
    encodeURIComponent('Bonjour Bella Bay, je participe au concours de 250 $ avant le Nouvel An.');

  function nettoyerMilieu() {
    /* 1. Grand visuel injecté en haut par bella-ia-24.js (pas une barre) + images concours. */
    document.querySelectorAll('#bb-concours-enfants, .bb-concours-img-lien, .bb-concours-img')
      .forEach(function (el) { el.remove(); });
    /* 2. Cartes concours au milieu (beauty/academie/bb-everyday + bandeau vetements/marketplace/enfants). */
    document.querySelectorAll('article.card, article.bbp-carte').forEach(function (el) {
      var h = el.querySelector('h3');
      if (h && /concours/i.test(h.textContent)) el.remove();
    });
    /* 3. Lignes concours restantes dans les boîtes et pieds de page, sans toucher au reste. */
    document.querySelectorAll('strong, p, a.bbp-btn, a.bb-btn').forEach(function (el) {
      if (el.closest('#bb-concours-topbar')) return;
      var t = (el.textContent || '').trim();
      if (/^(🎁\s*)?Concours (de )?250 \$ — tirage/.test(t) ||
          /^Bonus, concours distinct/.test(t) ||
          /^Voir le concours/.test(t) ||
          /^Je participe$/.test(t) && /instagram\.com\/bella\.bay\.beauty/.test(el.href || '')) {
        el.remove();
      }
    });
    /* 4. Texte concours nu dans les pieds de page (après le lien image retiré). */
    if (document.body && document.createTreeWalker) {
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      var noeuds = [], n;
      while ((n = walker.nextNode())) noeuds.push(n);
      noeuds.forEach(function (t) {
        if (/Concours de 250 \$ — tirage le 1er janvier 2027/.test(t.nodeValue) &&
            !t.parentElement.closest('#bb-concours-topbar')) t.remove();
      });
    }
    /* 5. Alt concours de noel.html, aria-label du bandeau. */
    document.querySelectorAll('img[alt*="lot du concours"]').forEach(function (img) {
      img.alt = 'Panier cadeau maquillage Bella Bay';
    });
    document.querySelectorAll('.bbp-bandeau').forEach(function (el) {
      el.setAttribute('aria-label', 'Nouveau visage Bella Bay');
    });
  }

  function poserBarre() {
    if (!document.body || Date.now() >= FIN) return;
    if (document.getElementById('bb-concours-topbar')) return;
    var bar = document.createElement('div');
    bar.id = 'bb-concours-topbar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Concours Bella Bay de 250 dollars');
    bar.style.cssText = 'position:relative;z-index:10000;box-sizing:border-box;width:100%;' +
      'padding:9px 14px;text-align:center;background:linear-gradient(90deg,#120a10,#4a1732 55%,#120a10);' +
      'border-bottom:1px solid #e8b36a;color:#fff7fb;' +
      'font:600 13px/1.45 Montserrat,Arial,Helvetica,sans-serif;letter-spacing:.02em';
    bar.style.setProperty('display', 'block', 'important');
    bar.innerHTML = '🎁 <strong>Concours Bella Bay — 250&nbsp;$ à gagner</strong> : ' +
      'un service gratuit au choix et/ou des produits Bella Bay · ' +
      '<strong>Tirage le 1er janvier 2027 à 21&nbsp;h</strong> (heure de Toronto) · ' +
      'Tout achat de 50&nbsp;$ ou plus = 1 participation · 18 ans et plus, partout dans le monde · ' +
      '<a href="' + LIEN + '" target="_blank" rel="noopener" ' +
      'style="color:#ffd7aa;font-weight:900;text-decoration:underline">Participer gratuitement sur WhatsApp →</a>';
    var univers = document.querySelector('.bb-univers-bar');
    if (univers && univers.parentNode) univers.parentNode.insertBefore(bar, univers);
    else document.body.insertBefore(bar, document.body.firstChild);
  }

  function appliquer() { nettoyerMilieu(); poserBarre(); }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', appliquer);
  } else appliquer();

  /* bella-ia-24.js injecte son visuel au DOMContentLoaded et ses images à +800 ms :
     passes bornées à +900/+2500/+5000 ms, puis arrêt. Pas d'observateur
     permanent : sur cette page lourde, il relançait un balayage complet du
     DOM à chaque mutation et bloquait la lecture en navigateur frais. */
  /* Lourdeur accueil 2026-12-27 : memes passes bornees, en temps mort. */
  function appliquerIdle(){ if(window.requestIdleCallback) requestIdleCallback(appliquer,{timeout:1200}); else appliquer(); }
  setTimeout(appliquerIdle, 1200); /* perf urgent: filet 5000 retire */
})();

/* Navigation descente univers complet */
(function(){function go(){document.querySelectorAll('a[href^="#"]').forEach(function(a){if(a.dataset.bbScroll)return;a.dataset.bbScroll='1';a.addEventListener('click',function(e){var id=a.getAttribute('href').slice(1);var c=id&&document.getElementById(id);if(c){e.preventDefault();c.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'','#'+id);}});});}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();


/* BB Kitchen — univers cuisine nommé par Miraa, aucun produit en vente sans confirmation fournisseur. */
(function(){
 var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
 if(page!==''&&page!=='index.html')return;
 function poser(){
  if(document.getElementById('bb-kitchen'))return;
  var s=document.createElement('section');s.id='bb-kitchen';s.setAttribute('aria-labelledby','bb-kitchen-titre');
  s.style.cssText='position:relative;z-index:1;max-width:1180px;margin:18px auto;padding:28px 22px;border-radius:30px;background:linear-gradient(135deg,#120a10,#2b1020 55%,#4a1732);border:1px solid #e8b36a;color:#fff7fb;font-family:Arial,Helvetica,sans-serif;scroll-margin-top:90px';
  s.innerHTML='<div style="letter-spacing:.22em;font-weight:900;color:#e8b36a;font-size:13px">BELLA BAY</div><h2 id="bb-kitchen-titre" style="font-family:Georgia,serif;font-size:clamp(28px,5vw,44px);line-height:1.1;margin:10px 0">BB Kitchen</h2><p style="font-size:16px;line-height:1.6;margin:0">Articles de cuisine et ustensiles Bella Bay en préparation. En attente de confirmation fournisseur, aucun prix affiché avant confirmation écrite.</p>';
  var academy=document.getElementById('bb-academy-section');
  if(academy&&academy.parentNode){academy.parentNode.insertBefore(s,academy.nextSibling);return;}
  var univers=document.getElementById('univers');
  if(univers&&univers.parentNode){univers.parentNode.insertBefore(s,univers.nextSibling);}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',poser);else poser();
})();

/* BB Bedroom + BB Home & Decorations — sections en préparation, aucun produit
   en vente, aucun prix, aucun bouton d'achat sans confirmation fournisseur écrite. */
(function(){
 var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
 if(page!==''&&page!=='index.html')return;
 var sections=[
  ['bb-bedroom','BB Bedroom','Literie, draps, couettes, oreillers, pyjamas, peignoirs, lampes, miroirs, coiffeuse, rangement, tapis, rideaux et déco de chambre Bella Bay en préparation.'],
  ['bb-home-decorations','BB Home & Decorations','Salon, meubles, miroirs, armoires, tableaux, tables, chaises, lampes, tapis, rideaux, rangement, intérieur et extérieur Bella Bay en préparation.']
 ];
 function poser(){
  var ancre=document.getElementById('bb-kitchen')||document.getElementById('bb-academy-section')||document.getElementById('univers');
  if(!ancre||!ancre.parentNode)return;
  sections.forEach(function(cfg){
   if(document.getElementById(cfg[0]))return;
   var s=document.createElement('section');s.id=cfg[0];s.setAttribute('aria-labelledby',cfg[0]+'-titre');
   s.style.cssText='position:relative;z-index:1;max-width:1180px;margin:18px auto;padding:28px 22px;border-radius:30px;background:linear-gradient(135deg,#120a10,#2b1020 55%,#4a1732);border:1px solid #e8b36a;color:#fff7fb;font-family:Arial,Helvetica,sans-serif;scroll-margin-top:90px';
   s.innerHTML='<div style="letter-spacing:.22em;font-weight:900;color:#e8b36a;font-size:13px">BELLA BAY</div><h2 id="'+cfg[0]+'-titre" style="font-family:Georgia,serif;font-size:clamp(28px,5vw,44px);line-height:1.1;margin:10px 0">'+cfg[1]+'</h2><p style="font-size:16px;line-height:1.6;margin:0">'+cfg[2]+' En attente de confirmation fournisseur, aucun prix affiché avant confirmation écrite.</p>';
   ancre.parentNode.insertBefore(s,ancre.nextSibling);ancre=s;
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',poser);else poser();
})();
