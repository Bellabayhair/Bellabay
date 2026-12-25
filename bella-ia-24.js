/* Bella IA — Service clientele 24/24, partout sauf Campus et Ecole.
   2026-12-18. Bouton fixe bas-droite + panneau de discussion simple.
   Reponses honnetes seulement : prix reels, attestation privee Bella Bay,
   confirmation personnelle avant paiement. Aucune donnee envoyee. */
(function () {
  "use strict";
  if (window.__bbIa24) return;
  window.__bbIa24 = true;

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
if(/enfant|bebe|bb-kids|famille/.test(p))return['/img/concours-enfants-prix-premium.svg','Enfants et famille Bella Bay premium'];
if(/academie|academy|formation/.test(p))return['/img/academy-photo-professionnelle-HQ-2026-12-19.webp','Bella Bay Academy premium'];
if(/animaux|animal/.test(p))return['/img/mascotte-coquillage-bb-finale.webp','Animaux Bella Bay premium'];
if(/cils/.test(p))return['/img/beauty-essentials-box.jpg','Cils Bella Bay premium'];
if(/coffret/.test(p))return['/img/coffret-01.jpg','Coffrets Bella Bay premium'];
if(/vetement|mode/.test(p))return['/img/vetements-banniere-ia.jpg','Vêtements Bella Bay premium'];
if(/everyday/.test(p))return['/img/beauty-essentials-box.jpg','BB Everyday premium'];
if(/service|carriere|emploi/.test(p))return['/img/academy-interieur-realiste-HQ-2026-12-19.webp','Services Bella Bay premium'];
if(/beauty|esthetique|spa|maquillage|ongle/.test(p))return['/img/spa-at-home-box.jpg','Esthétique Bella Bay premium'];
if(/hair|coiffure|extension/.test(p))return['/img/ext-look-body-wave.jpg','Coiffure Bella Bay premium'];
if(/bijoux|bijouterie/.test(p))return['/img/pink-luxury-box.jpg','Bijouterie Bella Bay premium'];
if(/pinky|securite/.test(p))return['/img/pinky-protection-securite.png','Pinky Sécurité premium'];
if(/panier|boutique/.test(p))return['/img/pink-luxury-box.jpg','Boutique Bella Bay premium'];
return['/img/centre-hero-wow.webp','Centre commercial Bella Bay premium'];}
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
    [/cheveux|coiffure|extension|perruque|balayage|coloration/,'/img/ext-look-body-wave.jpg','Coiffure Bella Bay'],
    [/maquillage|rouge a levres|fond de teint|mascara/,'/img/panier-maquillage-250.jpg','Maquillage Bella Bay'],
    [/ongle|onglerie|manucure/,'/img/pink-luxury-box.jpg','Onglerie Bella Bay'],
    [/cils|sourcils/,'/img/beauty-essentials-box.jpg','Cils Bella Bay'],
    [/esthetique|beaute|spa|soin|visage|peau/,'/img/spa-at-home-box.jpg','Esthétique Bella Bay'],
    [/bijoux|bijouterie|or |diamant/,'/img/pink-luxury-box.jpg','Bijouterie Bella Bay'],
    [/parfum|parfumerie/,'/img/pink-luxury-box.jpg','Parfumerie Bella Bay'],
    [/coffret|coffrets/,'/img/coffret-01.jpg','Coffrets Bella Bay'],
    [/enfant|bebe|bb kids|famille|jouet|coloriage/,'/img/concours-enfants-prix-premium.svg','Enfants Bella Bay'],
    [/animaux|animal|chien|chat/,'/img/mascotte-coquillage-bb-finale.webp','Animaux Bella Bay'],
    [/noel|fete|sapin/,'/img/centre-hero-wow.webp','Fêtes Bella Bay'],
    [/academy|academie|formation|manuel|trousse|enseign/,'/img/academy-photo-professionnelle-HQ-2026-12-19.webp','Bella Bay Academy'],
    [/centre|magasin|boutique|mall/,'/img/centre-hero-wow.webp','Centre commercial Bella Bay'],
    [/everyday|essentiel|quotidien/,'/img/beauty-essentials-box.jpg','BB Everyday'],
    [/vetement|mode|robe|chandail|hoodie/,'/img/vetements-banniere-ia.jpg','Vêtements Bella Bay'],
    [/pinky|securite/,'/img/pinky-protection-securite.png','Pinky Sécurité'],
    [/carriere|emploi|service|professionnel/,'/img/academy-interieur-realiste-HQ-2026-12-19.webp','Services Bella Bay'],
    [/femme|homme|maison|interieur|exterieur|jardin|sport|yoga|decoration|voyage|auto/,'/img/accueil-editorial-rose-poudre-2026-12-19.webp','Bella Bay']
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
