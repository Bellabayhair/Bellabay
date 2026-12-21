# Bella Bay - clarte, categories, garde prix (21 dec. 2026)
# Insertions seulement, rien retire. Sauvegarde = branche du workflow.
from pathlib import Path

PAGES = ['index.html', 'espace-client.html', 'espace-etudiant.html', 'academie.html', 'boutique.html']
JS = r'''
/* Bella Bay - clarte mobile, categories, garde prix (21 dec. 2026).
   Clair, propre, pro, jeune adulte cool. Rose poudre et dore fin.
   Rien retire : contraste, boutons flottants sans recouvrir,
   categories en demande, aucun produit sans prix encaissable. */
(function () {
  'use strict';
  if (window.__bbClarte20261221) return;
  window.__bbClarte20261221 = true;
  var style = document.createElement('style');
  style.textContent = [
    'body{padding-bottom:104px!important}',
    'h1,h2,h3{text-wrap:balance}',
    'p,li{line-height:1.55}',
    'a:focus-visible,button:focus-visible{outline:3px solid #c9a24b;outline-offset:2px}',
    '.bb-clarte-banner{background:#fff8f3;color:#3d1230;border-bottom:2px solid #e8c9d4;padding:12px 16px;font:600 15px/1.45 system-ui,sans-serif;text-align:center}',
    '.bb-clarte-banner a{color:#7a103f;text-decoration:underline}',
    '.bb-categories{background:linear-gradient(180deg,#fff8f3,#fdf0f4);color:#3d1230;padding:28px 18px;margin:24px auto;max-width:1100px;border:1px solid #e8c9d4;border-radius:24px;box-shadow:0 12px 32px rgba(122,16,63,.10)}',
    '.bb-categories h2{margin:0 0 8px;font-size:clamp(24px,6vw,38px);color:#4a0e2e}',
    '.bb-categories p{margin:0 0 16px;color:#5b2440}',
    '.bb-categories nav{display:flex;flex-wrap:wrap;gap:10px}',
    '.bb-categories a{background:#fff;color:#7a103f;border:1.5px solid #d9a7ba;border-radius:999px;padding:10px 16px;font-weight:700;text-decoration:none}',
    '.bb-categories a:active,.bb-categories a:hover{background:#7a103f;color:#fff}',
    '.bb-prix-bloque{opacity:.65!important;pointer-events:none!important}'
  ].join('\n');
  document.head.appendChild(style);

  function bandeauEspace() {
    var p = location.pathname;
    var msg = '';
    if (p.indexOf('espace-client') > -1) {
      msg = 'Ici : Espace etudiant Academy (adresse historique). Ton espace client est sur <a href="/espace-etudiant.html">espace-etudiant.html</a>.';
    } else if (p.indexOf('espace-etudiant') > -1) {
      msg = 'Ici : Espace client et acces eleve Academy (adresse historique). L\'espace etudiant est sur <a href="/espace-client.html">espace-client.html</a>.';
    }
    if (!msg || document.querySelector('.bb-clarte-banner')) return;
    var b = document.createElement('div');
    b.className = 'bb-clarte-banner';
    b.innerHTML = msg;
    document.body.insertBefore(b, document.body.firstChild);
  }

  function categories() {
    var p = location.pathname;
    if (!(p === '/' || p.indexOf('index') > -1)) return;
    if (document.querySelector('.bb-categories')) return;
    var cats = ['Decoloration','Coloration','Couleur fantaisie','Accessoires coiffure','Accessoires esthetique','Spa','Accessoires vetements','Bijoux','Produits numeriques','BB Kids'];
    var s = document.createElement('section');
    s.className = 'bb-categories';
    s.setAttribute('aria-label', 'Categories en demande');
    var html = '<h2>Categories en demande</h2>' +
      '<p>Produits avant services. Oxydant 10, 20 ou 30 volumes seulement, jamais 40. ' +
      'Cosmetiques : INCI a confirmer avant vente encaissable. Aucun prix invente : prix a confirmer = pas encore encaissable.</p><nav>';
    cats.forEach(function (c) {
      html += '<a href="/boutique.html?categorie=' + encodeURIComponent(c) + '">' + c + '</a>';
    });
    html += '<a href="/espace-etudiant.html">Espace client</a>' +
      '<a href="/espace-client.html">Espace eleve Academy</a></nav>';
    s.innerHTML = html;
    var footer = document.querySelector('footer');
    if (footer && footer.parentNode) footer.parentNode.insertBefore(s, footer);
    else document.body.appendChild(s);
  }

  function flottants() {
    var els = document.querySelectorAll('a,button,div');
    var bas = 12;
    els.forEach(function (el) {
      var t = (el.textContent || '').trim();
      if (!/^(Panier|Bella IA)/.test(t) || t.length > 40) return;
      var cs = getComputedStyle(el);
      if (cs.position !== 'fixed') return;
      el.style.setProperty('right', '12px', 'important');
      el.style.setProperty('left', 'auto', 'important');
      el.style.setProperty('bottom', 'calc(env(safe-area-inset-bottom, 0px) + ' + bas + 'px)', 'important');
      el.style.setProperty('max-width', '46vw', 'important');
      el.style.setProperty('z-index', '9990', 'important');
      bas += 64;
    });
  }

  function gardePrix() {
    document.querySelectorAll('button,a').forEach(function (btn) {
      if ((btn.textContent || '').indexOf('Ajouter au panier') === -1) return;
      var n = btn;
      for (var d = 0; d < 6 && n; d++) {
        var t = (n.textContent || '').toLowerCase();
        if ((t.indexOf('prix a confirmer') > -1 || t.indexOf('prix \u00e0 confirmer') > -1) && !/[0-9]+[.,][0-9]{2}\s*\$/.test(t)) {
          btn.classList.add('bb-prix-bloque');
          btn.setAttribute('aria-disabled', 'true');
          if (btn.tagName === 'BUTTON') btn.disabled = true;
          btn.textContent = 'Prix a confirmer - pas encore encaissable';
          return;
        }
        n = n.parentNode;
      }
    });
  }

  function routage(){document.querySelectorAll('a').forEach(function(a){var t=(a.textContent||'').trim().toLowerCase();if(t.length>34)return;if((t.indexOf('academy')>-1||t.indexOf('académie')>-1)&&t.indexOf('espace')===-1)a.href='/academie.html';else if(t.indexOf('élèves')>-1||t.indexOf('eleves')>-1||t.indexOf('espace étudiant')>-1)a.href='/espace-client.html';else if(t.indexOf('client')>-1)a.href='/espace-etudiant.html';else if(t.indexOf('campus')>-1)a.href='/campus.html';});} function fetes(){var p=location.pathname;if(!(p==='/'||p.indexOf('index')>-1)||document.querySelector('.bb-fetes'))return;var d=document.createElement('div');d.className='bb-fetes';d.setAttribute('aria-hidden','true');d.style.cssText='position:absolute;top:0;left:0;right:0;height:72vh;pointer-events:none;z-index:1;opacity:.32;background:radial-gradient(circle at 18% 22%,rgba(255,215,160,.95) 0 3px,transparent 4px),radial-gradient(circle at 82% 18%,rgba(255,183,213,.95) 0 4px,transparent 5px),radial-gradient(circle at 64% 42%,rgba(255,235,190,.9) 0 2px,transparent 3px),linear-gradient(180deg,rgba(255,214,231,.55),rgba(255,248,243,0));';document.body.insertBefore(d,document.body.firstChild);} function digital(){var p=location.pathname;if(!(p==='/'||p.indexOf('index')>-1)||document.querySelector('.bb-digital'))return;var s=document.createElement('section');s.className='bb-categories bb-digital';s.innerHTML='<h2>BB Digital Factory - premier lot</h2><p>Guides et planners originaux Bella Bay, prix test approuves. Fichier original en controle qualite avant vente encaissable sur Payhip; aucun faux produit physique. Boutique existante : 21 produits Payhip BellaBayAcademy.</p><nav><a href="https://payhip.com/BellaBayAcademy">Planner salon Bella Bay - 14,99 $ CAD - voir Payhip</a><a href="https://payhip.com/BellaBayAcademy">Guide coloration prudente - 19,99 $ CAD - voir Payhip</a><a href="https://payhip.com/BellaBayAcademy">Planner beaute 90 jours - 24,99 $ CAD - voir Payhip</a></nav>';var c=document.querySelector('.bb-categories');if(c&&c.parentNode)c.parentNode.insertBefore(s,c);else document.body.appendChild(s);} function init() { routage(); bandeauEspace(); categories(); digital(); fetes(); flottants(); gardePrix(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  setInterval(function () { routage(); flottants(); gardePrix(); }, 1500);
})();
'''


