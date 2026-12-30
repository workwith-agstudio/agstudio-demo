'use strict';
const cfg=window.AG_CONFIG||{demoMode:true};
const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)];
const menu=q('.menu'), links=q('.links');
function closeMenu(){links.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
links.addEventListener('click',closeMenu);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){closeMenu();menu.focus();}});
window.addEventListener('resize',()=>{if(innerWidth>740)closeMenu();});
function bindImage(img){
  const fail=()=>{if(img.dataset.backup&&!img.dataset.tried){img.dataset.tried='1';img.src=img.dataset.backup;}else{img.style.visibility='hidden';}};
  img.addEventListener('error',fail);img.addEventListener('load',()=>{img.style.visibility='visible';});
  if(img.hasAttribute('src')&&img.complete&&!img.naturalWidth)fail();
}
qa('.photo img').forEach(bindImage);
qa('[data-config]').forEach(e=>{const val=cfg[e.dataset.config];if(val)e.textContent=val;});
// Map stays city-level in demo mode; use a verified address in real mode.
const mapFrame=q('#studio-map-frame'), mapLink=q('#open-map');
if(mapFrame&&mapLink){
 const place=(!cfg.demoMode&&cfg.mapQuery?cfg.mapQuery:cfg.city)||'Bangalore, Karnataka';
 const encoded=encodeURIComponent(place);
 const embed='https://maps.google.com/maps?q='+encoded+'&t=&z='+(!cfg.demoMode&&cfg.mapQuery?'16':'12')+'&ie=UTF8&iwloc=&output=embed';
 if(mapFrame.getAttribute('src')!==embed)mapFrame.src=embed;
 mapFrame.title='Google Maps — '+place;
 mapLink.href='https://www.google.com/maps/search/?api=1&query='+encoded;
 if(!cfg.demoMode&&cfg.map){try{const url=new URL(cfg.map);if(url.protocol==='https:')mapLink.href=url.href;}catch{}}
 if(!cfg.demoMode&&cfg.mapQuery)q('#map-note').textContent='Internet access is required to display the map.';
}
if(!cfg.demoMode){if(cfg.phone)q('[data-contact="phone"]').textContent=cfg.phone;if(cfg.email)q('[data-contact="email"]').textContent=cfg.email;}
qa('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
qa('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close();}));
const contactDialog=q('#contact-dialog');let copyText='';
function contactPreview(title,body,message=''){
 q('#contact-dialog-title').textContent=title;q('#contact-dialog-text').textContent=body;
 copyText=message;q('#contact-message').textContent=message;q('#contact-message').hidden=!message;q('#copy-message').hidden=!message;q('#copy-status').textContent='';
 if(!contactDialog.open)contactDialog.showModal();
}
function safeExternal(url){try{const u=new URL(url);if(u.protocol!=='https:')return false;window.open(u.href,'_blank','noopener,noreferrer');return true;}catch{return false;}}
function contactAction(kind){
 if(kind==='whatsapp'){
  const message=cfg.message||"Hi, I'd like to discuss an interior design project.";
  if(!cfg.demoMode&&/^\d{8,15}$/.test(cfg.whatsapp||'')){safeExternal('https://wa.me/'+cfg.whatsapp+'?text='+encodeURIComponent(message));return;}
  contactPreview('WhatsApp enquiry','Message preview. A verified studio WhatsApp number is required before this link can send a message.',message);return;
 }
 if(kind==='phone'&&!cfg.demoMode&&/^[+0-9 ()-]{7,20}$/.test(cfg.phone||'')){location.href='tel:'+cfg.phone.replace(/[^+\d]/g,'');return;}
 if(kind==='email'&&!cfg.demoMode&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.email||'')){location.href='mailto:'+cfg.email;return;}
 if((kind==='map'||kind==='instagram')&&!cfg.demoMode&&cfg[kind]&&safeExternal(cfg[kind]))return;
 if(kind==='map'){contactPreview('Studio location','Illustrative studio city: '+(cfg.city||'Bangalore, Karnataka')+'. A verified street address and map link will be configured.');return;}
 contactPreview(kind==='instagram'?'Instagram':'Studio contact','This is a demonstration website. The studio’s verified '+kind+' details will be configured.');
}
qa('[data-contact]').forEach(b=>b.addEventListener('click',()=>contactAction(b.dataset.contact)));
q('#copy-message').addEventListener('click',async()=>{try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(copyText);else{const t=document.createElement('textarea');t.value=copyText;contactDialog.append(t);t.select();if(!document.execCommand('copy'))throw Error();t.remove();}q('#copy-status').textContent='Message copied.';}catch{q('#copy-status').textContent='Select and copy the message above manually.';}});
const filters=qa('[data-filter]'), projectCards=qa('.project-card'), projectDialog=q('#project-dialog');let current=0;
function visibleCards(){return projectCards.filter(c=>!c.closest('.project').hidden);}
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));qa('.project').forEach(p=>p.hidden=b.dataset.filter!=='All'&&b.dataset.filter!==p.dataset.category);}));
function showProject(index){
 const cards=visibleCards();if(!cards.length)return;current=(index+cards.length)%cards.length;const card=cards[current], data=card.dataset, source=q('img',card), target=q('#project-image');
 q('#project-title').textContent=data.name;q('#project-brief').textContent=data.brief;
 const meta=q('#project-meta');meta.replaceChildren();for(const [label,value] of [['Location',data.city],['Area',data.area],['Style',data.style],['Year',data.year],['Category',data.category]]){const d=document.createElement('div'),s=document.createElement('span'),v=document.createElement('strong');s.textContent=label;v.textContent=value;d.append(s,v);meta.append(d);}
 target.dataset.tried='';target.dataset.backup=source.dataset.backup||'';target.style.visibility='visible';target.alt=source.alt;target.src=source.currentSrc||source.src;
 q('#similar-project').href='contact.html?type='+encodeURIComponent(data.category)+'&project='+encodeURIComponent(data.name);
 q('#prev-project').disabled=cards.length<2;q('#next-project').disabled=cards.length<2;
 if(!projectDialog.open)projectDialog.showModal();projectDialog.scrollTop=0;
}
if(projectDialog){projectCards.forEach(c=>c.addEventListener('click',()=>showProject(visibleCards().indexOf(c))));q('#prev-project').addEventListener('click',()=>showProject(current-1));q('#next-project').addEventListener('click',()=>showProject(current+1));projectDialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();showProject(current+1);}if(e.key==='ArrowLeft'){e.preventDefault();showProject(current-1);}});}
const form=q('#enquiry-form');
if(form){
 const params=new URLSearchParams(location.search),type=params.get('type'),project=params.get('project');if(['Residential','Commercial','Renovation'].includes(type))q('#type').value=type;if(project)q('#details').value='Interested in a design similar to '+project.slice(0,100)+'.';
 const phone=q('#phone');phone.addEventListener('input',()=>phone.setCustomValidity(''));
 if(!cfg.demoMode)q('#form-note').textContent='Your enquiry is sent only if the studio has configured its approved form endpoint.';
 form.addEventListener('submit',async e=>{
  e.preventDefault();const digits=phone.value.replace(/\D/g,'');if(digits.length<7||digits.length>15||!/^[+0-9 ()-]+$/.test(phone.value)){phone.setCustomValidity('Enter a valid phone number with 7–15 digits.');phone.reportValidity();return;}
  const status=q('#form-status');if(cfg.demoMode){status.textContent='Demo enquiry completed successfully. Nothing was sent or saved.';form.reset();return;}
  if(!cfg.enquiryEndpoint||!/^https:\/\//i.test(cfg.enquiryEndpoint)){status.textContent='Enquiry delivery is not configured. Please use the studio contact options in the footer.';return;}
  const submit=q('[type=submit]',form);submit.disabled=true;status.textContent='Submitting enquiry…';try{const response=await fetch(cfg.enquiryEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});if(!response.ok)throw Error();status.textContent='Enquiry submitted.';form.reset();}catch{status.textContent='Unable to send the enquiry. Please try again or use the studio contact options.';}finally{submit.disabled=false;}
 });
}
