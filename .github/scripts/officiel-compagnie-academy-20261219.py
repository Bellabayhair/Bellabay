import re
from pathlib import Path

MARK = "BELLA-BAY-OFFICIEL-2026-12-19"
EMAIL = "bellabay.coiffure@gmail.com"
PHRASE = "Bella Bay \u2014 la beaut\u00e9 sans fronti\u00e8res / beauty without borders"

CSS = """<style>
.bb-off{position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(900px 420px at 12% -10%,rgba(255,92,168,.38),transparent 60%),radial-gradient(800px 420px at 92% 0,rgba(124,92,255,.34),transparent 62%),linear-gradient(135deg,#120816,#24102e 48%,#0d1026);color:#fff8f1;font-family:Inter,system-ui,-apple-system,'Segoe UI',sans-serif;padding:clamp(28px,6vw,72px) clamp(18px,6vw,72px);border-bottom:1px solid rgba(255,215,170,.35)}
.bb-off:before{content:"";position:absolute;inset:0;background:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:54px 54px;mask-image:linear-gradient(to bottom,black,transparent 88%);z-index:-1}
.bb-off-wrap{max-width:1180px;margin:auto}
.bb-off-eyebrow{letter-spacing:.24em;text-transform:uppercase;font-size:.72rem;font-weight:800;color:#ffd7aa;margin:0 0 14px}
.bb-off-brand{font-family:Georgia,'Times New Roman',serif;font-size:clamp(2.6rem,9vw,6.2rem);line-height:.95;margin:0;font-weight:700}
.bb-off-brand em{font-style:italic;background:linear-gradient(90deg,#ffd7aa,#ff8fc0,#c9b8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.bb-off-phrase{font-size:clamp(1.05rem,3vw,1.55rem);line-height:1.45;max-width:820px;margin:20px 0 8px;color:#fff}
.bb-off-sub{color:#eadff2;line-height:1.65;max-width:820px;margin:0 0 26px}
.bb-off-nav{display:flex;flex-wrap:wrap;gap:10px;margin:22px 0}
.bb-off-nav a,.bb-off-btn{display:inline-flex;align-items:center;gap:8px;padding:11px 17px;border:1px solid rgba(255,215,170,.55);border-radius:999px;color:#fff;text-decoration:none;font-weight:750;background:rgba(255,255,255,.07);backdrop-filter:blur(10px)}
.bb-off-nav a:hover,.bb-off-btn:hover{background:rgba(255,143,192,.22)}
.bb-off-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin:26px 0}
.bb-off-card{background:linear-gradient(160deg,rgba(255,255,255,.11),rgba(255,255,255,.045));border:1px solid rgba(255,255,255,.18);border-radius:22px;padding:20px;box-shadow:0 18px 50px rgba(0,0,0,.24)}
.bb-off-card h3{margin:0 0 8px;font-size:1.08rem;color:#ffd7aa}
.bb-off-card p{margin:0;color:#f3eaf8;line-height:1.55;font-size:.95rem}
.bb-off-card a{color:#fff;font-weight:800}
.bb-off-price{font-size:1.7rem;font-weight:900;color:#fff;margin:10px 0 4px}
.bb-off-legal{border-top:1px solid rgba(255,255,255,.18);padding-top:18px;color:#eadff2;line-height:1.65;font-size:.94rem}
.bb-off-legal a{color:#ffd7aa;font-weight:800}
.bb-off-form{display:flex;flex-wrap:wrap;gap:10px;align-items:end;margin-top:16px}
.bb-off-form label{display:grid;gap:7px;font-weight:800;color:#ffd7aa}
.bb-off-form input{min-height:48px;border-radius:14px;border:1px solid rgba(255,255,255,.35);background:rgba(0,0,0,.28);color:#fff;padding:0 15px;font-size:1rem;min-width:min(320px,82vw)}
.bb-off-form button{min-height:48px;border:0;border-radius:14px;padding:0 20px;background:linear-gradient(90deg,#ff5ca8,#8b5cf6);color:#fff;font-weight:900;cursor:pointer}
.bb-off-note{font-size:.9rem;color:#dccfe8;line-height:1.55}
.bb-off a:focus-visible,.bb-off input:focus-visible,.bb-off button:focus-visible{outline:3px solid #ffd7aa;outline-offset:3px}
.bb-off,.bb-off p,.bb-off h2,.bb-off h3,.bb-off div,.bb-off article,.bb-off label{color:#fff8f1!important}.bb-off-eyebrow,.bb-off-card h3,.bb-off-legal a,.bb-off-form label{color:#ffd7aa!important}.bb-off-brand{color:#fff!important}.bb-off-phrase,.bb-off-phrase strong{color:#fff!important}.bb-off-sub,.bb-off-card p,.bb-off-legal,.bb-off-note{color:#f3eaf8!important}.bb-off-nav a,.bb-off-card a{color:#fff!important}.bb-off-price{color:#ffd7aa!important}@media(max-width:640px){.bb-off-nav a{flex:1 1 42%;justify-content:center}.bb-off-form button{width:100%}}
@media(prefers-reduced-motion:reduce){.bb-off *{transition:none!important}}
</style>"""

