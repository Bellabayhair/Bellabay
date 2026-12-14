/* bella-paiements.js — Grille de paiement Bella Bay (2026-12-14, v2)
   Moyens RÉELS seulement : PayPal, Visa, Mastercard, Débit — carte via PayPal,
   sans compte PayPal nécessaire. Stripe et Google Pay NON affichés : non actifs
   au paiement (aucun bouton ne doit mener à un paiement impossible).
   La grille sélectionne le moyen ; le paiement se fait par les boutons PayPal
   officiels juste en dessous (moteur de paiement inchangé : panier, taxes,
   code BELLA, confirmation). */
(function(){
  'use strict';
  var CSS = [
    '.bb-paygrid{margin:16px 0 6px;font-family:inherit}',
    '.bb-paygrid-title{text-align:center;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5b2333;margin:0 0 10px}',
    '.bb-paygrid-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}',
    '@media(min-width:560px){.bb-paygrid-grid{grid-template-columns:repeat(4,1fr)}}',
    '.bb-paytile{appearance:none;-webkit-appearance:none;border:1.5px solid #e7c9d4;border-radius:16px;background:linear-gradient(160deg,#fff 0%,#fff5f8 100%);min-height:88px;padding:14px 8px 10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer;transition:transform .15s ease,box-shadow .15s ease,border-color .15s ease;box-shadow:0 2px 8px rgba(91,35,51,.06)}',
    '.bb-paytile:hover{transform:translateY(-2px);border-color:#c9a45c;box-shadow:0 8px 20px rgba(91,35,51,.14)}',
    '.bb-paytile:active{transform:translateY(0) scale(.98)}',
    '.bb-paytile:focus-visible{outline:3px solid #ff4da6;outline-offset:2px}',
    '.bb-paytile[aria-pressed="true"]{border-color:#c9a45c;background:linear-gradient(160deg,#fffaf0 0%,#ffeef5 100%);box-shadow:0 0 0 2px #c9a45c inset,0 8px 20px rgba(91,35,51,.16)}',
    '.bb-paytile .bb-paymark{font-size:21px;font-weight:800;line-height:1;letter-spacing:.01em}',
    '.bb-paytile .bb-paysub{font-size:11px;color:#766d70;text-align:center;line-height:1.35}',
    '.bb-paymark-paypal{color:#003087;font-style:italic}',
    '.bb-paymark-paypal em{color:#0079c1;font-style:italic}',
    '.bb-paymark-visa{color:#1a1f71;font-style:italic;letter-spacing:.14em}',
    '.bb-paymark-mc{display:inline-flex;align-items:center}',
    '.bb-paymark-mc i{width:26px;height:26px;border-radius:50%;display:inline-block}',
    '.bb-paymark-mc i:first-child{background:#eb001b}',
    '.bb-paymark-mc i:last-child{background:#f79e1b;margin-left:-11px;opacity:.92}',
    '.bb-paymark-debit{color:#5b2333}',
    '.bb-paygrid-note{text-align:center;font-size:12.5px;color:#5b2333;margin:10px 4px 0;line-height:1.5;min-height:18px}',
    '.bb-paypulse{animation:bbPayPulse 1.1s ease 2;border-radius:14px}',
    '@keyframes bbPayPulse{0%{box-shadow:0 0 0 0 rgba(255,77,166,.55)}100%{box-shadow:0 0 0 14px rgba(255,77,166,0)}}',
    '.bb-payfooter{text-align:center;padding:14px 10px;font-size:13px;color:#5b2333}',
    '.bb-paypill{display:inline-block;border:1px solid #d8b98a;border-radius:999px;padding:3px 12px;margin:2px;background:#fff;font-weight:700}'
  ].join('\n');

  var TILES = [
    {id:'paypal', mark:'<span class="bb-paymark bb-paymark-paypal">Pay<em>Pal</em></span>', sub:'Compte PayPal', note:'PayPal sélectionné : touchez le bouton PayPal doré ci-dessous pour payer.'},
    {id:'visa', mark:'<span class="bb-paymark bb-paymark-visa">VISA</span>', sub:'Carte de crédit', note:'Visa sélectionnée : touchez « Débit ou carte de crédit » ci-dessous, sans compte PayPal.'},
    {id:'mastercard', mark:'<span class="bb-paymark bb-paymark-mc" aria-hidden="true"><i></i><i></i></span>', sub:'Mastercard', note:'Mastercard sélectionnée : touchez « Débit ou carte de crédit » ci-dessous, sans compte PayPal.'},
    {id:'debit', mark:'<span class="bb-paymark bb-paymark-debit">Débit</span>', sub:'Carte de débit', note:'Débit sélectionné : touchez « Débit ou carte de crédit » ci-dessous, sans compte PayPal.'}
  ];

  function pill(txt,color){return '<span class="bb-paypill" style="color:'+color+'">'+txt+'</span>';}

  function buildGrid(box){
    if(document.getElementById('bbPayGrid'))return;
    var wrap=document.createElement('div');
    wrap.className='bb-paygrid'; wrap.id='bbPayGrid';
    wrap.setAttribute('role','group');
    wrap.setAttribute('aria-label','Choisissez votre moyen de paiement');
    var html='<p class="bb-paygrid-title">Choisissez votre moyen de paiement</p><div class="bb-paygrid-grid">';
    TILES.forEach(function(t){
      html+='<button type="button" class="bb-paytile" data-pay="'+t.id+'" aria-pressed="false" aria-label="Payer par '+t.sub+'">'+t.mark+'<span class="bb-paysub">'+t.sub+'</span></button>';
    });
    html+='</div><p class="bb-paygrid-note" id="bbPayGridNote" aria-live="polite">Paiement sécurisé par PayPal — carte acceptée sans compte PayPal.</p>';
    wrap.innerHTML=html;
    box.parentNode.insertBefore(wrap,box);
    var note=wrap.querySelector('#bbPayGridNote');
    wrap.addEventListener('click',function(e){
      var btn=e.target.closest?e.target.closest('.bb-paytile'):null;
      if(!btn)return;
      var tiles=wrap.querySelectorAll('.bb-paytile');
      for(var i=0;i<tiles.length;i++)tiles[i].setAttribute('aria-pressed',tiles[i]===btn?'true':'false');
      var t=TILES.filter(function(x){return x.id===btn.getAttribute('data-pay');})[0];
      if(t&&note)note.textContent=t.note;
      box.classList.remove('bb-paypulse');
      void box.offsetWidth;
      box.classList.add('bb-paypulse');
      box.scrollIntoView({behavior:'smooth',block:'center'});
    });
  }

  function footerBadges(){
    if(document.getElementById('bbPaiementsCoordonnes'))return;
    var bloc=document.createElement('div');
    bloc.id='bbPaiementsCoordonnes'; bloc.className='bb-payfooter';
    bloc.innerHTML='<strong>Moyens de paiement acceptés :</strong> '
      +pill('PayPal','#003087')+pill('VISA','#1a1f71')+pill('Mastercard','#eb001b')+pill('Débit','#5b2333')
      +'<br><span style="font-size:12px;color:#766d70;">Carte Visa, Mastercard ou débit acceptée via PayPal, sans compte PayPal nécessaire.</span>';
    var footer=document.querySelector('footer');
    if(footer)footer.appendChild(bloc);else if(document.body)document.body.appendChild(bloc);
  }

  function run(){
    if(!document.getElementById('bbPayGridStyle')){
      var st=document.createElement('style');st.id='bbPayGridStyle';st.textContent=CSS;
      (document.head||document.documentElement).appendChild(st);
    }
    var box=document.getElementById('bbPaypalButtons');
    if(box)buildGrid(box);
    footerBadges();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
