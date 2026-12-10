/* Bella IA — widget autonome, aucune dépendance, aucun appel réseau.
   Intégration (une ligne par page) :
   <link rel="stylesheet" href="bella-ia-widget.css">
   <script src="bella-ia-widget.js" data-bella-category="academie" data-bella-lang="fr" defer></script>
   Base de connaissances auditable : bella-ia-widget-kb.json (copie de référence, le moteur embarque ses réponses, aucun appel réseau).
   Catégories : coiffure, extensions, perruques, esthetique, maquillage, ongles,
   spa, academie, bb-kids, reservation, achat, boutique, services, business, pinky, general.
   Garde-fou : les réponses ne contiennent que des données de la KB ci-dessous
   (générée depuis CATALOGUE-BELLA-BAY.csv + audit 2026-12-10, voir bella-ia-kb.json).
   Tout le reste = « à confirmer » + renvoi humain. Aucun prix/stock/promo inventé. */
(function () {
  'use strict';
  var CONTACT = { whatsapp: '514-582-2856', email: 'bellabay.coiffure@gmail.com' };
  var CATEGORIES = {
    coiffure: { fr: 'Coiffure', en: 'Hair', greet: { fr: 'Côté coiffure, je peux vous parler des soins, des outils et de la formation Coiffure (13 cours, 385 h).', en: 'For hair, I can cover care, tools and the Hair program (13 courses, 385 h).' }, suggest: ['prix-formation-coiffure', 'trousse', 'extensions'] },
    extensions: { fr: 'Extensions', en: 'Extensions', greet: { fr: 'Pour les extensions, je connais les longueurs et prix affichés — et je vous dis ce qui reste à confirmer.', en: 'For extensions, I know the listed lengths and prices — and what still needs confirmation.' }, suggest: ['extensions', 'entretien-extensions', 'contact'] },
    perruques: { fr: 'Perruques', en: 'Wigs', greet: { fr: 'Perruques : le cours BBA-COI-105 (24 h) existe ; pour un produit précis, je vous renvoie à une confirmation écrite.', en: 'Wigs: course BBA-COI-105 (24 h) exists; for a specific product I will refer you for written confirmation.' }, suggest: ['perruques', 'cours', 'contact'] },
    esthetique: { fr: 'Esthétique', en: 'Esthetics', greet: { fr: 'Esthétique : 11 cours, 352 h, du soin du visage à l’hygiène/désinfection.', en: 'Esthetics: 11 courses, 352 h, from facials to hygiene/disinfection.' }, suggest: ['prix-formation-esthetique', 'trousse', 'cours'] },
    maquillage: { fr: 'Maquillage', en: 'Makeup', greet: { fr: 'Maquillage : produits affichés et formation Maquillage professionnel (2 500 $ CAD, taxes non incluses).', en: 'Makeup: listed products and the Professional Makeup program (CAD 2,500, taxes not included).' }, suggest: ['maquillage', 'prix-formation-maquillage', 'promo'] },
    ongles: { fr: 'Ongles', en: 'Nails', greet: { fr: 'Ongles : cours BBA-EST-107 (60 h) et trousse Ongles dès 77,09 $ CAD (partielle, à confirmer).', en: 'Nails: course BBA-EST-107 (60 h) and a partial Nails kit from CAD 77.09 (to confirm).' }, suggest: ['ongles', 'trousse', 'cours'] },
    spa: { fr: 'Spa', en: 'Spa', greet: { fr: 'Spa : soins corporels, massages esthétiques et coffrets spa affichés.', en: 'Spa: body care, esthetic massage and listed spa boxes.' }, suggest: ['spa', 'coffrets', 'contact'] },
    academie: { fr: 'Académie', en: 'Academy', greet: { fr: 'Bienvenue à Bella Bay Academy — les prochaines reines de la beauté commencent ici. 32 cours, certification interne (pas un DEP).', en: 'Welcome to Bella Bay Academy — the next generation of beauty queens starts here. 32 courses, internal certification (not a government diploma).' }, suggest: ['cours', 'prix-formations', 'inscription', 'trousse'] },
    'bb-kids': { fr: 'BB Kids', en: 'BB Kids', greet: { fr: 'BB Kids Story : histoires pour enfants sur YouTube @BB_Kids_story et jeux gratuits sur le site.', en: 'BB Kids Story: children’s stories on YouTube @BB_Kids_story and free games on the site.' }, suggest: ['bb-kids', 'enfants-produits', 'contact'] },
    reservation: { fr: 'Réservation', en: 'Booking', greet: { fr: 'Réservation : par WhatsApp ou courriel, confirmation écrite requise. Je vous donne les services et prix connus.', en: 'Booking: via WhatsApp or email, written confirmation required.' }, suggest: ['services', 'reservation', 'contact'] },
    achat: { fr: 'Achat', en: 'Checkout', greet: { fr: 'Achat : paiement PayPal, code BELLA, livraison directe fournisseur — je vous explique sans inventer de délai.', en: 'Checkout: PayPal payment, BELLA code, direct supplier shipping.' }, suggest: ['paiement', 'livraison', 'retours', 'promo'] },
    boutique: { fr: 'Boutique', en: 'Shop', greet: { fr: 'Bienvenue chez Bella Bay. Je peux vous aider à trouver un produit, une formation ou un service.', en: 'Welcome to Bella Bay. I can help you find a product, a course or a service.' }, suggest: ['extensions', 'maquillage', 'coffrets', 'promo'] },
    services: { fr: 'Services', en: 'Services', greet: { fr: 'Services à Laval, Montréal et Rive-Nord, sur réservation avec confirmation écrite.', en: 'Services in Laval, Montreal and the North Shore, by booking with written confirmation.' }, suggest: ['services', 'reservation', 'contact'] },
    business: { fr: 'Bella IA Business', en: 'Bella IA Business', greet: { fr: 'Bella IA Business : offres Simplifiée/Individuelle et Professionnelle/Business bientôt disponibles, liste d’attente, aucun paiement demandé.', en: 'Bella IA Business: Simplified/Individual and Professional/Business offers coming soon, waitlist, no payment requested.' }, suggest: ['offres', 'contact'] },
    pinky: { fr: 'PINKY Security', en: 'PINKY Security', greet: { fr: 'PINKY Security est distinct de la boutique. Aucune certification de sécurité n’est prétendue.', en: 'PINKY Security is separate from the shop. No security certification is claimed.' }, suggest: ['offres', 'pinky', 'contact'] },
    general: { fr: 'Bella Bay', en: 'Bella Bay', greet: { fr: 'Bonjour ! Bienvenue chez Bella Bay. Produit, formation, service ou BB Kids : par où commençons-nous ?', en: 'Hello! Welcome to Bella Bay. Product, course, service or BB Kids: where shall we start?' }, suggest: ['cours', 'extensions', 'services', 'bb-kids'] }
  };
  var INTENTS = [
    { id: 'prix-formations', k: ['prix des formations', 'prix formation', 'tarifs des formations', 'tarif', 'combien coute la formation', 'cout formation', 'course price', 'tuition', 'how much is the program'], fr: 'Tarifs Academy (CAD, taxes non incluses) : programme complet 10 000 $ (2 000 $ + 4 × 2 000 $), Coiffure 4 500 $, Esthétique 3 500 $, Maquillage 2 500 $, formation vidéo 21 modules 997 $ (69 $/module), manuels PDF 89 $/89 $/69 $, lot relevé à 229 $ à l’audit. Licences : école 1 495 $/an + 19 $/élève/cours, salon 795 $/an. Aucun prix par cours individuel n’est publié. Source : audit du site, 10 déc. 2026.', en: 'Academy prices (CAD, taxes not included): full program 10,000 (2,000 + 4 × 2,000), Hair 4,500, Esthetics 3,500, Makeup 2,500, 21-module video training 997 (69/module). No per-course price is published. Source: site audit, Dec 10, 2026.' },
    { id: 'prix-formation-coiffure', k: ['formation coiffure prix', 'coiffure 4500', 'hair program price'], fr: 'Formation Coiffure : 4 500 $ CAD, taxes non incluses, 13 cours totalisant 385 h selon le catalogue des cours. Certification interne, pas un DEP.', en: 'Hair program: CAD 4,500, taxes not included, 13 courses totalling 385 h. Internal certification, not a government diploma.' },
    { id: 'prix-formation-esthetique', k: ['formation esthetique prix', 'esthetics program price'], fr: 'Formation Esthétique : 3 500 $ CAD, taxes non incluses, 11 cours totalisant 352 h. Certification interne, pas un DEP.', en: 'Esthetics program: CAD 3,500, taxes not included, 11 courses totalling 352 h. Internal certification only.' },
    { id: 'prix-formation-maquillage', k: ['formation maquillage prix', 'makeup program price'], fr: 'Formation Maquillage professionnel : 2 500 $ CAD, taxes non incluses. Certification interne, pas un DEP.', en: 'Professional Makeup program: CAD 2,500, taxes not included. Internal certification only.' },
    { id: 'cours', k: ['cours', 'formation', 'module', 'programme', 'course', 'training', 'program', 'academie', 'academy', 'apprendre'], fr: '32 cours en 3 départements : Coiffure 13 cours/385 h, Esthétique 11 cours/352 h, Gestion 8 cours/147 h (somme 884 h). Attention, incohérence publiée : 500 h annoncées à l’accueil et 1 638 h côté manuels — je ne tranche pas, confirmation écrite requise avant inscription. Certification interne seulement, pas un DEP. Dites-moi un département pour le détail.', en: '32 courses in 3 departments: Hair 13/385 h, Esthetics 11/352 h, Management 8/147 h (884 h total). Published totals conflict (500 h and 1,638 h elsewhere) — written confirmation required. Internal certification only.' },
    { id: 'duree', k: ['duree du programme', 'duree', 'heures', 'combien d heures', 'duration', 'hours', 'how long'], fr: 'Incohérence à connaître : 500 h (accueil/programme), 884 h (somme des 32 cours) et 1 638 h (manuels). Je signale plutôt que masquer : demandez la durée exacte par écrit à ' + CONTACT.email + ' avant de vous inscrire.', en: 'Conflicting published hours: 500, 884 and 1,638. Please get the exact duration in writing before enrolling.' },
    { id: 'inscription', k: ['inscription', 'inscrire', 'enroll', 'enrol', 'register', 'admission'], fr: 'Inscription manuelle : courriel ' + CONTACT.email + ' ou WhatsApp ' + CONTACT.whatsapp + ', confirmation écrite, paiement PayPal, puis liens privés/PDF envoyés manuellement. Aucun formulaire en ligne pour le moment, aucune date de session publiée.', en: 'Manual enrolment: email or WhatsApp, written confirmation, PayPal payment, then private links/PDFs sent manually. No online form or published session dates yet.' },
    { id: 'certification', k: ['certificat', 'diplome', 'dep', 'certification', 'diploma', 'accredite'], fr: 'Certification interne Bella Bay Academy seulement. Ce n’est pas un DEP ni un diplôme gouvernemental, et aucune accréditation externe n’est prétendue.', en: 'Internal Bella Bay Academy certification only — not a government diploma, no external accreditation claimed.' },
    { id: 'trousse', k: ['trousse', 'kit', 'materiel', 'outils inclus', 'equipment'], fr: 'Aucune trousse n’est complète pour le moment, malgré la mention « incluse » dans la FAQ — incohérence signalée. Prix réels affichés : base Coiffure en vente 234,16 $, base Esthétique 717,45 $, base Maquillage 389,85 $ ; trousses 1 à 12 de 19,99 $ à 389,85 $ (extensions selon longueur, gestion sans achat exigé). Les articles « à sourcer » (ciseaux, peignes, désinfectants…) ne sont pas inclus tant que non confirmés. Principe publié : vente seulement quand chaque article a un prix réel.', en: 'No kit is complete yet, despite the FAQ saying “included” — flagged inconsistency. Listed prices: Hair base CAD 234.16, Esthetics base 717.45, Makeup base 389.85. “To source” items are not included until confirmed.' },
    { id: 'extensions', k: ['extension', 'meche', 'body wave', 'longueur', 'texture'], fr: 'Affiché sur hair.html : Mèche Body Wave 22 pouces, 100 g, 139,99 $ CAD. La 28 pouces est au catalogue sans prix confirmé — je n’invente pas de prix. Disponibilité en temps réel non connectée : confirmez par WhatsApp ' + CONTACT.whatsapp + ' avant de payer.', en: 'Listed: Body Wave 22-inch weft, 100 g, CAD 139.99. The 28-inch has no confirmed price — I will not invent one. Confirm availability on WhatsApp before paying.' },
    { id: 'entretien-extensions', k: ['entretien extension', 'laver extension', 'extension care'], fr: 'Conseil général (pas une promesse produit) : démêlez en douceur, évitez la chaleur excessive et suivez la fiche du produit acheté. Pour l’entretien exact de votre mèche, demandez la fiche à Bella Bay.', en: 'General care only: detangle gently, avoid excess heat, follow your product sheet. Ask Bella Bay for exact care instructions.' },
    { id: 'perruques', k: ['perruque', 'wig'], fr: 'Cours Perruques BBA-COI-105 : 24 h, dans le département Coiffure. Pour acheter une perruque précise, aucun prix confirmé dans ma base : confirmation écrite par WhatsApp ' + CONTACT.whatsapp + '.', en: 'Wigs course BBA-COI-105: 24 h. No confirmed wig product price in my knowledge base — please confirm in writing.' },
    { id: 'maquillage', k: ['maquillage', 'rouge a levres', 'makeup', 'lipstick', 'teinte'], fr: 'Exemples affichés (beauty.html) : Rouge à lèvres Au Naturel 19,99 $ CAD, Sérum niacinamide 34,99 $ CAD. Ce sont des exemples vérifiés, pas tout le catalogue (258 produits annoncés à l’accueil). Stock non connecté : à confirmer avant achat.', en: 'Listed examples: Au Naturel lipstick CAD 19.99, niacinamide serum CAD 34.99. Stock is not connected — confirm before buying.' },
    { id: 'ongles', k: ['ongle', 'nail', 'manucure', 'pedicure'], fr: 'Cours Ongles BBA-EST-107 : 60 h. Trousse Ongles dès 77,09 $ CAD, partielle : gel/acrylique, lampe et ponceuse sont en sourcing et non inclus tant que non confirmés (certification électrique CSA/cUL/cETL à vérifier).', en: 'Nails course: 60 h. Partial Nails kit from CAD 77.09; gel/acrylic, lamp and drill are being sourced, not included until confirmed.' },
    { id: 'spa', k: ['spa', 'massage', 'soin corporel'], fr: 'Spa at Home Box affichée 149,97 $ CAD (coffrets.html). Cours : Soins corporels 30 h, Massages esthétiques 24 h. Trousse corporels/massage 144,96 $ CAD, partielle.', en: 'Spa at Home Box listed at CAD 149.97. Courses: Body care 30 h, Esthetic massage 24 h.' },
    { id: 'coffrets', k: ['coffret', 'cadeau', 'box', 'gift'], fr: 'Coffrets affichés : Pink Luxury Box 163,97 $, Hair Transformation Box 244,96 $, Spa at Home Box 149,97 $, Coffret Cils 49,99 $ CAD. Contenu exact et disponibilité à confirmer sur la fiche avant paiement.', en: 'Listed boxes: Pink Luxury 163.97, Hair Transformation 244.96, Spa at Home 149.97, Lash Box CAD 49.99. Confirm contents and availability before paying.' },
    { id: 'cils', k: ['cils', 'sourcil', 'lash'], fr: 'Cils affichés : Bande 3D 19,99 $, Individuels 19,99 $, Magnétiques 24,99 $, Coffret Cils 49,99 $ CAD. Cours Cils/sourcils : 48 h. Trousse cils/sourcils 136,25 $, colle professionnelle en sourcing.', en: 'Lashes listed from CAD 19.99 to 49.99. Lash/brow course: 48 h. Professional glue is being sourced.' },
    { id: 'services', k: ['service', 'coupe', 'brushing', 'domicile', 'salon', 'haircut'], fr: 'Services connus : Coupe + Brushing à Laval 60 $ (promo 8-13 déc. 2026 selon le catalogue, réservation obligatoire) ; Coupe stylisée à domicile Montréal/Laval/Rive-Nord 100 $ ; Maquillage de mariée sur devis écrit avec essai obligatoire, prix non confirmé. Confirmation écrite toujours requise.', en: 'Known services: Cut + Blowout in Laval CAD 60 (Dec 8-13, 2026 promo per catalogue); at-home styled cut CAD 100; bridal makeup by written quote. Written confirmation always required.' },
    { id: 'reservation', k: ['rendez-vous', 'reservation', 'reserver', 'appointment', 'book'], fr: 'Réservation par WhatsApp ' + CONTACT.whatsapp + ' ou courriel ' + CONTACT.email + ' : service, ville et disponibilités. La réservation en ligne Square est « en préparation » selon le site — je ne peux pas réserver à votre place ici.', en: 'Book via WhatsApp or email with service, city and availability. Online booking is “in preparation” — I cannot book for you here.' },
    { id: 'paiement', k: ['paiement', 'payer', 'paypal', 'carte', 'payment', 'pay'], fr: 'Paiement traité par PayPal (Mastercard, Visa, Débit, PayPal ; carte acceptée via PayPal sans compte PayPal). Bella Bay ne conserve pas vos numéros de carte. Petit fournisseur : aucune TPS/TVQ facturée comme telle pour le moment.', en: 'Payment via PayPal (cards accepted through PayPal, no PayPal account needed). No GST/QST charged as such at this time.' },
    { id: 'promo', k: ['promo', 'code', 'rabais', 'reduction', 'discount', 'bella -10'], fr: 'Code BELLA : -10 % selon FAQ/CGV (« tout le panier »), mais des exclusions sont annoncées ailleurs — incohérence signalée. Vérifiez le total au panier avant de payer ; aucune autre promotion n’est confirmée dans ma base.', en: 'Code BELLA: -10% per FAQ/terms, but exclusions are mentioned elsewhere. Check your cart total before paying.' },
    { id: 'livraison', k: ['livraison', 'delai', 'expedition', 'shipping', 'delivery', 'suivi', 'commande'], fr: 'Expédition directe par les fournisseurs, aucun stock local à Laval. Aucun délai précis garanti ; 10 à 25 jours depuis la Chine est indicatif seulement, promis pour aucun produit. Suivi de commande : écrivez avec votre numéro PayPal à ' + CONTACT.email + '.', en: 'Direct supplier shipping, no local stock. No guaranteed delay; 10-25 days is indicative only. For tracking, email your PayPal order number.' },
    { id: 'retours', k: ['retour', 'remboursement', 'echange', 'return', 'refund'], fr: 'Endommagé/défectueux/non conforme : écrivez d’abord avec photo + numéro PayPal — échange, crédit complet ou remboursement, à votre choix. Ne retournez rien avant instruction. Changement d’idée : 14 jours après réception, conditions sur retours.html.', en: 'Damaged/defective/wrong: contact us first with photo + PayPal number — exchange, credit or refund. Change of mind: 14 days after receipt.' },
    { id: 'bb-kids', k: ['bb kids', 'enfant', 'histoire', 'youtube', 'kids', 'story'], fr: 'BB Kids Story sur YouTube @BB_Kids_story : 61 contenus recensés le 10 déc. 2026 (16 vidéos, 45 Shorts). Jeux gratuits : bellabay.ca/jeux-enfants.html ; univers enfants : bellabay.ca/enfants.html.', en: 'BB Kids Story on YouTube @BB_Kids_story: 61 items catalogued Dec 10, 2026. Free games on the site.' },
    { id: 'enfants-produits', k: ['jouet', 'toy'], fr: 'Univers enfants sur enfants.html (jouets et jeux). Je n’ai pas de prix jouet confirmé dans ma base réduite : vérifiez la fiche ou demandez par WhatsApp, je n’invente pas de prix.', en: 'Kids’ universe on enfants.html. No confirmed toy price in my base — check the product page or ask on WhatsApp.' },
    { id: 'espace-etudiant', k: ['espace etudiant', 'progression', 'compte etudiant', 'student area'], fr: 'Espace étudiant sans compte serveur : profil/progression locaux dans votre navigateur, pas de synchronisation entre appareils, 21 modules verrouillés par code local. Signalez tout problème d’accès par courriel.', en: 'Student area has no server account: local browser profile/progress, no cross-device sync.' },
    { id: 'offres', k: ['base', 'pro', 'abonnement', 'subscription', 'prix bella ia', 'prix pinky'], fr: 'Anciens plans retrouvés : PINKY Essentiel/Base 99 $ CAD et Complet/Pro 306 $ CAD, paiement unique, en vente, pas un abonnement (surveillance domicile/déplacements/drones en préparation, non prétendue). Bella IA Simplifiée/Individuelle 9,99 $ CAD/mois ou 99 $/an, Professionnelle/Business 24,99 $/mois ou 249 $/an, taxes en sus, bientôt/liste d’attente, aucun paiement demandé. Enterprise sur demande, montant introuvable.', en: 'Legacy plans found: PINKY Essential/Base CAD 99 and Complete/Pro CAD 306, one-time, on sale, not a subscription. Bella IA Simplified/Individual CAD 9.99/month or 99/year, Professional/Business CAD 24.99/month or 249/year, taxes extra, coming soon/waitlist, no payment requested.' },
    { id: 'pinky', k: ['pinky', 'securite', 'security', 'surveillance'], fr: 'PINKY Security est un pilier distinct du commercial. Aucune certification ni autorisation de sécurité n’est prétendue. Pour toute question : ' + CONTACT.email + '.', en: 'PINKY Security is separate from retail. No security certification is claimed.' },
    { id: 'ambassadrice', k: ['ambassadrice', 'ambassador', 'commission'], fr: 'Programme ambassadrices annoncé sur le site. Modalités à confirmer par écrit avant tout engagement ; aucun achat ne devrait être exigé sans conditions écrites claires.', en: 'Ambassador program is announced on the site. Terms must be confirmed in writing before any commitment.' },
    { id: 'contact', k: ['contact', 'telephone', 'whatsapp', 'courriel', 'email', 'humain', 'service a la clientele'], fr: 'Service à la clientèle : WhatsApp ' + CONTACT.whatsapp + ' (le plus rapide) ou ' + CONTACT.email + '. Pour un suivi, joignez votre numéro de commande PayPal.', en: 'Customer service: WhatsApp ' + CONTACT.whatsapp + ' or ' + CONTACT.email + '. Include your PayPal order number for tracking.' },
    { id: 'bonjour', k: ['bonjour', 'salut', 'hello', 'hi', 'allo'], fr: 'Bonjour ! Je suis Bella IA. Je réponds à partir des données réelles de Bella Bay et je vous dis clairement ce qui reste à confirmer.', en: 'Hello! I am Bella IA. I answer from real Bella Bay data and clearly flag what needs confirmation.' }
  ];
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function detectCategory() {
    if (typeof document === 'undefined') return 'general';
    var s = document.currentScript;
    if (s && s.dataset && s.dataset.bellaCategory) return s.dataset.bellaCategory;
    var el = document.querySelector('[data-bella-category]');
    if (el) return el.getAttribute('data-bella-category');
    var p = location.pathname.toLowerCase();
    var map = [['academie', 'academie'], ['espace-etudiant', 'academie'], ['trousse', 'academie'], ['hair', 'extensions'], ['cils', 'esthetique'], ['beauty', 'maquillage'], ['coffret', 'boutique'], ['enfant', 'bb-kids'], ['jeux', 'bb-kids'], ['bb-kids', 'bb-kids'], ['service', 'reservation'], ['panier', 'achat'], ['commande', 'achat'], ['pinky', 'pinky'], ['bella-ia', 'business']];
    for (var i = 0; i < map.length; i++) if (p.indexOf(map[i][0]) !== -1) return map[i][1];
    return 'general';
  }
  function answer(query, category, lang) {
    lang = lang === 'en' ? 'en' : 'fr';
    var q = ' ' + norm(query) + ' ';
    var best = null, bestScore = 0;
    INTENTS.forEach(function (it) {
      var score = 0;
      it.k.forEach(function (k) { if (q.indexOf(' ' + norm(k)) !== -1 || q.indexOf(norm(k) + ' ') !== -1) score += norm(k).split(' ').length + 1; });
      if (score > bestScore) { bestScore = score; best = it; }
    });
    if (!best || bestScore === 0) {
      return { intent: 'inconnu', text: lang === 'en'
        ? 'I do not have a confirmed answer in my Bella Bay knowledge base, and I will not invent a price, stock level or promotion. Please ask customer service on WhatsApp ' + CONTACT.whatsapp + ' or ' + CONTACT.email + '.'
        : 'Je n’ai pas de réponse confirmée dans ma base Bella Bay, et je n’inventerai ni prix, ni stock, ni promotion. Écrivez au service à la clientèle : WhatsApp ' + CONTACT.whatsapp + ' ou ' + CONTACT.email + '.',
        source: 'garde-fou anti-invention' };
    }
    return { intent: best.id, text: best[lang], source: 'KB Bella Bay 2026-12-10 (catalogue + audit)' };
  }
  function suggestions(category, lang) {
    var c = CATEGORIES[category] || CATEGORIES.general;
    var labels = { cours: ['Voir les 32 cours', 'See the 32 courses'], 'prix-formations': ['Tarifs des formations', 'Course prices'], inscription: ['Comment s’inscrire', 'How to enrol'], trousse: ['Trousse professionnelle', 'Professional kit'], extensions: ['Extensions et prix', 'Extensions and prices'], 'entretien-extensions': ['Entretien des extensions', 'Extension care'], perruques: ['Perruques', 'Wigs'], maquillage: ['Maquillage', 'Makeup'], ongles: ['Ongles', 'Nails'], spa: ['Spa', 'Spa'], coffrets: ['Coffrets cadeaux', 'Gift boxes'], services: ['Services et prix', 'Services and prices'], reservation: ['Réserver', 'Book'], paiement: ['Paiement', 'Payment'], livraison: ['Livraison et délais', 'Shipping'], retours: ['Retours', 'Returns'], promo: ['Code promo', 'Promo code'], 'bb-kids': ['BB Kids Story', 'BB Kids Story'], 'enfants-produits': ['Jouets et jeux', 'Toys and games'], offres: ['Offres Base et Pro', 'Base and Pro offers'], pinky: ['PINKY Security', 'PINKY Security'], contact: ['Parler à une personne', 'Talk to a person'], 'prix-formation-coiffure': ['Prix formation Coiffure', 'Hair program price'], 'prix-formation-esthetique': ['Prix formation Esthétique', 'Esthetics price'], 'prix-formation-maquillage': ['Prix formation Maquillage', 'Makeup price'] };
    return c.suggest.map(function (id) { return { id: id, label: (labels[id] || [id, id])[lang === 'en' ? 1 : 0] }; });
  }
  var api = { answer: answer, suggestions: suggestions, detectCategory: detectCategory, categories: CATEGORIES, contact: CONTACT };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;
  var script = document.currentScript;
  var category = detectCategory();
  var lang = (script && script.dataset && script.dataset.bellaLang) || (document.documentElement.lang || 'fr').slice(0, 2);
  if (lang !== 'en') lang = 'fr';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function mount() {
    if (document.getElementById('bella-ia-root')) return;
    var root = el('div'); root.id = 'bella-ia-root'; root.setAttribute('data-category', category);
    var btn = el('button', 'bella-ia-fab', 'Bella IA'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Bella IA');
    var panel = el('section', 'bella-ia-panel'); panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Bella IA');
    var head = el('header', 'bella-ia-head');
    head.appendChild(el('strong', '', 'Bella IA'));
    head.appendChild(el('span', 'bella-ia-cat', (CATEGORIES[category] || CATEGORIES.general)[lang]));
    var langBtn = el('button', 'bella-ia-lang', lang === 'fr' ? 'EN' : 'FR');
    var close = el('button', 'bella-ia-close', '×'); close.setAttribute('aria-label', lang === 'fr' ? 'Fermer' : 'Close');
    head.appendChild(langBtn); head.appendChild(close);
    var log = el('div', 'bella-ia-log'); log.setAttribute('aria-live', 'polite');
    var sugg = el('div', 'bella-ia-sugg');
    var form = el('form', 'bella-ia-form');
    var input = el('input'); input.type = 'text'; input.autocomplete = 'off';
    input.placeholder = lang === 'fr' ? 'Posez votre question…' : 'Ask your question…';
    var send = el('button', '', lang === 'fr' ? 'Envoyer' : 'Send'); send.type = 'submit';
    form.appendChild(input); form.appendChild(send);
    panel.appendChild(head); panel.appendChild(log); panel.appendChild(sugg); panel.appendChild(form);
    root.appendChild(panel); root.appendChild(btn); document.body.appendChild(root);
    function say(text, who) { var m = el('p', 'bella-ia-msg bella-ia-' + who, text); log.appendChild(m); log.scrollTop = log.scrollHeight; }
    function renderSugg() {
      sugg.innerHTML = '';
      suggestions(category, lang).forEach(function (s) {
        var b = el('button', 'bella-ia-chip', s.label);
        b.addEventListener('click', function () { ask(s.label); });
        sugg.appendChild(b);
      });
    }
    function ask(q) { say(q, 'user'); var r = answer(q, category, lang); say(r.text, 'bot'); }
    say((CATEGORIES[category] || CATEGORIES.general).greet[lang], 'bot'); renderSugg();
    btn.addEventListener('click', function () {
      panel.hidden = !panel.hidden; btn.setAttribute('aria-expanded', String(!panel.hidden));
      if (!panel.hidden) input.focus();
    });
    close.addEventListener('click', function () { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); });
    langBtn.addEventListener('click', function () {
      lang = lang === 'fr' ? 'en' : 'fr'; langBtn.textContent = lang === 'fr' ? 'EN' : 'FR';
      input.placeholder = lang === 'fr' ? 'Posez votre question…' : 'Ask your question…';
      say((CATEGORIES[category] || CATEGORIES.general).greet[lang], 'bot'); renderSugg();
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); if (!input.value.trim()) return; ask(input.value.trim()); input.value = ''; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; btn.focus(); } });
    window.BellaIA = { answer: function (q) { return answer(q, category, lang); }, setCategory: function (c) { if (CATEGORIES[c]) { category = c; root.setAttribute('data-category', c); say(CATEGORIES[c].greet[lang], 'bot'); renderSugg(); } }, setLang: function (l) { lang = l === 'en' ? 'en' : 'fr'; renderSugg(); } };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
