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
  d.querySelector('#email-form').addEventListener('submit',e=>{e.preventDefault();const values=new FormData(e.currentTarget),subject='Portfolio enquiry from '+values.get('name'),body=values.get('message')+'\n\nFrom: '+values.get('name')+' ('+values.get('email')+')';d.querySelector('.form-status').textContent='Your email app should open. Review the draft and press Send. If it does not open, use the email address or Copy button.';location.href='mailto:jthuo1@outlook.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);});
})();
