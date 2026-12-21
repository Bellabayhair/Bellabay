/* Bella Bay - coordination image / titre / description / prix / panier (audit 2026-12-20).
   Sauvegarde: branche sauvegarde-avant-audit-coordination-2026-12-20-1928.
   Regles: aucun produit retire, aucun prix invente, un article sans prix numerique
   confirme n'est pas encaissable (demande de confirmation a la place du panier). */
(function () {
  "use strict";
  var WRONG = {
    "Pinces a cheveux x12": "des extensions blondes",
    "Pinces \u00e0 cheveux x12": "des extensions blondes",
    "Chouchous en satin x12": "l'Accessories Box (bijoux et ongles)",
    "Brosse d\u00e9m\u00ealante": "la Hair Transformation Box",
    "Masque de nuit en satin": "la Beauty Essentials Box",
    "Trousse coiffure": "la Hair Transformation Box",
    "Trousse coloration \u00b7 d\u00e9coloration": "une perruque grise",
    "Trousse couleurs fantaisie": "la Beauty Essentials Box",
    "Tablier logo BB": "le logo seulement, pas le tablier",
    "Sac logo BB": "le logo seulement, pas le sac"
  };
  function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
  function placeholder(title){
    var svg="<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>"
      +"<rect width='800' height='600' fill='#f7e3e8'/>"
      +"<rect x='40' y='40' width='720' height='520' fill='none' stroke='#b8912f' stroke-width='6'/>"
      +"<text x='400' y='270' text-anchor='middle' font-family='Georgia,serif' font-size='44' fill='#4a1225'>"+esc(title)+"</text>"
      +"<text x='400' y='340' text-anchor='middle' font-family='Arial,sans-serif' font-size='30' fill='#7a2b4d'>Photo du produit \u00e0 confirmer</text>"
      +"<text x='400' y='395' text-anchor='middle' font-family='Arial,sans-serif' font-size='24' fill='#7a2b4d'>Aucune image trompeuse n'est affich\u00e9e</text></svg>";
    return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
  }
  function style(){
    if(document.getElementById("bb-coordonne-style"))return;
    var s=document.createElement("style");s.id="bb-coordonne-style";
    s.textContent=".hero,.hero h1,.hero h2,.hero .lead,.band,.band h2,.band p{color:#fff7fa !important;text-shadow:0 1px 10px rgba(0,0,0,.55)}"
      +".hero .kicker,.band .kicker{color:#f3d9a4 !important}"
      +".hero h1 em{color:#ffd9e8 !important}"
      +".band{background:linear-gradient(135deg,#2b0714,#5c1030) !important}"
      +".bb-photo-note{font-size:.85rem;line-height:1.35;color:#7a2b4d;background:#fff3f6;border:1px solid #e8b4c4;border-radius:10px;padding:.45rem .6rem;margin:.4rem 0}"
      +".card .cta.bb-demande{display:inline-block;text-align:center;text-decoration:none}"
      +"@media(max-width:640px){.card .cta.bb-demande{width:100%;box-sizing:border-box}}";
    document.head.appendChild(s);
  }
  function note(card,text){
    if(card.querySelector(".bb-photo-note"))return;
    var p=document.createElement("p");p.className="bb-photo-note";p.textContent=text;
    var img=card.querySelector("img.photo,img");
    if(img&&img.parentNode)img.parentNode.insertBefore(p,img.nextSibling);else card.insertBefore(p,card.firstChild);
  }
  function fixCards(){
    if(!/boutique-client-eleve/.test(location.pathname))return;
    document.querySelectorAll("article.card,.card").forEach(function(card){
      var h=card.querySelector("h3");if(!h)return;
      var title=h.textContent.trim();
      var img=card.querySelector("img.photo,img");
      if(WRONG[title]){
        if(img){img.src=placeholder(title);img.alt=title+" \u2014 photo \u00e0 confirmer";img.removeAttribute("srcset");}
        note(card,"Photo \u00e0 confirmer : l'image pr\u00e9c\u00e9dente montrait "+WRONG[title]+", pas ce produit. Le produit reste pr\u00e9sent\u00e9, sans image trompeuse.");
      }else if(!img){
        var ni=document.createElement("img");ni.className="photo";ni.src=placeholder(title);
        ni.alt=title+" \u2014 photo \u00e0 confirmer";card.insertBefore(ni,card.firstChild);
        note(card,"Photo du produit \u00e0 confirmer.");
      }
      var price=card.querySelector(".price");
      var btn=card.querySelector("button[data-add],button.cta");
      if(!price&&btn){price=document.createElement("p");price.className="price";btn.parentNode.insertBefore(price,btn);}
      var ptxt=price?price.textContent.trim():"";
      var numeric=/\d/.test(ptxt);
      var status=card.querySelector(".status");
      if(numeric&&status&&/Prix \u00e0 confirmer/.test(status.textContent))
        status.textContent="Prix affich\u00e9 \u2014 format et livraison \u00e0 confirmer";
      if(title==="Module \u00e0 l'unit\u00e9"&&status)status.textContent="Acc\u00e8s apr\u00e8s validation";
      if(!numeric){
        if(price)price.textContent="Prix \u00e0 confirmer avant paiement";
        if(btn&&!btn.classList.contains("bb-demande")){
          var a=document.createElement("a");
          a.className=(btn.className||"cta")+" bb-demande";
          a.href="https://wa.me/15145550123?text="+encodeURIComponent("Bonjour Bella Bay, je demande confirmation du prix, de la disponibilite et de la livraison pour : "+title);
          a.target="_blank";a.rel="noopener";
          a.textContent="DEMANDER CONFIRMATION \u2014 PAS ENCORE ENCAISSABLE";
          a.setAttribute("aria-label","Demander confirmation pour "+title+" (prix non confirme, pas encore encaissable)");
          btn.parentNode.replaceChild(a,btn);
        }
      }
    });
    document.querySelectorAll(".band p").forEach(function(p){
      if(/ajoutables au panier/.test(p.textContent))
        p.innerHTML=p.innerHTML.replace("ajoutables au panier","pr\u00e9sent\u00e9s sans encaissement tant que prix, fournisseur et livraison ne sont pas confirm\u00e9s");
    });
  }
  function purgeZeroCart(){
    try{
      for(var i=0;i<localStorage.length;i++){
        var k=localStorage.key(i);if(!k||!/cart|panier/i.test(k))continue;
        var raw=localStorage.getItem(k);if(!raw)continue;
        var data;try{data=JSON.parse(raw);}catch(e){continue;}
        var items=Array.isArray(data)?data:(data&&Array.isArray(data.items)?data.items:null);
        if(!items)continue;
        var kept=items.filter(function(it){
          var p=it&&(it.price!=null?it.price:(it.prix!=null?it.prix:it.amount));
          var n=typeof p==="number"?p:parseFloat(String(p==null?"":p).replace(",","."));
          return isFinite(n)&&n>0;
        });
        if(kept.length!==items.length){
          if(Array.isArray(data))localStorage.setItem(k,JSON.stringify(kept));
          else{data.items=kept;localStorage.setItem(k,JSON.stringify(data));}
        }
      }
    }catch(e){}
  }
  document.addEventListener("click",function(ev){
    var b=ev.target&&ev.target.closest?ev.target.closest("button[data-add]"):null;if(!b)return;
    var card=b.closest("article.card,.card");if(!card)return;
    var price=card.querySelector(".price");
    if(!price||!/\d/.test(price.textContent)){ev.preventDefault();ev.stopPropagation();}
  },true);
  function run(){style();fixCards();purgeZeroCart();}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
  setTimeout(run,900);setTimeout(run,2200);
})();
