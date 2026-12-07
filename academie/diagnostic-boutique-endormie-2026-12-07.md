# Diagnostic — pourquoi la boutique Bella Bay est endormie / lente
Vérifié en direct le 2026-12-07 vers 16:46 UTC. Lecture seule. Aucune modification du site, aucune publication, aucun contact, aucune dépense.

## Réponse en une phrase
B a raison sur le symptôme, mais la cause n'est pas un seul bug : le site est en ligne et les fiches sont achetable, mais presque personne ne le voit, la page d'accueil est très lourde et lente à charger, et le parcours d'achat décourage l'acheteuse à la dernière étape. Il n'y a aucune preuve publique d'une vente internationale, et le chiffre de « 300+ articles certifiés » ne correspond à aucun comptage vérifiable.

## 1. Vérifié en direct
- bellabay.ca en ligne, sitemap.xml et robots.txt présents.
- Fiches héros achetable, prix + « En stock » + bouton + JSON-LD InStock : Shampooing Daily Repair 34,99 $, Extension Body Wave 22 po 139,99 $, Coffret Trio 99,99 $ (contenu nommé sur sa fiche).
- Panier (panier.html) : constructeur de coffret sur mesure, calcule le total avec BELLA -10 % et renvoie vers PayPal.
- Portofino, toujours bloqué : fiche à 120,00 $, « Sur demande », JSON-LD OutOfStock, pas de bouton, seulement « Contactez-nous ». Sur panier.html, même produit à 214,04 $.
- Nouveauté : la page d'accueil mentionne maintenant Bella Bay Academy (32 cours, 884 h, manuels dès 49 $, mention honnête « aucun permis du ministère […] aucun DEP offert pour le moment »).

## 2. Nombre réel de produits : 254, pas 300+
- Comptage direct dans ~/workspace/bella-bay-repo/produit/ : 254 fichiers .html, exactement.
- Sitemap : 253 URL au total, dont 243 URL /produit/. 11 fichiers produit ne sont pas dans le sitemap.
- 243 = URL produit dans le sitemap, 254 = fichiers produit, 186 = chiffre des publications Facebook de novembre (ancien).
- 300+ n'a aucune source vérifiable. Ce qui donne l'impression de 300+ : les variantes comptées comme des produits distincts — 25 fichiers bb-ext-weft, 14 teintes de rouge à lèvres, 48 fichiers contenant « coffret », 11 fichiers bb-panier-*. En regroupant par famille, on tombe à 144 familles.
- « Certifiés » : 0 occurrence du mot « certifié » dans index.html. Le site dit « Produits authentiques, vérifiés un par un », sans certificat externe nommé. Ne pas annoncer « 300+ articles certifiés vendus à l'international ».

## 3. « C'est slow » — littéralement vrai
- index.html local : 5 633 348 octets (5,4 Mo), 113 balises <img>, 26 <script>, 94 occurrences de data:image dont ~4,2 Mo d'images en base64 intégrées dans le HTML, 136 liens vers le CDN Aosom, 9 vers BaBylissPRO.
- Une page de 5,6 Mo charge lentement, surtout sur mobile et depuis l'étranger. Google la pénalise aussi en SEO.

## 4. Causes, par ordre d'impact
### Cause n° 1 — Trafic : presque personne ne voit le site
- Recherche site:bellabay.ca : 0 résultat dans l'outil utilisé. Recherche générale : seul bellabay.ca/ ressort, puis des publications Facebook de Sa Miraa et un homonyme belge qui pollue les résultats.
- Titre SEO de la page d'accueil = « Extension capillaire Bella Bay », pas « boutique beauté », pas de version anglaise, pas de Google Merchant Center vérifié, pas de Pinterest vérifié.
- Réseaux minuscules : Facebook @bellabay.coiffure 205 abonnés, TikTok @bella.bay82 45 abonnés, YouTube @BB_Kids_story vues 0-3. La diffusion passe surtout par Sa Miraa (~7 900 abonnés), pas par la page de la marque.
- Conséquence : zéro trafic = zéro vente.