NAV = """<nav class="bb-off-nav" aria-label="Divisions officielles de Bella Bay"><a href="beauty.html">Beauty</a><a href="academie.html">Academy</a><a href="bella-ia.html">Bella IA</a><a href="pinky-app.html">Pinky</a><a href="enfants.html">BB Kids</a><a href="mailto:bellabay.coiffure@gmail.com">Contact officiel</a></nav>"""

LEGAL = """<div class="bb-off-legal"><strong>Mentions officielles.</strong> Bella Bay est une entreprise individuelle \u00e9tablie \u00e0 Laval, Qu\u00e9bec, Canada. Site officiel : <a href="https://bellabay.ca/">bellabay.ca</a>. Contact officiel : <a href="mailto:bellabay.coiffure@gmail.com">bellabay.coiffure@gmail.com</a>. Aucune adresse civique, aucun num\u00e9ro d'entreprise ni aucun t\u00e9l\u00e9phone ne sont publi\u00e9s sur cette page tant qu'ils n'ont pas \u00e9t\u00e9 confirm\u00e9s par la compagnie.</div>"""

INDEX_TOP = "<!--" + MARK + "-TOP-->" + CSS + """<section class="bb-off" aria-label="Identit\u00e9 officielle de la compagnie Bella Bay"><div class="bb-off-wrap"><p class="bb-off-eyebrow">Site officiel de la compagnie \u00b7 Laval, Qu\u00e9bec</p><p class="bb-off-brand">Bella <em>Bay</em></p><p class="bb-off-phrase"><strong>Bella Bay \u2014 la beaut\u00e9 sans fronti\u00e8res / beauty without borders</strong></p><p class="bb-off-sub">Bienvenue sur bellabay.ca, l'adresse officielle de Bella Bay et de ses divisions Beauty, Academy, Bella IA, Pinky et BB Kids. Beaut\u00e9, formation, cr\u00e9ativit\u00e9 et accompagnement, depuis Laval, Qu\u00e9bec, pour le Canada et au-del\u00e0.</p>""" + NAV + """<p class="bb-off-note">Contact officiel : <a href="mailto:bellabay.coiffure@gmail.com" style="color:#ffd7aa;font-weight:800">bellabay.coiffure@gmail.com</a></p></div></section><!--/""" + MARK + "-TOP-->"

INDEX_BOTTOM = "<!--" + MARK + "-BOTTOM-->" + """<section class="bb-off" id="compagnie-officielle" aria-label="La compagnie Bella Bay et ses divisions"><div class="bb-off-wrap"><p class="bb-off-eyebrow">La compagnie \u00b7 Identit\u00e9 officielle</p><h2 style="font-family:Georgia,serif;font-size:clamp(2rem,6vw,3.6rem);margin:0">Une maison, cinq divisions</h2><p class="bb-off-phrase"><strong>Bella Bay \u2014 la beaut\u00e9 sans fronti\u00e8res / beauty without borders</strong></p><div class="bb-off-grid"><article class="bb-off-card"><h3>Beauty</h3><p>Coiffure, extensions et boutique beaut\u00e9 Bella Bay.</p><p><a href="beauty.html">D\u00e9couvrir Beauty</a></p></article><article class="bb-off-card"><h3>Academy</h3><p>Programmes de formation beaut\u00e9, prix affich\u00e9s et attestation priv\u00e9e.</p><p><a href="academie.html">Site officiel de l'Academy</a></p></article><article class="bb-off-card"><h3>Bella IA</h3><p>L'accompagnement num\u00e9rique et cr\u00e9atif de l'univers Bella Bay.</p><p><a href="bella-ia.html">D\u00e9couvrir Bella IA</a></p></article><article class="bb-off-card"><h3>Pinky</h3><p>La division Pinky de Bella Bay, pr\u00e9sence et s\u00e9curit\u00e9 au quotidien.</p><p><a href="pinky-app.html">D\u00e9couvrir Pinky</a></p></article><article class="bb-off-card"><h3>BB Kids</h3><p>L'univers Bella Bay pens\u00e9 pour les enfants et les familles.</p><p><a href="enfants.html">D\u00e9couvrir BB Kids</a></p></article></div>""" + LEGAL + "</div></section><!--/" + MARK + "-BOTTOM-->"

