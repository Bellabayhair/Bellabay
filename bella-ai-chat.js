/* Bella AI clavardage 24 h — bellabay.ca, Québec, Canada. Réponses vérifiées locales, escalade humaine par courriel.
   Correctif 2026-12-29 (déployé 2026-12-29) : les marqueurs
   {{p:slug}} présents dans 216 réponses KB sont rendus en lien boutique au lieu du code brut. */
(function () {
  "use strict";
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function chercher(question, langue) {
    var mots = norm(question).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 2; });
    var meilleur = null, scoreMax = 0;
    (window.BB_AI_KB || []).forEach(function (e) {
      var score = 0;
      (e.k || []).forEach(function (k) {
        var nk = norm(k);
        mots.forEach(function (w) { if (nk === w) score += 3; else if (nk.indexOf(w) >= 0 || w.indexOf(nk) >= 0) score += 1; });
      });
      if (score >= scoreMax && score > 0) { scoreMax = score; meilleur = e; }
    });
    if (!meilleur || scoreMax < 2) return null;
    return meilleur.a[langue] || meilleur.a.fr;
  }
  function init() {
    var panel = document.getElementById("bellaai");
    if (!panel || panel.dataset.bbChat) return;
    panel.dataset.bbChat = "1";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Bella AI clavardage 24 h");
    panel.style.cssText = "display:none;position:fixed;left:12px;right:12px;bottom:84px;z-index:9999;max-width:520px;margin:0 auto;background:#16070f;border:2px solid #d4af37;color:#fff;padding:16px;box-shadow:0 18px 50px rgba(0,0,0,.55);font-family:Georgia,serif";
    panel.innerHTML =
      '<button type="button" id="bbAiClose" aria-label="Fermer" style="float:right;background:none;border:1px solid #d4af37;color:#fff;padding:6px 12px;cursor:pointer">X</button>' +
      '<b style="color:#f6d7a7;letter-spacing:.08em">✦ BELLA AI — 24 H</b>' +
      '<p style="margin:8px 0;color:#f9e8ef">Bonjour, je suis Bella AI, ta conseillère Bella Bay. Écris ta question, je réponds tout de suite.</p>' +
      '<div id="bbAiMsgs" aria-live="polite" style="max-height:42vh;overflow:auto;background:#fff8fb;color:#2b1020;padding:10px;margin:10px 0"></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">' +
      ["Bonjour", "Academy prix", "Paiement", "Parler à un humain"].map(function (q) {
        return '<button type="button" class="bbAiQuick" data-q="' + q + '" style="background:#3a1024;color:#f6d7a7;border:1px solid #d4af37;padding:8px 10px;cursor:pointer">' + q + "</button>";
      }).join("") + "</div>" +
      '<form id="bbAiForm" style="display:flex;gap:8px"><input id="bbAiInput" autocomplete="off" placeholder="Écris ici… ex. Academy prix" aria-label="Ta question à Bella AI" style="flex:1;min-width:0;padding:12px;border:1px solid #d4af37;font-size:16px">' +
      '<button type="submit" style="background:#d4af37;color:#16070f;border:0;padding:12px 16px;font-weight:bold;cursor:pointer">Envoyer</button></form>' +
      '<p style="font-size:13px;color:#f6d7a7;margin:10px 0 0">Humain : bellabay.coiffure@gmail.com · Québec, Canada</p>';
    var msgs = panel.querySelector("#bbAiMsgs");
    function add(qui, texte) {
      var d = document.createElement("div");
      d.style.cssText = qui === "moi" ? "text-align:right;margin:8px 0" : "margin:8px 0";
      var b = document.createElement("span");
      b.style.cssText = qui === "moi" ? "display:inline-block;background:#7a1f4d;color:#fff;padding:9px 11px;max-width:88%" : "display:inline-block;background:#fff;border:1px solid #e8c9d8;padding:9px 11px;max-width:88%";
      if (qui === "moi") { b.textContent = texte; }
      else {
        var echappe = String(texte).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        b.innerHTML = echappe.replace(/\{\{p:[^}]+\}\}/g,
          '<a href="/centre-achat.html#boutique" style="color:#7a1f4d;font-weight:bold">voir dans la boutique Bella Bay</a>');
      }
      d.appendChild(b); msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
    }
    add("bella", "Bonjour et bienvenue chez Bella Bay ! Je réponds 24 h sur 24. Produits, Academy, prix, paiement ou livraison : dis-moi ce que tu cherches.");
    function ask(q) {
      q = String(q || "").trim(); if (!q) return;
      add("moi", q);
      var langue = /\b(hello|hi|payment|human|price|academy price)\b/i.test(q) && !/\b(bonjour|prix|paiement|humain)\b/i.test(q) ? "en" : "fr";
      var r = chercher(q, langue);
      if (!r) r = langue === "en" ? "I don't have a verified answer for that yet. Try: Academy price, payment, delivery, extensions — or write to bellabay.coiffure@gmail.com." : "Je n'ai pas encore de réponse vérifiée pour cela. Essaie : Academy prix, paiement, livraison, extensions — ou écris à bellabay.coiffure@gmail.com.";
      add("bella", r);
    }
    panel.querySelector("#bbAiForm").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var input = panel.querySelector("#bbAiInput");
      ask(input.value); input.value = ""; input.focus();
    });
    panel.querySelectorAll(".bbAiQuick").forEach(function (btn) {
      btn.addEventListener("click", function () { ask(btn.dataset.q); });
    });
    panel.querySelector("#bbAiClose").addEventListener("click", function () { panel.style.display = "none"; });
    document.querySelectorAll("button").forEach(function (btn) {
      if (/BELLA AI/.test(btn.textContent || "")) {
        btn.addEventListener("click", function () {
          setTimeout(function () { var i = panel.querySelector("#bbAiInput"); if (i) i.focus(); }, 50);
        });
      }
    });
  }
  function loadKb() {
    if (window.BB_AI_KB) { init(); return; }
    var s = document.createElement("script");
    s.src = "bella-ia-kb.js";
    s.onload = init;
    s.onerror = init;
    document.head.appendChild(s);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", loadKb); else loadKb();
})();
