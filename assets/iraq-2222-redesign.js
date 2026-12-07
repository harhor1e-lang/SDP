(()=>{'use strict';
function build(){
 const visual=document.querySelector('.hero-visual');
 if(visual&&!visual.dataset.sdpFlagOnly){
   visual.dataset.sdpFlagOnly='1';
   visual.replaceChildren();
   visual.classList.add('sdp-flag-identity');
   const rings=[0,1,2].map((n)=>{const r=document.createElement('span');r.className='sdp-flag-orbit orbit-'+n;visual.append(r);return r;});
   const map=document.createElement('div');map.className='sdp-iraq-flag-map';map.setAttribute('role','img');map.setAttribute('aria-label','خريطة العراق بألوان العلم العراقي');visual.append(map);
   const authority=document.createElement('div');authority.className='iraq-school-authority';authority.innerHTML='<strong>وزارة التربية</strong><span>بغداد الرصافة الأولى — الشعب</span>';visual.append(authority);
 }
 // Real page sections remain content-first. Remove the previous sticky link ribbon
 // that visually looked like the whole website was only a row of navigation buttons.
 const oldNav=document.getElementById('sdp-iraq-2222-nav');if(oldNav)oldNav.remove();
 let progress=document.getElementById('sdp-iraq-2222-progress');
 if(!progress){progress=document.createElement('div');progress.id='sdp-iraq-2222-progress';document.body.prepend(progress);}
 const sections=[...document.querySelectorAll('body section[id]')].filter(s=>!s.classList.contains('hero-stage'));
 sections.forEach((s,i)=>{
   s.classList.add('sdp-content-chapter');
   s.style.setProperty('--sdp-chapter-index',JSON.stringify(String(i+1).padStart(2,'0')));
   const heading=s.querySelector('h1,h2,h3');
   if(heading)heading.classList.add('sdp-section-heading');
 });
 const reveal=sections;
 if('IntersectionObserver'in window){
   const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('sdp-section-visible');io.unobserve(e.target)}}),{threshold:.06});
   reveal.forEach(s=>io.observe(s));
 }else reveal.forEach(s=>s.classList.add('sdp-section-visible'));
 const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%';};
 addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build,{once:true});else build();
})();