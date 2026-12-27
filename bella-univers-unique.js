/* Bella Bay - barre des univers + coquillage BB droit, partout. Ajout seulement. */
(function(){
  if(document.querySelector('.bb-univers-bar'))return;
  var univers=[['Accueil','index.html'],['Academy','academy.html'],['Beaut\u00e9','services.html'],['BB Clothing','bb-clothing.html'],['Everyday maison & famille','bb-everyday.html'],['Affiliations','affiliations.html']];
  var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  document.documentElement.classList.add('bb-univers-unique');
  var bar=document.createElement('nav');bar.className='bb-univers-bar';bar.setAttribute('aria-label','Univers Bella Bay');
  var titre=document.createElement('span');titre.className='bb-univers-titre';titre.textContent='Bella Bay \u00b7 un seul univers';bar.appendChild(titre);
  univers.forEach(function(u){var a=document.createElement('a');a.href=u[1];a.textContent=u[0];if(page===u[1])a.setAttribute('aria-current','page');bar.appendChild(a);});
  var badge=document.createElement('a');badge.className='bb-shell-badge';badge.href='index.html';badge.setAttribute('aria-label','Bella Bay - accueil');
  badge.innerHTML='<svg viewBox="0 0 64 40" aria-hidden="true"><g fill="none" stroke="#e8b4a0" stroke-width="2.4" stroke-linecap="round"><path d="M6 36 A28 28 0 0 1 58 36"/><path d="M32 36 L32 8"/><path d="M32 36 L16 13"/><path d="M32 36 L48 13"/><path d="M32 36 L8 24"/><path d="M32 36 L56 24"/></g></svg><span class="bb-lettres">BB</span><span class="bb-sous">Bella Bay</span>';
  function poser(){if(!document.body)return;document.body.insertBefore(bar,document.body.firstChild);document.body.appendChild(badge);}
  if(document.body)poser();else document.addEventListener('DOMContentLoaded',poser);
})();
