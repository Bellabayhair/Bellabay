/* ============================================================================
   bella-commandes.js — Module de commandes traçables Bella Bay
   ----------------------------------------------------------------------------
   Module autonome (aucune dépendance) pour bellabay.ca (site statique).

   Problèmes corrigés (audit Rapport_Vendabilite_Site.md) :
   A. createOrder n'envoyait à PayPal QUE le montant total : aucun article.
      → bbBuildPayPalPayload() construit des purchase_units COMPLETS (items,
        ventilation des montants) qui retombent au centime près sur le total
        calculé par le site (cartSubtotal / cartDiscount / cartTotal).
   B. Aucun enregistrement de commande n'existait.
      → bbRecordOrder() construit l'enregistrement officiel (client, adresse,
        articles, variantes, montants, statut PayPal, instructions de
        préparation) et le persiste dans localStorage (clé bbOrdersV1) :
        il survit à la fermeture du navigateur sur l'appareil de la cliente.
   C. Aucune confirmation détaillée pour la cliente.
      → bbRenderConfirmation() produit le récapitulatif HTML (échappé).
      LOT 1 (3 déc. 2026) : le titre ne dit plus « commande confirmée » —
      le paiement est « reçu », la commande est confirmée par Bella Bay
      seulement après réception de la preuve de paiement de la cliente.
   D. Aucune transmission structurée de la commande à Bella Bay.
      → bbOrderHandoffLinks() génère des liens WhatsApp et courriel
        PRÉ-REMPLIS avec le détail complet. Le module n'envoie RIEN tout
        seul : la cliente touche le lien. (Site statique = aucun envoi
        automatique possible côté boutique; le reçu PayPal officiel +
        cette transmission en un toucher couvrent le besoin.)
   E. Le panier cadeau personnalisé se perdait au rechargement
      (bbCustomProducts seulement en mémoire).
      → bbSaveCustomProducts() / bbLoadCustomProducts() persistent le
        registre des produits personnalisés dans localStorage
        (clé bbCustomProductsV1).

   TAXES (7 déc. 2026) : Bella Bay est présentement un petit fournisseur
   sans numéros de TPS ni de TVQ — AUCUNE TPS NI TVQ N'EST FACTURÉE pour
   le moment. Les taux sont à 0 ; le champ tax_total de la ventilation
   PayPal porte donc 0 et l'enregistrement détaille TPS et TVQ à 0
   (champs tps / tvq / taxesApplicables). Remettre les taux officiels
   (TPS 5 % + TVQ 9,975 %) seulement quand Bella Bay détiendra des
   numéros de TPS/TVQ, avec l'autorisation de Bella. Frais de livraison facturés au panier : 0 $ (frais et délai de l'article à confirmer par écrit avant l'expédition; aucune gratuité mondiale promise).

   VÉRIFICATION : chaque enregistrement est comparé aux détails réellement
   capturés par PayPal (montant, devise, statut, identifiants) et porte un
   champ « verification » (concordant / écart + détail). La fonction
   bbVerifyOrder() permet de refaire ce contrôle à tout moment.

   PROTECTION DES DONNÉES : le module ne lit ni ne conserve AUCUNE donnée
   bancaire ou de carte — PayPal traite le paiement, le site n'y touche
   jamais. Seuls les champs nécessaires à la préparation et à l'expédition
   sont conservés : nom, courriel, adresse de livraison, articles, montants,
   statut. Rien d'autre n'est extrait de la capture PayPal.

   Branchements dans index.html : voir Journal_Module_Commandes.md.
   ============================================================================ */
