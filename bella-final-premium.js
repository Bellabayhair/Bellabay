/* Bella Bay — final premium coordonné. Ajout seulement : aucun contenu retiré. */
(function(){
 if(document.getElementById('bb-final-premium'))return;
 var page=(location.pathname.split('/').pop()||'index.html').toLowerCase(); if(!page)page='index.html';
 var css=document.createElement('style');css.id='bb-final-premium-style';css.textContent=`
 html{scroll-behavior:smooth}body{background:linear-gradient(180deg,#fff5fa 0%,#ffe4f1 42%,#fff8f1 100%)!important;overflow-x:hidden}
 img,video{max-width:100%}*{box-sizing:border-box}
 .bb-final{position:relative;z-index:6;max-width:1120px;margin:22px auto 110px;padding:26px 18px 22px;border-radius:34px;color:#571b42;background:radial-gradient(circle at 12% 0%,rgba(255,255,255,.98),transparent 34%),linear-gradient(135deg,#fffafd,#ffd9ea 52%,#ffe9cf);border:1px solid rgba(232,179,106,.85);box-shadow:0 24px 70px rgba(190,80,135,.28),inset 0 1px 0 #fff;font-family:Montserrat,Arial,sans-serif;overflow:hidden}
 .bb-final:before{content:"✦ ✧ ✦";position:absolute;right:22px;top:14px;color:#e8a7c7;font-size:22px;letter-spacing:8px}
 .bb-final-k{display:inline-flex;padding:8px 14px;border-radius:999px;background:linear-gradient(90deg,#ff8fc4,#f4c27d);color:#571b42;font-size:12px;font-weight:1000;letter-spacing:.16em;text-transform:uppercase}
 .bb-final h2{font-family:Georgia,serif;font-size:clamp(34px,8vw,62px);line-height:.98;margin:14px 0 8px;color:#7a2458}
 .bb-final h2 em{color:#ef6fae}.bb-final p{max-width:760px;margin:0 0 18px;font-size:16px;line-height:1.55;color:#7b4565}
 .bb-final-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
 .bb-final-card{min-height:132px;padding:18px 14px;border-radius:24px;text-decoration:none;color:#571b42!important;background:linear-gradient(160deg,rgba(255,255,255,.96),rgba(255,222,238,.9));border:1px solid rgba(239,111,174,.38);box-shadow:0 14px 34px rgba(190,80,135,.16);transition:transform .25s ease,box-shadow .25s ease}
 .bb-final-card:hover,.bb-final-card:focus-visible{transform:translateY(-4px);box-shadow:0 20px 44px rgba(190,80,135,.28);outline:3px solid #f4c27d;outline-offset:2px}
 .bb-final-card.on{background:linear-gradient(145deg,#ff9fcb,#ffd9a8);border-color:#e8b36a}
 .bb-final-card span{display:block;font-size:34px;margin-bottom:8px}.bb-final-card b{display:block;font-size:18px;margin-bottom:5px}.bb-final-card small{display:block;font-size:13px;line-height:1.4;color:#8a5572}
 .bb-final-note{margin-top:16px;padding:14px 16px;border-radius:20px;background:rgba(255,255,255,.72);border:1px solid rgba(232,179,106,.65);font-size:14px;line-height:1.5}
 .bb-cat-fab{position:fixed;left:12px;bottom:154px;z-index:9998;min-height:48px;padding:12px 16px;border-radius:999px;border:1px solid #e8b36a;background:linear-gradient(90deg,#fff,#ffd9ea);color:#7a2458!important;font:1000 14px Montserrat,Arial,sans-serif;text-decoration:none;box-shadow:0 14px 36px rgba(190,80,135,.35)}
 @media(max-width:760px){.bb-final{margin:16px 10px 104px;padding:22px 14px}.bb-final-grid{grid-template-columns:repeat(2,1fr);gap:10px}.bb-final-card{min-height:122px;padding:15px 12px}.bb-cat-fab{bottom:76px}}

 .bb-future{max-width:1120px;margin:22px auto;padding:24px 18px;border-radius:34px;color:#571b42;background:linear-gradient(135deg,#fffafd,#ffe0ef 55%,#e6fbff);border:1px solid rgba(232,179,106,.9);box-shadow:0 24px 70px rgba(190,80,135,.24);font-family:Montserrat,Arial,sans-serif}
 .bb-future h2{font-family:Georgia,serif;font-size:clamp(32px,7vw,56px);line-height:1;margin:10px 0;color:#7a2458}.bb-future-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
 .bb-future-card{padding:18px 14px;border-radius:24px;background:rgba(255,255,255,.88);border:1px solid rgba(239,111,174,.35);color:#571b42}.bb-future-card span{font-size:34px;display:block}.bb-future-card b{display:block;margin:8px 0 4px}.bb-future-card small{color:#7b4565;line-height:1.4}
 .bb-future a{display:inline-flex;margin-top:16px;padding:13px 18px;border-radius:999px;background:linear-gradient(90deg,#ff8fc4,#f4c27d);color:#571b42!important;font-weight:1000;text-decoration:none}
 @media(max-width:760px){.bb-future{margin:16px 10px}.bb-future-grid{grid-template-columns:repeat(2,1fr)}}
 /* Contraste lisible : rose poudré, texte prune, prix visibles */
 body{color:#571b42}
 [class*="card"],[class*="product"],[class*="produit"],[class*="item"]{color:#571b42}
 [class*="card"] p,[class*="card"] li,[class*="card"] small,[class*="product"] p,[class*="product"] small{color:#6d3554!important}
 [class*="price"],[class*="prix"],.price,.prix{color:#7a2458!important;background:#fff0f7!important;border:1px solid #ffc7e2;border-radius:999px;padding:4px 10px;font-weight:1000!important;text-shadow:none!important}
 .bb-empty-card{background:linear-gradient(145deg,#fffafd,#ffd9ea 60%,#ffe9cf)!important;min-height:150px;position:relative}
 .bb-empty-card:before{content:"✦ Bella Bay";display:flex;align-items:center;justify-content:center;min-height:82px;margin-bottom:10px;border-radius:20px;background:radial-gradient(circle at 50% 35%,#fff,transparent 38%),linear-gradient(135deg,#ffb7d9,#f4c27d);color:#7a2458;font:italic 700 24px Georgia,serif}
 .bb-panier-integre{position:fixed!important;top:72px!important;right:12px!important;bottom:auto!important;left:auto!important;z-index:9997!important;transform:scale(.92);transform-origin:top right}
 .bb-coord img.bg{filter:saturate(.82) brightness(1.06)!important;animation:none!important}
 @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.bb-final-card{transition:none}}
 `;document.head.appendChild(css);
 var cats=[
  ['🏠','Accueil','Beauté technologique et bienvenue','index.html'],
  ['🎓','Academy','Bella donne le cours, classe rose','academie.html'],
  ['🌴','Campus','Vie virtuelle futuriste 2048','campus.html'],
  ['🛍️','Boutique','Ajouter au panier, confirmation écrite','boutique-client-eleve.html'],
  ['💎','Élèves','POV, suivis, modules et examens','espace-etudiant.html'],
  ['👑','Client','Bella IA répond, Pinky veille','espace-client.html'],
  ['💖','Parcours','Accompagnée du début à la fin','parcours-guide.html'],
  ['✨','Univers','Tout Bella Bay coordonné','univers-bella-bay.html']
 ];
 var s=document.createElement('section');s.id='bb-final-premium';s.className='bb-final';s.setAttribute('aria-label','Toutes les catégories Bella Bay');
 s.innerHTML='<div class="bb-final-k">Bella Bay · Premium · 2048</div><h2>Tout ton univers, <em>rose poudré bébé.</em></h2><p>Clair, propre, précis et féminin : chaque catégorie est reliée, accompagnée par Bella IA, avec Pinky en sécurité 24/24 depuis son coin bureau en arrière du comptoir.</p><div class="bb-final-grid">'+cats.map(function(c){return '<a class="bb-final-card'+(page===c[3]?' on':'')+'" href="'+c[3]+'"><span aria-hidden="true">'+c[0]+'</span><b>'+c[1]+'</b><small>'+c[2]+'</small></a>'}).join('')+'</div><div class="bb-final-note">🎓 Academy 884 h · 32 cours · 21 modules — diplôme privé Bella Bay Academy. 🤖 Bella IA répond par écrit. 🐆 Pinky ne répond pas aux clientes : protection et sécurité seulement.</div>';
 var parcours=document.getElementById('bb-parcours-guide');
 if(parcours&&parcours.parentNode)parcours.parentNode.insertBefore(s,parcours);else document.body.appendChild(s);

 var fut=document.createElement('section');fut.className='bb-future';fut.setAttribute('aria-label','Beauté futuriste Bella Bay');
 fut.innerHTML='<div class="bb-final-k">Beauté futuriste · Royal Dubaï</div><h2>Le futur, en rose poudré.</h2><div class="bb-future-grid">'
 +'<div class="bb-future-card"><span>🪞</span><b>Miroirs intelligents</b><small>Diagnostic doux, lumière parfaite.</small></div>'
 +'<div class="bb-future-card"><span>✨</span><b>Sans miroir</b><small>Maquillage guidé par hologramme.</small></div>'
 +'<div class="bb-future-card"><span>🌸</span><b>Maquillage à l’air</b><small>Teint léger, précis, féminin.</small></div>'
 +'<div class="bb-future-card"><span>👑</span><b>Appareils premium</b><small>Technologie beauté, niveau royal.</small></div></div>'
 +'<a href="campus.html">🌴 Visite virtuelle du campus</a>';
 s.parentNode.insertBefore(fut,s);
 document.querySelectorAll('[class*="card"],[class*="product"],article').forEach(function(el){if(!el.querySelector('img,video')&&el.textContent.trim().length<220)el.classList.add('bb-empty-card')});
 document.querySelectorAll('a,button,div').forEach(function(el){var t=(el.textContent||'').trim();if(/^Panier\s*[·•-]?\s*\d+$/i.test(t))el.classList.add('bb-panier-integre')});
 var fab=document.createElement('a');fab.className='bb-cat-fab';fab.href='#bb-final-premium';fab.textContent='✦ Catégories';fab.setAttribute('aria-label','Voir toutes les catégories Bella Bay');document.body.appendChild(fab);
})();


