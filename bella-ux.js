/* Bella Bay UX sûre : aucun paiement, aucune donnée, aucun suivi. */
(function(){'use strict';
document.documentElement.classList.add('bb-ux-ready');
if(!document.querySelector('meta[name="theme-color"]')){var m=document.createElement('meta');m.name='theme-color';m.content='#3b1226';document.head.appendChild(m);}
document.querySelectorAll('a,button').forEach(function(el){if(!el.getAttribute('aria-label')&&!el.textContent.trim())el.setAttribute('aria-label','Bella Bay');});
window.addEventListener('online',function(){if(/offline\.html$/.test(location.pathname))location.replace('/campus.html');});
})();

/* 2026-12-19 : nouvel accueil éditorial rose poudré, seulement sur l’accueil. */
(function(){if(window.__bbAccueil2026)return;var p=window.location.pathname;if(p!=='/'&&p!=='/index.html')return;window.__bbAccueil2026=true;var s=document.createElement('script');s.src='accueil-2026.js?v=20261219c';s.defer=true;document.head.appendChild(s);})();
