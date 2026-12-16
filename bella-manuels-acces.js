/* ============================================================================
   bella-manuels-acces.js — Porte douce vers les manuels PDF (statique, 0 $)
   Bella Bay · 2026-12-16

   CE QUE C'EST : une porte d'accueil polie. Elle reconnaît une acheteuse
   dont la commande est dans son navigateur (bbOrdersV1) et lui montre ses
   PDF tout de suite; sinon elle demande un code élève, comparé par empreinte
   SHA-256 (le code en clair n'est jamais dans la page).

   CE QUE CE N'EST PAS — limite dite clairement : ce n'est PAS un cadenas.
   Les PDF restent à des adresses publiques (manuels/…) : quelqu'un qui
   connaît ou devine l'adresse directe peut les ouvrir sans code, et le code
   de cette page est lisible par tous. Renommer les fichiers avec des noms
   non devinables ne change pas ça dès qu'un lien circule.
   Le vrai cadenas, gratuit, est le Worker + R2 décrit dans PLAN-PDF.md.
   En attendant, cette porte évite les clics accidentels et les partages
   faciles, sans jamais bloquer une vraie acheteuse.

   RÈGLE D'OR : ne jamais retirer les liens actuels des acheteuses avant que
   la solution de remplacement soit prouvée par un test réel (PLAN-PDF.md).

   BRANCHEMENT : <div id="bbManuelsAcces"></div> + ce script.
   Codes élèves : remplir CODES_SHA256 avec des empreintes seulement
   (jamais les codes en clair). Générer une empreinte :
     printf %s "CODE-ELEVE" | shasum -a 256
   ============================================================================ */
