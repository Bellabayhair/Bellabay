# Design luxe seulement : ajoute un bloc CSS/JS, ne retire aucun produit ni lien.
import re
p='index.html'
s=open(p,encoding='utf-8').read()
def counts(x):
    return {'href':x.count('href='),'paypal':x.lower().count('paypal'),'academ':x.lower().count('academ'),'campus':x.lower().count('campus'),'produits258':x.count('258 produits')}
s=re.sub(r'<!--BB-DESIGN-LUXE-1553-->.*?<!--/BB-DESIGN-LUXE-1553-->','',s,flags=re.S)
avant=counts(s)
print('AVANT',avant,'taille',len(s))
for a,b in [('LIVRAISON RAPIDE','LIVRAISON SUIVIE'),('Livraison rapide','Livraison suivie')]:
    print('TEXTE',a,s.count(a))
    s=s.replace(a,b)
BLOC=r'''<!--BB-DESIGN-LUXE-1553-->
<style id="bb-design-luxe-1553">
html,body{overflow-x:hidden!important}img{max-width:100%}
section.hero{display:block!important;background:linear-gradient(180deg,#f6e3df,#fbf0ea 55%,#fffaf5)!important;color:#2e1c24!important;text-align:center!important;padding:clamp(48px,8vw,96px) 20px clamp(44px,7vw,80px)!important;min-height:0!important}
section.hero::before,section.hero::after{opacity:.12!important}
section.hero .hero-content{max-width:920px!important;margin:0 auto!important;text-align:center!important;position:relative!important;z-index:2!important;background:transparent!important;border:0!important;box-shadow:none!important}
section.hero .hero-content::before{content:"";display:block;width:72px;height:1px;background:#b08a3e;margin:0 auto 26px}
section.hero *{text-shadow:none!important}
section.hero div,section.hero span,section.hero small,section.hero li,section.hero strong,section.hero b{color:#543b47!important}
section.hero a{color:#6d4c14!important}
section.hero h1,section.hero h2{color:#341f2a!important;font-size:clamp(2.7rem,9vw,5.4rem)!important;line-height:1.04!important;letter-spacing:-.02em!important;margin:0 auto 22px!important;max-width:860px!important;text-align:center!important}
section.hero h1 em,section.hero h1 i,section.hero h1 span{color:#8a5a1d!important}
section.hero p,section.hero .hero-content p{color:#543b47!important;font-size:clamp(1.05rem,4vw,1.3rem)!important;line-height:1.65!important;max-width:680px!important;margin:0 auto 14px!important;text-align:center!important}
section.hero .hero-stats{display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:10px 30px!important;border:0!important;margin:22px auto!important}
section.hero .hero-stats>*{border:0!important;padding:0!important;text-align:center!important}
section.hero .bb-hero-actions{display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:12px!important;margin:30px auto 10px!important}
section.hero .bb-gold-btn,section.hero a[href*="campus"]{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:54px!important;padding:15px 28px!important;border-radius:2px!important;background:linear-gradient(180deg,#e3c47c,#c9a24b)!important;color:#241407!important;border:1px solid #a97f2f!important;box-shadow:none!important;font-weight:700!important;font-size:.82rem!important;letter-spacing:.14em!important;text-transform:uppercase!important;text-decoration:none!important}
section.hero a[href*="campus"]{background:#fffaf5!important;color:#6d4c14!important;border:1px solid #b08a3e!important;margin:0!important}
section.hero a[href*="academie"]:not(.bb-gold-btn){display:none!important}
section.hero *:has(>a[href*="academie"]),section.hero *:has(>*>a[href*="academie"]),section.hero *:has(>a[href*="campus"]),section.hero *:has(>*>a[href*="campus"]){background:transparent!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:0!important}
section.hero figure:empty{display:none!important}
section.hero .bb-academy-large{display:block!important;width:min(980px,100%)!important;max-width:980px!important;height:auto!important;aspect-ratio:16/10!important;object-fit:cover!important;object-position:center!important;border-radius:2px!important;border:1px solid #c9a24b!important;margin:34px auto 0!important;box-shadow:0 18px 44px rgba(52,31,42,.16)!important}
section.hero .bb-badge{border-radius:2px!important;border:1px solid #b08a3e!important;color:#6d4c14!important;background:rgba(255,250,245,.85)!important;letter-spacing:.08em!important}
.bb-academy-futur{background:#fff9f5!important;border:1px solid #c9a24b!important;border-radius:2px!important;box-shadow:none!important;color:#2e1c24!important}
.bb-academy-futur h2{color:#341f2a!important}.bb-academy-futur p,.bb-academy-futur li{color:#543b47!important}
.bb-academy-grid img{border-radius:2px!important;border:1px solid #c9a24b!important;object-fit:cover!important}.bb-academy-futur a{border-radius:2px!important}
section.hero input[type="checkbox"]{display:none!important}section.hero a[href^="#"]{position:static!important;display:block!important;margin:18px auto 0!important;letter-spacing:.18em!important;text-transform:uppercase!important;font-size:.72rem!important} @media(max-width:640px){section.hero{padding:44px 18px 48px!important}section.hero h1,section.hero h2{font-size:2.75rem!important}section.hero .bb-hero-actions{flex-direction:column!important;align-items:center!important}section.hero .bb-gold-btn,section.hero a[href*="campus"]{width:100%!important;max-width:340px!important}section.hero .bb-academy-large{aspect-ratio:4/3!important;margin-top:26px!important}}
</style>
<script id="bb-design-luxe-1553-js">(function(){function fix(){var hero=document.querySelector('section.hero');if(!hero)return;var actions=hero.querySelector('.bb-hero-actions');var campus=hero.querySelector('a[href*="campus"]');if(actions&&campus&&campus.parentNode!==actions){actions.appendChild(campus);}var img=hero.querySelector('.bb-hero-img');if(img){img.classList.add('bb-academy-large');if(img.parentNode!==hero){hero.appendChild(img);}}}fix();document.addEventListener('DOMContentLoaded',fix);setTimeout(fix,600);setTimeout(fix,1600);})();</script>
<!--/BB-DESIGN-LUXE-1553-->'''
s=s.replace('</body>',BLOC+'\n</body>',1) if '</body>' in s else s+BLOC
apres=counts(s)
print('APRES',apres,'taille',len(s))
for k in avant:
    assert apres[k]>=avant[k],(k,avant[k],apres[k])
assert 'bb-design-luxe-1553' in s
open(p,'w',encoding='utf-8').write(s)
print('OK design seulement, aucun lien retire')
