/* Bella IA — Service clientele 24/24, partout sauf Campus et Ecole.
   2026-12-18. Bouton fixe bas-droite + panneau de discussion simple.
   Reponses honnetes seulement : prix reels, attestation privee Bella Bay,
   confirmation personnelle avant paiement. Aucune donnee envoyee. */
(function () {
  "use strict";
  if (window.__bbIa24) return;
  window.__bbIa24 = true;
  if (!window.__bbEtiquetteProduits && !document.querySelector('script[src*="bella-etiquette-produits.js"]')) {
    var bbEtiquetteScript = document.createElement("script");
    bbEtiquetteScript.src = "/bella-etiquette-produits.js?v=20261225-etiquette";
    bbEtiquetteScript.defer = true;
    (document.head || document.documentElement).appendChild(bbEtiquetteScript);
  }

  var chemin = (location.pathname || "").toLowerCase();
  var exclus = ["campus", "academie", "academy", "espace-etudiant", "classes", "/manuels/", "bb-kids"];
  for (var i = 0; i < exclus.length; i++) {
    if (chemin.indexOf(exclus[i]) !== -1) return;
  }

  var BASE = "https://bellabay.ca";
  var css = document.createElement("style");
  css.textContent =
    "#bb-ia24-btn{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:99990;display:flex;align-items:center;gap:8px;background:#fffdf8;color:#111;border:2px solid #c9a45c;border-radius:0;padding:8px 14px 8px 8px;font:700 15px Montserrat,Arial,sans-serif;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,.28)}" +
    "#bb-ia24-btn img{width:30px;height:30px;border-radius:50%;object-fit:cover}" +
    "#bb-ia24-btn small{display:block;font-size:10px;font-weight:600;color:#8c6d2d;letter-spacing:.08em}" +
    "#bb-ia24-panel{position:fixed;right:14px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:99991;width:min(360px,calc(100vw - 28px));max-height:min(560px,calc(100vh - 110px));display:none;flex-direction:column;background:#fffdf8;color:#111;border:2px solid #c9a45c;border-radius:0;box-shadow:0 18px 44px rgba(0,0,0,.32);font-family:Montserrat,Arial,sans-serif;overflow:hidden}" +
    "#bb-ia24-panel.ouvert{display:flex}" +
    ".bb-ia24-head{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid #ead9c2;background:#111;color:#fff}" +
    ".bb-ia24-head img{width:38px;height:38px;border-radius:50%;object-fit:cover;border:1px solid #c9a45c}" +
    ".bb-ia24-head b{font-size:16px}.bb-ia24-head small{display:block;color:#e8cf98;font-size:11px;letter-spacing:.06em}" +
    "#bb-ia24-close{margin-left:auto;background:none;border:1px solid #c9a45c;color:#fff;width:32px;height:32px;font-size:16px;cursor:pointer;border-radius:0}" +
    "#bb-ia24-msgs{padding:14px;overflow-y:auto;display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:1.45}" +
    ".bb-ia24-msg{max-width:88%;padding:10px 12px;border:1px solid #ead9c2;border-radius:0;background:#fff;color:#111;white-space:pre-line}" +
    ".bb-ia24-msg.moi{align-self:flex-end;background:#111;color:#fff;border-color:#c9a45c}" +
    ".bb-ia24-msg a{color:#8c6d2d;font-weight:700}" +
    "#bb-ia24-chips{display:flex;flex-wrap:wrap;gap:8px;padding:0 14px 12px}" +
    "#bb-ia24-chips button{background:#fff;color:#111;border:1px solid #c9a45c;border-radius:0;padding:8px 10px;font:600 12px Montserrat,Arial,sans-serif;cursor:pointer}" +
    "#bb-ia24-form{display:flex;border-top:1px solid #ead9c2}" +
    "#bb-ia24-input{flex:1;border:0;padding:14px;font:400 14px Montserrat,Arial,sans-serif;color:#111;background:#fff;min-width:0}" +
    "#bb-ia24-send{background:#111;color:#e8cf98;border:0;border-left:1px solid #c9a45c;padding:0 18px;font:700 14px Montserrat,Arial,sans-serif;cursor:pointer}";
  document.head.appendChild(css);

  /* Retire un ancien bouton fixe Bella IA pour ne pas doubler. */
  Array.prototype.forEach.call(document.querySelectorAll("button,a,div"), function (el) {
    if (el.id === "bb-ia24-btn") return;
    var t = (el.textContent || "").trim();
    if (t === "✨ Bella IA" || t === "Bella IA") {
      var s = window.getComputedStyle(el);
      if (s.position === "fixed") el.style.display = "none";
    }
  });

  var btn = document.createElement("button");
  btn.id = "bb-ia24-btn";
  btn.type = "button";
  btn.setAttribute("aria-label", "Bella IA, service clientele 24 sur 24");
  btn.innerHTML = '<img src="' + BASE + '/logo-bb.png" alt="Bella Bay"><span>Bella IA<small>SERVICE CLIENTÈLE · 24/24</small></span>';

  var panel = document.createElement("section");
  panel.id = "bb-ia24-panel";
  panel.setAttribute("aria-label", "Bella IA service clientele");
  panel.innerHTML =
    '<div class="bb-ia24-head"><img src="' + BASE + '/logo-bb.png" alt="Bella Bay">' +
    "<div><b>Bella IA</b><small>SERVICE CLIENTÈLE · 24/24</small></div>" +
    '<button id="bb-ia24-close" type="button" aria-label="Fermer">×</button></div>' +
    '<div id="bb-ia24-msgs"></div><div id="bb-ia24-chips"></div>' +
    '<form id="bb-ia24-form"><input id="bb-ia24-input" type="text" maxlength="600" placeholder="Écris ta question… sans mot de passe ni code" autocomplete="off">' +
    '<button id="bb-ia24-send" type="submit">Envoyer</button></form>';

  function monter() {
    if (!document.body) return;
    document.body.appendChild(btn);
    document.body.appendChild(panel);
    majVisibilite();
  }
  if (document.body) monter();
  else document.addEventListener("DOMContentLoaded", monter);

  /* Dans l'application : cachee sur Campus, Academy et Eleves. */
  function majVisibilite() {
    var h = (location.hash || "").toLowerCase();
    var cache = /campus|academy|academie|eleves|élèves/.test(h);
    btn.style.display = cache ? "none" : "flex";
    if (cache) panel.classList.remove("ouvert");
  }
  window.addEventListener("hashchange", majVisibilite);

  var msgs, chips;
  function dire(texte, moi) {
    var d = document.createElement("div");
    d.className = "bb-ia24-msg" + (moi ? " moi" : "");
    d.innerHTML = texte;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  var REPONSES = [
    [/mascara/i,
     "👁️ Mascara Bella Bay : <b>17,99 $ CAD</b> — code BELLA : -10 % sur les produits physiques (manuels, pack toutes langues, produits numériques et trousses exclus).\n<a href=\"" + BASE + "/produit/bb-mascara.html\">Voir le mascara</a>"],
    [/manuel|formation|cours|academy|académie|ecole|école|884|diplome|diplôme|dep|certif/i,
     "🎓 Bella Bay Academy : programme complet <b>884 h</b>, manuels PDF <b>Manuel Coiffure 89 $ · Manuel Esthétique 89 $ · Manuel Vente/Gestion 69 $ · pack toutes langues 199 $ CAD</b> — code BELLA non applicable aux manuels, au pack, aux produits numériques ni aux trousses, livrés tout de suite après paiement.\nAttestation privée Bella Bay.\n<a href=\"" + BASE + "/academie.html\">Voir l'Academy</a>"],
    [/prix|code|promo|rabais|bella -10|10 ?%/i,
     "🏷️ Code <b>BELLA</b> : <b>-10 %</b> sur les produits physiques seulement. Manuels, pack toutes langues, produits numériques et trousses exclus : ils gardent leur prix.\nOn confirme toujours le total avec toi avant paiement."],
    [/livraison|delai|délai|expedition|expédition|stock|commande/i,
     "📦 Produits physiques : <b>disponibles sur commande</b>. On confirme personnellement la disponibilité, le délai et le total avant paiement — aucune surprise.\nManuels PDF : immédiats après paiement."],
    [/paiement|payer|paypal|carte/i,
     "💳 Paiement sécurisé par PayPal ou carte bancaire (via PayPal), après confirmation personnelle de ta commande."],
    [/service|rendez|coiffure|maquillage|esthetique|esthétique|domicile/i,
     "💄 Services Bella Bay : coiffure, esthétique et maquillage.\n<a href=\"" + BASE + "/services.html\">Voir les services</a> — on confirme ton rendez-vous personnellement."],
    [/boutique|produit|cheveux|extension|perruque|bijou|sac|vetement|vêtement|parfum/i,
     "🛍️ La boutique Bella Bay : cheveux, extensions, maquillage, bijoux, vêtements et accessoires.\n<a href=\"" + BASE + "/#boutique\">Découvrir la boutique</a>"],
    [/voyage|billet|hotel|hôtel|voiture|location/i,
     "✈️ Voyage, billets, hôtels et location de voiture arrivent chez Bella Bay avec nos partenaires. Écris-nous et on te répond personnellement dès que c'est officiel."],
    [/campus|logement|appartement|residence|résidence/i,
     "🏖️ Le Campus Bella Bay se visite ici : <a href=\"" + BASE + "/campus.html\">Entrer au Campus</a>"],
    [/bonjour|allo|salut|hello|hi\b/i,
     "Bonjour et bienvenue chez Bella Bay 💛 Je suis Bella IA, là pour toi 24/24. Academy, boutique, services ou ta commande — dis-moi ce que tu cherches."],
    [/merci/i, "Avec grand plaisir 💛 Autre chose pour toi ?"]
  ];
  var DEFAUT = "Je te réponds tout de suite pour l'Academy, la boutique, les services et les commandes 💛\nCommunication par courriel ou WhatsApp seulement — aucun appel, texto/SMS, Messenger ni message privé sur les réseaux sociaux. Pour une réponse personnelle de Bella Bay : <a href=\"https://wa.me/15145822856\">WhatsApp 514-582-2856</a> ou <a href=\"mailto:bellabay.coiffure@gmail.com\">bellabay.coiffure@gmail.com</a>";

  function repondre(q) {
    for (var i = 0; i < REPONSES.length; i++) {
      if (REPONSES[i][0].test(q)) { dire(REPONSES[i][1]); return; }
    }
    dire(DEFAUT);
  }

  var ouvertUneFois = false;
  btn.addEventListener("click", function () {
    msgs = document.getElementById("bb-ia24-msgs");
    chips = document.getElementById("bb-ia24-chips");
    panel.classList.toggle("ouvert");
    if (panel.classList.contains("ouvert") && !ouvertUneFois) {
      ouvertUneFois = true;
      dire("Bonjour et bienvenue chez Bella Bay 💛\nJe suis <b>Bella IA</b>, ton service clientèle <b>24/24</b>. Comment je peux t'aider ?");
      ["🎓 Academy · manuels", "🛍️ Boutique", "💄 Services", "📦 Ma commande", "💬 Parler à Bella Bay"].forEach(function (label) {
        var c = document.createElement("button");
        c.type = "button";
        c.textContent = label;
        c.addEventListener("click", function () {
          dire(label, true);
          if (label.indexOf("Parler") !== -1) dire(DEFAUT);
          else repondre(label);
        });
        chips.appendChild(c);
      });
    }
  });
  panel.addEventListener("click", function (e) {
    if (e.target && e.target.id === "bb-ia24-close") panel.classList.remove("ouvert");
  });
  panel.addEventListener("submit", function (e) {
    e.preventDefault();
    var input = document.getElementById("bb-ia24-input");
    var q = (input.value || "").trim();
    if (!q) return;
    msgs = document.getElementById("bb-ia24-msgs");
    dire(q.replace(/</g, "&lt;"), true);
    input.value = "";
    repondre(q);
  });
})();

/* 2026-12-19 : nouvel accueil éditorial rose poudré, seulement sur l’accueil. */
(function(){if(window.__bbAccueil2026)return;var p=window.location.pathname;if(p!=='/'&&p!=='/index.html')return;window.__bbAccueil2026=true;var s=document.createElement('script');s.src='accueil-2026.js?v=20261219d';s.defer=true;document.head.appendChild(s);})();
/* Concours 250 $ — prolongé jusqu'au Nouvel An, tirage le 1er janvier 2027 à 21 h (heure de Toronto).
   Visuel premium selon la catégorie, entièrement cliquable, participation WhatsApp. */
(function(){if(window.__bbConcoursEnfants)return;window.__bbConcoursEnfants=true;
var fin=Date.UTC(2027,0,2,2,0,0); /* 2027-01-01 21:00 EST */
function visuelCategorie(){var p=(location.pathname||'').toLowerCase();
if(/enfant|bebe|bb-kids|famille/.test(p))return['/img/cat-enfants-premium-2026-12-25.svg','Enfants et famille Bella Bay premium'];
if(/academie|academy|formation/.test(p))return['/img/cat-academy-premium-2026-12-25.svg','Bella Bay Academy premium'];
if(/animaux|animal/.test(p))return['/img/cat-animaux-premium-2026-12-25.svg','Animaux Bella Bay premium'];
if(/cils/.test(p))return['/img/cat-cils-premium-2026-12-25.svg','Cils Bella Bay premium'];
if(/coffret/.test(p))return['/img/cat-coffrets-premium-2026-12-25.svg','Coffrets Bella Bay premium'];
if(/vetement|mode/.test(p))return['/img/cat-vetements-premium-2026-12-25.svg','Vêtements Bella Bay premium'];
if(/everyday/.test(p))return['/img/cat-bb-everyday-premium-2026-12-25.svg','BB Everyday premium'];
if(/service|carriere|emploi/.test(p))return['/img/cat-services-premium-2026-12-25.svg','Services Bella Bay premium'];
if(/beauty|esthetique|spa|maquillage|ongle/.test(p))return['/img/cat-esthetique-premium-2026-12-25.svg','Esthétique Bella Bay premium'];
if(/hair|coiffure|extension/.test(p))return['/img/cat-coiffure-premium-2026-12-25.svg','Coiffure Bella Bay premium'];
if(/bijoux|bijouterie/.test(p))return['/img/cat-bijouterie-premium-2026-12-25.svg','Bijouterie Bella Bay premium'];
if(/pinky|securite/.test(p))return['/img/pinky-protection-securite.png','Pinky Sécurité premium'];
if(/panier|boutique/.test(p))return['/img/cat-centre-premium-2026-12-25.svg','Boutique Bella Bay premium'];
return['/img/cat-centre-premium-2026-12-25.svg','Centre commercial Bella Bay premium'];}
function embellirConcours(){var choix=visuelCategorie();
document.querySelectorAll('article,section,div,p,li').forEach(function(el){
if(el.closest('#bb-concours-enfants')||el.dataset.bbConcoursImg)return;
var t=(el.textContent||'').trim();
if(!/concours[^]{0,80}250\s*\$|250\s*\$[^]{0,80}concours/i.test(t))return;
if(t.length>900||el.querySelector('.bb-concours-img'))return;
var lien=document.createElement('a');lien.className='bb-concours-img-lien';
lien.href='https://wa.me/15145822856?text='+encodeURIComponent('Bonjour Bella Bay, je participe au concours de 250 $ avant le Nouvel An.');
lien.target='_blank';lien.rel='noopener';lien.setAttribute('aria-label','Participer au concours Bella Bay de 250 dollars avant le Nouvel An');
lien.style.cssText='display:block;border-radius:0!important;overflow:hidden;box-shadow:0 18px 38px rgba(8,6,7,.30),0 0 0 1px #c9a45c;margin:0 0 16px';
var im=document.createElement('img');im.className='bb-concours-img';im.src=choix[0];
im.alt=choix[1]+' — concours 250 $ prolongé jusqu’au Nouvel An';im.loading='lazy';
im.style.cssText='display:block;width:100%;height:230px;object-fit:cover;object-position:center;border-radius:0!important;transform:perspective(900px) rotateX(1deg) scale(1.01)';
lien.appendChild(im);el.insertBefore(lien,el.firstChild);el.dataset.bbConcoursImg='1';});}
function add(){if(document.getElementById('bb-concours-enfants')||Date.now()>=fin)return;
var lien='https://wa.me/15145822856?text='+encodeURIComponent('Bonjour Bella Bay, je participe au concours de 250 $ avant le Nouvel An.');
var wrap=document.createElement('div');wrap.id='bb-concours-enfants';
wrap.style.cssText='position:relative;display:block;width:100%;margin:0;padding:0;background:#080607;border:0;border-radius:0!important;overflow:hidden;line-height:0';
var a=document.createElement('a');a.href=lien;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Participer au concours Bella Bay de 250 dollars avant le Nouvel An');
a.style.cssText='display:block;width:100%;margin:0;padding:0;border:0;border-radius:0!important;cursor:pointer';
var choix=visuelCategorie();var img=document.createElement('img');img.src=choix[0];img.alt='Concours Bella Bay — 250 dollars à gagner, '+choix[1];img.loading='eager';
img.style.cssText='display:block;width:100%;height:min(58vw,560px);min-height:360px;object-fit:cover;object-position:center;border-radius:0!important';
a.appendChild(img);wrap.appendChild(a);
var texte=document.createElement('div');
texte.style.cssText='position:absolute;left:18px;top:18px;z-index:2;max-width:min(640px,calc(100% - 36px));box-sizing:border-box;padding:18px 20px;background:rgba(8,6,7,.86);color:#fffafa;border:2px solid #e8cf98;border-radius:0!important;box-shadow:0 12px 34px rgba(0,0,0,.42);line-height:1.25;pointer-events:none;font-family:Montserrat,Arial,sans-serif';
texte.innerHTML='<div style="font-size:14px;font-weight:800;letter-spacing:.14em;color:#e8cf98">PROLONGÉ JUSQU’AU NOUVEL AN · TIRAGE LE 1ER JANVIER 2027 À 21 H</div>'
+'<div style="margin-top:6px;font-size:clamp(38px,7vw,72px);font-weight:900;line-height:1;color:#fffafa">250 $ À GAGNER</div>'
+'<div style="margin-top:10px;font-size:clamp(16px,2.4vw,21px);font-weight:700">Un service gratuit au choix et/ou des produits Bella Bay.</div>'
+'<div style="margin-top:6px;font-size:16px;font-weight:600;color:#f3d3dc">Clique l’image pour participer sur WhatsApp. <span id="bb-concours-compte"></span></div>';
wrap.appendChild(texte);
var cta=document.createElement('a');cta.href=lien;cta.target='_blank';cta.rel='noopener';cta.textContent='Participer avant le Nouvel An →';
cta.setAttribute('aria-label','Cliquer pour participer au concours Bella Bay de 250 dollars avant le Nouvel An');
cta.style.cssText='position:absolute;left:50%;bottom:18px;transform:translateX(-50%);z-index:3;display:inline-block;min-height:52px;box-sizing:border-box;padding:15px 26px;background:#6d0f38;color:#fffafa;border:2px solid #e8cf98;border-radius:0!important;box-shadow:0 8px 28px rgba(0,0,0,.38);font:800 18px/1.2 Montserrat,Arial,sans-serif;letter-spacing:.02em;text-decoration:none;text-align:center;white-space:nowrap;cursor:pointer';
wrap.appendChild(cta);document.body.insertBefore(wrap,document.body.firstChild);
function compte(){var reste=fin-Date.now();if(reste<=0){wrap.remove();return;}
var minutes=Math.ceil(reste/60000),jours=Math.floor(minutes/1440),heures=Math.floor((minutes%1440)/60),mins=minutes%60;
var el=document.getElementById('bb-concours-compte');
if(el)el.textContent='Plus que '+(jours?jours+' j ':'')+(heures?heures+' h ':'')+mins+' min.';}
compte();setInterval(compte,30000);embellirConcours();setTimeout(embellirConcours,800);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();})();


/* Communication Bella Bay — courriel ou WhatsApp seulement. 2026-12-25 */
(function(){
  if(window.__bbCommunicationEmailWhatsapp)return;
  window.__bbCommunicationEmailWhatsapp=true;
  function add(){
    if(document.getElementById('bb-communication-officielle'))return;
    var box=document.createElement('section');
    box.id='bb-communication-officielle';
    box.setAttribute('aria-label','Communication Bella Bay par courriel ou WhatsApp seulement');
    box.style.cssText='background:#080607;color:#fffafa;border-top:2px solid #c9a45c;padding:22px 18px;text-align:center;font:600 16px/1.55 Montserrat,Arial,sans-serif;border-radius:0!important';
    box.innerHTML='<strong style="color:#e8cf98">Communication par courriel ou WhatsApp seulement</strong><br>'+
      '<a href="mailto:bellabay.coiffure@gmail.com" style="color:#fffafa;text-decoration:underline">bellabay.coiffure@gmail.com</a> · '+
      '<a href="https://wa.me/15145822856" target="_blank" rel="noopener noreferrer" style="color:#fffafa;text-decoration:underline">WhatsApp 514-582-2856</a><br>'+
      '<span style="font-weight:500">Aucun appel téléphonique, texto/SMS, Messenger ni message privé sur les réseaux sociaux.</span>';
    document.body.appendChild(box);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
})();

/* Grilles catégories — images directes 3D premium, coins carrés. 2026-12-25 */
(function(){
  if(window.__bbGrillesCategories3d)return;window.__bbGrillesCategories3d=true;
  var IMAGES=[
    [/cheveux|coiffure|extension|perruque|balayage|coloration/,'/img/cat-coiffure-premium-2026-12-25.svg','Coiffure Bella Bay'],
    [/maquillage|rouge a levres|fond de teint|mascara/,'/img/cat-maquillage-premium-2026-12-25.svg','Maquillage Bella Bay'],
    [/ongle|onglerie|manucure/,'/img/cat-onglerie-premium-2026-12-25.svg','Onglerie Bella Bay'],
    [/cils|sourcils/,'/img/cat-cils-premium-2026-12-25.svg','Cils Bella Bay'],
    [/esthetique|beaute|spa|soin|visage|peau/,'/img/cat-esthetique-premium-2026-12-25.svg','Esthétique Bella Bay'],
    [/bijoux|bijouterie|or |diamant/,'/img/cat-bijouterie-premium-2026-12-25.svg','Bijouterie Bella Bay'],
    [/parfum|parfumerie/,'/img/cat-parfumerie-premium-2026-12-25.svg','Parfumerie Bella Bay'],
    [/coffret|coffrets/,'/img/cat-coffrets-premium-2026-12-25.svg','Coffrets Bella Bay'],
    [/enfant|bebe|bb kids|famille|jouet|coloriage/,'/img/cat-enfants-premium-2026-12-25.svg','Enfants Bella Bay'],
    [/animaux|animal|chien|chat/,'/img/cat-animaux-premium-2026-12-25.svg','Animaux Bella Bay'],
    [/noel|fete|sapin/,'/img/cat-fetes-premium-2026-12-25.svg','Fêtes Bella Bay'],
    [/academy|academie|formation|manuel|trousse|enseign/,'/img/cat-academy-premium-2026-12-25.svg','Bella Bay Academy'],
    [/centre|magasin|boutique|mall/,'/img/cat-centre-premium-2026-12-25.svg','Centre commercial Bella Bay'],
    [/everyday|essentiel|quotidien/,'/img/cat-bb-everyday-premium-2026-12-25.svg','BB Everyday'],
    [/vetement|mode|robe|chandail|hoodie/,'/img/cat-vetements-premium-2026-12-25.svg','Vêtements Bella Bay'],
    [/pinky|securite/,'/img/pinky-protection-securite.png','Pinky Sécurité'],
    [/carriere|emploi|service|professionnel/,'/img/cat-services-premium-2026-12-25.svg','Services Bella Bay'],
    [/nettoyage|menage/,'/img/cat-nettoyage-premium-2026-12-25.svg','Nettoyage Bella Bay'],
    [/travailleur|petites annonces|annonces/,'/img/cat-travailleurs-premium-2026-12-25.svg','Travailleurs Bella Bay'],
    [/bella ia|technologie|intelligence artificielle/,'/img/cat-bella-ia-premium-2026-12-25.svg','Bella IA'],
    [/homme|barbe|grooming/,'/img/cat-hommes-premium-2026-12-25.svg','Hommes Bella Bay'],
    [/maison|interieur|exterieur|jardin|decoration/,'/img/cat-maison-premium-2026-12-25.svg','Maison Bella Bay'],
    [/sport|yoga|fitness/,'/img/cat-sport-premium-2026-12-25.svg','Sport Bella Bay'],
    [/voyage|valise|hotel/,'/img/cat-voyage-premium-2026-12-25.svg','Voyage Bella Bay'],
    [/femme|accessoires/,'/img/cat-femmes-premium-2026-12-25.svg','Femmes Bella Bay']
  ];
  function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
  function imagePour(texte){var t=norm(texte);for(var i=0;i<IMAGES.length;i++){if(IMAGES[i][0].test(t))return IMAGES[i];}return null;}
  function css(){
    if(document.getElementById('bb-grilles-3d-css'))return;
    var s=document.createElement('style');s.id='bb-grilles-3d-css';
    s.textContent='.bb-cat3d{position:relative;transform-style:preserve-3d;transition:transform .35s ease,box-shadow .35s ease;border-radius:0!important;overflow:hidden}'
    +'.bb-cat3d:hover,.bb-cat3d:focus-within{transform:perspective(900px) rotateX(2deg) rotateY(-2deg) translateY(-4px);box-shadow:0 22px 44px rgba(8,6,7,.28),0 0 0 1px #c9a45c}'
    +'.bb-cat-img{display:block;width:100%;height:190px;object-fit:cover;object-position:center;border-radius:0!important;margin:0 0 14px;box-shadow:0 14px 30px rgba(8,6,7,.30);transform:translateZ(24px)}'
    +'.bb-img3d{border-radius:0!important;box-shadow:0 16px 34px rgba(8,6,7,.28),0 0 0 1px rgba(201,164,92,.65);transform:translateZ(18px);transition:transform .35s ease,box-shadow .35s ease}'
    +'.bb-cat3d:hover .bb-img3d,.bb-cat3d:hover .bb-cat-img{transform:translateZ(34px) scale(1.03)}'
    +'.bb-cat-chip-img{display:inline-block;width:34px;height:34px;object-fit:cover;border-radius:0!important;vertical-align:middle;margin-right:8px;box-shadow:0 6px 14px rgba(8,6,7,.30)}'
    +'@media (prefers-reduced-motion:reduce){.bb-cat3d,.bb-img3d{transition:none}.bb-cat3d:hover{transform:none}}';
    document.head.appendChild(s);
  }
  function exclure(el){
    return !el||el.closest('#bb-ia24-panel,#bb-ia24-btn,#bb-concours-enfants,#bb-communication-officielle,nav,header,footer');
  }
  function appliquer(){
    css();
    /* Images déjà dans les grilles/cartes : effet 3D premium, coins carrés. */
    document.querySelectorAll('main img,section img,article img,.bbp img').forEach(function(img){
      if(exclure(img)||img.classList.contains('bb-cat-img'))return;
      var r=img.getBoundingClientRect();
      if(r.width>80&&r.width<window.innerWidth*0.92){
        img.classList.add('bb-img3d');
        var carte=img.closest('article,li,a,div');
        if(carte&&carte.getBoundingClientRect().width>120)carte.classList.add('bb-cat3d');
      }
    });
    /* Cartes de catégories sans image : image directe en haut de la carte. */
    document.querySelectorAll('article,li,section>div,main a,section a').forEach(function(el){
      if(exclure(el)||el.dataset.bbCatImg||el.querySelector('img'))return;
      var r=el.getBoundingClientRect();
      if(r.width<150||r.height<70||r.width>window.innerWidth*0.96)return;
      var titre=el.querySelector('h1,h2,h3,h4,strong');
      var texte=(titre?titre.textContent:'')+' '+(el.getAttribute('href')||'');
      if(!titre&&el.tagName!=='A')return;
      var choix=imagePour(texte);
      if(!choix)return;
      var parent=el.parentElement;
      var grille=parent&&(getComputedStyle(parent).display.indexOf('grid')>-1||getComputedStyle(parent).display.indexOf('flex')>-1);
      var classe=/carte|card|tile|categorie|category|univers|grille|grid/i.test(el.className||'');
      if(!grille&&!classe)return;
      var img=document.createElement('img');
      img.src=choix[1];img.alt=choix[2];img.loading='lazy';img.className='bb-cat-img';
      el.insertBefore(img,el.firstChild);
      el.classList.add('bb-cat3d');el.dataset.bbCatImg='1';
    });
    /* Filtres/boutons de catégories : miniature carrée directe dans le bouton. */
    document.querySelectorAll('button,a').forEach(function(el){
      if(exclure(el)||el.dataset.bbCatChip||el.querySelector('img'))return;
      var texte=(el.textContent||'').trim();
      if(texte.length<3||texte.length>34)return;
      var choix=imagePour(texte);
      if(!choix)return;
      var r=el.getBoundingClientRect();
      if(r.width<70||r.height<36||r.height>90)return;
      var img=document.createElement('img');
      img.src=choix[1];img.alt='';img.loading='lazy';img.className='bb-cat-chip-img';
      el.insertBefore(img,el.firstChild);
      el.dataset.bbCatChip='1';el.style.borderRadius='0';
    });
  }
  var timer=null;
  function planifier(){clearTimeout(timer);timer=setTimeout(appliquer,250);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',appliquer);else appliquer();
  new MutationObserver(planifier).observe(document.documentElement,{childList:true,subtree:true});
})();

/* Coquillage 3D flottant + actions intelligentes. 2026-12-25 */
(function(){if(window.__bbCoquillageLoader)return;window.__bbCoquillageLoader=true;var s=document.createElement('script');s.src='/bella-coquillage-3d.js?v=20261225a';s.defer=true;document.head.appendChild(s);})();

/* Corrections captures 2026-12-25 : contraste, coins carrés, anti-chevauchement,
   Academy avant tout + fusion en bas de l'accueil (clic = accueil rose). */
(function(){
  if(window.__bbCorrections20261225)return;window.__bbCorrections20261225=true;
  var css=document.createElement('style');css.id='bb-corrections-20261225';
  css.textContent="/* ============================================================\n   Bella Bay \u2014 Correctif lisibilit\u00e9 / anti-chevauchement\n   2026-12-25 \u00b7 additif \u00b7 \u00e0 coller EN DERNIER (fin de\n   premium-uniforme.css li\u00e9 en dernier, ou <style> fin de head)\n   Noir #080607 \u00b7 rose poudr\u00e9 #f3d3dc \u00b7 or #c9a45c (bordures,\n   grands titres sur noir) \u00b7 bordeaux #6d0f38 (texte/liens fond clair)\n   Coins droits partout, sauf images logo/avatar rondes.\n   Ne touche ni panier, ni caisse, ni PayPal.\n   ============================================================ */\n:root{\n  --bb-noir:#080607; --bb-creme:#fdf3e3; --bb-blanc:#fffafa;\n  --bb-rose:#f3d3dc; --bb-bordeaux:#6d0f38; --bb-or:#c9a45c;\n  --bb-texte:#241016; --bb-reserve-bas:118px;\n  --bb-guide-bas:calc(96px + env(safe-area-inset-bottom));\n}\nhtml{overflow-x:clip;scroll-padding-bottom:180px}\nbody{\n  font-size:17px!important;line-height:1.6!important;color:var(--bb-texte);\n  overflow-x:clip;padding-bottom:var(--bb-reserve-bas)!important;\n}\n*,*::before,*::after{box-sizing:border-box;border-radius:0!important}\n/* Seule exception ronde : logo / avatar Bella IA */\nimg[src*=\"logo\"],#bb-ia24-btn img,.bb-ia24-head img{border-radius:50%!important}\nimg,video,iframe{max-width:100%}\nfigure{margin:0 0 1.25rem}\nh1,h2,h3,h4,h5,h6{color:inherit;font-weight:800;line-height:1.2;overflow-wrap:break-word}\np,li,td,th,figcaption,label{line-height:1.6;overflow-wrap:break-word}\na[href^=\"mailto:\"]{overflow-wrap:anywhere}\n\n/* Liens : bordeaux fonc\u00e9 sur fond clair (10,76:1 sur cr\u00e8me),\n   soulign\u00e9s hors boutons. L'or p\u00e2le #e8cf98 est r\u00e9serv\u00e9 au noir. */\na{color:var(--bb-bordeaux)!important;font-weight:700;text-underline-offset:3px}\na:not(.btn):not(.bbp-btn):not(.bb-concours-img-lien){text-decoration:underline}\na:hover,a:focus-visible{color:#4a0e2e!important}\n:focus-visible{outline:3px solid var(--bb-or)!important;outline-offset:2px}\n\n/* Contexte sombre (classe pos\u00e9e par le JS, ou classes connues) :\n   texte cr\u00e8me, liens rose poudr\u00e9 \u2014 jamais de bordeaux sur noir. */\n.bb-fix-dark,.bbp-actualite,#bb-communication-officielle{color:var(--bb-creme)!important}\n.bb-fix-dark h1,.bb-fix-dark h2,.bb-fix-dark h3,.bb-fix-dark h4,\n.bb-fix-dark p,.bb-fix-dark li,.bb-fix-dark span,.bb-fix-dark strong,\n.bb-fix-dark small,.bbp-actualite p,.bbp-actualite li{color:var(--bb-creme)!important}\n.bb-fix-dark a,.bbp-actualite a{color:var(--bb-rose)!important}\n.bb-fix-dark a:hover,.bb-fix-dark a:focus-visible{color:var(--bb-blanc)!important}\n.bb-fix-dark .price{color:var(--bb-rose)!important}\n.bb-fix-dark .bbp-eyebrow,.bb-fix-dark .bbp-or{color:#e8cf98!important}\n/* Texte pos\u00e9 sur image : fond plein noir derri\u00e8re, lisible partout */\n.bb-fix-sur-image{\n  background:rgba(8,6,7,.88)!important;color:var(--bb-blanc)!important;\n  padding:.15em .45em;-webkit-box-decoration-break:clone;box-decoration-break:clone;\n}\n\n/* Petits textes d\u00e9coratifs : bordeaux sur clair (\u00e9tait #b76e79, 3,61:1) */\n.bbp-eyebrow,.bbp-or{color:var(--bb-bordeaux)!important;font-weight:800}\n.price{color:#8a0f4d!important;font-weight:800} /* 9,31:1 sur blanc, prix toujours visible */\n\n/* Boutons : pleins, jamais de d\u00e9grad\u00e9 clair sous texte blanc,\n   jamais inline (cause du chevauchement Academy). */\na.btn,.bbp-btn,button.cta,[data-bb-add],#bbTrajGuide .cta{\n  display:inline-flex!important;align-items:center;justify-content:center;\n  min-height:52px;padding:14px 20px;margin:6px 0;\n  white-space:normal!important;text-align:center;line-height:1.3;\n  font-size:1rem;font-weight:800;text-decoration:none!important;\n  border:2px solid var(--bb-or)!important;cursor:pointer;\n}\na.btn{background:var(--bb-bordeaux)!important;color:var(--bb-blanc)!important}   /* 11,44:1 */\n.bbp-btn{background:var(--bb-noir)!important;color:var(--bb-creme)!important}     /* 18,38:1 */\na.btn:hover,a.btn:focus-visible{background:var(--bb-noir)!important;color:var(--bb-creme)!important}\n.bbp-btn:hover,.bbp-btn:focus-visible{background:var(--bb-bordeaux)!important;color:var(--bb-blanc)!important}\n/* Deux boutons dans un m\u00eame paragraphe / nav : colonne, \u00e9cart garanti */\np:has(>a.btn),p:has(>.bbp-btn){display:flex;flex-direction:column;gap:12px;align-items:stretch}\np:has(>a.btn)>a.btn,p:has(>.bbp-btn)>.bbp-btn{margin:0}\n\n/* Grilles et cartes : jamais plus larges que l'\u00e9cran */\n.grid,.bbp-grille{grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))!important}\n.card,.bbp-carte,.bbp-bandeau,.bbp-pinky,.bbp-actualite{min-width:0;overflow-wrap:break-word}\n.bbp-pinky img{border-radius:0!important}\ntable{max-width:100%}\ninput:not([type=\"checkbox\"]):not([type=\"radio\"]),select,textarea{\n  font-size:16px!important;min-height:48px;max-width:100%;\n}\n\n/* Hero Academy : fond plein garanti derri\u00e8re le texte superpos\u00e9 */\n.overlay{\n  background:linear-gradient(transparent,rgba(8,6,7,.90) 42%)!important;\n  color:var(--bb-blanc)!important;\n}\n.overlay p,.overlay h1,.overlay h2{color:var(--bb-blanc)!important}\n.hero{display:block;width:100%;height:auto}\n\n/* Concours : CTA jamais en nowrap (d\u00e9bordait sur mobile) */\n#bb-concours-enfants>a:last-child{\n  white-space:normal!important;width:calc(100% - 32px)!important;max-width:430px;\n}\n#bb-concours-enfants>div{max-width:calc(100% - 24px)!important}\n\n/* Barre trajectoire : en flux normal, jamais fixe par-dessus le contenu */\n#bbTrajBar{position:relative!important;z-index:auto!important;background:var(--bb-noir);color:var(--bb-creme)}\n#bbTrajBar ol{display:flex;flex-wrap:wrap;gap:4px 14px;list-style:none;margin:0;padding:8px 14px}\n#bbTrajBar .lbl{color:var(--bb-rose)}\n#bbTrajBar li.now .lbl{color:var(--bb-blanc);font-weight:800;text-decoration:underline}\n\n/* Guide Bella IA : compact, plafonn\u00e9, d\u00e9filant, au-dessus du bouton\n   24/24 et du panier, sous le panneau. C\u00e8de d\u00e8s que le panier ou\n   le panneau s'ouvre : jamais par-dessus la caisse / PayPal. */\n#bbTrajGuide{\n  position:fixed!important;left:auto;right:16px;\n  bottom:var(--bb-guide-bas)!important;z-index:99980!important;\n  width:min(380px,calc(100vw - 32px))!important;\n  max-height:min(34dvh,320px)!important;overflow-y:auto!important;\n  background:#fffdf8!important;color:var(--bb-texte)!important;\n  border:2px solid var(--bb-or)!important;\n  padding:16px 56px 16px 16px!important;\n  font-size:16px!important;line-height:1.5!important;\n  box-shadow:0 18px 44px rgba(8,6,7,.32);\n}\n#bbTrajGuide .who{color:var(--bb-bordeaux)!important;font-size:13px;font-weight:800;letter-spacing:.08em}\n#bbTrajGuide .msg{color:var(--bb-texte)!important;margin:.4em 0}\n#bbTrajGuide .sub{color:#4a2436!important;font-size:14px}\n#bbTrajGuide .cta{width:100%!important;background:var(--bb-bordeaux)!important;color:var(--bb-blanc)!important}\n#bbTrajGuide .close{\n  position:absolute;top:8px;right:8px;width:44px!important;height:44px!important;\n  min-height:44px;background:var(--bb-noir)!important;color:var(--bb-blanc)!important;\n  border:1px solid var(--bb-or)!important;font-size:20px;cursor:pointer;\n}\nbody:has(#bbCartDrawer.open) #bbTrajGuide,\nbody:has(#bbCartDrawer.active) #bbTrajGuide,\nbody:has(#bb-ia24-panel.ouvert) #bbTrajGuide{display:none!important}\n\n/* Bouton + panneau service 24/24 : coin bas-droit, cibles 44px,\n   petit texte bordeaux sur cr\u00e8me (\u00e9tait or p\u00e2le, illisible sur clair) */\n#bb-ia24-btn{\n  right:12px!important;bottom:calc(12px + env(safe-area-inset-bottom))!important;\n  max-width:calc(100vw - 24px);min-height:52px;z-index:99990!important;\n  background:#fffdf8!important;color:var(--bb-noir)!important;\n}\n#bb-ia24-btn small{color:var(--bb-bordeaux)!important;font-size:11px!important}\n#bb-ia24-panel{\n  right:12px!important;bottom:calc(76px + env(safe-area-inset-bottom))!important;\n  width:min(360px,calc(100vw - 24px))!important;\n  max-height:calc(100dvh - 96px)!important;z-index:99991!important;\n}\n#bb-ia24-close{width:44px!important;height:44px!important;min-height:44px}\n#bb-ia24-chips button{min-height:44px;font-size:13px!important}\n.bb-ia24-msg a{color:var(--bb-bordeaux)!important;text-decoration:underline}\n#bb-ia24-send{background:var(--bb-noir)!important;color:var(--bb-rose)!important;min-height:52px}\n\n/* Panier / caisse / PayPal : on ne touche \u00e0 rien d'autre que la\n   largeur max. Aucun display/position/taille impos\u00e9. */\n#bbCartDrawer,#bbPaypalButtons{max-width:100vw}\n#bbPaypalButtons iframe{max-width:100%!important}\n\n/* Tactile : pas d'effet 3D qui simule un chevauchement */\n@media (hover:none){\n  .bb-cat3d,.bb-img3d,.bb-cat-img{transform:none!important}\n  .bb-cat3d:hover{transform:none!important;box-shadow:none}\n}\n@media (prefers-reduced-motion:reduce){\n  .bb-cat3d,.bb-img3d,.bbp-btn{transition:none!important}\n  .bb-cat3d:hover{transform:none!important}\n}\n\n/* ---------- Mobile d'abord : colonne pleine largeur ---------- */\n@media (max-width:640px){\n  :root{\n    --bb-reserve-bas:196px;\n    /* Guide au-dessus du bouton 24/24 (~64px) et du panier :\n       le JS affine --bb-guide-bas selon les hauteurs r\u00e9elles. */\n    --bb-guide-bas:calc(158px + env(safe-area-inset-bottom));\n  }\n  body{font-size:17px!important}\n  main{padding-left:16px!important;padding-right:16px!important}\n  /* Boutons manuels / achat : un par ligne, pleine largeur */\n  a.btn,.bbp-btn,button.cta,[data-bb-add]{\n    display:flex!important;width:100%!important;margin:6px 0;\n  }\n  nav:has(>a.btn),nav:has(>.bbp-btn){\n    display:flex!important;flex-direction:column;gap:12px;align-items:stretch;\n  }\n  nav:has(>a.btn)>a.btn,nav:has(>.bbp-btn)>.bbp-btn{margin:0}\n  .grid,.bbp-grille{grid-template-columns:1fr!important}\n  .card,.bbp-carte{padding:20px 16px!important}\n  /* Hero Academy : le texte passe SOUS l'image, plus rien ne se superpose */\n  header{overflow:visible!important;max-width:100%!important}\n  .overlay{\n    position:relative!important;padding:22px 16px 26px!important;\n    background:var(--bb-noir)!important;text-align:center;\n  }\n  .bbp-nav-liste{gap:2px 10px!important}\n  .bbp-nav a{display:inline-flex;align-items:center;min-height:44px;padding:8px 4px!important}\n  #bbTrajBar .lbl{display:none}              /* guidage ressenti */\n  #bbTrajBar li.now .lbl{display:inline}     /* seule l'\u00e9tape courante se nomme */\n  #bbTrajGuide{left:12px;right:12px;width:auto!important;max-height:32dvh!important}\n  #bb-concours-enfants>div{left:12px!important;top:12px!important;padding:14px!important}\n  table{display:block;overflow-x:auto}\n}\n";
  document.head.appendChild(css);
  var fstyle=document.createElement('style');fstyle.textContent="\n/* Bella Bay \u2014 Academy fusionn\u00e9e en bas de page. Coins carr\u00e9s, contraste fort,\n   aucun chevauchement mobile 360 px, aucun \u00e9l\u00e9ment fixe. */\n.bb-acf,.bb-acf *{box-sizing:border-box;border-radius:0!important}\n.bb-acf{background:#fff0f6;color:#3d1230;font-family:Georgia,'Times New Roman',serif;\n  border-top:4px solid #c9a45c;padding:28px 16px 112px;margin:0}\n.bb-acf-in{max-width:980px;margin:0 auto}\n.bb-acf-eyebrow{font-family:system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;\n  font-size:.75rem;font-weight:700;color:#8e0e57;margin:0 0 6px}\n.bb-acf h2{font-size:clamp(1.9rem,7vw,3rem);line-height:1.05;margin:0 0 8px;font-weight:500}\n.bb-acf-sub{font-size:1.05rem;line-height:1.5;margin:0 0 20px;max-width:42em}\n/* Option Academy avant tout : grande carte rose cliquable, pleine largeur, en premier.\n   Aucun texte sur l'image : le texte vit dans la barre prune unie sous l'image. */\n.bb-acf-hero{display:block;text-decoration:none;border:2px solid #c9a45c;background:#3d1230}\n.bb-acf-hero img{display:block;width:100%;height:auto;max-height:340px;object-fit:cover}\n.bb-acf-hero-bar{display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center;\n  justify-content:space-between;background:#3d1230;color:#fff;padding:18px}\n.bb-acf-hero-bar b{font-size:clamp(1.4rem,5.5vw,2rem);font-weight:500}\n.bb-acf-hero-bar span{font-family:system-ui,sans-serif;font-weight:700;background:#8e0e57;\n  color:#fff;padding:14px 20px;min-height:52px;display:inline-flex;align-items:center}\n.bb-acf-formations{font-family:system-ui,sans-serif;line-height:1.6;margin:18px 0 4px}\n.bb-acf-attest{font-family:system-ui,sans-serif;font-weight:700;color:#8e0e57;margin:0 0 22px}\n.bb-acf h3{font-size:1.5rem;margin:0 0 12px;font-weight:500}\n/* Manuels : grille, jamais deux boutons c\u00f4te \u00e0 c\u00f4te en mobile */\n.bb-acf-manuels{display:grid;grid-template-columns:1fr;gap:12px;margin:0 0 18px}\n.bb-acf-manuel{display:flex;align-items:center;justify-content:space-between;gap:14px;\n  min-height:64px;padding:14px 16px;background:#fff;color:#3d1230;text-decoration:none;\n  border:2px solid #8e0e57;font-family:system-ui,sans-serif}\n.bb-acf-manuel b{display:block;font-size:1rem;line-height:1.3}\n.bb-acf-manuel small{display:block;color:#6b3355;font-size:.85rem;margin-top:2px}\n.bb-acf-prix{flex:0 0 auto;background:#8e0e57;color:#fff;font-weight:800;font-size:1.15rem;\n  padding:12px 14px;min-height:52px;display:inline-flex;align-items:center;white-space:nowrap}\n.bb-acf-photo{display:block;width:100%;height:auto;max-height:260px;object-fit:cover;\n  border:2px solid #c9a45c;margin:0 0 18px}\n.bb-acf-note{font-family:system-ui,sans-serif;font-size:.92rem;line-height:1.55;color:#3d1230;margin:0}\n.bb-acf a:focus-visible{outline:3px solid #3d1230;outline-offset:2px}\n@media(min-width:641px){\n  .bb-acf{padding:44px 24px 56px}\n  .bb-acf-manuels{grid-template-columns:1fr 1fr}\n}\n@media(prefers-reduced-motion:reduce){.bb-acf *{transition:none!important;animation:none!important}}\n";
  document.head.appendChild(fstyle);
  function academyAvantTout(){
    document.querySelectorAll('nav ul,nav ol,.bbp-nav-liste').forEach(function(ul){
      var li=null;
      ul.querySelectorAll(':scope > li > a[href*="academie.html"],:scope > li > a[href*="academy"]').forEach(function(a){li=a.parentElement;});
      if(li&&ul.firstElementChild!==li)ul.insertBefore(li,ul.firstElementChild);
    });
  }
  function fusionBas(){
    var p=(location.pathname||'').toLowerCase();
    if(p!=='/'&&p!=='/index.html')return;
    if(document.getElementById('academy')&&document.querySelector('.bb-acf'))return;
    if(document.querySelector('.bb-acf'))return;
    var tpl=document.createElement('template');tpl.innerHTML="<section class=\"bb-acf\" id=\"academy\" aria-label=\"Bella Bay Academy\">\n  <div class=\"bb-acf-in\">\n    <p class=\"bb-acf-eyebrow\">Bella Bay Academy \u00b7 5,0/5</p>\n    <h2>Apprendre le m\u00e9tier, \u00e0 la Bella Bay.</h2>\n    <p class=\"bb-acf-sub\">Coiffure, esth\u00e9tique et cosm\u00e9tologie \u2014 32 cours, 884 heures, 21 modules,\n      en fran\u00e7ais et toutes langues.</p>\n\n    <!-- OPTION ACADEMY AVANT TOUT : clic = accueil rose /academie.html -->\n    <a class=\"bb-acf-hero\" href=\"/academie.html\" aria-label=\"Entrer \u00e0 la Bella Bay Academy\">\n      <img src=\"/academie-accueil.svg?v=20261221d\" alt=\"Bella Bay Academy, salon et acad\u00e9mie de beaut\u00e9 rose poudr\u00e9, magenta et dor\u00e9\" loading=\"lazy\">\n      <span class=\"bb-acf-hero-bar\"><b>Bella Bay Academy</b><span>Entrer \u00e0 l'Academy \u2192</span></span>\n    </a>\n\n    <p class=\"bb-acf-formations\">Coiffure 4 500 $ \u00b7 Esth\u00e9tique 3 500 $ \u00b7 Maquillage professionnel 2 500 $ \u00b7\n      Programme complet 10 000 $ CAD.</p>\n    <p class=\"bb-acf-attest\">Attestation priv\u00e9e Bella Bay \u2014 ce n'est pas un DEP.</p>\n\n    <img class=\"bb-acf-photo\" src=\"/img/academy-photo-professionnelle-HQ-2026-12-19.webp\"\n         alt=\"Bella Bay Academy, formation professionnelle en beaut\u00e9\" loading=\"lazy\">\n\n    <h3>Manuels Academy \u2014 pr\u00eats \u00e0 acheter</h3>\n    <div class=\"bb-acf-manuels\">\n      <a class=\"bb-acf-manuel\" href=\"https://payhip.com/b/ulXj3\">\n        <span><b>Manuel Vente et Gestion</b><small>Fran\u00e7ais \u00b7 PDF apr\u00e8s paiement</small></span>\n        <span class=\"bb-acf-prix\">69 $</span></a>\n      <a class=\"bb-acf-manuel\" href=\"https://payhip.com/b/zj8RO\">\n        <span><b>Manuel Coiffure</b><small>Fran\u00e7ais \u00b7 PDF apr\u00e8s paiement</small></span>\n        <span class=\"bb-acf-prix\">89 $</span></a>\n      <a class=\"bb-acf-manuel\" href=\"https://payhip.com/b/eF9c5\">\n        <span><b>Manuel Esth\u00e9tique</b><small>Fran\u00e7ais \u00b7 PDF apr\u00e8s paiement</small></span>\n        <span class=\"bb-acf-prix\">89 $</span></a>\n      <a class=\"bb-acf-manuel\" href=\"https://payhip.com/b/FIieo\">\n        <span><b>Pack toutes langues \u2014 Vente et Gestion</b><small>Manuel Vente/Gestion, toutes langues</small></span>\n        <span class=\"bb-acf-prix\">199 $</span></a>\n    </div>\n\n    <p class=\"bb-acf-note\">Prix en dollars canadiens. Paiement PayPal \u00b7 Visa \u00b7 Mastercard via PayPal.\n      Le manuel est livr\u00e9 apr\u00e8s paiement. Une question ? WhatsApp 514-582-2856 \u2014 conseil et suivi ;\n      les commandes se font sur bellabay.ca.</p>\n  </div>\n</section>";
    var sec=tpl.content.firstElementChild;
    var footers=document.querySelectorAll('footer');
    var footer=footers.length?footers[footers.length-1]:null;
    if(footer&&footer.parentElement)footer.parentElement.insertBefore(sec,footer);
    else document.body.appendChild(sec);
  }
  function go(){try{academyAvantTout();fusionBas();}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
  window.addEventListener('load',go);
})();

/* Bella Bay — Correctif lisibilité 2026-12-25 (additif, réversible).
   Mesure le fond réel et corrige le contraste AA seulement là où il
   échoue. N'exclut jamais un prix ni un bouton d'achat ; ne touche
   ni #bbCartDrawer ni #bbPaypalButtons. */
(function () {
  'use strict';
  if (window.__bbFixLisibilite20261225) return;
  window.__bbFixLisibilite20261225 = true;
  var BORDEAUX = '#6d0f38', CREME = '#fdf3e3', BLANC = '#fffafa';
  var EXCLUS = '#bbCartDrawer,#bbPaypalButtons,iframe,script,style,svg,[data-bb-no-fix]';

  function parseRgb(s) {
    var m = /rgba?\(([^)]+)\)/.exec(s || '');
    if (!m) return null;
    var p = m[1].split(',').map(function (x) { return parseFloat(x); });
    return { r: p[0], g: p[1], b: p[2], a: (p.length > 3 ? p[3] : 1) };
  }
  function lum(c) {
    function f(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  }
  function ratio(c1, c2) {
    var l1 = lum(c1), l2 = lum(c2);
    if (l1 < l2) { var t = l1; l1 = l2; l2 = t; }
    return (l1 + 0.05) / (l2 + 0.05);
  }
  /* Fond effectif : couleur pleine, dégradé (toutes ses couleurs),
     image (inmesurable), en remontant les ancêtres. */
  function fond(el) {
    var n = el;
    while (n && n.nodeType === 1) {
      var s = getComputedStyle(n);
      var img = s.backgroundImage || 'none';
      if (img !== 'none') {
        if (/gradient/.test(img)) {
          var cols = [], m, re = /rgba?\([^)]+\)/g;
          while ((m = re.exec(img))) { var c = parseRgb(m[0]); if (c && c.a > 0.5) cols.push(c); }
          if (cols.length) return { type: 'degrade', cols: cols, hote: n };
        }
        return { type: 'image', hote: n };
      }
      var c = parseRgb(s.backgroundColor);
      if (c && c.a >= 0.85) return { type: 'plein', cols: [c], hote: n };
      n = n.parentElement;
    }
    return { type: 'plein', cols: [{ r: 255, g: 255, b: 255, a: 1 }], hote: document.body };
  }
  function texteDirect(el) {
    for (var i = 0; i < el.childNodes.length; i++) {
      var n = el.childNodes[i];
      if (n.nodeType === 3 && n.nodeValue.trim().length > 1) return true;
    }
    return false;
  }
  function corriger(el) {
    if (!texteDirect(el) || el.closest(EXCLUS)) return;
    var s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden') return;
    var fg = parseRgb(s.color);
    if (!fg) return;
    var taille = parseFloat(s.fontSize) || 16;
    var gras = parseInt(s.fontWeight, 10) >= 700 || s.fontWeight === 'bold';
    var seuil = (taille >= 24 || (taille >= 18.66 && gras)) ? 3 : 4.5;
    var f = fond(el);
    if (f.type === 'image') {
      /* Texte foncé ou doré pâle sur photo : fond plein noir derrière.
         Texte déjà blanc/crème : on ne touche à rien. */
      if (lum(fg) < 0.45) {
        el.classList.add('bb-fix-sur-image');
        el.style.setProperty('color', BLANC, 'important');
      }
      return;
    }
    var pire = Infinity;
    f.cols.forEach(function (c) { pire = Math.min(pire, ratio(fg, c)); });
    if (pire >= seuil) return;
    var fondSombre = lum(f.cols[0]) < 0.18;
    if (fondSombre && f.hote && /^(SECTION|DIV|FOOTER|HEADER|NAV|ASIDE|ARTICLE)$/.test(f.hote.tagName)) {
      f.hote.classList.add('bb-fix-dark');
    }
    if (f.type === 'degrade' && f.hote === el) {
      /* Bouton dégradé illisible : fond plein bordeaux, texte crème. */
      el.style.setProperty('background', BORDEAUX, 'important');
      el.style.setProperty('color', BLANC, 'important');
    } else {
      el.style.setProperty('color', fondSombre ? CREME : BORDEAUX, 'important');
      if (el.tagName === 'A') el.style.setProperty('text-decoration', 'underline', 'important');
    }
  }
  /* Guide au-dessus des boutons fixes réels (24/24 + panier), jamais dessus. */
  function placerGuide() {
    var bas = 24;
    ['#bb-ia24-btn', '#bbCartBtn', '.bb-cart-btn', '#bb-panier-reel', '[data-bb-open-cart]']
      .forEach(function (sel) {
        document.querySelectorAll(sel).forEach(function (el) {
          var s = getComputedStyle(el);
          if (s.position !== 'fixed' || s.display === 'none') return;
          var r = el.getBoundingClientRect();
          if (r.height > 0 && r.bottom > window.innerHeight * 0.5) {
            bas = Math.max(bas, window.innerHeight - r.top + 12);
          }
        });
      });
    document.documentElement.style.setProperty(
      '--bb-guide-bas', 'calc(' + Math.round(bas) + 'px + env(safe-area-inset-bottom))');
  }
  var minuteur = null;
  function passe() {
    try {
      var els = document.querySelectorAll(
        'h1,h2,h3,h4,h5,h6,p,li,a,span,strong,em,small,td,th,label,button,.price,.bbp-eyebrow');
      for (var i = 0; i < els.length && i < 2500; i++) corriger(els[i]);
      placerGuide();
    } catch (e) { /* jamais bloquer la page ni la caisse */ }
  }
  function planifier() { clearTimeout(minuteur); minuteur = setTimeout(passe, 300); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', passe);
  else passe();
  window.addEventListener('load', planifier);
  window.addEventListener('resize', planifier);
  try {
    new MutationObserver(planifier).observe(document.documentElement,
      { childList: true, subtree: true });
  } catch (e) {}
})();

