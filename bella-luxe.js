/* Bella Bay — Couche LUXE : lumière du hero + révélations au défilement.
   Léger, sans bibliothèque externe, désactivé si mouvement réduit. */
(function () {
  var calme = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Halo lumineux du hero qui suit la souris (ordinateur seulement) */
  var hero = document.querySelector(".hero");
  if (hero && !calme && window.matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty("--bb-lx", ((e.clientX - r.left) / r.width * 100) + "%");
      hero.style.setProperty("--bb-ly", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  }
  /* Révélation élégante des sections et cartes au défilement */
  var cibles = document.querySelectorAll(".section-title, .bb-review-card, .bb-rec-card, .bb-fav-card, .bb-sub-card, .bb-pinky-trend-card, .bb-pinky-box-card");
  if (!("IntersectionObserver" in window) || calme) {
    cibles.forEach(function (el) { el.classList.add("bb-luxe-visible"); });
    return;
  }
  cibles.forEach(function (el) { el.classList.add("bb-luxe-reveal"); });
  var obs = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("bb-luxe-visible"); obs.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  cibles.forEach(function (el) { obs.observe(el); });
  /* Filet lisibilite 2026-12-27 : rien ne reste invisible si l'observateur tarde. */
  setTimeout(function(){cibles.forEach(function(el){el.classList.add("bb-luxe-visible");});},1500);
})();

/* Bella Bay Academy EN PREMIER, Campus JUSTE A COTE, dans l'encadre
   dore de l'accueil. Correction 2026-12-18 : attente du DOM, recherche
   du vrai bouton Boutique (texte ou lien), style dore garanti,
   reinsertion si la page retire un bouton. Academy -> academie.html,
   Campus -> academy-campus.html (section Academy a gauche, Campus a
   cote, puis ENTRER vers campus.html). Base intacte, rien d'autre touche. */
(function () {
  "use strict";
  function texte(el){return (el.textContent||"").replace(/\s+/g," ").trim().toLowerCase();}
  function trouverBoutique(){
    var liens=document.querySelectorAll("a,button");
    for(var i=0;i<liens.length;i++){
      var t=texte(liens[i]);
      if(t.indexOf("découvrir la boutique")!==-1||t.indexOf("decouvrir la boutique")!==-1||t==="discover the shop") return liens[i];
    }
    return null;
  }
  function bouton(href,attr,label,boutique){
    var a=document.createElement("a");
    a.href=href;
    a.setAttribute(attr,"1");
    a.textContent=label;
    if(boutique&&boutique.className) a.className=boutique.className;
    a.style.cssText="display:flex;align-items:center;justify-content:center;gap:8px;"+
      "background:linear-gradient(135deg,#f3dfae,#d9b96a);color:#111!important;"+
      "border:2px solid #c9a45c;border-radius:999px;padding:16px 28px;"+
      "font:700 15px Montserrat,Arial,sans-serif;letter-spacing:.12em;"+
      "text-transform:uppercase;text-decoration:none;text-align:center;"+
      "box-shadow:0 10px 28px rgba(0,0,0,.28);margin:0 auto 14px;max-width:100%;box-sizing:border-box";
    a.addEventListener("click",function(){
      if(typeof window.bbWelcomeAudio==="function"){try{window.bbWelcomeAudio();}catch(e){}}
    });
    return a;
  }
  function poser(){
    /* Accueil fusionné 2026-12-23 : le hero contient déjà ses actions
       (Boutique / Academy / Digital). Ne pas injecter de boutons
       supplémentaires quelques secondes après l'affichage. */
    if(document.querySelector(".hero .bb-ctas")) return true;
    var academy=document.querySelector("[data-bb-academy-accueil]");
    var campus=document.querySelector("[data-bb-campus-accueil]");
    if(academy&&campus) return true;
    var boutique=trouverBoutique();
    var conteneur=document.querySelector(".hero-buttons")||(boutique&&boutique.parentElement)||(academy&&academy.parentElement);
    if(!conteneur) return false;
    if(!academy){
      academy=bouton("/academie.html","data-bb-academy-accueil","\uD83C\uDF93 Bella Bay Academy",boutique);
      if(boutique&&boutique.parentElement===conteneur) conteneur.insertBefore(academy,boutique);
      else conteneur.insertBefore(academy,conteneur.firstChild);
    }
    if(!campus){
      campus=bouton("/academy-campus.html","data-bb-campus-accueil","\uD83C\uDF34 Bella Bay Campus",boutique);
      /* Campus juste a cote / juste apres Academy, avant Boutique. */
      if(academy.parentElement===conteneur) conteneur.insertBefore(campus,academy.nextSibling);
      else if(boutique&&boutique.parentElement===conteneur) conteneur.insertBefore(campus,boutique);
      else conteneur.appendChild(campus);
    }
    return true;
  }
  function menu(){
    var nav=document.querySelector("nav");
    var academy=nav&&nav.querySelector('a[data-i18n="nav.academie"]');
    var bloc=academy&&academy.closest?academy.closest("span.bb-dropdown"):null;
    if(nav&&bloc&&nav.firstElementChild!==bloc) nav.insertBefore(bloc,nav.firstChild);
  }
  function lancer(){
    poser(); menu();
    /* Perf 2026-12-27 : poser() rescannait tous les liens/boutons
       toutes les 300 ms (40 fois) + à chaque mutation du body pendant
       20 s. Même fonction, bornée : arrêt dès que poser() réussit,
       observateur débouncé débranché après 8 s. */
    var essais=0;
    var iv=setInterval(function(){ essais++; if(poser()){ menu(); clearInterval(iv); return; } menu(); if(essais>16) clearInterval(iv); },400);
    if(window.MutationObserver&&document.body){
      var minuteurObs=null;
      var obs=new MutationObserver(function(){
        if(document.querySelector(".hero .bb-ctas")){ obs.disconnect(); return; }
        if(!document.querySelector("[data-bb-academy-accueil]")||!document.querySelector("[data-bb-campus-accueil]")){
          clearTimeout(minuteurObs); minuteurObs=setTimeout(poser,500);
        }
      });
      obs.observe(document.body,{childList:true,subtree:true});
      setTimeout(function(){obs.disconnect();},8000);
    }
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",lancer);
  else lancer();
})();

/* Bella IA service clientele 24/24 — chargee partout sauf Campus et Ecole
   (le widget s'exclut lui-meme de ces pages). 2026-12-18. */
(function () {
  if (document.querySelector('script[src$="bella-ia-24.js"]')) return;
  var s = document.createElement("script");
  s.src = "/bella-ia-24.js";
  s.defer = true;
  document.head.appendChild(s);
})();


/*BB-FINAL-PREMIUM-LOADER*/(function(){if(document.querySelector('script[src*="bella-final-premium"]'))return;var s=document.createElement('script');s.src='bella-final-premium.js?v=20261223-tiroir1';s.defer=true;document.body.appendChild(s);})();



/*BB-FOND-ROSE-POUDRE-BEBE*/(function(){var st=document.createElement('style');st.textContent='html,body{background:linear-gradient(180deg,#f8cdd9 0%,#fbdce6 45%,#f7c9d8 100%)!important}';document.head.appendChild(st);})();

/* Retrait demande Samira 2026-12-18 22:19 : couche hero coordonnee
   Bienvenue chez Bella Bay + boutons + MUET retiree de l'accueil.
   Accueil actuel dessous intact, rien d'autre touche. */
(function(){
  var page=(location.pathname.split('/').pop()||'index.html').toLowerCase(); if(!page)page='index.html';
  if(page!=='index.html')return;
  var st=document.createElement('style');
  st.textContent='.bb-coord,#bbAudioFloat{display:none!important}';
  document.head.appendChild(st);
  function retirer(){
    document.querySelectorAll('.bb-coord,#bbAudioFloat').forEach(function(el){el.remove();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',retirer);else retirer();
  var essais=0,iv=setInterval(function(){retirer();if(++essais>10)clearInterval(iv);},400); /* perf: était 40x300ms */
})();

/* Logo officiel BB coquillage exact — remplace faux B seul, partout visible accueil */
(function(){var LOGO="data:image/jpeg;base64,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";
var st=document.createElement('style');st.textContent='.logo-circle,.bb-logo-badge,.bb-price-card-logo{object-fit:contain!important;background:#fff!important;border-radius:50%!important} .logo-circle{width:54px!important;height:54px!important}';
document.head.appendChild(st);
function fix(){document.querySelectorAll('.logo-circle,.bb-logo-badge,.bb-price-card-logo,img[src*="bella-bay-logo-badge"],img[src*="logo-bb"]').forEach(function(el){if(el.src!==LOGO)el.src=LOGO;el.alt='Logo officiel Bella Bay — coquillage avec les deux B';});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
var n=0,iv=setInterval(function(){fix();if(++n>10)clearInterval(iv);},500);
/* Perf 2026-12-27 : observateur logo permanent sur tout le document ->
   débouncé et débranché après 15 s, même correction du logo. */
var __bbLogoMinuteur=null;
var __bbLogoObs=new MutationObserver(function(){clearTimeout(__bbLogoMinuteur);__bbLogoMinuteur=setTimeout(fix,600);});
__bbLogoObs.observe(document.documentElement,{childList:true,subtree:true});
setTimeout(function(){__bbLogoObs.disconnect();},15000);
})();
