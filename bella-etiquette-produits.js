/* Bella Bay — étiquette d'identité sur chaque fiche produit.
   Ajoute le logo coquillage + BELLA BAY sur les cartes produits,
   sans changer prix, SKU, panier ni paiement. Coins carrés. */
(function () {
  "use strict";
  if (window.__bbEtiquetteProduits) return;
  window.__bbEtiquetteProduits = true;
  var chemin = (location.pathname || "").toLowerCase();
  if (chemin.indexOf("magasins-500") !== -1) return;
  var selection = /catalogue-lots|offres-du-jour|vitrine-500|animaux|noel|enfants|coffrets|beauty|cils|bijoux|maroquinerie|mode|parfum|maison|bb-famille|produits/.test(chemin);
  var creation = /boutique-beaute-400|produits-numeriques|bb-kids|livres|academie|academy|photos-cadres/.test(chemin);
  var service = /pinky|services|certificat/.test(chemin);
  var texteEtiquette = creation ? "CRÉATION BELLA BAY" : service ? "SERVICE BELLA BAY" : selection ? "BELLA BAY · SÉLECTION" : "BELLA BAY";
  var css = document.createElement("style");
  css.id = "bb-etiquette-produits-css";
  css.textContent =
    ".bb-etiquette-identite{position:absolute;top:10px;left:10px;z-index:30;display:inline-flex;align-items:center;gap:7px;max-width:calc(100% - 20px);padding:5px 10px 5px 6px;background:rgba(255,255,255,.94);border:1px solid rgba(184,92,130,.55);border-radius:0;box-shadow:0 4px 14px rgba(67,16,43,.16);color:#43102b;font:700 11px/1.15 Arial,Helvetica,sans-serif;letter-spacing:.09em;text-transform:uppercase;pointer-events:none}" +
    ".bb-etiquette-identite img{width:26px;height:26px;object-fit:cover;border:1px solid rgba(232,207,154,.9);border-radius:0;flex:0 0 auto}" +
    ".bb-etiquette-identite span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    "@media(max-width:560px){.bb-etiquette-identite{top:8px;left:8px;padding:4px 8px 4px 5px;font-size:10px}.bb-etiquette-identite img{width:22px;height:22px}}";
  (document.head || document.documentElement).appendChild(css);
  function dejaEtiquete(carte) {
    if (carte.dataset && carte.dataset.bbEtiquette === "1") return true;
    if (carte.querySelector(".bb-etiquette-identite")) return true;
    var texte = (carte.textContent || "").replace(/\s+/g, " ").toUpperCase();
    if (/BELLA BAY\s*[•·]/.test(texte)) return true;
    var marque = carte.querySelector(".marque,.badge-identite,.etiquette-bb");
    if (marque && /bella bay/i.test(marque.textContent || "")) return true;
    return false;
  }
  function etiqueter(carte) {
    if (!carte || dejaEtiquete(carte)) return;
    var prix = carte.querySelector(".prix,.price,[data-price],.bb-prix");
    var texte = carte.textContent || "";
    if (!prix && !/\d+[,.]?\d*\s*\$/.test(texte)) return;
    var style = window.getComputedStyle(carte);
    if (style.position === "static") carte.style.position = "relative";
    var etiquette = document.createElement("div");
    etiquette.className = "bb-etiquette-identite";
    etiquette.setAttribute("aria-hidden", "true");
    var img = document.createElement("img");
    img.src = "/img/logo-bellabay.jpg";
    img.alt = "";
    img.loading = "lazy";
    var span = document.createElement("span");
    span.textContent = texteEtiquette;
    etiquette.appendChild(img);
    etiquette.appendChild(span);
    carte.appendChild(etiquette);
    if (carte.dataset) carte.dataset.bbEtiquette = "1";
  }
  function appliquer() {
    var cartes = document.querySelectorAll(".carte-produit,.product-card,.produit,.carte,.item,.product,.offre,.lot");
    for (var i = 0; i < cartes.length; i++) etiqueter(cartes[i]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", appliquer);
  else appliquer();
  window.setTimeout(appliquer, 600);
  window.setTimeout(appliquer, 1600);
  if (window.MutationObserver) {
    var minuteur = null;
    new MutationObserver(function () {
      window.clearTimeout(minuteur);
      minuteur = window.setTimeout(appliquer, 250);
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();

/* 2026-12-27 : centre d'achat, Academy et tout le contenu de l'accueil
   sont actifs (voir accueil-2026.js). Les anciens masquages du bloc
   Academy et du concours sur l'accueil ont été retirés. */
