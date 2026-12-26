'use strict';
(()=>{
 const hero=one('.hero'),scene=one('.scene'),playback=one('#playback'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const fine=matchMedia('(hover:hover) and (pointer:fine)');
 const transition='cubic-bezier(.22,.78,.16,1)';
 const duration=8500;
 let automatic=!reduce.matches,visible=true,touching=false,captionHover=false,progress,cam,sectionWatch;
 function move(el,frames,ms,delay=0){
  if(!el||reduce.matches||!el.animate)return;
  return el.animate(frames,{duration:ms,easing:transition,delay,fill:'backwards'});
 }
 function sync(){
  const playing=automatic&&visible&&!document.hidden&&!panel.open&&!touching&&!captionHover;
  playback.setAttribute('aria-label',automatic?t('Suspendre le diaporama','وقفي العرض'):t('Lancer le diaporama','شغّلي العرض'));
  playback.title=playback.ariaLabel;
  playback.classList.toggle('paused',!automatic);
  hero.classList.toggle('stopped',!playing);
  if(progress && progress.playState!=='finished'){
   if(playing)progress.play();else progress.pause();
  }
  if(cam && cam.playState!=='finished'){
   if(playing)cam.play();else cam.pause();
  }
 }
 function restart(){
  progress?.cancel();
  const active=one('.dots [aria-current=true]');
  const bar=document.createElement('i');
  all('.dots i').forEach(el=>el.remove());
  active.append(bar);
  if(bar.animate){
   progress=bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration,fill:'forwards'});
   progress.onfinish=()=>{if(automatic)slide(current+1)};
  }
  if(!cam&&!reduce.matches&&scene.animate){
   cam=scene.animate([{transform:'scale(1.002)'},{transform:'scale(1.023)'}],{duration,easing:'ease-in-out',direction:'alternate',iterations:Infinity});
  }
  move(one('.spot span'),[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],620,100);
  sync();
 }
 const slideEvent=()=>restart();
 document.addEventListener('zb-slide',slideEvent);
 playback.addEventListener('click',()=>{automatic=!automatic;if(automatic&&progress?.playState==='finished')restart();sync()});
 document.addEventListener('visibilitychange',sync);
 panel.addEventListener('close',sync);
 hero.addEventListener('touchstart',()=>{touching=true;sync()},{passive:true});
 for(const type of ['touchend','touchcancel'])hero.addEventListener(type,()=>{touching=false;sync()},{passive:true});
 one('.spot').addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){captionHover=true;sync()}});
 one('.spot').addEventListener('pointerleave',()=>{captionHover=false;sync()});
 one('.spot').addEventListener('focus',()=>{if(one('.spot').matches(':focus-visible')){captionHover=true;sync()}});
 one('.spot').addEventListener('blur',()=>{captionHover=false;sync()});
 const currentProduct=()=>oils[current];
 hero.addEventListener('click',e=>{
  if(e.target!==hero&&e.target!==scene&&!scene.contains(e.target))return;
  const rect=scene.getBoundingClientRect();
  if(e.clientY>=rect.top&&e.clientY<=rect.bottom&&(innerWidth<=700||e.clientX>innerWidth*.52))draw(currentProduct().key)
 });
 if('IntersectionObserver' in window){
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()},{threshold:0.12}).observe(hero)
 }
 // One animation frame per scroll or pointer change. No continuous scroll loop.
 const header=one('header'),story=one('.story'),parallax=one('.parallax');
 let frame=0,dx=0,dy=0;
 function refresh(){
  frame=0;
  const y=window.scrollY;
  header.classList.toggle('condensed',y>55);
  if(reduce.matches)return;
  const section=story.getBoundingClientRect();
  const offset=(innerHeight/2-section.top-section.height/2)/(innerHeight+section.height);
  if(Math.abs(offset)<.59)parallax.style.transform='translateY('+(offset*12)+'%) scale(1.10)';
  const drift=innerWidth<=700?Math.min(7,y*.025):0;
  scene.style.translate=dx+'px '+(dy+drift)+'px';
 }
 function queue(){if(!frame)frame=requestAnimationFrame(refresh)}
 window.addEventListener('scroll',queue,{passive:true});
 window.addEventListener('resize',queue);
 hero.addEventListener('pointermove',e=>{
  if(!fine.matches||reduce.matches||!automatic)return;
  dx=(.5-e.clientX/innerWidth)*11;dy=(.5-e.clientY/innerHeight)*7;queue()
 });
 hero.addEventListener('pointerleave',()=>{dx=dy=0;queue()});
 function appear(el,delay=0){
  if(el.classList.contains('item')){
   move(el,[{opacity:0,transform:'translateY(35px)'},{opacity:1,transform:'none'}],760,delay);
   move(el.querySelector('.visual img'),[{transform:'scale(1.13)'},{transform:'scale(1)'}],1150,delay)
  }else if(el===story){
   move(el.querySelector('.story-image'),[{clipPath:'inset(0 0 22% 0)'},{clipPath:'inset(0 0 0% 0)'}],1200);
   el.querySelectorAll('.prose>*').forEach((n,i)=>move(n,[{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],850,i*85));
   el.classList.add('drawn')
  }else move(el,[{opacity:.01,transform:'translateY(24px)'},{opacity:1,transform:'translateY(0)'}],780,delay);
 }
 function observe(){
  sectionWatch?.disconnect();
  if(!('IntersectionObserver' in window))return;
  sectionWatch=new IntersectionObserver(entries=>{
   let delay=0;
   entries.forEach(e=>{if(e.isIntersecting){
    appear(e.target,delay);if(e.target.matches('.item,details'))delay+=85;
    sectionWatch.unobserve(e.target)
   }})
  },{threshold:.06,rootMargin:'0px 0px 20px'});
  all('.item,.intro,.story,.rituals-grid article,.reasons>div,#avis>div,#review-form,#faq>div:first-child,#answers details,footer>a img').forEach(el=>sectionWatch.observe(el));
 }
 function refilter(selected){
  all('[data-filter]').forEach(n=>n.setAttribute('aria-pressed',n===selected?'true':'false'));
  const category=selected.dataset.filter;
  let i=0;
  all('.item').forEach(el=>{
   const key=el.dataset.oil;
   el.hidden=category==='1'?!['Rose','Almond'].includes(key):category==='2'?key==='Rose':false;
   if(!el.hidden){sectionWatch?.unobserve(el);appear(el,80*i++)}
  })
 }
 one('#filters').addEventListener('click',e=>{let target=e.target.closest('[data-filter]');if(target&&target.ariaPressed!=='true')refilter(target)});
 function panelMotion(key){
  const p=products.find(x=>x.key===key);
  if(p&&p!==pack){
   const box=one('.detailBox');
   const labels=[t('Photo du flacon','صورة القنينة'),t('Photo sur soie','صورة على الحرير')];
   box.insertAdjacentHTML('beforeend','<img class="secondShot" alt="" src="assets/hero-'+key+'.webp">');
   const toolbar=document.createElement('div');
   toolbar.className='photoChoice';
   toolbar.innerHTML=labels.map((name,i)=>'<button aria-label="'+name+'" aria-pressed="'+(i===0)+'"><img src="assets/'+(i?'hero-':'')+key+'.webp" alt=""></button>').join('');
   box.after(toolbar);
   toolbar.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
    box.classList.toggle('silk',i===1);
    toolbar.querySelectorAll('button').forEach(other=>other.setAttribute('aria-pressed',other===btn?'true':'false'));
   });
   move(one('.detail'),[{transform:'scale(1.10)'},{transform:'scale(1)'}],970)
  }
  if(key==='bag')move(one('.basket'),[{transform:'scale(1)'},{transform:'scale(1.17)'},{transform:'scale(1)'}],440)
  move(inside,[{opacity:.35,transform:'translateY(12px)'},{opacity:1,transform:'none'}],350)
  requestAnimationFrame(sync)
 }
 document.addEventListener('zb-panel',e=>panelMotion(e.detail));
 if(panel.open)panelMotion(view);
 document.addEventListener('zb-render',()=>{observe();sync()});
 document.addEventListener('toggle',e=>{if(e.target.matches('details[open]'))move(e.target.querySelector('p'),[{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],420)},true)
 reduce.addEventListener('change',()=>{automatic=!reduce.matches;cam?.cancel();cam=null;scene.style.translate='';parallax.style.transform='';restart()});
 restart();observe();queue();
})();
