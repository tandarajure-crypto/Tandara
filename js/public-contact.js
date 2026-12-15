(() => {
  'use strict';
  const form = document.querySelector('.archive-contact-form');
  if (!form) return;
  const lang = document.documentElement.lang.slice(0,2);
  const words = {
    hr: {
      sending:'Šaljem…', accepted:'Hvala! Vaša je poruka prihvaćena za dostavu autoru arhiva.',
      invalid:'Provjerite obvezna polja i unesite najviše šest poveznica.',
      format:'Provjerite jesu li privitci podržani i nisu li prazni.',
      size:'Odaberite do 10 datoteka ukupne veličine do 8 MB.',
      limit:'Previše pokušaja slanja. Pokušajte ponovno kasnije.',
      delivery:'Servis nije prihvatio poruku. Provjerite privitke ili pokušajte kasnije.',
      uncertain:'Slanje nije potvrđeno. Tekst i privitci ostali su u obrascu. Prije ponovnog slanja provjerite e-poštu i neželjenu poštu.'
    },
    en: {
      sending:'Sending…', accepted:'Thank you! Your message has been accepted for delivery to the archive owner.',
      invalid:'Check all required fields and include no more than six links.',
      format:'Check that each file is supported and not empty.',size:'Choose up to 10 files totalling at most 8 MB.',
      limit:'Too many attempts. Please try again later.',
      delivery:'The service did not accept your message. Check the attachments or try later.',
      uncertain:'Submission could not be confirmed. Your text and files remain in the form. Check your inbox and spam folder before trying again.'
    },
    de: {
      sending:'Wird gesendet…', accepted:'Vielen Dank! Ihre Nachricht wurde zur Zustellung an den Archivinhaber angenommen.',
      invalid:'Prüfen Sie die Pflichtfelder und geben Sie höchstens sechs Links ein.',
      format:'Prüfen Sie, ob alle Dateien unterstützt werden und nicht leer sind.',size:'Wählen Sie bis zu 10 Dateien mit insgesamt höchstens 8 MB.',
      limit:'Zu viele Versuche. Bitte versuchen Sie es später erneut.',
      delivery:'Der Dienst hat Ihre Nachricht nicht angenommen. Prüfen Sie die Anhänge oder versuchen Sie es später erneut.',
      uncertain:'Der Versand konnte nicht bestätigt werden. Text und Dateien bleiben im Formular. Prüfen Sie vor einem erneuten Versuch Ihren Posteingang und Spam-Ordner.'
    }
  }[lang];
  const send = form.querySelector('button[type=submit]');
  const label = send.textContent.trim();
  const status = document.getElementById('form-success');
  send.after(status);
  function show(code) {
    status.hidden = false;
    status.textContent = words[code] || words.uncertain;
    const ok = code === 'accepted', busy = code === 'sending';
    status.style.cssText = 'padding:1rem;margin-top:1rem;border-radius:8px;line-height:1.5;border:1px solid currentColor;' +
      (ok?'color:#18552f;background:#edf7ef':busy?'color:#153e70;background:#edf5ff':'color:#842318;background:#fff2eb');
    status.scrollIntoView({block:'nearest'});
  }
  const field = selector => form.querySelector(selector).value.trim();
  const selects = form.querySelectorAll('select');
  let busy = false;
  form.addEventListener('input',()=>{if(!busy)status.hidden=true});
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(busy || !form.reportValidity())return;
    const body = new FormData();
    const values = {lang,name:field('#ime,#name'),city:field('#contact-city'),country:field('#contact-country'),
      email:field('input[type=email]'),branch:selects[1].value,topic:field('#vrsta-upita,#request-type'),
      consent:form.querySelector('input[type=checkbox][required]').checked?'yes':'',
      message:field('textarea'),_honey:field('[name=_honey]')};
    if(!values.name || !values.city || !values.message || values._honey)return show('invalid');
    for(const [key,value] of Object.entries(values))body.append(key,value);
    const files = Array.from(form.querySelectorAll('input[type=file]')).flatMap(input=>Array.from(input.files));
    if(files.length>10 || files.reduce((total,file)=>total+file.size,0)>8000000)return show('size');
    if(files.some(file=>!file.size))return show('format');
    files.forEach(file=>body.append('files',file,file.name));
    const controls = Array.from(form.elements).filter(el=>!el.disabled);
    busy=true;
    controls.forEach(el=>el.disabled=true);
    send.textContent=words.sending;
    show('sending');
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),30000);
    try {
      const response=await fetch(form.action,{method:'POST',credentials:'omit',redirect:'error',
        headers:{'X-Tandara-Contact':'1'},body,signal:controller.signal});
      const result=await response.json();
      if(response.ok && result.ok===true && result.code==='accepted'){
        form.reset();
        for(const id of ['contact-file-inputs','contact-file-list','contact-file-error'])document.getElementById(id).replaceChildren();
        show('accepted');
      }else show(['limit','invalid','size','format','delivery'].includes(result.code)?result.code:'uncertain');
    }catch{show('uncertain')}
    finally{
      clearTimeout(timer);
      controls.forEach(el=>el.disabled=false);
      send.textContent=label;
      busy=false;
    }
  });
  send.disabled=false;
})();
