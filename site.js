// My Image: shared script for every page (language, weekly practice, forms).
// Contact form: messages go to the Supabase project "My Image (Ashli)" in Zurich (eu-central-2).
// The publishable key is meant to be public; row level security only lets visitors insert, never read.
const SUPABASE_URL = 'https://nyrvakurkldvecfixeel.supabase.co';
const SUPABASE_KEY = 'sb_publishable_SNIQgh5xoURheI4xdl0MAA_K8JdsRld';
{
  document.documentElement.classList.add('js');
  const LANGS=['en','it','es','fr','de'];
  const $=s=>document.querySelector(s);
  const orig=new Map();
  document.querySelectorAll('[data-i18n]').forEach(e=>orig.set(e,e.innerHTML));
  const ATTRS=['alt','placeholder','aria-label'];
  ATTRS.forEach(a=>document.querySelectorAll(`[data-i18n-${a}]`).forEach(e=>{e._o=e._o||{};e._o[a]=e.getAttribute(a)}));
  const EN={js_week:'Week',js_dl:"If the download didn't start, press and hold (or right-click) the image on the left and save it.",js_dl2:'Press and hold (or right-click) the image on the left and save it.',js_rem:'Draft only: nothing is saved yet. Once it is live, you will get one email a week.',js_app:'Draft only: nothing is saved yet.',
    js_soon:'soon',js_now:'this week',js_back:'Welcome back. Your word this week: “{w}”.',js_back2:'Welcome back. Last time your word was “{w}”. Here is a new image.',
    js_cf_ok:'Thank you. Your message has been sent, and Ashli will reply by email.',js_cf_err:'Sorry, the message could not be sent. Please try again later.',js_cf_off:'The contact form is not connected yet, so nothing was sent.',js_cf_req:'Please fill in your name, a valid email address and a message, and tick the box.'};
  let lang='en';
  // The teens page (body data-tone="teen") may override a message with a "t_" key, e.g. tu/du in FR/DE.
  const TEEN=document.body.dataset.tone==='teen';
  const T=k=>{const d=lang!=='en'&&window.I18N&&I18N[lang];return (d&&((TEEN&&d['t_'+k])||d[k]))||EN[k]||k};
  const KEY='myimage.words', WEEK=1;
  const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
  const save=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const renderWords=()=>{
    if(!$('#words'))return;
    const w=load(),ks=Object.keys(w).map(Number).sort((a,b)=>a-b);
    const last=Math.max(WEEK,...ks)+2,li=[];
    for(let k=1;k<=last;k++){
      const wk=`<small>${esc(T('js_week'))} ${k}</small>`;
      if(w[k])li.push(`<li>${wk}${esc(w[k])}</li>`);
      else li.push(`<li class="soon">${wk}${esc(T(k===WEEK?'js_now':k>WEEK?'js_soon':'js_week')+(k<WEEK?' '+k:''))}</li>`);
    }
    $('#words').innerHTML=li.join('');
    $('#mine').style.display=ks.length?'':'none';
  };
  const renderBack=()=>{
    const b=$('#back');if(!b)return;
    const w=load(),past=Object.keys(w).map(Number).filter(k=>k<WEEK).sort((a,b)=>b-a);
    const t=w[WEEK]?T('js_back').replace('{w}',w[WEEK]):past.length?T('js_back2').replace('{w}',w[past[0]]):'';
    b.textContent=t;b.hidden=!t;
  };
  const setLang=l=>{
    lang=LANGS.includes(l)?l:'en';
    const d=(window.I18N&&I18N[lang])||{};
    document.documentElement.lang=lang;
    orig.forEach((html,e)=>{const k=e.dataset.i18n;if(k==='trnote'){e.hidden=lang==='en';e.innerHTML=d[k]||'';return}e.innerHTML=(lang!=='en'&&d[k])||html});
    ATTRS.forEach(a=>document.querySelectorAll(`[data-i18n-${a}]`).forEach(e=>{const k=e.getAttribute('data-i18n-'+a);e.setAttribute(a,(lang!=='en'&&d[k])||e._o[a])}));
    if($('#lang'))$('#lang').value=lang;
    try{localStorage.setItem('myimage.lang',lang)}catch(e){}
    if($('#keep')&&$('#keep').classList.contains('on'))renderWords();
    renderBack();
  };

  // Weekly practice (home page only)
  if($('#wf')){
    const show=n=>{const s=document.querySelector(`.step[data-s="${n}"]`);if(s){s.classList.remove('hidden');s.scrollIntoView({block:'center'});const f=s.querySelector('.say');if(f){f.tabIndex=-1;f.focus({preventScroll:true})}}};
    document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.next)));
    const openKeep=()=>{$('#keep').classList.add('on');$('.steps').classList.add('done');document.querySelectorAll('.step').forEach(s=>s.classList.remove('hidden'));renderWords()};
    $('#wf').addEventListener('submit',e=>{
      e.preventDefault();const v=$('#w').value.trim().split(/\s+/)[0];if(!v)return;
      const w=load();w[WEEK]=v;save(w);openKeep();renderBack();$('#keep').scrollIntoView({block:'start'});
    });
    if(load()[WEEK]){$('#w').value=load()[WEEK];openKeep()}
    $('#clr').addEventListener('click',()=>{save({});renderWords();renderBack()});
    const img=$('#wimg');
    document.querySelectorAll('[data-wp]').forEach(b=>b.addEventListener('click',()=>{
      const phone=b.dataset.wp==='phone',W=phone?1179:2560,H=phone?2556:1440;
      const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
      x.fillStyle='#000';x.fillRect(0,0,W,H);
      const r=Math.min(W*.92/img.naturalWidth,H*.8/img.naturalHeight),w=img.naturalWidth*r,h=img.naturalHeight*r;
      x.drawImage(img,(W-w)/2,(H-h)/2,w,h);
      try{c.toBlob(bl=>{
        const u=URL.createObjectURL(bl);$('#prev').src=u;
        const a=document.createElement('a');a.href=u;a.download=`my-image-week-${WEEK}-${phone?'phone':'computer'}.jpg`;document.body.appendChild(a);a.click();a.remove();
        $('#dlmsg').textContent=T('js_dl');
      },'image/jpeg',.92)}catch(err){$('#dlmsg').textContent=T('js_dl2')}
    }));
  }
  if($('#rf'))$('#rf').addEventListener('submit',e=>{e.preventDefault();$('#rmsg').textContent=T('js_rem')});
  if($('#af'))$('#af').addEventListener('submit',e=>{e.preventDefault();$('#amsg').textContent=T('js_app')});

  // Contact form (contact page only). Inserts one row into contact_messages.
  const cf=$('#cf');
  if(cf){
    cf.addEventListener('submit',async e=>{
      e.preventDefault();
      const msg=$('#cfmsg'),btn=cf.querySelector('button[type=submit]');
      if(!cf.checkValidity()){msg.textContent=T('js_cf_req');return}
      if(cf._gotcha.value)return; // spam trap
      btn.disabled=true;
      try{
        const r=await fetch(SUPABASE_URL+'/rest/v1/contact_messages',{method:'POST',
          headers:{apikey:SUPABASE_KEY,'Content-Type':'application/json',Prefer:'return=minimal'},
          body:JSON.stringify({name:cf.name.value.trim(),email:cf.email.value.trim(),message:cf.message.value.trim(),lang,consent:cf.consent.checked})});
        if(r.ok){cf.reset();msg.textContent=T('js_cf_ok')}else msg.textContent=T('js_cf_err');
      }catch(err){msg.textContent=T('js_cf_err')}
      btn.disabled=false;
    });
  }

  if($('#lang'))$('#lang').addEventListener('change',e=>setLang(e.target.value));
  let saved=null;try{saved=localStorage.getItem('myimage.lang')}catch(e){}
  setLang(saved||(navigator.language||'en').slice(0,2).toLowerCase());
}
