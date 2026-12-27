// Imago Methods: shared script for every page (language, weekly practice, forms).
// Contact form and sign-ups (weekly reminder, app waitlist): saved in the Supabase project "My Image (Ashli)" in Zurich (eu-central-2).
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
  const EN={js_week:'Week',js_dl:"If the download didn't start, press and hold (or right-click) the image on the left and save it.",js_dl2:'Press and hold (or right-click) the image on the left and save it.',js_rem:'Thank you, your address is saved. The weekly emails have not started yet: before the first one, we will ask you to confirm.',js_app:'Thank you, you are on the waitlist. We will write to you when the app opens.',
    js_su_err:'Sorry, your address could not be saved. Please try again later.',js_su_req:'Please enter a valid email address.',
    js_soon:'soon',js_now:'this week',js_back:'Welcome back. Your word this week: “{w}”.',js_back2:'Welcome back. Last time your word was “{w}”. Here is a new image.',
    js_cf_ok:'Thank you. Your message has been sent, and Ashli will reply by email.',js_cf_err:'Sorry, the message could not be sent. Please try again later.',js_cf_off:'The contact form is not connected yet, so nothing was sent.',js_cf_req:'Please fill in your name, a valid email address and a message, and tick the box.',
    js_s_count:'{n} of {m}',js_c_hint:'Choose two pieces to swap them.',js_c_sel:'Now choose the piece to swap it with.',js_c_count:'{n} of 12 pieces in place',js_c_done:'The collage is complete.',js_c_pos:'Position {n}: {x}',lens_quote:'“With Light,<br>Shadow Finds<br>Its Words”',c_back:'A curved back',c_hand_side:'A hand holding a waist',c_pinch:'Fingers pinching the skin of an arm',c_net_hands:'Clasped hands in net gloves',c_net_arm:'A raised arm in a net glove',c_hair_hand:'A hand below blonde hair',c_cupped_hands:'Two cupped hands',c_arm:'An arm in light',c_elbow:'A bent arm',c_hand_grass:'A hand and dry grass',c_forearms:'Two forearms side by side'};
  let lang='en';
  // The teens page (body data-tone="teen") may override a message with a "t_" key, e.g. tu/du in FR/DE.
  const TEEN=document.body.dataset.tone==='teen';
  const T=k=>{const d=lang!=='en'&&window.I18N&&I18N[lang];return (d&&((TEEN&&d['t_'+k])||d[k]))||EN[k]||k};
  const KEY='myimage.words', WEEK=2;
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
      else if(k>=WEEK)li.push(`<li class="soon">${wk}${esc(T(k===WEEK?'js_now':'js_soon'))}</li>`);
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
  // Collage puzzle (About Me only): choose two pieces to swap them. PIECES is the finished order.
  // 'quote' is a white piece with no photograph: it carries the quote from the camera lens (lens_quote).
  const PIECES=['back','hair-hand','elbow','net-hands','hand-grass','quote','cupped-hands','arm','pinch','net-arm','forearms','hand-side'];
  const board=$('#board'),U=300,NS='http://www.w3.org/2000/svg';
  let order=PIECES.map((_,i)=>i),picked=null,touched=false;
  // One shared edge from a to b, with a tab on the side given by sign.
  const edge=(a,b,sign)=>{
    const dx=b[0]-a[0],dy=b[1]-a[1],p=(t,d=0)=>[a[0]+dx*t-dy/U*d*sign,a[1]+dy*t+dx/U*d*sign];
    return [[a,p(.34)],[p(.34),p(.43),p(.37,31),p(.5,31)],[p(.5,31),p(.63,31),p(.57),p(.66)],[p(.66),b]];
  };
  const piecePath=(c,r,C,R)=>{
    const pt=(x,y)=>[(x-c)*U,(y-r)*U],back=e=>e.slice().reverse().map(s=>s.slice().reverse());
    const across=y=>y===0||y===R?[[pt(c,y),pt(c+1,y)]]:edge(pt(c,y),pt(c+1,y),(c+y)%2?1:-1);
    const down=x=>x===0||x===C?[[pt(x,r),pt(x,r+1)]]:edge(pt(x,r),pt(x,r+1),(x+r)%2?-1:1);
    const parts=[...across(r),...down(c+1),...back(across(r+1)),...back(down(c))];
    return 'M0 0'+parts.map(s=>(s.length===2?'L':'C')+s.slice(1).map(p=>p.map(n=>+n.toFixed(1)).join(' ')).join(' ')).join('')+'Z';
  };
  const buildCollage=()=>{
    const C=+getComputedStyle(board).getPropertyValue('--cols'),R=PIECES.length/C;
    board.innerHTML=PIECES.map((_,i)=>{
      const c=i%C,r=Math.floor(i/C),d=piecePath(c,r,C,R);
      return `<button type="button" style="left:${c*100/C}%;top:${r*100/R}%"><svg viewBox="0 0 ${U} ${U}" aria-hidden="true"><clipPath id="cp${i}"><path d="${d}"/></clipPath><rect class="paper" x="-34" y="-34" width="368" height="368" clip-path="url(#cp${i})"/><image x="-34" y="-34" width="368" height="368" clip-path="url(#cp${i})"/><path class="seam" d="${d}"/><path class="ring" d="${d}"/></svg><span class="q" aria-hidden="true"></span></button>`;
    }).join('');
  };
  const renderCollage=()=>{
    if(!board)return;
    [...board.children].forEach((b,i)=>{
      const name=PIECES[order[i]],src=`img/collage/${name}.jpg`,img=b.querySelector('image');
      b.classList.toggle('blank',name==='quote');
      b.querySelector('.q').innerHTML=name==='quote'?T('lens_quote').replace(/<br>/g,' <br>'):'';
      if(name==='quote')img.removeAttribute('href');else if(img.getAttribute('href')!==src)img.setAttribute('href',src);
      b.setAttribute('aria-label',T('js_c_pos').replace('{n}',i+1).replace('{x}',name==='quote'?T('lens_quote').replace(/<br>/g,' '):T('c_'+name.replace('-','_'))));
      b.setAttribute('aria-pressed',picked===i);
    });
    const n=order.filter((v,i)=>v===i).length;
    $('#cmsg').textContent=picked!==null?T('js_c_sel'):!touched?T('js_c_hint'):n===PIECES.length?T('js_c_done'):T('js_c_count').replace('{n}',n);
  };
  if(board){
    buildCollage();
    // The grid changes at these widths (--cols and --rows in site.css)
    ['(max-width:600px)','(min-width:1000px)'].forEach(q=>matchMedia(q).addEventListener('change',()=>{buildCollage();renderCollage()}));
    board.addEventListener('click',e=>{
      const b=e.target.closest('button');if(!b)return;
      const i=[...board.children].indexOf(b);
      if(picked===null)picked=i;
      else{if(picked!==i){[order[picked],order[i]]=[order[i],order[picked]];touched=true}picked=null}
      renderCollage();
    });
    board.addEventListener('keydown',e=>{if(e.key==='Escape'&&picked!==null){picked=null;renderCollage()}});
    $('#cshuffle').addEventListener('click',()=>{
      do{for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}}while(order.some((v,i)=>v===i));
      picked=null;touched=true;renderCollage();
    });
    $('#csolve').addEventListener('click',()=>{order=PIECES.map((_,i)=>i);picked=null;touched=true;renderCollage()});
  }
  // Photographs carousel (About Me): the strip scrolls by itself; the buttons move it and go round at the ends.
  const slides=$('#slides');
  let at=0;
  const renderSlide=()=>{if(slides)$('#scount').textContent=T('js_s_count').replace('{n}',at+1).replace('{m}',slides.children.length)};
  if(slides){
    let t;
    const go=d=>{at=(at+d+slides.children.length)%slides.children.length;slides.scrollTo({left:at*slides.clientWidth});renderSlide()};
    $('#sprev').addEventListener('click',()=>go(-1));
    $('#snext').addEventListener('click',()=>go(1));
    slides.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>{
      const n=Math.round(slides.scrollLeft/slides.clientWidth);if(n!==at){at=n;renderSlide()}
    },150)},{passive:true});
  }
  const setLang=l=>{
    lang=LANGS.includes(l)?l:'en';
    const d=(window.I18N&&I18N[lang])||{};
    document.documentElement.lang=lang;
    orig.forEach((html,e)=>{const k=e.dataset.i18n;if(k==='trnote'){e.hidden=lang==='en';e.innerHTML=d[k]||'';return}e.innerHTML=(lang!=='en'&&d[k])||html});
    ATTRS.forEach(a=>document.querySelectorAll(`[data-i18n-${a}]`).forEach(e=>{const k=e.getAttribute('data-i18n-'+a);e.setAttribute(a,(lang!=='en'&&d[k])||e._o[a])}));
    if($('#lang'))$('#lang').value=lang;
    if($('#rf'))$('#rf').maillang.value=lang;
    try{localStorage.setItem('myimage.lang',lang)}catch(e){}
    if($('#keep')&&$('#keep').classList.contains('on'))renderWords();
    renderBack();renderCollage();renderSlide();
  };

  // Camera flash (home page only): one burst when the camera comes into view, and one per press.
  // The quote on the lens appears after each burst (site.css).
  // At least 2 seconds apart, so it never comes near the limit of three flashes a second.
  const cam=$('.cam');
  if(cam){
    let last=0;
    const fire=()=>{
      const now=Date.now();if(now-last<2000)return;last=now;
      cam.classList.remove('fire');void cam.offsetWidth;cam.classList.add('fire');
    };
    $('#flash').addEventListener('click',fire);
    Promise.all([...cam.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}))).then(()=>{
      let t;
      new IntersectionObserver(es=>{clearTimeout(t);if(es[es.length-1].isIntersecting)t=setTimeout(fire,900)},{threshold:.4}).observe(cam);
    });
  }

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
        const a=document.createElement('a');a.href=u;a.download=`imago-methods-week-${WEEK}-${phone?'phone':'computer'}.jpg`;document.body.appendChild(a);a.click();a.remove();
        $('#dlmsg').textContent=T('js_dl');
      },'image/jpeg',.92)}catch(err){$('#dlmsg').textContent=T('js_dl2')}
    }));
  }
  // Weekly reminder (home) and app waitlist (books). Each saves one address through the sign_up function,
  // which gives the same answer whether or not the address was already on the list.
  const signUp=(form,out,list,done)=>{
    if(!form)return;
    form.addEventListener('submit',async e=>{
      e.preventDefault();
      if(!form.checkValidity()){out.textContent=T('js_su_req');return}
      if(form._gotcha.value)return; // spam trap
      const btn=form.querySelector('button[type=submit]');
      btn.disabled=true;out.textContent='';
      try{
        const r=await fetch(SUPABASE_URL+'/rest/v1/rpc/sign_up',{method:'POST',
          headers:{apikey:SUPABASE_KEY,'Content-Type':'application/json'},
          body:JSON.stringify({p_email:form.email.value.trim(),p_list:list,p_lang:form.maillang?form.maillang.value:lang,p_consent:true})});
        if(r.ok){form.email.value='';out.textContent=T(done)}
        else out.textContent=T((await r.json().catch(()=>({}))).code==='23514'?'js_su_req':'js_su_err'); // 23514: the database refused the address
      }catch(err){out.textContent=T('js_su_err')}
      btn.disabled=false;
    });
  };
  signUp($('#rf'),$('#rmsg'),'reminder','js_rem');
  signUp($('#af'),$('#amsg'),'waitlist','js_app');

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

  // Narrow screens: the Menu button opens and closes the list of pages.
  const menu=$('.menu');
  if(menu){
    const open=on=>{$('#pages').classList.toggle('open',on);menu.setAttribute('aria-expanded',on)};
    menu.addEventListener('click',()=>open(menu.getAttribute('aria-expanded')!=='true'));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){open(false);menu.focus()}});
  }

  if($('#lang'))$('#lang').addEventListener('change',e=>setLang(e.target.value));
  let saved=null;try{saved=localStorage.getItem('myimage.lang')}catch(e){}
  setLang(saved||(navigator.language||'en').slice(0,2).toLowerCase());
}
