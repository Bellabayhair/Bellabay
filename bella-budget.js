/* ============================================================================
   BELLA IA — OPTION BUDGET (ajout demandé par Bella, 27 nov. 2026)
   ----------------------------------------------------------------------------
   Module ADDITIF : ne modifie ni ne remplace aucune fonction existante.
   Il enveloppe bbAiAnswer (même technique que les blocs v2/v3 du site) :
   - si le message de la cliente exprime un budget (ex. « budget de 30 $ »,
     « j'ai 20 dollars », « 50 $ »), Bella IA répond avec les articles RÉELS
     du catalogue bbProducts qui respectent ce budget, du MOINS CHER au plus
     cher (présentation validée par Bella : on commence avec l'article le
     moins cher, puis les prix moyens, puis les prix élevés, 100 $ et plus) ;
   - sinon, la réponse d'origine est appelée sans aucun changement.
   Un bouton « 💰 Mon budget » est ajouté à la rangée de suggestions du
   clavardage ; il ouvre le menu des paliers : 25 $, 50 $, 75 $,
   100 $ et plus. Tous les prix viennent du catalogue en ligne au moment de
   la réponse : rien n'est inventé, et un palier vide est dit honnêtement
   (avec les articles les plus proches du budget, clairement présentés
   comme tels). 100 % navigateur, 0 $, aucune donnée envoyée.
   Phase 1 (7 déc. 2026) — Optimisation Bella IA :
   - étape budget : à la première demande produit de la session, sans
     budget connu, Bella demande le budget avec des pastilles cliquables
     (25 $ / 50 $ / 75 $ / 100 $ et plus / Sans limite) ; le choix
     alimente bbV3Ctx.budgetMax, jamais dépassé ensuite, puis la question
     d'origine est relancée ;
   - étape paiement : après une recommandation, si le panier n'est pas
     vide, Bella affiche le récapitulatif (lignes + sous-total + total
     avec BELLA calculé, jamais tapé en dur, aucune TPS/TVQ facturée)
     et propose le paiement via bbAiCheckout() existant — sans jamais
     ajouter un produit au panier à la place de la cliente.
   ========================================================================== */
