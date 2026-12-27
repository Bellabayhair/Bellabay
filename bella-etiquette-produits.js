/* Bella Bay — étiquette d'identité sur chaque fiche produit.
   Ajoute le logo coquillage + BELLA BAY sur les cartes produits,
   sans changer prix, SKU, panier ni paiement. Coins carrés. */
(function () {
  "use strict";
  if (window.__bbEtiquetteProduits) return;
  window.__bbEtiquetteProduits = true;

  var chemin = (location.pathname || "").toLowerCase();
  /* Les 500 portes sont des marques tierces du centre : on ne les
     étiquette pas comme des produits Bella Bay. */
  if (chemin.indexOf("magasins-500") !== -1) return;

  var selection = /catalogue-lots|offres-du-jour|vitrine-500|animaux|noel|enfants|coffrets|beauty|cils|bijoux|kits|extensions|collection|ensemble|cadeaux|trousses|bb-nails|onglerie|vetements|bb-everyday|marketplace|centre-virtuel/.test(chemin);
  var creation = /boutique-beaute-400|produits-numeriques|bb-kids|livres|academie|academy|photos-cadres/.test(chemin);
  var service = /pinky|services|certificat/.test(chemin);
  var texteEtiquette = creation ? "CRÉATION BELLA BAY" : service ? "SERVICE BELLA BAY" : selection ? "BELLA BAY · SÉLECTION" : "BELLA BAY";

  var css = document.createElement("style");
  css.id = "bb-etiquette-produits-css";
  css.textContent =
    ".bb-etiquette-identite{position:absolute;top:10px;left:10px;z-index:30;display:inline-flex;align-items:center;gap:7px;max-width:calc(100% - 20px);padding:5px 10px 5px 6px;background:rgba(8,6,7,.92);color:#e8cf98;border:1px solid #c9a45c;border-radius:0!important;box-shadow:0 8px 22px rgba(0,0,0,.35);font:800 11px/1.15 Montserrat,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;pointer-events:none}" +
    ".bb-etiquette-identite img{width:26px;height:26px;object-fit:cover;border:1px solid rgba(232,207,152,.85);border-radius:0!important;flex:0 0 auto}" +
    ".bb-etiquette-identite span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    "@media(max-width:560px){.bb-etiquette-identite{top:8px;left:8px;padding:4px 8px 4px 5px;font-size:10px;letter-spacing:.1em}.bb-etiquette-identite img{width:22px;height:22px}}";
  (document.head || document.documentElement).appendChild(css);

  function dejaEtiquete(carte) {
    if (carte.dataset && carte.dataset.bbEtiquette === "1") return true;
    if (carte.querySelector(".bb-etiquette-identite")) return true;
    var texte = (carte.textContent || "").replace(/\s+/g, " ").toUpperCase();
    /* Badge déjà présent du type « BELLA BAY · COFFRET CADEAU 50 $ ». */
    if (/BELLA BAY\s*[•·]/.test(texte)) return true;
    var marque = carte.querySelector(".marque,.badge-identite,.etiquette-bb");
    if (marque && /bella bay/i.test(marque.textContent || "")) return true;
    return false;
  }

  function estProduit(carte) {
    if (!carte || carte.nodeType !== 1) return false;
    if (carte.closest("header,nav,footer,aside,form,#tiroir,.panneau,#bb-ia24-panel,.panier,#panier")) return false;
    var texte = (carte.textContent || "").replace(/\s+/g, " ").trim();
    if (!texte || texte.length > 2600) return false;
    var aImage = !!carte.querySelector("img,.couv,[style*='background-image']");
    var aPrix = /(\d{1,4}(?:[ .]\d{3})*(?:[,.]\d{2})?\s*\$|\$\s*\d|\bCAD\b)/.test(texte);
    var aAchat = !!carte.querySelector(
      "[data-sku],[data-produit],[data-product],button.ajouter,.ajouter," +
      "a[href*='payhip.com'],a[href*='paypal'],[id*='paypal'],[class*='paypal']"
    ) || /ajouter au panier|add to cart|acheter|buy now|s'inscrire|inscription/i.test(texte);
    var classeProduit = /(^|\s)(carte|card|produit|product|offre|tuile|bbp-carte|bb-acf-manuel)(\s|$)/.test(carte.className || "");
    return (aImage && (aPrix || aAchat)) || (classeProduit && aPrix) || (aAchat && aPrix);
  }

  function etiqueter(carte) {
    if (!estProduit(carte) || dejaEtiquete(carte)) return false;
    if (carte.parentElement && carte.parentElement.closest("[data-bb-etiquette='1']")) return false;
    if (carte.querySelector("[data-bb-etiquette='1'] .bb-etiquette-identite")) return false;
    var style = window.getComputedStyle(carte);
    if (style.position === "static") carte.style.position = "relative";
    var etiquette = document.createElement("span");
    etiquette.className = "bb-etiquette-identite";
    etiquette.setAttribute("aria-label", "Produit identifié Bella Bay");
    var logo = document.createElement("img");
    logo.src = "/logo-bb.png";
    logo.alt = "";
    logo.setAttribute("aria-hidden", "true");
    logo.loading = "lazy";
    var nom = document.createElement("span");
    nom.textContent = texteEtiquette;
    etiquette.appendChild(logo);
    etiquette.appendChild(nom);
    carte.appendChild(etiquette);
    if (carte.dataset) carte.dataset.bbEtiquette = "1";
    return true;
  }

  function balayer(racine) {
    var portee = racine && racine.querySelectorAll ? racine : document;
    var candidats = portee.querySelectorAll(
      "article,.carte,.card,.produit,.product,.offre,.tuile,.bbp-carte,.bb-acf-manuel,[data-sku],[data-produit],[data-product]"
    );
    var poses = 0;
    candidats.forEach(function (carte) { if (etiqueter(carte)) poses++; });
    return poses;
  }

  function demarrer() {
    balayer(document);
    var minuteur = null;
    var observateur = new MutationObserver(function () {
      window.clearTimeout(minuteur);
      minuteur = window.setTimeout(function () { balayer(document); }, 120);
    });
    if (document.body) observateur.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", demarrer, { once: true });
  } else {
    demarrer();
  }
})();

