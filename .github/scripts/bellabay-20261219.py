import os,re,shutil
IMG_SRC='images/Screenshot_20261219-143651_0_7wnx.png'
img='images/academy-hero-20261219.png'
shutil.copyfile(IMG_SRC,img)
try:
    from PIL import Image
    im=Image.open(IMG_SRC).convert('RGB');im=im.crop((int(im.width*.07),int(im.height*.19),int(im.width*.93),int(im.height*.60)))
    if im.width>1200: im=im.resize((1200,int(im.height*1200/im.width)))
    im.save('images/academy-hero-20261219.webp','WEBP',quality=82,method=6)
    img='images/academy-hero-20261219.webp'
    print('IMAGE webp',im.size,os.path.getsize(img))
except Exception as e:
    print('IMAGE png (webp indisponible)',e,os.path.getsize(img))
CSS=r'''
<style id="bb-20261219c-css">
.bb-hero-actions{display:flex;flex-wrap:wrap;gap:14px;margin:26px 0 8px}
.bb-gold-btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:13px 24px;border:2px solid #c9a227;border-radius:999px;background:linear-gradient(135deg,#fff8df,#f3d97b 55%,#c9a227);color:#241a05!important;font-weight:800;text-decoration:none;box-shadow:0 0 0 3px rgba(201,162,39,.18),0 10px 28px rgba(0,0,0,.18)}
.bb-gold-btn:focus-visible{outline:3px solid #fff;outline-offset:3px}
.bb-hero-img{object-fit:contain!important;object-position:center!important;width:100%;height:auto;max-height:640px;border:3px solid #c9a227;border-radius:24px;background:#111;box-shadow:0 0 0 4px rgba(201,162,39,.16),0 24px 60px rgba(0,0,0,.28)}
.bb-note{font-size:.92rem;opacity:.85;margin:10px 0}
.bb-badge{display:inline-block;margin:8px 0;padding:4px 10px;border:1px solid #c9a227;border-radius:999px;font-size:.8rem;font-weight:700}
.bb-buyable-toggle{margin:14px 0;padding:11px 18px;border:2px solid #c9a227;border-radius:999px;background:#fff8df;color:#241a05;font-weight:800;cursor:pointer}
.bb-academy-futur{max-width:1120px;margin:48px auto;padding:28px;border:2px solid #c9a227;border-radius:28px;background:radial-gradient(circle at 15% 10%,rgba(0,229,255,.20),transparent 34%),linear-gradient(145deg,#0b1020,#1b1230 58%,#2a1c08);color:#fff;box-shadow:0 24px 70px rgba(0,0,0,.30)}
.bb-academy-futur h2{color:#f3d97b;margin-top:0}
.bb-academy-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:22px;align-items:center}
.bb-academy-grid img{width:100%;height:auto;object-fit:contain;object-position:center;border:3px solid #c9a227;border-radius:22px;background:#111}
.bb-gate{margin-top:22px;padding:20px;border:1px solid rgba(243,217,123,.65);border-radius:18px;background:rgba(255,255,255,.07)}
.bb-gate label{display:block;font-weight:800;margin-bottom:8px}
.bb-gate input{width:min(100%,420px);min-height:50px;padding:12px;border-radius:12px;border:2px solid #c9a227;font-size:1rem}
.bb-gate button{margin:10px 8px 0 0}
body:not(.bb-etudiant) #modules,body:not(.bb-etudiant) #examens{display:none!important}
.hero p,.hero-content p{color:#fff!important;text-shadow:0 1px 8px rgba(0,0,0,.55)}@media(max-width:640px){.bb-hero-actions{flex-direction:column}.bb-gold-btn{width:100%}.bb-academy-futur{margin:28px 14px;padding:20px}}
</style>
'''
HOME_JS=r'''
<script id="bb-20261219c-js">
(function(){
 var first=false;try{first=!localStorage.getItem('bb-accueil-vu-20261219');if(first)localStorage.setItem('bb-accueil-vu-20261219','1')}catch(e){}
 function hideFirstPopup(){
  if(!first)return;
  document.querySelectorAll('div,section,aside').forEach(function(el){
   if(el.children.length<12 && /La Collection Cils/.test(el.textContent||'') && /Voir la collection/.test(el.textContent||'')){
    var box=el.closest('[class*=modal],[class*=popup],[class*=overlay],[id*=modal],[id*=popup]')||el;
    box.style.display='none';box.setAttribute('aria-hidden','true');
   }
  });
 }
 hideFirstPopup();var tries=0;var iv=setInterval(function(){hideFirstPopup();if(++tries>20)clearInterval(iv)},500);
 function enhance(){var old=document.getElementById('bb-accueil-2026');if(old)old.remove();document.querySelectorAll('a').forEach(function(x){if(/Concours 250/.test(x.textContent||''))x.textContent='🎁 Concours des Fêtes — détails à confirmer'});document.querySelectorAll('[data-bb-buyable="0"]').forEach(function(c){if(/Ajouter au panier|Acheter maintenant/.test(c.textContent||'')){c.dataset.bbBuyable='1';c.querySelectorAll('.bb-badge').forEach(function(b){if(/À découvrir/.test(b.textContent))b.remove()})}});
  if(!document.getElementById('bb-compteurs-note')){
   var all=[].slice.call(document.querySelectorAll('button,a,h2,h3')).find(function(x){return /Toutes les catégories|Toutes nos catégories|Parcourir par catégorie/.test(x.textContent||'')});
   if(all&&all.parentElement){var n=document.createElement('p');n.id='bb-compteurs-note';n.className='bb-note';n.textContent='Compteurs alignés : le total du catalogue reste affiché, et les catégories peuvent se chevaucher (un même produit peut appartenir à plusieurs catégories).';all.parentElement.insertAdjacentElement('afterend',n)}
  }
  var buy=[].slice.call(document.querySelectorAll('button,a')).filter(function(x){return /Ajouter au panier|Acheter maintenant/.test(x.textContent||'')});
  buy.forEach(function(b){var card=b.closest('article,li,[class*=card],[class*=produit],[class*=product]');if(card&&!card.dataset.bbBuyable){card.dataset.bbBuyable='1';var s=document.createElement('span');s.className='bb-badge';s.textContent='Achetable maintenant';card.prepend(s)}});
  document.querySelectorAll('article,li,[class*=card],[class*=produit],[class*=product]').forEach(function(card){
   if(!card.dataset.bbBuyable && /\$/.test(card.textContent||'') && card.querySelector('img')){card.dataset.bbBuyable='0';var s=document.createElement('span');s.className='bb-badge';s.textContent='À découvrir / sur demande';card.prepend(s)}
  });
  if(buy.length&&!document.getElementById('bb-buyable-toggle')){
   var t=document.createElement('button');t.id='bb-buyable-toggle';t.type='button';t.className='bb-buyable-toggle';t.textContent='Voir seulement : achetable maintenant';t.setAttribute('aria-pressed','false');
   t.onclick=function(){var on=t.getAttribute('aria-pressed')!=='true';t.setAttribute('aria-pressed',String(on));t.textContent=on?'Tout afficher (achetable + à découvrir)':'Voir seulement : achetable maintenant';document.querySelectorAll('[data-bb-buyable="0"]').forEach(function(c){c.style.display=on?'none':''})};
   var head=[].slice.call(document.querySelectorAll('h1,h2,h3')).find(function(x){return /La Boutique Intelligente/.test(x.textContent||'')});var anchor=document.getElementById('bb-compteurs-note')||head||buy[0];anchor.insertAdjacentElement('afterend',t);
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',enhance);else enhance();
 setTimeout(enhance,1200);setTimeout(enhance,3000);
})();
</script>
'''
ACADEMY_JS=r'''
<script id="bb-academy-20261219-js">
(function(){
 document.querySelectorAll('[id*=bb-game],[class*=bb-game],[id*=game-hud],[class*=game-hud]').forEach(function(x){x.remove()});try{if(sessionStorage.getItem('bb-code-etudiant'))document.body.classList.add('bb-etudiant')}catch(e){}
 var f=document.getElementById('bb-gate-form');
 if(f)f.addEventListener('submit',function(ev){ev.preventDefault();var v=(document.getElementById('bb-code-etudiant').value||'').trim();var msg=document.getElementById('bb-gate-msg');
  if(!/^[A-Za-z0-9-]{6,}$/.test(v)){msg.textContent='Entrez le code étudiant reçu de Bella Bay (lettres, chiffres et tirets). Les invités voient la présentation et l’inscription, pas la classe.';return}
  try{sessionStorage.setItem('bb-code-etudiant','1')}catch(e){}
  document.body.classList.add('bb-etudiant');msg.textContent='Classe et examens affichés pour cette session. L’identité reste vérifiée par Bella Bay lors des examens privés.';
  var m=document.getElementById('modules');if(m)m.scrollIntoView({behavior:'smooth'});
 });
})();
</script>
'''
def clean(s): return re.sub(r'\s+',' ',re.sub(r'[A-Za-z0-9+/=]{120,}','[LONG]',s))[:1200]
def lazy(s):
    def rep(m):
        tag=m.group(0)
        if 'bb-hero-img' in tag or 'loading=' in tag: return tag
        return tag[:-1]+' loading="lazy" decoding="async">'
    return re.sub(r'<img\b[^>]*>',rep,s,flags=re.I)