def main():
    Path('bella-clarte-20261221.js').write_text(JS.lstrip('\n'), encoding='utf-8')
    print('bella-clarte-20261221.js ecrit')
    for nom in PAGES:
        p = Path(nom)
        if not p.exists():
            print('absente, ignoree :', nom)
            continue
        html = p.read_text(encoding='utf-8')
        print(nom, 'octets avant:', len(html.encode('utf-8')))
        if nom == 'index.html':
            assert len(html) > 1000000, 'index anormalement petit : arret'
        if 'bella-clarte-20261221.js' in html:
            p.write_text(html.replace('bella-clarte-20261221.js?v=20261221c', 'bella-clarte-20261221.js?v=20261221d'), encoding='utf-8'); print('version b :', nom)
            continue
        pos = html.rfind('</body>')
        assert pos > 0, nom + ' sans /body : arret'
        bloc = '<!-- Bella Bay : clarte mobile + categories (21 dec. 2026) -->\n<script src="/bella-clarte-20261221.js?v=20261221" defer></script>\n'
        nouveau = html[:pos] + bloc + html[pos:]
        assert len(nouveau) > len(html)
        p.write_text(nouveau, encoding='utf-8')
        print('branchee :', nom)
    print('OK clarte categories')


if __name__ == '__main__':
    main()
