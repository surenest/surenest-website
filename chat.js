/* SureNest AI Assistant v3 - compact premium chat. Data: /properties.json (single source). No API key, no external AI. */
(function(){
'use strict';
var WA='919802023536',PHONE='9802023536';
var FALLBACK={lastUpdated:'2026-12-26',properties:[
{id:'ansal',name:'Ansal Town, Sector 19',area:'Sector 19, Rewari',type:'Residential plot',sizeGaj:358,size:'358 Gaj',ratePerGaj:85000,rate:'Rs 85,000 per Gaj',totalApprox:30430000,status:'Available',lastUpdated:'2026-12-26'},
{id:'kosli',name:'Kosli-Rewari Road Commercial Plot',area:'Kosli-Rewari Road, Rewari',type:'Commercial plot',sizeGaj:305,size:'305 Gaj',ratePerGaj:75000,rate:'Rs 75,000 per Gaj',totalApprox:22875000,status:'Available',lastUpdated:'2026-12-26'},
{id:'lease',name:'1 Acre Land on Lease',area:'Rewari',type:'Lease land',sizeGaj:4840,size:'1 acre (4,840 Gaj)',ratePerGaj:null,rate:'Rs 1,00,000 to 1,50,000 per month',status:'Available',lastUpdated:'2026-12-26'},
{id:'galaxy',name:'Galaxy Homes-2',area:'Rewari',type:'Residential',size:'Sizes on request',ratePerGaj:null,rate:'Rate confirm karke bataunga',status:'Enquiry open',lastUpdated:'2026-12-26'},
{id:'pyramid',name:'Pyramid',area:'Rewari',type:'Residential',size:'Sizes on request',ratePerGaj:null,rate:'Rate confirm karke bataunga',status:'Enquiry open',lastUpdated:'2026-12-26'},
{id:'tathastu',name:'Tathastu MQ',area:'Rewari',type:'Residential',size:'Sizes on request',ratePerGaj:null,rate:'Rate confirm karke bataunga',status:'Enquiry open',lastUpdated:'2026-12-26'},
{id:'aiims',name:'Shops near AIIMS Rewari',area:'Near AIIMS, Rewari',type:'Commercial shop',size:'Sizes on request',ratePerGaj:null,rate:'Rate on request - confirm karke bataunga',status:'Enquiry open',lastUpdated:'2026-12-26'},
{id:'reverence',name:'Reverence Ashadeep, Bhiwadi',area:'Bhiwadi',type:'Residential',size:'Sizes on request',ratePerGaj:null,rate:'Rate unconfirmed - confirm karke bataunga',status:'Enquiry open',lastUpdated:'2026-12-26'}]};
var DATA=FALLBACK;
try{fetch('/properties.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null;}).then(function(d){if(d&&d.properties&&d.properties.length)DATA=d;}).catch(function(){});}catch(e){}
function props(){return DATA.properties||[];}
function inr(n){return 'Rs '+Math.round(n).toLocaleString('en-IN');}
function cr(n){return n>=1e7?' (lagbhag Rs '+(n/1e7).toFixed(2).replace(/\.00$/,'')+' crore)':'';}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
var mem=store('surenest_chat_memory_v3')||{};
function saveMem(){store('surenest_chat_memory_v3',mem);}
function logUnknown(q){var log=store('surenest_learning_log')||[];q=(''+q).trim();if(!q||log.some(function(x){return x.q.toLowerCase()===q.toLowerCase();}))return;log.push({q:q,at:new Date().toISOString()});store('surenest_learning_log',log.slice(-50));}
function parseBudget(s){s=(''+s).toLowerCase().replace(/,/g,'');var m=s.match(/([\d.]+)\s*(crore|cr)\b/);if(m)return parseFloat(m[1])*1e7;m=s.match(/([\d.]+)\s*(lakh|lac)\b/);if(m)return parseFloat(m[1])*1e5;m=s.match(/(\d{6,})/);if(m)return parseFloat(m[1]);return null;}
function findProp(t){var map=[['ansal',/ansal|sector ?19/],['kosli',/kosli/],['lease',/lease|kiraya|rent|acre|godown|warehouse/],['galaxy',/galaxy/],['pyramid',/pyramid/],['tathastu',/tathastu/],['aiims',/aiims|hospital/],['reverence',/reverence|ashadeep|bhiwadi/]];for(var i=0;i<map.length;i++){if(map[i][1].test(t)){var id=map[i][0];return props().filter(function(p){return p.id.indexOf(id)===0;})[0]||null;}}return null;}
function detail(p){var s=p.name+'\nArea: '+p.area+' | '+p.type+'\nSize: '+p.size+'\nRate: '+p.rate;if(p.totalApprox)s+='\nTotal lagbhag: '+inr(p.totalApprox)+cr(p.totalApprox);s+='\nStatus: '+p.status+'\nDetail updated: '+(p.lastUpdated||DATA.lastUpdated||'');return s;}
function answer(raw){
 var t=(''+raw).toLowerCase();
 var budget=parseBudget(t);if(budget){mem.budget=budget;saveMem();}
 var p=findProp(t);if(p){mem.interest=p.name;mem.area=p.area;saveMem();}
 var priced=props().filter(function(x){return x.ratePerGaj;}).sort(function(a,b){return a.ratePerGaj-b.ratePerGaj;});
 var cheapest=priced[0];
 if(/^(hi|hello|namaste|namaskar|hey|ram ram)\b/.test(t))return 'Namaste! Main SureNest AI Assistant hoon. Aap budget, area ya property ka naam batayein - main Rewari ki updated detail dunga. Call: '+PHONE;
 if(/site visit|visit book|dekhna hai|dikha|appointment/.test(t)&&!/sasta|budget|rate|price/.test(t))return 'Site visit ke liye aap seedha call ya WhatsApp karein: '+PHONE+'. Ya yahan apna naam aur mobile number likh dein, hum visit confirm kar denge.'+(mem.budget?' Aapka budget '+inr(mem.budget)+' note hai, dobara nahi poochunga.':'');
 if(/sasta|sabse kam|cheapest|mehenga|mahanga|costliest/.test(t)||budget){
   var out='';
   if(cheapest)out+='Rate ke hisab se sabse sasta confirmed plot: '+cheapest.name+' - '+cheapest.rate+', '+cheapest.size+', total lagbhag '+inr(cheapest.totalApprox)+cr(cheapest.totalApprox)+'.';
   if(priced[1])out+='\nDoosra confirmed option: '+priced[1].name+' - '+priced[1].rate+', total lagbhag '+inr(priced[1].totalApprox)+cr(priced[1].totalApprox)+'.';
   if(mem.budget){var fit=priced.filter(function(x){return x.totalApprox&&x.totalApprox<=mem.budget;});out+='\n\nAapke budget '+inr(mem.budget)+' mein: '+(fit.length?fit.map(function(x){return x.name;}).join(', ')+' fit hota hai.':'in dono bade plots ka total budget se upar hai. Chhote size ya Galaxy Homes-2, Pyramid, Tathastu MQ jaise options ka rate main confirm karke bataunga - jhootha rate nahi dunga.');}
   if(/site visit|visit/.test(t))out+='\n\nSite visit book karne ke liye call/WhatsApp: '+PHONE+'. Ya yahan naam aur mobile number likh dein.';
   return out;
 }
 if(p)return detail(p)+'\n\nSite visit ya booking ke liye call/WhatsApp: '+PHONE;
 if(/shop|dukan|commercial/.test(t))return detail(props().filter(function(x){return /shop|commercial/i.test(x.type);})[0]||props()[1])+'\n\nKosli-Rewari Road commercial plot bhi hai: 305 Gaj, Rs 75,000 per Gaj.';
 if(/sab|all|list|property|properties|options|kya kya|dikhao/.test(t))return 'SureNest ke paas abhi '+props().length+' property details hain (updated '+(DATA.lastUpdated||'')+'):\n'+props().map(function(x,i){return (i+1)+'. '+x.name+' - '+x.size+' - '+x.rate;}).join('\n')+'\n\nKisi ek ka naam likhein, poori detail dunga.';
 if(/map|sector map|naksha/.test(t))return 'Rewari ke sector maps yahan dekhein: surenest.in/maps.html\nKisi sector ka map na mile to call karein: '+PHONE;
 if(/phone|number|call|contact|whatsapp|sampark/.test(t))return 'SureNest se sampark karein:\nCall / WhatsApp: '+PHONE+'\nHum Rewari mein plots, shops aur lease mein madad karte hain.';
 if(/size|gaj|kitna bada|area kitna/.test(t))return 'Confirmed sizes:\nAnsal Town Sector 19: 358 Gaj\nKosli-Rewari Road: 305 Gaj\nLease land: 1 acre (4,840 Gaj)\nBaaki projects ke sizes request par confirm karke bataunga.';
 if(/rate|price|daam|kimat|keemat/.test(t))return 'Confirmed rates:\nAnsal Town Sector 19: Rs 85,000 per Gaj (358 Gaj)\nKosli-Rewari Road: Rs 75,000 per Gaj (305 Gaj)\n1 acre lease: Rs 1,00,000-1,50,000 per month\nGalaxy Homes-2, Pyramid, Tathastu MQ, AIIMS shops aur Reverence Ashadeep ka rate confirm karke bataunga.';
 if(/thank|dhanyavaad|shukriya/.test(t))return 'Dhanyavaad! Kuch aur janna ho to poochiye, ya call karein: '+PHONE;
 logUnknown(raw);
 return 'Namaste, ye sawal main abhi pakka samajh nahi paya, isliye galat jawab nahi dunga. Maine ye sawal note kar liya hai taaki SureNest team mujhe sikha sake. Aap budget, area ya property ka naam likh kar pooch sakte hain, ya seedha call karein: '+PHONE;
}
var css='#sn-btn{position:fixed;right:14px;bottom:84px;z-index:9998;width:54px;height:54px;border-radius:50%;border:2px solid #c9a24b;background:radial-gradient(circle at 32% 28%,#12614d,#052e25 72%);box-shadow:0 8px 22px rgba(5,46,37,.38);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;transition:opacity .25s,transform .25s}'
+'#sn-btn svg{width:30px;height:30px}'
+'#sn-btn .sn-dot{position:absolute;top:1px;right:1px;width:11px;height:11px;border-radius:50%;background:#25d366;border:2px solid #fff}'
+'#sn-btn.sn-hide{opacity:0;pointer-events:none;transform:translateY(14px)}'
+'#sn-chat{position:fixed;right:12px;bottom:148px;z-index:9999;width:min(340px,calc(100vw - 24px));height:min(520px,calc(100dvh - 170px));background:#fffdf7;border:1px solid #e3d3a8;border-radius:20px;box-shadow:0 18px 48px rgba(5,46,37,.30);display:none;flex-direction:column;overflow:hidden;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;transform-origin:bottom right}'
+'#sn-chat.sn-open{display:flex;animation:snIn .28s cubic-bezier(.2,.9,.3,1.15)}'
+'@keyframes snIn{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}'
+'#sn-head{background:linear-gradient(135deg,#07392c,#0b5a45);color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px}'
+'#sn-head .sn-logo{width:38px;height:38px;border-radius:50%;border:1.5px solid #c9a24b;background:#052e25;display:flex;align-items:center;justify-content:center;flex:none}'
+'#sn-head .sn-logo svg{width:22px;height:22px}'
+'#sn-head b{font-size:15px;letter-spacing:.2px;display:block}'
+'#sn-head small{font-size:11.5px;color:#d8c98f;display:block;margin-top:1px}'
+'#sn-close{margin-left:auto;background:rgba(255,255,255,.12);border:0;color:#fff;width:30px;height:30px;border-radius:50%;font-size:16px;cursor:pointer;flex:none}'
+'#sn-msgs{flex:1;overflow-y:auto;padding:12px;background:linear-gradient(#fffdf7,#f7f1de)}'
+'.sn-m{max-width:86%;padding:9px 12px;border-radius:14px;margin:0 0 9px;font-size:13.5px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}'
+'.sn-bot{background:#fff;border:1px solid #eadfbc;color:#17352c;border-bottom-left-radius:4px;box-shadow:0 2px 6px rgba(90,70,20,.07)}'
+'.sn-user{background:#0b5a45;color:#fff;margin-left:auto;border-bottom-right-radius:4px}'
+'#sn-quick{display:flex;gap:6px;flex-wrap:wrap;padding:8px 10px 2px;background:#fffdf7}'
+'#sn-quick button{border:1px solid #c9a24b;background:#fff;color:#07392c;border-radius:999px;padding:6px 10px;font-size:12px;cursor:pointer}'
+'#sn-form{display:flex;gap:8px;padding:10px;background:#fffdf7;border-top:1px solid #eadfbc}'
+'#sn-in{flex:1;border:1px solid #d9c98f;border-radius:999px;padding:10px 14px;font-size:14px;outline:none;min-width:0}'
+'#sn-in:focus{border-color:#0b5a45}'
+'#sn-send{background:linear-gradient(135deg,#0b5a45,#07392c);color:#f3d98b;border:0;border-radius:50%;width:42px;height:42px;font-size:17px;cursor:pointer;flex:none}'
+'@media(max-width:480px){#sn-btn{width:52px;height:52px;bottom:82px;right:12px}#sn-chat{bottom:144px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var logoSvg='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 25 L24 10 L40 25" fill="none" stroke="#e7c66a" stroke-width="3.4" stroke-linecap="round"/><path d="M14 24 V38 H34 V24" fill="none" stroke="#e7c66a" stroke-width="3" stroke-linejoin="round"/><text x="24" y="35" text-anchor="middle" font-size="11" font-weight="700" fill="#f3d98b" font-family="Georgia,serif">SN</text></svg>';
var btn=document.createElement('button');btn.id='sn-btn';btn.setAttribute('aria-label','SureNest AI Assistant kholein');btn.innerHTML=logoSvg+'<span class="sn-dot"></span>';
var box=document.createElement('div');box.id='sn-chat';box.setAttribute('role','dialog');box.setAttribute('aria-label','SureNest AI Assistant');
box.innerHTML='<div id="sn-head"><span class="sn-logo">'+logoSvg+'</span><span><b>SureNest AI Assistant</b><small>Namaste - Rewari property madad</small></span><button id="sn-close" aria-label="Chat band karein">&times;</button></div><div id="sn-msgs"></div><div id="sn-quick"></div><form id="sn-form"><input id="sn-in" autocomplete="off" placeholder="Apna sawal likhein..." aria-label="Apna sawal likhein"><button id="sn-send" aria-label="Bhejein">&#10148;</button></form>';
document.body.appendChild(btn);document.body.appendChild(box);
var msgs=box.querySelector('#sn-msgs'),input=box.querySelector('#sn-in'),quick=box.querySelector('#sn-quick'),welcomed=false,leadStep=0,lead={};
function add(text,who){var d=document.createElement('div');d.className='sn-m '+(who==='user'?'sn-user':'sn-bot');d.textContent=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;}
function setQuick(items){quick.innerHTML='';items.forEach(function(q){var b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=function(){send(q);};quick.appendChild(b);});}
var QUICK=['Sabse sasta plot','Ansal Town rate','Kosli Road plot','Site visit book karein'];
function openChat(){box.classList.add('sn-open');if(!welcomed){welcomed=true;add('Namaste! Main SureNest AI Assistant hoon.\nRewari mein plot, shop ya lease ki updated detail ke liye budget, area ya property ka naam batayein.','bot');setQuick(QUICK);}setTimeout(function(){input.focus();},60);}
btn.onclick=function(){box.classList.contains('sn-open')?box.classList.remove('sn-open'):openChat();};
box.querySelector('#sn-close').onclick=function(){box.classList.remove('sn-open');};
function waReport(){
 var log=store('surenest_learning_log')||[];
 var lines=['Namaste SureNest, mujhe property ki detail chahiye.'];
 if(lead.name)lines.push('Naam: '+lead.name);
 if(lead.mobile)lines.push('Mobile: '+lead.mobile);
 if(mem.budget)lines.push('Budget: '+inr(mem.budget));
 if(mem.interest)lines.push('Interest: '+mem.interest);
 if(mem.area)lines.push('Area: '+mem.area);
 if(log.length){lines.push('','Ye sawal samajh nahi aaya (agent ko sikhana hai):');log.forEach(function(x){lines.push('- '+x.q);});}
 return 'https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n'));
}
function send(text){
 text=(''+text).trim();if(!text)return;add(text,'user');input.value='';
 setTimeout(function(){
  if(leadStep===1){lead.name=text;leadStep=2;add('Dhanyavaad '+text+'. Ab apna 10-digit mobile number likhein, hum site visit confirm kar denge.','bot');return;}
  if(leadStep===2){var m=text.replace(/\D/g,'');if(m.length<10){add('Kripya sahi 10-digit mobile number likhein.','bot');return;}lead.mobile=m.slice(-10);leadStep=0;add('Bahut badhiya! Aapki detail taiyaar hai. Neeche WhatsApp par bhejne se SureNest team aapko site visit confirm karegi. Call: '+PHONE,'bot');setQuick(['WhatsApp par bhejein','Sabse sasta plot']);return;}
  if(/whatsapp par bhejein/i.test(text)){window.open(waReport(),'_blank');add('WhatsApp khul gaya hai. Wahan Send dabate hi aapki detail SureNest ko mil jayegi.','bot');setQuick(QUICK);return;}
  if(/site visit book/i.test(text)&&!/budget|sasta|rate/.test(text.toLowerCase())){leadStep=1;add('Zaroor. Site visit ke liye pehle apna naam likhein.'+(mem.budget?' Aapka budget '+inr(mem.budget)+' pehle se note hai.':''),'bot');setQuick([]);return;}
  add(answer(text),'bot');setQuick(QUICK);
 },260);
}
box.querySelector('#sn-form').addEventListener('submit',function(e){e.preventDefault();send(input.value);});
try{var foot=document.querySelector('footer');if(foot&&'IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(en){btn.classList.toggle('sn-hide',en.isIntersecting&&!box.classList.contains('sn-open'));});},{threshold:0.08}).observe(foot);}}catch(e){}
})();
