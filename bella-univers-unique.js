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