ACADEMY_TOP = "<!--" + MARK + "-TOP-->" + CSS + """<section class="bb-off" aria-label="Site officiel de Bella Bay Academy"><div class="bb-off-wrap"><p class="bb-off-eyebrow">Site officiel de l'Academy \u00b7 Bella Bay \u00b7 Laval, Qu\u00e9bec</p><p class="bb-off-brand">Bella Bay <em>Academy</em></p><p class="bb-off-phrase"><strong>Bella Bay \u2014 la beaut\u00e9 sans fronti\u00e8res / beauty without borders</strong></p><p class="bb-off-sub">Une acad\u00e9mie de beaut\u00e9 au design futuriste, pens\u00e9e comme une vraie \u00e9cole : programmes clairs, prix affich\u00e9s, parcours encadr\u00e9, attestation priv\u00e9e et classe priv\u00e9e accessible avec un code \u00e9tudiant.</p>""" + NAV + """<div class="bb-off-grid" aria-label="Programmes et prix de Bella Bay Academy"><article class="bb-off-card"><h3>Coiffure</h3><p class="bb-off-price">4 500 $ CAD</p><p>13 cours \u00b7 385 h \u00b7 12 semaines. Coupe, coloration, extensions et finition.</p></article><article class="bb-off-card"><h3>Esth\u00e9tique</h3><p class="bb-off-price">3 500 $ CAD</p><p>10 cours \u00b7 300 h \u00b7 10 semaines. Soins, peau et rituels beaut\u00e9.</p></article><article class="bb-off-card"><h3>Maquillage</h3><p class="bb-off-price">2 500 $ CAD</p><p>8 cours \u00b7 240 h \u00b7 8 semaines. Maquillage beaut\u00e9, sc\u00e8ne et photo.</p></article><article class="bb-off-card"><h3>Programme complet</h3><p class="bb-off-price">10 000 $ CAD</p><p>Coiffure, esth\u00e9tique et maquillage : le parcours complet de l'Academy.</p></article></div><p class="bb-off-note">Prix d\u00e9j\u00e0 affich\u00e9s sur cette page; les modalit\u00e9s exactes sont confirm\u00e9es avant l'inscription. \u00c0 la fin du parcours r\u00e9ussi, l'\u00e9tudiante ou l'\u00e9tudiant re\u00e7oit une <strong>attestation priv\u00e9e</strong> de Bella Bay Academy. Il s'agit d'une attestation priv\u00e9e, \u00e0 ne pas confondre avec un dipl\u00f4me gouvernemental.</p><div class="bb-off-card" style="margin-top:18px"><h3>Classe priv\u00e9e \u2014 code \u00e9tudiant</h3><p>Les \u00e9tudiantes et \u00e9tudiants inscrits utilisent le code \u00e9tudiant personnel remis par l'Academy. Entre ton code : il sera transmis par courriel \u00e0 l'\u00e9quipe pour v\u00e9rification, puis l'acc\u00e8s \u00e0 ta classe priv\u00e9e te sera confirm\u00e9. Aucun acc\u00e8s automatique sans v\u00e9rification.</p><form class="bb-off-form" id="bb-code-etudiant-form"><label for="bb-code-etudiant">Code \u00e9tudiant<input id="bb-code-etudiant" name="code" type="text" autocomplete="off" required minlength="3" maxlength="64" placeholder="Ton code personnel"></label><button type="submit">Demander l'acc\u00e8s \u00e0 ma classe priv\u00e9e</button></form><p class="bb-off-note">Pas encore de code? \u00c9cris \u00e0 <a href="mailto:bellabay.coiffure@gmail.com?subject=Inscription%20Bella%20Bay%20Academy" style="color:#ffd7aa;font-weight:800">bellabay.coiffure@gmail.com</a> pour l'inscription et les prochaines classes.</p></div><script>(function(){var f=document.getElementById('bb-code-etudiant-form');if(!f)return;f.addEventListener('submit',function(e){e.preventDefault();var c=document.getElementById('bb-code-etudiant').value.trim();if(!c)return;var s=encodeURIComponent('Classe priv\u00e9e Bella Bay Academy \u2014 code \u00e9tudiant');var b=encodeURIComponent('Bonjour Bella Bay Academy, je demande l acces a ma classe privee. Code etudiant : '+c+'. Merci de verifier mon inscription.');window.location.href='mailto:bellabay.coiffure@gmail.com?subject='+s+'&body='+b;});})();</script></div></section><!--/""" + MARK + "-TOP-->"

