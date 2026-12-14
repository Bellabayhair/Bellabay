/* bella-paiements.js — Moyens de paiement coordonnés Bella Bay (2026-12-14)
   Réels seulement : PayPal, Visa, Mastercard, Débit via PayPal sans compte PayPal.
   Google Pay NON affiché : non intégré au paiement (SDK PayPal sans composant googlepay). */
(function(){
  function pill(txt,color){return '<span style="display:inline-block;border:1px solid #d8b98a;border-radius:999px;padding:3px 12px;margin:2px;background:#fff;font-weight:700;color:'+color+';">'+txt+'</span>';}
  function badges(){return pill('PayPal','#003087')+pill('VISA','#1a1f71')+pill('Mastercard','#eb001b')+pill('Débit','#5b2333');}
  function run(){
    if(document.getElementById('bbPaiementsCoordonnes'))return;
    // 1) Panier : ajouter le badge Débit manquant à côté de PayPal/VISA/Mastercard
    var ps=document.querySelectorAll('p');
    for(var i=0;i<ps.length;i++){
      if(ps[i].textContent.indexOf('Moyens de paiement acceptés')>-1 && ps[i].textContent.indexOf('Débit')===-1){
        var br=ps[i].querySelector('br');
        var tmp=document.createElement('span');tmp.innerHTML=pill('Débit','#5b2333');
        if(br)ps[i].insertBefore(tmp.firstChild,br);else ps[i].appendChild(tmp.firstChild);
      }
    }
    // 2) Pied de page coordonné sur toutes les pages qui chargent ce script
    var bloc=document.createElement('div');
    bloc.id='bbPaiementsCoordonnes';
    bloc.style.cssText='text-align:center;padding:14px 10px;font-size:13px;color:#5b2333;';
    bloc.innerHTML='<strong>Moyens de paiement acceptés :</strong> '+badges()+'<br><span style="font-size:12px;color:#766d70;">Carte Visa, Mastercard ou débit acceptée via PayPal, sans compte PayPal nécessaire.</span>';
    var footer=document.querySelector('footer');
    if(footer)footer.appendChild(bloc);else document.body.appendChild(bloc);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
