/* Bella Bay — parcours guidés, ajout seulement, rien retiré */
(function(){
 if(document.getElementById('bb-parcours-guide'))return;
 var s=document.createElement('section');s.id='bb-parcours-guide';
 s.setAttribute('aria-label','Parcours guidés Bella Bay');
 s.style.cssText='position:relative;z-index:5;max-width:980px;margin:18px auto 96px;padding:22px;border-radius:28px;background:linear-gradient(135deg,rgba(74,16,51,.96),rgba(122,43,93,.94));border:1px solid #ffc7e2;color:#fff7fb;font-family:Arial,Helvetica,sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.35)';
 s.innerHTML='<div style="display:inline-block;background:linear-gradient(90deg,#ff7fbf,#e8b36a);color:#2b0a20;font-weight:900;border-radius:999px;padding:8px 14px">💖 Accompagnée du début à la fin</div>'
 +'<h2 style="font-family:Georgia,serif;color:#ffe3f1;font-size:clamp(28px,7vw,44px);line-height:1.05;margin:14px 0 8px">Cliente ou élève, tu n’es jamais seule.</h2>'
 +'<p style="line-height:1.55;margin:0 0 14px">🤖 <b>Bella IA répond par écrit</b> · 🐆 <b>Pinky veille en sécurité 24/24</b> depuis son coin bureau en arrière du comptoir, en cas de besoin · 👑 support humain écrit · 🎓 pédagogie · 💎 qualité · 📦 logistique. Toute l’équipe est en arrière-plan, pour acheter un article comme pour suivre une formation.</p>'
 +'<div style="display:flex;flex-wrap:wrap;gap:10px">'
 +'<a href="parcours-guide.html#cliente" style="display:inline-flex;align-items:center;min-height:52px;padding:12px 18px;border-radius:999px;background:linear-gradient(90deg,#ff7fbf,#e8b36a);color:#2b0a20;font-weight:900;text-decoration:none">🛍️ Parcours cliente guidé</a>'
 +'<a href="parcours-guide.html#eleve" style="display:inline-flex;align-items:center;min-height:52px;padding:12px 18px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid #ffc7e2;color:#fff;font-weight:900;text-decoration:none">🎓 Parcours élève guidé</a>'
 +'<a href="mailto:bellabay.coiffure@gmail.com?subject=Accompagnement%20Bella%20Bay" style="display:inline-flex;align-items:center;min-height:52px;padding:12px 18px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid #ffc7e2;color:#fff;font-weight:900;text-decoration:none">✍️ Écrire à Bella IA / support</a>'
 +'</div>';
 document.body.appendChild(s);
})();
