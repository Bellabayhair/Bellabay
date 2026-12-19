/* Bella Bay — menu déroulant des langues du monde (gratuit, 0 $)
   Bienvenue ! Une seule langue à la fois, retour au français facile.
   Traduction automatique instantanée (widget gratuit Google Translate),
   chargée seulement après le choix de la cliente (ou réappliquée si elle
   avait déjà choisi une langue : clé localStorage "bbLang").
   Ce n'est PAS une traduction professionnelle des manuels, paiements ou
   politiques : pour les détails importants, écris-nous. */
(function (global) {
  "use strict";

  var STORAGE_KEY = "bbLang";
  var SOURCE_LANG = "fr";

  /* [code, nom natif, nom en français] — principales d'abord (FR, EN, AR, IT, ES) */
  var PRINCIPALES = [
    ["fr", "Français", "Français (langue d'origine)"],
    ["en", "English", "Anglais"],
    ["ar", "العربية", "Arabe"],
    ["it", "Italiano", "Italien"],
    ["es", "Español", "Espagnol"]
  ];

  /* Liste mondiale large (codes acceptés par le widget gratuit Google Translate) */
  var MONDE = [
    ["af","Afrikaans","Afrikaans"],["sq","Shqip","Albanais"],["am","አማርኛ","Amharique"],
    ["hy","Հայերեն","Arménien"],["az","Azərbaycan","Azéri"],["eu","Euskara","Basque"],
    ["be","Беларуская","Biélorusse"],["bn","বাংলা","Bengali"],["bs","Bosanski","Bosniaque"],
    ["bg","Български","Bulgare"],["ca","Català","Catalan"],["ceb","Cebuano","Cebuano"],
    ["ny","Chichewa","Chichewa"],["zh-CN","中文（简体）","Chinois simplifié"],
    ["zh-TW","中文（繁體）","Chinois traditionnel"],["co","Corsu","Corse"],
    ["hr","Hrvatski","Croate"],["da","Dansk","Danois"],["nl","Nederlands","Néerlandais"],
    ["eo","Esperanto","Espéranto"],["et","Eesti","Estonien"],["fi","Suomi","Finnois"],
    ["fy","Frysk","Frison"],["gl","Galego","Galicien"],["ka","ქართული","Géorgien"],
    ["de","Deutsch","Allemand"],["el","Ελληνικά","Grec"],["gu","ગુજરાતી","Gujarati"],
    ["ht","Kreyòl ayisyen","Créole haïtien"],["ha","Hausa","Haoussa"],
    ["haw","ʻŌlelo Hawaiʻi","Hawaïen"],["he","עברית","Hébreu"],["hi","हिन्दी","Hindi"],
    ["hmn","Hmong","Hmong"],["hu","Magyar","Hongrois"],["is","Íslenska","Islandais"],
    ["ig","Igbo","Igbo"],["id","Bahasa Indonesia","Indonésien"],["ga","Gaeilge","Irlandais"],
    ["ja","日本語","Japonais"],["jw","Basa Jawa","Javanais"],["kn","ಕನ್ನಡ","Kannada"],
    ["kk","Қазақша","Kazakh"],["km","ខ្មែរ","Khmer"],["ko","한국어","Coréen"],
    ["ku","Kurdî","Kurde"],["ky","Кыргызча","Kirghiz"],["lo","ລາວ","Lao"],
    ["la","Latina","Latin"],["lv","Latviešu","Letton"],["lt","Lietuvių","Lituanien"],
    ["lb","Lëtzebuergesch","Luxembourgeois"],["mk","Македонски","Macédonien"],
    ["mg","Malagasy","Malgache"],["ms","Bahasa Melayu","Malais"],["ml","മലയാളം","Malayalam"],
    ["mt","Malti","Maltais"],["mi","Te Reo Māori","Maori"],["mr","मराठी","Marathi"],
    ["mn","Монгол","Mongol"],["my","မြန်မာ","Birman"],["ne","नेपाली","Népalais"],
    ["no","Norsk","Norvégien"],["ps","پښتو","Pachto"],["fa","فارسی","Persan"],
    ["pl","Polski","Polonais"],["pt","Português","Portugais"],["pa","ਪੰਜਾਬੀ","Pendjabi"],
    ["ro","Română","Roumain"],["ru","Русский","Russe"],["sm","Gagana Sāmoa","Samoan"],
    ["gd","Gàidhlig","Gaélique écossais"],["sr","Српски","Serbe"],["st","Sesotho","Sesotho"],
    ["sn","ChiShona","Shona"],["sd","سنڌي","Sindhi"],["si","සිංහල","Singhalais"],
    ["sk","Slovenčina","Slovaque"],["sl","Slovenščina","Slovène"],["so","Soomaali","Somali"],
    ["su","Basa Sunda","Soundanais"],["sw","Kiswahili","Swahili"],["sv","Svenska","Suédois"],
    ["tl","Tagalog","Tagalog"],["tg","Тоҷикӣ","Tadjik"],["ta","தமிழ்","Tamoul"],
    ["te","తెలుగు","Télougou"],["th","ไทย","Thaï"],["tr","Türkçe","Turc"],
    ["uk","Українська","Ukrainien"],["ur","اردو","Ourdou"],["uz","Oʻzbek","Ouzbek"],
    ["vi","Tiếng Việt","Vietnamien"],["cy","Cymraeg","Gallois"],["xh","isiXhosa","Xhosa"],
    ["yi","ייִדיש","Yiddish"],["yo","Yorùbá","Yoruba"],["zu","isiZulu","Zoulou"]
  ];

  var LANGUAGES = PRINCIPALES.concat(MONDE);
  var CODES = LANGUAGES.map(function (l) { return l[0]; });

  /* Langues écrites de droite à gauche */
  var RTL = ["ar", "he", "fa", "ur", "ps", "sd", "yi"];

  /* Code attendu par le widget Google quand il diffère du code BCP-47 */
  var GOOGLE_CODE = { he: "iw" };

  function isKnown(code) { return CODES.indexOf(code) >= 0; }
  function isRTL(code) { return RTL.indexOf(code) >= 0; }
  function googleCode(code) { return GOOGLE_CODE[code] || code; }
  function normalize(code) { return isKnown(code) ? code : SOURCE_LANG; }

  var api = {
    STORAGE_KEY: STORAGE_KEY, SOURCE_LANG: SOURCE_LANG,
    PRINCIPALES: PRINCIPALES, MONDE: MONDE, LANGUAGES: LANGUAGES,
    CODES: CODES, RTL: RTL, isKnown: isKnown, isRTL: isRTL,
    googleCode: googleCode, normalize: normalize
  };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  global.BellaLangues = api;
  if (typeof document === "undefined") { return; } /* tests Node */

  /* ---------- navigateur seulement ---------- */
  var applied = SOURCE_LANG;   /* langue réellement affichée */
  var widgetLoading = false;
  var selects = [];

  function saved() {
    try { return normalize(global.localStorage.getItem(STORAGE_KEY) || SOURCE_LANG); }
    catch (e) { return SOURCE_LANG; }
  }
  function persist(code) {
    try { global.localStorage.setItem(STORAGE_KEY, code); } catch (e) {}
  }
  function setCookie(code) {
    var v = code === SOURCE_LANG ? "" : "/fr/" + googleCode(code);
    var exp = code === SOURCE_LANG ? ";expires=Thu, 01 Jan 1970 00:00:00 GMT" : "";
    document.cookie = "googtrans=" + v + ";path=/" + exp;
    if (/bellabay\.ca$/.test(location.hostname)) {
      document.cookie = "googtrans=" + v + ";path=/;domain=.bellabay.ca" + exp;
    }
  }
  function applyDirLang(code) {
    document.documentElement.lang = code === "fr" ? "fr-CA" : code;
    document.documentElement.dir = isRTL(code) ? "rtl" : "ltr";
  }
  function note(code) {
    var el = document.getElementById("bb-langues-note");
    if (!el) return;
    el.textContent = code === SOURCE_LANG
      ? "Français, notre langue d'origine — bienvenue chez Bella Bay !"
      : "Traduction automatique instantanée, avec amour — pour les détails importants, écris-nous. (Google Translate, gratuit)";
  }
  function syncSelects(code) {
    selects.forEach(function (s) { s.value = code; });
  }

  function driveWidget(code, tries) {
    var combo = document.querySelector(".goog-te-combo");
    if (combo) {
      combo.value = googleCode(code);
      combo.dispatchEvent(new Event("change", { bubbles: true }));
      applied = code; applyDirLang(code); note(code);
      return;
    }
    if (tries > 0) { setTimeout(function () { driveWidget(code, tries - 1); }, 250); }
    else { note(code); /* widget injoignable : la page reste en français, sans casse */ }
  }

  function loadWidget(code) {
    if (document.querySelector(".goog-te-combo") || widgetLoading) { driveWidget(code, 40); return; }
    widgetLoading = true;
    var host = document.createElement("div");
    host.id = "bb-google-translate";
    host.className = "notranslate";
    host.setAttribute("translate", "no");
    host.style.cssText = "position:absolute;left:-9999px;top:0;width:1px;height:1px;overflow:hidden";
    document.body.appendChild(host);
    global.__bbGoogleTranslateInit = function () {
      try {
        new global.google.translate.TranslateElement({
          pageLanguage: "fr",
          includedLanguages: CODES.map(googleCode).join(","),
          autoDisplay: false
        }, "bb-google-translate");
      } catch (e) {}
      driveWidget(code, 40);
    };
    var s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=__bbGoogleTranslateInit";
    s.async = true;
    s.onerror = function () { widgetLoading = false; note(code); };
    document.head.appendChild(s);
  }

  /* Une langue à la fois, jamais de mélange :
     - depuis le français : traduction directe, sans rechargement ;
     - changement entre deux langues traduites, ou retour au français :
       on repart proprement de la page française d'origine (rechargement). */
  function choose(code) {
    code = normalize(code);
    persist(code); syncSelects(code); setCookie(code);
    if (code === applied) { applyDirLang(code); note(code); return; }
    if (applied !== SOURCE_LANG) { location.reload(); return; }
    if (code === SOURCE_LANG) { applyDirLang(code); note(code); return; }
    loadWidget(code);
  }
  api.choose = choose;
  api.current = function () { return applied; };

  function buildSelect(labelText) {
    var wrap = document.createElement("div");
    wrap.className = "notranslate";
    wrap.setAttribute("translate", "no");
    wrap.dir = "ltr";
    var label = document.createElement("label");
    label.textContent = labelText;
    var select = document.createElement("select");
    select.setAttribute("aria-label", "Choisir la langue de la page — Choose your language");
    label.htmlFor = select.id = "bb-langues-" + Math.random().toString(36).slice(2, 8);
    function group(titre, list) {
      var g = document.createElement("optgroup"); g.label = titre;
      list.forEach(function (l) {
        var o = document.createElement("option");
        o.value = l[0]; o.lang = l[0];
        o.textContent = l[1] + (l[2] && l[2] !== l[1] ? " — " + l[2] : "");
        g.appendChild(o);
      });
      select.appendChild(g);
    }
    group("🌍 Bienvenue — principales", PRINCIPALES);
    group("Toutes les langues du monde (" + MONDE.length + " de plus)", MONDE);
    select.addEventListener("change", function () { choose(select.value); });
    wrap.appendChild(label); wrap.appendChild(select);
    selects.push(select);
    return wrap;
  }

  function init() {
    if (document.getElementById("bb-langues-bar")) return;
    var style = document.createElement("style");
    style.textContent =
      "#bb-langues-bar{position:fixed;inset-inline-end:12px;bottom:12px;z-index:99999;width:min(76vw,260px);" +
      "background:#14101c;color:#fff;border:2px solid #ffd166;border-radius:16px;" +
      "padding:10px 12px;max-width:min(92vw,340px);box-shadow:0 8px 28px rgba(0,0,0,.45);" +
      "font-family:system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif}" +
      "#bb-langues-bar label{display:block;font-weight:800;font-size:.95rem;margin-bottom:6px}" +
      "#bb-langues-bar select,#bb-langues-inline select{width:100%;min-height:48px;padding:10px;" +
      "border-radius:10px;border:2px solid #ffd166;background:#fff;color:#111;font-size:1rem}" +
      "#bb-langues-bar select:focus-visible,#bb-langues-inline select:focus-visible" +
      "{outline:3px solid #ff5d8f;outline-offset:2px}" +
      "#bb-langues-note{margin:8px 2px 0;font-size:.8rem;line-height:1.35;color:#ffe9a8}" +
      ".goog-te-banner-frame{display:none!important}body{top:0!important}" +
      "#bb-langues-close{position:absolute;top:6px;inset-inline-end:8px;width:40px;height:40px;border:0;border-radius:50%;background:transparent;color:#fff;font-size:20px;cursor:pointer}" +
      "@media(max-width:480px){#bb-langues-bar{inset-inline-end:8px;bottom:8px;max-width:260px}}";
    document.head.appendChild(style);

    var bar = document.createElement("div");
    bar.id = "bb-langues-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Langue de la page");
    var close=document.createElement("button");close.id="bb-langues-close";close.type="button";
    close.setAttribute("aria-label","Fermer le choix de langue");close.textContent="✕";
    close.addEventListener("click",function(){bar.remove();try{sessionStorage.setItem("bb-langues-ferme","1")}catch(e){}});
    if(!(function(){try{return sessionStorage.getItem("bb-langues-ferme")==="1"}catch(e){return false}})()){
      bar.appendChild(close);bar.appendChild(buildSelect("🌍 Bienvenue — choisis ta langue"));
    var p = document.createElement("p");
    p.id = "bb-langues-note"; p.setAttribute("role", "status"); p.setAttribute("aria-live", "polite");
    p.className = "notranslate"; p.setAttribute("translate", "no");
    bar.appendChild(p);
    document.body.appendChild(bar);
    }

    var inline = document.getElementById("bb-langues-inline");
    if (inline) { inline.appendChild(buildSelect("🌍 Bienvenue — choisis ta langue")); }

    var code = saved();
    syncSelects(code); note(code);
    if (code !== SOURCE_LANG) { /* réapplication du choix déjà fait */
      setCookie(code); loadWidget(code);
    } else { applyDirLang(SOURCE_LANG); }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }
})(typeof window !== "undefined" ? window : this);

;
/* 2026-12-19 : nouvel accueil éditorial rose poudré, chargé seulement sur l’accueil. */
(function(){if(window.__bbAccueil2026)return;var p=window.location.pathname;if(p!=='/'&&p!=='/index.html')return;window.__bbAccueil2026=true;var s=document.createElement('script');s.src='accueil-2026.js?v=20261219b';s.defer=true;document.head.appendChild(s);})();
