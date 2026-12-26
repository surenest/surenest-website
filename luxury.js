
(function(){
document.querySelectorAll('form.enquiry-form').forEach(function(f){
 f.addEventListener('submit',function(e){e.preventDefault();
  var name=f.querySelector('[name=name]').value.trim();
  var mobile=f.querySelector('[name=mobile]').value.replace(/\D/g,'');
  var req=f.querySelector('[name=requirement]').value.trim();
  var loc=f.querySelector('[name=location]').value.trim();
  var budget=f.querySelector('[name=budget]').value.trim();
  var msg=f.querySelector('[name=message]').value.trim();
  var consent=f.querySelector('[name=consent]').checked;
  var note=f.querySelector('.form-note');
  if(name.length<2){note.textContent='Apna naam likhiye.';return;}
  if(mobile.length===12&&mobile.indexOf('91')===0)mobile=mobile.slice(2);
  if(!/^[6-9]\d{9}$/.test(mobile)){note.textContent='Sahi 10 ank ka mobile number likhiye.';return;}
  if(!req){note.textContent='Requirement chuniye.';return;}
  if(!consent){note.textContent='Sampark ki anumati par tick kijiye.';return;}
  var lines=['Namaste SureNest, meri enquiry hai.','Naam: '+name,'Mobile: '+mobile,'Requirement: '+req];
  if(loc)lines.push('Pasandeeda area: '+loc);
  if(budget)lines.push('Budget: '+budget);
  if(msg)lines.push('Message: '+msg);
  note.textContent='WhatsApp khul raha hai. Wahan Send dabane par hi enquiry SureNest tak jayegi.';
  window.open('https://wa.me/919802023536?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');
 });
});
})();
