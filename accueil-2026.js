/* Bella Bay — Nouvel accueil éditorial 2026 (rose poudré, rose gold, noir, doré fin). Ajout sans suppression de produits, prix, paiements, SEO ni fonctionnalités. */
(function(){
var path=window.location.pathname;
if(path!=='/'&&path!=='/index.html')return;
if(document.getElementById('bb-accueil-2026'))return;
var css=[
'#bb-accueil-2026{--rose:#f6e3df;--rose2:#fdf6f3;--noir:#191114;--or:#c6a15b;--rg:#b76e79;background:linear-gradient(180deg,var(--rose),var(--rose2) 78%,#fff);color:var(--noir);font-family:Georgia,serif;overflow:hidden}',
'#bb-accueil-2026 *{box-sizing:border-box}.bb26-wrap{max-width:1240px;margin:0 auto;padding:0 20px}',
'.bb26-hero{display:grid;grid-template-columns:1.02fr .98fr;gap:56px;align-items:center;padding:64px 0 54px}',
'.bb26-eyebrow{font-family:Arial,sans-serif;letter-spacing:.34em;text-transform:uppercase;font-size:11px;color:var(--rg);margin:0 0 20px}',
'.bb26-title{font-size:clamp(40px,6vw,76px);line-height:1.02;font-weight:400;margin:0 0 22px}.bb26-title em{color:var(--rg)}',
'.bb26-lead{font-family:Arial,sans-serif;font-size:17px;line-height:1.75;color:#4a3a3e;max-width:560px;margin:0 0 32px}',
'.bb26-actions{display:flex;flex-wrap:wrap;gap:14px}',
'.bb26-btn{display:inline-block;padding:16px 30px;border:1px solid var(--or);border-radius:2px;background:linear-gradient(135deg,#e7c98a,#c6a15b 55%,#a97f3d);color:#191114!important;font-family:Arial,sans-serif;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;text-decoration:none!important;box-shadow:0 10px 26px rgba(169,127,61,.28)}',
'.bb26-btn.alt{background:transparent;box-shadow:none}',
'.bb26-explore{display:inline-block;margin-top:18px;font-family:Arial,sans-serif;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--rg)!important;text-decoration:none!important;border-bottom:1px solid var(--or);padding-bottom:4px}',
'.bb26-meta{display:flex;flex-wrap:wrap;gap:10px 26px;margin-top:34px;padding-top:20px;border-top:1px solid rgba(198,161,91,.55);font-family:Arial,sans-serif;font-size:13px;color:#5b474c}',
'.bb26-photo{position:relative;margin:0}.bb26-photo:before{content:"";position:absolute;inset:-14px 14px 14px -14px;border:1px solid var(--or);pointer-events:none}',
'.bb26-photo img{display:block;width:100%;height:min(72vh,680px);object-fit:cover;object-position:center top}',
'.bb26-quick{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:16px 0;border-top:1px solid rgba(198,161,91,.5);border-bottom:1px solid rgba(198,161,91,.5);font-family:Arial,sans-serif}',
'.bb26-quick a,.bb26-quick button{background:rgba(255,255,255,.65);border:1px solid rgba(198,161,91,.7);border-radius:2px;padding:10px 16px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--noir)!important;text-decoration:none!important;cursor:pointer}',
'.bb26-section{padding:58px 0 10px;text-align:center}',
'.bb26-kicker{font-family:Arial,sans-serif;letter-spacing:.32em;text-transform:uppercase;font-size:11px;color:var(--rg);margin:0 0 12px}',
'.bb26-h2{font-size:clamp(30px,4.4vw,50px);font-weight:400;line-height:1.12;margin:0 auto 14px;max-width:820px}',
'.bb26-sub{font-family:Arial,sans-serif;color:#5b474c;line-height:1.7;max-width:720px;margin:0 auto 34px}',
'.bb26-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;text-align:left}',
'.bb26-card{display:block;background:rgba(255,255,255,.72);border:1px solid rgba(198,161,91,.55);border-radius:2px;padding:22px 18px;text-decoration:none!important;color:var(--noir)!important;min-height:118px}',
'.bb26-card:hover{border-color:var(--or);background:#fff}',
'.bb26-card span{display:block;font-family:Arial,sans-serif;font-size:10px;letter-spacing:.26em;text-transform:uppercase;color:var(--rg);margin-bottom:10px}',
'.bb26-card strong{display:block;font-size:21px;font-weight:400}.bb26-card small{display:block;font-family:Arial,sans-serif;color:#6a555a;line-height:1.5;margin-top:8px}',
'.bb26-bands{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;text-align:left;padding-bottom:58px}',
'.bb26-band{background:var(--noir);color:#f8ece8;padding:28px 24px;border-radius:2px}',
'.bb26-band.light{background:#fff;color:var(--noir);border:1px solid rgba(198,161,91,.6)}',
'.bb26-band h3{font-size:25px;font-weight:400;margin:0 0 10px}.bb26-band p{font-family:Arial,sans-serif;font-size:14px;line-height:1.65;opacity:.86;margin:0 0 18px}',
'.bb26-band a{font-family:Arial,sans-serif;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--or)!important;text-decoration:none!important;border-bottom:1px solid var(--or);padding-bottom:3px}',
'@media(max-width:820px){.bb26-hero{grid-template-columns:1fr;gap:34px;padding:28px 0 42px}.bb26-photo{order:-1}.bb26-photo img{height:min(62vh,540px)}.bb26-actions .bb26-btn{flex:1 1 100%;text-align:center}.bb26-section{padding-top:42px}}'
].join('');
var univers=[['Beauty','Beauté','/beauty.html','Soins et rituels éclat'],['Hair','Cheveux','/hair.html','Coiffure et entretien'],['Extensions','Extensions','/extensions-quebec.html','Longueur et volume'],['Makeup','Maquillage','/beauty.html','Teint, regard et lèvres'],['Nails','Ongles','/beauty.html','Manucure et finitions'],['Spa','Spa','/services.html','Détente et bien-être'],['Jewelry','Bijoux','/bijoux.html','Pièces délicates'],['Baby','Bella Baby','/bella-baby.html','Douceur des tout-petits'],['BB Kids','BB Kids','/enfants.html','Univers des enfants'],['Academy','Academy','/academie.html','Formations beauté'],['Campus','Campus','/academy-campus.html','Apprendre et grandir'],['Bella AI','Bella AI','/bella-ia.html','Votre conseillère'],['Pinky','Pinky','/pinky-app.html','Application Bella Bay']];
var cards=univers.map(function(u){return '<a class="bb26-card" href="'+u[2]+'"><span>'+u[0]+'</span><strong>'+u[1]+'</strong><small>'+u[3]+'</small></a>';}).join('');
var html='<div class="bb26-wrap">'
+'<section class="bb26-hero" aria-label="Nouvel accueil Bella Bay"><div>'
+'<p class="bb26-eyebrow">Bella Bay · Maison de beauté</p>'
+'<h2 class="bb26-title">Sublimer vos cheveux avec <em>l’excellence Bella Bay</em></h2>'
+'<p class="bb26-lead">Un univers éditorial rose poudré où la beauté, les extensions, la formation et l’innovation se rejoignent, avec l’élégance, la douceur et l’exigence qui font la signature Bella Bay.</p>'
+'<div class="bb26-actions"><a class="bb26-btn" href="#boutique">Voir la boutique</a><a class="bb26-btn alt" href="/academie.html">Aller à l’Academy</a></div>'
+'<a class="bb26-explore" href="#univers-bella-bay">Explorer Bella Bay ↓</a>'
+'<div class="bb26-meta"><span><b>258</b> produits affichés</span><span><b>13</b> univers</span><span>Boutique <b>canadienne</b></span><span>Accompagnement <b>Bella AI</b></span></div></div>'
+'<figure class="bb26-photo"><img src="img/accueil-editorial-rose-poudre-2026-12-19.webp" alt="Éditorial beauté Bella Bay en rose poudré" fetchpriority="high"></figure></section>'
+'<nav class="bb26-quick" aria-label="Accès rapides Bella Bay"><button type="button" id="bb26-search">Recherche</button><a href="/panier.html">Panier</a><a href="/suivi-commande.html">Compte / commandes</a><button type="button" id="bb26-lang">Langues · Pays</button><a href="/bella-ia.html">Bella AI</a></nav>'
+'<section class="bb26-section" id="univers-bella-bay"><p class="bb26-kicker">L’empire Bella Bay</p><h2 class="bb26-h2">Treize univers, une même signature</h2>'
+'<p class="bb26-sub">De la beauté aux extensions, de l’Academy au Campus, de Bella Baby à Pinky : chaque univers rejoint le même ensemble cohérent.</p>'
+'<div class="bb26-grid">'+cards+'</div></section>'
+'<section class="bb26-section"><p class="bb26-kicker">À découvrir maintenant</p><h2 class="bb26-h2">Tendances, offres et services</h2>'
+'<p class="bb26-sub">Retrouvez plus bas, inchangés, le catalogue complet, les tendances du moment, les marques partenaires présentées uniquement lorsque des accords sont en place, ainsi que tous les services Bella Bay.</p>'
+'<div class="bb26-bands">'
+'<article class="bb26-band"><h3>Tendances</h3><p>Les pièces et rituels du moment, sélectionnés dans l’esprit Bella Bay.</p><a href="#boutique">Découvrir la boutique</a></article>'
+'<article class="bb26-band light"><h3>Offres du jour</h3><p>Les offres en cours, présentées en toute transparence.</p><a href="/offres-du-jour.html">Voir les offres</a></article>'
+'<article class="bb26-band light"><h3>Bella AI</h3><p>Une conseillère pour vous orienter parmi produits, services et formations.</p><a href="/bella-ia.html">Parler à Bella AI</a></article>'
+'<article class="bb26-band"><h3>Services et vision</h3><p>Des services pensés avec soin, portés par une vision exigeante de la beauté.</p><a href="/services.html">Nos services</a> <a href="/vision.html">Notre vision</a></article>'
+'<article class="bb26-band light"><h3>Marques partenaires</h3><p>Seules les marques liées par un accord sont présentées comme partenaires.</p><a href="/partenaires.html">Nos partenaires</a></article>'
+'<article class="bb26-band light"><h3>Academy et Campus</h3><p>Se former aux métiers de la beauté dans l’univers Bella Bay.</p><a href="/academy-campus.html">Découvrir le Campus</a></article>'
+'</div></section></div>';
function mount(){
if(document.getElementById('bb-accueil-2026'))return;
var style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
var section=document.createElement('div');section.id='bb-accueil-2026';section.innerHTML=html;
var main=document.querySelector('main');
if(main){main.insertBefore(section,main.firstChild);}
else{var header=document.querySelector('header');if(header&&header.parentNode){header.parentNode.insertBefore(section,header.nextSibling);}else{document.body.insertBefore(section,document.body.firstChild);}}
var s=document.getElementById('bb26-search');
if(s)s.addEventListener('click',function(){var i=document.querySelector('input[type="search"]');if(!i){var all=document.querySelectorAll('input');for(var k=0;k<all.length;k++){if((all[k].placeholder||'').toLowerCase().indexOf('recherch')>-1){i=all[k];break;}}}if(i){i.scrollIntoView({behavior:'smooth',block:'center'});i.focus();}else{window.location.hash='boutique';}});
var l=document.getElementById('bb26-lang');
if(l)l.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',mount);}else{mount();}
})();

/* Ajustements Bella 2026-12-19 : moins élargi, plus de couleur, filtres, catégories en bas. */
(function(){
function enhance(){
var root=document.getElementById('bb-accueil-2026');if(!root||root.dataset.bbEnhanced)return;root.dataset.bbEnhanced='1';
var st=document.createElement('style');st.textContent='.bb26-wrap{max-width:1080px}.bb26-hero{gap:40px;padding:48px 0 42px}.bb26-title{font-size:clamp(36px,5vw,64px)}#bb-accueil-2026{background:linear-gradient(180deg,#f2d3cd,#f9e7e2 55%,#fff)}.bb26-card{border-top:4px solid #b76e79;background:#fff8f6}.bb26-card:nth-child(3n){border-top-color:#c6a15b}.bb26-card:nth-child(4n){border-top-color:#8e3b52}.bb26-filters{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 22px;font-family:Arial,sans-serif}.bb26-filters button{background:#fff;border:1px solid #c6a15b;border-radius:2px;padding:10px 18px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;color:#191114}.bb26-filters button.on{background:linear-gradient(135deg,#e7c98a,#c6a15b);font-weight:700}.bb26-card.hide{display:none}';document.head.appendChild(st);
var eye=root.querySelector('.bb26-eyebrow');if(eye)eye.textContent='B.B · Bella Bay — Beauty Without Borders';
var btns=root.querySelectorAll('.bb26-btn');if(btns[0])btns[0].textContent='Voir la boutique';if(btns[1])btns[1].textContent='Voir l’Academy';
var cats=root.querySelector('#univers-bella-bay');var wrap=root.querySelector('.bb26-wrap');
if(cats&&wrap){wrap.appendChild(cats);cats.style.paddingBottom='58px';}
var map={Beauty:'beaute',Makeup:'beaute',Nails:'beaute',Spa:'beaute',Jewelry:'beaute',Hair:'cheveux',Extensions:'cheveux',Baby:'famille','BB Kids':'famille',Academy:'formation',Campus:'formation','Bella AI':'innovation',Pinky:'innovation'};
var cards=root.querySelectorAll('.bb26-card');
cards.forEach(function(c){var s=c.querySelector('span');c.dataset.cat=(s&&map[s.textContent.trim()])||'beaute';});
var grid=root.querySelector('.bb26-grid');if(!grid)return;
var bar=document.createElement('div');bar.className='bb26-filters';bar.setAttribute('aria-label','Filtrer les catégories Bella Bay');
[['tous','Tous'],['beaute','Beauté'],['cheveux','Cheveux'],['famille','Famille'],['formation','Formation'],['innovation','Innovation']].forEach(function(f,i){var b=document.createElement('button');b.type='button';b.textContent=f[1];if(i===0)b.className='on';b.addEventListener('click',function(){bar.querySelectorAll('button').forEach(function(x){x.classList.remove('on');});b.classList.add('on');cards.forEach(function(c){c.classList.toggle('hide',f[0]!=='tous'&&c.dataset.cat!==f[0]);});});bar.appendChild(b);});
grid.parentNode.insertBefore(bar,grid);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',enhance);else enhance();
})();

/* Cadrage normal non élargi + vitrines centre commercial international. */
(function(){function fix(){var r=document.getElementById('bb-accueil-2026');if(!r)return;var st=document.createElement('style');st.textContent='.bb26-photo img{object-fit:contain!important;height:auto!important;max-height:560px;background:#f6e3df}.bb26-photo{max-width:520px;margin:0 auto!important;width:100%}';document.head.appendChild(st);var h=r.querySelector('#univers-bella-bay .bb26-h2');if(h)h.textContent='Nos vitrines, un centre commercial international';var k=r.querySelector('#univers-bella-bay .bb26-kicker');if(k)k.textContent='Magasins et marques Bella Bay';}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();})();
