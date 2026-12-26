/* SureNest Assistant v5 - Let's chat pill + requirement form. No rates, no listings. */
(function(){
'use strict';
var WA='919802023536';
var css='#sn-btn{position:fixed;right:14px;bottom:84px;z-index:9998;display:flex;align-items:center;gap:9px;background:#fff;color:#052e25;border:1px solid #e3d3a8;border-radius:999px;padding:7px 16px 7px 8px;font:700 15px system-ui,Arial,sans-serif;box-shadow:0 10px 28px rgba(5,46,37,.28);cursor:pointer;transition:opacity .25s,transform .25s}'
+'#sn-btn img{width:34px;height:34px;border-radius:50%;object-fit:cover;border:2px solid #c9a24b}'
+'#sn-btn .sn-dot{position:absolute;left:34px;bottom:7px;width:11px;height:11px;border-radius:50%;background:#25d366;border:2px solid #fff}'
+'#sn-btn.sn-hide{opacity:0;pointer-events:none;transform:translateY(14px)}'
+'#sn-card{position:fixed;right:12px;bottom:148px;z-index:9999;width:min(350px,calc(100vw - 24px));max-height:min(640px,calc(100dvh - 165px));overflow-y:auto;background:#fff;border-radius:24px;box-shadow:0 22px 55px rgba(5,46,37,.32);display:none;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#17352c;transform-origin:bottom right}'
+'#sn-card.sn-open{display:block;animation:snIn .28s cubic-bezier(.2,.9,.3,1.12)}@keyframes snIn{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}'
+'#sn-top{padding:20px 20px 4px;text-align:center;position:relative}'
+'#sn-ava{width:72px;height:72px;border-radius:50%;object-fit:cover;border:3px solid #c9a24b}'
+'#sn-online{position:absolute;left:calc(50% + 22px);top:74px;width:16px;height:16px;border-radius:50%;background:#25d366;border:3px solid #fff}'
+'#sn-top h3{margin:10px 0 2px;font-size:19px;color:#052e25}#sn-top p{margin:0;color:#0b5a45;font-size:13px;font-weight:600}'
+'#sn-close{position:absolute;right:14px;top:14px;background:#f1ead2;border:0;width:32px;height:32px;border-radius:50%;font-size:17px;cursor:pointer;color:#052e25}'
+'#sn-greet{background:#f3f7f4;border:1px solid #dce8df;border-radius:16px;border-bottom-left-radius:4px;padding:12px 14px;margin:16px 18px 4px;font-size:14.5px;line-height:1.55}'
+'#sn-form{padding:14px 18px 20px;display:grid;gap:10px}'
+'#sn-form label{font-size:13px;font-weight:700;color:#052e25;display:grid;gap:5px}'
+'#sn-form input,#sn-form select{padding:13px 15px;border:1.5px solid #ddd6bd;border-radius:14px;font-size:15px;width:100%;background:#fff;color:#17352c;outline:none}'
+'#sn-form input:focus,#sn-form select:focus{border-color:#0b5a45}'
+'#sn-cta{background:linear-gradient(135deg,#0b5a45,#052e25);color:#fff;border:0;border-radius:16px;padding:16px;font-size:16.5px;font-weight:800;cursor:pointer;margin-top:4px;box-shadow:0 10px 22px rgba(11,90,69,.3)}'
+'#sn-err{display:none;color:#b3261e;font-size:13.5px;font-weight:600}'
+'#sn-done{display:none;padding:4px 18px 22px;text-align:center}'
+'#sn-done .tick{font-size:40px}#sn-wa{display:block;background:#25d366;color:#fff;border-radius:16px;padding:15px;font-weight:800;font-size:16px;margin-top:12px}'
+'#sn-chatrow{display:flex;gap:8px;padding:0 18px 20px}#sn-chatrow input{flex:1;padding:12px 14px;border:1.5px solid #ddd6bd;border-radius:999px;font-size:14px;min-width:0}'
+'#sn-chatrow button{background:#c9a24b;border:0;border-radius:50%;width:44px;height:44px;font-size:17px;cursor:pointer;color:#052e25;flex:none}'
+'#sn-reply{display:none;margin:0 18px 12px;background:#fff8e6;border:1px solid #eadfbc;border-radius:14px;padding:11px 13px;font-size:14px}'
+'@media(max-width:480px){#sn-btn{bottom:82px;right:12px}#sn-card{bottom:144px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var btn=document.createElement('button');btn.id='sn-btn';btn.setAttribute('aria-label',"Let's chat - SureNest assistant kholein");
btn.innerHTML='<img src="/surenest-logo.webp" alt=""><span class="sn-dot"></span>Let\'s chat';
var card=document.createElement('div');card.id='sn-card';card.setAttribute('role','dialog');card.setAttribute('aria-label','SureNest requirement form');
card.innerHTML='<div id="sn-top"><button id="sn-close" aria-label="Band karein">&times;</button><img id="sn-ava" src="/surenest-logo.webp" alt="SureNest logo"><span id="sn-online"></span><h3>SureNest</h3><p>Online - team jald contact karegi</p></div>'
+'<div id="sn-greet">Namaste! Aap apni requirement bata dijiye, hamari team aapse contact kar legi.</div>'
+'<form id="sn-form">'
+'<label>Naam<input id="f-name" autocomplete="name" placeholder="Aapka naam"></label>'
+'<label>Mobile number<input id="f-mobile" inputmode="tel" autocomplete="tel" placeholder="10-digit mobile number"></label>'
+'<label>Kya chahiye<select id="f-type"><option value="">Select karein</option><option>Plot</option><option>Flat</option><option>Commercial</option><option>Lease</option></select></label>'
+'<label>Budget range<select id="f-budget"><option value="">Select karein</option><option>50 lakh tak</option><option>50 lakh - 1 crore</option><option>1 - 2 crore</option><option>2 crore se upar</option></select></label>'
+'<label>Area / Sector (Rewari mein kahan)<input id="f-area" placeholder="Jaise Sector 19, Kosli Road, AIIMS ke paas"></label>'
+'<label>Size (gaj)<input id="f-size" placeholder="Jaise 200 gaj / 2 BHK"></label>'
+'<label>Kab lena hai<select id="f-timeline"><option value="">Select karein</option><option>Turant lena hai</option><option>1-3 mahine mein</option><option>Abhi jaankari le raha hoon</option></select></label>'
+'<div id="sn-err"></div><button id="sn-cta" type="submit">Team se contact karwayein</button></form>'
+'<div id="sn-done"><div class="tick">&#10003;</div><strong>Dhanyavaad! Requirement note kar li hai.</strong><p>Hamari team jald aapse contact karegi. Detail turant bhejne ke liye neeche WhatsApp par bhejein.</p><a id="sn-wa" href="#" target="_blank" rel="noopener">WhatsApp par bhejein</a></div>'
+'<div id="sn-reply"></div><div id="sn-chatrow"><input id="sn-q" placeholder="Kuch poochna hai? Yahan likhein" aria-label="Sawal likhein"><button id="sn-qs" aria-label="Bhejein">&#10148;</button></div>';
document.body.appendChild(btn);document.body.appendChild(card);
function el(id){return card.querySelector(id);}
btn.onclick=function(){card.classList.toggle('sn-open');};
el('#sn-close').onclick=function(){card.classList.remove('sn-open');};
el('#sn-form').addEventListener('submit',function(e){
 e.preventDefault();
 var name=el('#f-name').value.trim(),mobile=el('#f-mobile').value.replace(/\D/g,''),type=el('#f-type').value,budget=el('#f-budget').value,area=el('#f-area').value.trim(),size=el('#f-size').value.trim(),timeline=el('#f-timeline').value,err=el('#sn-err');
 function fail(m){err.textContent=m;err.style.display='block';}
 if(name.length<2)return fail('Kripya apna naam likhein.');
 if(mobile.length<10)return fail('Kripya sahi 10-digit mobile number likhein.');
 if(!type)return fail('Kripya batayein kya chahiye - plot, flat, commercial ya lease.');
 if(!budget)return fail('Kripya budget range select karein.');
 err.style.display='none';
 var lines=['Namaste SureNest, meri requirement ye hai:','Naam: '+name,'Mobile: '+mobile.slice(-10),'Kya chahiye: '+type,'Budget range: '+budget,'Area/Sector: '+(area||'-'),'Size: '+(size||'-'),'Kab lena hai: '+(timeline||'-')];
 el('#sn-wa').href='https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n'));
 el('#sn-form').style.display='none';el('#sn-done').style.display='block';card.scrollTop=0;
});
function ask(){
 var q=el('#sn-q').value.trim();if(!q)return;
 var r=el('#sn-reply');r.style.display='block';
 r.textContent='Sir, aap apni requirement bata dijiye, hamari team aapse contact kar legi. Upar form mein detail bhar dijiye.';
 el('#sn-q').value='';card.scrollTop=0;
}
el('#sn-qs').onclick=ask;
el('#sn-q').addEventListener('keydown',function(e){if(e.key==='Enter')ask();});
try{var foot=document.querySelector('footer');if(foot&&'IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(en){btn.classList.toggle('sn-hide',en.isIntersecting&&!card.classList.contains('sn-open'));});},{threshold:0.05}).observe(foot);}}catch(e){}
})();
