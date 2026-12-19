/* Bella Bay — Compagnie unifiée 2027. Une identité, une navigation, panier discret.
   Accueil actuel conservé : seul le background du hero devient rose poudré/champagne.
   Aucun contenu, produit ou lien retiré. Les anciennes couches doublons sont masquées. */
(function(){
 if(document.getElementById('bb-unifiee-style'))return;
 var page=(location.pathname.split('/').pop()||'index.html').toLowerCase(); if(!page)page='index.html';
 var css=document.createElement('style');css.id='bb-unifiee-style';css.textContent=`
 :root{--bb-rose:#f9d7e5;--bb-rose2:#fff7fa;--bb-champ:#f7e7c8;--bb-or:#c9a45c;--bb-prune:#5b2144;--bb-pink:#e75480}
 html{scroll-behavior:smooth}body{background:linear-gradient(180deg,var(--bb-rose2),#ffe9f3 45%,#fff8ef)!important;overflow-x:hidden;padding-bottom:78px!important}
 img,video{max-width:100%}*{box-sizing:border-box}
 .bb-coord,#bb-accueil-v2,.bb-final,.bb-future,.bb-cat-fab{display:none!important}
 .hero{background:
   radial-gradient(circle at 18% 22%,rgba(255,255,255,.95) 0 2px,transparent 3px),
   radial-gradient(circle at 82% 18%,rgba(232,179,106,.9) 0 2px,transparent 3px),
   radial-gradient(circle at 68% 78%,rgba(255,255,255,.9) 0 2px,transparent 3px),
   radial-gradient(circle at 28% 84%,rgba(232,179,106,.8) 0 2px,transparent 3px),
   linear-gradient(160deg,#fff7fa 0%,#f9d7e5 52%,#f7e7c8 100%)!important;color:var(--bb-prune)!important}
 .hero-content{position:relative}
 .hero-content:before{content:"✦ NOUVELLE ANNÉE 2027 ✦";display:inline-block;margin-bottom:16px;padding:8px 16px;border-radius:999px;background:rgba(255,255,255,.88);border:1px solid var(--bb-or);color:#7a2458;font:800 11px Montserrat,Arial,sans-serif;letter-spacing:.22em}
 .hero h1{color:var(--bb-prune)!important;text-shadow:none!important}
 .hero h1 span{color:var(--bb-pink)!important}
 .hero p,.hero small,.hero .hero-footer-info{color:#6d3355!important;text-shadow:none!important}
 .hero .btn-outline{color:var(--bb-prune)!important;border-color:var(--bb-prune)!important;background:rgba(255,255,255,.75)!important}
 .hero-stats div{color:var(--bb-prune)!important}
 .bb-cart-btn{width:44px!important;height:44px!important;min-width:44px!important;padding:0!important;border-radius:50%!important;font-size:19px!important;display:inline-flex!important;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(160,70,110,.25)!important}
 .bb-cart-count{font-size:11px!important;min-width:18px!important;height:18px!important}
 #bb-nav-unifiee{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:9999;display:grid;grid-template-columns:repeat(5,1fr);gap:4px;padding:7px;border-radius:24px;background:rgba(255,250,252,.94);backdrop-filter:blur(16px);border:1px solid rgba(201,164,92,.75);box-shadow:0 16px 44px rgba(122,36,88,.28);font-family:Montserrat,Arial,sans-serif}
 #bb-nav-unifiee a{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 2px;border-radius:17px;color:var(--bb-prune)!important;text-decoration:none;font-size:11px;font-weight:800;line-height:1.1}
 #bb-nav-unifiee a span{font-size:19px;line-height:1}
 #bb-nav-unifiee a.on{background:linear-gradient(135deg,#f7b8d2,#f3dfae);color:#4d1738!important}
 #bb-nav-unifiee a:focus-visible,.bb-cart-btn:focus-visible{outline:3px solid var(--bb-or);outline-offset:2px}
 @media(min-width:900px){#bb-nav-unifiee{left:50%;right:auto;transform:translateX(-50%);width:min(640px,94vw)}}
 @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{animation:none!important;transition:none!important}}
 `;
 document.head.appendChild(css);
 var items=[['index.html','🏠','Accueil','/'],['academie.html','🎓','Academy','/academie.html'],['campus.html','🌴','Campus','/campus.html'],['boutique-client-eleve.html','🛍️','Boutique','/boutique-client-eleve.html'],['espace-client.html','👑','Compte','/espace-client.html']];
 function poser(){
  if(document.getElementById('bb-nav-unifiee'))return;
  var nav=document.createElement('nav');nav.id='bb-nav-unifiee';nav.setAttribute('aria-label','Bella Bay');
  nav.innerHTML=items.map(function(it){
    var on=(page===it[0])||(it[0]==='espace-client.html'&&page==='espace-etudiant.html');
    return '<a href="'+it[3]+'"'+(on?' class="on" aria-current="page"':'')+'><span aria-hidden="true">'+it[1]+'</span>'+it[2]+'</a>';
  }).join('');
  document.body.appendChild(nav);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',poser);else poser();
})();
