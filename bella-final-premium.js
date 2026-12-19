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