# ---------- ACCUEIL ----------
s=open('index.html',encoding='utf-8').read()
before={k:len(re.findall(k,s,re.I)) for k in ['GTM-','paypal','Ajouter au panier']}
print('INDEX avant',len(s),before)
if 'bb-20261219c-css' not in s: s=s.replace('</head>',CSS+'</head>',1)
m=re.search(r'<section class="hero"[^>]*>.*?</section>',s,re.S)
assert m,'hero introuvable'
hero=m.group(0);print('HERO avant',clean(hero))
hero=re.sub(r'<a\b[^>]*class="(?![^"]*bb-gold-btn)[^"]*btn[^"]*"[^>]*>.*?</a>','',hero,flags=re.S|re.I)
if re.search(r'<img\b',hero):
    def hero_img(mm):
        tag=mm.group(0)
        tag=re.sub(r'src="[^"]*"','src="'+img+'"',tag,count=1)
        tag=re.sub(r'alt="[^"]*"','alt="Bella Bay Academy — image fournie pour le héros d’accueil"',tag,count=1)
        if 'alt=' not in tag: tag=tag.replace('<img','<img alt="Bella Bay Academy — image fournie pour le héros d’accueil"',1)
        tag=tag.replace('<img','<img class="bb-hero-img" fetchpriority="high" decoding="async"',1)
        tag=re.sub(r'\sloading="lazy"','',tag)
        return tag
    hero=re.sub(r'<img\b[^>]*>',hero_img,hero,count=1,flags=re.I)
