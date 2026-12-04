(function(){
  const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* header + progress + to-top */
  const header=$('.header'), bar=$('.progress'), top=$('.totop');
  function onScroll(){
    const y=scrollY, h=document.documentElement.scrollHeight-innerHeight;
    header&&header.classList.toggle('scrolled',y>40);
    bar&&(bar.style.width=(y/h*100)+'%');
    top&&top.classList.toggle('on',y>700);
    if(!reduce){
      $$('[data-par]').forEach(el=>{
        const r=el.parentElement.getBoundingClientRect();
        if(r.bottom<-100||r.top>innerHeight+100)return;
        const k=parseFloat(el.dataset.par)||.1;
        el.style.transform=`translate3d(0,${(r.top+r.height/2-innerHeight/2)*-k}px,0)`;
      });
    }
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
  top&&top.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

  /* mobile menu */
  const mn=$('.mnav');
  $('.burger')?.addEventListener('click',()=>mn.classList.add('open'));
  $$('.mnav a,.mnav .x').forEach(a=>a.addEventListener('click',()=>mn.classList.remove('open')));

  /* reveal on scroll */
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.14,rootMargin:'0px 0px -6% 0px'});
  $$('.rv,.imgreveal').forEach(el=>io.observe(el));
  $$('[data-stagger]').forEach(p=>[...p.children].forEach((c,i)=>{c.classList.add('rv');c.style.setProperty('--d',(i*.12)+'s');io.observe(c)}));

  /* counters */
  const co=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return; co.unobserve(e.target);
    const el=e.target, to=+el.dataset.to, pre=el.dataset.pre||'', suf=el.dataset.suf||'', t0=performance.now(), d=1800;
    (function f(t){const p=Math.min((t-t0)/d,1), v=Math.round(to*(1-Math.pow(1-p,4)));el.textContent=pre+v+suf;if(p<1)requestAnimationFrame(f)})(t0);
  }),{threshold:.6});
  $$('[data-to]').forEach(el=>co.observe(el));

  /* falling petals in hero */
  $$('[data-petals]').forEach(box=>{
    if(reduce)return;
    for(let i=0;i<14;i++){
      const p=document.createElement('i'); p.className='petal';
      p.style.left=Math.random()*100+'%'; p.style.setProperty('--dx',(Math.random()*160-80)+'px');
      const s=10+Math.random()*16; p.style.width=p.style.height=s+'px';
      p.style.animationDuration=(9+Math.random()*10)+'s'; p.style.animationDelay=(-Math.random()*16)+'s';
      box.appendChild(p);
    }
  });

  /* ingredient tabs */
  $$('.tab').forEach(t=>t.addEventListener('click',()=>{
    $$('.tab').forEach(x=>x.classList.toggle('on',x===t));
    $$('.panel').forEach(p=>p.classList.toggle('on',p.id===t.dataset.t));
  }));

  /* lightbox */
  const lb=$('.lightbox');
  if(lb){
    $$('[data-lb]').forEach(f=>f.addEventListener('click',()=>{$('img',lb).src=f.dataset.lb;lb.classList.add('on')}));
    lb.addEventListener('click',()=>lb.classList.remove('on'));
    addEventListener('keydown',e=>e.key==='Escape'&&lb.classList.remove('on'));
  }

  /* subtle 3D tilt on cards */
  if(!reduce&&matchMedia('(hover:hover)').matches){
    $$('.card,.feat').forEach(c=>{
      c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        c.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-8px)`});
      c.addEventListener('mouseleave',()=>c.style.transform='');
    });
  }

  /* enquiry form -> WhatsApp */
  const f=$('#enq');
  f&&f.addEventListener('submit',e=>{
    e.preventDefault();
    const v=n=>f.elements[n].value.trim();
    const msg=`Hello BLUSHIX,%0AName: ${encodeURIComponent(v('name'))}%0APhone: ${encodeURIComponent(v('phone'))}%0AInterested in: ${encodeURIComponent(v('item'))}%0A${encodeURIComponent(v('msg'))}`;
    const url=window.BLX_WA&&window.BLX_WA(msg);
    if(!url){location.href='login.html?next=contact.html';return}
    open(url,'_blank');
  });

  const y=$('#yr'); if(y)y.textContent=new Date().getFullYear();
})();
