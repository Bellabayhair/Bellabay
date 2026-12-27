/* Bella accueil 2026-12-27 : une seule entree avec options, logo 3D premium. Bienvenue Academie seulement apres clic Academy (page academie-accueil.html). */
(function(){if(window.__bbEntreePremium)return;var p=location.pathname;if(p!=='/'&&p!=='/index.html')return;if(location.hash)return;window.__bbEntreePremium=true;
function run(){if(document.getElementById('bb-entree-premium'))return;var keep=document.createElement('style');keep.textContent='#bb-home-hero{display:none!important}';document.head.appendChild(keep);document.documentElement.classList.add('bb-entree-on');var d=document.createElement('main');d.id='bb-entree-premium';d.setAttribute('aria-label','Entree Bella Bay');
d.innerHTML='<style>'+
'html.bb-entree-on{overflow:hidden}html.bb-entree-on body>*:not(#bb-entree-premium){display:none!important}'+
'#bb-entree-premium{position:fixed;inset:0;z-index:2147483000;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:28px 18px 34px;box-sizing:border-box;color:#fff;font-family:Georgia,serif;background:radial-gradient(900px 520px at 50% -10%,rgba(255,214,120,.38),transparent 60%),linear-gradient(rgba(10,6,16,.82),rgba(10,6,16,.9)),url(/images/bella-accueil-hero-2026-12-21.png) center/cover no-repeat #120a1c}'+
'.bb-logo3d{perspective:1000px;margin:2px auto 10px}.bb-coin{width:152px;height:152px;margin:auto;border-radius:50%;display:grid;place-items:center;position:relative;transform-style:preserve-3d;animation:bbspin 7s ease-in-out infinite;background:radial-gradient(circle at 32% 26%,#fff6d8 0,#f3d27a 26%,#b8860b 55%,#6e4a05 82%,#3d2703 100%);box-shadow:0 26px 46px rgba(0,0,0,.62),0 10px 0 #5a3c06,0 14px 0 #3d2703,inset 0 3px 8px rgba(255,255,255,.85),inset 0 -14px 24px rgba(0,0,0,.45)}'+
'.bb-coin:before{content:"";position:absolute;inset:10px;border-radius:50%;border:2px solid rgba(255,248,220,.9);box-shadow:inset 0 0 0 5px rgba(110,74,5,.55),0 0 22px rgba(255,214,120,.55)}'+
'.bb-coin:after{content:"";position:absolute;inset:0;border-radius:50%;background:linear-gradient(115deg,transparent 32%,rgba(255,255,255,.55) 47%,transparent 62%);background-size:260% 100%;animation:bbshine 3.6s ease-in-out infinite}'+
'.bb-bb{font-size:64px;font-weight:900;letter-spacing:-4px;color:#fff3cf;text-shadow:1px 1px 0 #a97b12,2px 2px 0 #96700f,3px 3px 0 #82600c,4px 4px 0 #6e4a05,6px 7px 14px rgba(0,0,0,.55);transform:translateZ(34px)}'+
'@keyframes bbspin{0%,100%{transform:rotateY(-19deg) rotateX(7deg)}50%{transform:rotateY(19deg) rotateX(-5deg) translateY(-9px)}}@keyframes bbshine{0%{background-position:120% 0}55%,100%{background-position:-60% 0}}'+
'.bb-name{margin:4px 0 2px;font-size:clamp(38px,7vw,72px);letter-spacing:.14em;font-weight:900;background:linear-gradient(180deg,#fff8df,#f3d27a 48%,#a97b12 72%,#ffe9a8);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 0 rgba(110,74,5,.9)) drop-shadow(0 10px 18px rgba(0,0,0,.55))}'+
'.bb-sub{margin:2px 0 4px;letter-spacing:.28em;text-transform:uppercase;font-size:12px;color:#f3d27a}.bb-choose{margin:8px 0 18px;font-size:clamp(19px,3vw,27px);color:#fff}'+
'.bb-options{display:grid;grid-template-columns:repeat(2,minmax(150px,230px));gap:14px;max-width:500px;width:100%}'+
'.bb-opt{appearance:none;cursor:pointer;text-decoration:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-height:118px;padding:16px 12px;border-radius:20px;border:1px solid rgba(243,210,122,.75);background:linear-gradient(160deg,rgba(255,255,255,.16),rgba(255,255,255,.05));color:#fff;font-family:Georgia,serif;box-shadow:0 16px 30px rgba(0,0,0,.42),inset 0 1px 0 rgba(255,255,255,.45);transition:transform .22s,box-shadow .22s}'+
'.bb-opt:hover,.bb-opt:focus-visible{transform:translateY(-5px) scale(1.02);box-shadow:0 24px 40px rgba(0,0,0,.5),0 0 0 2px rgba(243,210,122,.65),inset 0 1px 0 rgba(255,255,255,.6);outline:none}'+
'.bb-opt .ico{font-size:34px;line-height:1;filter:drop-shadow(0 5px 7px rgba(0,0,0,.5))}.bb-opt b{font-size:21px;letter-spacing:.04em}.bb-opt span{font-size:13px;color:#ffe9a8;line-height:1.35}'+
'.bb-foot{margin-top:20px;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.72)}'+
'@media(max-width:520px){.bb-options{grid-template-columns:1fr 1fr;gap:10px}.bb-opt{min-height:104px;padding:12px 7px}.bb-opt b{font-size:17px}.bb-coin{width:124px;height:124px}.bb-bb{font-size:52px}}'+
'@media(prefers-reduced-motion:reduce){.bb-coin,.bb-coin:after{animation:none}}'+
'</style>'+
'<div class="bb-logo3d" aria-hidden="true"><div class="bb-coin"><div class="bb-bb">BB</div></div></div>'+
'<h1 class="bb-name">BELLA BAY</h1><p class="bb-sub">La beaut\u00e9 sans fronti\u00e8res \u00b7 Qu\u00e9bec</p>'+
'<p class="bb-choose">Choisissez votre entr\u00e9e</p>'+
'<nav class="bb-options" aria-label="Options Bella Bay">'+
'<button type="button" class="bb-opt" id="bb-opt-boutique"><span class="ico">\ud83d\udecd\ufe0f</span><b>Boutique</b><span>Produits &amp; beaut\u00e9</span></button>'+
'<a class="bb-opt" href="/academie-accueil.html"><span class="ico">\ud83c\udf93</span><b>Academy</b><span>Coiffure \u00b7 Esth\u00e9tique \u00b7 Cosm\u00e9tologie</span></a>'+
'<a class="bb-opt" href="/espace-client.html"><span class="ico">\ud83d\udc64</span><b>Espace client</b><span>Mon compte Bella</span></a>'+
'<a class="bb-opt" href="/academy-campus.html"><span class="ico">\ud83c\udfdb\ufe0f</span><b>Campus</b><span>Vie \u00e9tudiante</span></a>'+
'</nav><p class="bb-foot">Une seule entr\u00e9e \u00b7 Quatre univers Bella</p>';
document.body.insertBefore(d,document.body.firstChild);
document.getElementById('bb-opt-boutique').addEventListener('click',function(){document.documentElement.classList.remove('bb-entree-on');d.remove();try{history.replaceState(null,'','#boutique')}catch(e){}var t=document.getElementById('boutique');if(t)t.scrollIntoView({behavior:'smooth'});else window.scrollTo(0,0);});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();
