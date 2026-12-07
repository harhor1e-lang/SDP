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
/* User-approved hero cleanup + real section layout, visual layer only */
(function(){
 function finalHero(){
  const hero=document.querySelector('.hero-visual');
  if(!hero||hero.dataset.flagOnlyFinal==='yes')return;
  hero.dataset.flagOnlyFinal='yes';
  hero.classList.add('sdp-flag-identity','hero-flag-only-final');
  hero.replaceChildren();
  ['hero-glass-card','hero-crest','hero-float-chip','hero-card-top','hero-card-name','hero-card-sub','hero-card-footer'].forEach(()=>{});
  const orbitNames=['orbit-0','orbit-1','orbit-2'];
  orbitNames.forEach(n=>{const el=document.createElement('span');el.className='sdp-flag-orbit '+n;el.setAttribute('aria-hidden','true');hero.appendChild(el)});
  const map=document.createElement('div');map.className='sdp-iraq-flag-map';map.setAttribute('role','img');map.setAttribute('aria-label','علم العراق على هيئة خريطة العراق');hero.appendChild(map);
  const label=document.createElement('div');label.className='iraq-school-authority';label.innerHTML='<strong>وزارة التربية</strong><span>بغداد الرصافة الأولى — الشعب</span>';hero.appendChild(label);
  hero.querySelectorAll('img,picture,svg:not(.sdp-flag-orbit),.hero-glass-card,.hero-crest,.hero-float-chip').forEach(n=>n.remove());
 }
 function structure(){
  finalHero();
  document.querySelectorAll('.hero-stage img,.hero-stage picture').forEach(n=>n.remove());
  document.querySelectorAll('section[id]:not(.hero-stage)').forEach((section,i)=>{
   section.classList.add('sdp-real-section');
   section.style.setProperty('--section-order',String(i+1));
   const head=section.querySelector(':scope > div h1,:scope > div h2,:scope > div h3,h1,h2,h3');
   if(head)head.classList.add('sdp-real-section-title');
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',structure,{once:true});else structure();
})();

/* Section-first navigation: keep every original content/service in DOM, reveal only on explicit selection. */
(function(){
 const sectionDefs=[
  {title:'المختبرات العلمية',sub:'حاسوب · فيزياء · كيمياء · أحياء',id:'labs-section',group:'التعلم والموارد',icon:'⚗'},
  {title:'بنك الأسئلة والوزاريات',sub:'بحث ومراجعة حسب المرحلة',id:'question-bank-section',group:'التعلم والموارد',icon:'📚'},
  {title:'المكتبة الرقمية',sub:'كتب وملازم وملفات مدرسية',id:'library-section',group:'التعلم والموارد',icon:'📖'},
  {title:'تبليغات الإدارة',sub:'الإعلانات الرسمية المنشورة',id:'notices-section',group:'المدرسة والإدارة',icon:'📢'},
  {title:'الإرشاد التربوي',sub:'التوجيهات والمواد الإرشادية',id:'guidance-public-section',group:'المدرسة والإدارة',icon:'🧭'},
  {title:'إعلانات الكادر التدريسي',sub:'منشورات وصور المدرسين',id:'sd-teacher-advertisements',group:'المدرسة والإدارة',icon:'👩‍🏫'},
  {title:'الإدارة المدرسية',sub:'تعرف على قيادة المدرسة',id:'sd-school-leadership',group:'المدرسة والإدارة',icon:'🏫'},
  {title:'التقارير السنوية',sub:'التقارير المدرسية المنشورة',id:'annual-report-public',group:'المدرسة والإدارة',icon:'📊'}
 ];
 const v7Defs=[
  {title:'بوابة الطالب',sub:'الرابع · الخامس · السادس العلمي',id:'students',group:'خدمات الطالب',icon:'🎓'},
  {title:'جدول الدروس الأسبوعي',sub:'اختيار المرحلة وعرض الجدول',id:'timetable',group:'خدمات الطالب',icon:'🗓'},
  {title:'الحاسبة الطلابية',sub:'أدوات الحساب الدراسي',id:'calculator',group:'خدمات الطالب',icon:'🧮'},
  {title:'مركز التقارير والطباعة',sub:'تقارير ونسخ PDF',id:'reports',group:'خدمات الطالب',icon:'🖨'},
  {title:'مراسلة الإدارة بسرية',sub:'إرسال استفسار أو مقترح',id:'contact',group:'التواصل',icon:'✉'},
  {title:'تبليغات الإدارة',sub:'المنشورات داخل البوابة',id:'admin-feed',group:'التواصل',icon:'📣'},
  {title:'الإرشاد التربوي',sub:'محتوى المرشد التربوي',id:'guidance-feed',group:'التواصل',icon:'🧭'}
 ];
 function enterMode(){document.body.classList.add('sdp-button-sections');}
 function closeMode(){document.body.classList.remove('sdp-button-sections');document.querySelectorAll('main section.sdp-section-picked').forEach(s=>s.classList.remove('sdp-section-picked'));document.querySelectorAll('.sdp-section-back').forEach(b=>b.remove());}
 function openSection(id,title){
  const target=document.getElementById(id);if(!target)return;
  enterMode();document.querySelectorAll('main section.sdp-section-picked').forEach(s=>s.classList.remove('sdp-section-picked'));
  target.classList.add('sdp-section-picked');
  if(!target.querySelector(':scope > .sdp-section-back')){const b=document.createElement('button');b.className='sdp-section-back';b.type='button';b.textContent='← رجوع إلى الأقسام';b.addEventListener('click',closeMode);target.prepend(b);}
  target.scrollIntoView({behavior:'smooth',block:'start'});
 }
 function buildHub(){
  const launch=document.getElementById('v7-launch');if(!launch||launch.dataset.sdpHubBuilt)return;launch.dataset.sdpHubBuilt='1';
  const panel=launch.querySelector('.v7-panel');if(!panel)return;
  const oldGrid=panel.querySelector('.v7-launch-grid');if(oldGrid)oldGrid.remove();
  const intro=panel.querySelector('p');if(intro)intro.textContent='اختَر القسم المطلوب؛ تظهر محتوياته عند فتحه فقط، وتعود للقائمة بزر الرجوع.';
  const hub=document.createElement('div');hub.className='sdp-sections-hub';
  const groups=[['خدمات الطالب',v7Defs.filter(x=>x.group==='خدمات الطالب')],['التعلم والموارد',sectionDefs.filter(x=>x.group==='التعلم والموارد')],['المدرسة والإدارة',sectionDefs.filter(x=>x.group==='المدرسة والإدارة')],['التواصل',v7Defs.filter(x=>x.group==='التواصل')]];
  groups.forEach(([name,items])=>{const g=document.createElement('section');g.className='sdp-hub-group';const h=document.createElement('h3');h.textContent=name;g.appendChild(h);const grid=document.createElement('div');grid.className='sdp-hub-grid';items.forEach(item=>{const btn=document.createElement('button');btn.type='button';btn.className='sdp-hub-button';btn.innerHTML='<span class="sdp-hub-icon" aria-hidden="true">'+item.icon+'</span><span class="sdp-hub-text"><strong>'+item.title+'</strong><small>'+item.sub+'</small></span><span class="sdp-hub-arrow" aria-hidden="true">↗</span>';btn.addEventListener('click',()=>{if(item.id==='students'||item.id==='timetable'||item.id==='calculator'||item.id==='reports'||item.id==='contact'||item.id==='admin-feed'||item.id==='guidance-feed'){enterMode();if(typeof window.v7Open==='function')window.v7Open(item.id);return}openSection(item.id,item.title)});grid.appendChild(btn)});g.appendChild(grid);hub.appendChild(g)});
  panel.appendChild(hub);
 }
 function init(){
  buildHub();
  document.body.classList.add('sdp-button-sections');
  // Retain the intro, launcher, and all service data; only presentation visibility changes.
  const main=document.querySelector('main');
  if(main)main.querySelectorAll(':scope > section[id]').forEach(s=>{if(!['v7-launch'].includes(s.id))s.classList.add('sdp-section-closed')});
  const oldOpen=window.v7Open;
  if(typeof oldOpen==='function'&&!oldOpen.__sdpWrapped){const wrapped=async function(id){enterMode();return await oldOpen.call(this,id)};wrapped.__sdpWrapped=true;window.v7Open=wrapped;}
  const oldBack=window.v7Back;
  if(typeof oldBack==='function'&&!oldBack.__sdpWrapped){const wrapped=function(scroll){const r=oldBack.call(this,scroll);closeMode();return r};wrapped.__sdpWrapped=true;window.v7Back=wrapped;}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