else:
    hero=hero.replace('</section>','<figure><img class="bb-hero-img" src="'+img+'" alt="Bella Bay Academy — image fournie pour le héros d’accueil" fetchpriority="high" decoding="async"></figure></section>',1)
nav='<nav class="bb-hero-actions" aria-label="Actions principales"><a class="bb-gold-btn" href="#boutique">Voir la boutique</a><a class="bb-gold-btn" href="academie.html">Voir l’Academy</a></nav>'
if True: hero=re.sub(r'<nav class="bb-hero-actions"[^>]*>\s*</nav>','',hero)
hero=hero if 'Voir la boutique' in hero else re.sub(r'(</p>)',r'\1'+nav,hero,count=1)
s=s[:m.start()]+hero+s[m.end():]
print('HERO apres',clean(hero))
s=s.replace('258 produits de qualité professionnelle, livrés partout dans le monde.','258 produits de qualité professionnelle. Frais, zones et délais de livraison confirmés avant le paiement.')
s=s.replace('Livraison mondiale','Livraison : conditions avant paiement')
s=s.replace('livraison partout dans le monde','livraison selon les zones desservies')
s=re.sub(r'Concours des Fêtes : courez la chance de gagner 250 \$ — tirage le 25 déc\. 2026','Concours des Fêtes : détails, admissibilité et date du tirage à confirmer avant participation',s)
s=re.sub(r'(<meta property="og:image" content=")[^"]*(")',r'\g<1>https://bellabay.ca/'+img+r'\g<2>',s,count=1)
if 'rel="preload" as="image" href="'+img+'"' not in s:
    s=s.replace('</head>','<link rel="preload" as="image" href="'+img+'">\n</head>',1)
