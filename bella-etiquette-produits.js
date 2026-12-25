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
