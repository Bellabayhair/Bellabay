/* Bella Bay UX sûre : aucun paiement, aucune donnée, aucun suivi. */
(function(){'use strict';
document.documentElement.classList.add('bb-ux-ready');
if(!document.querySelector('meta[name="theme-color"]')){var m=document.createElement('meta');m.name='theme-color';m.content='#3b1226';document.head.appendChild(m);}
document.querySelectorAll('a,button').forEach(function(el){if(!el.getAttribute('aria-label')&&!el.textContent.trim())el.setAttribute('aria-label','Bella Bay');});
window.addEventListener('online',function(){if(/offline\.html$/.test(location.pathname))location.replace('/campus.html');});
})();