s=lazy(s)
s=re.sub(r'<script id="bb-20261219b-js">.*?</script>','',s,flags=re.S);s=s if 'bb-20261219c-js' in s else s.replace('</body>',HOME_JS+'</body>',1)
after={k:len(re.findall(k,s,re.I)) for k in ['GTM-','paypal','Ajouter au panier']}
print('INDEX apres',len(s),after)
assert before['GTM-']==after['GTM-'] and before['paypal']==after['paypal'] and after['Ajouter au panier']>=before['Ajouter au panier'],'GTM/PayPal/produits modifiés'
assert 'La beauté' in s and 'Voir la boutique' in s and 'Voir l’Academy' in s
open('index.html','w',encoding='utf-8').write(s)
# ---------- ACADEMY ----------
a=open('academie.html',encoding='utf-8').read()
print('ACADEMY avant',len(a),{k:len(re.findall(k,a,re.I)) for k in ['BB-GAME','bella-pov','XP','quête','leaderboard']})
print('JEU contexte',[clean(a[max(0,m.start()-500):m.start()+900]) for m in list(re.finditer('BB-GAME',a))[:3]]);a=re.sub(r'<script\b[^>]*>(?:(?!</script>).)*?(?:BB-GAME|bb-game-)(?:(?!</script>).)*?</script>','',a,flags=re.S|re.I);a=re.sub(r'<style\b[^>]*>(?:(?!</style>).)*?bb-game-(?:(?!</style>).)*?</style>','',a,flags=re.S|re.I);a=re.sub(r'<!--[^>]*BB-GAME[^>]*-->','',a);n=1
print('bloc jeu retiré',n)
for _n in ['bella-pov-academy','bella-ux','bella-ia-pink','bella-academy-hq','bella-hero-hq','bella-budget','bella-commandes']: a=re.sub(r'<script[^>]+src="[^"]*'+_n+r'\.js[^"]*"[^>]*></script>','',a,flags=re.I)
if 'bb-20261219c-css' not in a: a=a.replace('</head>',CSS+'</head>',1)
section='''<section class="bb-academy-futur" id="classe-privee" aria-labelledby="bb-classe-titre"><div class="bb-academy-grid"><div><p>✦ Bella Bay Academy</p><h2 id="bb-classe-titre">Un avatar humain, une vraie classe</h2><p>Style futuriste, présence réaliste et accompagnement humain : ici, on apprend un métier, on pratique et on est évaluée sérieusement.</p><ul><li>Contenu de classe réservé aux étudiantes inscrites</li><li>Examens privés, avec vérification par Bella Bay</li><li>Accès par code étudiant personnel</li><li>Invitées : présentation, formations et inscription seulement — pas d’accès à la classe</li></ul></div><figure><img src="'''+img+'''" alt="Avatar humain réaliste de Bella Bay Academy" loading="lazy" decoding="async"></figure></div><div class="bb-gate"><h3>Entrée de la classe privée</h3><form id="bb-gate-form"><label for="bb-code-etudiant">Code étudiant</label><input id="bb-code-etudiant" name="code-etudiant" autocomplete="off" inputmode="text" placeholder="Code reçu de Bella Bay" required><br><button class="bb-gold-btn" type="submit">Entrer dans la classe</button><a class="bb-gold-btn" href="#inscription">Je suis invitée : m’inscrire</a><p id="bb-gate-msg" role="status">Sans code étudiant, les modules et les examens restent fermés.</p></form></div></section>'''
if 'bb-academy-futur' not in a:
    if '<section id="formations"' in a: a=a.replace('<section id="formations"',section+'<section id="formations"',1)
    else: a=a.replace('</main>',section+'</main>',1)
a=re.sub(r'(<meta property="og:image" content=")[^"]*(")',r'\g<1>https://bellabay.ca/'+img+r'\g<2>',a,count=1)
a=lazy(a)
if 'bb-academy-20261219-js' not in a: a=a.replace('</body>',ACADEMY_JS+'</body>',1)
print('ACADEMY apres',len(a),{k:len(re.findall(k,a,re.I)) for k in ['BB-GAME','bella-pov','XP','quête','leaderboard']})
print('JEU restant',[clean(a[max(0,m.start()-300):m.start()+600]) for m in list(re.finditer('BB-GAME|bb-game-',a))[:5]]);assert 'bella-pov-academy' not in a
assert 'id="formations"' in a and 'id="inscription"' in a and 'code étudiant' in a.lower()
open('academie.html','w',encoding='utf-8').write(a)
# ---------- SW + ancien héros ----------
open('sw.js','w',encoding='utf-8').write('''const VERSION="bellabay-v14-20261219";\nself.addEventListener("install",e=>{self.skipWaiting()});\nself.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});\nself.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;if(r.mode==="navigate"||u.pathname.endsWith(".html")){e.respondWith(fetch(r).catch(()=>caches.match(r)));return}e.respondWith(caches.match(r).then(c=>c||fetch(r).then(res=>{const copy=res.clone();caches.open(VERSION).then(cache=>cache.put(r,copy));return res})))});\n''')
open('accueil-2026.js','w',encoding='utf-8').write('/* Ancien héros retiré le 2026-12-19 : le héros est maintenant dans index.html. */\n(function(){var x=document.getElementById("bb-accueil-2026");if(x)x.remove();})();\n')
if os.path.exists('.github/workflows/diagnostic-20261219.yml'): os.remove('.github/workflows/diagnostic-20261219.yml')
open('DECISIONS-A-CONFIRMER.md','w',encoding='utf-8').write('''# Décisions à confirmer — sans invention\n\n- Code BELLA (-10 %) : conditions, produits admissibles, cumul et date de fin à confirmer par Bella Bay.\n- Concours des Fêtes : prix, règlement, admissibilité, mode de participation et date du tirage à confirmer avant toute promesse.\n- Livraison : zones desservies, frais, délais et seuils à confirmer; le site renvoie aux conditions avant paiement.\n- Achetable maintenant : confirmer la source de vérité (stock/PayPal) pour distinguer durablement achat immédiat et vitrine/sur demande.\n- Academy : le code étudiant côté navigateur ferme l’affichage aux invitées, mais une vraie confidentialité des examens exige un compte/serveur.\n''')
print('TERMINE')