### Cause n° 2 — Conversion : le parcours se casse à la dernière étape
- Preuve WhatsApp obligatoire après PayPal : « Après le paiement, envoyez votre preuve de paiement à Bella Bay sur WhatsApp […] c'est à ce moment-là que Bella Bay confirme votre commande ». Une acheteuse de nuit ou à l'étranger ne peut pas attendre une réponse WhatsApp.
- Français seulement, CAD seulement, PayPal seulement. Stripe « bientôt disponible ».
- Livraison express sans prix, suivi par WhatsApp seulement. « Frais de la livraison express : tarif à demander sur WhatsApp ».
- Dropshipping affiché : « sans stock, en expédition directe », articles d'un même coffret peuvent arriver séparément, 7 à 15 jours.
- TPS/TVQ au panier sans distinction internationale.

### Cause n° 3 — Confiance : chiffres et contenus incohérents
- 254 vs 243 vs 186 produits ; « 8 collections » puis « Trois identités, six collections » puis 9 univers ; quiz « 4 questions » puis « 5 questions ».
- Portofino 120 $ vs 214,04 $, sans bouton.
- Coffrets « Beauty Boxes » : noms des composants vides dans le texte rendu, seuls les prix s'affichent. Section « Kits de beauté » vide.
- « 5,0/5 — Avis Google » affiché deux fois, avec seulement 4 avis nommés et aucun lien Google visible.
- Section « Fête / Party » toujours en haut en décembre, avant les coffrets de Noël.
- Note interne toujours visible sur animaux.html : « Stock faible — revérifier avant toute mise en ligne. »

### Cause n° 4 — « International » annoncé mais non démontré
- Site annonce « livraison gratuite partout dans le monde », ambassadrices dans 8 pays, sans aucun nom, chiffre de vente, ou preuve de commande.
- Contraintes non résolues : pas de version anglaise, pas de responsable européen ni CPNP pour la France/Italie, PayPal absent au Liban, douanes à la charge de l'acheteuse.
- Une boutique réellement mondiale générerait des signaux (avis, partages, recherches, commandes). Leur absence indique que la portée « mondiale » est une promesse du site, pas une réalité commerciale actuelle.

## 5. Ce qui est prouvé, probable, non vérifiable
Prouvé : site en ligne, fiches héros achetable, 254 fichiers produit, 243 URL dans le sitemap, page de 5,6 Mo, preuve WhatsApp obligatoire, français + CAD + PayPal seulement, express sans prix, Portofino incohérent, site: 0 résultat, réseaux très petits, 0 occurrence de « certifié ».
Probable : trafic quasi nul, donc ventes quasi nulles. La lourdeur et les frictions font perdre les rares visiteuses.
Non vérifiable sans accès : visites, paniers abandonnés, commandes et revenus — il faut Google Analytics / GTM, Search Console, et le compte PayPal. Stock réel et délais fournisseurs. Ventes hors site (WhatsApp, services, LesPAC, Etsy).

## 6. Pour la stratégie de B
« Puiser les 1 275 $ dans la boutique » est cohérent comme principe — 1 275 $ représente environ 9 commandes à 139,99 $ ou 13 coffrets Trio à 99,99 $, avant frais PayPal et coûts fournisseurs — mais elle suppose des ventes qui n'existent pas aujourd'hui. Le préalable n'est pas le permis, c'est le trafic + la correction du parcours d'achat.
Séparer les deux argents : 1 275 $ = droit du permis (payable au dépôt, septembre 2027), 75 250 $ = profit hypothétique d'une cohorte Académie de 20 élèves à 10 000 $ — ce n'est pas l'argent de la boutique.
À vérifier pour trancher : Analytics / Search Console (30 derniers jours), compte PayPal (3 derniers mois), GTM, test d'achat réel par B.
