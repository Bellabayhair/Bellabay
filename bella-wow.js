/* Bella Bay — Designer WOW 2035. Ajout seulement : aucun contenu, produit ou lien retiré.
   Rose poudré bébé dominant, champagne/or rosé, photoréaliste premium, texte lisible. */
(function(){
"use strict";
if(document.getElementById('bb-wow'))return;
var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();if(!page)page='index.html';
var conf={
 'index.html':['BELLA BAY','Reine de la beauté, ça commence par ici.','Beauté futuriste · Academy · Campus · Boutique','🎓 Entrer à l’Academy','academie.html','🌴 Découvrir le campus','campus.html'],
 'campus.html':['BELLA BAY CAMPUS','Ta vie virtuelle commence ici.','Campus tropical 2035 · Résidences · Academy · Beach Club','🎓 Aller à l’Academy','academie.html','💎 Mon espace élèves','espace-etudiant.html'],
 'academie.html':['BELLA BAY ACADEMY','Bella te donne le cours.','Beauté futuriste · 884 h · 32 cours · 21 modules','💎 Entrer comme élève','espace-etudiant.html','🌴 Voir le campus','campus.html'],
 'espace-etudiant.html':['TON ESPACE ÉLÈVES','Bienvenue, future reine.','Classe · Suivis · Examens · Cafétéria · Vie privée','🎓 Retour à l’Academy','academie.html','🌴 Campus','campus.html'],
 'espace-client.html':['ESPACE CLIENT','Bella IA t’accueille.','Pinky veille en arrière, sécurité 24/24','🛍️ Boutique','boutique-client-eleve.html','🎓 Academy','academie.html'],
 'boutique-client-eleve.html':['BELLA BAY BOUTIQUE','Le luxe, en rose poudré.','Ajouter au panier · Confirmation écrite avant paiement','🎓 Academy','academie.html','🌴 Campus','campus.html'],
 'parcours-guide.html':['TON PARCOURS','Accompagnée, du début à la fin.','Cliente et élève · Toute l’équipe en arrière','🎓 Academy','academie.html','🛍️ Boutique','boutique-client-eleve.html'],
 'univers-bella-bay.html':['UNIVERS BELLA BAY','Un monde. Toutes tes envies.','Academy · Campus · Boutique · Social · Résidences','🌴 Entrer au campus','campus.html','🎓 Academy','academie.html']
}[page]||['BELLA BAY','Reine de la beauté, ça commence par ici.','Premium · Futuriste · 2035','🎓 Academy','academie.html','🌴 Campus','campus.html'];

var css=document.createElement('style');css.id='bb-wow-style';css.textContent=[
':root{--bb-baby:#ffd9ea;--bb-baby2:#fff0f7;--bb-rose:#ef6fae;--bb-plum:#571b42;--bb-champ:#f4c27d;--bb-gold:#d9a441}',
'html{scroll-behavior:smooth}body{background:linear-gradient(180deg,#fff7fb,#ffe4f1 45%,#fff8f1)!important;color:var(--bb-plum);overflow-x:hidden}',
'::selection{background:#ff9fcb;color:#571b42}',
'/* HERO WOW première impression */',
'#bb-wow{position:relative;isolation:isolate;min-height:min(88svh,820px);display:flex;align-items:flex-end;overflow:hidden;border-radius:0 0 42px 42px;margin:0 0 26px;background:linear-gradient(160deg,#ffb7d9,#ffe9cf);box-shadow:0 34px 90px rgba(190,80,135,.35);font-family:Montserrat,Arial,sans-serif}',
'#bb-wow .bb-wow-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 32%;transform:scale(1.06);animation:bbKen 18s ease-in-out infinite alternate;z-index:-2}',
'@keyframes bbKen{from{transform:scale(1.05) translateY(0)}to{transform:scale(1.14) translateY(-2%)}}',
'#bb-wow:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(255,217,234,.06) 30%,rgba(87,27,66,.18) 58%,rgba(87,27,66,.72)),radial-gradient(circle at 82% 12%,rgba(255,255,255,.75),transparent 34%)}',
'#bb-wow .bb-wow-in{width:min(1120px,100%);margin:0 auto;padding:96px 22px 42px;color:#fff}',
'.bb-wow-k{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;background:rgba(255,255,255,.88);color:#7a2458;font-size:12px;font-weight:1000;letter-spacing:.22em;text-transform:uppercase;box-shadow:0 10px 30px rgba(0,0,0,.18)}',
'#bb-wow h1{font-family:Georgia,"Times New Roman",serif;font-weight:700;font-size:clamp(46px,11vw,104px);line-height:.94;margin:18px 0 10px;color:#fff;text-shadow:0 6px 34px rgba(87,27,66,.55);max-width:12ch}',
'#bb-wow p{font-size:clamp(16px,3.6vw,22px);line-height:1.45;margin:0 0 24px;color:#fff5fa;text-shadow:0 3px 18px rgba(87,27,66,.6);font-weight:700}',
'.bb-wow-cta{display:flex;flex-wrap:wrap;gap:12px}',
'.bb-wow-cta a{display:inline-flex;align-items:center;justify-content:center;min-height:56px;padding:15px 24px;border-radius:999px;text-decoration:none;font-weight:1000;font-size:16px;transition:transform .25s ease,box-shadow .25s ease}',
'.bb-wow-cta a:first-child{background:linear-gradient(90deg,#ff8fc4,#f4c27d);color:#571b42!important;box-shadow:0 18px 44px rgba(239,111,174,.5)}',
'.bb-wow-cta a:last-child{background:rgba(255,255,255,.92);color:#7a2458!important;border:1px solid rgba(244,194,125,.9)}',
'.bb-wow-cta a:hover,.bb-wow-cta a:focus-visible{transform:translateY(-3px);outline:3px solid #fff;outline-offset:3px}',
'.bb-wow-scroll{margin-top:26px;font-size:12px;letter-spacing:.3em;text-transform:uppercase;color:#ffe4f1;font-weight:1000;animation:bbFloat 2.2s ease-in-out infinite}',
'@keyframes bbFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}',
'.bb-spark{position:absolute;border-radius:50%;background:radial-gradient(circle,#fff,rgba(255,183,217,.15) 65%,transparent);pointer-events:none;animation:bbSpark 5s ease-in-out infinite}',
'@keyframes bbSpark{0%,100%{opacity:.25;transform:translateY(0) scale(1)}50%{opacity:.95;transform:translateY(-26px) scale(1.35)}}',
'/* Lisibilité : cartes claires texte prune, prix visibles, très peu bourgogne */',
'h1,h2,h3{letter-spacing:-.01em}',
'[class*="card"],[class*="product"],[class*="produit"],article{border-radius:26px}',
'.bb-wow-light{background:linear-gradient(150deg,#fffafd,#ffd9ea 58%,#ffe9cf)!important;color:#571b42!important;border:1px solid rgba(232,179,106,.75)!important;box-shadow:0 20px 54px rgba(190,80,135,.2)!important}',
'.bb-wow-light h1,.bb-wow-light h2,.bb-wow-light h3,.bb-wow-light h4,.bb-wow-light p,.bb-wow-light li,.bb-wow-light small,.bb-wow-light span{color:#571b42!important;text-shadow:none!important}',
'.bb-wow-fix{color:#571b42!important;text-shadow:none!important}',
'[class*="price"],[class*="prix"],.price,.prix{color:#7a2458!important;background:#fff!important;border:1px solid #ffc7e2!important;border-radius:999px!important;padding:5px 12px!important;font-weight:1000!important;text-shadow:none!important;display:inline-block}',
'button,a{ -webkit-tap-highlight-color:transparent }',
'.bb-wow-buy{background:linear-gradient(90deg,#ff8fc4,#f4c27d)!important;color:#571b42!important;border:1px solid #e8b36a!important;border-radius:999px!important;min-height:52px!important;padding:14px 24px!important;font-weight:1000!important;box-shadow:0 16px 38px rgba(239,111,174,.42)!important;text-shadow:none!important}',
'.bb-wow-buy:hover{filter:brightness(1.05)}',
'/* Cartes vides habillées image de fond dégradée */',
'.bb-wow-empty{position:relative;overflow:hidden;background:linear-gradient(150deg,#fffafd,#ffd9ea 55%,#d9f6ff)!important;min-height:190px}',
'.bb-wow-empty:before{content:"✦";display:flex;align-items:center;justify-content:center;min-height:96px;margin:0 0 12px;border-radius:22px;background:radial-gradient(circle at 30% 20%,#fff,transparent 42%),linear-gradient(135deg,#ff9fcb,#f4c27d 60%,#9fe8ff);color:#fff;font-size:44px;text-shadow:0 4px 20px rgba(87,27,66,.4)}',
'/* Panier intégré, jamais sur les boutons */',
'.bb-wow-panier{position:fixed!important;top:calc(10px + env(safe-area-inset-top))!important;right:10px!important;bottom:auto!important;left:auto!important;z-index:9999!important;max-width:150px!important;padding:10px 14px!important;border-radius:999px!important;background:linear-gradient(90deg,#fff,#ffd9ea)!important;color:#571b42!important;border:1px solid #e8b36a!important;font-weight:1000!important;box-shadow:0 14px 36px rgba(190,80,135,.35)!important}',
'/* Nav bas propre horizontale */',
'.bb-wow-nav{height:64px!important;max-height:64px!important;display:flex!important;flex-direction:row!important;align-items:stretch!important;overflow:hidden!important}',
'.bb-wow-nav>*{flex:1 1 0!important;min-width:0!important;display:flex!important;align-items:center!important;justify-content:center!important;text-align:center!important;font-size:13px!important;padding:6px 2px!important;white-space:nowrap!important}',
'/* Révélation douce */',
'.bb-wow-reveal{opacity:0;transform:translateY(26px);transition:opacity .7s ease,transform .7s ease}',
'.bb-wow-reveal.bb-wow-on{opacity:1;transform:none}',
'img{max-width:100%}',
'@media(max-width:760px){#bb-wow{min-height:82svh;border-radius:0 0 32px 32px}#bb-wow .bb-wow-in{padding:84px 18px 34px}.bb-wow-cta a{flex:1 1 100%}}',
'@media(prefers-reduced-motion:reduce){#bb-wow .bb-wow-img,.bb-wow-scroll,.bb-spark{animation:none}.bb-wow-reveal{opacity:1;transform:none;transition:none}html{scroll-behavior:auto}}'
].join('\n');
document.head.appendChild(css);

/* Hero : réutilise la plus grande image déjà présente sur la page (aucune photo changée) */
function bestImg(){
 var imgs=[].slice.call(document.images).filter(function(i){return i.src&&i.naturalWidth>500});
 imgs.sort(function(a,b){return b.naturalWidth*b.naturalHeight-a.naturalWidth*a.naturalHeight});
 if(imgs[0])return imgs[0].src;
 var any=document.querySelector('img[src^="data:image"]');return any?any.src:'';
}
var hero=document.createElement('header');hero.id='bb-wow';hero.setAttribute('aria-label',conf[0]);
var src=bestImg();
hero.innerHTML=(src?'<img class="bb-wow-img" alt="" aria-hidden="true">':'')
 +'<div class="bb-wow-in"><span class="bb-wow-k">✦ '+conf[0]+' · 2035</span>'
 +'<h1>'+conf[1]+'</h1><p>'+conf[2]+'</p>'
 +'<div class="bb-wow-cta"><a href="'+conf[4]+'">'+conf[3]+'</a><a href="'+conf[6]+'">'+conf[5]+'</a></div>'
 +'<div class="bb-wow-scroll">Découvrir ↓</div></div>';
if(src)hero.querySelector('.bb-wow-img').src=src;
for(var i=0;i<14;i++){var s=document.createElement('span');s.className='bb-spark';var z=6+Math.random()*16;s.style.cssText='width:'+z+'px;height:'+z+'px;left:'+(Math.random()*96)+'%;top:'+(Math.random()*70)+'%;animation-delay:'+(Math.random()*4)+'s';hero.appendChild(s)}
document.body.insertBefore(hero,document.body.firstChild);

/* Contraste : fond bourgogne/sombre de carte -> rose poudré ; texte clair sur fond clair -> prune */
function rgb(c){var m=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(c||'');return m?[+m[1],+m[2],+m[3],m[4]===undefined?1:+m[4]]:null}
function lum(v){return (0.2126*v[0]+0.7152*v[1]+0.0722*v[2])/255}
function bgOf(el){var n=el;while(n&&n!==document.body){var b=rgb(getComputedStyle(n).backgroundColor);if(b&&b[3]>0.55)return b;n=n.parentElement}return [255,240,247,1]}
document.querySelectorAll('[class*="card"],[class*="product"],[class*="produit"],article,section').forEach(function(el){
 if(el.closest('#bb-wow'))return;
 var b=bgOf(el);
 if(lum(b)<0.32&&el.textContent.trim().length>20)el.classList.add('bb-wow-light');
 if(!el.querySelector('img,video')&&/card|product|produit/i.test(el.className||'')&&el.textContent.trim().length>10&&el.textContent.trim().length<260)el.classList.add('bb-wow-empty');
});
document.querySelectorAll('h1,h2,h3,h4,p,li,small,span,div').forEach(function(el){
 if(el.closest('#bb-wow')||el.children.length>3)return;
 var t=(el.textContent||'').trim();if(!t||t.length>400)return;
 var fg=rgb(getComputedStyle(el).color);if(!fg)return;
 var bg=bgOf(el);
 if(Math.abs(lum(fg)-lum(bg))<0.34)el.classList.add('bb-wow-fix');
});
/* Boutons panier + panier flottant + nav bas */
document.querySelectorAll('a,button').forEach(function(el){
 var t=(el.textContent||'').replace(/\s+/g,' ').trim();
 if(/ajouter au panier/i.test(t))el.classList.add('bb-wow-buy');
});
document.querySelectorAll('a,button,div').forEach(function(el){
 var t=(el.textContent||'').replace(/\s+/g,' ').trim();
 if(/^Panier\s*[·•-]?\s*\d+$/i.test(t)&&getComputedStyle(el).position==='fixed')el.classList.add('bb-wow-panier');
});
document.querySelectorAll('nav,footer').forEach(function(el){
 var st=getComputedStyle(el);
 if(st.position==='fixed'&&el.getBoundingClientRect().bottom>innerHeight-90&&el.querySelectorAll('a,button').length>=3)el.classList.add('bb-wow-nav');
});
/* Révélation au défilement */
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var targets=document.querySelectorAll('section,[class*="card"]');
if('IntersectionObserver' in window&&!calm){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('bb-wow-on');io.unobserve(e.target)}})},{threshold:.08});
 targets.forEach(function(el){if(!el.closest('#bb-wow')){el.classList.add('bb-wow-reveal');io.observe(el)}});
 setTimeout(function(){document.querySelectorAll('.bb-wow-reveal').forEach(function(el){el.classList.add('bb-wow-on')})},3500);
}
})();