(function (global) {
    'use strict';

    var ORDERS_KEY = 'bbOrdersV1';
    var CUSTOM_KEY = 'bbCustomProductsV1';
    var CURRENCY = 'CAD';
    var WHATSAPP_NUMBER = '15145822856';           /* WhatsApp public Bella Bay */
    var ORDER_EMAIL = 'bellabay.coiffure@gmail.com';

    /* ---------- Utilitaires monétaires (entiers en cents = exactitude) ---- */
    function toCents(n) { return Math.round(Number(n) * 100); }
    function fromCents(c) { return c / 100; }
    function fmtPayPal(cents) { return (cents / 100).toFixed(2); }        /* "31.49" */
    function fmtFR(cents) {                                                 /* "31,49 $" */
        return (cents / 100).toFixed(2).replace('.', ',') + ' $';
    }
    function escapeHtml(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function warn(opts, msg) {
        if (opts && typeof opts.onWarning === 'function') { opts.onWarning(msg); }
        if (typeof console !== 'undefined' && console.warn) { console.warn('[bella-commandes] ' + msg); }
    }
    function storage(opts) {
        if (opts && opts.storage) return opts.storage;
        try { return (typeof localStorage !== 'undefined') ? localStorage : null; }
        catch (e) { return null; }
    }

    /* ---------- Résolution des produits ------------------------------------
       Le panier du site est un tableau de {id, qty}. La résolution suit la
       même chaîne que bbFindProduct du site : fonction fournie en option,
       sinon bbFindProduct global, sinon catalogue passé en option.          */
    function resolver(opts) {
        opts = opts || {};
        if (typeof opts.findProduct === 'function') return opts.findProduct;
        if (typeof global.bbFindProduct === 'function') return global.bbFindProduct;
        if (opts.products) {
            var cat = opts.products;
            return function (id) {
                if (Array.isArray(cat)) {
                    for (var i = 0; i < cat.length; i++) { if (cat[i].id === id) return cat[i]; }
                    return null;
                }
                return cat[id] || null;
            };
        }
        return function () { return null; };
    }
    function resolveLines(cart, opts) {
        var find = resolver(opts);
        var lines = [], unresolved = [];
        (cart || []).forEach(function (l) {
            var p = find(l.id);
            if (!p) { unresolved.push(l.id); return; }
            /* Sur demande (contactOnly, ex. BaBylissPRO) : jamais dans un paiement PayPal — exclu silencieusement (panier conservé d'avant le retrait). */
            if (p.contactOnly) { return; }
            lines.push({ id: l.id, qty: Math.max(1, parseInt(l.qty, 10) || 1), product: p });
        });
        return { lines: lines, unresolved: unresolved };
    }

    /* ---------- Totaux : réplique exacte de la logique du site -------------
       Site : cartSubtotal() = Σ priceCAD × qty (flottant)
              cartDiscount() = bbPromo === 'BELLA' ? sous-total PHYSIQUE × 0,10 : 0
              (les lignes numériques digital: true — manuels PDF — sont
              exclues du code BELLA, comme sur le site)
              cartTotal()    = sous-total − rabais (aucune taxe facturée —
                               petit fournisseur, 7 déc. 2026 ; les taux
                               TPS/TVQ sont à 0) ; frais de livraison facturés au panier : 0 $ (à confirmer par article avant expédition).
       On calcule en cents pour la ventilation ; en cas d'écart d'arrondi
       d'un cent sur le flottant du site, c'est la ligne « rabais » qui
       absorbe la différence — la ventilation tombe alors TOUJOURS juste.
       Si opts.expectedTotal (cartTotal() du site) diffère du total calculé,
       on signale l'écart par onWarning, sans forcer la ventilation : le
       montant PayPal doit égaler la somme de sa ventilation.               */
    function computeTotals(lines, opts) {
        opts = opts || {};
        var promo = (opts.promo != null ? opts.promo : (opts.promoCode || '')).toString().toUpperCase() === 'BELLA';
        var itemTotalCents = 0, subtotalFloat = 0;
        lines.forEach(function (l) {
            itemTotalCents += toCents(l.product.priceCAD) * l.qty;
            subtotalFloat += l.product.priceCAD * l.qty;
        });
        var physicalFloat = 0;
        lines.forEach(function (l) { if (!l.product.digital) { physicalFloat += l.product.priceCAD * l.qty; } });
        var discountFloat = promo ? physicalFloat * 0.10 : 0;   /* BELLA : lignes physiques seulement, jamais les manuels PDF */
        var baseCents = toCents(subtotalFloat - discountFloat);  /* base taxable, après rabais */
        var discountCents = 0;
        if (promo && itemTotalCents > 0) {
            discountCents = itemTotalCents - baseCents;         /* réconciliation exacte */
            if (discountCents < 0) {                            /* garde-fou théorique */
                discountCents = Math.round(itemTotalCents * 0.10);
                baseCents = itemTotalCents - discountCents;
            }
        } else {
            baseCents = itemTotalCents;                         /* sans promo : somme exacte en cents */
        }
        /* TAXES — petit fournisseur : aucune TPS ni TVQ facturée pour le moment
           (7 déc. 2026). Taux à 0 ; les remettre aux taux officiels (TPS 5 % sur
           la base après rabais ; TVQ 9,975 % sur le montant incluant la TPS,
           règle Revenu Québec) seulement quand Bella Bay détiendra des numéros
           de TPS/TVQ. Frais de livraison facturés au panier : 0 $ (aucun montant à taxer; à confirmer par article avant expédition). */
        var tpsCents = Math.round(baseCents * 0);
        var tvqCents = Math.round((baseCents + tpsCents) * 0);
        var taxCents = tpsCents + tvqCents;
        var totalCents = baseCents + taxCents;                  /* livraison 0 */
        if (typeof opts.expectedTotal === 'number') {
            var expectedCents = toCents(opts.expectedTotal);
            if (expectedCents !== totalCents) {
                warn(opts, 'Total du panier du site (' + fmtFR(expectedCents) + ' CAD) ≠ total calculé (' + fmtFR(totalCents) + ' CAD) — écart d’arrondi possible.');
            }
        }
        return {
            promo: promo,
            itemTotalCents: itemTotalCents,
            discountCents: discountCents,
            shippingCents: 0,                               /* frais de livraison facturés au panier : 0 $ — à confirmer par article */
            tpsCents: tpsCents,
            tvqCents: tvqCents,
            taxCents: taxCents,
            totalCents: totalCents
        };
    }

    /* ---------- Variante / longueur extraite du titre -----------------------
       Conservateur : n'extrait que ce qui est écrit dans le titre
       (longueur en pouces ou cm, format de lace 13x4 / 5x5…). N'invente rien. */
    function bbExtractVariant(title) {
        var t = String(title || '');
        var parts = [];
        var m = t.match(/(\d{1,2})\s*(pouces|po\b|inches|in\b|")/i);
        if (m) { parts.push('Longueur ' + m[1] + ' po'); }
        else {
            var mc = t.match(/(\d{2,3})\s*cm\b/i);
            if (mc) { parts.push('Longueur ' + mc[1] + ' cm'); }
        }
        var lace = t.match(/\b(13x4|13x6|13x7|4x4|5x5|6x6|7x7|2x6)\b/);
        if (lace) { parts.push('Lace ' + lace[1]); }
        var size = t.match(/Panier cadeau personnalisé[^\n]*—\s*(Petit|Moyen|Grand)/i);
        if (size) { parts.push('Boîte ' + size[1].toLowerCase()); }
        return parts.join(' · ');
    }


    /* ---------- Manuels PDF (Académie) : liens de téléchargement ----------
       Table de correspondance manuel -> liens PDF (FR/EN/IT), mêmes
       fichiers que BB_MANUELS_TOUS dans index.html / academie.html.
       Les 9 nouveaux PDF sont à téléverser dans manuels/ avant la
       publication (à vérifier après téléversement). Les 12 anciens
       fichiers tome-*.pdf restent en ligne pour les acheteurs existants. */
    var BB_MANUELS_PDF = {
        'manuel-1-coiffure': { fr: 'https://bellabay.ca/manuels/manuel-1-coiffure-fr.pdf', en: 'https://bellabay.ca/manuels/manuel-1-coiffure-en.pdf', it: 'https://bellabay.ca/manuels/manuel-1-coiffure-it.pdf' },
        'manuel-2-esthetique': { fr: 'https://bellabay.ca/manuels/manuel-2-esthetique-fr.pdf', en: 'https://bellabay.ca/manuels/manuel-2-esthetique-en.pdf', it: 'https://bellabay.ca/manuels/manuel-2-esthetique-it.pdf' },
        'manuel-3-cosmetologie-vente-gestion': { fr: 'https://bellabay.ca/manuels/manuel-3-cosmetologie-vente-gestion-fr.pdf', en: 'https://bellabay.ca/manuels/manuel-3-cosmetologie-vente-gestion-en.pdf', it: 'https://bellabay.ca/manuels/manuel-3-cosmetologie-vente-gestion-it.pdf' },
        'bb158-tableau-decoratif': { fr: 'https://bellabay.ca/numerique/bb158-tableau-decoratif-6fc3ef.pdf' },
        'bb159-affiche-murale': { fr: 'https://bellabay.ca/numerique/bb159-affiche-murale-a26a41.pdf' },
        'bb206-livre-bebe': { fr: 'https://bellabay.ca/numerique/bb206-livre-bebe-ccf0eb.pdf' },
        'bb207-livre-histoires': { fr: 'https://bellabay.ca/numerique/bb207-livre-histoires-b6db6c.pdf' },
        'bb208-livre-coloriage': { fr: 'https://bellabay.ca/numerique/bb208-livre-coloriage-77d49e.pdf' },
        'bb209-cahier-activites': { fr: 'https://bellabay.ca/numerique/bb209-cahier-activites-7dc5ee.pdf' },
        'bb210-livre-comptines': { fr: 'https://bellabay.ca/numerique/bb210-livre-comptines-225ddc.pdf' },
        'bb220-autocollants': { fr: 'https://bellabay.ca/numerique/bb220-autocollants-698f5a.pdf' },
        'bb351-livre-histoires-enfants': { fr: 'https://bellabay.ca/numerique/bb351-livre-histoires-enfants-052abd.pdf' },
        'bb352-livre-coloriage-jardin-princesses': { fr: 'https://bellabay.ca/numerique/bb352-livre-coloriage-jardin-princesses-4cc22b.pdf' },
        'bb355-livre-animaux-decouverte': { fr: 'https://bellabay.ca/numerique/bb355-livre-animaux-decouverte-e6c395.pdf' },
        'bb357-livre-alphabet': { fr: 'https://bellabay.ca/numerique/bb357-livre-alphabet-62cad0.pdf' },
        'bb358-livre-mathematiques': { fr: 'https://bellabay.ca/numerique/bb358-livre-mathematiques-ed6964.pdf' },
        'bb362-cahier-activites-6-9-ans': { fr: 'https://bellabay.ca/numerique/bb362-cahier-activites-6-9-ans-111dc7.pdf' },
        'bb371-planner-etudiant': { fr: 'https://bellabay.ca/numerique/bb371-planner-etudiant-537d1e.pdf' },
        'bb372-planner-professionnel': { fr: 'https://bellabay.ca/numerique/bb372-planner-professionnel-f92a3b.pdf' },
        'bb382-carte-anniversaire': { fr: 'https://bellabay.ca/numerique/bb382-carte-anniversaire-31df17.pdf' },
        'bb383-invitation-mariage': { fr: 'https://bellabay.ca/numerique/bb383-invitation-mariage-136f4d.pdf' },
        'bb426-planner-digital': { fr: 'https://bellabay.ca/numerique/bb426-planner-digital-84b22e.pdf' },
        'bb427-agenda-digital': { fr: 'https://bellabay.ca/numerique/bb427-agenda-digital-73cd13.pdf' },
        'bb428-journal-personnel': { fr: 'https://bellabay.ca/numerique/bb428-journal-personnel-0903bb.pdf' },
        'bb429-journal-gratitude': { fr: 'https://bellabay.ca/numerique/bb429-journal-gratitude-59b701.pdf' },
        'bb433-modeles-reseaux-sociaux': { fr: 'https://bellabay.ca/numerique/bb433-modeles-reseaux-sociaux-828d15.zip' },
        'bb435-cartes-de-visite': { fr: 'https://bellabay.ca/numerique/bb435-cartes-de-visite-309d40.zip' },
        'bb473-cartes-rendez-vous': { fr: 'https://bellabay.ca/numerique/bb473-cartes-rendez-vous-60069b.pdf' },
        'bb474-formulaire-clientele': { fr: 'https://bellabay.ca/numerique/bb474-formulaire-clientele-144132.pdf' },
        'bb476-livre-coloriage-signature-800-pages': { fr: 'https://bellabay.ca/numerique/bb476-livre-coloriage-signature-800-pages-23934d.pdf' },
        'BB-NAILS-100': { fr: 'https://bellabay.ca/numerique/bb-nails-100-designs-e847e3.pdf' }
    };
    /* bbManuelPdfLinks(id) -> [{langue, titre, url}] : les 3 PDF d'un
       manuel, ou les 9 PDF du lot des 3 manuels. [] sinon. */
    function bbManuelPdfLinks(id) {
        var labels = { fr: 'Français', en: 'English', it: 'Italiano' };
        var ids = (id === 'manuel-lot-3')
            ? ['manuel-1-coiffure', 'manuel-2-esthetique', 'manuel-3-cosmetologie-vente-gestion']
            : [id];
        var out = [];
        ids.forEach(function (mid) {
            var files = BB_MANUELS_PDF[mid];
            if (!files) return;
            ['fr', 'en', 'it'].forEach(function (lang) {
                if (files[lang]) { out.push({ langue: labels[lang], titre: mid, url: files[lang] }); }
            });
        });
        return out;
    }

    /* ======================================================================
       1. bbBuildPayPalPayload(cart, opts)
       Construit l'objet complet à passer à actions.order.create().
       opts : { findProduct | products, promo | promoCode ('BELLA'),
                expectedTotal (cartTotal() du site), referral (custom_id),
                onWarning }
       ====================================================================== */
    function bbBuildPayPalPayload(cart, opts) {
        opts = opts || {};
        var res = resolveLines(cart, opts);
        if (res.unresolved.length) {
            warn(opts, 'Produits introuvables exclus de la commande PayPal : ' + res.unresolved.join(', '));
        }
        var totals = computeTotals(res.lines, opts);
        /* Commande 100 % numérique (manuels PDF) : PayPal ne doit pas
           exiger d'adresse de livraison (NO_SHIPPING) et les lignes sont
           des biens numériques (DIGITAL_GOODS). */
        var allDigital = res.lines.length > 0 && res.lines.every(function (l) { return !!l.product.digital; });
        var items = res.lines.map(function (l) {
            return {
                name: String(l.product.title || l.id).slice(0, 127),
                sku: String(l.id).slice(0, 127),
                quantity: String(l.qty),
                unit_amount: { currency_code: CURRENCY, value: fmtPayPal(toCents(l.product.priceCAD)) },
                category: l.product.digital ? 'DIGITAL_GOODS' : 'PHYSICAL_GOODS'
            };
        });
        var breakdown = {
            item_total: { currency_code: CURRENCY, value: fmtPayPal(totals.itemTotalCents) },
            shipping: { currency_code: CURRENCY, value: fmtPayPal(totals.shippingCents) },
            tax_total: { currency_code: CURRENCY, value: fmtPayPal(totals.taxCents) }
        };
        if (totals.promo && totals.discountCents > 0) {
            breakdown.discount = { currency_code: CURRENCY, value: fmtPayPal(totals.discountCents) };
        }
        var unit = {
            description: 'Commande bellabay.ca',
            amount: {
                currency_code: CURRENCY,
                value: fmtPayPal(totals.totalCents),
                breakdown: breakdown
            },
            items: items
        };
        if (opts.referral) { unit.custom_id = String(opts.referral).slice(0, 127); }
        if (allDigital) {
            return { application_context: { shipping_preference: 'NO_SHIPPING' }, purchase_units: [unit] };
        }
        return { purchase_units: [unit] };
    }

    /* ---------- Vérification de concordance avec la capture PayPal ---------
       Compare l'enregistrement (totaux recalculés du panier) avec ce que
       PayPal a RÉELLEMENT capturé : montant, devise, statut, identifiants.
       Tout écart est signalé, jamais masqué.                              */
    function computeVerification(order, captureDetails, totals) {
        var details = captureDetails || {};
        var pu = (details.purchase_units && details.purchase_units[0]) || {};
        var capture = (pu.payments && pu.payments.captures && pu.payments.captures[0]) || {};
        var ecarts = [];
        var montantCaptureCents = null;
        if (pu.amount && pu.amount.value != null && !isNaN(Number(pu.amount.value))) {
            montantCaptureCents = toCents(Number(pu.amount.value));
            if (montantCaptureCents !== totals.totalCents) {
                ecarts.push('Montant capturé par PayPal (' + fmtFR(montantCaptureCents) + ' CAD)'
                    + ' ≠ total du panier calculé (' + fmtFR(totals.totalCents) + ' CAD)');
            }
        } else {
            ecarts.push('Montant capturé absent des détails PayPal');
        }
        var deviseCapture = (pu.amount && pu.amount.currency_code) || '';
        if (deviseCapture !== CURRENCY) {
            ecarts.push('Devise capturée « ' + (deviseCapture || 'absente') + ' » ≠ ' + CURRENCY);
        }
        var statutCapture = capture.status || details.status || '';
        if (!statutCapture) {
            ecarts.push('Statut PayPal absent des détails de capture');
        } else if (statutCapture !== 'COMPLETED') {
            ecarts.push('Statut PayPal « ' + statutCapture + ' » ≠ COMPLETED');
        }
        if (!details.id) { ecarts.push('Identifiant de commande PayPal absent'); }
        if (!capture.id) { ecarts.push('Identifiant de capture PayPal absent'); }
        return {
            statut: ecarts.length ? 'écart' : 'concordant',
            ecarts: ecarts,
            verifieLe: new Date().toISOString(),
            montantCapture: montantCaptureCents != null ? fromCents(montantCaptureCents) : null,
            deviseCapture: deviseCapture || null,
            statutCapture: statutCapture || null,
            captureId: capture.id || null
        };
    }

    /* bbVerifyOrder(order, captureDetails, opts)
       Refait le contrôle de concordance sur un enregistrement existant.
       Retourne l'objet verification. Avec opts.persist = true, met aussi à
       jour le champ verification de l'enregistrement persisté. */
    function bbVerifyOrder(order, captureDetails, opts) {
        opts = opts || {};
        if (!order) return null;
        var totals = {
            totalCents: toCents(order.totalPanierCalcule != null ? order.totalPanierCalcule : order.total)
        };
        var verification = computeVerification(order, captureDetails, totals);
        order.verification = verification;
        if (opts.persist) {
            var store = storage(opts);
            if (store) {
                try {
                    var all = bbGetOrders(opts);
                    for (var i = 0; i < all.length; i++) {
                        if (all[i].orderId === order.orderId) { all[i].verification = verification; break; }
                    }
                    store.setItem(ORDERS_KEY, JSON.stringify(all));
                } catch (e) { warn(opts, 'Mise à jour de la vérification non persistée : ' + e.message); }
            }
        }
        return verification;
    }

    /* ======================================================================
       2. bbRecordOrder(captureDetails, cart, opts)
       Construit l'enregistrement officiel de commande à partir du résultat
       de capture PayPal (details de actions.order.capture()) et du panier
       (à appeler AVANT de vider le panier), puis le persiste (bbOrdersV1).
       Retourne l'enregistrement.
       ====================================================================== */
    function bbRecordOrder(captureDetails, cart, opts) {
        opts = opts || {};
        var details = captureDetails || {};
        var pu = (details.purchase_units && details.purchase_units[0]) || {};
        var capture = (pu.payments && pu.payments.captures && pu.payments.captures[0]) || {};
        var payer = details.payer || {};
        var payerName = payer.name || {};
        var ship = pu.shipping || {};
        var shipAddr = ship.address || {};

        var res = resolveLines(cart, opts);
        if (res.unresolved.length) {
            warn(opts, 'Lignes de panier introuvables à l’enregistrement : ' + res.unresolved.join(', '));
        }
        var totals = computeTotals(res.lines, opts);

        var articles = res.lines.map(function (l) {
            var unitCents = toCents(l.product.priceCAD);
            var art = {
                id: l.id,
                titre: String(l.product.title || l.id),
                variante: bbExtractVariant(l.product.title),
                quantite: l.qty,
                prixUnitaire: fromCents(unitCents),
                totalLigne: fromCents(unitCents * l.qty),
                digital: !!l.product.digital
            };
            /* Manuel PDF : les liens de téléchargement sont enregistrés avec
               la commande, pour mes-commandes.html (bouton « Télécharger le PDF »). */
            if (l.product.digital) { art.liensPdf = bbManuelPdfLinks(l.id); }
            return art;
        });
        var contientNumerique = articles.some(function (a) { return a.digital; });
        var commandeNumerique = articles.length > 0 && articles.every(function (a) { return a.digital; });

        var instructions = res.lines.map(function (l) {
            var p = l.product;
            var titre = String(p.title || l.id);
            var v = bbExtractVariant(titre);
            var note;
            if (p.digital) {
                note = 'Manuel PDF — envoyer les liens PDF (FR/EN/IT) par courriel après confirmation du paiement. Aucun colis à préparer.';
            } else if (String(l.id).indexOf('bb-custom-gift-') === 0 || /panier cadeau/i.test(titre)) {
                note = 'Contenu : ' + (p.desc || titre) + ' Emballage cadeau Bella Bay.';
            } else if (/pouces|closure|frontal|perruque|extension/i.test(titre)) {
                note = 'Vérifier longueur et teinte contre la fiche avant envoi; emballage Bella Bay.';
            } else {
                note = 'Vérifier l’état de l’article avant envoi; emballage Bella Bay.';
            }
            return l.qty + ' × ' + titre + (v ? ' (' + v + ')' : '') + ' — ' + note;
        });

        var nomClient = [payerName.given_name, payerName.surname].filter(Boolean).join(' ')
            || (ship.name && ship.name.full_name) || '';
        var adresseComplete = [
            shipAddr.address_line_1, shipAddr.address_line_2,
            shipAddr.admin_area_2, shipAddr.admin_area_1,
            shipAddr.postal_code, shipAddr.country_code
        ].filter(Boolean).join(', ');

        var paidValue = pu.amount && pu.amount.value != null ? Number(pu.amount.value) : null;
        var totalPayeCents = paidValue != null && !isNaN(paidValue) ? toCents(paidValue) : totals.totalCents;

        var order = {
            orderId: details.id || ('BB-SANS-ID-' + Date.now()),
            orderIdGenere: !details.id,
            captureId: capture.id || '',
            date: (opts.now ? new Date(opts.now) : new Date()).toISOString(),
            source: 'bellabay.ca',
            client: {
                nom: nomClient,
                courriel: payer.email_address || '',
                idPayPal: payer.payer_id || ''
            },
            adresseLivraison: {
                nom: (ship.name && ship.name.full_name) || nomClient,
                ligne1: shipAddr.address_line_1 || '',
                ligne2: shipAddr.address_line_2 || '',
                ville: shipAddr.admin_area_2 || '',
                province: shipAddr.admin_area_1 || '',
                codePostal: shipAddr.postal_code || '',
                pays: shipAddr.country_code || '',
                complete: adresseComplete
            },
            articles: articles,
            contientNumerique: contientNumerique,
            numerique: commandeNumerique,
            lignesNonResolues: res.unresolved,
            sousTotal: fromCents(totals.itemTotalCents),
            rabais: fromCents(totals.discountCents),
            codePromo: totals.promo ? 'BELLA' : '',
            livraison: fromCents(totals.shippingCents),
            taxe: fromCents(totals.taxCents),
            tps: fromCents(totals.tpsCents),
            tvq: fromCents(totals.tvqCents),
            taxesApplicables: { tps: fromCents(totals.tpsCents), tvq: fromCents(totals.tvqCents), montant: fromCents(totals.taxCents), statut: 'Aucune TPS/TVQ facturée — petit fournisseur (taux à 0 en attendant l\'inscription aux fichiers de TPS/TVQ)' },
            total: fromCents(totalPayeCents),
            totalPanierCalcule: fromCents(totals.totalCents),
            ecartMontant: totalPayeCents !== totals.totalCents,
            devise: (pu.amount && pu.amount.currency_code) || CURRENCY,
            statutPayPal: capture.status || details.status || 'INCONNU',
            modePaiement: 'PayPal',
            instructionsPreparation: instructions,
            parrainage: opts.referral || '',
            verification: null,
            persistance: ''
        };
        order.verification = computeVerification(order, details, totals);

        /* Persistance locale : survit à la fermeture du navigateur
           (sur l'appareil de la cliente — voir limites dans le journal). */
        var store = storage(opts);
        if (store) {
            try {
                var existing = [];
                try { existing = JSON.parse(store.getItem(ORDERS_KEY) || '[]'); } catch (e) { existing = []; }
                if (!Array.isArray(existing)) existing = [];
                var idx = -1;
                for (var i = 0; i < existing.length; i++) {
                    if (existing[i] && existing[i].orderId === order.orderId) { idx = i; break; }
                }
                if (idx >= 0) { existing[idx] = order; } else { existing.push(order); }
                store.setItem(ORDERS_KEY, JSON.stringify(existing));
                order.persistance = 'localStorage (' + ORDERS_KEY + ')';
            } catch (e) {
                order.persistance = 'échec d’écriture localStorage';
                warn(opts, 'Enregistrement de la commande non persisté : ' + e.message);
            }
        } else {
            order.persistance = 'localStorage indisponible';
        }
        return order;
    }

    function bbGetOrders(opts) {
        var store = storage(opts || {});
        if (!store) return [];
        try {
            var arr = JSON.parse(store.getItem(ORDERS_KEY) || '[]');
            return Array.isArray(arr) ? arr : [];
        } catch (e) { return []; }
    }
    function bbGetOrder(orderId, opts) {
        var all = bbGetOrders(opts);
        for (var i = 0; i < all.length; i++) { if (all[i].orderId === orderId) return all[i]; }
        return null;
    }

    /* ---------- Texte complet de la commande (liens de transmission) ------ */
    function bbOrderText(order) {
        var L = [];
        L.push('NOUVELLE COMMANDE BELLA BAY — ' + order.orderId);
        L.push('Date : ' + order.date);
        L.push('Statut PayPal : ' + order.statutPayPal);
        L.push('Client : ' + (order.client.nom || '—') + (order.client.courriel ? ' <' + order.client.courriel + '>' : ''));
        L.push('Livraison : ' + (order.adresseLivraison.complete || '—'));
        L.push('');
        L.push('ARTICLES :');
        order.articles.forEach(function (a) {
            L.push('• ' + a.quantite + ' × ' + a.titre + (a.variante ? ' (' + a.variante + ')' : '')
                + ' — ' + a.quantite + ' × ' + fmtFR(toCents(a.prixUnitaire)) + ' = ' + fmtFR(toCents(a.totalLigne)));
        });
        L.push('');
        L.push('Sous-total : ' + fmtFR(toCents(order.sousTotal)) + ' CAD');
        if (order.rabais > 0) { L.push('Rabais' + (order.codePromo ? ' (' + order.codePromo + ' -10 %)' : '') + ' : −' + fmtFR(toCents(order.rabais)) + ' CAD'); }
        L.push('Livraison facturée au panier : 0 $ (frais et délai de l\'article confirmés par écrit avant l\'expédition)');
        if (order.taxe > 0) {
            if (order.tps != null && order.tvq != null) {
                L.push('TPS (5 %) : ' + fmtFR(toCents(order.tps)) + ' CAD');
                L.push('TVQ (9,975 %) : ' + fmtFR(toCents(order.tvq)) + ' CAD');
            }
            L.push('Taxes : ' + fmtFR(toCents(order.taxe)) + ' CAD');
        }
        L.push('TOTAL PAYÉ : ' + fmtFR(toCents(order.total)) + ' ' + order.devise);
        if (order.contientNumerique) {
            L.push('');
            L.push('MANUELS PDF À ENVOYER PAR COURRIEL :');
            order.articles.forEach(function (a) {
                if (!a.digital) return;
                (a.liensPdf || []).forEach(function (f) {
                    L.push('• ' + a.titre + ' — ' + f.langue + ' : ' + f.url);
                });
            });
        }
        L.push('');
        L.push('PRÉPARATION :');
        order.instructionsPreparation.forEach(function (s) { L.push('- ' + s); });
        if (order.parrainage) { L.push(''); L.push('Parrainage : ' + order.parrainage); }
        return L.join('\n');
    }

    /* ======================================================================
       4. bbOrderHandoffLinks(order)
       Liens de transmission à Bella Bay. Le module ne fait QUE produire
       les liens : aucun envoi automatique.
       ====================================================================== */
    function bbOrderHandoffLinks(order) {
        var texte = bbOrderText(order);
        return {
            whatsapp: 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(texte),
            courriel: 'mailto:' + ORDER_EMAIL
                + '?subject=' + encodeURIComponent('Commande Bella Bay ' + order.orderId)
                + '&body=' + encodeURIComponent(texte),
            texte: texte
        };
    }

    /* ======================================================================
       3. bbRenderConfirmation(order)
       Récapitulatif affichable à la cliente (HTML échappé), avec les
       boutons de transmission en un toucher vers Bella Bay.
       ====================================================================== */
    function bbRenderConfirmation(order) {
        var links = bbOrderHandoffLinks(order);
        var rows = order.articles.map(function (a) {
            return '<tr>'
                + '<td style="padding:6px 8px;text-align:left;">' + escapeHtml(a.titre)
                + (a.variante ? '<br><span style="color:#766d70;font-size:12px;">' + escapeHtml(a.variante) + '</span>' : '') + '</td>'
                + '<td style="padding:6px 8px;text-align:center;">' + a.quantite + '</td>'
                + '<td style="padding:6px 8px;text-align:right;">' + escapeHtml(fmtFR(toCents(a.totalLigne))) + '</td>'
                + '</tr>';
        }).join('');
        var rabaisRow = order.rabais > 0
            ? '<p style="margin:2px 0;font-size:14px;color:#5b2333;">Rabais' + (order.codePromo ? ' (' + escapeHtml(order.codePromo) + ' −10 %)' : '') + ' : −' + escapeHtml(fmtFR(toCents(order.rabais))) + '</p>'
            : '';
        var taxesRow = '';
        if (order.taxe > 0) {
            if (order.tps != null && order.tvq != null) {
                taxesRow = '<p style="margin:2px 0;font-size:14px;">TPS (5 %) : ' + escapeHtml(fmtFR(toCents(order.tps))) + '</p>'
                    + '<p style="margin:2px 0;font-size:14px;">TVQ (9,975 %) : ' + escapeHtml(fmtFR(toCents(order.tvq))) + '</p>';
            } else {
                taxesRow = '<p style="margin:2px 0;font-size:14px;">Taxes : ' + escapeHtml(fmtFR(toCents(order.taxe))) + '</p>';
            }
        }
        return '<div style="background:linear-gradient(135deg,#fdf2f5,#fffaf0);border:1.5px solid #c9a45c;border-radius:14px;padding:20px 16px;margin-top:14px;color:#5b2333;">'
            + '<div style="font-size:34px;line-height:1;text-align:center;">\uD83D\uDC1A\u2728</div>'
            + '<h3 style="font-family:\'Cormorant Garamond\',serif;font-size:24px;margin:8px 0 4px;text-align:center;">Paiement reçu — merci !</h3>'
            + '<p style="font-size:14px;line-height:1.6;margin:0 0 4px;text-align:center;">Commande PayPal : <strong>' + escapeHtml(order.orderId) + '</strong> · Statut : ' + escapeHtml(order.statutPayPal) + '</p>'
            + '<p style="font-size:13px;line-height:1.6;margin:0 0 12px;text-align:center;color:#766d70;">Un reçu officiel PayPal vous est envoyé par courriel par PayPal. Conservez ce numéro de commande. Retrouvez cette commande à tout moment sur cet appareil, dans la page <a href="mes-commandes.html" style="color:#d63384;font-weight:600;">Mes commandes</a>.</p>'
            + '<table style="width:100%;border-collapse:collapse;font-size:14px;background:#ffffff;border:1px solid #ead9c2;border-radius:10px;overflow:hidden;">'
            + '<thead><tr style="background:#fdf2f5;"><th style="padding:6px 8px;text-align:left;">Article</th><th style="padding:6px 8px;">Qté</th><th style="padding:6px 8px;text-align:right;">Total</th></tr></thead>'
            + '<tbody>' + rows + '</tbody></table>'
            + '<div style="margin-top:10px;">'
            + '<p style="margin:2px 0;font-size:14px;">Sous-total : ' + escapeHtml(fmtFR(toCents(order.sousTotal))) + '</p>'
            + rabaisRow
            + taxesRow
            + (order.numerique
                ? '<p style="margin:2px 0;font-size:14px;">Livraison : Sans objet — manuels PDF envoyés par courriel.</p>'
                : '<p style="margin:2px 0;font-size:14px;">Livraison facturée au panier : 0 $ (frais et délai de l’article confirmés par écrit avant l’expédition)</p>')
            + (order.contientNumerique
                ? '<p style="font-size:13px;line-height:1.6;margin:10px 0 0;">📚 <strong>Vos manuels PDF :</strong> les liens de téléchargement sont affichés sur l’écran de confirmation du panier et vous seront aussi envoyés par courriel après confirmation du paiement. Retrouvez-les aussi dans la page <a href="mes-commandes.html" style="color:#d63384;font-weight:600;">Mes commandes</a>.</p>' : '')
            + '<p style="margin:2px 0;font-size:16px;"><strong>Total payé : ' + escapeHtml(fmtFR(toCents(order.total))) + ' ' + escapeHtml(order.devise) + '</strong></p>'
            + '</div>'
            + (!order.numerique && order.adresseLivraison.complete
                ? '<p style="font-size:13px;line-height:1.6;margin:10px 0 0;">Livraison à : ' + escapeHtml(order.adresseLivraison.complete) + '</p>' : '')
            + (order.numerique
                ? '<p style="font-size:13px;line-height:1.7;margin:12px 0 6px;"><strong>Prochaines étapes :</strong><br>'
                + '1. Transmettez votre preuve de paiement à Bella Bay en un toucher (bouton ci-dessous) : c\'est à ce moment-là que Bella Bay confirme votre commande.<br>'
                + '2. Bella Bay vous envoie vos liens PDF par courriel après confirmation du paiement.<br>'
                + '3. Questions : WhatsApp 514-582-2856.</p>'
                : '<p style="font-size:13px;line-height:1.7;margin:12px 0 6px;"><strong>Prochaines étapes :</strong><br>'
                + '1. Transmettez votre preuve de paiement à Bella Bay en un toucher (bouton ci-dessous) : c\'est à ce moment-là que Bella Bay confirme votre commande et lance sa préparation.<br>'
                + '2. Bella Bay vous confirme la préparation et l’expédition sur WhatsApp.<br>'
                + '3. Suivi et questions : WhatsApp 514-582-2856.</p>')
            + '<p style="margin:10px 0 0;display:flex;gap:10px;flex-wrap:wrap;">'
            + '<a href="' + escapeHtml(links.whatsapp) + '" target="_blank" rel="noopener" style="display:inline-block;background:#25D366;color:#ffffff;padding:11px 18px;border-radius:30px;text-decoration:none;font-weight:700;font-size:14px;">Transmettre ma commande sur WhatsApp</a>'
            + '<a href="' + escapeHtml(links.courriel) + '" style="display:inline-block;background:#241a1f;color:#f5d98b;padding:11px 18px;border-radius:30px;text-decoration:none;font-weight:700;font-size:14px;">Transmettre par courriel</a>'
            + '</p>'
            + '</div>';
    }

    /* ======================================================================
       5. Correctif panier cadeau — persistance de bbCustomProducts
       Le site garde les produits personnalisés dans l'objet en mémoire
       bbCustomProducts : au rechargement, les lignes du panier sauvegardé
       deviennent introuvables. Ces fonctions persistent le registre dans
       localStorage (bbCustomProductsV1) et le réhydratent au démarrage.
       Branchement : voir Journal_Module_Commandes.md.
       ====================================================================== */
    function bbSaveCustomProducts(registry, opts) {
        var reg = registry || (typeof global.bbCustomProducts !== 'undefined' ? global.bbCustomProducts : null);
        var store = storage(opts || {});
        if (!reg || !store) return false;
        try { store.setItem(CUSTOM_KEY, JSON.stringify(reg)); return true; }
        catch (e) { warn(opts || {}, 'Sauvegarde des produits personnalisés échouée : ' + e.message); return false; }
    }
    function bbLoadCustomProducts(registry, opts) {
        var reg = registry || (typeof global.bbCustomProducts !== 'undefined' ? global.bbCustomProducts : null);
        var store = storage(opts || {});
        if (!reg || !store) return 0;
        try {
            var saved = JSON.parse(store.getItem(CUSTOM_KEY) || '{}');
            var n = 0;
            /* Produit fournisseur confirmé 17 déc. 2026 : Silhouet-Tone Blu Stream XV.
               Registre intégré pour que ?ajout= et le panier le reconnaissent sans index.html. */
            if (!reg['bb-silhouet-tone-blu-stream-xv']) { reg['bb-silhouet-tone-blu-stream-xv'] = {id:'bb-silhouet-tone-blu-stream-xv', title:"Vaporisateur facial Silhouet-Tone Blu Stream XV avec base — Bella Bay", brand:'Silhouet-Tone', category:'esthetique', priceCAD:999.99, price:'999,99 $ CAD', img:"https://bellabay.ca/img/blu-stream-xv.jpg", desc:"Vaporisateur facial professionnel Silhouet-Tone Blu Stream XV (410136, 110 V) avec base pneumatique (410152), certifié QPS, documentation bilingue français-anglais. Appareil sur commande, expédié directement à la cliente au Québec par Purolator avec suivi, généralement en 24 h et au maximum 48 à 72 h selon la région, après paiement. Prix 999,99 $ CAD; taxes et frais de livraison confirmés à la commande avant l'expédition. Photo du fournisseur : la poignée montrée est un accessoire optionnel non inclus."}; n++; }
            Object.keys(saved || {}).forEach(function (k) {
                if (!reg[k]) { reg[k] = saved[k]; n++; }
            });
            return n;
        } catch (e) { return 0; }
    }
    function bbPersistGiftProduct(product, registry, opts) {
        var reg = registry || (typeof global.bbCustomProducts !== 'undefined' ? global.bbCustomProducts : null);
        if (!reg || !product || !product.id) return false;
        reg[product.id] = product;
        return bbSaveCustomProducts(reg, opts || {});
    }

    /* ---------- API publique ------------------------------------------------ */
    var api = {
        bbBuildPayPalPayload: bbBuildPayPalPayload,
        bbRecordOrder: bbRecordOrder,
        bbVerifyOrder: bbVerifyOrder,
        bbRenderConfirmation: bbRenderConfirmation,
        bbOrderHandoffLinks: bbOrderHandoffLinks,
        bbOrderText: bbOrderText,
        bbGetOrders: bbGetOrders,
        bbGetOrder: bbGetOrder,
        bbExtractVariant: bbExtractVariant,
        bbManuelPdfLinks: bbManuelPdfLinks,
        bbSaveCustomProducts: bbSaveCustomProducts,
        bbLoadCustomProducts: bbLoadCustomProducts,
        bbPersistGiftProduct: bbPersistGiftProduct,
        ORDERS_KEY: ORDERS_KEY,
        CUSTOM_KEY: CUSTOM_KEY
    };
    Object.keys(api).forEach(function (k) { global[k] = api[k]; });
    global.BellaCommandes = api;

    /* Réhydratation automatique si le registre existe déjà au chargement
       (script placé après le code du panier). Sans effet sinon. */
    try {
        if (typeof global.bbCustomProducts !== 'undefined') { bbLoadCustomProducts(); }
    } catch (e) { /* silencieux : le branchement manuel reste possible */ }

    if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
