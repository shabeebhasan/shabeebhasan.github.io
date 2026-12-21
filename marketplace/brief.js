(async()=>{
 const key=new URLSearchParams(location.search).get('project');
 if(!key)return;
 const data=await fetch('/marketplace/products.json').then(r=>r.json());
 if(!Object.prototype.hasOwnProperty.call(data,key))return;
 const product=data[key],form=document.querySelector('#contact-form');
 const context=document.getElementById('project-context');
 context.textContent='Project · '+product+' — Tell me what should happen, which tools are involved and how you will check the result. Please omit private records and passwords.';
 context.hidden=false;
 const chat=document.createElement('a');
 chat.textContent='Discuss '+product+' on WhatsApp ↗';
 chat.href='https://wa.me/923222254819?text='+encodeURIComponent('Hi Shabeeb, I would like to discuss '+product+' for my team.');
 chat.target='_blank';
 chat.rel='noopener noreferrer';
 context.append(document.createElement('br'),chat);
 if(location.hash==='#brief')document.getElementById('brief').scrollIntoView();
 if(window.gtag){
   chat.addEventListener('click',()=>gtag('event','project_whatsapp_click',{project:key}));
   form.addEventListener('submit',()=>gtag('event','project_form_attempt',{project:key}));
 }
 const subject='Project enquiry — '+product;
 form.querySelector('[name=subject]').value=subject;
 const msg=form.querySelector('textarea');
 msg.placeholder='What would you like to change or automate with '+product+'?';
 const email=document.querySelector('a[href^="mailto:"]');
 email.href=email.href.split('?')[0]+'?subject='+encodeURIComponent(subject);
 const booking=document.querySelector('a[href*="calendly.com"]');
 if(booking)booking.href+='?utm_source=portfolio&utm_medium=marketplace&utm_campaign='+encodeURIComponent(key);
})().catch(()=>{ /* The standard form works without product context. */ });
