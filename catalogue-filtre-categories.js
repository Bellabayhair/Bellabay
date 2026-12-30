/* Bella Bay — filtre catégories catalogue.html?cat=slug
   À insérer dans catalogue.html juste avant </body> (ou <script src="catalogue-filtre-categories.js"></script>).
   Sans ?cat= : catalogue complet inchangé. Avec ?cat= : seuls les articles de la
   catégorie cliquée restent visibles; aucun article = message honnête « en
   préparation » + retour catégories, jamais les perles par défaut.
   Visuel verrouillé : aucun style existant modifié, bannière en ligne seulement. */
(function () {
  var cat = new URLSearchParams(location.search).get('cat');
  if (!cat) return;
  // slug: [libellé affiché, mots-clés titre+catégorie, exclusions]
  var MAP = {
    'vetements-homme': ['Vêtements homme', ['veston marine', 'chemise blanche', 'souliers cuir', 'montre homme', 'portefeuille cuir', 'lunettes soleil'], ['ado', 'bebe']],
    'vetements-femme': ['Vêtements femme', ['robe de soiree', 'blouse satin', 'blazer noir', 'escarpins', 'sac a main', 'foulard soie'], ['ado', 'bebe']],
    'vetements': ['Vêtements', ['femmes · hommes'], []],
    'vetements-enfant': ['Vêtements enfants', ['robe ado', 'veston ado', 'robe bebe', 'barboteuse', 'ensemble nouveau-ne'], []],
    'enfants': ['Enfants', ['ados · enfants · bebes'], []],
    'ado': ['Ados', ['ado'], []],
    'bebe': ['Bébés', ['bebe', 'nouveau-ne', 'biberon', 'poussette'], []],
    'bb-clothing': ['BB Clothing — collection hiver', ['femmes · hommes', 'ados · enfants'], []],
    'bb-everyday': ['BB Everyday', ['animaux · maison · cuisine'], []],
    'bijouterie': ['Bijouterie', ['bijouterie'], []],
    'colliers': ['Colliers', ['collier', 'pendentif'], ['chien', 'laisse']],
    'bagues': ['Bagues', ['bague'], []],
    'boucles-d-oreilles': ["Boucles d'oreilles", ['boucles'], []],
    'bracelets': ['Bracelets', ['bracelet'], []],
    'piercings': ['Piercings', ['piercing'], []],
    'parfum': ['Parfumerie', ['parfum'], []],
    'parfum-femme': ['Parfum femme', ['parfum or rose', 'parfum rose poudre'], []],
    'parfum-homme': ['Parfum homme', ['parfum noir'], []],
    'coffrets-parfum': ['Coffrets parfum', ['coffret 3 parfums'], []],
    'coffrets': ['Coffrets', ['coffret'], []],
    'coffrets-enfants': ['Coffrets enfants', ['coffret'], []],
    'ongles': ['Onglerie', ['onglerie'], []],
    'maquillage': ['Maquillage', ['maquillage'], []],
    'coiffure': ['Coiffure', ['coiffure'], []],
    'esthetique': ['Esthétique', ['esthetique'], []],
    'cosmetologie': ['Cosmétologie', ['cosmetologie'], []],
    'extensions': ['Extensions', ['extension'], []],
    'accessoires-beaute': ['Accessoires beauté', ['onglerie'], []],
    'brosses': ['Brosses', ['brosse'], []], 'peignes': ['Peignes', ['peigne'], []],
    'ciseaux': ['Ciseaux', ['ciseaux'], []], 'outils-coiffure': ['Outils coiffure', ['coiffure'], []],
    'trousse-academy': ['Trousse Academy', ['trousse'], []],
    'articles': ['Articles', ['sac a main', 'lunettes', 'portefeuille', 'montre'], []],
    'sacs': ['Sacs', ['sac a main', 'sac a dos'], []],
    'lunettes': ['Lunettes', ['lunettes'], []],
    'portefeuilles': ['Portefeuilles', ['portefeuille'], []],
    'montres': ['Montres', ['montre'], []],
    'articles-accessoires': ['Accessoires', ['foulard', 'lunettes', 'portefeuille'], []],
    'animaux': ['Animaux', ['lit chien', 'arbre a chat', 'bols animaux', 'collier et laisse'], []],
    'chiens': ['Chiens', ['chien'], []], 'chats': ['Chats', ['chat'], []],
    'animaux-accessoires': ['Accessoires animaux', ['lit chien', 'arbre a chat', 'bols animaux', 'collier et laisse'], []],
    'animaux-jouets': ['Jouets animaux', ['jouet animaux'], []],
    'maison': ['Maison', ['coussin', 'lampe cristal', 'table marbre', 'literie', 'diffuseur'], []],
    'maison-deco': ['Maison / déco', ['coussin', 'lampe cristal', 'table marbre', 'literie', 'diffuseur'], []],
    'decor': ['Décor', ['coussin', 'lampe cristal', 'diffuseur'], []],
    'chambre': ['Chambre', ['literie', 'coussin'], []],
    'salle-de-bain': ['Salle de bain', ['sels de bain'], []],
    'rangement': ['Rangement', ['rangement'], []],
    'cuisine': ['Cuisine', ['marmite', 'couteaux', 'tasses espresso'], []],
    'couteaux-bella-bay': ['Couteaux Bella Bay', ['couteaux'], []],
    'appareils': ['Appareils cuisine', ['appareil'], []],
    'ustensiles': ['Ustensiles', ['ustensile', 'couteaux'], []],
    'mijoteuse': ['Mijoteuse', ['mijoteuse', 'marmite'], []],
    'meubles': ['Meubles', ['table marbre', 'lampe cristal', 'literie', 'coussin'], []],
    'meubles-meubles': ['Meubles', ['table marbre', 'lampe cristal', 'literie', 'coussin'], []],
    'tables': ['Tables', ['table'], []],
    'vaisselle': ['Vaisselle', ['tasses espresso'], []],
    'art-de-la-table': ['Art de la table', ['tasses espresso', 'table marbre'], []],
    'cafe': ['Café Bella Bay', ['matcha', 'cafe', 'the', 'patisserie'], []],
    'tasses': ['Tasses', ['tasses'], []],
    'beaute': ['Beauté', ['onglerie', 'parfumerie'], []],
    'sport': ['Sport', ['sport', 'yoga', 'halteres'], []],
    'yoga': ['Yoga', ['yoga'], []], 'musculation': ['Musculation', ['halteres'], []],
    'electronique': ['Électronique', ['electronique'], []],
    'bureau-voyage': ['Bureau / voyage', ['bureau', 'voyage'], []],
    'hiver': ['Hiver', ['manteau', 'tuque', 'gants', 'bottes'], []],
    'manteau-femme': ['Manteau femme', ['manteau femme'], []],
    'manteau-homme': ['Manteau homme', ['manteau homme'], []],
    'tuque-bb': ['Tuque BB', ['tuque'], []], 'foulard-premium': ['Foulard premium', ['foulard'], []],
    'gants-hiver': ['Gants hiver', ['gants'], []], 'bottes-hiver': ['Bottes hiver', ['bottes'], []],
    'chandail-laine': ['Chandail laine', ['chandail'], []]
  };
  function norm(t) {
    return (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  var rule = MAP[cat];
  var label = rule ? rule[0] : cat.replace(/-/g, ' ');
  var inc = rule ? rule[1] : [norm(label)];
  var exc = rule ? rule[2] : [];
  var shown = 0, total = 0;
  document.querySelectorAll('h3').forEach(function (h) {
    var card = h, hops = 0;
    while (card.parentElement && hops < 6) {
      var p = card.parentElement;
      if (p.querySelectorAll('h3').length !== 1) break;
      card = p; hops++;
    }
    var text = norm(card.textContent);
    total++;
    var ok = inc.some(function (k) { return text.indexOf(norm(k)) !== -1; }) &&
             !exc.some(function (k) { return text.indexOf(norm(k)) !== -1; });
    card.style.display = ok ? '' : 'none';
    if (ok) shown++;
  });
  var banner = document.createElement('div');
  banner.setAttribute('role', 'status');
  banner.style.cssText = 'margin:16px auto;max-width:900px;padding:14px 18px;border:2px solid #c9a24b;border-radius:14px;text-align:center;font-family:inherit';
  banner.innerHTML = '<strong>' + label + '</strong> — ' +
    (shown ? shown + ' article(s) de cette catégorie (en préparation, confirmation fournisseur requise avant encaissement).'
           : 'rayon en préparation : aucun article de cette catégorie n’est encore affiché, rien d’autre ne le remplace.') +
    ' <a href="centre-achat.html#categories">← Retour aux catégories</a> · <a href="catalogue.html">Tout le catalogue</a>';
  var h1 = document.querySelector('h1');
  if (h1 && h1.parentElement) h1.parentElement.insertBefore(banner, h1.nextSibling);
  else document.body.insertBefore(banner, document.body.firstChild);
  document.title = label + ' — Catalogue Bella Bay';
})();
