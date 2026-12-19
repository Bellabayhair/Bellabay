/* Bella Bay — espace élèves parfait : POV plein écran d’abord.
   Réorganisation de présentation seulement : aucun contenu retiré ni détruit.
   Les anciennes présentations et actions répétées restent accessibles dans
   un panneau repliable juste après le parcours première personne. */
(function(){
  if(document.getElementById('bb-eleve-pov-parfait-style'))return;

  var css=document.createElement('style');
  css.id='bb-eleve-pov-parfait-style';
  css.textContent=`
  html,body{overflow-x:hidden!important}
  body{padding-bottom:calc(76px + env(safe-area-inset-bottom))!important}

  /* 1) On voit ce que Bella regarde et fait : POV vraiment plein écran. */
  .bb-pov{width:100vw!important;height:100svh!important;min-height:0!important;margin:0!important}
  .bb-pov-scene{inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important}
  .bb-pov-shade{background:linear-gradient(180deg,rgba(43,10,32,.30),transparent 30%,transparent 58%,rgba(29,7,22,.82))!important}
  .bb-pov-top{top:calc(8px + env(safe-area-inset-top))!important;left:8px!important;right:8px!important}
  .bb-pov-eye,.bb-pov-skip{min-height:44px;padding:9px 12px!important;font-size:12px!important}
  .bb-pov-dots{top:calc(58px + env(safe-area-inset-top))!important;left:8px!important;right:8px!important;transform:none!important;justify-content:flex-start;overflow-x:auto!important;scrollbar-width:none;padding:2px}
  .bb-pov-dots::-webkit-scrollbar{display:none}
  .bb-pov-dots button{flex:0 0 auto;min-height:36px}
  .bb-pov-body{height:min(34svh,300px)!important}
  .bb-pov-arm{width:min(27vw,170px)!important}
  .bb-pov-legs{width:min(46vw,270px)!important}

  /* Panneau de parole compact : il ne doit plus cacher la scène. */
  .bb-pov-panel{left:10px!important;right:10px!important;bottom:calc(76px + env(safe-area-inset-bottom))!important;max-width:680px!important;max-height:34svh;overflow:auto;padding:12px 14px!important;border-radius:22px!important}
  .bb-pov-k{font-size:10px!important;letter-spacing:.14em!important}
  .bb-pov-t{font-size:clamp(25px,7vw,38px)!important;line-height:1!important;margin:3px 0!important}
  .bb-pov-d{font-size:14px!important;line-height:1.35!important}
  .bb-pov-choices{gap:6px!important;margin-top:8px!important}
  .bb-pov-choices a{min-height:38px;display:inline-flex;align-items:center;padding:7px 10px!important}
  .bb-pov-actions{margin-top:9px!important}
  .bb-pov-next{min-height:50px;padding:11px 10px!important;font-size:15px!important}
  .bb-pov-back{width:50px!important;min-height:50px}

  /* 2) Anciennes présentations/actions répétées : rangées, jamais détruites. */
  .bb-eleve-archive{max-width:1080px;margin:14px auto;padding:0 12px}
  .bb-eleve-archive>summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:13px 16px;border:1px solid rgba(232,179,106,.9);border-radius:22px;background:linear-gradient(135deg,rgba(87,27,63,.96),rgba(43,10,32,.96));color:#ffe9f4;font-weight:900;box-shadow:0 16px 42px rgba(0,0,0,.35)}
  .bb-eleve-archive>summary::-webkit-details-marker{display:none}
  .bb-eleve-archive>summary small{display:block;margin-top:3px;color:#ffd9eb;font-weight:700}
  .bb-eleve-archive>summary:after{content:'＋';flex:none;width:38px;height:38px;display:grid;place-items:center;border-radius:50%;background:linear-gradient(90deg,#ff7fbf,#e8b36a);color:#2b0a20;font-size:24px}
  .bb-eleve-archive[open]>summary:after{content:'−'}
  .bb-eleve-archive-body{padding-top:12px}
  .bb-eleve-archive .bb-game{min-height:min(72svh,680px)!important;height:min(72svh,680px)!important;border-radius:26px}
  .bb-eleve-archive .bb-game-panel{bottom:18px!important;max-height:52%;overflow:auto;padding:14px!important}
  .bb-eleve-archive .bb-game-title{font-size:clamp(30px,8vw,48px)!important}
  .bb-eleve-archive header{border-radius:22px;margin-bottom:12px}
  .bb-eleve-archive .bb-rose-hero figure{margin:0!important}
  .bb-eleve-archive .bb-rose-hero img{width:100%!important;max-height:70svh;object-fit:contain!important;background:#2b0a20}
  .bb-eleve-archive .bb-rose-title h2{font-size:clamp(30px,8vw,48px)!important}
  .bb-eleve-archive .bb-dash-hero h2{font-size:clamp(28px,7vw,42px)!important}

  /* Navigation de l’application : une seule rangée défilante, sans doublon visuel. */
  nav#nav{position:static!important;display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;scrollbar-width:none;gap:8px!important;padding:12px!important;max-width:1080px;margin:0 auto}
  nav#nav::-webkit-scrollbar{display:none}
  nav#nav button{flex:0 0 auto;min-height:48px;white-space:nowrap}

  /* Panier flottant : petit, en haut à droite, jamais sur les boutons du bas. */
  .bb-cart-flottant-parfait{position:fixed!important;top:calc(104px + env(safe-area-inset-top))!important;right:10px!important;bottom:auto!important;left:auto!important;z-index:10025!important;max-width:150px!important;padding:9px 12px!important;border-radius:999px!important;font-size:13px!important;line-height:1!important;box-shadow:0 12px 30px rgba(0,0,0,.42)!important}

  @media(max-width:640px){
    .bb-suivi,.bb-dash-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
    .bb-suivi a,.bb-dash-card{min-height:112px;padding:14px!important}
    .bb-eleve-archive{padding:0 10px}
  }
  @media(max-height:620px){
    .bb-pov-d{display:none}
    .bb-pov-panel{max-height:30svh}
    .bb-pov-body{height:28svh!important}
  }
  `;
  document.head.appendChild(css);

  function rangerDoublons(){
    var pov=document.querySelector('.bb-pov');
    if(!pov||document.querySelector('.bb-eleve-archive'))return !!pov;

    var details=document.createElement('details');
    details.className='bb-eleve-archive';
    details.id='tout-mon-espace-eleves';
    details.innerHTML='<summary><span>💎 Tout mon espace élèves<small>Informations, présentation et actions — rien n’est retiré</small></span></summary><div class="bb-eleve-archive-body"></div>';
    pov.insertAdjacentElement('afterend',details);
    var body=details.querySelector('.bb-eleve-archive-body');

    /* On déplace les nœuds existants, on ne les supprime pas :
       jeu précédent, en-tête, grande image, gros titre Bienvenue,
       première grille de suivis et premier tableau de bord répété. */
    ['.bb-game','header','.bb-rose-hero','.bb-rose-title','.bb-suivi','.bb-dash']
      .forEach(function(sel){
        var el=document.querySelector(sel);
        if(el&&!details.contains(el))body.appendChild(el);
      });

    var skip=pov.querySelector('.bb-pov-skip');
    if(skip){
      skip.textContent='Mes suivis ↓';
      skip.setAttribute('aria-label','Aller directement à mes suivis');
      pov.addEventListener('click',function(e){
        if(e.target!==skip)return;
        e.preventDefault();e.stopPropagation();
        var cible=document.getElementById('bb-eleve-plus-2026')||details;
        cible.scrollIntoView({behavior:'smooth',block:'start'});
      },true);
    }

    function ouvrirSiCible(){
      if(!location.hash)return;
      var cible=null;
      try{cible=document.querySelector(location.hash)}catch(e){}
      if(cible&&details.contains(cible))details.open=true;
    }
    window.addEventListener('hashchange',ouvrirSiCible);
    ouvrirSiCible();
    return true;
  }

  function corrigerPanierEtNav(){
    document.querySelectorAll('nav.bb-espaces a').forEach(function(a){
      var actif=(a.getAttribute('href')||'').indexOf('espace-etudiant')>-1;
      a.classList.toggle('actif',actif);
      if(actif)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    });
    document.querySelectorAll('a,button,div').forEach(function(el){
      if(el.closest('.bb-pov,header,.bb-eleve-archive,nav'))return;
      var txt=(el.textContent||'').trim();
      if(!/^Panier\s*[·•]\s*\d+$/.test(txt))return;
      var pos=getComputedStyle(el).position;
      if(pos==='fixed'||pos==='absolute')el.classList.add('bb-cart-flottant-parfait');
    });
  }

  function init(){
    rangerDoublons();
    corrigerPanierEtNav();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
  else init();

  var mo=new MutationObserver(function(){init()});
  mo.observe(document.body,{childList:true,subtree:true});
  setTimeout(function(){mo.disconnect();init()},12000);
})();

/* Nettoyage demandé par Samira (2026-12-18) : bloc Bienvenue retiré de
   l'affichage principal mais rangé dans le panneau repliable (rien détruit),
   panier flottant masqué, seul le signe clavardage Bella IA reste en haut. */
(function(){
  if(document.getElementById('bb-eleve-nettoyage-style'))return;
  var css=document.createElement('style');
  css.id='bb-eleve-nettoyage-style';
  css.textContent=
  '.bb-cart-flottant-parfait{display:none!important}'+
  '#bb-bella-ia-haut{position:fixed;top:calc(10px + env(safe-area-inset-top));right:10px;z-index:10040;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:9px 14px;border-radius:999px;border:1px solid rgba(232,179,106,.95);background:rgba(43,10,32,.92);color:#ffe9f4;font:800 13px/1 system-ui,sans-serif;text-decoration:none;box-shadow:0 12px 30px rgba(0,0,0,.42)}'+
  '#bb-bella-ia-haut:focus-visible{outline:3px solid #e8b36a;outline-offset:2px}';
  document.head.appendChild(css);

  function nettoyer(){
    /* Bloc Bienvenue + boutons + note langue : déplacé, pas détruit. */
    var bloc=document.querySelector('#acces-eleves > .carte');
    if(bloc && !bloc.dataset.bbRange){
      var archive=document.querySelector('.bb-eleve-archive-body');
      if(archive){ bloc.dataset.bbRange='1'; archive.appendChild(bloc); }
    }
    /* Panier flottant : masqué partout sur cette page. */
    document.querySelectorAll('a,button,div').forEach(function(el){
      if(el.id==='bb-bella-ia-haut')return;
      var txt=(el.textContent||'').trim();
      if(!/^Panier\s*[·•]\s*\d+$/.test(txt))return;
      var pos=getComputedStyle(el).position;
      if(pos==='fixed'||pos==='absolute')el.style.setProperty('display','none','important');
    });
    /* Signe clavardage Bella IA, en haut seulement. */
    if(!document.getElementById('bb-bella-ia-haut')){
      var a=document.createElement('a');
      a.id='bb-bella-ia-haut';
      a.href='#app';
      a.setAttribute('aria-label','Clavardage Bella IA — aide écrite');
      a.textContent='💬 Bella IA';
      document.body.appendChild(a);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',nettoyer);
  else nettoyer();
  var mo=new MutationObserver(nettoyer);
  mo.observe(document.body,{childList:true,subtree:true});
  setTimeout(function(){mo.disconnect();nettoyer()},12000);
})();