/* Clientes et eleves : image entiere contain + tableau flottant, aucun crop. */
(function(){var page=(location.pathname.split('/').pop()||'').toLowerCase();if(page!=='espace-client.html'&&page!=='espace-etudiant.html')return;if(document.getElementById('bb-tableau-client'))return;
var imgs=[].slice.call(document.images).filter(function(im){return (im.naturalWidth||im.width)>500});var img=imgs[0];if(!img)return;
img.style.objectFit='contain';img.style.width='100%';img.style.height='auto';img.style.maxHeight='72svh';img.style.background='#fff0f7';
var wrap=img.parentElement;if(getComputedStyle(wrap).position==='static')wrap.style.position='relative';
var board=document.createElement('nav');board.id='bb-tableau-client';board.setAttribute('aria-label','Tableau Bella Bay');
board.style.cssText='position:absolute;left:10px;right:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:7px;justify-content:center;padding:10px;border-radius:20px;background:rgba(255,250,253,.94);border:1px solid #ffc7e2;box-shadow:0 14px 36px rgba(87,27,66,.22);font-family:Montserrat,Arial,sans-serif;z-index:5';
board.innerHTML=[['👑 Profil','#'],['🎓 Formations','academie.html'],['🏫 Visite virtuelle de l’école','campus.html'],['🛍️ Panier','boutique-client-eleve.html'],['💬 Bella IA','#']].map(function(x){return '<a href="'+x[1]+'" style="padding:9px 12px;border-radius:999px;background:#fff;border:1px solid #ef6fae;color:#7a2458;font-weight:900;font-size:13px;text-decoration:none">'+x[0]+'</a>'}).join('');
wrap.appendChild(board);})();
