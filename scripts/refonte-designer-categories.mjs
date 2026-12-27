import fs from 'node:fs';
const slogan='La beauté sans frontières';
const dec=s=>String(s||'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&nbsp;/g,' ');
const txt=s=>dec(String(s||'').replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' ').trim();
const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const norm=s=>txt(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const clean=s=>txt(s).split(slogan).join('').replace(/Plusi\$ CADs/gi,'Plusieurs').replace(/Grand\$ CADs/gi,'Grandeurs').replace(/€|\bEUR\b/gi,'$ CAD').replace(/\s+/g,' ').trim();
function priceOf(block){
let m=block.match(/class="[^"]*price[^"]*"[^>]*>([\s\S]*?)<\//i);
let t=m?clean(m[1]):'';
let p=t.match(/\d+[.,]\d{2}/)||clean(block).match(/(\d+[.,]\d{2})\s*(\$|CAD)/i);
if(!p)return'';
let n=(p[1]||p[0]).replace('.',',');
return n+' $ CAD';
}
function itemsOf(html){
let blocks=[...html.matchAll(/<article[^>]*>([\s\S]*?)<\/article>/gi)].map(m=>m[1]);
let seen=new Set(),out=[];
for(let b of blocks){
let hm=b.match(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/i);
if(!hm)continue;
let title=clean(hm[1]);
if(!title||norm(title)===norm(slogan))continue;
let key=norm(title);
let im=b.match(/<img[^>]+src="([^"]+)"/i)||b.match(/<img[^>]+src='([^']+)'/i);
let img=im?dec(im[1]):'';
let links=[...b.matchAll(/<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)].filter(x=>x[1]&&!x[1].startsWith('#')&&!/\.(jpg|png|webp)$/i.test(x[1]));
let link=links.length?links[links.length-1]:null;
let ps=[...b.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(x=>clean(x[1])).filter(x=>x&&!/\d+[.,]\d{2}/.test(x)&&norm(x)!==norm(slogan));
let desc=(ps[0]||'').slice(0,200);
let item={title,img,price:priceOf(b),href:link?dec(link[1]):'',btn:link?clean(link[2]):'',desc};
if(seen.has(key)){let old=out.find(x=>norm(x.title)===key);if(old&&!old.img&&img)old.img=img;if(old&&!old.price&&item.price)old.price=item.price;continue;}
seen.add(key);out.push(item);
}
return out;
}
function pageTitle(html,file){
let m=html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)||html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
let t=m?clean(m[1]).replace(/\s*[—|·-]\s*Bella Bay.*$/i,'').trim():'';
return t||file.replace(/\.html$/,'').replace(/[-_]/g,' ');
}
const designer='designer-clothing-bb.html';
let cats=[];
function addCat(file,label){
if(!file||file.includes('/')||file===designer||file==='index.html'||!fs.existsSync(file))return;
let h=fs.readFileSync(file,'utf8');
if(!/<article/i.test(h)||!itemsOf(h).length)return;
if(cats.some(c=>c.file===file))return;
label=clean(label||'');
if(!label||label.length>32||norm(label)===norm(slogan))label=pageTitle(h,file);
cats.push({file,label});
}
const candidates=[['bb-homme.html','Homme'],['bb-femme.html','Femme'],['bb-teens.html','Teens'],['bb-ado.html','Teens'],['bb-baby.html','Baby Clothing'],['bb-baby-clothing.html','Baby Clothing'],['bb-bebe.html','Bébé'],['bb-soiree.html','Soirée'],['bb-exterieur.html','Extérieur'],['bb-maison.html','Maison'],['bb-accessoires.html','Accessoires'],['bb-beaute.html','Beauté'],['bb-beauty.html','Beauté'],['bb-everyday.html','BB Everyday'],['bb-emballage.html','Emballage'],['bb-clothing.html','BB Clothing'],['academy.html','Academy'],['bella-academy.html','Academy']];
for(let [f,l] of candidates)addCat(f,l);
for(let src of [designer,'index.html']){
if(!fs.existsSync(src))continue;
let h=fs.readFileSync(src,'utf8');
for(let m of h.matchAll(/<a[^>]+href="([^"]+\.html)"[^>]*>([\s\S]*?)<\/a>/gi)){
let f=dec(m[1]).replace(/^\.\//,'').split('#')[0].split('?')[0];
if(/^(bb-|academy|bella-academy)/.test(f))addCat(f,m[2]);
}
}
const extra=[];
for(let [f,l] of [['index.html','Accueil'],['academy.html','Academy'],['bella-academy.html','Academy'],['centre-achat.html',"Centre d'achat"],['mall.html',"Centre d'achat"],['boutique.html','Boutique']]){if(fs.existsSync(f)&&!extra.some(e=>e.file===f))extra.push({file:f,label:l});}
function render(file){
const html=fs.readFileSync(file,'utf8');
const items=itemsOf(html);
if(!items.length){console.log(file,'aucun produit, inchangé');return;}
const title=file===designer?'Designer Clothing BB':pageTitle(html,file);
let imgs=[...html.matchAll(/<img[^>]+src="([^"]+)"/gi)].map(m=>dec(m[1]));
let hero=imgs.find(x=>!/logo/i.test(x))||(items.find(i=>i.img)||{}).img||'';
let nav=[...extra,{file:designer,label:'Designer Clothing BB'},...cats].filter((v,i,a)=>a.findIndex(x=>x.file===v.file)===i).map(c=>'<a href="'+esc(c.file)+'"'+(c.file===file?' aria-current="page"':'')+'>'+esc(c.label)+'</a>').join('');
let cards=items.map(i=>{
let img=i.img||hero;
let btn=i.href?'<a class="btn" href="'+esc(i.href)+'">'+esc(i.btn&&i.btn.length<40?i.btn:'Commander')+'</a>':'';
return '<article class="card">'+(img?'<img src="'+esc(img)+'" alt="'+esc(i.title)+'" loading="lazy">':'')+'<div class="body"><h3>'+esc(i.title)+'</h3>'+(i.desc?'<p>'+esc(i.desc)+'</p>':'')+(i.price?'<p class="price">'+esc(i.price)+'</p>':'')+btn+'</div></article>';
}).join('\n');
let out='<!DOCTYPE html>\n<html lang="fr-CA">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>'+esc(title)+' — Bella Bay</title>\n<meta name="description" content="'+esc(title)+' Bella Bay, Québec, Canada.">\n<style>\n*{box-sizing:border-box}body{margin:0;font-family:Georgia,serif;background:#fff7fa;color:#3d2430}header{position:sticky;top:0;background:#fff0f6;border-bottom:2px solid #e8a7bf;padding:14px 16px;z-index:5}.brand{font-size:28px;letter-spacing:4px;color:#8e2f57;text-decoration:none;font-weight:bold}nav{display:flex;gap:8px;overflow-x:auto;padding:12px 0 2px}nav a{white-space:nowrap;color:#8e2f57;background:#fff;border:1px solid #e8a7bf;border-radius:999px;padding:8px 14px;text-decoration:none;font-family:Arial,sans-serif;font-size:14px}nav a[aria-current]{background:#c94f7c;color:#fff}.hero{max-width:1100px;margin:auto;padding:36px 20px 10px;text-align:center}.hero h1{font-size:clamp(32px,8vw,58px);margin:8px 0;color:#8e2f57}.hero p{font-size:20px;font-style:italic}.hero img{width:100%;max-height:520px;object-fit:contain;border-radius:24px;background:#ffe4ef}.grid{max-width:1100px;margin:auto;padding:24px 16px 48px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:20px}.card{background:#fff;border:1px solid #f0c3d4;border-radius:22px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 8px 24px rgba(142,47,87,.10)}.card img{width:100%;aspect-ratio:4/5;object-fit:contain;background:#ffeef5;display:block}.body{padding:18px;display:flex;flex-direction:column;gap:10px;flex:1}.body h3{margin:0;font-size:21px;color:#6d2143}.body p{margin:0;line-height:1.5}.price{font-size:22px;font-weight:bold;color:#a52f5f;margin-top:auto}.btn{display:block;text-align:center;background:#c94f7c;color:#fff;text-decoration:none;padding:13px 18px;border-radius:999px;font-family:Arial,sans-serif;font-weight:bold}footer{text-align:center;padding:28px;background:#fff0f6;color:#8e2f57}\n</style>\n</head>\n<body>\n<header><a class="brand" href="index.html">BELLA BAY</a><nav>'+nav+'</nav></header>\n<main><section class="hero"><h1>'+esc(title)+'</h1><p>'+slogan+'</p>'+(hero?'<img src="'+esc(hero)+'" alt="'+esc(title)+' Bella Bay">':'')+'</section>\n<section class="grid">\n'+cards+'\n</section></main>\n<footer>Bella Bay · Québec, Canada</footer>\n</body>\n</html>\n';
fs.writeFileSync(file,out);
console.log(file,items.length,'produits uniques');
}
render(designer);
for(let c of cats)render(c.file);
console.log('Catégories:',cats.map(c=>c.file).join(', '));

function itemsByHeading(html){
let heads=[...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)];
let seen=new Set(),out=[];
heads.forEach((m,idx)=>{
let title=clean(m[1]);
if(!title||norm(title)===norm(slogan)||seen.has(norm(title)))return;
let start=m.index,end=idx+1<heads.length?heads[idx+1].index:Math.min(html.length,start+4000);
let before=html.slice(Math.max(0,start-2500),start);
let seg=html.slice(start,end);
let imgs=[...before.matchAll(/<img[^>]+src="([^"]+)"/gi)];
let img=imgs.length?dec(imgs[imgs.length-1][1]):'';
let links=[...seg.matchAll(/<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)].filter(x=>x[1]&&!x[1].startsWith('#'));
let link=links.length?links[links.length-1]:null;
let ps=[...seg.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(x=>clean(x[1])).filter(x=>x&&!/\d+[.,]\d{2}/.test(x));
seen.add(norm(title));
out.push({title,img,price:priceOf(seg),href:link?dec(link[1]):'',btn:link?clean(link[2]):'',desc:(ps[0]||'').slice(0,200)});
});
return out;
}
const itemsArticle=itemsOf;
itemsOf=function(html){let a=itemsArticle(html);return a.length>=3?a:itemsByHeading(html);};
for(let [f,l] of candidates)addCat(f,l);
addCat('bb-nails.html','BB Nails');
for(let c of cats){if(c.file==='bb-nails.html')c.label='BB Nails';}
render(designer);
for(let c of cats)render(c.file);
console.log('Catégories finales:',cats.map(c=>c.file).join(', '));
addCat=function(file,label){if(!file||file.includes('/')||file===designer||file==='index.html'||!fs.existsSync(file))return;let h=fs.readFileSync(file,'utf8');if(!itemsOf(h).length)return;if(cats.some(c=>c.file===file))return;label=clean(label||'');if(!label||label.length>32||norm(label)===norm(slogan))label=pageTitle(h,file);cats.push({file,label});};
for(let [f,l] of candidates)addCat(f,l);
addCat('bb-nails.html','BB Nails');
render(designer);
for(let c of cats)render(c.file);
console.log('Catégories toutes:',cats.map(c=>c.file).join(', '));

if(fs.existsSync('bb-categories.js')){
let js=fs.readFileSync('bb-categories.js','utf8');
js=js.replace(/€/g,'$ CAD');
if(!js.includes('BB-REFONTE-CATEGORIES')){
let runtime=`\n/* BB-REFONTE-CATEGORIES */\n(function(){function propre(){var s=document.createElement('style');s.textContent='img{object-fit:contain!important;transform:none!important}article img,.card img,.produit img{width:100%!important;aspect-ratio:4/5;background:#ffeef5}';if(!document.querySelector('style[data-bb-refonte]')){s.dataset.bbRefonte='1';document.head.appendChild(s);}var vus={},cartes=document.querySelectorAll('article,.card,.produit,.product');var premiere=document.querySelector('article img,.card img,.produit img,main img');cartes.forEach(function(c){var h=c.querySelector('h2,h3');if(!h)return;var t=h.textContent.trim().toLowerCase();if(vus[t]){c.remove();return;}vus[t]=1;if(!c.querySelector('img')&&premiere){var i=document.createElement('img');i.src=premiere.src;i.alt=h.textContent.trim();c.prepend(i);}});var sloganVu=false;document.querySelectorAll('p,span,div,h1,h2').forEach(function(e){if(e.children.length===0&&e.textContent.trim()==='La beauté sans frontières'){if(sloganVu)e.remove();sloganVu=true;}});var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){if(n.nodeValue.includes('€'))n.nodeValue=n.nodeValue.replace(/€/g,'$ CAD');}}[0,300,900,1800].forEach(function(d){setTimeout(propre,d);});})();\n`;
js+=runtime;
}
fs.writeFileSync('bb-categories.js',js);
console.log('bb-categories.js nettoyé');
}

for(let f of fs.readdirSync('.').filter(x=>x.endsWith('.html'))){
let h=fs.readFileSync(f,'utf8');
if(h.includes('bb-categories.js')){fs.writeFileSync(f,h.replace(/bb-categories\.js(\?v=[^"']*)?/g,'bb-categories.js?v=202612270655'));console.log('version catégories',f);}
}
