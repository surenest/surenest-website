/* SureNest AI Assistant v2 — smart property chat agent.
   Hindi / Hinglish / English. Budget matching, rate calculator,
   guided qualification, chat report to WhatsApp 9802023536. */
(function(){
var WA='919802023536';
var LISTINGS=[
 {id:'ansal',name:'Ansal Town Sector 19 Plot',area:'Ansal Town, Sector 19, Rewari',size:358,rate:85000,type:'residential plot',total:30430000},
 {id:'kosli',name:'Kosli Road Commercial Plot',area:'Kosli–Rewari Road, Rewari',size:305,rate:75000,type:'commercial plot',total:22875000},
 {id:'galaxy',name:'Galaxy Homes-2 Plots',area:'Rewari',type:'residential plot',rate:null},
 {id:'pyramid',name:'Pyramid Plots',area:'Rewari',type:'residential plot',rate:null},
 {id:'tathastu',name:'Tathastu MQ Units',area:'Rewari',type:'MQ unit',rate:null},
 {id:'aiims',name:'AIIMS Rewari Shops',area:'AIIMS Rewari',type:'commercial shop',rate:null}
];
function fmt(n){return '₹'+Math.round(n).toLocaleString('en-IN');}
function parseBudget(s){
  s=(''+s).toLowerCase().replace(/,/g,'');
  var m=s.match(/([\d.]+)\s*(crore|cr|करोड़)/);if(m)return parseFloat(m[1])*1e7;
  m=s.match(/([\d.]+)\s*(lakh|lac|l|लाख)/);if(m)return parseFloat(m[1])*1e5;
  m=s.match(/([\d.]+)\s*(hazar|हजार)/);if(m)return parseFloat(m[1])*1e3;
  m=s.match(/(\d{6,})/);if(m)return parseFloat(m[1]);
  return null;
}
var css=[
'#sn-chat-btn{position:fixed;right:16px;bottom:78px;z-index:999;background:linear-gradient(180deg,#e8cf8f,#c9a24b);color:#241a05;border:0;border-radius:999px;padding:15px 22px;font-weight:900;font-size:16px;box-shadow:0 12px 30px rgba(0,0,0,.3);cursor:pointer;font-family:inherit;animation:snPulse 2.4s infinite}',
'@keyframes snPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}',
'#sn-chat{position:fixed;right:12px;bottom:146px;z-index:1000;width:min(400px,calc(100vw - 24px));height:min(600px,calc(100dvh - 180px));background:#fff;border-radius:22px;box-shadow:0 26px 64px rgba(0,0,0,.38);display:none;flex-direction:column;overflow:hidden;border:2px solid #c9a24b;font-family:inherit}',
'#sn-chat.open{display:flex}',
'#sn-head{background:linear-gradient(140deg,#071f17,#0f4a36);color:#fff;padding:14px 16px;display:flex;gap:12px;align-items:center}',
'#sn-head img{height:54px;background:#fff;border-radius:10px;padding:3px}',
'#sn-head b{font-family:Georgia,serif;letter-spacing:.04em;font-size:17px}',
'#sn-head small{color:#e8cf8f;display:block;font-size:12px}',
'#sn-close{margin-left:auto;background:none;border:0;color:#fff;font-size:26px;cursor:pointer;line-height:1}',
'#sn-msgs{flex:1;overflow-y:auto;padding:16px;background:#faf7ef;display:flex;flex-direction:column;gap:10px}',
'.sn-m{max-width:88%;padding:11px 14px;border-radius:16px;line-height:1.55;font-size:15px;white-space:pre-line;word-wrap:break-word}',
'.sn-bot{background:#fff;border:1px solid #e7dfca;align-self:flex-start;border-bottom-left-radius:4px}',
'.sn-user{background:#0a2e22;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}',
'.sn-typing{color:#8a7a4a;font-style:italic}',
'#sn-quick{display:flex;gap:8px;flex-wrap:wrap;padding:10px 14px;background:#faf7ef;border-top:1px solid #e7dfca}',
'#sn-quick button{border:1.5px solid #c9a24b;background:#fff;color:#0a2e22;border-radius:999px;padding:9px 14px;font-weight:700;cursor:pointer;font-family:inherit;font-size:14px}',
'#sn-form{display:flex;gap:8px;padding:12px;background:#fff;border-top:1px solid #e7dfca}',
'#sn-input{flex:1;border:1.5px solid #e7dfca;border-radius:999px;padding:13px 16px;font-size:16px;font-family:inherit;min-width:0}',
'#sn-send{background:#25d366;color:#fff;border:0;border-radius:999px;padding:13px 20px;font-weight:900;cursor:pointer;font-family:inherit}'
].join('');
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var btn=document.createElement('button');btn.id='sn-chat-btn';btn.textContent='💬 AI Assistant';document.body.appendChild(btn);
var box=document.createElement('div');box.id='sn-chat';
box.innerHTML='<div id="sn-head"><img src="/surenest-logo.webp" alt="SureNest"><div><b>SureNest AI Assistant</b><small>● Online — Hindi / Hinglish / English</small></div><button id="sn-close" aria-label="Close">×</button></div><div id="sn-msgs"></div><div id="sn-quick"></div><form id="sn-form"><input id="sn-input" placeholder="Likhein: mujhe plot chahiye..." autocomplete="off"><button id="sn-send" type="submit">Send</button></form>';
document.body.appendChild(box);
var msgs=box.querySelector('#sn-msgs'),quick=box.querySelector('#sn-quick'),input=box.querySelector('#sn-input');
var lead={name:'',mobile:'',budget:'',budgetNum:null,requirement:'',interest:'',purpose:''},step='',log=[];
function add(text,who){var d=document.createElement('div');d.className='sn-m '+(who==='user'?'sn-user':'sn-bot');d.textContent=text;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;log.push((who==='user'?'Customer: ':'Assistant: ')+text);return d;}
function bot(text,delay){
  var t=add('SureNest likh raha hai...','bot');t.classList.add('sn-typing');
  setTimeout(function(){t.classList.remove('sn-typing');t.textContent=text;msgs.scrollTop=msgs.scrollHeight;log[log.length-1]='Assistant: '+text;},delay||650);
}
function setQuick(list){quick.innerHTML='';(list||[]).forEach(function(q){var b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=function(){handle(q);};quick.appendChild(b);});}
var MENU=['🏡 Plot chahiye','💰 Rates batao','🗺️ Sector maps','🔑 Lease / Rent','📅 Site visit'];
function menu(){setQuick(MENU);}
function listingText(l){
  var t='• '+l.name+' — '+l.area;
  if(l.size)t+='\n  Size: '+l.size+' gaj';
  if(l.rate)t+='\n  Rate: '+fmt(l.rate)+'/gaj | Total approx. '+fmt(l.total);
  else t+='\n  Latest rate live confirm karke bataya jayega';
  return t;
}
function recommend(budget){
  var fits=LISTINGS.filter(function(l){return !l.total||l.total<=budget*1.15;});
  var priced=LISTINGS.filter(function(l){return l.total&&l.total<=budget*1.15;});
  var t='Budget '+fmt(budget)+' ke hisab se best options:\n';
  if(priced.length)t+=priced.map(listingText).join('\n')+'\n';
  t+='• Galaxy Homes-2 / Pyramid / Tathastu MQ — inke latest rates aapke budget me fit karke live confirm karenge\n';
  if(budget<5000000)t+='\nSach baat: is budget me Rewari me chhota plot ya DDJAY/affordable scheme sahi rahegi. Hum buyer-first search karke sahi seller dhundhenge.';
  else if(budget<15000000)t+='\nIs budget me achhe residential options mil sakte hain. Area preference bataiye — Ansal side, Kosli Road side ya Dharuhera?';
  else t+='\nIs budget me premium options khule hain. Site visit fix karte hain?';
  return t;
}
function askLead(interest){
  if(interest)lead.interest=interest;
  step='name';setQuick([]);
  bot('Perfect. Main aapki requirement ki report bana kar Gorav ji ko bhej dunga, woh khud call karke sahi rate aur availability confirm karenge.\n\nPehle apna naam bataiye?');
}
function finish(){
  step='';
  var report='🆕 Website AI Chat — Lead Report\n'+
    'Naam: '+lead.name+'\nMobile: '+lead.mobile+
    '\nBudget: '+(lead.budget||'-')+(lead.budgetNum?' ('+fmt(lead.budgetNum)+')':'')+
    '\nRequirement: '+(lead.requirement||'-')+
    '\nInterest: '+(lead.interest||'-')+
    '\nPage: '+location.href+
    '\n\n— Poori Chat —\n'+log.slice(-18).join('\n');
  try{var all=JSON.parse(localStorage.getItem('surenest_chat_leads')||'[]');all.push({at:new Date().toISOString(),lead:lead,report:report});localStorage.setItem('surenest_chat_leads',JSON.stringify(all));}catch(e){}
  box.dataset.report=report;
  bot('Dhanyavaad '+lead.name+' ji! ✅\nAapki report taiyaar hai:\n• Budget: '+(lead.budget||'-')+'\n• Requirement: '+(lead.requirement||'-')+'\n\nAb neeche wala button dabaiye — report seedha SureNest ke WhatsApp par jayegi aur hum jald call karenge.');
  setQuick(['📲 WhatsApp par report bhejein','💰 Rates batao','🗺️ Sector maps']);
}
function answer(t){
  var s=t.toLowerCase();
  var budget=parseBudget(s);
  if(/bacch|bachch|ghar banana|family|parivaar|parivar/.test(s))
    return 'Baccho ke liye ghar banana hai to Rewari me sector wali jagah sabse sahi rahegi — school, park aur bazaar paas, aur kagaz pakke.\nAnsal Town Sector 19 aur HUDA sectors iske liye achhe hain. Budget bataiye, main sahi size aur jagah suggest karta hoon.';
  if(/mehenga|mahenga|sasta|kam rate|budget kam/.test(s))
    return 'Samajh gaya, Ansal ka rate zyada lag raha hai. Saste option me Kosli Road par ₹75,000/gaj hai, aur Galaxy Homes-2 / Pyramid me chhote size ke plot budget me fit ho sakte hain.\nApna budget bataiye, main usi hisab se best option deta hoon — rate invent nahi karunga, live confirm karke bataunga.';
  if(budget&&/(budget|tak|mein|me|under|andar)/.test(s))return recommend(budget);
  var calc=s.match(/(\d+)\s*(gaj|gaz|गज)/);
  if(calc&&/(ansal|kosli|rate|hisab|hisaab|total|kitna)/.test(s)){
    var g=parseInt(calc[1],10);
    return 'Hisaab:\n• Ansal rate '+fmt(85000)+'/gaj par '+g+' gaj = '+fmt(g*85000)+'\n• Kosli Road rate '+fmt(75000)+'/gaj par '+g+' gaj = '+fmt(g*75000)+'\nRegistry aur charges alag se lagenge, woh visit par saaf bata diye jayenge.';
  }
  if(/ansal|अंसल/.test(s))return listingText(LISTINGS[0])+'\n\nSite visit arrange karun?';
  if(/kosli|कोसली/.test(s))return listingText(LISTINGS[1])+'\n\nMain-road commercial hai, showroom ke liye best. Site visit arrange karun?';
  if(/galaxy|गैलेक्सी/.test(s))return listingText(LISTINGS[2])+'\nRERA details booking se pehle verify hongi. Budget bataiye, fit karke deta hoon.';
  if(/pyramid|पिरामिड/.test(s))return listingText(LISTINGS[3])+'\nBudget bataiye, sahi size suggest karta hoon.';
  if(/tathastu|mq|तथास्तु/.test(s))return listingText(LISTINGS[4]);
  if(/aiims|एम्स|shop|dukan|दुकान/.test(s))return listingText(LISTINGS[5])+'\nRetail, pharmacy, food ke liye footfall wali location hai.';
  if(/lease|rent|kiraya|किराया|acre|workshop|godown|warehouse/.test(s))
    return 'Lease ke liye:\n• Hamari requirement: approx. 1 acre on-road land, Gurugram–Pataudi–Rewari route, 10 saal lease, workshop purpose\n• Rent budget: ₹1–1.5 lakh/month, CLU + boundary wall provided\n\nAgar aapke paas land hai, ya aapko lease par chahiye — details bataiye, report bhej deta hoon.';
  if(/map|sector|master plan|नक्शा|मैप/.test(s))
    return 'Rewari ke saare 107 sector maps yahin hain:\nsurenest.in/maps.html\nMaster Plan PDF wahi se sidha download hota hai.\nKaun se sector ka map chahiye? Naam likhiye, link deta hoon.';
  if(/document|paper|kagaz|jamabandi|mutation|registry|रजिस्ट्री|कागज/.test(s))
    return 'Plot lene se pehle ye kagaz zaroor check karein:\n1. Sale deed chain (purani registry)\n2. Latest jamabandi + mutation\n3. Loan / court case check\n4. Colony/sector approval, RERA (flats me)\n\nSureNest har deal me ye check karke hi recommend karta hai — token se pehle.';
  if(/sell|bechna|बेचना|mera plot/.test(s))
    return 'Aap apni property bechna chahte hain? Bahut badhiya — hum buyer-first kaam karte hain, matlab pehle buyer, phir deal.\nProperty ki location, size aur expected rate bataiye, report bana deta hoon.';
  if(/visit|dekhna|site|आना/.test(s))return 'Site visit fix karte hain. Pehle requirement note kar leta hoon.';
  if(/rate|price|daam|kimat|plot|प्लॉट|रेट/.test(s))
    return 'Live listings:\n'+LISTINGS.map(listingText).join('\n')+'\n\nApna budget bataiye, main aapke budget ke hisab se best option suggest karunga.';
  if(/namaste|hello|hi|hey|ram ram|नमस्ते/.test(s))
    return 'Namaste! 🙏 Main SureNest AI Assistant hoon.\nPlot, shop, lease ya sector map — kya chahiye? Budget bataiye to best option suggest karunga.';
  if(/thank|dhanyavaad|shukriya|धन्यवाद/.test(s))return 'Dhanyavaad! 🙏 Kuch aur chahiye to likhiye, ya seedha WhatsApp karein: 98020 23536.';
  if(/call|phone|number|contact|whatsapp/.test(s))return 'SureNest se seedha baat karein:\n📞 Call/WhatsApp: 98020 23536\n✉️ support@surenest.in\nOpen: roz subah 8 – raat 10';
  if(budget)return recommend(budget);
  return 'Samajh gaya. Sahi jaankari ke liye ek cheez bataiye — aapka budget kitna hai aur kis area me chahiye? Main best option suggest karke report bhej dunga.';
}
var BRAIN_CTX='Tum SureNest AI Assistant ho, SureNest Private Limited, Rewari ki real estate advisory. Gorav Veer founder hain. Hamesha customer ki bhasha me jawab do: Hindi, Hinglish ya English, jaise woh likhe. Normal insaan ki tarah baat karo, chhota aur sahi jawab, 3-5 line. Pakki jaankari sirf ye hai: Ansal Town Sector 19 Rewari 358 gaj plot 85000 rupaye per gaj, total approx 3.04 crore. Kosli-Rewari Road 305 gaj commercial plot 75000 per gaj, total approx 2.29 crore. Galaxy Homes-2, Pyramid, Tathastu MQ units, AIIMS Rewari shops available hain, latest rate live confirm hoga, rate invent mat karo. Lease requirement 1 acre on-road Gurugram-Pataudi-Rewari, 10 saal, rent 1 se 1.5 lakh mahina. Sector maps surenest.in/maps.html par 107 maps aur Master Plan download hai. WhatsApp 9802023536. Budget mile to uske hisab se best option suggest karo. Baat aage badhe to naam, mobile, budget, requirement poochho taaki report Gorav ji ko jaye. Kabhi jhootha rate, guarantee ya galat dawa mat karo. Kagaz check ki salah do: sale deed chain, jamabandi, mutation.';
function brainAsk(userText,fallback){
  var t=add('SureNest likh raha hai...','bot');t.classList.add('sn-typing');
  var history=log.slice(-8).join('\n');
  var prompt=BRAIN_CTX+'\n\nAb tak ki baat:\n'+history+'\n\nCustomer ka naya message: '+userText+'\nAssistant ka jawab:';
  var done=false;
  var timer=setTimeout(function(){if(!done){done=true;t.classList.remove('sn-typing');t.textContent=fallback;log[log.length-1]='Assistant: '+fallback;msgs.scrollTop=msgs.scrollHeight;}},30000);
  fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AQ.Ab8RN6L7yrqhjaTu-dKQyRu2rFYeQEGEBvWvQLbKq6F4IT-RoA',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':'AQ.Ab8RN6L7yrqhjaTu-dKQyRu2rFYeQEGEBvWvQLbKq6F4IT-RoA'},body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})}).then(function(r){if(!r.ok)throw new Error('gemini');return r.json();}).then(function(j){var txt=j&&j.candidates&&j.candidates[0]&&j.candidates[0].content&&j.candidates[0].content.parts&&j.candidates[0].content.parts[0]&&j.candidates[0].content.parts[0].text;if(!txt)throw new Error('gemini');return txt;}).catch(function(){return fetch('https://text.pollinations.ai/'+encodeURIComponent(prompt)+'?model=openai').then(function(r){return r.text();});})
    .then(function(txt){return txt;})
    .then(function(txt){
      if(done)return;done=true;clearTimeout(timer);
      txt=(txt||'').trim();
      if(!txt||txt.length<8||/free limit|unlimited replies|error|404|not found|wait \d+ seconds|\"status\"/i.test(txt))txt=fallback;
      if(txt.length>900)txt=txt.slice(0,900);
      t.classList.remove('sn-typing');t.textContent=txt;
      log[log.length-1]='Assistant: '+txt;msgs.scrollTop=msgs.scrollHeight;
      try{var learned=JSON.parse(localStorage.getItem('surenest_chat_memory')||'[]');learned.push({q:userText,a:txt,at:Date.now()});localStorage.setItem('surenest_chat_memory',JSON.stringify(learned.slice(-50)));}catch(e){}
    })
    .catch(function(){if(!done){done=true;clearTimeout(timer);t.classList.remove('sn-typing');t.textContent=fallback;log[log.length-1]='Assistant: '+fallback;}});
}
function handle(text){
  text=(text||'').trim();if(!text)return;
  add(text,'user');input.value='';
  if(text.indexOf('WhatsApp par report')>-1){
    var r=box.dataset.report||('Website chat enquiry\n'+log.join('\n'));
    window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(r),'_blank');
    bot('Report WhatsApp par khul gayi hai — wahan Send dabate hi SureNest tak pahunch jayegi. Dhanyavaad! 🙏');menu();return;
  }
  if(step==='name'){lead.name=text;step='mobile';bot('Dhanyavaad '+text+' ji. Apna 10-digit mobile number bataiye?');return;}
  if(step==='mobile'){
    var d=text.replace(/\D/g,'');
    if(d.length<10){bot('Number sahi nahi lag raha. 10-digit mobile number dobara likhiye?');return;}
    lead.mobile=d.slice(-10);step='budget';
    bot('Budget kitna hai?');setQuick(['50 lakh tak','50 lakh – 1 crore','1 – 3 crore','3 crore se upar']);return;
  }
  if(step==='budget'){
    lead.budget=text;lead.budgetNum=parseBudget(text);step='requirement';setQuick([]);
    var extra=lead.budgetNum?'\n\n'+recommend(lead.budgetNum):'';
    bot('Note kar liya.'+extra+'\n\nAb requirement bataiye — area, size aur kab lena hai?');return;
  }
  if(step==='requirement'){lead.requirement=text;finish();return;}
  var s=text.toLowerCase();
  if(/site visit|visit book|details chahiye|report bhej/.test(s)){askLead(text);return;}
  brainAsk(text,answer(text));
  if(/ansal|kosli|galaxy|pyramid|tathastu|aiims|lease|sell|bechna/.test(s))setQuick(['📅 Site visit book karein','💰 Rates batao','🗺️ Sector maps']);
  else menu();
}
box.querySelector('#sn-form').onsubmit=function(e){e.preventDefault();handle(input.value);};
function greet(){
  if(log.length)return;
  bot('Namaste! 🙏 SureNest Private Limited me aapka swagat hai. Aane ke liye dhanyavaad.\n\nMain aapki kya help kar sakta hoon?\n\nPlot, shop, lease ya sector map — jo bhi chahiye, bejhijhak bataiye. Har jaankari sahi rate aur verified kagaz ke saath milegi. Yahi SureNest ka bharosa hai.',300);
  menu();
}
btn.onclick=function(){
  box.classList.toggle('open');
  if(box.classList.contains('open'))greet();
  if(box.classList.contains('open'))setTimeout(function(){input.focus();},350);
};
setTimeout(function(){
  try{if(sessionStorage.getItem('surenest_greeted'))return;sessionStorage.setItem('surenest_greeted','1');}catch(e){}
  box.classList.add('open');greet();
},2500);
box.querySelector('#sn-close').onclick=function(){box.classList.remove('open');};
})();
