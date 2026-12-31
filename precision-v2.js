(() => {
  const d=document, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && 'IntersectionObserver' in window) {
    d.documentElement.classList.add('animations');
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');observer.unobserve(e.target);}})
    },{rootMargin:'0px 0px -25px 0px',threshold:.06});
    d.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  }
  // All supplemental content remains reachable without JS.
  if (!('IntersectionObserver' in window) || reduced) d.querySelectorAll('.reveal').forEach(el=>el.classList.add('revealed'));
  d.querySelectorAll('[data-toggle]').forEach(button=>{
    button.addEventListener('click',()=>{
      const group=button.dataset.toggle, expanded=button.getAttribute('aria-expanded')==='true';
      const items=d.querySelectorAll('[data-group="'+group+'"]');
      items.forEach(el=>{
        el.hidden=expanded;
        if(!expanded){el.classList.add('revealed');if(!reduced){el.classList.remove('expanding');void el.offsetWidth;el.classList.add('expanding');}}
        else el.classList.remove('expanding');
      });
      button.setAttribute('aria-expanded',String(!expanded));
      button.firstChild.nodeValue=expanded?button.dataset.open:button.dataset.close;
      if(expanded) button.scrollIntoView({block:'nearest',behavior:reduced?'auto':'smooth'});
    });
  });
  const menu=d.querySelector('.menu-btn'), nav=d.querySelector('#nav');
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));menu.setAttribute('aria-label',open?'Open navigation':'Close navigation');nav.classList.toggle('open',!open);});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}));
  const progress=d.querySelector('.scroll-progress');let queued=false;
  function update(){const max=d.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0? Math.min(100,window.scrollY/max*100):0)+'%';queued=false;}
  window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update);}}, {passive:true});window.addEventListener('resize',update);update();
  const copy=d.querySelector('[data-copy]'), status=d.querySelector('.copy-status');
  copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(copy.dataset.copy);status.textContent='Email address copied.';}catch{status.textContent='Email address: '+copy.dataset.copy;}});
  const form=d.querySelector('#email-form'), formStatus=form.querySelector('.form-status'), sendButton=form.querySelector('button[type="submit"]');
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    if(sendButton.disabled) return;
    sendButton.disabled=true;
    sendButton.textContent='Sending…';
    formStatus.textContent='Sending your message…';
    formStatus.removeAttribute('data-state');
    try {
      const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
      if(!response.ok) {
        const data=await response.json().catch(()=>({}));
        throw new Error(data.errors?.map(error=>error.message).join(' ') || 'Unable to send the message.');
      }
      form.reset();
      formStatus.dataset.state='success';
      formStatus.textContent='Message submitted successfully. Thank you for getting in touch!';
    } catch(error) {
      formStatus.dataset.state='error';
      formStatus.textContent='Your message could not be submitted. Please try again or email me directly using the address shown.';
    } finally {
      sendButton.disabled=false;
      sendButton.textContent='Send message';
    }
  });
})();
