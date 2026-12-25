(() => {
  'use strict';

  const STORE_KEY = 'pinkySecurityAppV1';
  const NORD_VPN = 'https://go.nordvpn.net/aff_c?offer_id=15&aff_id=163543&url_id=902';
  const NORD_PASS = 'https://go.nordpass.io/aff_c?offer_id=488&aff_id=163543&url_id=9356';

  const I18N = {
    fr: {
      skip:'Aller au contenu', install:'Installer', heroEyebrow:'Protection numérique et alertes publiques',
      heroTitle:'Votre tableau de bord Pinky, sur téléphone et ordinateur',
      heroText:'Alertes météo officielles, séismes récents, vérification de liens suspects et partenaires de sécurité. Pinky affiche les sources et les heures de mise à jour; elle ne remplace jamais les services d’urgence.',
      seeAlerts:'Voir les alertes', checkLink:'Vérifier un lien', openBellaIa:'Ouvrir Bella IA',
      weatherAlerts:'Alertes météo affichées', recentQuakes:'Séismes récents affichés', localChecks:'Vérifications sur cet appareil',
      honestTitle:'Ce que Pinky V1 fait vraiment',
      honest1:'Elle lit des sources publiques gratuites et cite leur origine.',
      honest2:'Elle vérifie localement les liens et messages suspects, sans envoyer leur contenu à Bella Bay.',
      honest3:'Elle ne surveille ni domicile, ni téléphone, ni déplacements; aucune caméra, aucun drone, aucune certification prétendue.',
      honest4:'En danger immédiat, appelez le 911. Pour une fraude, contactez d’abord votre banque ou PayPal au numéro officiel.',
      honest5:'Pinky Security est un logiciel Bella Bay (tableau de bord, alertes publiques, vérificateur de liens) : ni une agence de sécurité privée, ni un système d’alarme certifié.',
      existingTitle:'Outils Pinky déjà sur Bella Bay',
      existingText:'L’outil Pinky existant et les forfaits restent disponibles séparément. Cette application V1 ajoute le tableau de bord public et l’installation PWA.',
      existingApp:'Ouvrir l’outil Pinky existant', plans:'Voir Pinky Security',
      officialSources:'Sources officielles publiques', alertsTitle:'Alertes et séismes', refresh:'Actualiser',
      weatherTitle:'Alertes météo — Environnement et Changement climatique Canada', province:'Province ou territoire',
      weatherCredit:'Source : Environnement et Changement climatique Canada, données ouvertes du Service météorologique du Canada (GeoMet). Vérifiez toujours l’alerte complète à la source officielle.',
      quakesTitle:'Séismes récents', world:'Monde · USGS',
      quakeCredit:'Sources : Séismes Canada (Ressources naturelles Canada) et U.S. Geological Survey. Les magnitudes et lieux sont ceux publiés par la source et peuvent être révisés.',
      localAnalysis:'Analyse locale, aucun envoi du contenu', checkerTitle:'Vérificateur de liens Pinky',
      checkerIntro:'Collez un lien ou un message suspect. Pinky compare les adresses aux contacts officiels Bella Bay et signale les raccourcisseurs, imitations, adresses IP, liens non HTTPS et demandes dangereuses. Le verdict est prudent, jamais une garantie.',
      checkLabel:'Lien ou message à vérifier', analyze:'Analyser', clear:'Effacer', goldenTitle:'Règles d’or',
      golden1:'Ne donnez jamais un code de vérification reçu par texto ou courriel.',
      golden2:'Tapez vous-même l’adresse officielle. Pour Bella Bay : bellabay.ca.',
      golden3:'Urgence + cartes-cadeaux, cryptomonnaie ou virement à un inconnu = arrêtez.',
      partnersEyebrow:'Partenaires de sécurité', partnersTitle:'Protéger vos comptes et votre connexion',
      affiliateDisclosure:'Transparence : les liens NordVPN et NordPass ci-dessous sont des liens d’affiliation officiels. Si vous achetez par ces liens, Bella Bay peut recevoir une commission, sans coût supplémentaire annoncé pour vous. Les prix et conditions sont ceux du marchand au moment de l’achat.',
      offersTitle:'Choisir Pinky Security',
      offersIntro:'Le tableau de bord public et le vérificateur de cette V1 sont gratuits. Les forfaits Pinky ajoutent le guide, les alertes par courriel et l’accompagnement humain. Paiement unique par PayPal sur la page officielle; activation par courriel après le paiement.',
      essentialBadge:'Protection quotidienne', completeBadge:'Protection et accompagnement',
      oneTime:'Paiement unique · aucun frais mensuel Pinky',
      essential1:'Application Pinky installable', essential2:'Guide de sécurité Pinky envoyé après le paiement',
      essential3:'Alertes arnaques et fraudes par courriel', essential4:'Liste de vérification pour achats en ligne',
      essential5:'Vérification de courriels et messages suspects', essential6:'Assistance par courriel',
      complete1:'Tout l’Essentiel', complete2:'Session personnalisée de vérification de sécurité en appel vidéo',
      complete3:'Alertes et assistance prioritaires', complete4:'Revue de sécurité annuelle',
      complete5:'Aide pas à pas en cas de piratage ou de fraude',
      complete6:'Paramètres et conseils pour la protection des enfants en ligne',
      complete7:'Mises à jour du guide incluses',
      buyEssential:'Choisir l’Essentiel — 99 $', buyComplete:'Choisir le Complet — 306 $',
      purchasePath:'Parcours : choisissez un forfait, payez par PayPal sur bellabay.ca, puis recevez l’activation et le guide par courriel. Le total final est celui affiché à la caisse PayPal.',
      privacy:'Confidentialité', returns:'Retours', nordTitle:'Partenaires Nord Security',
      nordVpnText:'Service VPN de Nord Security pour chiffrer votre connexion, surtout sur les réseaux Wi-Fi publics.',
      nordPassText:'Gestionnaire de mots de passe de Nord Security pour éviter de réutiliser le même mot de passe partout.',
      seeNordVpn:'Voir NordVPN #pub', seeNordPass:'Voir NordPass #pub',
      bellaIaText:'Une question beauté, boutique ou Academy? Ouvrez Bella IA sur le site officiel Bella Bay. Pour une fraude ou un compte compromis, suivez d’abord les étapes d’urgence et contactez votre banque ou PayPal.',
      onDevice:'Sur cet appareil seulement', historyTitle:'Historique et installation',
      checksHistory:'Historique des vérifications',
      historyPrivacy:'Conservé dans le stockage local de ce navigateur. Bella Bay ne reçoit pas cet historique. Vous pouvez l’effacer en tout temps.',
      clearHistory:'Tout effacer', installTitle:'Télécharger / installer Pinky',
      installText:'Pinky V1 est une application web installable (PWA) : aucun magasin d’applications requis. Sur Android ou ordinateur, utilisez le bouton Installer lorsqu’il est offert. Sur iPhone ou iPad, ouvrez cette page dans Safari, touchez Partager, puis « Sur l’écran d’accueil ».',
      limitsTitle:'Limites honnêtes de la V1',
      limit1:'Aucun compte Pinky, aucune notification push et aucune synchronisation entre appareils dans cette V1.',
      limit2:'Les alertes publiques dépendent des sources officielles; si une source ne répond pas, Pinky le dit et donne le lien officiel.',
      limit3:'Aucune certification, aucune surveillance en direct et aucun service d’urgence ne sont prétendus.',
      navHome:'Accueil', navAlerts:'Alertes', navChecker:'Vérifier', navPartners:'Partenaires', navHistory:'Historique',
      online:'En ligne', offline:'Hors ligne — fonctions locales seulement', neverRefreshed:'Pas encore actualisé',
      refreshed:'Actualisé', loadingWeather:'Chargement des alertes météo officielles…',
      loadingQuakes:'Chargement des séismes récents…',
      weatherEmpty:'Aucune alerte météo retournée par la source pour cette sélection au moment de la vérification.',
      quakeEmpty:'Aucun séisme retourné par la source au moment de la vérification.',
      sourceUnavailable:'Source temporairement indisponible dans l’application. Aucune alerte n’est inventée. Consultez la source officielle :',
      staleCopy:'Dernière copie locale, possiblement périmée — vérifiez la source officielle.',
      weatherSource:'Source : ECCC / GeoMet', canadaSource:'Source : Séismes Canada', usgsSource:'Source : USGS',
      fetchedAt:'récupéré à', published:'Publié', expires:'Expire', area:'Zone', details:'Détails officiels',
      magnitude:'Magnitude', depth:'Profondeur', officialPage:'Page officielle',
      enterSomething:'Collez d’abord un lien ou un message à vérifier.',
      verdictOk:'Aucun signal d’alerte majeur détecté', verdictWarn:'Prudence — signaux à vérifier',
      verdictBad:'Danger probable — ne cliquez pas et ne payez pas',
      score:'Score de prudence', officialBella:'Adresse officielle Bella Bay reconnue.',
      officialNord:'Lien partenaire Nord officiel reconnu.', shortener:'Raccourcisseur de lien : destination cachée.',
      ipAddress:'Adresse IP au lieu d’un nom de domaine.', notHttps:'Lien non HTTPS : connexion non chiffrée.',
      punycode:'Nom de domaine encodé (punycode) : risque d’imitation visuelle.',
      atSign:'Symbole @ dans l’adresse : la vraie destination peut être masquée.',
      lookalike:'Imitation possible d’une marque ou de Bella Bay.',
      unknownDomain:'Domaine non reconnu par Pinky : vérifiez-le par un canal officiel indépendant.',
      urgency:'Langage d’urgence ou de menace.', codeRequest:'Demande de code de vérification ou de mot de passe.',
      moneyRequest:'Demande d’argent inhabituelle (cartes-cadeaux, crypto, virement).',
      accountThreat:'Menace de fermeture ou de blocage de compte.',
      noUrl:'Aucun lien détecté; analyse du texte seulement.',
      nextSteps:'Prochaines étapes : ne répondez pas sous pression, tapez l’adresse officielle vous-même, et contactez l’organisme au numéro officiel si de l’argent ou un compte est en jeu.',
      historyEmpty:'Aucune vérification enregistrée sur cet appareil.',
      installReady:'L’installation est offerte par ce navigateur.',
      installManual:'Si aucun bouton d’installation n’apparaît : Android/Chrome → menu ⋮ → Installer l’application ou Ajouter à l’écran d’accueil. iPhone/Safari → Partager → Sur l’écran d’accueil. Ordinateur/Chrome ou Edge → icône d’installation dans la barre d’adresse.',
      installed:'Pinky semble déjà installée ou ouverte en mode application.'
    },
    en: {
      skip:'Skip to content', install:'Install', heroEyebrow:'Digital protection and public alerts',
      heroTitle:'Your Pinky dashboard, on phone and computer',
      heroText:'Official weather alerts, recent earthquakes, suspicious-link checks and security partners. Pinky shows sources and update times; it never replaces emergency services.',
      seeAlerts:'See alerts', checkLink:'Check a link', openBellaIa:'Open Bella IA',
      weatherAlerts:'Weather alerts shown', recentQuakes:'Recent earthquakes shown', localChecks:'Checks on this device',
      honestTitle:'What Pinky V1 really does',
      honest1:'It reads free public sources and cites their origin.',
      honest2:'It checks suspicious links and messages locally, without sending their contents to Bella Bay.',
      honest3:'It does not monitor a home, phone or movements; no camera, no drone, no claimed certification.',
      honest4:'In immediate danger, call 911. For fraud, contact your bank or PayPal first at the official number.',
      honest5:'Pinky Security is Bella Bay software (dashboard, public alerts, link checker): neither a private security agency nor a certified alarm system.',
      existingTitle:'Pinky tools already on Bella Bay',
      existingText:'The existing Pinky tool and plans remain available separately. This V1 app adds the public dashboard and PWA installation.',
      existingApp:'Open the existing Pinky tool', plans:'See Pinky Security',
      officialSources:'Official public sources', alertsTitle:'Alerts and earthquakes', refresh:'Refresh',
      weatherTitle:'Weather alerts — Environment and Climate Change Canada', province:'Province or territory',
      weatherCredit:'Source: Environment and Climate Change Canada, Meteorological Service of Canada open data (GeoMet). Always check the full alert at the official source.',
      quakesTitle:'Recent earthquakes', world:'World · USGS',
      quakeCredit:'Sources: Earthquakes Canada (Natural Resources Canada) and the U.S. Geological Survey. Magnitudes and locations are as published by the source and may be revised.',
      localAnalysis:'Local analysis, contents are not sent', checkerTitle:'Pinky link checker',
      checkerIntro:'Paste a suspicious link or message. Pinky compares addresses with official Bella Bay contacts and flags shorteners, impersonations, IP addresses, non-HTTPS links and dangerous requests. The verdict is cautious, never a guarantee.',
      checkLabel:'Link or message to check', analyze:'Analyze', clear:'Clear', goldenTitle:'Golden rules',
      golden1:'Never share a verification code received by text or email.',
      golden2:'Type the official address yourself. For Bella Bay: bellabay.ca.',
      golden3:'Urgency + gift cards, cryptocurrency or a transfer to a stranger = stop.',
      partnersEyebrow:'Security partners', partnersTitle:'Protect your accounts and connection',
      affiliateDisclosure:'Transparency: the NordVPN and NordPass links below are official affiliate links. If you buy through them, Bella Bay may receive a commission, with no extra cost announced for you. Prices and terms are the merchant’s at purchase time.',
      offersTitle:'Choose Pinky Security',
      offersIntro:'This V1 public dashboard and checker are free. Pinky plans add the guide, email alerts and human support. One-time PayPal payment on the official page; activation by email after payment.',
      essentialBadge:'Everyday protection', completeBadge:'Protection and support',
      oneTime:'One-time payment · no Pinky monthly fee',
      essential1:'Installable Pinky app', essential2:'Pinky security guide sent after payment',
      essential3:'Scam and fraud alerts by email', essential4:'Online-shopping safety checklist',
      essential5:'Suspicious email and message checks', essential6:'Email support',
      complete1:'Everything in Essential', complete2:'Personalized security-check session by video call',
      complete3:'Priority alerts and support', complete4:'Annual security review',
      complete5:'Step-by-step help after hacking or fraud',
      complete6:'Settings and advice for children’s online protection',
      complete7:'Guide updates included',
      buyEssential:'Choose Essential — $99', buyComplete:'Choose Complete — $306',
      purchasePath:'Path: choose a plan, pay by PayPal on bellabay.ca, then receive activation and the guide by email. The final total is the one shown at PayPal checkout.',
      privacy:'Privacy', returns:'Returns', nordTitle:'Nord Security partners',
      nordVpnText:'Nord Security VPN service to encrypt your connection, especially on public Wi-Fi.',
      nordPassText:'Nord Security password manager so you do not reuse the same password everywhere.',
      seeNordVpn:'See NordVPN #ad', seeNordPass:'See NordPass #ad',
      bellaIaText:'A beauty, boutique or Academy question? Open Bella IA on the official Bella Bay site. For fraud or a compromised account, follow emergency steps first and contact your bank or PayPal.',
      onDevice:'On this device only', historyTitle:'History and installation',
      checksHistory:'Check history',
      historyPrivacy:'Stored in this browser’s local storage. Bella Bay does not receive this history. You can erase it at any time.',
      clearHistory:'Erase all', installTitle:'Download / install Pinky',
      installText:'Pinky V1 is an installable web app (PWA): no app store required. On Android or computer, use the Install button when offered. On iPhone or iPad, open this page in Safari, tap Share, then “Add to Home Screen.”',
      limitsTitle:'Honest V1 limits',
      limit1:'No Pinky account, no push notifications and no sync between devices in this V1.',
      limit2:'Public alerts depend on official sources; if a source does not respond, Pinky says so and gives the official link.',
      limit3:'No certification, live surveillance or emergency service is claimed.',
      navHome:'Home', navAlerts:'Alerts', navChecker:'Check', navPartners:'Partners', navHistory:'History',
      online:'Online', offline:'Offline — local features only', neverRefreshed:'Not refreshed yet',
      refreshed:'Refreshed', loadingWeather:'Loading official weather alerts…',
      loadingQuakes:'Loading recent earthquakes…',
      weatherEmpty:'No weather alert returned by the source for this selection at check time.',
      quakeEmpty:'No earthquake returned by the source at check time.',
      sourceUnavailable:'Source temporarily unavailable in the app. No alert is invented. Check the official source:',
      staleCopy:'Last local copy, possibly out of date — check the official source.',
      weatherSource:'Source: ECCC / GeoMet', canadaSource:'Source: Earthquakes Canada', usgsSource:'Source: USGS',
      fetchedAt:'fetched at', published:'Published', expires:'Expires', area:'Area', details:'Official details',
      magnitude:'Magnitude', depth:'Depth', officialPage:'Official page',
      enterSomething:'Paste a link or message to check first.',
      verdictOk:'No major warning signal detected', verdictWarn:'Caution — signals to verify',
      verdictBad:'Likely danger — do not click or pay',
      score:'Caution score', officialBella:'Official Bella Bay address recognized.',
      officialNord:'Official Nord partner link recognized.', shortener:'Link shortener: hidden destination.',
      ipAddress:'IP address instead of a domain name.', notHttps:'Non-HTTPS link: unencrypted connection.',
      punycode:'Encoded domain name (punycode): visual impersonation risk.',
      atSign:'@ symbol in the address: the real destination may be masked.',
      lookalike:'Possible impersonation of a brand or Bella Bay.',
      unknownDomain:'Domain not recognized by Pinky: verify it through an independent official channel.',
      urgency:'Urgency or threat language.', codeRequest:'Request for a verification code or password.',
      moneyRequest:'Unusual money request (gift cards, crypto, transfer).',
      accountThreat:'Threat to close or block an account.',
      noUrl:'No link detected; text analysis only.',
      nextSteps:'Next steps: do not respond under pressure, type the official address yourself, and contact the organization at its official number if money or an account is at stake.',
      historyEmpty:'No check saved on this device.',
      installReady:'Installation is offered by this browser.',
      installManual:'If no install button appears: Android/Chrome → ⋮ menu → Install app or Add to Home screen. iPhone/Safari → Share → Add to Home Screen. Computer/Chrome or Edge → install icon in the address bar.',
      installed:'Pinky appears to already be installed or open in app mode.'
    }
  };

  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  let state = loadState();
  let lang = state.lang === 'en' ? 'en' : 'fr';
  let quakeSource = 'canada';
  let deferredInstall = null;
  let lastWeatherCount = null;
  let lastQuakeCount = null;

  function loadState(){
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
    catch { return {}; }
  }
  function saveState(){
    state.lang = lang;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
  }
  function t(key){ return (I18N[lang] && I18N[lang][key]) || I18N.fr[key] || key; }
  function esc(value){
    return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function fmtDate(value){
    if (!value) return '—';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return String(value);
    return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-CA' : 'en-CA', {
      dateStyle:'medium', timeStyle:'short', timeZone:'America/Toronto'
    }).format(d);
  }
  function setText(id, value){ const el = document.getElementById(id); if (el) el.textContent = value; }

  function applyLanguage(){
    document.documentElement.lang = lang === 'fr' ? 'fr-CA' : 'en-CA';
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $('#langToggle').textContent = lang === 'fr' ? 'EN' : 'FR';
    $('#langToggle').setAttribute('aria-label', lang === 'fr' ? 'Switch to English' : 'Passer au français');
    updateNet();
    renderHistory();
    updateStats();
    updateInstallHelp();
    saveState();
  }

  function showPage(name){
    $$('.page').forEach(p => p.classList.toggle('active', p.id === 'page-' + name));
    $$('.bottom-nav button').forEach(b => b.classList.toggle('active', b.dataset.go === name));
    window.scrollTo({top:0, behavior:'smooth'});
  }
  $$('[data-go]').forEach(btn => btn.addEventListener('click', () => showPage(btn.dataset.go)));
  $('#langToggle').addEventListener('click', () => {
    lang = lang === 'fr' ? 'en' : 'fr';
    applyLanguage();
    refreshAll(false);
  });

  function updateNet(){
    const online = navigator.onLine;
    $('#netStatus').classList.toggle('off', !online);
    setText('netText', online ? t('online') : t('offline'));
    if (!state.lastRefresh) setText('lastRefresh', t('neverRefreshed'));
    else setText('lastRefresh', t('refreshed') + ' ' + fmtDate(state.lastRefresh));
  }
  window.addEventListener('online', updateNet);
  window.addEventListener('offline', updateNet);

  async function fetchWithTimeout(url, options={}){
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 14000);
    try {
      const res = await fetch(url, {...options, signal:controller.signal, cache:'no-store'});
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res;
    } finally { clearTimeout(timer); }
  }

  function weatherUrl(province){
    const host = lang === 'fr' ? 'https://api.meteo.gc.ca' : 'https://api.weather.gc.ca';
    const params = new URLSearchParams({limit:'100', f:'json'});
    if (province) params.set('filter', `properties.province=${province}`);
    return `${host}/collections/weather-alerts/items?${params.toString()}`;
  }
  function riskClass(value){
    const v = String(value || '').toLowerCase();
    if (v.includes('rouge') || v.includes('red')) return 'red';
    if (v.includes('orange')) return 'orange';
    if (v.includes('jaune') || v.includes('yellow')) return 'yellow';
    if (v.includes('vert') || v.includes('green')) return 'green';
    return 'grey';
  }
  function riskRank(item){
    const c = riskClass(item.risk);
    return {red:0, orange:1, yellow:2, grey:3, green:4}[c] ?? 3;
  }
  function normalizeWeather(json){
    const features = Array.isArray(json.features) ? json.features : [];
    const seen = new Set();
    const items = [];
    for (const f of features) {
      const p = f.properties || {};
      const name = p[`alert_name_${lang}`] || p.alert_name_fr || p.alert_name_en || p.alert_short_name_fr || p.alert_short_name_en || 'Alerte météo / Weather alert';
      const area = p[`feature_name_${lang}`] || p.feature_name_fr || p.feature_name_en || p.province || '';
      const risk = p[`risk_colour_${lang}`] || p.risk_colour_fr || p.risk_colour_en || '';
      const published = p.publication_datetime || p.effective_datetime || p.onset_datetime || '';
      const expires = p.expiration_datetime || p.ends_datetime || '';
      const key = [name, area, expires].join('|');
      if (seen.has(key)) continue;
      seen.add(key);
      items.push({name, area, risk, published, expires, province:p.province || ''});
    }
    return items.sort((a,b) => riskRank(a)-riskRank(b) || String(b.published).localeCompare(String(a.published))).slice(0,12);
  }
  function renderWeather(items, fetchedAt, stale=false){
    lastWeatherCount = items.length;
    setText('weatherSource', `${t('weatherSource')} · ${t('fetchedAt')} ${fmtDate(fetchedAt)}${stale ? ' · ' + t('staleCopy') : ''}`);
    const box = $('#weatherList');
    if (!items.length) {
      box.innerHTML = `<div class="empty">${esc(t('weatherEmpty'))}</div>`;
    } else {
      box.innerHTML = items.map(item => `
        <article class="item">
          <h4>${item.risk ? `<span class="pill ${riskClass(item.risk)}">${esc(item.risk)}</span>` : ''}${esc(item.name)}</h4>
          ${item.area ? `<p><strong>${esc(t('area'))} :</strong> ${esc(item.area)}${item.province ? ' (' + esc(item.province) + ')' : ''}</p>` : ''}
          <p class="meta">${esc(t('published'))} : ${esc(fmtDate(item.published))} · ${esc(t('expires'))} : ${esc(fmtDate(item.expires))}</p>
          <p><a href="${lang === 'fr' ? 'https://meteo.gc.ca/' : 'https://weather.gc.ca/'}" target="_blank" rel="noopener">${esc(t('details'))}</a></p>
        </article>`).join('');
    }
    updateStats();
  }
  async function loadWeather(){
    const province = $('#provinceSelect').value;
    $('#weatherList').innerHTML = `<div class="loading">${esc(t('loadingWeather'))}</div>`;
    try {
      let json;
      try {
        const res = await fetchWithTimeout(weatherUrl(province), {headers:{Accept:'application/geo+json, application/json'}});
        json = await res.json();
      } catch (primaryError) {
        const alternateLang = lang === 'fr' ? 'en' : 'fr';
        const host = alternateLang === 'fr' ? 'https://api.meteo.gc.ca' : 'https://api.weather.gc.ca';
        const params = new URLSearchParams({limit:'100', f:'json'});
        if (province) params.set('filter', `properties.province=${province}`);
        const res = await fetchWithTimeout(`${host}/collections/weather-alerts/items?${params.toString()}`, {headers:{Accept:'application/geo+json, application/json'}});
        json = await res.json();
      }
      const items = normalizeWeather(json);
      const fetchedAt = new Date().toISOString();
      state.weatherSnapshot = {province, lang, items, fetchedAt};
      saveState();
      renderWeather(items, fetchedAt, false);
    } catch (err) {
      const snap = state.weatherSnapshot;
      if (snap && snap.province === province && Array.isArray(snap.items)) {
        renderWeather(snap.items, snap.fetchedAt, true);
      } else {
        lastWeatherCount = null;
        setText('weatherSource', t('weatherSource'));
        $('#weatherList').innerHTML = `<div class="error">${esc(t('sourceUnavailable'))} <a href="${lang === 'fr' ? 'https://meteo.gc.ca/' : 'https://weather.gc.ca/'}" target="_blank" rel="noopener">${lang === 'fr' ? 'meteo.gc.ca' : 'weather.gc.ca'}</a></div>`;
        updateStats();
      }
    }
  }

  function parseCanadaAtom(xmlText){
    const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
    if (doc.querySelector('parsererror')) throw new Error('XML invalide');
    return [...doc.querySelectorAll('entry')].slice(0,30).map(entry => {
      const title = entry.querySelector('title')?.textContent?.trim() || 'Séisme / Earthquake';
      const updated = entry.querySelector('updated')?.textContent?.trim() || '';
      const link = entry.querySelector('link')?.getAttribute('href') || 'https://earthquakescanada.nrcan.gc.ca/';
      const magMatch = title.match(/M\s*([0-9]+(?:[.,][0-9]+)?)/i);
      const dateMatch = title.match(/(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}(?::\d{2})?)\s*UTC/i);
      const place = title
        .replace(/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(?::\d{2})?\s*UTC\s*:\s*/i, '')
        .replace(/^M\s*[0-9]+(?:[.,][0-9]+)?\s*[-–—:]?\s*/i, '');
      return {
        title,
        magnitude: magMatch ? magMatch[1].replace(',', '.') : '',
        time: dateMatch ? `${dateMatch[1]}T${dateMatch[2]}Z` : updated,
        place,
        depth: '',
        url: link
      };
    }).sort((a,b) => String(b.time).localeCompare(String(a.time))).slice(0,10);
  }
  function parseUsgs(json){
    const features = Array.isArray(json.features) ? json.features : [];
    return features.map(f => {
      const p = f.properties || {};
      const coords = f.geometry?.coordinates || [];
      return {
        title: p.title || p.place || 'Earthquake',
        magnitude: p.mag ?? '',
        time: p.time ? new Date(p.time).toISOString() : '',
        place: p.place || '',
        depth: coords[2] != null ? Number(coords[2]).toFixed(1) + ' km' : '',
        url: p.url || 'https://earthquake.usgs.gov/'
      };
    }).sort((a,b) => String(b.time).localeCompare(String(a.time))).slice(0,10);
  }
  function renderQuakes(items, fetchedAt, stale=false){
    lastQuakeCount = items.length;
    setText('quakeSource', `${quakeSource === 'canada' ? t('canadaSource') : t('usgsSource')} · ${t('fetchedAt')} ${fmtDate(fetchedAt)}${stale ? ' · ' + t('staleCopy') : ''}`);
    const box = $('#quakeList');
    if (!items.length) {
      box.innerHTML = `<div class="empty">${esc(t('quakeEmpty'))}</div>`;
    } else {
      box.innerHTML = items.map(item => `
        <article class="item">
          <h4>${item.magnitude !== '' ? `<span class="pill ${Number(item.magnitude) >= 5 ? 'red' : Number(item.magnitude) >= 4 ? 'orange' : 'yellow'}">M ${esc(item.magnitude)}</span>` : ''}${esc(item.place || item.title)}</h4>
          <p class="meta">${esc(fmtDate(item.time))}${item.depth ? ' · ' + esc(t('depth')) + ' : ' + esc(item.depth) : ''}</p>
          <p><a href="${esc(item.url)}" target="_blank" rel="noopener">${esc(t('officialPage'))}</a></p>
        </article>`).join('');
    }
    updateStats();
  }
  async function loadQuakes(){
    $('#quakeList').innerHTML = `<div class="loading">${esc(t('loadingQuakes'))}</div>`;
    const snapshotKey = quakeSource === 'canada' ? 'quakeCanadaSnapshot' : 'quakeWorldSnapshot';
    try {
      let items;
      if (quakeSource === 'canada') {
        const urls = [
          `https://earthquakescanada.nrcan.gc.ca/cache/earthquakes/zone-canada-${lang}.atom`,
          lang === 'fr'
            ? 'https://www.seismescanada.rncan.gc.ca/cache/earthquakes/zone-canada-fr.atom'
            : 'https://www.earthquakescanada.nrcan.gc.ca/cache/earthquakes/zone-canada-en.atom'
        ];
        let lastError;
        for (const url of urls) {
          try {
            const res = await fetchWithTimeout(url, {headers:{Accept:'application/atom+xml, application/xml, text/xml'}});
            items = parseCanadaAtom(await res.text());
            lastError = null;
            break;
          } catch (err) { lastError = err; }
        }
        if (lastError) throw lastError;
      } else {
        const res = await fetchWithTimeout('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson', {headers:{Accept:'application/geo+json, application/json'}});
        items = parseUsgs(await res.json());
      }
      const fetchedAt = new Date().toISOString();
      state[snapshotKey] = {items, fetchedAt};
      saveState();
      renderQuakes(items, fetchedAt, false);
    } catch (err) {
      const snap = state[snapshotKey];
      if (snap && Array.isArray(snap.items)) {
        renderQuakes(snap.items, snap.fetchedAt, true);
      } else {
        lastQuakeCount = null;
        const official = quakeSource === 'canada'
          ? (lang === 'fr' ? 'https://www.seismescanada.rncan.gc.ca/' : 'https://earthquakescanada.nrcan.gc.ca/')
          : 'https://earthquake.usgs.gov/earthquakes/map/';
        setText('quakeSource', quakeSource === 'canada' ? t('canadaSource') : t('usgsSource'));
        $('#quakeList').innerHTML = `<div class="error">${esc(t('sourceUnavailable'))} <a href="${official}" target="_blank" rel="noopener">${esc(official)}</a></div>`;
        updateStats();
      }
    }
  }

  async function refreshAll(mark=true){
    await Promise.allSettled([loadWeather(), loadQuakes()]);
    if (mark) {
      state.lastRefresh = new Date().toISOString();
      saveState();
    }
    updateNet();
  }
  $('#refreshBtn').addEventListener('click', () => refreshAll(true));
  $('#provinceSelect').addEventListener('change', () => loadWeather());
  $$('[data-quake-source]').forEach(btn => btn.addEventListener('click', () => {
    quakeSource = btn.dataset.quakeSource;
    $$('[data-quake-source]').forEach(b => b.classList.toggle('active', b === btn));
    loadQuakes();
  }));

  function updateStats(){
    setText('weatherCount', lastWeatherCount == null ? '—' : String(lastWeatherCount));
    setText('quakeCount', lastQuakeCount == null ? '—' : String(lastQuakeCount));
    setText('checkCount', String((state.checks || []).length));
  }

  const OFFICIAL_HOSTS = new Set([
    'bellabay.ca','www.bellabay.ca','facebook.com','www.facebook.com','instagram.com','www.instagram.com',
    'pinterest.ca','www.pinterest.ca','pinterest.com','www.pinterest.com','youtube.com','www.youtube.com','youtu.be',
    'tiktok.com','www.tiktok.com','paypal.com','www.paypal.com','wa.me','api.whatsapp.com',
    'meteo.gc.ca','weather.gc.ca','earthquakescanada.nrcan.gc.ca','earthquake.usgs.gov'
  ]);
  const SHORTENERS = new Set(['bit.ly','tinyurl.com','t.co','goo.gl','rb.gy','cutt.ly','shorturl.at','is.gd','ow.ly','buff.ly','rebrand.ly','tiny.cc','s.id']);
  const BRAND_WORDS = ['bellabay','bella-bay','paypal','desjardins','banque','bank','amazon','apple','microsoft','google','facebook','instagram','netflix','canadapost','postescanada','interac'];

  function extractUrls(text){
    const matches = text.match(/https?:\/\/[^\s<>"']+|www\.[^\s<>"']+|\b[a-z0-9-]+\.[a-z]{2,}(?:\/[^\s<>"']*)?/gi) || [];
    return [...new Set(matches.map(u => u.replace(/[),.;!?]+$/,'')))].slice(0,8);
  }
  function analyze(input){
    const reasons = [];
    let score = 0;
    const lower = input.toLowerCase();
    const urls = extractUrls(input);
    if (!urls.length) reasons.push(t('noUrl'));

    for (const raw of urls) {
      let url;
      try { url = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw); }
      catch { score += 25; reasons.push(t('unknownDomain') + ' ' + raw); continue; }
      const host = url.hostname.toLowerCase().replace(/\.$/,'');
      const exact = url.href.replace(/\/$/,'');
      if (exact === NORD_VPN || exact === NORD_PASS) {
        reasons.push(t('officialNord'));
        continue;
      }
      if (host === 'bellabay.ca' || host === 'www.bellabay.ca') {
        reasons.push(t('officialBella'));
        if (url.protocol !== 'https:') { score += 20; reasons.push(t('notHttps')); }
        continue;
      }
      if (SHORTENERS.has(host)) { score += 35; reasons.push(t('shortener') + ' ' + host); }
      if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host) || host.includes(':')) { score += 35; reasons.push(t('ipAddress')); }
      if (url.protocol !== 'https:') { score += 20; reasons.push(t('notHttps')); }
      if (host.includes('xn--')) { score += 30; reasons.push(t('punycode')); }
      if (url.username || url.password) { score += 35; reasons.push(t('atSign')); }
      if ((host === 'wa.me' || host === 'api.whatsapp.com') && !/(?:^|\/)15145822856(?:$|[/?#])/.test(url.pathname + url.search)) { score += 35; reasons.push(t('unknownDomain') + ' WhatsApp'); }
      const compactHost = host.replace(/[^a-z0-9]/g,'');
      const lookalike = BRAND_WORDS.some(word => compactHost.includes(word.replace(/[^a-z0-9]/g,''))) && !OFFICIAL_HOSTS.has(host);
      if (lookalike) { score += 40; reasons.push(t('lookalike') + ' ' + host); }
      else if (!OFFICIAL_HOSTS.has(host) && !SHORTENERS.has(host)) { score += 12; reasons.push(t('unknownDomain') + ' ' + host); }
      if ((host.split('.').length > 4) && !OFFICIAL_HOSTS.has(host)) score += 8;
    }

    const patterns = [
      [/\b(urgent|immédiat|immediat|dans les \d+ heures|dernier avis|final notice|act now|immediately)\b/i, 18, 'urgency'],
      [/(code de vérification|code de verification|verification code|mot de passe|password|code sms|one[- ]time code)/i, 35, 'codeRequest'],
      [/(carte[- ]cadeau|gift card|cryptomonnaie|crypto|bitcoin|virement interac|wire transfer|western union)/i, 35, 'moneyRequest'],
      [/(compte.*(fermé|ferme|suspendu|bloqué|bloque)|account.*(closed|suspended|blocked|locked))/i, 25, 'accountThreat'],
      [/(numéro de carte|numero de carte|card number|cvv|nas|numéro d’assurance sociale|social insurance|pièce d’identité|piece d’identite|driver'?s licence|permis de conduire)/i, 35, 'codeRequest'],
      [/(anydesk|teamviewer|accès à distance|acces a distance|remote access|partage d’écran|partage d'ecran|screen sharing)/i, 35, 'moneyRequest'],
      [/(remboursement.*(trop|excédent|excedent)|overpayment|trop[- ]payé|trop[- ]paye|renvoyez.*différence|send back.*difference)/i, 30, 'moneyRequest'],
      [/\.(?:exe|scr|bat|cmd|ps1|vbs|js|jar|apk|dmg|pkg|msi|zip|rar|7z)(?:[?#\s]|$)/i, 25, 'unknownDomain']
    ];
    for (const [re, points, key] of patterns) {
      if (re.test(lower)) { score += points; reasons.push(t(key)); }
    }
    score = Math.min(100, score);
    const level = score >= 55 ? 'bad' : score >= 20 ? 'warn' : 'ok';
    return {score, level, reasons:[...new Set(reasons)], urls};
  }

  $('#checkBtn').addEventListener('click', () => {
    const input = $('#checkInput').value.trim();
    const box = $('#checkResult');
    if (!input) {
      box.innerHTML = `<div class="result warn"><h3>${esc(t('enterSomething'))}</h3></div>`;
      return;
    }
    const result = analyze(input);
    const title = result.level === 'bad' ? t('verdictBad') : result.level === 'warn' ? t('verdictWarn') : t('verdictOk');
    box.innerHTML = `
      <div class="result ${result.level}">
        <h3>${esc(title)}</h3>
        <p><span class="score">${result.score}/100</span> · ${esc(t('score'))}</p>
        <ul>${result.reasons.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
        <p>${esc(t('nextSteps'))}</p>
      </div>`;
    state.checks = state.checks || [];
    state.checks.unshift({
      at:new Date().toISOString(),
      level:result.level,
      score:result.score,
      target:(()=>{try{const u=new URL(/^https?:\/\//i.test(result.urls[0]||'')?result.urls[0]:'https://'+(result.urls[0]||''));return u.origin+u.pathname;}catch{return lang==='fr'?'Message texte':'Text message';}})()
    });
    state.checks = state.checks.slice(0,50);
    saveState();
    renderHistory();
    updateStats();
  });
  $('#clearCheckBtn').addEventListener('click', () => {
    $('#checkInput').value = '';
    $('#checkResult').innerHTML = '';
  });

  function renderHistory(){
    const box = $('#historyList');
    const checks = state.checks || [];
    if (!checks.length) {
      box.innerHTML = `<div class="empty">${esc(t('historyEmpty'))}</div>`;
      return;
    }
    box.innerHTML = checks.map(c => `
      <article class="item">
        <h4><span class="pill ${c.level === 'bad' ? 'red' : c.level === 'warn' ? 'yellow' : 'green'}">${esc(c.score)}/100</span>${esc(c.target)}</h4>
        <p class="meta">${esc(fmtDate(c.at))}</p>
      </article>`).join('');
  }
  $('#clearHistoryBtn').addEventListener('click', () => {
    state.checks = [];
    saveState();
    renderHistory();
    updateStats();
  });

  function isStandalone(){
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }
  function updateInstallHelp(){
    setText('installHelp', isStandalone() ? t('installed') : deferredInstall ? t('installReady') : t('installManual'));
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstall = event;
    updateInstallHelp();
  });
  window.addEventListener('appinstalled', () => {
    deferredInstall = null;
    updateInstallHelp();
  });
  async function install(){
    if (deferredInstall) {
      deferredInstall.prompt();
      await deferredInstall.userChoice.catch(() => null);
      deferredInstall = null;
      updateInstallHelp();
    } else {
      showPage('history');
      updateInstallHelp();
    }
  }
  $('#installBtn').addEventListener('click', install);
  $('#installBtn2').addEventListener('click', install);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js', {scope:'./'}).catch(() => {});
    });
  }

  applyLanguage();
  const initialPage = location.hash.replace('#','');
  if (['home','alerts','checker','partners','history'].includes(initialPage)) showPage(initialPage);
  refreshAll(false);
})();
