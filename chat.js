/* SureNest AI Assistant - free on-website chat agent.
   Answers listings/rates/maps, qualifies budget+requirement,
   collects name+mobile, sends lead report to WhatsApp 9802023536. */
(function(){
var WA='919802023536';
var css=[
'#sn-chat-btn{position:fixed;right:16px;bottom:78px;z-index:999;background:linear-gradient(180deg,#e8cf8f,#c9a24b);color:#241a05;border:0;border-radius:999px;padding:14px 20px;font-weight:900;font-size:15px;box-shadow:0 10px 26px rgba(0,0,0,.28);cursor:pointer;font-family:inherit}',
'#sn-chat{position:fixed;right:14px;bottom:140px;z-index:1000;width:min(380px,calc(100vw - 28px));height:min(560px,calc(100dvh - 170px));background:#fff;border-radius:20px;box-shadow:0 24px 60px rgba(0,0,0,.35);display:none;flex-direction:column;overflow:hidden;border:2px solid #c9a24b;font-family:inherit}',
'#sn-chat.open{display:flex}',
'#sn-head{background:linear-gradient(140deg,#071f17,#0f4a36);color:#fff;padding:14px 16px;display:flex;gap:12px;align-items:center}',
'#sn-head img{height:52px;background:#fff;border-radius:10px;padding:3px}',
'#sn-head b{font-family:Georgia,serif;letter-spacing:.05em}',
'#sn-head small{color:#e8cf8f;display:block}',
'#sn-close{margin-left:auto;background:none;border:0;color:#fff;font-size:22px;cursor:pointer}',
'#sn-msgs{flex:1;overflow-y:auto;padding:16px;background:#faf7ef;display:flex;flex-direction:column;gap:10px}',
'.sn-m{max-width:85%;padding:11px 14px;border-radius:16px;line-height:1.5;font-size:15px;white-space:pre-line}',
'.sn-bot{background:#fff;border:1px solid #e7dfca;align-self:flex-start;border-bottom-left-radius:4px}',
'.sn-user{background:#0a2e22;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}',
'#sn-quick{display:flex;gap:8px;flex-wrap:wrap;padding:10px 14px;background:#faf7ef;border-top:1px solid #e7dfca}',
'#sn-quick button{border:1.5px solid #c9a24b;background:#fff;color:#0a2e22;border-radius:999px;padding:8px 13px;font-weight:700;cursor:pointer;font-family:inherit}',
'#sn-form{display:flex;gap:8px;padding:12px;background:#fff;border-top:1px solid #e7dfca}',
'#sn-input{flex:1;border:1.5px solid #e7dfca;border-radius:999px;padding:12px 16px;font-size:15px;font-family:inherit;min-width:0}',
'#sn-send{background:#25d366;color:#fff;border:0;border-radius:999px;padding:12px 18px;font-weight:900;cursor:pointer;font-family:inherit}'
].join('');
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var btn=document.createElement('button');btn.id='sn-chat-btn';btn.textContent='💬 AI Assistant';document.body.appendChild(btn);
var box=document.createElement('div');box.id='sn-chat';
box.innerHTML='<div id="sn-head"><img src="/surenest-logo.webp" alt="SureNest"><div><b>SureNest AI Assistant</b><small>● Online — plots, rates, maps</small></div><button id="sn-close" aria-label="Close">×</button></div><div id="sn-msgs"></div><div id="sn-quick"></div><form id="sn-form"><input id="sn-input" placeholder="Apna sawal likhein..." autocomplete="off"><button id="sn-send" type="submit">Send</button></form>';
document.body.appendChild(box);
var msgs=box.querySelector('#sn-msgs'),quick=box.querySelector('#sn-quick'),input=box.querySelector('#sn-input');
var lead={name:'',mobile:'',budget:'',requirement:'',interest:''},step='',log=[];
function add(text,who){var d=document.createElement('div');d.className='sn-m '+(who==='user'?'sn-user':'sn-bot');d.textContent=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;log.push((who==='user'?'Customer: ':'Assistant: ')+text);}
function setQuick(list){quick.innerHTML='';list.forEach(function(q){var b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=function(){handle(q);};quick.appendChild(b);});}
var MENU=['Plot rates','Sector maps','Lease land','Site visit book karein'];
function menu(){setQuick(MENU);}
function askLead(interest){
  lead.interest=interest||lead.interest;step='name';
  add('Bahut badhiya. Main aapki requirement Gorav ji tak report ke saath pahuncha dunga.\nPehle apna naam bataiye?','bot');setQuick([]);
}
function finish(){
  step='';
  var report='🆕 Website Chat Lead Report\n'+
    'Naam: '+lead.name+'\nMobile: '+lead.mobile+'\nBudget: '+(lead.budget||'-')+
    '\nRequirement: '+(lead.requirement||'-')+'\nInterest: '+(lead.interest||'-')+
    '\n\n— Chat Summary —\n'+log.slice(-14).join('\n');
  try{var all=JSON.parse(localStorage.getItem('surenest_chat_leads')||'[]');all.push({at:new Date().toISOString(),lead:lead,report:report});localStorage.setItem('surenest_chat_leads',JSON.stringify(all));}catch(e){}
  add('Dhanyavaad '+lead.name+' ji! Aapki requirement note ho gayi hai.\nAb neeche button dabaiye — aapki poori chat report WhatsApp par SureNest tak pahunch jayegi, aur hum jald call karenge.','bot');
  setQuick(['📲 WhatsApp par report bhejein','Plot rates','Sector maps']);
  box.dataset.report=report;
}
function answer(t){
  var s=t.toLowerCase();
  if(/ansal/.test(s))return 'Ansal Town, Sector 19, Rewari — 358 gaj plot\nRate: ₹85,000 per gaj\nTotal approx. ₹3,04,30,000\nSite visit aur document check SureNest arrange karega.';
  if(/kosli/.test(s))return 'Kosli–Rewari Road, Rewari — 305 gaj main-road commercial plot, 2-side open\nRate: ₹75,000 per gaj\nTotal approx. ₹2,28,75,000';
  if(/galaxy/.test(s))return 'Galaxy Homes-2, Rewari me residential plots available hain. Latest rate live confirm karke bataya jayega — RERA details booking se pehle verify hongi.';
  if(/pyramid/.test(s))return 'Pyramid, Rewari me premium residential plots available hain. Latest rate live confirm karke bataya jayega.';
  if(/tathastu|mq/.test(s))return 'Tathastu MQ units Rewari me available hain. Latest rate live confirm karke bataya jayega.';
  if(/aiims|shop|dukan/.test(s))return 'AIIMS Rewari ke paas shops available hain — retail, pharmacy, food ke liye achhi location. Latest rate aur availability live confirm hogi.';
  if(/lease|rent|kiraya|acre|workshop/.test(s))return 'Lease requirement: approx. 1 acre on-road land, Gurugram–Pataudi–Rewari route, 10 saal lease, workshop purpose.\nRent budget: ₹1–1.5 lakh/month, CLU aur boundary wall provided.\nAgar aapke paas land hai to details share kijiye.';
  if(/map|sector|master plan/.test(s))return 'Rewari ke saare 107 sector maps hamari website par hain — surenest.in/maps.html\nMaster Plan PDF wahi se sidha download bhi hota hai.\nKaun se sector ka map chahiye? Naam likhiye.';
  if(/rate|price|daam|kimat|plot/.test(s))return 'Live listings:\n• Ansal Town 358 gaj — ₹85,000/gaj\n• Kosli Road 305 gaj commercial — ₹75,000/gaj\n• Galaxy Homes-2 / Pyramid / Tathastu MQ — latest rate on request\n• AIIMS shops — latest rate on request\nKaun si property ki details chahiye?';
  if(/visit|dekhna|site/.test(s))return 'Site visit arrange kar dete hain. Aapki requirement note karke report bhej deta hoon.';
  if(/namaste|hello|hi|hey|ram ram/.test(s))return 'Namaste! Main SureNest AI Assistant hoon. Plot rates, sector maps ya lease — kya jaankari chahiye?';
  if(/thank|dhanyavaad|shukriya/.test(s))return 'Dhanyavaad! Kuch aur jaankari chahiye to likhiye, ya WhatsApp karein: 98020 23536.';
  return 'Samajh gaya. Is par sahi jaankari ke liye aapki requirement note kar leta hoon, taaki Gorav ji khud call karke sahi rate aur availability bata sakein.';
}
function handle(text){
  text=(text||'').trim();if(!text)return;
  add(text,'user');input.value='';
  if(text.indexOf('WhatsApp par report')>-1){
    var r=box.dataset.report||('Website chat enquiry\n'+log.join('\n'));
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(r),'_blank');
    add('Report WhatsApp par khul gayi hai — wahan Send dabate hi SureNest tak pahunch jayegi.','bot');menu();return;
  }
  if(step==='name'){lead.name=text;step='mobile';add('Dhanyavaad '+text+' ji. Apna mobile number bataiye (10 digit)?','bot');return;}
  if(step==='mobile'){
    var digits=text.replace(/\D/g,'');
    if(digits.length<10){add('Mobile number sahi nahi lag raha. 10 digit ka number dobara likhiye?','bot');return;}
    lead.mobile=digits.slice(-10);step='budget';add('Budget kitna hai? (jaise 50 lakh, 1 crore)','bot');setQuick(['50 lakh tak','50 lakh – 1 crore','1 crore se upar']);return;
  }
  if(step==='budget'){lead.budget=text;step='requirement';add('Requirement bataiye — area, size aur kab lena hai? (jaise Ansal me 200 gaj, 1 mahine me)','bot');setQuick([]);return;}
  if(step==='requirement'){lead.requirement=text;finish();return;}
  var s=text.toLowerCase();
  add(answer(text),'bot');
  if(/visit|book|details chahiye|rate on request|land hai|share kijiye/.test(s)||/site visit/.test(s)){askLead(text);return;}
  if(/ansal|kosli|galaxy|pyramid|tathastu|aiims|lease/.test(s)){setQuick(['Site visit book karein','Plot rates','Sector maps']);return;}
  menu();
}
box.querySelector('#sn-form').onsubmit=function(e){e.preventDefault();handle(input.value);};
btn.onclick=function(){
  box.classList.toggle('open');
  if(box.classList.contains('open')&&!log.length){
    add('Namaste! Main SureNest AI Assistant hoon 🏡\nPlots in Rewari — rates, sector maps, lease, site visit. Kya jaankari chahiye?','bot');menu();
  }
  if(box.classList.contains('open'))input.focus();
};
box.querySelector('#sn-close').onclick=function(){box.classList.remove('open');};
})();
