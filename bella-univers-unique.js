/* Bella Bay - barre des univers + coquillage BB droit, partout. Ajout seulement. */
(function(){
  if(document.querySelector('.bb-univers-bar'))return;
  var univers=[['Accueil','index.html'],['Academy','academy.html'],['Beaut\u00e9','services.html'],['BB Clothing','bb-clothing.html'],['Everyday maison & famille','bb-everyday.html'],['Affiliations','affiliations.html']];
  var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  document.documentElement.classList.add('bb-univers-unique');
  var bar=document.createElement('nav');bar.className='bb-univers-bar';bar.setAttribute('aria-label','Univers Bella Bay');
  var titre=document.createElement('span');titre.className='bb-univers-titre';titre.textContent='Bella Bay \u00b7 un seul univers';bar.appendChild(titre);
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
    corriger(); nettoyerTexte(document.body);
    if(window.MutationObserver && document.body){
      var actif=false;
      new MutationObserver(function(){
        if(actif) return; actif=true;
        setTimeout(function(){ corriger(); nettoyerTexte(document.body); actif=false; },0);
      }).observe(document.body,{childList:true,subtree:true});
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',demarrer); else demarrer();
})();

/* Temps 2 — centre d’achat premier + parcours cliente, 2026-12-27 */
(function(){
  var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  if(page!=='' && page!=='index.html') return;
  function poser(){
    if(document.getElementById('bb-centre-parcours')) return;
    var s=document.createElement('section');
    s.id='bb-centre-parcours';
    s.setAttribute('aria-label','Centre d’achat BELLA BAY et parcours cliente');
    s.style.cssText='position:relative;z-index:4;max-width:1180px;margin:18px auto;padding:28px 22px;border-radius:30px;background:linear-gradient(135deg,#120a10,#2b1020 55%,#4a1732);border:1px solid #e8b36a;color:#fff7fb;font-family:Arial,Helvetica,sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.35)';
    s.innerHTML=''
      +'<div style="letter-spacing:.22em;font-weight:900;color:#e8b36a;font-size:13px">BELLA BAY</div>'
      +'<h2 style="font-family:Georgia,serif;font-size:clamp(30px,6vw,54px);line-height:1.05;margin:10px 0">Centre d’achat BELLA BAY</h2>'
      +'<p style="font-size:17px;line-height:1.6;margin:0 0 18px">Bonjour et bienvenue. Extensions signature, beauté, coffrets, maison, famille et accessoires : choisissez une porte, puis suivez le parcours guidé jusqu’à l’au revoir.</p>'
      +'<div style="display:flex;flex-wrap:wrap;gap:10px;margin:0 0 20px">'
      +'<a href="#boutique" style="display:inline-flex;align-items:center;min-height:52px;padding:12px 18px;border-radius:999px;background:linear-gradient(90deg,#ff7fbf,#e8b36a);color:#2b0a20;font-weight:900;text-decoration:none">1 · Boutique et extensions</a>'
      +'<a href="#univers" style="display:inline-flex;align-items:center;min-height:52px;padding:12px 18px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid #ffc7e2;color:#fff;font-weight:900;text-decoration:none">2 · Tous les univers</a>'
      +'<a href="#academy-accueil" style="display:inline-flex;align-items:center;min-height:52px;padding:12px 18px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid #ffc7e2;color:#fff;font-weight:900;text-decoration:none">3 · Academy, campus à l’extérieur du centre</a>'
      +'</div>'
      +'<ol style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;list-style:none;padding:0;margin:0">'
      +'<li style="background:rgba(255,255,255,.09);border:1px solid rgba(255,199,226,.55);border-radius:18px;padding:14px"><strong>Bonjour</strong><br>Choisissez votre univers.</li>'
      +'<li style="background:rgba(255,255,255,.09);border:1px solid rgba(255,199,226,.55);border-radius:18px;padding:14px"><strong>Produit</strong><br>Photo, prix CAD et fiche exacte.</li>'
      +'<li style="background:rgba(255,255,255,.09);border:1px solid rgba(255,199,226,.55);border-radius:18px;padding:14px"><strong>Panier</strong><br>Code BELLA sur les produits physiques.</li>'
      +'<li style="background:rgba(255,255,255,.09);border:1px solid rgba(255,199,226,.55);border-radius:18px;padding:14px"><strong>Paiement</strong><br>PayPal ou carte via PayPal.</li>'
      +'<li style="background:rgba(255,255,255,.09);border:1px solid rgba(255,199,226,.55);border-radius:18px;padding:14px"><strong>Suivi</strong><br>Numéro Bella avec Bella IA.</li>'
      +'<li style="background:rgba(255,255,255,.09);border:1px solid rgba(255,199,226,.55);border-radius:18px;padding:14px"><strong>Au revoir</strong><br>Retours en crédit sous 14 jours.</li>'
      +'</ol>'
      +'<p style="margin:18px 0 0;line-height:1.6">bellabay.ca · WhatsApp 514-582-2856 · bellabay.coiffure@gmail.com</p>';
    var header=document.querySelector('header');
    if(header && header.parentNode) header.parentNode.insertBefore(s,header.nextSibling);
    else if(document.body) document.body.insertBefore(s,document.body.firstChild);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',poser); else poser();
})();
