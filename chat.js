/* SureNest Assistant v7 - Veer avatar - slide-in chat panel, tap options, data collect only. No rates, no listings. */
(function(){
'use strict';
var WA='919802023536';
var AVA='data:image/webp;base64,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';
var css='#sn-btn{position:fixed;right:14px;bottom:84px;z-index:9998;display:flex;align-items:center;gap:9px;background:#fff;color:#101C2C;border:1px solid #C6A46A;border-radius:999px;padding:7px 16px 7px 8px;font:700 15px system-ui,Arial,sans-serif;box-shadow:0 10px 28px rgba(16,28,44,.30);cursor:pointer;transition:opacity .25s,transform .25s}'
+'#sn-btn img{width:34px;height:34px;border-radius:50%;object-fit:cover;border:2px solid #C6A46A}'
+'#sn-btn .sn-dot{position:absolute;left:34px;bottom:7px;width:11px;height:11px;border-radius:50%;background:#25d366;border:2px solid #fff}'
+'#sn-btn.sn-hide{opacity:0;pointer-events:none;transform:translateY(14px)}'
+'#sn-card{position:fixed;top:0;right:0;bottom:0;z-index:9999;width:min(380px,94vw);background:#F5F1E8;border-radius:24px 0 0 24px;box-shadow:-18px 0 50px rgba(16,28,44,.35);display:flex;flex-direction:column;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#101C2C;transform:translateX(105%);visibility:hidden;transition:transform .38s cubic-bezier(.22,.9,.28,1),visibility 0s linear .38s}'
+'#sn-card.sn-open{transform:translateX(0);visibility:visible;transition:transform .38s cubic-bezier(.22,.9,.28,1)}'
+'#sn-top{background:#101C2C;color:#F5F1E8;padding:16px 18px;display:flex;align-items:center;gap:12px;border-radius:24px 0 0 0;flex:none;position:relative}'
+'#sn-ava-wrap{position:relative;flex:none}#sn-ava{width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid #C6A46A;display:block}'
+'#sn-online{position:absolute;right:0;bottom:2px;width:13px;height:13px;border-radius:50%;background:#25d366;border:2px solid #101C2C}'
+'#sn-top h3{margin:0;font-size:18px;letter-spacing:.4px}#sn-top p{margin:2px 0 0;color:#C6A46A;font-size:12.5px;font-weight:600}'
+'#sn-close{margin-left:auto;background:rgba(245,241,232,.12);border:1px solid rgba(198,164,106,.55);width:34px;height:34px;border-radius:50%;font-size:18px;cursor:pointer;color:#F5F1E8;flex:none}'
+'#sn-body{flex:1;overflow-y:auto;padding:18px 16px 10px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth}'
+'.sn-row{display:flex;gap:8px;align-items:flex-end;animation:snMsg .3s ease both}@keyframes snMsg{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'
+'.sn-row.me{justify-content:flex-end}'
+'.sn-mini{width:28px;height:28px;border-radius:50%;object-fit:cover;border:1.5px solid #C6A46A;flex:none}'
+'.sn-bub{max-width:82%;padding:12px 14px;font-size:14.5px;line-height:1.55;white-space:pre-line;word-break:break-word}'
+'.sn-bub.bot{background:#fff;border:1px solid #E7DEC9;border-radius:16px;border-bottom-left-radius:4px;box-shadow:0 3px 10px rgba(16,28,44,.06)}'
+'.sn-bub.me{background:#101C2C;color:#F5F1E8;border-radius:16px;border-bottom-right-radius:4px}'
+'.sn-opts{margin-left:36px;background:#fff;border:1px solid #E7DEC9;border-radius:16px;overflow:hidden;box-shadow:0 6px 18px rgba(16,28,44,.08);animation:snMsg .3s ease both}'
+'.sn-opts button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:#fff;border:0;border-bottom:1px solid #F0E8D4;padding:14px 16px;font-size:15px;font-weight:700;color:#101C2C;cursor:pointer}'
+'.sn-opts button:last-child{border-bottom:0}.sn-opts button:active{background:#F5F1E8}'
+'.sn-opts .ic{width:30px;height:30px;border-radius:50%;background:#101C2C;color:#C6A46A;display:flex;align-items:center;justify-content:center;font-size:14px;flex:none}'
+'.sn-opts .arr{margin-left:auto;color:#C6A46A;font-size:18px}'
+'.sn-chips{margin-left:36px;display:flex;flex-wrap:wrap;gap:8px;animation:snMsg .3s ease both}'
+'.sn-chips button{background:#fff;border:1.5px solid #C6A46A;color:#101C2C;border-radius:999px;padding:9px 14px;font-size:13.5px;font-weight:700;cursor:pointer}'
+'.sn-chips button:active{background:#101C2C;color:#F5F1E8}'
+'.sn-wa{display:block;margin:4px 0 2px 36px;background:#25d366;color:#fff;text-align:center;border-radius:16px;padding:15px;font-weight:800;font-size:16px;text-decoration:none;box-shadow:0 8px 20px rgba(37,211,102,.35);animation:snMsg .3s ease both}'
+'.sn-again{margin-left:36px;background:none;border:0;color:#8a6d2f;font-size:13.5px;font-weight:700;cursor:pointer;text-align:left;padding:4px 0}'
+'#sn-foot{flex:none;display:flex;gap:8px;padding:12px 14px calc(12px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #E7DEC9}'
+'#sn-menu{background:#F5F1E8;border:1px solid #E7DEC9;border-radius:50%;width:46px;height:46px;font-size:18px;cursor:pointer;color:#101C2C;flex:none}'
+'#sn-q{flex:1;padding:12px 16px;border:1.5px solid #ddd6bd;border-radius:999px;font-size:15px;min-width:0;outline:none;color:#101C2C;background:#fff}'
+'#sn-q:focus{border-color:#C6A46A}'
+'#sn-qs{background:#101C2C;border:0;border-radius:50%;width:46px;height:46px;font-size:17px;cursor:pointer;color:#C6A46A;flex:none}'
+'@media(max-width:480px){#sn-btn{bottom:82px;right:12px}#sn-card{width:94vw}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var btn=document.createElement('button');btn.id='sn-btn';btn.setAttribute('aria-label',"Let's chat - SureNest assistant kholein");
btn.innerHTML='<img src="'+AVA+'" alt="Veer"><span class="sn-dot"></span>Let\'s chat';
var card=document.createElement('div');card.id='sn-card';card.setAttribute('role','dialog');card.setAttribute('aria-label','SureNest chat enquiry');
card.innerHTML='<div id="sn-top"><div id="sn-ava-wrap"><img id="sn-ava" src="'+AVA+'" alt="Veer - SureNest advisor"><span id="sn-online"></span></div><div><h3>SureNest</h3><p>Veer &middot; Online &middot; team jald contact karegi</p></div><button id="sn-close" aria-label="Band karein">&times;</button></div>'
+'<div id="sn-body"></div>'
+'<div id="sn-foot"><button id="sn-menu" aria-label="Options par wapas">&#9776;</button><input id="sn-q" placeholder="Yahan likhein..." aria-label="Jawab likhein"><button id="sn-qs" aria-label="Bhejein">&#10148;</button></div>';
document.body.appendChild(btn);document.body.appendChild(card);
function el(id){return card.querySelector(id);}
var body=el('#sn-body'),input=el('#sn-q');
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function scrollDown(){setTimeout(function(){body.scrollTop=body.scrollHeight;},30);}
function botSay(text){
 var row=document.createElement('div');row.className='sn-row';
 row.innerHTML='<img class="sn-mini" src="'+AVA+'" alt=""><div class="sn-bub bot">'+esc(text)+'</div>';
 body.appendChild(row);scrollDown();return row;
}
function meSay(text){
 var row=document.createElement('div');row.className='sn-row me';
 row.innerHTML='<div class="sn-bub me">'+esc(text)+'</div>';
 body.appendChild(row);scrollDown();
}
var OPTIONS=[
 {id:'visit',icon:'&#128197;',label:'Site Visit Book Karna Hai'},
 {id:'callback',icon:'&#128222;',label:'Call Back Chahiye'},
 {id:'property',icon:'&#127968;',label:'Property Ki Jaankari Chahiye'},
 {id:'location',icon:'&#128205;',label:'Location / Directions'},
 {id:'rate',icon:'&#8377;',label:'Rate Jaanna Hai'}
];
var FLOWS={
 visit:{title:'Site Visit Book Karna Hai',intro:'Bilkul sir, site visit ke liye kuch detail bata dijiye. Hamari team samaya pakka karke aapko batayegi.',steps:[
  {key:'name',q:'Pehle aapka naam bata dijiye.',type:'name'},
  {key:'mobile',q:'Aapka mobile number bata dijiye, team isi par contact karegi.',type:'mobile'},
  {key:'area',q:'Kaunsi property ya area dekhna hai? Jaise Sector 19 Rewari, Dharuhera, Gurugram.'},
  {key:'when',q:'Pasandida din aur samaya bata dijiye.',chips:['Aaj','Kal','Is Weekend','Agle hafte']}]},
 callback:{title:'Call Back Chahiye',intro:'Bilkul sir, hamari team aapko call karegi. Bas ye detail bata dijiye.',steps:[
  {key:'name',q:'Aapka naam bata dijiye.',type:'name'},
  {key:'mobile',q:'Kis number par call karein? Apna mobile number bata dijiye.',type:'mobile'},
  {key:'when',q:'Call ke liye sahi samaya kaunsa rahega?',chips:['Abhi','1 ghante mein','Shaam ko','Kal subah']}]},
 property:{title:'Property Ki Jaankari Chahiye',intro:'Bilkul sir, aap apni requirement bata dijiye. Hamari team sahi jaankari ke saath aapse contact karegi.',steps:[
  {key:'type',q:'Aapko kya chahiye?',chips:['Plot','Flat','Commercial','Lease']},
  {key:'budget',q:'Aapka budget range kya hai?',chips:['50 lakh tak','50 lakh - 1 crore','1 - 2 crore','2 crore se upar']},
  {key:'area',q:'Kaunse area ya sector mein chahiye? Jaise Rewari Sector 19, Dharuhera, Gurugram.'},
  {key:'size',q:'Size kitna chahiye? Jaise 200 gaj, 2 BHK, 3 BHK.'},
  {key:'timeline',q:'Kab lena hai?',chips:['Turant lena hai','1-3 mahine mein','Abhi jaankari le raha hoon']},
  {key:'name',q:'Aapka naam bata dijiye.',type:'name'},
  {key:'mobile',q:'Aapka mobile number bata dijiye, team isi par contact karegi.',type:'mobile'}]},
 location:{title:'Location / Directions',intro:'Bilkul sir, location hamari team aapko bhej degi. Bas ye bata dijiye.',steps:[
  {key:'area',q:'Kaunsi property ya area ka location chahiye?'},
  {key:'name',q:'Aapka naam bata dijiye.',type:'name'},
  {key:'mobile',q:'Aapka mobile number bata dijiye, location isi par bhejenge.',type:'mobile'}]},
 rate:{title:'Rate Jaanna Hai',intro:'Sir, rate ki pakki jaankari hamari team confirm karke batayegi. Pehle aap apni requirement bata dijiye.',steps:[
  {key:'type',q:'Aapko kya chahiye?',chips:['Plot','Flat','Commercial','Lease']},
  {key:'budget',q:'Aapka budget range kya hai?',chips:['50 lakh tak','50 lakh - 1 crore','1 - 2 crore','2 crore se upar']},
  {key:'area',q:'Kaunse area ya sector mein chahiye?'},
  {key:'size',q:'Size kitna chahiye? Jaise 200 gaj, 2 BHK, 3 BHK.'},
  {key:'name',q:'Aapka naam bata dijiye.',type:'name'},
  {key:'mobile',q:'Aapka mobile number bata dijiye, team rate confirm karke isi par batayegi.',type:'mobile'}]}
};
var LABELS={name:'Naam',mobile:'Mobile',area:'Area / Property',when:'Pasandida samaya',type:'Kya chahiye',budget:'Budget range',size:'Size',timeline:'Kab lena hai'};
var state=null;
function showOptions(){
 var box=document.createElement('div');box.className='sn-opts';
 OPTIONS.forEach(function(o){
  var b=document.createElement('button');b.type='button';
  b.innerHTML='<span class="ic">'+o.icon+'</span>'+esc(o.label)+'<span class="arr">&#8250;</span>';
  b.onclick=function(){startFlow(o.id);};
  box.appendChild(b);
 });
 body.appendChild(box);scrollDown();
}
function start(){
 state=null;body.innerHTML='';
 botSay('Namaste! Main Veer, SureNest se.\nDo you need help? Aapko kis cheez mein madad chahiye, neeche tap karke chunein.');
 setTimeout(showOptions,250);
 input.placeholder='Yahan likhein...';
}
function startFlow(id){
 var f=FLOWS[id];state={id:id,step:0,data:{}};
 meSay(f.title);
 setTimeout(function(){botSay(f.intro);setTimeout(askStep,300);},250);
}
function askStep(){
 var f=FLOWS[state.id];
 if(state.step>=f.steps.length)return finish();
 var s=f.steps[state.step];
 botSay(s.q);
 input.placeholder=s.type==='mobile'?'10-digit mobile number':'Yahan likhein...';
 if(s.chips){
  var box=document.createElement('div');box.className='sn-chips';
  s.chips.forEach(function(c){
   var b=document.createElement('button');b.type='button';b.textContent=c;
   b.onclick=function(){answer(c);};
   box.appendChild(b);
  });
  body.appendChild(box);scrollDown();
 }
}
function answer(raw){
 var text=String(raw||'').trim();if(!text)return;
 if(!state){
  meSay(text);
  setTimeout(function(){
   botSay('Sir, aap apni requirement bata dijiye, hamari team aapse contact kar legi. Neeche tap karke chunein, main ek-ek karke poochhta hoon.');
   setTimeout(showOptions,250);
  },250);
  return;
 }
 var f=FLOWS[state.id],s=f.steps[state.step];
 if(s.type==='name'&&text.length<2){meSay(text);setTimeout(function(){botSay('Kripya apna sahi naam likhein.');},250);return;}
 if(s.type==='mobile'){
  var digits=text.replace(/\D/g,'');
  if(digits.length<10){meSay(text);setTimeout(function(){botSay('Kripya sahi 10-digit mobile number likhein.');},250);return;}
  text=digits.slice(-10);
 }
 meSay(text);
 state.data[s.key]=text;state.step++;
 setTimeout(askStep,300);
}
function finish(){
 var f=FLOWS[state.id],lines=['Namaste SureNest, meri enquiry ye hai:','Enquiry: '+f.title];
 f.steps.forEach(function(s){lines.push(LABELS[s.key]+': '+(state.data[s.key]||'-'));});
 botSay('Dhanyavaad '+(state.data.name||'sir')+'! Aapki detail note kar li hai.\nHamari team jald aapse contact karegi. Detail turant bhejne ke liye neeche WhatsApp par bhejein.');
 var a=document.createElement('a');a.className='sn-wa';a.target='_blank';a.rel='noopener';
 a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n'));
 a.textContent='WhatsApp par bhejein';
 body.appendChild(a);
 var again=document.createElement('button');again.className='sn-again';again.type='button';
 again.textContent='Nayi enquiry shuru karein';
 again.onclick=start;
 body.appendChild(again);
 state=null;input.placeholder='Yahan likhein...';scrollDown();
}
function sendInput(){var v=input.value;input.value='';answer(v);}
el('#sn-qs').onclick=sendInput;
input.addEventListener('keydown',function(e){if(e.key==='Enter')sendInput();});
el('#sn-menu').onclick=function(){start();};
var started=false;
btn.onclick=function(){
 var open=card.classList.toggle('sn-open');
 if(open&&!started){started=true;start();}
 if(open)setTimeout(function(){input.focus({preventScroll:true});},420);
};
el('#sn-close').onclick=function(){card.classList.remove('sn-open');};
try{var foot=document.querySelector('footer');if(foot&&'IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(en){btn.classList.toggle('sn-hide',en.isIntersecting&&!card.classList.contains('sn-open'));});},{threshold:0.05}).observe(foot);}}catch(e){}
})();
