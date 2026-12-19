/* Bella Bay — améliorations minimales seulement (2026-12-18).
   Présentation verrouillée d'origine conservée : aucune navigation ajoutée,
   aucune section masquée ou déplacée, aucun texte réécrit, aucun contenu retiré.
   Seuls ajustements demandés : fond rose, encadrés or des catégories,
   panier petit, Map campus visible et cliquable, futurisme beauté existant gardé. */
(function(){
 if(document.getElementById('bb-ajustements-minimaux'))return;
 var page=(location.pathname.split('/').pop()||'index.html').toLowerCase(); if(!page)page='index.html';
 var css=document.createElement('style');css.id='bb-ajustements-minimaux';css.textContent=`
  /* Fond rose poudré, sans toucher à la structure */
  body{background:linear-gradient(180deg,#fbd3e4 0%,#f8bfd6 55%,#fbe3cf 100%)!important}
  /* Catégories/cases : encadré or, comme le style du début */
  .card,article.card,[class*="cat-"],[class*="categorie"],[class*="category"],[class*="tile"]{
    border:2px solid #c9a45c!important;
    box-shadow:0 10px 26px rgba(160,70,110,.18),inset 0 0 0 1px #f7e7c8!important}
  /* Panier petit et discret : les boutons existants sont réduits, pas remplacés */
  .bb-cart-fab#bb-cart-open{width:44px!important;height:44px!important;min-width:44px!important;
    padding:0!important;border-radius:50%!important;border:2px solid #c9a45c!important;
    font-size:0!important;display:flex!important;align-items:center;justify-content:center}
  .bb-cart-fab#bb-cart-open:before{content:"🛒";font-size:18px;line-height:1}
  .bb-cart-fab#bb-cart-open #bb-cart-count{position:absolute;top:-4px;right:-4px;min-width:17px;height:17px;
    padding:0 4px;border-radius:999px;background:#e75480;color:#fff;font-size:10px;font-weight:900;
    line-height:17px;text-align:center}
  .bb-cart-btn{padding:8px 12px!important;font-size:11px!important;border:2px solid #c9a45c!important}
  /* Campus verrouillé : image entière, Map d'origine visible et cliquable, encadrée or.
     La couche visite ajoutée par-dessus le campus est retirée de la présentation
     (elle reste sur Academy/élèves); le jeu d'origine redevient libre. */
  body.bb-page-campus #bb-visite-royale,body.bb-page-vie-virtuelle #bb-visite-royale{display:none!important}
  .map{border:2px solid #c9a45c!important;box-shadow:inset 0 0 0 1px #f7e7c8!important}
  .map .grid button{border:2px solid #c9a45c!important;min-height:48px!important}
  .minimap{width:auto!important;min-width:76px!important;height:48px!important;padding:0 14px!important;
    border:2px solid #c9a45c!important;border-radius:999px!important;font-weight:900!important;font-size:15px!important}
  #zoneImg{object-fit:contain!important}
  .bb-academy-main{border:2px solid #c9a45c!important;box-shadow:inset 0 0 0 1px #f7e7c8!important}
 `;
 document.head.appendChild(css);
 function poser(){
  document.body.classList.add('bb-page-'+page.replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
  /* Bouton Map d'origine : libellé visible, clic d'origine conservé (défile vers la Map) */
  var mm=document.getElementById('miniMap');
  if(mm&&mm.textContent.indexOf('Map')<0)mm.textContent='📍 Map';
  /* Mention d'année retirée du visible, vision interne seulement */
  var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  var n;while(n=walker.nextNode()){
    if(n.nodeValue&&n.nodeValue.indexOf('2048')>-1)
      n.nodeValue=n.nodeValue.replace(/\s*·\s*2048/g,'').replace(/2048/g,'');
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',poser);else poser();
})();

/* Jeu campus : caméra suit Bella de face, portes qui s'ouvrent,
   boutique = vêtements réellement affichés en boutique, statut honnête. */
(function(){
 var page=(location.pathname.split('/').pop()||'').toLowerCase();
 if(page!=='campus.html'&&page!=='vie-virtuelle.html')return;
 var css=document.createElement('style');css.textContent=`
  #bella{transform:translateX(-50%) scaleX(var(--bb-dir,1))!important}
  #bella img{object-position:top center!important}
  .pageImg{will-change:transform}
  .bb-door{position:absolute;inset:0;z-index:5;pointer-events:none;display:flex}
  .bb-door i{flex:1;background:linear-gradient(90deg,rgba(255,240,247,.92),rgba(249,215,229,.75));
    border:2px solid #c9a45c;transition:transform 1s ease}
  .bb-door.open i:first-child{transform:translateX(-102%)}
  .bb-door.open i:last-child{transform:translateX(102%)}
  #bb-boutique-choice{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));
    z-index:9998;max-width:560px;margin:0 auto;padding:16px;border-radius:24px;
    background:rgba(255,240,247,.97);border:2px solid #c9a45c;color:#5b2144;
    font-family:Montserrat,Arial,sans-serif;box-shadow:0 20px 55px rgba(122,36,88,.35)}
  #bb-boutique-choice h3{margin:0 0 6px;font-size:18px}
  #bb-boutique-choice p{margin:0 0 12px;font-size:13px;line-height:1.45}
  .bb-bc-item{display:flex;align-items:center;gap:10px;padding:10px;margin:0 0 10px;
    border:2px solid #c9a45c;border-radius:16px;background:#fff7fa}
  .bb-bc-item b{flex:1;font-size:14px}
  .bb-bc-item small{display:block;font-weight:600;color:#7a2458}
  .bb-bc-item button{min-height:44px;padding:10px 12px;border-radius:999px;border:2px solid #c9a45c;
    background:linear-gradient(135deg,#f7b8d2,#f3dfae);color:#4d1738;font-weight:900;cursor:pointer}
  #bb-boutique-choice .bb-bc-close{width:100%;min-height:44px;border-radius:999px;
    border:1px solid #c9a45c;background:#fff;color:#5b2144;font-weight:800;cursor:pointer}
 `;
 document.head.appendChild(css);
 /* Face caméra : Bella se tourne dans le sens de sa marche */
 var lastLeft=null;
 setInterval(function(){
   var b=document.getElementById('bella'); if(!b)return;
   var left=parseFloat(b.style.left)||50;
   if(lastLeft!==null&&Math.abs(left-lastLeft)>0.5)
     b.style.setProperty('--bb-dir',left<lastLeft?-1:1);
   lastLeft=left;
 },250);
 /* Portes : s'ouvrent quand Bella entre dans Academy / Résidences / Boutique */
 var lastPage='';
 setInterval(function(){
   var active=document.querySelector('.page.active');
   var id=active?active.id:'';
   if(id&&id!==lastPage){
     lastPage=id;
     if(/academy|residences|boutique/.test(id)){
       var door=document.createElement('div');door.className='bb-door';
       door.innerHTML='<i></i><i></i>';active.appendChild(door);
       requestAnimationFrame(function(){requestAnimationFrame(function(){door.classList.add('open')})});
       setTimeout(function(){door.remove()},1300);
     }
   }
 },300);
 /* Boutique : seuls les vêtements affichés en boutique, statut honnête, aucune fausse vente */
 var items=[
  {nom:'Tablier logo BB',statut:'Non confirmé vendable — prix confirmé avant paiement',tenue:'Tablier logo BB'},
  {nom:'Sac logo BB',statut:'Non confirmé vendable — prix confirmé avant paiement',tenue:'Sac logo BB'}
 ];
 window.bbBoutiqueChoice=function(mode){
   var old=document.getElementById('bb-boutique-choice'); if(old)old.remove();
   var panel=document.createElement('div');panel.id='bb-boutique-choice';
   panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Boutique Bella Bay');
   panel.innerHTML='<h3>🛍️ Boutique — se changer ou acheter</h3>'+
    '<p>Les tenues du jeu sont un essayage virtuel. Voici les articles vestimentaires affichés en boutique, avec leur statut réel. Aucune vente sans confirmation écrite avant paiement.</p>'+
    items.map(function(it,i){
      return '<div class="bb-bc-item"><b>'+it.nom+'<small>'+it.statut+'</small></b>'+
      '<button type="button" data-bc="changer" data-i="'+i+'">Se changer</button>'+
      '<button type="button" data-bc="panier" data-i="'+i+'">Ajouter au panier</button></div>';
    }).join('')+'<button type="button" class="bb-bc-close">Fermer</button>';
   document.body.appendChild(panel);
   panel.querySelector('.bb-bc-close').onclick=function(){panel.remove()};
   panel.querySelectorAll('[data-bc]').forEach(function(btn){
     btn.onclick=function(){
       var it=items[parseInt(btn.dataset.i,10)];
       if(btn.dataset.bc==='changer'){
         var badge=document.getElementById('outfit');
         if(badge)badge.textContent=it.tenue;
         panel.querySelector('p').textContent='Bella essaie : '+it.nom+' (essayage virtuel, aucun achat).';
       }else{
         var n=parseInt(localStorage.getItem('bb-panier-demo')||'0',10)+1;
         localStorage.setItem('bb-panier-demo',String(n));
         panel.querySelector('p').textContent=it.nom+' ajouté au panier démo ('+n+'). Statut non confirmé : disponibilité, prix livré et retours confirmés par écrit avant tout paiement. Aucune vente conclue.';
       }
     };
   });
 };
})();

/* Contraste lisible — espace élèves / Academy (2026-12-18).
   Corrige le texte blanc/pâle sur fond rose pâle (note du catalogue
   des vidéos, notes de langue, titres pâles) et la navigation du bas
   invisible. Aucun contenu retiré ni déplacé. */
(function(){
 var page=(location.pathname.split('/').pop()||'').toLowerCase();
 if(page!=='espace-etudiant.html'&&page!=='academie.html'&&page!=='espace-client.html')return;
 var css=document.createElement('style');css.id='bb-contraste-lisible';css.textContent=`
  #catalogue-videos .note,.note{background:#fff0f6!important;color:#4d1738!important;
    border-left:5px solid #c9a45c!important;font-weight:700!important}
  nav.bb-espaces,nav.bottomnav{background:rgba(255,240,247,.98)!important;
    border:2px solid #c9a45c!important;opacity:1!important}
  nav.bb-espaces a,nav.bottomnav a{color:#4d1738!important;opacity:1!important;
    font-weight:900!important;text-shadow:none!important}
  nav.bb-espaces a.actif,nav.bottomnav a.actif{
    background:linear-gradient(90deg,#ff8fc0,#e8b36a)!important;color:#2b0a20!important}
 `;
 document.head.appendChild(css);
 function parseRGB(s){
   var m=String(s||'').match(/rgba?\(([^)]+)\)/g); if(!m)return null;
   var cols=m.map(function(x){
     var p=x.replace(/rgba?\(|\)/g,'').split(',').map(parseFloat);
     return {r:p[0],g:p[1],b:p[2],a:(p.length>3?p[3]:1)};
   }).filter(function(c){return c.a>0.35});
   if(!cols.length)return null;
   var n=cols.length;
   return {r:cols.reduce(function(t,c){return t+c.r},0)/n,
           g:cols.reduce(function(t,c){return t+c.g},0)/n,
           b:cols.reduce(function(t,c){return t+c.b},0)/n};
 }
 function lum(c){
   function f(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)}
   return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b);
 }
 function fondEffectif(el){
   var n=el;
   while(n&&n!==document.documentElement){
     var st=getComputedStyle(n);
     if(st.backgroundImage&&st.backgroundImage.indexOf('url(')>-1)return null;
     var c=parseRGB(st.backgroundImage)||parseRGB(st.backgroundColor);
     if(c)return c;
     n=n.parentElement;
   }
   return {r:255,g:240,b:247};
 }
 function corriger(){
   var els=document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,a,button,span,div,summary,label,td,th,small,strong,em');
   els.forEach(function(el){
     var direct='';
     el.childNodes.forEach(function(n){if(n.nodeType===3)direct+=n.nodeValue});
     if(!direct.trim())return;
     if(el.closest('nav.bb-espaces,nav.bottomnav'))return;
     var fond=fondEffectif(el); if(!fond)return;
     var txt=parseRGB(getComputedStyle(el).color); if(!txt)return;
     var lf=lum(fond),lt=lum(txt);
     var ratio=(Math.max(lf,lt)+0.05)/(Math.min(lf,lt)+0.05);
     if(ratio<4.5){
       el.style.setProperty('color',lf>0.35?'#4d1738':'#fff7fb','important');
       el.style.setProperty('opacity','1','important');
       el.style.setProperty('text-shadow','none','important');
     }
   });
 }
 function lancer(){corriger();setTimeout(corriger,600);setTimeout(corriger,1800)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',lancer);else lancer();
 var timer=null;
 new MutationObserver(function(){
   clearTimeout(timer);timer=setTimeout(corriger,350);
 }).observe(document.documentElement,{childList:true,subtree:true});
})();

/* Retrait demande Samira 2026-12-18 22:46 : image POV mains/pieds
   retiree de l'Academy et de l'espace eleves. Contenu dessous conserve,
   navigation du bas lisible. */
(function(){
 var page=(location.pathname.split('/').pop()||'').toLowerCase();
 if(page!=='academie.html'&&page!=='espace-etudiant.html')return;
 var css=document.createElement('style');css.id='bb-retrait-pov';
 css.textContent='.bb-pov{display:none!important}'+
  'nav.bb-espaces,nav.bottomnav{background:rgba(255,240,247,.98)!important;border:2px solid #c9a45c!important;opacity:1!important}'+
  'nav.bb-espaces a,nav.bottomnav a,nav.bb-espaces a *,nav.bottomnav a *{color:#4d1738!important;opacity:1!important;font-weight:900!important;text-shadow:none!important}'+
  'nav.bb-espaces a.actif,nav.bottomnav a.actif{background:linear-gradient(90deg,#ff8fc0,#e8b36a)!important;color:#2b0a20!important}';
 document.head.appendChild(css);
 function retirer(){document.querySelectorAll('.bb-pov').forEach(function(el){el.remove();});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',retirer);else retirer();
 var essais=0,iv=setInterval(function(){retirer();if(++essais>40)clearInterval(iv);},300);
})();

/* Correction Samira 2026-12-18 22:47 : etapes 2 a 8 de la visite gardees,
   navigation du bas enlevee (Academy / espace eleves). */
(function(){
 var page=(location.pathname.split('/').pop()||'').toLowerCase();
 if(page!=='academie.html'&&page!=='espace-etudiant.html')return;
 var css=document.createElement('style');css.id='bb-sans-nav-bas';
 css.textContent='nav.bb-espaces,nav.bottomnav{display:none!important}body{padding-bottom:0!important}';
 document.head.appendChild(css);
 function retirer(){document.querySelectorAll('nav.bb-espaces,nav.bottomnav').forEach(function(el){el.remove();});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',retirer);else retirer();
 var essais=0,iv=setInterval(function(){retirer();if(++essais>40)clearInterval(iv);},300);
})();

/* Samira 2026-12-19 00:02/00:49 : enlever POV mains/pieds + panneau
   Avancer + nav bas invisible. Academy propre plein ecran, aucun panneau bas.
   Classe visite : image entiere dezoomee, panneau reduit. */
(function(){
 var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
 var css=document.createElement('style');css.id='bb-nettoyage-0049';
 css.textContent=
  'html,body{background:linear-gradient(180deg,#fbd3e4,#f8bfd6 55%,#fbe3cf)!important;overflow-x:hidden!important}'+
  '.bb-pov,.bb-pov-panel,nav.bb-espaces,nav.bottomnav{display:none!important}'+
  'body{padding-bottom:0!important}'+
  '.bb-academy-main{height:100svh!important;background:#ffdce9!important}'+
  '.bb-academy-main img{object-fit:contain!important;object-position:center!important;background:#ffdce9!important}'+
  '.bb-academy-main div{display:none!important}'+
  '#bb-visite-royale .bb-vr-stage{touch-action:pan-y!important;cursor:grab!important}'+'#bb-visite-royale .bb-vr-img{object-fit:contain!important;object-position:50% 42%!important;animation:none!important;max-width:none!important;transform:translate3d(var(--bb-pan,0px),0,0) scale(1.38)!important;transform-origin:50% 42%!important;pointer-events:none!important}'+
  '#bb-visite-royale .bb-vr-stage{background:linear-gradient(180deg,#ffe4f1,#ffd3e7)!important}'+
  '#bb-visite-royale .bb-vr-panel{left:10px!important;right:10px!important;bottom:calc(8px + env(safe-area-inset-bottom))!important;padding:8px 10px!important;max-height:27svh!important;overflow:auto!important;border:2px solid #c9a45c!important;background:rgba(255,250,253,.96)!important}'+
  '#bb-visite-royale .bb-vr-panel h2{font-size:20px!important;margin:0 0 3px!important;color:#571b42!important}'+
  '#bb-visite-royale .bb-vr-panel p{font-size:13px!important;line-height:1.35!important;margin:0 0 7px!important;color:#571b42!important}'+
  '#bb-visite-royale .bb-vr-actions{gap:7px!important}'+
  '#bb-visite-royale .bb-vr-actions button,#bb-visite-royale .bb-vr-actions a{min-height:42px!important;padding:8px 13px!important;border:2px solid #c9a45c!important;color:#4d1738!important;background:#fff7fb!important;font-weight:900!important}'+
  '#bb-visite-royale .bb-vr-actions .main{background:linear-gradient(90deg,#ff8fc4,#f4c27d)!important;color:#2b0a20!important}'+
  '.card,article.card,[class*="cat-"],[class*="categorie"],[class*="category"],[class*="tile"]{border:2px solid #c9a45c!important}'+
  'img{max-width:100%}';
 document.head.appendChild(css);
 function nettoyer(){
   document.querySelectorAll('.bb-pov,nav.bb-espaces,nav.bottomnav').forEach(function(el){el.remove();});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',nettoyer);else nettoyer();
 var n=0,iv=setInterval(function(){nettoyer();if(++n>60)clearInterval(iv);},250);
 new MutationObserver(nettoyer).observe(document.documentElement,{childList:true,subtree:true});
 setTimeout(function(){nettoyer();},15000);
})();