ACADEMY_BOTTOM = "<!--" + MARK + "-BOTTOM-->" + """<section class="bb-off" id="academy-officielle" aria-label="Mentions officielles de Bella Bay Academy"><div class="bb-off-wrap"><p class="bb-off-eyebrow">Bella Bay Academy \u00b7 Division officielle de Bella Bay</p><h2 style="font-family:Georgia,serif;font-size:clamp(2rem,6vw,3.4rem);margin:0">Apprendre, pratiquer, rayonner</h2><p class="bb-off-phrase"><strong>Bella Bay \u2014 la beaut\u00e9 sans fronti\u00e8res / beauty without borders</strong></p><p class="bb-off-sub">Programmes : Coiffure 4 500 $ CAD, Esth\u00e9tique 3 500 $ CAD, Maquillage 2 500 $ CAD, Programme complet 10 000 $ CAD. Attestation priv\u00e9e de Bella Bay Academy \u00e0 la fin du parcours r\u00e9ussi. Classe priv\u00e9e avec code \u00e9tudiant personnel, apr\u00e8s v\u00e9rification de l'inscription.</p>""" + LEGAL + "</div></section><!--/" + MARK + "-BOTTOM-->"

def strip_marked(html):
    for part in ("HEAD", "TOP", "BOTTOM"):
        html = re.sub(r"<!--" + MARK + "-" + part + r"-->.*?<!--/" + MARK + "-" + part + r"-->", "", html, flags=re.S)
    return html

def set_title(html, title):
    if re.search(r"<title>.*?</title>", html, flags=re.S | re.I):
        return re.sub(r"<title>.*?</title>", "<title>" + title + "</title>", html, count=1, flags=re.S | re.I)
    return html.replace("</head>", "<title>" + title + "</title></head>", 1)

def set_meta(html, attr, key, value):
    tag = '<meta ' + attr + '="' + key + '" content="' + value + '">'
    pat = r'<meta[^>]+' + attr + r'=["\']' + re.escape(key) + r'["\'][^>]*>'
    if re.search(pat, html, flags=re.I):
        return re.sub(pat, tag, html, count=1, flags=re.I)
    return html.replace("</head>", tag + "</head>", 1)

def set_canonical(html, url):
    tag = '<link rel="canonical" href="' + url + '">'
    pat = r'<link[^>]+rel=["\']canonical["\'][^>]*>'
    if re.search(pat, html, flags=re.I):
        return re.sub(pat, tag, html, count=1, flags=re.I)
    return html.replace("</head>", tag + "</head>", 1)

def seo(html, title, desc, url, jsonld):
    html = set_title(html, title)
    html = set_meta(html, "name", "description", desc)
    html = set_meta(html, "name", "robots", "index, follow")
    html = set_meta(html, "property", "og:type", "website")
    html = set_meta(html, "property", "og:site_name", "Bella Bay")
    html = set_meta(html, "property", "og:title", title)
    html = set_meta(html, "property", "og:description", desc)
    html = set_meta(html, "property", "og:url", url)
    html = set_meta(html, "property", "og:locale", "fr_CA")
    html = set_meta(html, "name", "twitter:card", "summary_large_image")
    html = set_meta(html, "name", "twitter:title", title)
    html = set_meta(html, "name", "twitter:description", desc)
    html = set_canonical(html, url)
    block = "<!--" + MARK + "-HEAD--><script type=\"application/ld+json\">" + jsonld + "</script><!--/" + MARK + "-HEAD-->"
    return html.replace("</head>", block + "</head>", 1)

def insert_top(html, block):
    m = re.search(r"<body[^>]*>", html, flags=re.I)
    assert m, "balise body introuvable"
    return html[:m.end()] + block + html[m.end():]

def insert_bottom(html, block):
    i = html.lower().rfind("</body>")
    assert i >= 0, "fermeture body introuvable"
    return html[:i] + block + html[i:]

def counts(html): html = html[html.lower().find('<body'):] if '<body' in html.lower() else html; low = html.lower(); return {"paypal": low.count("paypal"), "prix": html.count("$"), "produit": low.count("produit")}

