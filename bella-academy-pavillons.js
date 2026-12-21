/* Bella Bay Academy — pavillons, suivi eleve detaille, accueil Residences.
   Ajout seulement : aucun contenu existant n'est retire.
   Chiffres reels du site : 884 h = 385 h coiffure + 352 h esthetique
   (dont 36 h maquillage) + 147 h vente-conseil; 32 cours; 21 modules;
   catalogue de 31 videos (21 principales + 10 courtes).
   Donnees reelles lues : bb-espace-etudiant {modules:{i:{etat}},resultats[]}
   et bb-eleve {done[] formations commencees, exams[] textes, presence,
   questions, log[{t,txt}] plus recent en premier, manuals{}}. */
(function(){
'use strict';
if(window.__bbAcademyPavillons)return;window.__bbAcademyPavillons=1;
var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function lire(k){try{return JSON.parse(localStorage.getItem(k)||'{}')||{};}catch(e){return{};}}
function titresModules(){
 var t=[],vus={};
 document.querySelectorAll('h2,h3,h4').forEach(function(h){
  var m=(h.textContent||'').trim().match(/^Module\s+(\d{1,2})\s*[—\-:]\s*(.+)$/);
  if(m){var n=+m[1];if(n>=1&&n<=21&&!vus[n]){vus[n]=1;t[n-1]='Module '+n+' — '+m[2].trim();}}
 });
 for(var i=0;i<21;i++)if(!t[i])t[i]='Module '+(i+1);
 return t;
}
function etatEleve(){
 var et=lire('bb-espace-etudiant'),el=lire('bb-eleve'),titres=titresModules();
 var modules=[],termines=0,encours=0;
 for(var i=0;i<21;i++){
  var e=(et.modules&&et.modules[i]&&et.modules[i].etat)||'';
  if(e==='termine')termines++;else if(e==='en-cours')encours++;
  modules.push({n:i+1,titre:titres[i],etat:e||'a-commencer'});
 }
 var examens=[],cles={};
 function ajouter(r,source){
  if(r==null||r==='')return;
  if(typeof r==='string')r={texte:r};
  var mod=(typeof r.module==='number')?r.module:(typeof r.i==='number'?r.i:null);
  var cle=[r.date||'',mod,r.bon,r.total,r.pourcent,r.texte||''].join('|');
  if(cles[cle])return;cles[cle]=1;
  examens.push({date:r.date||'',module:mod,bon:r.bon,total:r.total,
   pourcent:r.pourcent,texte:r.texte||'',source:source});
 }
 (Array.isArray(et.resultats)?et.resultats:[]).forEach(function(r){ajouter(r,'Espace étudiant');});
 (Array.isArray(el.exams)?el.exams:[]).forEach(function(r){ajouter(r,'Espace élève');});
 var reprise=modules.filter(function(m){return m.etat==='en-cours';})[0]
  ||modules.filter(function(m){return m.etat!=='termine';})[0]||null;
 return{modules:modules,termines:termines,encours:encours,
  aCommencer:21-termines-encours,pourcent:Math.round(termines/21*100),
  examens:examens,reprise:reprise,eleve:el};
}
function imagesPage(){
 var imgs=[];
 document.querySelectorAll('img').forEach(function(im){
  var alt=(im.alt||'').toLowerCase();
  if(im.src&&alt.indexOf('logo')<0&&alt.indexOf('avatar')<0&&imgs.indexOf(im.src)<0)imgs.push(im.src);
 });
 return imgs;
}
var css=''
+'.bbap{max-width:1180px;margin:26px auto;padding:0 16px;font-family:inherit;color:#3d2430;box-sizing:border-box}'
+'.bbap *{box-sizing:border-box;overflow-wrap:break-word}'
+'.bbap h2{font-size:clamp(1.55rem,6vw,2.6rem);line-height:1.15;margin:.2em 0 .35em}'
+'.bbap h3{font-size:1.18rem;line-height:1.25;margin:.55em 0 .3em}'
+'.bbap p,.bbap li{line-height:1.55}'
+'.bbap .bbap-sur{letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:#b8326e;font-size:.78rem}'
+'.bbap .bbap-intro{max-width:72ch;font-size:1.03rem}'
+'.bbap-chiffres{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:10px;margin:18px 0}'
+'.bbap-chiffre{background:#fff5f9;border:1px solid #f3c3d8;border-radius:16px;padding:14px;text-align:center}'
+'.bbap-chiffre b{display:block;font-size:1.55rem;color:#a61c5c}'
+'.bbap-grille{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:16px;margin:18px 0}'
+'.bbap-carte{background:#fff;border:1px solid #f0c9da;border-radius:20px;overflow:hidden;box-shadow:0 8px 24px rgba(120,30,80,.10);display:flex;flex-direction:column}'
+'.bbap-carte img{width:100%;height:190px;object-fit:cover;display:block}'
+'.bbap-carte .bbap-corps{padding:16px;display:flex;flex-direction:column;gap:8px;flex:1}'
+'.bbap-carte p{margin:0}'
+'.bbap-bouton{display:inline-block;margin-top:auto;background:#c2185b;color:#fff!important;text-decoration:none;font-weight:800;border-radius:999px;padding:12px 18px;text-align:center;line-height:1.3}'
+'.bbap-bouton.secondaire{background:#fff;color:#a61c5c!important;border:2px solid #c2185b}'
+'.bbap-etapes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:14px;margin:18px 0}'
+'.bbap-etape{background:linear-gradient(160deg,#fff5f9,#fff);border:1px solid #f3c3d8;border-radius:18px;padding:18px}'
+'.bbap-etape .bbap-num{display:inline-flex;width:42px;height:42px;border-radius:50%;background:#c2185b;color:#fff;align-items:center;justify-content:center;font-weight:900;font-size:1.2rem}'
+'.bbap-suivi{background:#fff;border:1px solid #f0c9da;border-radius:20px;padding:18px;box-shadow:0 8px 24px rgba(120,30,80,.08)}'
+'.bbap-barre{height:18px;background:#f7dce9;border-radius:999px;overflow:hidden;margin:10px 0}'
+'.bbap-barre i{display:block;height:100%;background:linear-gradient(90deg,#e7549a,#c2185b);border-radius:999px;transition:width .4s}'
+'.bbap-modules{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr));gap:10px;margin:14px 0}'
+'.bbap-module{border:1px solid #f0d3e0;border-radius:14px;padding:12px;background:#fffafc}'
+'.bbap-puce{display:inline-block;border-radius:999px;padding:3px 10px;font-size:.82rem;font-weight:800;margin-top:6px}'
+'.bbap-termine{background:#dff5e3;color:#146c2e}.bbap-en-cours{background:#fff0c9;color:#7a5200}.bbap-a-commencer{background:#f3e3ec;color:#7c3355}'
+'.bbap-tableau{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:12px 0}'
+'.bbap table{border-collapse:collapse;width:100%;min-width:560px}'
+'.bbap th,.bbap td{border-bottom:1px solid #f0d3e0;padding:10px;text-align:left;vertical-align:top}'
+'.bbap-note{font-size:.92rem;color:#6b4256}'
+'html,body{overflow-x:hidden}'
+'body{padding-bottom:118px!important}'
+'img{max-width:100%}'
+'h1,h2,h3,p,li,a,td,th{overflow-wrap:break-word}'
+'.bbap-panier{max-width:min(46vw,210px)!important;white-space:normal!important;line-height:1.25!important;bottom:calc(env(safe-area-inset-bottom,0px) + 12px)!important;right:12px!important}'
+'@media(max-width:640px){.bbap{padding:0 12px}.bbap-carte img{height:170px}.bbap table{min-width:520px}}';
var style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
function chiffresHTML(){
 return '<div class="bbap-chiffres" aria-label="Chiffres réels du programme">'
 +'<div class="bbap-chiffre"><b>884 h</b>Catalogue Academy complet</div>'
 +'<div class="bbap-chiffre"><b>21</b>Modules du parcours</div>'
 +'<div class="bbap-chiffre"><b>32</b>Cours au catalogue</div>'
 +'<div class="bbap-chiffre"><b>31</b>Vidéos : 21 principales + 10 courtes</div></div>'
 +'<p class="bbap-note">Répartition réelle des 884 h : 385 h de coiffure + 352 h d’esthétique '
 +'(dont 36 h de maquillage) + 147 h de vente-conseil = 884 h. Formation privée avec '
 +'attestation interne Bella Bay : ce n’est pas un DEP ni un diplôme officiellement reconnu.</p>';
}
function resumeSuiviHTML(e){
 var reprise=e.reprise
  ?'Reprendre où tu t’étais rendue : <strong>'+esc(e.reprise.titre)+'</strong>'
  :'Les 21 modules sont terminés : bravo !';
 return '<p><strong>Progression des 21 modules : '+e.pourcent+' %</strong> ('
  +e.termines+'/21 terminés · '+e.encours+' en cours · '+e.aCommencer+' à commencer)</p>'
  +'<div class="bbap-barre" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+e.pourcent+'"><i style="width:'+e.pourcent+'%"></i></div>'
  +'<p>'+reprise+'</p>'
  +'<p>Examens enregistrés sur cet appareil : <strong>'+e.examens.length+'</strong></p>';
}
function suiviDetailleHTML(){
 var e=etatEleve(),h='<div class="bbap-suivi">';
 h+=resumeSuiviHTML(e);
 if(e.reprise)h+='<p><a class="bbap-bouton" href="espace-etudiant.html#modules">▶ Reprendre : '+esc(e.reprise.titre)+'</a></p>';
 h+='<h3>Mes 21 modules, un par un</h3><div class="bbap-modules">';
 e.modules.forEach(function(m){
  var libelle=m.etat==='termine'?'✅ Terminé':(m.etat==='en-cours'?'⏳ En cours':'○ À commencer');
  h+='<div class="bbap-module"><strong>'+esc(m.titre)+'</strong><br>'
   +'<span class="bbap-puce bbap-'+m.etat+'">'+libelle+'</span></div>';
 });
 h+='</div><h3>Mes examens et résultats</h3>';
 if(!e.examens.length){
  h+='<p>Aucun résultat d’examen enregistré pour le moment sur cet appareil. '
   +'Dès qu’un examen est terminé dans l’espace étudiant ou l’espace élève, '
   +'il apparaît ici avec sa date, son module et son score.</p>';
 }else{
  h+='<div class="bbap-tableau"><table><thead><tr><th>Date</th><th>Module ou examen</th>'
   +'<th>Score</th><th>Résultat</th><th>Source</th></tr></thead><tbody>';
  e.examens.slice().reverse().forEach(function(r){
   var titre=r.texte||((r.module!=null&&e.modules[r.module])?e.modules[r.module].titre:'Examen');
   var score=(r.bon!=null&&r.total!=null)?(r.bon+' / '+r.total):'—';
   var pct=(r.pourcent!=null)?(r.pourcent+' %'):'—';
   h+='<tr><td>'+esc(r.date||'—')+'</td><td>'+esc(titre)+'</td><td>'+esc(score)
    +'</td><td>'+esc(pct)+'</td><td>'+esc(r.source)+'</td></tr>';
  });
  h+='</tbody></table></div>';
 }
 var el=e.eleve||{},extras=[];
 if(Array.isArray(el.done)&&el.done.length)extras.push('Formations commencées (espace élève) : '+el.done.length);
 if(el.presence!=null)extras.push('Présences notées : '+esc(el.presence));
 if(el.questions!=null&&el.questions!==0)extras.push('Questions notées : '+esc(el.questions));
 if(el.manuals&&typeof el.manuals==='object'&&Object.keys(el.manuals).length)extras.push('Manuels suivis : '+Object.keys(el.manuals).length);
 if(Array.isArray(el.log)&&el.log.length){
  var dernier=el.log[0];
  var txt=(dernier&&dernier.txt)?dernier.txt:(typeof dernier==='string'?dernier:'');
  var quand=(dernier&&dernier.t)?(' ('+dernier.t+')'):'';
  if(txt)extras.push('Dernière activité notée : '+esc(txt)+esc(quand));
 }
 if(extras.length)h+='<p>'+extras.join(' · ')+'</p>';
 h+='<p class="bbap-note">Suivi mis à jour automatiquement à l’ouverture de la page, '
  +'au retour sur l’onglet et dès qu’une donnée change. Profil, progression et résultats '
  +'restent enregistrés localement dans ce navigateur, sur cet appareil. Dernière lecture : '
  +new Date().toLocaleString('fr-CA')+'.</p></div>';
 return h;
}
function carte(img,titre,texte,href,bouton){
 return '<article class="bbap-carte">'
  +(img?'<img src="'+img+'" alt="'+esc(titre)+' — Bella Bay Academy" loading="lazy">':'')
  +'<div class="bbap-corps"><h3>'+esc(titre)+'</h3><p>'+texte+'</p>'
  +'<a class="bbap-bouton" href="'+href+'">'+esc(bouton)+'</a></div></article>';
}
function sectionClient(){
 var imgs=imagesPage(),e=etatEleve();
 function im(i){return imgs.length?imgs[i%imgs.length]:'';}
 return '<p class="bbap-sur">Espace étudiant · Academy</p>'
 +'<h2>Ton campus Academy, pavillon par pavillon</h2>'
 +'<p class="bbap-intro">Bienvenue dans ton espace étudiant Bella Bay. Chaque pavillon '
 +'t’emmène à un endroit précis de ta formation : entre, regarde, participe et avance '
 +'à ton rythme, du premier module jusqu’à ton attestation privée.</p>'
 +chiffresHTML()
 +'<div class="bbap-grille">'
 +carte(im(0),'🏛️ Pavillon Accueil','La réception Bella Bay et Pinky t’accueillent : profil, préférences et orientation vers le bon pavillon.','espace-client.html','Entrer à l’accueil')
 +carte(im(1),'🎓 Pavillon Academy','Le programme complet : 884 h, 32 cours et 21 modules pour apprendre la coiffure, l’esthétique et la vente-conseil.','academie.html','Découvrir la formation')
 +carte(im(2),'💎 Pavillon Espace élève','Ta progression des 21 modules, tes examens, tes résultats et la reprise exactement où tu t’étais rendue.','espace-eleve.html','Ouvrir mon suivi')
 +carte(im(3),'📚 Pavillon Espace étudiant','Manuels, 31 vidéos du catalogue et examens, débloqués avec ton code étudiant personnel.','espace-etudiant.html','Étudier maintenant')
 +carte(im(4),'🛏️ Pavillon Résidences','Prends tes clés d’accès, monte à ta chambre, connecte-toi et étudie tranquillement, comme sur le campus.','residences.html','Aller aux Résidences')
 +carte(im(5),'🌴 Pavillon Campus','Academy, résidences, piscine et détente : promène-toi sur le campus et trouve ton prochain rendez-vous d’étude.','campus.html','Visiter le campus')
 +'</div>'
 +'<div class="bbap-suivi"><h3>📈 Où tu en es rendue</h3>'+resumeSuiviHTML(e)
 +'<p><a class="bbap-bouton" href="espace-eleve.html">Voir mon suivi détaillé</a> '
 +'<a class="bbap-bouton secondaire" href="espace-etudiant.html#modules">Reprendre mes modules</a></p></div>';
}
function sectionEleve(){
 return '<p class="bbap-sur">Espace élève · Suivi détaillé</p>'
 +'<h2>Ta progression, tes examens, ta reprise</h2>'
 +'<p class="bbap-intro">Tout ton parcours Academy au même endroit, à jour : les 21 modules '
 +'un par un, chaque examen enregistré avec sa date et son score, et le bouton pour '
 +'reprendre exactement où tu t’étais rendue.</p>'
 +chiffresHTML()+'<div data-bbap-suivi>'+suiviDetailleHTML()+'</div>';
}
function sectionResidences(){
 var imgs=imagesPage(),e=etatEleve();
 function im(i){return imgs.length?imgs[i%imgs.length]:'';}
 return '<p class="bbap-sur">BB Résidences · Accueil des élèves</p>'
 +'<h2>Bienvenue aux Résidences : clés, chambre, connexion, étude</h2>'
 +'<p class="bbap-intro">Tu arrives sur le campus ? Suis les quatre étapes : on t’accueille, '
 +'tu prends tes clés d’accès, tu montes à ta chambre, tu te connectes à ton espace '
 +'étudiant et tu reprends ta formation là où tu l’avais laissée.</p>'
 +'<div class="bbap-etapes">'
 +'<div class="bbap-etape"><span class="bbap-num">1</span><h3>🔑 Prendre tes clés</h3>'
 +'<p>Présente-toi à l’accueil des Résidences : tes clés d’accès sont ton code étudiant '
 +'personnel et ton espace élève. Garde-les pour toi, comme une vraie clé de chambre.</p>'
 +'<p><a class="bbap-bouton" href="espace-client.html">Passer par l’accueil</a></p></div>'
 +'<div class="bbap-etape"><span class="bbap-num">2</span><h3>🛏️ Monter à ta chambre</h3>'
 +'<p>Installe-toi dans ta chambre des Résidences : un coin calme pour relire tes manuels, '
 +'regarder tes vidéos et préparer tes examens.</p>'
 +'<p><a class="bbap-bouton" href="campus.html">Voir le campus</a></p></div>'
 +'<div class="bbap-etape"><span class="bbap-num">3</span><h3>💻 Te connecter</h3>'
 +'<p>Ouvre ton espace étudiant et entre ton code personnel pour débloquer manuels et vidéos. '
 +'Ton profil et ta progression restent sur ton appareil.</p>'
 +'<p><a class="bbap-bouton" href="espace-etudiant.html">Me connecter</a></p></div>'
 +'<div class="bbap-etape"><span class="bbap-num">4</span><h3>📚 Étudier et reprendre</h3>'
 +'<p>'+(e.reprise?'Tu t’étais rendue à : <strong>'+esc(e.reprise.titre)+'</strong>. ':'')
 +'Progression actuelle : '+e.pourcent+' % des 21 modules ('+e.termines+'/21 terminés).</p>'
 +'<p><a class="bbap-bouton" href="espace-etudiant.html#modules">Reprendre où je m’étais rendue</a></p></div>'
 +'</div>'
 +chiffresHTML()
 +'<div class="bbap-grille">'
 +carte(im(0),'🎓 De la chambre à l’Academy','884 h de formation, 32 cours et 21 modules : ta chambre est à deux pas de tes classes.','academie.html','Voir le programme')
 +carte(im(1),'💎 Ton suivi d’élève','Examens, résultats et progression détaillée, toujours à jour dans ton espace élève.','espace-eleve.html','Ouvrir mon suivi')
 +carte(im(2),'🌴 La vie sur le campus','Résidences, piscine, cafétéria et bibliothèque : étudier, puis respirer entre élèves.','campus.html','Visiter le campus')
 +'</div>';
}
function inserer(html){
 if(document.querySelector('.bbap'))return;
 var sec=document.createElement('section');sec.className='bbap';sec.innerHTML=html;
 var main=document.querySelector('main')||document.querySelector('.wrap')||document.body;
 var premier=main.querySelector(':scope > section, :scope > .hero, :scope > header');
 if(premier&&premier.parentNode===main)main.insertBefore(sec,premier.nextSibling);
 else main.insertBefore(sec,main.firstChild);
}
function protegerPanier(){
 document.querySelectorAll('button,a').forEach(function(el){
  var t=(el.textContent||'').trim();
  if(t.indexOf('Panier')>-1){
   var s=getComputedStyle(el);
   if(s.position==='fixed'||s.position==='sticky')el.classList.add('bbap-panier');
  }
 });
}
function demarrer(){
 if(page==='espace-client.html')inserer(sectionClient());
 else if(page==='espace-eleve.html'||page==='espace-etudiant.html')inserer(sectionEleve());
 else if(page==='residences.html')inserer(sectionResidences());
 protegerPanier();
 setTimeout(protegerPanier,1200);setTimeout(protegerPanier,3500);
 function rafraichir(){
  var zone=document.querySelector('[data-bbap-suivi]');
  if(zone)zone.innerHTML=suiviDetailleHTML();
  protegerPanier();
 }
 window.addEventListener('storage',rafraichir);
 window.addEventListener('focus',rafraichir);
 document.addEventListener('visibilitychange',function(){if(!document.hidden)rafraichir();});
 setInterval(rafraichir,15000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',demarrer);
else demarrer();
})();
