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

/* Cases/catégories : fond adapté, titre lisible, aucun vide */
(function(){
 var css=document.createElement('style');css.textContent=`
  .bb-case-fond{position:relative;overflow:hidden!important;min-height:118px!important;border:1px solid rgba(201,164,92,.65)!important;box-shadow:0 14px 34px rgba(160,70,110,.18)!important;color:#5b2144!important}
  .bb-case-fond:before{content:attr(data-bb-icone);position:absolute;right:8px;bottom:-8px;font-size:64px;opacity:.22;pointer-events:none}
  .bb-case-fond h2,.bb-case-fond h3,.bb-case-fond h4,.bb-case-fond b,.bb-case-fond strong{color:#5b2144!important;text-shadow:0 1px 0 rgba(255,255,255,.8)}
  .bb-case-fond p,.bb-case-fond small{color:#6d3355!important}
 `;
 document.head.appendChild(css);
 var fonds=[
  [/coiffure|cheveux|extension/i,'linear-gradient(145deg,#fff7fa,#f7b8d2 55%,#f3dfae)','✂️'],
  [/esthétique|esthetique|soin|spa/i,'linear-gradient(145deg,#fffafd,#ffd9ea 55%,#d9f4f1)','🌸'],
  [/maquillage|makeup|cils/i,'linear-gradient(145deg,#fff7fa,#f3a8c8 55%,#f7e7c8)','💄'],
  [/ongle|nail/i,'linear-gradient(145deg,#fffafd,#ffc7dd 55%,#ffe9cf)','💅'],
  [/campus|résidence|residence|piscine|plage/i,'linear-gradient(145deg,#fffafd,#bdeef2 50%,#f9d7e5)','🌴'],
  [/academy|formation|cours|module|examen|manuel/i,'linear-gradient(145deg,#fff7fa,#f9d7e5 55%,#f3dfae)','🎓'],
  [/boutique|produit|coffret|trousse/i,'linear-gradient(145deg,#fffafd,#ffe0ef 55%,#f7e7c8)','🛍️'],
  [/bijou|jewel/i,'linear-gradient(145deg,#fffdf5,#f7e7c8 55%,#f9d7e5)','💎'],
  [/client|élève|eleve|compte|profil/i,'linear-gradient(145deg,#fff7fa,#ffd9ea 55%,#fff3d9)','👑'],
  [/pinky|sécurité|securite/i,'linear-gradient(145deg,#fffafd,#f7b8d2 55%,#e8d9ff)','🛡️'],
  [/kids|enfant|bébé|bebe/i,'linear-gradient(145deg,#fffafd,#ffe9f3 55%,#d9f4f1)','🧸']
 ];
 function habiller(){
  document.querySelectorAll('a,article,section,div').forEach(function(el){
   var c=(el.className&&el.className.toString())||'';
   if(!/(card|cat|categorie|category|tile|box|item)/i.test(c))return;
   if(el.children.length>12||el.offsetHeight>420)return;
   var t=(el.textContent||'').slice(0,220); if(t.trim().length<3)return;
   for(var i=0;i<fonds.length;i++){if(fonds[i][0].test(t)){
     el.classList.add('bb-case-fond');el.setAttribute('data-bb-icone',fonds[i][2]);
     if(!el.querySelector('img'))el.style.background=fonds[i][1];
     break;}}
  });
  /* Mention année retirée du visible, vision interne seulement */
  var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  var n;while(n=walker.nextNode()){if(n.nodeValue&&n.nodeValue.indexOf('2048')>-1)n.nodeValue=n.nodeValue.replace(/\s*·\s*2048/g,'').replace(/2048/g,'');}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',habiller);else habiller();
 setTimeout(habiller,1200);
})();