(function () {
    'use strict';

    var PALIERS = [25, 50, 75]; /* le palier « 100 $ et plus » est à part */
    var NB_CARTES = 8;

    function lang() { return (typeof bbLang === 'string' && bbLang === 'en') ? 'en' : 'fr'; }
    function esc(s) {
        if (typeof bbEscapeHtml === 'function') return bbEscapeHtml(s);
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function money(n) {
        if (typeof bbMoney === 'function') return bbMoney(n);
        return Number(n).toFixed(2).replace('.', ',') + ' $';
    }
    function produits() {
        try { return (typeof bbProducts !== 'undefined' && bbProducts.length) ? bbProducts : []; }
        catch (e) { return []; }
    }
    function prix(p) { return (typeof p.priceCAD === 'number') ? p.priceCAD : null; }

    var TXT = {
        fr: {
            chip: '💰 Mon budget',
            intro1: 'Avec plaisir 💰 Voici nos prix, du plus petit au plus grand : nos articles commencent à ',
            intro2: ' (baume à lèvres, pinces, petits soins…), beaucoup de choix dans les prix moyens entre 25 $ et 75 $, et nos pièces haut de gamme — perruques et extensions — à 100 $ et plus.',
            intro3: 'Dis-moi ton budget, je te sors ce qui rentre dedans :',
            etPlus: '100 $ et plus',
            pourBudget: 'Pour un budget de ',
            articlesOuMoins: ' article(s) à ce prix ou moins au catalogue — du moins cher au plus cher :',
            etAutres: '…et ',
            autres: ' autres. Précise une catégorie (cheveux, maquillage, cils, ongles…) ou tape un autre budget pour affiner.',
            piecesPlus: 'Nos pièces à 100 $ et plus — ',
            piecesPlus2: ' article(s) au catalogue, de la moins chère à la plus élevée :',
            aucun: 'Pour le moment, aucun article à ',
            aucun2: ' ou moins au catalogue — nos plus petits prix commencent à ',
            aucun3: '. Voici les articles les plus proches de ton budget :',
            tapeAutre: 'Tape un autre budget (ex. 25 $) ou choisis un palier ci-dessus quand tu veux.',
            budgetQ: 'Dernière question, promis : ton budget, c’est combien ? Je ne te montrerai que ce qui rentre dedans — jamais au-dessus.',
            tier100: '100 $ et plus',
            tierNoLimit: 'Sans limite',
            confirmBudget: 'Parfait, on reste à {N} ou moins. Je cherche… 💗',
            confirm100: 'Parfait, on regarde les belles pièces, sans plafond strict. Je cherche… 💗',
            confirmNoLimit: 'D’accord, pas de budget imposé. Je te montre du moins cher au plus cher, et tu t’arrêtes quand tu veux. 💗',
            recapTitle: 'Parfait, récapitulons ensemble avant de payer. 💗',
            recapTitleSoft: 'Ton panier pour le moment — tu paies quand tu veux. 💗',
            recapSub: 'Sous-total :',
            recapBellaOn: 'Rabais BELLA −10 % (produits physiques) :',
            recapBella: 'Avec le code BELLA (−10 % produits physiques) :',
            recapTotal: 'Total à payer :',
            recapNoTax: 'Prix en $ CAD — aucune TPS/TVQ facturée (petit fournisseur).',
            recapPay: '💳 Payer',
            recapCart: 'Voir mon panier'
        },
        en: {
            chip: '💰 My budget',
            intro1: 'With pleasure 💰 Here are our prices, from lowest to highest: our items start at ',
            intro2: ' (lip balm, tweezers, little treats…), lots of choice in the mid range between $25 and $75, and our premium pieces — wigs and extensions — at $100 and more.',
            intro3: 'Tell me your budget and I will pull out what fits:',
            etPlus: '$100 and more',
            pourBudget: 'For a budget of ',
            articlesOuMoins: ' item(s) at this price or less in the catalogue — from cheapest to most expensive:',
            etAutres: '…and ',
            autres: ' more. Name a category (hair, makeup, lashes, nails…) or type another budget to narrow it down.',
            piecesPlus: 'Our pieces at $100 and more — ',
            piecesPlus2: ' item(s) in the catalogue, from the least expensive to the highest:',
            aucun: 'Right now, no item at ',
            aucun2: ' or less in the catalogue — our lowest prices start at ',
            aucun3: '. Here are the items closest to your budget:',
            tapeAutre: 'Type another budget (e.g. $25) or pick a tier above whenever you like.',
            budgetQ: 'One last question, I promise: what is your budget? I will only show you what fits inside it — never above.',
            tier100: '$100 and more',
            tierNoLimit: 'No limit',
            confirmBudget: 'Perfect, we will stay at {N} or less. Let me look… 💗',
            confirm100: 'Perfect, let us look at the beautiful pieces, with no strict ceiling. Let me look… 💗',
            confirmNoLimit: 'All right, no set budget. I will show you from cheapest to most expensive, and you stop whenever you like. 💗',
            recapTitle: 'Perfect, let us recap together before you pay. 💗',
            recapTitleSoft: 'Your cart so far — you pay whenever you like. 💗',
            recapSub: 'Subtotal:',
            recapBellaOn: 'BELLA −10% (physical products):',
            recapBella: 'With the BELLA code (−10% physical products):',
            recapTotal: 'Total to pay:',
            recapNoTax: 'Prices in CAD — no GST/QST charged (small supplier).',
            recapPay: '💳 Pay',
            recapCart: 'View my cart'
        }
    };
    function t(k) { var L = TXT[lang()] || TXT.fr; return L[k] || TXT.fr[k] || k; }

    function cartesHtml(liste) {
        if (typeof bbAiCardHtml === 'function') return liste.map(function (p) { return bbAiCardHtml(p); }).join('');
        return liste.map(function (p) {
            return '<div class="bb-ai-card"><div style="flex:1;min-width:0;"><b>' + esc(p.title || '') + '</b><span>' + money(prix(p)) + '</span></div></div>';
        }).join('');
    }

    /* Affiche les articles pour un plafond donné (tri croissant, le moins cher d'abord). */
    function afficherPlafond(plafond) {
        var tous = produits().filter(function (p) { return prix(p) != null; });
        if (!tous.length || typeof bbAiAddMsg !== 'function') return;
        var tries = tous.slice().sort(function (a, b) { return prix(a) - prix(b); });
        var dedans = tries.filter(function (p) { return prix(p) <= plafond; });
        if (!dedans.length) {
            var proches = tries.slice(0, 4);
            bbAiAddMsg('ai', esc(t('aucun')) + '<b>' + money(plafond) + '</b>' + esc(t('aucun2')) + '<b>' + money(prix(tries[0])) + '</b>' + esc(t('aucun3')) + cartesHtml(proches));
            return;
        }
        var html = esc(t('pourBudget')) + '<b>' + money(plafond) + '</b> — <b>' + dedans.length + '</b>' + esc(t('articlesOuMoins')) + cartesHtml(dedans.slice(0, NB_CARTES));
        if (dedans.length > NB_CARTES) html += '<br>' + esc(t('etAutres')) + '<b>' + (dedans.length - NB_CARTES) + '</b>' + esc(t('autres'));
        bbAiAddMsg('ai', html);
    }

    /* Affiche les pièces à 100 $ et plus (tri croissant). */
    function afficherPremium() {
        var tous = produits().filter(function (p) { return prix(p) != null && prix(p) >= 100; });
        if (!tous.length || typeof bbAiAddMsg !== 'function') return;
        var tries = tous.slice().sort(function (a, b) { return prix(a) - prix(b); });
        var html = esc(t('piecesPlus')) + '<b>' + tries.length + '</b>' + esc(t('piecesPlus2')) + cartesHtml(tries.slice(0, NB_CARTES));
        if (tries.length > NB_CARTES) html += '<br>' + esc(t('etAutres')) + '<b>' + (tries.length - NB_CARTES) + '</b>' + esc(t('autres'));
        bbAiAddMsg('ai', html);
    }

    /* Fonctions globales appelées par les boutons des messages (style du site). */
    window.bbBudgetTier = function (n) {
        if (n === 100) { afficherPremium(); return; }
        afficherPlafond(n);
    };
    window.bbBudgetOpen = function () {
        var tous = produits().filter(function (p) { return prix(p) != null; });
        if (!tous.length || typeof bbAiAddMsg !== 'function') return;
        var min = Math.min.apply(null, tous.map(prix));
        var btns = PALIERS.map(function (n) {
            return '<button type="button" onclick="bbBudgetTier(' + n + ')" style="margin:4px 4px 0 0;padding:7px 13px;border-radius:999px;border:1px solid #b76e79;background:#fff;color:#8a2a5c;font-weight:700;cursor:pointer;">' + money(n) + '</button>';
        }).join('');
        btns += '<button type="button" onclick="bbBudgetTier(100)" style="margin:4px 4px 0 0;padding:7px 13px;border-radius:999px;border:1px solid #b76e79;background:#8a2a5c;color:#fff;font-weight:700;cursor:pointer;">' + esc(t('etPlus')) + '</button>';
        bbAiAddMsg('ai', esc(t('intro1')) + '<b>' + money(min) + '</b>' + esc(t('intro2')) + '<br>' + esc(t('intro3')) + '<br>' + btns);
    };

    /* --- Détection d'un budget dans le texte libre de la cliente ---
       Lot 2 (P0-1) : on n'intercepte que les messages qui sont UNIQUEMENT
       un budget. Un prix mentionné dans une question produit (« le mascara
       à 19 $ », « rouge à lèvres moins de 25 $ ») n'est plus un budget :
       il est laissé à la recherche v3, qui sait cibler le produit ET le
       plafond. Règles : exiger « $ » ou le mot « budget » (ou une formule
       « moins de / max / je dispose de » SEULE) ; ne jamais capter un
       nombre après une virgule (19,99 $ -> 19,99, pas 99) ni après
       « j'ai … ans » (les deux apostrophes ' et ’ sont normalisées). */
    function detecterBudget(q) {
        if (!q) return null;
        var s = ' ' + String(q).toLowerCase().replace(/[\u2019\u2018`\u00b4]/g, "'").replace(/\s+/g, ' ') + ' ';
        /* Ne pas intercepter la puce existante « Moins de 25 $ » (réponse v3 déjà en place). */
        try {
            var cheap = (typeof bbT === 'function') ? String(bbT('ai.cheap')).toLowerCase() : '';
            if (cheap && s.trim() === cheap.trim()) return null;
        } catch (e) {}
        /* Un âge n'est jamais un budget : on retire « j'ai N ans » avant tout. */
        var sansAge = s.replace(/j'ai\s+\d{1,3}\s*ans?\b/g, ' ');
        if (/\bbudget\b/.test(sansAge) && !/\d/.test(sansAge)) return 'menu';
        /* Montant : premier nombre qui n'est PAS la partie décimale d'un prix
           (jamais un nombre précédé d'une virgule ou d'un point). */
        var m = sansAge.match(/(?:^|[^\d,.])(\d{1,4})(?:[,.](\d{1,2}))?\s*(?:\$|dollars?|bucks?)?/);
        if (!m) return null;
        var val = parseInt(m[1], 10) + (m[2] ? parseInt(m[2], 10) / Math.pow(10, m[2].length) : 0);
        /* Le message doit être UNIQUEMENT un budget : on retire les mots de
           budget, le montant et le symbole $ ; s'il reste un mot (produit,
           catégorie, longueur…), ce n'est pas un budget seul -> on laisse passer. */
        var reste = sansAge
            .replace(/(?:^|[^\d,.])\d{1,4}(?:[,.]\d{1,2})?/g, ' ')
            .replace(/\b(budget|de|mon|ma|mes|un|une|le|la|les|pour|est|moins|max|maximum|environ|autour|sous|pas|plus|et|j|ai|je|dispose|il|me|reste|dollars?|bucks?)\b/g, ' ')
            .replace(/[$\u20ac\u00a3]/g, ' ').replace(/[^a-z\u00e0\u00e2\u00e4\u00e9\u00e8\u00ea\u00eb\u00ee\u00ef\u00f4\u00f6\u00f9\u00fb\u00fc\u00e7 ]/g, ' ').replace(/\s+/g, ' ').trim();
        if (reste) return null;
        if (!(val >= 5 && val <= 999)) return null;
        return val;
    }

    /* --- Phase 1 (7 déc. 2026) — étape 3 (budget) et étape 8 (paiement) ---
       Le budget est demandé, pas deviné : à la première demande produit de
       la session, sans budget connu, Bella pose la question avec des
       pastilles cliquables. Le choix alimente bbV3Ctx.budgetMax (jamais
       dépassé ensuite par la recherche v3), puis la question d'origine
       est relancée. « 100 $ et plus » et « Sans limite » ne posent aucun
       plafond (budgetMax reste à 0 = pas de cap en v3). Après une
       recommandation, si le panier n'est pas vide, un récapitulatif
       (lignes + sous-total + total avec BELLA calculé) propose le
       paiement via bbAiCheckout() existant. Rien n'est ajouté au panier
       à la place de la cliente. */
    var questionBudgetEnAttente = null;
    var budgetEtapeFaite = false;
    var dernierRecapSignature = '';

    function ctxBudget() {
        try { return (typeof window.bbV3Ctx !== 'undefined' && window.bbV3Ctx) ? window.bbV3Ctx : null; }
        catch (e) { return null; }
    }
    function nbCartesChat() {
        try {
            var box = document.getElementById('bbAiMsgs');
            return box ? box.querySelectorAll('.bb-ai-card').length : 0;
        } catch (e) { return 0; }
    }
    function signaturePanier() {
        try {
            if (typeof bbCart === 'undefined' || !bbCart || !bbCart.length) return '';
            var promo = (typeof bbPromo !== 'undefined' && bbPromo) ? String(bbPromo) : '';
            return bbCart.map(function (l) { return l.id + 'x' + l.qty; }).join(',') + '|' + promo;
        } catch (e) { return ''; }
    }

    /* Intentions qui ne sont PAS une demande produit : on ne demande jamais
       le budget pour une salutation, une question de livraison/taxes/
       retours/suivi, un paiement ou une réservation. */
    var BUDGET_EXCLURE = /(bonjour|salut|hello|merci|au revoir|livraison|taxe|tps|tvq|douane|retour|rembours|commande|suivi|payer|paiement|panier|checkout|r[eé]server|rendez-vous|horaire|contact|whatsapp|s[eé]curit[eé]|arnaque|m[eé]t[eé]o|concours|ambassadric|parrainage|enfant|kid|b[eé]b[eé]|acad[eé]m|academy|cours|manuel|formation|dipl[oô]me|\bdep\b|express)/;
    var BUDGET_SIGNAL = /(cheveux|extension|perruque|shampooing|shampoing|maquillage|visage|cr[eè]me|s[eé]rum|masque|rouge|gloss|mascara|cil|ongle|bijou|bracelet|collier|bague|boucle|coffret|cadeau|soin|luxe|bounce|karit[eé]|press-on|vernis|ciseaux|coloration|couleur|balayage|m[eè]che|lissage|botox|coupe|brushing|lash|glow)/;

    /* Demande le budget (pastilles cliquables) si les conditions sont
       réunies. Retourne true quand la question a été posée (l'appelant
       doit alors s'arrêter : la question d'origine sera relancée au
       choix de la pastille). Une seule fois par session, jamais bloquant :
       si la cliente tape autre chose, le flux normal reprend. */
    function demanderBudget(q) {
        if (budgetEtapeFaite) return false;
        if (typeof bbAiAddMsg !== 'function' || !q) return false;
        var s = String(q).toLowerCase();
        if (BUDGET_EXCLURE.test(s)) return false;
        /* Budget déjà exprimé dans le message : la recherche v3 s'en charge. */
        if (/\d+\s*\$|\bbudget\b|moins de|pas cher|dollars?/.test(s)) return false;
        var ctx = ctxBudget();
        if (ctx && ctx.budgetMax) return false;
        if (ctx && ctx.lastList && ctx.lastList.length) return false;
        /* Budget déjà suivi par le mode Shopper : ne pas redemander. */
        try { if (typeof bbAiModeBudget !== 'undefined' && bbAiModeBudget > 0) return false; } catch (e) {}
        if (!BUDGET_SIGNAL.test(s)) return false;
        questionBudgetEnAttente = q;
        budgetEtapeFaite = true;
        var styleBtn = 'margin:4px 4px 0 0;padding:7px 13px;border-radius:999px;border:1px solid #b76e79;background:#fff;color:#8a2a5c;font-weight:700;cursor:pointer;';
        var styleBtnPlein = 'margin:4px 4px 0 0;padding:7px 13px;border-radius:999px;border:1px solid #b76e79;background:#8a2a5c;color:#fff;font-weight:700;cursor:pointer;';
        var btns = [25, 50, 75].map(function (n) {
            return '<button type="button" onclick="bbBudgetChoisir(' + n + ')" style="' + styleBtn + '">' + money(n) + '</button>';
        }).join('');
        btns += '<button type="button" onclick="bbBudgetChoisir(100)" style="' + styleBtnPlein + '">' + esc(t('tier100')) + '</button>';
        btns += '<button type="button" onclick="bbBudgetChoisir(0)" style="' + styleBtn + '">' + esc(t('tierNoLimit')) + '</button>';
        bbAiAddMsg('ai', esc(t('budgetQ')) + '<br>' + btns);
        return true;
    }

    /* Pastille de budget cliquée : mémorise le plafond dans le contexte
       v3, confirme, puis relance la question d'origine de la cliente. */
    window.bbBudgetChoisir = function (n) {
        var q = questionBudgetEnAttente;
        questionBudgetEnAttente = null;
        try {
            var ctx = ctxBudget();
            if (ctx && (n === 25 || n === 50 || n === 75)) ctx.budgetMax = n;
        } catch (e) {}
        var msg;
        if (n === 25 || n === 50 || n === 75) msg = esc(t('confirmBudget')).replace('{N}', money(n));
        else if (n === 100) msg = esc(t('confirm100'));
        else msg = esc(t('confirmNoLimit'));
        if (typeof bbAiAddMsg === 'function') bbAiAddMsg('ai', msg);
        if (q && typeof window.bbAiAnswer === 'function') {
            try { window.bbAiAnswer(q); } catch (e) {}
        }
    };

    /* Après une recommandation : si le panier n'est pas vide, récapitulatif
       (lignes + sous-total + total avec BELLA calculé, jamais tapé en dur)
       et proposition de paiement via bbAiCheckout() existant. Une seule
       fois par état du panier (signature) : pas de répétition. */
    function recapApresReco(q, avant) {
        var sig = signaturePanier();
        if (!sig || sig === dernierRecapSignature) return;
        if (typeof bbAiAddMsg !== 'function') return;
        var s = String(q || '').toLowerCase();
        /* Un « je veux payer » a déjà ouvert le paiement : ne pas doubler. */
        if (/\b(je veux payer|payer maintenant|passer au paiement|proc[eé]der au paiement|je paie|checkout)\b/.test(s)) return;
        var apres = nbCartesChat();
        var acceptation = /^(je prends|je veux|je le prends|oui|parfait|[cç]a me pla[iî]t|je choisis|allez|ok|d'accord|je le veux)\b/.test(s.trim());
        if (apres <= avant && !acceptation) return;
        var lignes = '', sub = 0, physSub = 0;
        try {
            bbCart.forEach(function (l) {
                var p = (typeof bbFindProduct === 'function') ? bbFindProduct(l.id) : null;
                if (!p) return;
                var titre = (typeof bbTranslateTitle === 'function') ? bbTranslateTitle(p.title, (typeof bbLang === 'string' ? bbLang : 'fr')) : (p.title || l.id);
                var prix = p.priceCAD * l.qty;
                sub += prix;
                if (!p.digital) physSub += prix; /* BELLA : physique seulement, manuels PDF exclus */
                lignes += '<div>' + esc(titre) + (l.qty > 1 ? ' × ' + l.qty : '') + ' — <b>' + money(prix) + '</b></div>';
            });
        } catch (e) { return; }
        if (!lignes) return;
        try { if (typeof cartSubtotal === 'function') sub = cartSubtotal(); } catch (e) {}
        /* Code actif : globale OU localStorage — même lecture que le panier partagé. */
        var bellaOn = (typeof bbPromo !== 'undefined' && bbPromo === 'BELLA');
        if (!bellaOn) { try { bellaOn = (localStorage.getItem('bbPromo') === 'BELLA'); } catch (e) {} }
        var html = esc(acceptation ? t('recapTitle') : t('recapTitleSoft')) + '<br>' + lignes
            + '<div>' + esc(t('recapSub')) + ' <b>' + money(sub) + '</b></div>';
        if (bellaOn) {
            /* Total unique BellaPanier (aligné panier) ; repli : -10 % physique seulement. */
            var disc = Math.round(physSub * 0.10 * 100) / 100, tot = Math.round((sub - disc) * 100) / 100;
            try {
                if (window.BellaPanier && typeof window.BellaPanier.total === 'function') {
                    var bt = window.BellaPanier.total(); disc = bt.rabais; tot = bt.total; sub = bt.sousTotal;
                } else if (typeof cartDiscount === 'function' && typeof cartTotal === 'function') {
                    disc = cartDiscount(); tot = cartTotal();
                }
            } catch (e) { /* repli physique déjà calculé ci-dessus */ }
            html += '<div>' + esc(t('recapBellaOn')) + ' <b>−' + money(disc) + '</b></div>'
                + '<div style="font-size:16px;">' + esc(t('recapTotal')) + ' <b>' + money(tot) + '</b></div>';
        } else {
            /* Aperçu avec BELLA : -10 % sur le physique seulement (PDF exclus). */
            var totBella = Math.round((sub - physSub * 0.10) * 100) / 100;
            html += '<div>' + esc(t('recapBella')) + ' <b>' + money(totBella) + '</b></div>';
        }
        html += '<div style="color:#8a6d75;font-size:12px;">' + esc(t('recapNoTax')) + '</div>'
            + '<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;"><button type="button" onclick="bbAiCheckout()" style="background:#5b2333;color:#f9e8ed;border:0;border-radius:999px;padding:10px 18px;font-weight:700;cursor:pointer;">' + esc(t('recapPay')) + '</button><button type="button" onclick="bbAiOpenCart()" style="background:#fff;border:1px solid #b76e79;color:#8a2a5c;border-radius:999px;padding:10px 18px;font-weight:700;cursor:pointer;">' + esc(t('recapCart')) + '</button></div>';
        bbAiAddMsg('ai', html);
        dernierRecapSignature = sig;
    }

    /* --- Enveloppe sur bbAiAnswer : budget détecté -> réponse budget, sinon réponse d'origine --- */
    function brancher() {
        if (typeof window.bbAiAnswer !== 'function' || window.bbAiAnswer.__budgetBranche) return false;
        var original = window.bbAiAnswer;
        var enveloppe = function (q) {
            var b = detecterBudget(q);
            if (b === 'menu') { window.bbBudgetOpen(); return; }
            if (typeof b === 'number') { afficherPlafond(b); return; }
            /* Phase 1 — étape 3 (budget) : première demande produit de la
               session, sans budget connu -> on demande le budget. */
            if (demanderBudget(q)) return;
            var avant = nbCartesChat();
            var r = original(q);
            /* Phase 1 — étape 8 (paiement) : récapitulatif + paiement
               proposé après une recommandation, panier non vide. */
            try { recapApresReco(q, avant); } catch (e) {}
            return r;
        };
        enveloppe.__budgetBranche = true;
        window.bbAiAnswer = enveloppe;
        return true;
    }

    /* --- Bouton « Mon budget » dans la rangée de suggestions --- */
    function ajouterBouton() {
        var box = document.getElementById('bbAiChips');
        if (!box || !box.children.length) return;
        if (document.getElementById('bbBudgetChip')) return;
        var b = document.createElement('button');
        b.type = 'button';
        b.id = 'bbBudgetChip';
        b.textContent = t('chip');
        b.addEventListener('click', function () { window.bbBudgetOpen(); });
        box.appendChild(b);
    }
    function observerPuces() {
        var box = document.getElementById('bbAiChips');
        if (!box) return false;
        ajouterBouton();
        try {
            new MutationObserver(function () { ajouterBouton(); }).observe(box, { childList: true });
        } catch (e) {}
        return true;
    }

    /* --- Démarrage patient : attendre le panneau et les fonctions du clavardage --- */
    var essais = 0;
    var minuterie = setInterval(function () {
        essais++;
        var okFns = brancher();
        var okObs = observerPuces();
        if ((okFns && okObs) || essais > 40) clearInterval(minuterie);
    }, 300);
})();
