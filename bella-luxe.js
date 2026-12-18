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

/* Bella Bay Academy en premier a l'accueil — 2026-12-18.
   Ajoute seulement : bouton Academy en premier dans l'encadre dore
   des boutons d'accueil (meme style btn-gold), et Academy en premier
   dans le menu. Rien d'autre n'est modifie ni supprime. */
(function () {
  var boutons = document.querySelector(".hero-buttons");
  if (boutons && !boutons.querySelector("[data-bb-academy-accueil]")) {
    var a = document.createElement("a");
    a.href = "academie.html";
    a.className = "btn-gold";
    a.setAttribute("data-bb-academy-accueil", "1");
    a.textContent = "\uD83C\uDF93 Bella Bay Academy";
    a.addEventListener("click", function () {
      if (typeof window.bbWelcomeAudio === "function") window.bbWelcomeAudio();
    });
    boutons.insertBefore(a, boutons.firstChild);
  }
  var nav = document.querySelector("nav");
  var academy = nav && nav.querySelector('a[data-i18n="nav.academie"]');
  var bloc = academy && academy.closest ? academy.closest("span.bb-dropdown") : null;
  if (nav && bloc && nav.firstElementChild !== bloc) {
    nav.insertBefore(bloc, nav.firstChild);
  }
})();

/* Bella IA service clientele 24/24 — chargee partout sauf Campus et Ecole
   (le widget s'exclut lui-meme de ces pages). 2026-12-18. */
(function () {
  if (document.querySelector('script[src$="bella-ia-24.js"]')) return;
  var s = document.createElement("script");
  s.src = "/bella-ia-24.js";
  s.defer = true;
  document.head.appendChild(s);
})();