/* Bella Bay premium 2026-12-26 : une seule fenêtre à la fois, flottants petits,
   popups automatiques retardées, contraste lisible. Ajout seulement, rien retiré. */
(function(){"use strict";if(window.__bbPremiumFenetres)return;window.__bbPremiumFenetres=true;
var css=document.createElement("style");css.id="bb-premium-fenetres";
css.textContent="#bb-ia24-btn,#bbCartBtn,#bb-panier-fab{max-width:56px!important;max-height:56px!important;overflow:hidden!important}"
+"#bb-ia24-panel,#bb-panier-panneau{max-width:min(92vw,380px)!important;max-height:78vh!important}"
+"@media(max-width:820px){#bb-clarte{display:none!important}"
+"#bb-ia24-btn{transform:scale(.82);transform-origin:bottom right}"
+"#bbCartBtn,#bb-panier-fab{transform:scale(.82);transform-origin:bottom left}"
+"#bb-boutons{transform:scale(.78);transform-origin:bottom center;max-width:94vw!important}"
+"body{padding-bottom:0!important}}";
(document.head||document.documentElement).appendChild(css);
var debut=Date.now(),clicUtilisateur=false;
document.addEventListener("click",function(){clicUtilisateur=true;},true);
var panneaux=["#bb-ia24-panel","#bb-panier-panneau","#tiroir",".panneau","#panier"];
function visible(el){if(!el)return false;var s=getComputedStyle(el);return s.display!=="none"&&s.visibility!=="hidden"&&el.getClientRects().length>0;}
function fermer(el){if(!el)return;el.classList.remove("ouvert","open","actif","visible");if(el.id==="bb-panier-panneau"){var f=document.querySelector("#bb-panier-fond");if(f)f.style.display="none";}}
function uneSeule(){var ouverts=[];panneaux.forEach(function(sel){document.querySelectorAll(sel).forEach(function(el){if(visible(el))ouverts.push(el);});});
if(ouverts.length>1){ouverts.slice(0,-1).forEach(fermer);}}
function retarderPopups(){if(clicUtilisateur||Date.now()-debut>20000)return;
document.querySelectorAll("[class*='popup'],[id*='popup'],[class*='modal'],[id*='modal']").forEach(function(el){
if(visible(el)&&!el.dataset.bbRetarde){el.dataset.bbRetarde="1";el.style.display="none";
setTimeout(function(){if(!document.querySelector("#bb-ia24-panel.ouvert"))el.style.display="";},25000);}});}
function boucle(){uneSeule();retarderPopups();}
setInterval(boucle,700);document.addEventListener("DOMContentLoaded",boucle);
})();

/* Accueil seulement : porte/bloc Academy masqué, page Academy intacte,
   lien menu Academy vers academie.html conservé. */
(function(){"use strict";var p=location.pathname;
if(!(p==="/"||p==="/index.html"))return;
function masquerPorteAcademy(){
document.querySelectorAll("section,div,article,a").forEach(function(el){
if(el.closest("header,nav"))return;
var idc=((el.id||"")+" "+(el.className||"")).toLowerCase();
var txt=(el.textContent||"").trim();
var porte=/porte[^a-z]*academy|academy[^a-z]*porte/.test(idc+" "+txt.toLowerCase());
var bloc=/academy|academie/.test(idc)&&el.tagName!=="A";
if(porte||bloc){el.style.display="none";el.setAttribute("aria-hidden","true");}});
/* Garantir le lien menu Academy */
document.querySelectorAll("header a,nav a").forEach(function(a){
if(/academy|académie/i.test(a.textContent||""))a.href="academie.html";});}
setInterval(masquerPorteAcademy,900);document.addEventListener("DOMContentLoaded",masquerPorteAcademy);
})();

/* Accueil discret : option Academy conservée au menu, concours non visible. */
(function(){var p=(location.pathname||'').toLowerCase();if(!(p==='/'||p==='/index.html'))return;function nettoyer(){document.querySelectorAll('[id*="concours" i],[class*="concours" i]').forEach(function(e){e.style.setProperty('display','none','important')});document.querySelectorAll('a,button').forEach(function(e){var t=(e.textContent||'').toLowerCase(),h=(e.getAttribute('href')||'').toLowerCase();if(t.indexOf('concours')>-1||h.indexOf('concours')>-1){var c=e.closest('header,nav')?e:(e.closest('section,article,li')||e);c.style.setProperty('display','none','important')}})}nettoyer();setInterval(nettoyer,1200)})();