(function (global) {
  'use strict';

  /* Empreintes SHA-256 des codes élèves actifs (à remplir par Bella/coordinateur).
     Vide pour l'instant : la reconnaissance par commande locale et l'aide
     WhatsApp fonctionnent sans aucun code. */
  var CODES_SHA256 = [
    /* 'empreinte-hex-64-caracteres' */
  ];

  var MANUELS = [
    { id: 'manuel-1-coiffure', titre: 'Manuel 1 — Coiffure',
      fr: 'manuels/manuel-1-coiffure-fr.pdf', en: 'manuels/manuel-1-coiffure-en.pdf', it: 'manuels/manuel-1-coiffure-it.pdf' },
    { id: 'manuel-2-esthetique', titre: 'Manuel 2 — Esthétique',
      fr: 'manuels/manuel-2-esthetique-fr.pdf', en: 'manuels/manuel-2-esthetique-en.pdf', it: 'manuels/manuel-2-esthetique-it.pdf' },
    { id: 'manuel-3-cosmetologie-vente-gestion', titre: 'Manuel 3 — Cosmétologie, vente et gestion',
      fr: 'manuels/manuel-3-cosmetologie-vente-gestion-fr.pdf',
      en: 'manuels/manuel-3-cosmetologie-vente-gestion-en.pdf',
      it: 'manuels/manuel-3-cosmetologie-vente-gestion-it.pdf' }
  ];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function commandesLocales() {
    try {
      var arr = JSON.parse(localStorage.getItem('bbOrdersV1') || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  /* Une acheteuse reconnue sur cet appareil voit ses manuels sans code. */
  function manuelsAchetes() {
    var ids = {};
    commandesLocales().forEach(function (o) {
      (o.articles || []).forEach(function (a) { if (a.digital) ids[a.id] = true; });
    });
    return MANUELS.filter(function (m) { return ids[m.id]; });
  }
  async function sha256Hex(texte) {
    var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texte));
    return Array.from(new Uint8Array(buf))
      .map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }
  function liensHtml(liste) {
    return liste.map(function (m) {
      return '<div style="background:#fff;border:1px solid #ead9c2;border-radius:12px;padding:14px 16px;margin:10px 0">'
        + '<strong>' + esc(m.titre) + '</strong><br>'
        + ['fr', 'en', 'it'].map(function (langue) {
          return '<a href="' + esc(m[langue]) + '" target="_blank" rel="noopener" '
            + 'style="display:inline-block;margin:8px 8px 0 0;padding:9px 16px;border-radius:999px;'
            + 'background:#241a1f;color:#f5d98b;text-decoration:none;font-weight:700;font-size:14px">'
            + '📚 PDF ' + langue.toUpperCase() + '</a>';
        }).join('')
        + '</div>';
    }).join('');
  }

  function afficher(conteneur) {
    conteneur = conteneur || document.getElementById('bbManuelsAcces');
    if (!conteneur) return;
    var achetes = manuelsAchetes();
    var base = 'font-family:Montserrat,system-ui,sans-serif;color:#5b2333;max-width:640px;margin:18px auto;'
      + 'background:linear-gradient(160deg,#fff5f8,#fffaf0);border:1.5px solid #c9a45c;border-radius:20px;padding:24px 20px';
    if (achetes.length) {
      conteneur.innerHTML = '<div style="' + base + '">'
        + '<h2 style="font-family:\'Cormorant Garamond\',serif;margin:0 0 6px;color:#292126">Tes manuels sont prêts 💗</h2>'
        + '<p style="font-size:14px;line-height:1.65;margin:0 0 6px">On a reconnu ton achat sur cet appareil. '
        + 'Bonne lecture, et belle réussite dans ta formation !</p>'
        + liensHtml(achetes) + '</div>';
      return;
    }
    conteneur.innerHTML = '<div style="' + base + '">'
      + '<h2 style="font-family:\'Cormorant Garamond\',serif;margin:0 0 6px;color:#292126">Accès à tes manuels</h2>'
      + '<p style="font-size:14px;line-height:1.65;margin:0 0 12px">Entre ton code élève pour ouvrir tes manuels. '
      + 'Tu viens d’acheter sur cet appareil ? Retrouve aussi tes liens dans '
      + '<a href="mes-commandes.html" style="color:#d63384;font-weight:600">Mes commandes</a>.</p>'
      + '<label style="font-size:13px;font-weight:700">Code élève<br>'
      + '<input data-bb-code type="text" autocomplete="off" placeholder="Ex. BB-XXXX-XXXX" '
      + 'style="width:100%;box-sizing:border-box;padding:13px 14px;border:1.5px solid #e7c9d4;border-radius:12px;'
      + 'font-size:16px;margin:6px 0 10px;font-family:inherit"></label>'
      + '<button type="button" data-bb-ouvrir style="width:100%;padding:15px;border:0;border-radius:999px;'
      + 'background:#d63384;color:#fff;font-weight:800;font-size:16px;cursor:pointer;font-family:inherit">'
      + 'Ouvrir mes manuels</button>'
      + '<div data-bb-resultat aria-live="polite"></div>'
      + '<p style="font-size:13px;line-height:1.65;color:#766d70;margin:14px 0 0">Pas de code, ou code perdu ? '
      + 'Écris-nous sur <a href="https://wa.me/15145822856" target="_blank" rel="noopener" '
      + 'style="color:#d63384;font-weight:600">WhatsApp 514-582-2856</a> avec ton reçu PayPal, '
      + 'on te redonne accès avec plaisir. 💗</p></div>';
    var bouton = conteneur.querySelector('[data-bb-ouvrir]');
    var champ = conteneur.querySelector('[data-bb-code]');
    var resultat = conteneur.querySelector('[data-bb-resultat]');
    bouton.addEventListener('click', async function () {
      var code = String(champ.value || '').trim().toUpperCase();
      if (!code) { resultat.innerHTML = '<p style="font-size:14px">Entre ton code élève pour continuer.</p>'; return; }
      var empreinte = await sha256Hex(code);
      if (CODES_SHA256.indexOf(empreinte) !== -1) {
        resultat.innerHTML = '<p style="font-size:14px;margin:14px 0 0"><strong>Bienvenue ! Voici tes manuels 💗</strong></p>'
          + liensHtml(MANUELS);
      } else {
        resultat.innerHTML = '<p style="font-size:14px;margin:14px 0 0">Ce code ne semble pas actif. '
          + 'Vérifie l’orthographe, ou écris-nous sur WhatsApp avec ton reçu PayPal — on t’aide tout de suite.</p>';
      }
    });
  }

  global.bbAfficherAccesManuels = afficher;
  if (document.getElementById && document.getElementById('bbManuelsAcces')) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { afficher(); });
    } else { afficher(); }
  }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
