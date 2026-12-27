/* Bella Bay - Galerie produit zoom lightbox (2026-12-27) */
(function(){
'use strict';
if(window.__bbGalerieZoom)return;window.__bbGalerieZoom=1;
var SEL='.bb-photo img,.bb-galerie img,img[data-bb-zoom],.product-card img,.produit-card img';
var css='.bb-photo{position:relative}.bb-zoom-btn{position:absolute;top:12px;right:12px;z-index:5;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 4px 16px rgba(0,0,0,.25);font-size:20px;cursor:pointer;line-height:1}.bb-zoom-btn:hover{transform:scale(1.08)}.bb-photo img{cursor:zoom-in;transition:transform .35s ease}.bb-photo:hover img{transform:scale(1.03)}'
+'#bb-lightbox{position:fixed;inset:0;z-index:99999;background:rgba(10,6,12,.94);display:none;align-items:center;justify-content:center;flex-direction:column}#bb-lightbox.open{display:flex}'
+'#bb-lb-img{max-width:94vw;max-height:84vh;object-fit:contain;cursor:zoom-in;touch-action:none;user-select:none;-webkit-user-drag:none;transition:transform .15s ease}#bb-lb-img.zoomed{cursor:grab}'
+'.bb-lb-btn{position:absolute;z-index:2;width:48px;height:48px;border:0;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;font-size:26px;cursor:pointer}.bb-lb-btn:hover{background:rgba(255,255,255,.3)}'
+'#bb-lb-close{top:16px;right:16px}#bb-lb-prev{left:14px;top:50%}#bb-lb-next{right:14px;top:50%}'
+'#bb-lb-cap{color:#fff;font:500 15px system-ui,sans-serif;margin-top:14px;text-align:center;padding:0 16px}#bb-lb-count{color:#d8c9d8;font:13px system-ui,sans-serif;margin-top:4px}'
+'#bb-lb-hint{color:#bfaec2;font:12px system-ui,sans-serif;margin-top:6px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var lb=document.createElement('div');lb.id='bb-lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Photo du produit en plein écran');
lb.innerHTML='<button class="bb-lb-btn" id="bb-lb-close" aria-label="Fermer">\u00d7</button><button class="bb-lb-btn" id="bb-lb-prev" aria-label="Photo précédente">\u2039</button><img id="bb-lb-img" alt=""><button class="bb-lb-btn" id="bb-lb-next" aria-label="Photo suivante">\u203a</button><div id="bb-lb-cap"></div><div id="bb-lb-count"></div><div id="bb-lb-hint">Cliquez ou double-cliquez pour zoomer \u00b7 molette pour zoomer \u00b7 glissez pour déplacer \u00b7 Échap pour fermer</div>';
document.body.appendChild(lb);
var img=lb.querySelector('#bb-lb-img'),cap=lb.querySelector('#bb-lb-cap'),cnt=lb.querySelector('#bb-lb-count');
var items=[],idx=0,scale=1,tx=0,ty=0,drag=null,moved=false,lastFocus=null;
function apply(){img.style.transform='translate('+tx+'px,'+ty+'px) scale('+scale+')';img.classList.toggle('zoomed',scale>1);}
function reset(){scale=1;tx=0;ty=0;apply();}
function show(i){if(!items.length)return;idx=(i+items.length)%items.length;var it=items[idx];img.src=it.src;img.alt=it.alt||'';cap.textContent=it.alt||'';cnt.textContent=items.length>1?(idx+1)+' / '+items.length:'';lb.querySelector('#bb-lb-prev').style.display=lb.querySelector('#bb-lb-next').style.display=items.length>1?'':'none';reset();}
function open(list,i){items=list;lastFocus=document.activeElement;lb.classList.add('open');document.body.style.overflow='hidden';show(i);lb.querySelector('#bb-lb-close').focus();}
function close(){lb.classList.remove('open');document.body.style.overflow='';reset();if(lastFocus&&lastFocus.focus)lastFocus.focus();}
function collect(clicked){var seen={},list=[],all=document.querySelectorAll(SEL);all.forEach(function(el){var s=el.currentSrc||el.src;if(s&&!seen[s]){seen[s]=1;list.push({src:s,alt:el.alt||'',el:el});}});var s=clicked.currentSrc||clicked.src,i=list.findIndex(function(x){return x.src===s;});return{list:list,i:Math.max(i,0)};}
function scan(){document.querySelectorAll(SEL).forEach(function(el){if(el.dataset.bbZoom)return;el.dataset.bbZoom='1';el.title='Cliquez pour agrandir';
 el.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var c=collect(el);open(c.list,c.i);});
 var p=el.closest('.bb-photo');if(p&&!p.querySelector('.bb-zoom-btn')){if(getComputedStyle(p).position==='static')p.style.position='relative';var b=document.createElement('button');b.type='button';b.className='bb-zoom-btn';b.innerHTML='\ud83d\udd0d';b.setAttribute('aria-label','Agrandir la photo du produit');b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var c=collect(el);open(c.list,c.i);});p.appendChild(b);}});}
scan();
var t=null;new MutationObserver(function(muts){var utile=false;muts.forEach(function(m){m.addedNodes&&m.addedNodes.forEach(function(n){if(n.nodeType===1&&(n.tagName==='IMG'||(n.querySelector&&n.querySelector('img,.bb-photo'))))utile=true;});});if(!utile)return;clearTimeout(t);t=setTimeout(scan,400);}).observe(document.body,{childList:true,subtree:true});/* perf 2026-12-27: rebalayage seulement si une photo arrive, zoom inchange */
lb.querySelector('#bb-lb-close').addEventListener('click',close);
lb.querySelector('#bb-lb-prev').addEventListener('click',function(){show(idx-1);});
lb.querySelector('#bb-lb-next').addEventListener('click',function(){show(idx+1);});
lb.addEventListener('click',function(e){if(e.target===lb)close();});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(idx-1);else if(e.key==='ArrowRight')show(idx+1);else if(e.key==='+'||e.key==='='){scale=Math.min(4,scale*1.25);apply();}else if(e.key==='-'){scale=Math.max(1,scale/1.25);if(scale===1){tx=ty=0;}apply();}});
img.addEventListener('click',function(){if(moved){moved=false;return;}if(scale>1)reset();else{scale=2.5;apply();}});
img.addEventListener('wheel',function(e){e.preventDefault();scale=Math.min(4,Math.max(1,scale*(e.deltaY<0?1.15:0.87)));if(scale===1){tx=ty=0;}apply();},{passive:false});
img.addEventListener('pointerdown',function(e){drag={x:e.clientX-tx,y:e.clientY-ty,sx:e.clientX,sy:e.clientY};moved=false;img.setPointerCapture(e.pointerId);});
img.addEventListener('pointermove',function(e){if(!drag||scale<=1)return;if(Math.abs(e.clientX-drag.sx)+Math.abs(e.clientY-drag.sy)>5)moved=true;tx=e.clientX-drag.x;ty=e.clientY-drag.y;apply();});
img.addEventListener('pointerup',function(e){var dx=e.clientX-(drag?drag.sx:e.clientX);drag=null;if(scale<=1&&Math.abs(dx)>50)show(idx+(dx<0?1:-1));});
})();
