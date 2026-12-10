/* Bella Bay — Couche LUXE : lumière du hero + révélations au défilement.
   Léger, sans bibliothèque externe, désactivé si mouvement réduit. */
(function () {
  var calme = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* Halo lumineux du hero qui suit la souris (ordinateur seulement) */
  var hero = document.querySelector(".hero");
  if (hero && !calme && window.matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty("--bb-lx", ((e.clientX - r.left) / r.width * 100) + "%");
      hero.style.setProperty("--bb-ly", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  }
  /* Révélation élégante des sections et cartes au défilement */
  var cibles = document.querySelectorAll(".section-title, .bb-review-card, .bb-rec-card, .bb-fav-card, .bb-sub-card, .bb-pinky-trend-card, .bb-pinky-box-card");
  if (!("IntersectionObserver" in window) || calme) {
    cibles.forEach(function (el) { el.classList.add("bb-luxe-visible"); });
    return;
  }
  cibles.forEach(function (el) { el.classList.add("bb-luxe-reveal"); });
  var obs = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("bb-luxe-visible"); obs.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  cibles.forEach(function (el) { obs.observe(el); });
})();

/* Vague 1 (voie alternative index.html 413) : compteur généré + bandeau
   disponibilité, sans toucher index.html (5,7 Mo, push refusé 413).
   Idempotent, garde-fous partout, aucun produit/panier touché.
   À retirer si le patch index.html direct est appliqué. */
(function () {
  try {
    if (document.querySelector("[data-bb-vague1]")) return;
    var total = (typeof bbProducts !== "undefined" && bbProducts.length) ? bbProducts.length : null;
    var paras = document.querySelectorAll(".section-title p");
    for (var i = 0; i < paras.length; i++) {
      if (paras[i].textContent.indexOf("produits Bella Bay") !== -1) {
        if (total) paras[i].textContent = paras[i].textContent.replace(/^\s*\d+/, total);
        var note = document.createElement("p");
        note.className = "bb-dispo-note";
        note.setAttribute("data-bb-vague1", "1");
        note.innerHTML = "<strong>Disponibilité à confirmer :</strong> Bella Bay fonctionne sur demande, sans stock à l'avance — certains produits sont expédiés directement par nos fournisseurs après paiement. Avant de payer, confirmez la disponibilité de l'article qui vous intéresse sur WhatsApp au <a href=\"https://wa.me/15145822856\">514-582-2856</a> ou par courriel à <a href=\"mailto:bellabay.coiffure@gmail.com\">bellabay.coiffure@gmail.com</a>. Aucun produit n'est retiré du catalogue pour cette raison; le panier reste inchangé.";
        paras[i].parentNode.insertBefore(note, paras[i].nextSibling);
        break;
      }
    }
    if (total) {
      var btns = document.querySelectorAll("button");
      for (var j = 0; j < btns.length; j++) {
        if (/Tout voir/.test(btns[j].textContent) && /\d+\s*produits/.test(btns[j].textContent)) {
          btns[j].textContent = btns[j].textContent.replace(/\d+(\s*produits)/, total + "$1");
        }
      }
    }
  } catch (e) { /* repli : texte statique inchangé */ }
})();

/* Mobile PR #9 (2026-12-10) : 1) sur mobile, le bloc ambassadrice (.bb-nv,
   ~1,9 écran à 390x844) passe APRÈS le hero au lieu d'ouvrir la page ;
   contenu inchangé, aucun texte retiré, bureau inchangé.
   2) body.bb-ai-open quand le panneau Bella IA est ouvert, pour masquer
   MUET derrière lequel il se superposait (voir bella-luxe.css). */
(function () {
  try {
    if (window.matchMedia && window.matchMedia("(max-width: 700px)").matches) {
      var nv = document.querySelector(".bb-nv");
      var hero = document.querySelector(".hero");
      if (nv && hero && hero.parentNode && !nv.hasAttribute("data-bb-mobile-deplace")) {
        nv.setAttribute("data-bb-mobile-deplace", "1");
        hero.parentNode.insertBefore(nv, hero.nextSibling);
      }
    }
    var panel = document.getElementById("bbAiPanel");
    if (panel && "MutationObserver" in window) {
      var sync = function () {
        document.body.classList.toggle("bb-ai-open", panel.classList.contains("active"));
      };
      new MutationObserver(sync).observe(panel, { attributes: true, attributeFilter: ["class"] });
      sync();
    }
  } catch (e) { /* repli : ordre et boutons inchangés */ }
})();
