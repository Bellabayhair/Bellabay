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
    var essais=0;
    var iv=setInterval(function(){ essais++; poser(); menu(); if(essais>40) clearInterval(iv); },300);
    if(window.MutationObserver&&document.body){
      var obs=new MutationObserver(function(){ if(!document.querySelector("[data-bb-academy-accueil]")||!document.querySelector("[data-bb-campus-accueil]")) poser(); });
      obs.observe(document.body,{childList:true,subtree:true});
      setTimeout(function(){obs.disconnect();},20000);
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


/*BB-FINAL-PREMIUM-LOADER*/(function(){if(document.querySelector('script[src*="bella-final-premium"]'))return;var s=document.createElement('script');s.src='bella-final-premium.js?v=panier-rose-or-2120';s.defer=true;document.body.appendChild(s);})();



/*BB-PARCOURS-ACCUEIL-DEZOOME*/(function(){var p=location.pathname;if(!(p==='/'||/index\.html$/.test(p)))return;function poser(){if(document.getElementById('parcours-bella')||!document.body)return;var sec=document.createElement('section');sec.id='parcours-bella';sec.setAttribute('aria-label','Parcours Bella Bay');sec.style.cssText='background:linear-gradient(180deg,#f9d3df,#fff0f6);padding:14px 12px 18px;border-bottom:2px solid #d4af37';sec.innerHTML='<h2 style="margin:0 auto 10px;text-align:center;font-family:Georgia,serif;color:#57152f;font-size:clamp(22px,5vw,36px)">Bella Bay — le parcours</h2><iframe title="Parcours Bella Bay dézoomé" src="campus-scenes.html?v=dezoome-accueil-2140" loading="lazy" style="display:block;width:min(1180px,100%);height:min(76svh,700px);min-height:430px;margin:0 auto;border:2px solid #d4af37;border-radius:22px;background:#f7c9d8;box-shadow:0 18px 45px rgba(87,21,47,.18)"></iframe>';document.body.insertBefore(sec,document.body.firstChild);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',poser);else poser();})();

/*BB-FOND-ROSE-POUDRE-BEBE*/(function(){var st=document.createElement('style');st.textContent='html,body{background:linear-gradient(180deg,#f8cdd9 0%,#fbdce6 45%,#f7c9d8 100%)!important}';document.head.appendChild(st);})();
