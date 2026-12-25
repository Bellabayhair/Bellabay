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
    '<form id="bb-ia24-form"><input id="bb-ia24-input" type="text" placeholder="Écris ta question…" autocomplete="off">' +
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
  var DEFAUT = "Je te réponds tout de suite pour l'Academy, la boutique, les services et les commandes 💛\nPour une réponse personnelle de Bella Bay : <a href=\"https://wa.me/15145822856\">WhatsApp 514-582-2856</a> ou <a href=\"mailto:bellabay.coiffure@gmail.com\">bellabay.coiffure@gmail.com</a>";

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

/* Lisibilité premium 2026-12-25 : police en évidence, contraste fort,
   liens pâles corrigés automatiquement, encadrés carrés coins droits,
   guide Bella IA mobile compact sans recouvrir panier ni service 24/24.
   Additif et réversible : retirer ce bloc suffit. */
(function () {
  "use strict";
  if (window.__bbLisibilite20261225) return;
  window.__bbLisibilite20261225 = true;
  var css = document.createElement("style");
  css.id = "bb-lisibilite-20261225";
  css.textContent = [
    "body{font-size:17px!important;line-height:1.6}",
    "h1,h2,h3,h4{font-weight:700!important;letter-spacing:.01em}",
    "p,li{line-height:1.6}",
    "*:not(img):not(video){border-radius:0!important}",
    "a{font-weight:700;text-underline-offset:3px}",
    "#bb-ia24-btn small{color:#6d5216!important;font-size:11px!important}",
    "#bbTrajGuide{border-radius:0!important;border-width:2px!important}",
    "#bbTrajGuide .who{color:#f0d48a!important;font-size:13px!important}",
    "#bbTrajGuide .msg{font-size:16px!important;font-weight:600!important;line-height:1.5!important}",
    "#bbTrajGuide .cta{border-radius:0!important;font-size:16px!important;width:100%!important;text-align:center!important}",
    "#bbTrajGuide .sub{color:#f3d3dc!important;font-size:13.5px!important;font-weight:600!important}",
    "#bbTrajGuide .close{width:44px!important;height:44px!important;font-size:24px!important;top:0!important;right:0!important}",
    "@media (max-width:640px){",
    "#bbTrajGuide{left:10px!important;right:10px!important;bottom:calc(158px + env(safe-area-inset-bottom,0px))!important;max-width:none!important;max-height:36vh!important;overflow-y:auto!important;padding:12px 14px!important}",
    "#bbTrajGuide .msg{font-size:15px!important}",
    "body{font-size:16.5px!important}",
    "}"
  ].join("\n");
  (document.head || document.documentElement).appendChild(css);

  function parseRgb(s) {
    var m = /rgba?\(([^)]+)\)/.exec(s || "");
    if (!m) return null;
    var p = m[1].split(",").map(function (x) { return parseFloat(x); });
    if (p.length > 3 && p[3] === 0) return null;
    return p.slice(0, 3);
  }
  function lum(rgb) {
    var f = rgb.map(function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2];
  }
  function fond(el) {
    var n = el;
    while (n && n !== document.documentElement) {
      var bg = parseRgb(getComputedStyle(n).backgroundColor);
      if (bg) return bg;
      n = n.parentElement;
    }
    return [255, 248, 243];
  }
  function contraste(a, b) {
    var l1 = lum(a), l2 = lum(b);
    if (l1 < l2) { var t = l1; l1 = l2; l2 = t; }
    return (l1 + 0.05) / (l2 + 0.05);
  }
  function corriger() {
    var els = document.querySelectorAll("a,p,span,li,h1,h2,h3,h4,small,strong,em,div");
    var n = 0;
    els.forEach(function (el) {
      if (n > 900) return;
      if (el.closest("#bbTrajGuide,#bbTrajBar,#bb-ia24-panel,#bb-ia24-btn")) return;
      var texte = "";
      el.childNodes.forEach(function (c) { if (c.nodeType === 3) texte += c.nodeValue; });
      if (!texte.trim()) return;
      var st = getComputedStyle(el);
      if (st.display === "none" || st.visibility === "hidden") return;
      var fg = parseRgb(st.color);
      if (!fg) return;
      var bg = fond(el);
      var seuil = el.tagName === "A" ? 4.5 : 3.6;
      if (contraste(fg, bg) >= seuil) return;
      var sombre = lum(bg) > 0.35;
      el.style.setProperty("color", sombre ? "#6d0f38" : "#fdf3e3", "important");
      if (el.tagName === "A") {
        el.style.setProperty("font-weight", "800", "important");
        el.style.setProperty("text-decoration", "underline", "important");
        el.style.setProperty("text-underline-offset", "3px", "important");
      }
      n++;
    });
  }
  function init() {
    corriger();
    setTimeout(corriger, 900);
    setTimeout(corriger, 2400);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
