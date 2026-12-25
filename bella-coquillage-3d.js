/* Bella Bay — vrai coquillage 3D flottant + actions intelligentes. 2026-12-25
   Local seulement : aucune donnée envoyée, aucun suivi, aucune ouverture automatique.
   Communication par courriel ou WhatsApp seulement. */
(function () {
  "use strict";
  if (window.__bbCoquillage3d) return;
  window.__bbCoquillage3d = true;

  var BASE = "https://bellabay.ca";
  var WHATSAPP = "https://wa.me/15145822856";
  var EMAIL = "mailto:bellabay.coiffure@gmail.com";
  var path = (location.pathname || "/").toLowerCase();
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function norm(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function storeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function storeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var CATEGORIES = [
    [/academie|academy|formation|manuel/, "Academy", "/academie.html", "Voir les manuels et formations"],
    [/centre|mall|magasin/, "Centre commercial", "/centre-virtuel.html", "Entrer dans les magasins"],
    [/ongle|onglerie/, "Onglerie", "/onglerie.html", "Voir l’onglerie"],
    [/enfant|bebe|bb-kids|famille/, "Enfants", "/enfants.html", "Voir les coloriages et jeux"],
    [/everyday|essentiel/, "BB Everyday", "/bb-everyday.html", "Voir les essentiels rapides"],
    [/bijoux|bijouterie/, "Bijoux", "/bijoux.html", "Voir les bijoux"],
    [/vetement|mode/, "Vêtements", "/vetements.html", "Voir les vêtements"],
    [/pinky|securite/, "Pinky Sécurité", "/pinky-security.html", "Voir Pinky Sécurité"],
    [/panier|checkout|caisse/, "Panier", "/panier.html", "Revoir mon panier"],
    [/service|carriere|emploi/, "Services", "/services.html", "Voir les services"],
    [/animaux|animal/, "Animaux", "/animaux.html", "Voir les animaux"],
    [/coffret/, "Coffrets", "/coffrets.html", "Voir les coffrets"],
    [/cils/, "Cils", "/cils.html", "Voir les cils"],
    [/beauty|esthetique|maquillage|spa/, "Beauté", "/beauty.html", "Voir la beauté"],
    [/hair|coiffure|extension/, "Coiffure", "/hair.html", "Voir la coiffure"],
    [/noel|fete/, "Fêtes", "/noel.html", "Voir les fêtes"]
  ];
  var current = null;
  for (var i = 0; i < CATEGORIES.length; i++) {
    if (CATEGORIES[i][0].test(path)) { current = CATEGORIES[i]; break; }
  }
  if (!current) current = [null, "Bella Bay", "/", "Retour à l’accueil rose"];

  /* Mémoire locale utile : dernière visite et page précédente, sans identité. */
  var previous = null;
  try { previous = JSON.parse(storeGet("bb-shell-previous") || "null"); } catch (e) {}
  var visits = parseInt(storeGet("bb-shell-visits") || "0", 10) + 1;
  storeSet("bb-shell-visits", String(visits));
  storeSet("bb-shell-previous", JSON.stringify({
    path: location.pathname + location.search,
    title: (document.title || current[1]).slice(0, 80),
    category: current[1]
  }));

  function cartCount() {
    var found = 0;
    document.querySelectorAll("a,button,span,div").forEach(function (el) {
      var t = (el.textContent || "").replace(/\s+/g, " ").trim();
      var m = t.match(/^Panier\s*(\d{1,3})$/i) || t.match(/panier[^0-9]{0,12}(\d{1,3})/i);
      if (m) found = Math.max(found, parseInt(m[1], 10) || 0);
    });
    ["bb-panier", "panier", "cart", "bella-panier"].forEach(function (k) {
      try {
        var v = JSON.parse(storeGet(k) || "null");
        if (Array.isArray(v)) found = Math.max(found, v.length);
        else if (v && Array.isArray(v.items)) found = Math.max(found, v.items.length);
      } catch (e) {}
    });
    return found;
  }

  function contestDays() {
    var end = Date.UTC(2027, 0, 2, 2, 0, 0); /* 1er janv. 2027, 21 h Toronto */
    var ms = end - Date.now();
    return ms > 0 ? Math.ceil(ms / 86400000) : 0;
  }

  var css = document.createElement("style");
  css.id = "bb-coquillage-3d-css";
  css.textContent =
    "#bb-shell{position:fixed;left:14px;bottom:calc(86px + env(safe-area-inset-bottom));z-index:99989;width:92px;height:92px;padding:0;border:0;background:transparent;cursor:pointer;perspective:900px;-webkit-tap-highlight-color:transparent}" +
    "#bb-shell:focus-visible{outline:3px solid #6d0f38;outline-offset:4px}" +
    ".bb-shell-scene{position:absolute;inset:0;transform-style:preserve-3d;animation:bbShellFloat 4.8s ease-in-out infinite;will-change:transform}" +
    ".bb-shell-shadow{position:absolute;left:16px;right:10px;bottom:2px;height:18px;background:radial-gradient(ellipse at center,rgba(8,6,7,.48),rgba(8,6,7,0) 70%);filter:blur(3px);transform:translateZ(-42px) rotateX(72deg);animation:bbShellShadow 4.8s ease-in-out infinite}" +
    ".bb-shell-img{position:absolute;inset:2px;width:88px;height:88px;object-fit:contain;filter:drop-shadow(0 16px 18px rgba(8,6,7,.38)) saturate(1.08) contrast(1.04);transform:translateZ(34px);pointer-events:none}" +
    ".bb-shell-gloss{position:absolute;inset:5px;background:linear-gradient(125deg,rgba(255,255,255,.42),rgba(255,255,255,0) 38%,rgba(201,164,92,.18) 72%,rgba(255,255,255,0));mix-blend-mode:screen;transform:translateZ(48px);pointer-events:none}" +
    ".bb-shell-pearl{position:absolute;right:5px;top:8px;width:17px;height:17px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff 0,#fffafa 28%,#f3d3dc 58%,#b76e79 100%);box-shadow:0 5px 12px rgba(8,6,7,.35),inset -3px -4px 7px rgba(109,15,56,.28);transform:translateZ(62px);pointer-events:none}" +
    ".bb-shell-badge{position:absolute;right:-2px;bottom:4px;z-index:2;min-width:28px;box-sizing:border-box;padding:4px 6px;background:#6d0f38;color:#fffafa;border:2px solid #e8cf98;border-radius:0;font:800 11px/1 Montserrat,Arial,sans-serif;box-shadow:0 8px 20px rgba(8,6,7,.36);transform:translateZ(70px)}" +
    ".bb-shell-label{position:absolute;left:50%;bottom:-20px;transform:translateX(-50%) translateZ(70px);white-space:nowrap;padding:4px 7px;background:rgba(8,6,7,.88);color:#e8cf98;border:1px solid #c9a45c;border-radius:0;font:800 10px/1 Montserrat,Arial,sans-serif;letter-spacing:.08em}" +
    "@keyframes bbShellFloat{0%,100%{transform:translateY(0) rotateX(7deg) rotateY(-13deg) rotateZ(-2deg)}50%{transform:translateY(-13px) rotateX(-5deg) rotateY(14deg) rotateZ(2deg)}}" +
    "@keyframes bbShellShadow{0%,100%{transform:translateZ(-42px) rotateX(72deg) scale(1);opacity:.72}50%{transform:translateZ(-42px) rotateX(72deg) scale(.76);opacity:.42}}" +
    "#bb-shell-panel{position:fixed;left:14px;bottom:calc(196px + env(safe-area-inset-bottom));z-index:99992;width:min(380px,calc(100vw - 28px));max-height:min(620px,calc(100vh - 230px));overflow:auto;display:none;background:#fffafa;color:#111;border:2px solid #c9a45c;border-radius:0;box-shadow:0 24px 54px rgba(8,6,7,.42);font-family:Montserrat,Arial,sans-serif}" +
    "#bb-shell-panel.open{display:block}" +
    ".bb-shell-head{display:flex;gap:10px;align-items:center;padding:14px;background:#080607;color:#fffafa;border-bottom:2px solid #c9a45c}" +
    ".bb-shell-head img{width:46px;height:46px;object-fit:contain;filter:drop-shadow(0 8px 10px rgba(0,0,0,.45))}" +
    ".bb-shell-head b{display:block;font-size:17px}.bb-shell-head small{display:block;color:#f3d3dc;font-weight:700;margin-top:2px}" +
    "#bb-shell-close{margin-left:auto;width:40px;height:40px;background:#fffafa;color:#111;border:2px solid #c9a45c;border-radius:0;font-size:20px;cursor:pointer}" +
    ".bb-shell-next{margin:14px;padding:13px;background:#f3d3dc;border-left:5px solid #6d0f38;font-size:15px;line-height:1.45}" +
    ".bb-shell-actions{display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:0 14px 14px}" +
    ".bb-shell-action{display:flex;align-items:center;min-height:52px;box-sizing:border-box;padding:11px;background:#fff;color:#111;border:1px solid #c9a45c;border-radius:0;text-decoration:none;font:800 13px/1.3 Montserrat,Arial,sans-serif;cursor:pointer;text-align:left}" +
    ".bb-shell-action:hover,.bb-shell-action:focus-visible{background:#080607;color:#e8cf98;outline:2px solid #6d0f38;outline-offset:2px}" +
    ".bb-shell-action.primary{grid-column:1/-1;background:#6d0f38;color:#fffafa;border-color:#e8cf98;font-size:15px}" +
    ".bb-shell-search{display:flex;gap:0;margin:0 14px 14px;border:2px solid #c9a45c}" +
    ".bb-shell-search input{flex:1;min-width:0;border:0;padding:13px;font:600 14px Montserrat,Arial,sans-serif;color:#111;background:#fff}" +
    ".bb-shell-search button{border:0;border-left:2px solid #c9a45c;background:#080607;color:#e8cf98;padding:0 16px;font:800 13px Montserrat,Arial,sans-serif;cursor:pointer;border-radius:0}" +
    ".bb-shell-note{padding:0 14px 15px;font-size:12px;line-height:1.45;color:#4a343b;font-weight:600}" +
    "@media(max-width:560px){#bb-shell{left:8px;bottom:calc(78px + env(safe-area-inset-bottom));width:76px;height:76px}.bb-shell-img{width:72px;height:72px}.bb-shell-label{display:none}#bb-shell-panel{left:8px;bottom:calc(168px + env(safe-area-inset-bottom));width:calc(100vw - 16px);max-height:calc(100vh - 190px)}}" +
    "@media(prefers-reduced-motion:reduce){.bb-shell-scene,.bb-shell-shadow{animation:none}}";
  document.head.appendChild(css);

  var button = document.createElement("button");
  button.id = "bb-shell";
  button.type = "button";
  button.setAttribute("aria-label", "Coquillage Bella Bay — actions intelligentes");
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", "bb-shell-panel");
  button.innerHTML =
    '<span class="bb-shell-scene"><span class="bb-shell-shadow"></span>' +
    '<img class="bb-shell-img" src="/img/mascotte-coquillage-bb-finale.webp" alt="">' +
    '<span class="bb-shell-gloss"></span><span class="bb-shell-pearl"></span>' +
    '<span class="bb-shell-badge" id="bb-shell-badge"></span>' +
    '<span class="bb-shell-label">ACTIONS</span></span>';

  var panel = document.createElement("section");
  panel.id = "bb-shell-panel";
  panel.setAttribute("aria-label", "Actions intelligentes Bella Bay");

  function action(label, href, primary, external) {
    return '<a class="bb-shell-action' + (primary ? " primary" : "") + '" href="' + href + '"' +
      (external ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + label + "</a>";
  }

  function render() {
    var cart = cartCount();
    var days = contestDays();
    var badge = button.querySelector("#bb-shell-badge");
    badge.textContent = cart > 0 ? String(cart) : (days > 0 ? days + " j" : "BB");
    badge.title = cart > 0 ? cart + " article(s) au panier" : "Concours 250 $ : " + days + " jour(s)";

    var next;
    if (cart > 0) next = "Ton panier contient <b>" + cart + " article(s)</b>. Prochaine étape : vérifier le total, puis encaisser en sécurité.";
    else if (current[1] === "Academy") next = "Tu es dans l’<b>Academy</b>. Commence par les manuels ou la formation qui correspond à ton objectif.";
    else if (current[1] === "Centre commercial") next = "Tu es dans le <b>centre commercial</b>. Choisis un magasin, puis un article prêt à encaisser.";
    else if (days > 0) next = "Le concours <b>250 $</b> se termine dans <b>" + days + " jour(s)</b>. Une participation gratuite est possible sur WhatsApp.";
    else next = "Je te guide selon la page : <b>" + current[1] + "</b>, panier, recherche et aide humaine.";

    var actions = "";
    if (cart > 0) actions += action("Encaisser mon panier →", "/panier.html", true);
    else actions += action(current[3] + " →", current[2], true);
    actions += action("Academy en premier", "/academie.html");
    actions += action("Magasins du centre", "/centre-virtuel.html");
    actions += action("Boutique prête à encaisser", "/#boutique");
    actions += action("BB Everyday rapide", "/bb-everyday.html");
    if (days > 0) {
      actions += action("Participer au concours 250 $", WHATSAPP + "?text=" +
        encodeURIComponent("Bonjour Bella Bay, je participe au concours de 250 $ avant le Nouvel An."), false, true);
    }
    if (previous && previous.path && previous.path !== location.pathname + location.search) {
      actions += action("Reprendre : " + String(previous.category || "page précédente").replace(/</g, "&lt;"), previous.path);
    }
    actions += action("WhatsApp Bella Bay", WHATSAPP, false, true);
    actions += action("Courriel Bella Bay", EMAIL);
    actions += '<button class="bb-shell-action" type="button" id="bb-shell-top">Remonter en haut ↑</button>';
    actions += '<button class="bb-shell-action" type="button" id="bb-shell-motion">' +
      (reduceMotion ? "Mouvement réduit actif" : "Réduire le mouvement") + "</button>";

    panel.innerHTML =
      '<div class="bb-shell-head"><img src="/img/mascotte-coquillage-bb-finale.webp" alt="">' +
      "<div><b>Coquillage Bella Bay</b><small>Actions intelligentes · " + current[1] + "</small></div>" +
      '<button id="bb-shell-close" type="button" aria-label="Fermer">×</button></div>' +
      '<div class="bb-shell-next">' + next + "</div>" +
      '<form class="bb-shell-search" id="bb-shell-search"><input id="bb-shell-query" type="search" maxlength="80" ' +
      'placeholder="Chercher : ongles, Academy, parfum…" aria-label="Chercher chez Bella Bay">' +
      '<button type="submit">Chercher</button></form>' +
      '<div class="bb-shell-actions">' + actions + "</div>" +
      '<div class="bb-shell-note">Communication par courriel ou WhatsApp seulement. Ne partage jamais mot de passe, code ou carte complète par message.</div>';

    panel.querySelector("#bb-shell-close").addEventListener("click", closePanel);
    panel.querySelector("#bb-shell-top").addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      closePanel();
    });
    panel.querySelector("#bb-shell-motion").addEventListener("click", function () {
      reduceMotion = !reduceMotion;
      button.querySelector(".bb-shell-scene").style.animation = reduceMotion ? "none" : "";
      button.querySelector(".bb-shell-shadow").style.animation = reduceMotion ? "none" : "";
      render();
    });
    panel.querySelector("#bb-shell-search").addEventListener("submit", function (e) {
      e.preventDefault();
      var q = norm(panel.querySelector("#bb-shell-query").value);
      var routes = [
        [/academy|academie|manuel|formation|cours/, "/academie.html"],
        [/centre|magasin|mall/, "/centre-virtuel.html"],
        [/ongle|manucure/, "/onglerie.html"],
        [/enfant|coloriage|jouet|bebe/, "/enfants.html"],
        [/everyday|essentiel|rapide/, "/bb-everyday.html"],
        [/bijou|or|diamant/, "/bijoux.html"],
        [/vetement|hoodie|robe|mode/, "/vetements.html"],
        [/pinky|securite|fraude|hameconnage/, "/pinky-security.html"],
        [/panier|payer|caisse|commande/, "/panier.html"],
        [/concours|250|gagner/, "/#concours"],
        [/service|rendez|coiffure|esthetique|maquillage/, "/services.html"]
      ];
      for (var j = 0; j < routes.length; j++) {
        if (routes[j][0].test(q)) { location.href = routes[j][1]; return; }
      }
      location.href = "/#boutique";
    });
  }

  function openPanel() {
    render();
    panel.classList.add("open");
    button.setAttribute("aria-expanded", "true");
    var input = panel.querySelector("#bb-shell-query");
    if (input && window.innerWidth > 700) input.focus();
  }
  function closePanel() {
    panel.classList.remove("open");
    button.setAttribute("aria-expanded", "false");
    button.focus();
  }

  button.addEventListener("click", function () {
    if (panel.classList.contains("open")) closePanel(); else openPanel();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && panel.classList.contains("open")) closePanel();
  });
  document.addEventListener("click", function (e) {
    if (panel.classList.contains("open") && !panel.contains(e.target) && !button.contains(e.target)) {
      panel.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    }
  });

  /* Inclinaison 3D intelligente : pointeur sur ordinateur, défilement léger sur mobile. */
  var scene;
  function tilt(x, y) {
    if (!scene || reduceMotion) return;
    scene.style.animation = "none";
    scene.style.transform = "translateY(-8px) rotateX(" + y + "deg) rotateY(" + x + "deg)";
  }
  function untilt() {
    if (!scene) return;
    scene.style.transform = "";
    scene.style.animation = reduceMotion ? "none" : "";
  }
  button.addEventListener("pointermove", function (e) {
    var r = button.getBoundingClientRect();
    tilt(((e.clientX - r.left) / r.width - .5) * 34, (.5 - (e.clientY - r.top) / r.height) * 24);
  });
  button.addEventListener("pointerleave", untilt);
  var scrollTick = false;
  window.addEventListener("scroll", function () {
    if (scrollTick || reduceMotion || !scene) return;
    scrollTick = true;
    requestAnimationFrame(function () {
      var y = Math.min(18, Math.max(-18, (window.scrollY % 360) / 20 - 9));
      scene.style.setProperty("--bb-shell-scroll", y + "deg");
      scrollTick = false;
    });
  }, { passive: true });

  function mount() {
    if (!document.body || document.getElementById("bb-shell")) return;
    document.body.appendChild(button);
    document.body.appendChild(panel);
    scene = button.querySelector(".bb-shell-scene");
    render();
    /* Le badge suit le panier sans recharger la page. */
    new MutationObserver(function () {
      if (!panel.classList.contains("open")) render();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
