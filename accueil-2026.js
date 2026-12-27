/* Bella accueil 2026-12-27 : UN seul accueil mobile. Porte rose seulement, clic = Academy. Aucun coquillage au centre, ecritures lisibles. */
(function(){if(window.__bbPorteRose)return;window.__bbPorteRose=true;var p=location.pathname;if(p!=='/'&&p!=='/index.html')return;
function run(){
var old=document.querySelectorAll('#bb-entree-premium,#bb-porte-rose');for(var i=0;i<old.length;i++)old[i].remove();
var d=document.createElement('main');d.id='bb-porte-rose';d.setAttribute('aria-label','Accueil Bella Bay');
d.innerHTML='<style>'+
'html.bb-porte-on{overflow:hidden}html.bb-porte-on body>*:not(#bb-porte-rose){display:none!important}'+
'#bb-shell-3d,.bb-shell-3d,#bb-porte-academy,[id*="coquillage"],[class*="coquillage"]{display:none!important}'+
'#bb-porte-rose{position:fixed;inset:0;z-index:2147483000;overflow:auto;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:28px 22px 34px;background:linear-gradient(180deg,#fff7fa 0%,#ffe3ee 55%,#ffd3e4 100%);color:#43102b;font-family:Georgia,"Times New Roman",serif}'+
'#bb-porte-rose *{box-sizing:border-box}'+
'.bb-titre{margin:0;font-size:46px;line-height:1.05;font-weight:700;letter-spacing:.04em;color:#43102b}'+
'.bb-bienvenue{margin:12px 0 22px;max-width:340px;font-family:Arial,Helvetica,sans-serif;font-size:20px;line-height:1.45;font-weight:600;color:#6b2144}'+
'.bb-porte{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;width:min(248px,70vw);aspect-ratio:.58;padding:28px 18px;text-decoration:none;color:#ffffff;background:linear-gradient(165deg,#f9b7cf 0%,#ef7fa9 48%,#dd4f86 100%);border:7px solid #ffffff;border-radius:130px 130px 20px 20px;box-shadow:0 24px 48px rgba(150,35,90,.35),inset 0 0 0 3px rgba(255,255,255,.55),inset 0 -28px 44px rgba(140,20,75,.28)}'+
'.bb-porte:active{transform:scale(.985)}'+
'.bb-porte:focus-visible{outline:4px solid #8a1c52;outline-offset:5px}'+
'.bb-porte:before{content:"";position:absolute;inset:16px;border:3px solid rgba(255,255,255,.75);border-radius:112px 112px 14px 14px;pointer-events:none}'+
'.bb-porte:after{content:"";position:absolute;right:24px;top:54%;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff8d6,#d9a441 70%);box-shadow:0 2px 6px rgba(0,0,0,.35)}'+
'.bb-academy{font-size:31px;line-height:1.15;font-weight:700;letter-spacing:.12em;text-shadow:0 2px 8px rgba(110,10,55,.45)}'+
'.bb-entrer{font-family:Arial,Helvetica,sans-serif;font-size:20px;font-weight:700;line-height:1;color:#7c1749;background:#ffffff;border-radius:999px;padding:13px 30px;box-shadow:0 8px 18px rgba(120,20,70,.28)}'+
'.bb-aide{margin:22px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:18px;line-height:1.4;font-weight:600;color:#6b2144}'+
'@media(max-height:700px){.bb-titre{font-size:38px}.bb-bienvenue{font-size:18px;margin:8px 0 14px}.bb-porte{width:min(205px,62vw)}.bb-aide{margin-top:14px;font-size:17px}}'+
'</style>'+
'<h1 class="bb-titre">Bella Bay</h1>'+
'<p class="bb-bienvenue">Bienvenue a la Bella Academy</p>'+
'<a class="bb-porte" href="/academie-accueil.html" aria-label="Entrer dans la Bella Academy"><span class="bb-academy">ACADEMY</span><span class="bb-entrer">Entrer</span></a>'+
'<p class="bb-aide">Touchez la porte rose pour entrer</p>';
document.documentElement.classList.add('bb-porte-on');
document.body.appendChild(d);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();
