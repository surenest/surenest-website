/* SureNest AI Assistant v4 - requirement collector only. No rates, no listings. Team contacts the customer. */
(function(){
'use strict';
var WA='919802023536',PHONE='9802023536';
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
var req=store('surenest_requirement_v4')||{};
function save(){store('surenest_requirement_v4',req);}
var FIELDS=[
{key:'type',q:'Aapko kya chahiye - plot, flat, commercial property ya lease par jagah?',chips:['Plot chahiye','Flat chahiye','Commercial chahiye','Lease chahiye']},
{key:'budget',q:'Aapka budget kitna hai? (jaise 50 lakh, 1 crore)',chips:['50 lakh tak','50 lakh - 1 crore','1 - 2 crore','2 crore se upar']},
{key:'range',q:'Budget ki range kya rakhein - kya aap thoda upar-neeche ja sakte hain, ya budget bilkul fixed hai?',chips:['Budget fixed hai','Thoda upar ja sakta hai','Achhi property par zyada bhi chalega']},
{key:'area',q:'Area kahan chahiye? (Rewari city, Kosli Road, AIIMS ke paas, Dharuhera, Bawal ya koi aur jagah)',chips:['Rewari city','Kosli Road','AIIMS ke paas','Dharuhera / Bawal']},
{key:'sector',q:'Rewari mein koi particular sector ya colony pasand hai? Agar nahi, to "koi bhi" likh dijiye.',chips:['Koi bhi chalega','Sector 19','Sector 3','Galaxy Homes-2']},
{key:'size',q:'Size kitna chahiye? (kitne gaj, ya flat hai to kitne BHK)',chips:['100-200 gaj','200-350 gaj','350 gaj se bada','2 BHK']},
{key:'purpose',q:'Purpose kya hai - apna ghar banana hai, investment hai, ya business ke liye chahiye?',chips:['Apna ghar','Investment','Business']},
{key:'timeline',q:'Kab tak lena hai - turant, 1-3 mahine mein, ya abhi sirf jaankari le rahe hain?',chips:['Turant lena hai','1-3 mahine mein','Abhi jaankari le raha hoon']},
{key:'name',q:'Bahut badhiya. Aapka naam kya hai?',chips:[]},
{key:'mobile',q:'Aapka mobile number bata dijiye, taaki hamari team aapse contact kar sake.',chips:[]}];
function missing(){for(var i=0;i<FIELDS.length;i++){if(!req[FIELDS[i].key])return FIELDS[i];}return null;}
function parseKnown(text){
 var t=(''+text).toLowerCase();
 if(!req.type){if(/flat|bhk|builder floor/.test(t))req.type='Flat';else if(/commercial|shop|dukan|showroom/.test(t))req.type='Commercial';else if(/lease|kiraya|rent|godown|warehouse/.test(t))req.type='Lease';else if(/plot|zameen|land/.test(t))req.type='Plot';}
 if(!req.budget){var m=t.match(/([\d.]+)\s*(crore|cr|lakh|lac)/);if(m)req.budget=m[1]+' '+(m[2].indexOf('cr')===0?'crore':'lakh');}
 if(!req.area){if(/kosli/.test(t))req.area='Kosli Road';else if(/aiims/.test(t))req.area='AIIMS ke paas';else if(/dharuhera|bawal/.test(t))req.area='Dharuhera / Bawal';else if(/rewari/.test(t))req.area='Rewari';}
 if(!req.sector){var s=t.match(/sector\s*(\d+)/);if(s)req.sector='Sector '+s[1];else if(/ansal/.test(t))req.sector='Ansal Town Sector 19';else if(/galaxy/.test(t))req.sector='Galaxy Homes-2';else if(/pyramid/.test(t))req.sector='Pyramid';else if(/tathastu/.test(t))req.sector='Tathastu';}
 if(!req.size){var g=t.match(/(\d+)\s*(gaj|gaz|sq)/);if(g)req.size=g[1]+' gaj';var b=t.match(/(\d)\s*bhk/);if(b)req.size=b[1]+' BHK';}
 if(!req.purpose){if(/investment|invest/.test(t))req.purpose='Investment';else if(/business|dukan|showroom|office/.test(t))req.purpose='Business';else if(/ghar|rehna|family/.test(t))req.purpose='Apna ghar';}
 save();
}
var css='#sn-btn{position:fixed;right:14px;bottom:84px;z-index:9998;width:54px;height:54px;border-radius:50%;border:2px solid #c9a24b;background:radial-gradient(circle at 32% 28%,#12614d,#052e25 72%);box-shadow:0 8px 22px rgba(5,46,37,.38);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;transition:opacity .25s,transform .25s}'
+'#sn-btn svg{width:30px;height:30px}#sn-btn .sn-dot{position:absolute;top:1px;right:1px;width:11px;height:11px;border-radius:50%;background:#25d366;border:2px solid #fff}'
+'#sn-btn.sn-hide{opacity:0;pointer-events:none;transform:translateY(14px)}'
+'#sn-chat{position:fixed;right:12px;bottom:148px;z-index:9999;width:min(340px,calc(100vw - 24px));height:min(520px,calc(100dvh - 170px));background:#fffdf7;border:1px solid #e3d3a8;border-radius:20px;box-shadow:0 18px 48px rgba(5,46,37,.30);display:none;flex-direction:column;overflow:hidden;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;transform-origin:bottom right}'
+'#sn-chat.sn-open{display:flex;animation:snIn .28s cubic-bezier(.2,.9,.3,1.15)}@keyframes snIn{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}'
+'#sn-head{background:linear-gradient(135deg,#07392c,#0b5a45);color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px}'
+'#sn-head .sn-logo{width:38px;height:38px;border-radius:50%;border:1.5px solid #c9a24b;background:#052e25;display:flex;align-items:center;justify-content:center;flex:none}#sn-head .sn-logo svg{width:22px;height:22px}'
+'#sn-head b{font-size:15px;display:block}#sn-head small{font-size:11.5px;color:#d8c98f;display:block;margin-top:1px}'
+'#sn-close{margin-left:auto;background:rgba(255,255,255,.12);border:0;color:#fff;width:30px;height:30px;border-radius:50%;font-size:16px;cursor:pointer;flex:none}'
+'#sn-msgs{flex:1;overflow-y:auto;padding:12px;background:linear-gradient(#fffdf7,#f7f1de)}'
+'.sn-m{max-width:86%;padding:9px 12px;border-radius:14px;margin:0 0 9px;font-size:13.5px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}'
+'.sn-bot{background:#fff;border:1px solid #eadfbc;color:#17352c;border-bottom-left-radius:4px}.sn-user{background:#0b5a45;color:#fff;margin-left:auto;border-bottom-right-radius:4px}'
+'#sn-quick{display:flex;gap:6px;flex-wrap:wrap;padding:8px 10px 2px;background:#fffdf7}#sn-quick button{border:1px solid #c9a24b;background:#fff;color:#07392c;border-radius:999px;padding:6px 10px;font-size:12px;cursor:pointer}'
+'#sn-form{display:flex;gap:8px;padding:10px;background:#fffdf7;border-top:1px solid #eadfbc}'
+'#sn-in{flex:1;border:1px solid #d9c98f;border-radius:999px;padding:10px 14px;font-size:14px;outline:none;min-width:0}'
+'#sn-send{background:linear-gradient(135deg,#0b5a45,#07392c);color:#f3d98b;border:0;border-radius:50%;width:42px;height:42px;font-size:17px;cursor:pointer;flex:none}'
+'@media(max-width:480px){#sn-btn{width:52px;height:52px;bottom:82px;right:12px}#sn-chat{bottom:144px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var logoSvg='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 25 L24 10 L40 25" fill="none" stroke="#e7c66a" stroke-width="3.4" stroke-linecap="round"/><path d="M14 24 V38 H34 V24" fill="none" stroke="#e7c66a" stroke-width="3" stroke-linejoin="round"/><text x="24" y="35" text-anchor="middle" font-size="11" font-weight="700" fill="#f3d98b" font-family="Georgia,serif">SN</text></svg>';
var btn=document.createElement('button');btn.id='sn-btn';btn.setAttribute('aria-label','SureNest AI Assistant kholein');btn.innerHTML=logoSvg+'<span class="sn-dot"></span>';
var box=document.createElement('div');box.id='sn-chat';box.setAttribute('role','dialog');box.setAttribute('aria-label','SureNest AI Assistant');
box.innerHTML='<div id="sn-head"><span class="sn-logo">'+logoSvg+'</span><span><b>SureNest AI Assistant</b><small>Namaste - aapki requirement batayein</small></span><button id="sn-close" aria-label="Chat band karein">&times;</button></div><div id="sn-msgs"></div><div id="sn-quick"></div><form id="sn-form"><input id="sn-in" autocomplete="off" placeholder="Apna jawab likhein..." aria-label="Apna jawab likhein"><button id="sn-send" aria-label="Bhejein">&#10148;</button></form>';
document.body.appendChild(btn);document.body.appendChild(box);
var msgs=box.querySelector('#sn-msgs'),input=box.querySelector('#sn-in'),quick=box.querySelector('#sn-quick'),welcomed=false,started=false,done=false;
function add(text,who){var d=document.createElement('div');d.className='sn-m '+(who==='user'?'sn-user':'sn-bot');d.textContent=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;}
function setQuick(items){quick.innerHTML='';(items||[]).forEach(function(q){var b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=function(){send(q);};quick.appendChild(b);});}
function askNext(prefix){
 var f=missing();
 if(!f){finish();return;}
 add((prefix?prefix+'\n':'')+f.q,'bot');setQuick(f.chips);
}
function summary(){
 var labels={type:'Kya chahiye',budget:'Budget',range:'Budget range',area:'Area',sector:'Sector/Colony',size:'Size',purpose:'Purpose',timeline:'Kab lena hai',name:'Naam',mobile:'Mobile'};
 return FIELDS.map(function(f){return labels[f.key]+': '+(req[f.key]||'-');}).join('\n');
}
function finish(){
 done=true;
 add('Dhanyavaad'+(req.name?', '+req.name:'')+'! Aapki poori requirement note kar li hai:\n\n'+summary()+'\n\nHamari team jald hi aapse contact karegi. Neeche "WhatsApp par bhejein" dabakar ye detail seedha hamari team ko bhej dijiye, taaki aapko jald se jald sahi options mil sakein.','bot');
 setQuick(['WhatsApp par bhejein']);
}
function openChat(){
 box.classList.add('sn-open');
 if(!welcomed){welcomed=true;add('Namaste! Main SureNest AI Assistant hoon.\nSir, aap apni requirement bata dijiye, hamari team aapse contact kar legi.','bot');started=true;askNext();}
 setTimeout(function(){input.focus();},60);
}
btn.onclick=function(){box.classList.contains('sn-open')?box.classList.remove('sn-open'):openChat();};
box.querySelector('#sn-close').onclick=function(){box.classList.remove('sn-open');};
function send(text){
 text=(''+text).trim();if(!text)return;add(text,'user');input.value='';
 setTimeout(function(){
  if(done){
   if(/whatsapp/i.test(text)){
    var msg='Namaste SureNest, meri requirement ye hai:\n'+summary();
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank');
    add('WhatsApp khul gaya hai. Wahan Send dabate hi aapki requirement hamari team ko mil jayegi. Dhanyavaad!','bot');setQuick([]);return;
   }
   add('Aapki requirement note hai, hamari team jald contact karegi. Detail bhejne ke liye "WhatsApp par bhejein" dabayein.','bot');setQuick(['WhatsApp par bhejein']);return;
  }
  var current=missing();
  if(!started){
   started=true;parseKnown(text);
   askNext('Sir, aap apni requirement bata dijiye, hamari team aapse contact kar legi.');
   return;
  }
  if(current){
   if(current.key==='mobile'){
    var m=text.replace(/\D/g,'');
    if(m.length<10){add('Kripya sahi 10-digit mobile number likhein, taaki hamari team aapse contact kar sake.','bot');return;}
    req.mobile=m.slice(-10);save();askNext();return;
   }
   if(current.key==='name'){
    if(text.length<2){add('Kripya apna naam likhein.','bot');return;}
    req.name=text;save();askNext();return;
   }
   req[current.key]=text;save();parseKnown(text);
   var next=missing();
   if(next)askNext();else finish();
   return;
  }
  finish();
 },300);
}
box.querySelector('#sn-form').addEventListener('submit',function(e){e.preventDefault();send(input.value);});
try{var foot=document.querySelector('footer');if(foot&&'IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(en){btn.classList.toggle('sn-hide',en.isIntersecting&&!box.classList.contains('sn-open'));});},{threshold:0.08}).observe(foot);}}catch(e){}
})();