def process(path, title, desc, url, jsonld, top, bottom):
    p = Path(path)
    before = p.read_text(encoding="utf-8")
    c0 = counts(before)
    html = strip_marked(before)
    html = seo(html, title, desc, url, jsonld)
    html = insert_top(html, top)
    html = insert_bottom(html, bottom)
    c1 = counts(html)
    for k in c0:
        assert c1[k] >= c0[k], (path, k, c0, c1)
    for needle in (PHRASE, EMAIL, "entreprise individuelle", "Laval", "Beauty", "Academy", "Bella IA", "Pinky", "BB Kids"):
        assert needle in html, (path, needle)
    if html != before:
        p.write_text(html, encoding="utf-8")
    print(path, "paypal", c0["paypal"], "->", c1["paypal"], "prix", c0["prix"], "->", c1["prix"])

ORG = '{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://bellabay.ca/#compagnie","name":"Bella Bay","slogan":"Bella Bay \\u2014 la beaut\\u00e9 sans fronti\\u00e8res / beauty without borders","url":"https://bellabay.ca/","email":"bellabay.coiffure@gmail.com","address":{"@type":"PostalAddress","addressLocality":"Laval","addressRegion":"QC","addressCountry":"CA"},"department":[{"@type":"Organization","name":"Bella Bay Beauty","url":"https://bellabay.ca/beauty.html"},{"@type":"Organization","name":"Bella Bay Academy","url":"https://bellabay.ca/academie.html"},{"@type":"Organization","name":"Bella IA","url":"https://bellabay.ca/bella-ia.html"},{"@type":"Organization","name":"Pinky","url":"https://bellabay.ca/pinky-app.html"},{"@type":"Organization","name":"BB Kids","url":"https://bellabay.ca/enfants.html"}]},{"@type":"WebSite","@id":"https://bellabay.ca/#site","name":"Bella Bay \u2014 site officiel","url":"https://bellabay.ca/","inLanguage":"fr-CA","publisher":{"@id":"https://bellabay.ca/#compagnie"}}]}'

ACADEMY_LD = '{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://bellabay.ca/#compagnie","name":"Bella Bay","slogan":"Bella Bay \\u2014 la beaut\\u00e9 sans fronti\\u00e8res / beauty without borders","url":"https://bellabay.ca/","email":"bellabay.coiffure@gmail.com","address":{"@type":"PostalAddress","addressLocality":"Laval","addressRegion":"QC","addressCountry":"CA"}},{"@type":"EducationalOrganization","@id":"https://bellabay.ca/academie.html#academy","name":"Bella Bay Academy","description":"Acad\\u00e9mie de beaut\\u00e9 priv\\u00e9e : programmes avec prix affich\\u00e9s, attestation priv\\u00e9e et classe priv\\u00e9e avec code \\u00e9tudiant.","url":"https://bellabay.ca/academie.html","email":"bellabay.coiffure@gmail.com","parentOrganization":{"@id":"https://bellabay.ca/#compagnie"}}]}'

process("index.html", "Bella Bay \u2014 Site officiel | La beaut\u00e9 sans fronti\u00e8res \u00b7 Laval, Qu\u00e9bec", "Site officiel de Bella Bay, entreprise individuelle \u00e0 Laval, Qu\u00e9bec. Bella Bay \u2014 la beaut\u00e9 sans fronti\u00e8res / beauty without borders. Divisions Beauty, Academy, Bella IA, Pinky et BB Kids. Contact : bellabay.coiffure@gmail.com.", "https://bellabay.ca/", ORG, INDEX_TOP, INDEX_BOTTOM)

process("academie.html", "Bella Bay Academy \u2014 Site officiel | Programmes, prix et attestation priv\u00e9e", "Site officiel de Bella Bay Academy \u00e0 Laval, Qu\u00e9bec : programmes de beaut\u00e9 avec prix affich\u00e9s (2 500 $ \u00e0 10 000 $ CAD), attestation priv\u00e9e et classe priv\u00e9e avec code \u00e9tudiant. Bella Bay \u2014 la beaut\u00e9 sans fronti\u00e8res / beauty without borders.", "https://bellabay.ca/academie.html", ACADEMY_LD, ACADEMY_TOP, ACADEMY_BOTTOM)

sm = Path("sitemap.xml")
if sm.exists():
    s = sm.read_text(encoding="utf-8")
    for loc in ("https://bellabay.ca/", "https://bellabay.ca/academie.html"):
        s = re.sub(r"(<loc>" + re.escape(loc) + r"</loc>\\s*<lastmod>)[^<]+(</lastmod>)", r"\\g<1>2026-12-19\\g<2>", s)
    sm.write_text(s, encoding="utf-8")
    print("sitemap.xml lastmod 2026-12-19")

print("OK officiel compagnie + academy, aucun retrait PayPal/produit")
