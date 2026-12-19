/* Bella Bay — Compagnie unifiée 2027. Une identité, une navigation, panier discret.
   Accueil actuel conservé : seul le background du hero devient rose poudré/champagne.
   Aucun contenu, produit ou lien retiré. Les anciennes couches doublons sont masquées. */
(function(){
 if(document.getElementById('bb-unifiee-style'))return;
 var page=(location.pathname.split('/').pop()||'index.html').toLowerCase(); if(!page)page='index.html';
 var css=document.createElement('style');css.id='bb-unifiee-style';css.textContent=`
 :root{--bb-rose:#f9d7e5;--bb-rose2:#fff7fa;--bb-champ:#f7e7c8;--bb-or:#c9a45c;--bb-prune:#5b2144;--bb-pink:#e75480}
 html{scroll-behavior:smooth;background:#f8bfd6!important}body{background:linear-gradient(180deg,#fbd3e4 0%,#f8bfd6 42%,#f9cddf 72%,#fbe3cf 100%)!important;overflow-x:hidden;padding-bottom:86px!important}
 main{background:linear-gradient(180deg,#fbd3e4,#f8bfd6 55%,#fbe3cf)!important}
 img,video{max-width:100%}*{box-sizing:border-box}
 .bb-coord,#bb-accueil-v2,.bb-final,.bb-future,.bb-cat-fab,#bb-parcours-guide,#bb-academy-v2{display:none!important}
 /* Structure verrouillée campus : image large entière, Map et catégories d'origine, aucune couche par-dessus */
 body.bb-page-campus #bb-visite-royale,body.bb-page-vie-virtuelle #bb-visite-royale{display:none!important}
 /* Map campus visible immédiatement sous l'image large entière, cliquable, encadrée or */
 body.bb-page-campus main,body.bb-page-vie-virtuelle main{display:flex!important;flex-direction:column!important}
 body.bb-page-campus main>h1,body.bb-page-vie-virtuelle main>h1{order:-3}
 body.bb-page-campus main>.sub,body.bb-page-vie-virtuelle main>.sub{order:-2}
 body.bb-page-campus .map,body.bb-page-vie-virtuelle .map{order:-1;display:block!important;visibility:visible!important;opacity:1!important;margin:0 0 14px!important;border:2px solid var(--bb-or)!important;box-shadow:0 14px 34px rgba(160,70,110,.22),inset 0 0 0 1px #f7e7c8!important;background:#fff0f7!important;color:var(--bb-prune)!important}
 body.bb-page-campus .map .grid button,body.bb-page-vie-virtuelle .map .grid button{min-height:48px!important;border:2px solid var(--bb-or)!important;color:var(--bb-prune)!important;font-size:13px!important}
 body.bb-page-campus .minimap,body.bb-page-vie-virtuelle .minimap{width:auto!important;min-width:64px!important;height:48px!important;padding:0 12px!important;border:2px solid var(--bb-or)!important;border-radius:999px!important;font-weight:900!important}
 body.bb-page-campus .minimap:after,body.bb-page-vie-virtuelle .minimap:after{content:" Map"}
 #zoneImg{object-fit:contain!important;background:#f8bfd6!important}
 .bb-academy-main{border:2px solid var(--bb-or)!important;box-shadow:inset 0 0 0 1px #f7e7c8!important}
 #bb-panier-campus{position:fixed;top:calc(10px + env(safe-area-inset-top));right:10px;z-index:9999;width:44px;height:44px;display:flex;align-items:center;justify-content:center;border:2px solid var(--bb-or);border-radius:50%;background:rgba(255,240,247,.96);box-shadow:0 8px 22px rgba(122,36,88,.25),inset 0 0 0 1px #f3dfae;font-size:18px;text-decoration:none}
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
 /* Panier : un seul, petit, intégré à la navigation. Anciens boutons flottants/en-tête masqués (le tiroir panier reste fonctionnel). */
 #bb-cart-open,.bb-cart-fab#bb-cart-open,.bb-cart-btn{display:none!important}
 #bb-nav-unifiee{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:9999;display:grid;grid-template-columns:repeat(6,1fr);gap:4px;padding:7px;border-radius:24px;background:rgba(255,240,247,.96);backdrop-filter:blur(16px);border:2px solid var(--bb-or);box-shadow:0 16px 44px rgba(122,36,88,.28),inset 0 0 0 1px #f3dfae;font-family:Montserrat,Arial,sans-serif}
 #bb-nav-unifiee a,#bb-nav-panier{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:44px;max-height:52px;padding:6px 2px;border:1px solid rgba(201,164,92,.65);border-radius:17px;background:rgba(255,255,255,.55);color:var(--bb-prune)!important;text-decoration:none;font-size:11px;font-weight:800;line-height:1.1;cursor:pointer;font-family:inherit}
 #bb-nav-unifiee a span,#bb-nav-panier .bb-nav-panier-icone{font-size:18px;line-height:1}
 #bb-nav-panier{position:relative}
 #bb-nav-panier-compte{position:absolute;top:2px;right:calc(50% - 20px);min-width:17px;height:17px;padding:0 4px;border-radius:999px;background:var(--bb-pink);color:#fff;font-size:10px;font-weight:900;line-height:17px;text-align:center}
 #bb-nav-unifiee a.on{background:linear-gradient(135deg,#f7b8d2,#f3dfae);color:#4d1738!important}
 #bb-nav-unifiee a:focus-visible,#bb-nav-panier:focus-visible{outline:3px solid var(--bb-or);outline-offset:2px}
 /* Chaque catégorie/case dans un encadré doré élégant, style du début */
 .card,article.card,.bb-case-fond,[class*="cat-"],[class*="categorie"],[class*="category"],[class*="tile"]{border:2px solid var(--bb-or)!important;box-shadow:0 14px 34px rgba(160,70,110,.20),inset 0 0 0 1px #f7e7c8!important}
 @media(min-width:900px){#bb-nav-unifiee{left:50%;right:auto;transform:translateX(-50%);width:min(700px,94vw)}}
 @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{animation:none!important;transition:none!important}}
 `;
 document.head.appendChild(css);
 var items=[['index.html','🏠','Accueil','/'],['academie.html','🎓','Academy','/academie.html'],['campus.html','🌴','Campus','/campus.html'],['boutique-client-eleve.html','🛍️','Boutique','/boutique-client-eleve.html'],['espace-client.html','👑','Compte','/espace-client.html']];
 function poser(){
  document.body.classList.add('bb-page-'+page.replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
  if(page==='campus.html'||page==='vie-virtuelle.html'){
    /* Campus verrouillé : pas de navigation ajoutée, seulement un petit panier discret 44 px */
    if(!document.getElementById('bb-panier-campus')){
      var pc=document.createElement('a');pc.id='bb-panier-campus';pc.href='/boutique-client-eleve.html';
      pc.setAttribute('aria-label','Panier');pc.textContent='🛒';document.body.appendChild(pc);
    }
    return;
  }
  if(document.getElementById('bb-nav-unifiee'))return;
  var nav=document.createElement('nav');nav.id='bb-nav-unifiee';nav.setAttribute('aria-label','Bella Bay');
  nav.innerHTML=items.map(function(it){
    var on=(page===it[0])||(it[0]==='espace-client.html'&&page==='espace-etudiant.html');
    return '<a href="'+it[3]+'"'+(on?' class="on" aria-current="page"':'')+'><span aria-hidden="true">'+it[1]+'</span>'+it[2]+'</a>';
  }).join('')+'<button type="button" id="bb-nav-panier" aria-label="Panier, 0 article"><span class="bb-nav-panier-icone" aria-hidden="true">🛒</span>Panier<span id="bb-nav-panier-compte" aria-hidden="true">0</span></button>';
  document.body.appendChild(nav);
  var btn=document.getElementById('bb-nav-panier'),badge=document.getElementById('bb-nav-panier-compte');
  function compte(){
    var src=document.getElementById('bb-cart-count')||document.getElementById('bbCartCount');
    var n=src?parseInt(src.textContent,10):0; if(isNaN(n))n=0;
    badge.textContent=n; btn.setAttribute('aria-label','Panier, '+n+(n>1?' articles':' article'));
  }
  btn.addEventListener('click',function(){
    var open=document.getElementById('bb-cart-open');
    if(open){open.click();}
    else if(typeof window.toggleCart==='function'){window.toggleCart(true);}
    else{location.href='/boutique-client-eleve.html';}
  });
  compte(); setInterval(compte,800);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',poser);else poser();
})();

/* Cases/catégories : fond adapté, titre lisible, aucun vide */
(function(){
 var css=document.createElement('style');css.textContent=`
  .bb-case-fond{position:relative;overflow:hidden!important;min-height:118px!important;border:2px solid #c9a45c!important;border-radius:20px!important;box-shadow:0 14px 34px rgba(160,70,110,.20),inset 0 0 0 1px #f7e7c8!important;color:#5b2144!important}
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