ROSE=r"""
/* Bella Academy rose poudré, doré fin — ajout 2026-12-21, rien retiré */
(function(){function go(){if(location.pathname.indexOf('academie')<0)return;if(document.getElementById('bb-academy-rose'))return;var s=document.createElement('style');s.textContent='body{background:linear-gradient(180deg,#fff9fa,#f8e6eb 42%,#fff6ef)!important;color:#4b2434!important;padding-bottom:170px!important}h1,h2,h3{font-family:Georgia,serif!important}';document.head.appendChild(s);document.querySelectorAll('body *').forEach(function(e){if(e.tagName==='IMG'||e.tagName==='VIDEO')return;var m=getComputedStyle(e).backgroundColor.match(/\d+/g);if(m&&m.length>=3){var l=(+m[0]*.299+ +m[1]*.587+ +m[2]*.114);if(l<95){e.style.setProperty('background-color','#fff7f9','important');e.style.setProperty('color','#4b2434','important');e.style.setProperty('border-color','#c9a24b','important');}}});var b='display:inline-block;padding:12px 16px;border:1px solid #c9a24b;border-radius:999px;background:#fff;color:#5b2740;text-decoration:none;font-weight:700';var h=document.createElement('section');h.id='bb-academy-rose';h.setAttribute('style','padding:18px 12px 6px');h.innerHTML='<div style="max-width:1100px;margin:0 auto;padding:28px 18px;text-align:center;background:linear-gradient(rgba(255,248,250,.95),rgba(248,230,235,.95)),url(/images/academy-hero-20261219.webp) center/cover;border:1px solid #c9a24b;border-radius:28px;color:#4b2434"><img src="/logo-bb.png" alt="Logo coquillage BB complet Bella Bay" style="width:160px;max-width:58%;height:auto"><p style="letter-spacing:.18em;color:#9a7b2d;font-weight:700">BELLA BAY ACADEMY</p><h2 style="font-size:clamp(30px,7vw,56px);margin:8px 0;color:#5b2740">Classe rose luxe — Reine de la beauté</h2><p><strong>Bella Bay — la beauté sans frontières</strong><br>beauty without borders</p><nav aria-label="Navigation Bella Bay" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:18px 0"><a style="'+b+'" href="/campus.html">Campus</a><a style="'+b+'" href="/academie.html">Academy</a><a style="'+b+'" href="/espace-eleve.html">Élèves</a><a style="'+b+'" href="/espace-client.html">Client</a></nav><p>Bienvenue au campus — espace élèves séparé, espace client séparé.</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:16px 0"><div style="background:#fff;border:1px solid #e5c9a8;border-radius:18px;padding:14px"><strong>Coiffure</strong><br>4 500 $ · 385 h</div><div style="background:#fff;border:1px solid #e5c9a8;border-radius:18px;padding:14px"><strong>Esthétique</strong><br>3 500 $ · 352 h</div><div style="background:#fff;border:1px solid #e5c9a8;border-radius:18px;padding:14px"><strong>Maquillage</strong><br>2 500 $ · 36 h</div><div style="background:#fff;border:1px solid #e5c9a8;border-radius:18px;padding:14px"><strong>Programme complet</strong><br>10 000 $</div></div><p><strong>884 h · 32 cours · 21 modules</strong><br>Attestation privée Bella Bay Academy — pas un DEP.</p><div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:16px 0"><a style="'+b+'" href="/boutique-numerique.html">Boutique numérique — 10 produits Payhip</a><a style="'+b+'" href="/bb-kids-world/">BB Kids</a><a style="'+b+'" href="mailto:bellabay.coiffure@gmail.com?subject=Carte%20cadeau%20Bella%20Bay">Carte cadeau</a><a style="'+b+'" rel="sponsored nofollow" href="https://www.amazon.ca/?tag=bellabay0c-20">Amazon #pub</a></div><p style="font-size:13px">Carte cadeau : montant libre, PDF manuel après paiement PayPal confirmé. Affiliation Amazon #pub. Produits physiques : prix et photo affichés; aucun encaissement sans fournisseur confirmé par écrit.</p></div>';document.body.insertBefore(h,document.body.firstChild);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
"""
_p=Path('bella-clarte-20261221.js')
_t=_p.read_text(encoding='utf-8')
if 'bb-academy-rose' not in _t:
    _p.write_text(_t+ROSE,encoding='utf-8')
    print('Academy rose ajoutee')

# Correction Bella 2026-12-21 : bloc du haut Academy retire, contenu conserve, apercu avant validation
_p.write_text(_p.read_text(encoding='utf-8').replace(ROSE,''),encoding='utf-8')
print('Bloc Academy du haut retire')
