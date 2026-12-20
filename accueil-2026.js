/* Ancien héros retiré le 2026-12-19 : le héros est maintenant dans index.html. */
(function(){var x=document.getElementById("bb-accueil-2026");if(x)x.remove();})();
/* Accueil 2026-12-20 : image Academy translucide en arriere-plan, legerement poudre, petit reflet, pas trop rose. Boutons Voir Academy / Voir Boutique. Panier rose dans une zone libre, sans couvrir le contenu. Reste inchange. */
(function(){
function txt(e){return (e&&e.textContent||'').replace(/\s+/g,' ').trim();}
function style(){
 if(document.getElementById('bb-academy-bg-style'))return;
 var s=document.createElement('style');s.id='bb-academy-bg-style';
 s.textContent=".bb-hero-academy{position:relative!important;isolation:isolate;overflow:hidden;padding-bottom:208px!important;background:linear-gradient(112deg,rgba(255,253,253,.60) 0%,rgba(251,240,243,.50) 42%,rgba(255,255,255,.62) 100%),url('/images/academy-hero-20261219.webp') center 16%/cover no-repeat!important}"
 +".bb-hero-academy::after{content:'';position:absolute;inset:0;z-index:0;pointer-events:none;background:linear-gradient(115deg,transparent 58%,rgba(255,255,255,.38) 72%,transparent 86%)}"
 +".bb-hero-academy>*{position:relative;z-index:1}"
 +"body .bb-hero-academy a.bb-voir,body .bb-hero-academy button.bb-voir{text-transform:none!important;letter-spacing:.01em}"
 +".bb-panier-rose{position:fixed!important;left:auto!important;right:12px!important;bottom:calc(86px + env(safe-area-inset-bottom))!important;width:auto!important;max-width:calc(100vw - 24px)!important;transform:none!important;z-index:9999!important}"
 +"html{scroll-padding-bottom:104px}body{padding-bottom:176px!important}"
 +".bb-hero-academy::before{content:''!important;position:absolute!important;inset:0!important;z-index:0!important;pointer-events:none!important;background:linear-gradient(112deg,rgba(255,253,253,.60) 0%,rgba(251,240,243,.50) 42%,rgba(255,255,255,.62) 100%),url('/images/academy-hero-20261219.webp') center 16%/cover no-repeat!important}.bb-hero-academy *:not(a):not(button){background-color:transparent!important;background-image:none!important}.bb-hero-academy .bb-hero-academy{padding-bottom:0!important}@media(min-width:768px){.bb-hero-academy{padding-bottom:88px!important}}";
 document.head.appendChild(s);
}
function hero(){
 var hs=document.querySelectorAll('h1'),h=null,i;
 for(i=0;i<hs.length;i++){if(/beaut.*adresse|art de la beaut/i.test(txt(hs[i]))){h=hs[i];break;}}
 if(!h)return null;
 var el=h,best=null,maxH=Math.max(980,window.innerHeight*1.7);
 while(el&&el!==document.body){
  var t=txt(el);
  if(el.tagName!=='MAIN'&&/ACADEMY/i.test(t)&&/BOUTIQUE/i.test(t)&&t.length<950&&el.getBoundingClientRect().height<=maxH)best=el;
  el=el.parentElement;
 }
 return best;
}
function rename(el,label){
 if(!el)return;el.classList.add('bb-voir');el.style.setProperty('text-transform','none','important');var sp=el.querySelectorAll('*');for(var q=0;q<sp.length;q++)sp[q].style.setProperty('text-transform','none','important');
 var done=false;
 (function walk(n){if(done)return;for(var i=0;i<n.childNodes.length;i++){var c=n.childNodes[i];if(c.nodeType===3&&/[A-Za-z]/.test(c.nodeValue)){c.nodeValue=label;done=true;return;}if(c.nodeType===1)walk(c);}})(el);
 if(!done)el.textContent=label;
}
function cart(){
 var els=document.querySelectorAll('a,button,div,span'),found=null,i;
 for(i=0;i<els.length;i++){
  var t=txt(els[i]);
  if(t.length<24&&/Panier\s*[\u00b7\u2022\-]?\s*\d*$/.test(t)&&els[i].getBoundingClientRect().width>0){found=els[i];break;}
 }
 if(found){
  var el=found;
  for(i=0;i<5&&el&&el!==document.body;i++){
   if(window.getComputedStyle(el).position==='fixed')break;
   if(el.tagName==='A'||el.tagName==='BUTTON')break;
   el=el.parentElement;
  }
  if(el&&el!==document.body)el.classList.add('bb-panier-rose');
  var fab=document.querySelector('.bb-cart-fab');
  if(fab&&fab!==el)fab.style.setProperty('display','none','important');
  return true;
 }
 var fab2=document.querySelector('.bb-cart-fab');
 if(fab2){fab2.classList.add('bb-panier-rose');return true;}
 return false;
}
function run(){
 style();
 var he=hero(),ok=false;
 if(he){
  he.classList.add('bb-hero-academy');var hp=he.parentElement;if(hp&&(hp.tagName==='SECTION'||hp.tagName==='DIV')&&txt(hp).length<1200&&hp.getBoundingClientRect().height<=Math.max(1100,window.innerHeight*1.9))hp.classList.add('bb-hero-academy');
  var imgs=he.querySelectorAll('img[src*="academy-hero"]');
  for(var i=0;i<imgs.length;i++){
   var p=imgs[i].parentElement;
   imgs[i].style.setProperty('display','none','important');
   if(p&&p!==he&&txt(p)===''&&p.querySelectorAll('a,button').length===0)p.style.setProperty('display','none','important');
  }
  var deco=he.querySelectorAll('[class*="coffret"],[id*="coffret"]');
  for(var j=0;j<deco.length;j++){if(txt(deco[j])==='')deco[j].style.setProperty('display','none','important');}
  var btns=he.querySelectorAll('a,button'),ac=null,bo=null;
  for(var k=0;k<btns.length;k++){
   var t=txt(btns[k]);
   if(!ac&&/ACADEMY/i.test(t)&&!/CAMPUS/i.test(t))ac=btns[k];
   if(!bo&&/BOUTIQUE/i.test(t))bo=btns[k];
  }
  rename(ac,'Voir Academy');rename(bo,'Voir Boutique');
  if(ac&&bo&&ac.parentElement===bo.parentElement&&ac!==bo)ac.parentElement.insertBefore(ac,bo);
  ok=!!(ac&&bo);
 }
 return ok&&cart();
}
var tries=0;
var timer=setInterval(function(){tries++;if(run()||tries>30)clearInterval(timer);},400);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
