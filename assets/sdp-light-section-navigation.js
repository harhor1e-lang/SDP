/* One section navigator for the light rebuild. It only changes visibility/navigation; all original section nodes and data listeners remain. */
(function(){
 'use strict';
 const groups=[
  {name:'خدمات الطالب',items:[
   {title:'بوابة الطالب والمراحل',sub:'الرابع · الخامس · السادس العلمي',page:'students',mark:'ط'},
   {title:'جدول الدروس الأسبوعي',sub:'اختيار المرحلة ومشاهدة الجدول',page:'timetable',mark:'ج'},
   {title:'الحاسبة الطلابية',sub:'الحسابات الدراسية',page:'calculator',mark:'ح'},
   {title:'التقارير والطباعة',sub:'مركز التقارير ونسخ PDF',page:'reports',mark:'ط'},
   {title:'مركز التقارير المدرسية',sub:'الطباعة والتصدير من أدوات الموقع',section:'report-center-section',mark:'ت'},
   {title:'مراسلة الإدارة بسرية',sub:'استفسار أو مقترح خاص',page:'contact',mark:'ر'},
   {title:'ملخص الحضور',sub:'أداة حساب عامة وليست سجلاً رسمياً',section:'attendance-summary-section',mark:'ح'}
  ]},
  {name:'الموارد والتعلّم',items:[
   {title:'الكتب والملازم والملخصات',sub:'المكتبة الرقمية والمواد المنشورة',section:'library-section',mark:'ك'},
   {title:'الأسئلة الشهرية والوزاريات',sub:'بنك الأسئلة حسب المرحلة',section:'question-bank-section',mark:'س'},
   {title:'المختبرات العلمية',sub:'حاسوب · فيزياء · كيمياء · أحياء',section:'labs-section',mark:'م'},
   {title:'موارد الطالب',sub:'المواد التعليمية حسب المرحلة',section:'student-portal-section',mark:'ع'},
   {title:'الجدول المدرسي المعتمد',sub:'الملفات التي تعتمدها الإدارة',section:'school-timetable-section',mark:'و'},
   {title:'التواصل المدرسي العام',sub:'المنشورات التي تعتمدها الإدارة',section:'school-communication-portal',mark:'ت'}
  ]},
  {name:'المدرسة والإدارة',items:[
   {title:'تبليغات الإدارة',sub:'الإعلانات الرسمية المنشورة',page:'admin-feed',mark:'إ'},
   {title:'الإرشاد التربوي',sub:'التوجيهات والمواد الإرشادية',page:'guidance-feed',mark:'ن'},
   {title:'إعلانات الكادر التدريسي',sub:'الأخبار والأنشطة المنشورة',section:'sd-teacher-advertisements',mark:'ك'},
   {title:'الإدارة المدرسية',sub:'التعريف بقيادة المدرسة',section:'sd-school-leadership',mark:'د'},
   {title:'الأساتذة',sub:'الكادر التعليمي ومعلوماته المنشورة',section:'teachers-section',mark:'أ'},
   {title:'التقارير السنوية',sub:'تقارير المدرسة المنشورة',section:'annual-report-public',mark:'ت'},
   {title:'معلومات المدرسة',sub:'التعريف وطرق التواصل الرسمية',section:'school-info-section',mark:'م'},
   {title:'دخول الإدارة والنشر',sub:'تسجيل المدير قبل أدوات النشر',action:'admin',mark:'إ'}
  ]}
 ];
 let hub=null,current=null;
 function hideAll(){
  [...document.querySelectorAll('section[id]')].filter(s=>!s.parentElement.closest('section[id]')).forEach(s=>{
   if(s.id==='v7-launch')return;
   s.classList.add('sdp-rebuild-hidden');s.classList.remove('sdp-rebuild-current','sdp-public-open');
  });
  document.querySelectorAll('.sdp-rebuild-back').forEach(b=>b.remove());
 }
 function backHome(){
  if(current){current.classList.add('sdp-rebuild-hidden');current.classList.remove('sdp-rebuild-current');current.querySelectorAll(':scope>.sdp-rebuild-back').forEach(b=>b.remove());current=null;}
  document.querySelectorAll('.v7-page').forEach(p=>{p.classList.remove('active');p.classList.add('sdp-rebuild-hidden')});
  if(hub)hub.hidden=false;
  document.getElementById('v7-launch')?.scrollIntoView({behavior:'smooth',block:'start'});
 }
 function openSection(id,title){
  const target=document.getElementById(id);if(!target)return;
  hideAll();current=target;target.classList.remove('sdp-rebuild-hidden');target.classList.add('sdp-rebuild-current','sdp-public-open');
  const back=document.createElement('button');back.type='button';back.className='sdp-rebuild-back sdp-section-back';back.textContent='← رجوع إلى أقسام المدرسة';back.addEventListener('click',backHome);target.prepend(back);
  if(hub)hub.hidden=true;target.scrollIntoView({behavior:'smooth',block:'start'});
 }
 function openPage(id){
  const target=document.getElementById('v7-'+id);if(!target)return;
  hideAll();target.classList.remove('sdp-rebuild-hidden');current=target;
  if(typeof window.v7Open==='function')window.v7Open(id);
  const oldBack=target.querySelector('button[onclick*="v7Back"]');
  if(oldBack&&!oldBack.dataset.rebuildWrapped){oldBack.dataset.rebuildWrapped='1';oldBack.addEventListener('click',function(){setTimeout(backHome,80)})}
  if(hub)hub.hidden=true;
 }
 function build(){
  const launch=document.getElementById('v7-launch'),panel=launch?.querySelector('.v7-panel');if(!panel)return;
  panel.querySelectorAll('.v7-launch-grid,.sdp-global-dashboard,.sdp-sections-hub').forEach(n=>n.remove());
  const oldIntro=panel.querySelector('p');if(oldIntro)oldIntro.textContent='اختَر القسم المطلوب. المحتوى يفتح وحده، والرجوع يعيدك إلى لوحة الأقسام.';
  hub=document.createElement('div');hub.className='sdp-light-hub';
  groups.forEach(group=>{
   const wrap=document.createElement('section');wrap.className='sdp-light-group';
   const h=document.createElement('h3');h.textContent=group.name;wrap.appendChild(h);
   const grid=document.createElement('div');grid.className='sdp-light-grid';
   group.items.forEach(item=>{
    const b=document.createElement('button');b.type='button';b.className='sdp-light-tile';
    b.innerHTML='<span class="sdp-light-mark" aria-hidden="true">'+item.mark+'</span><span class="sdp-light-copy"><strong>'+item.title+'</strong><small>'+item.sub+'</small></span><span class="sdp-light-chevron" aria-hidden="true">↗</span>';
    b.addEventListener('click',()=>{if(item.action==='admin'){if(typeof window.openPinModal==='function')window.openPinModal();else if(typeof window.openAdminLogin==='function')window.openAdminLogin();return}item.page?openPage(item.page):openSection(item.section,item.title)});grid.appendChild(b);
   });
   wrap.appendChild(grid);hub.appendChild(wrap);
  });
  panel.appendChild(hub);
  hideAll();
  // Hide private/admin management panels from the public section dashboard; existing authenticated controls remain the only entry.
  // Leave all authenticated administration panels and their original permission gates untouched.
  const heroBtn=document.querySelector('.hero-primary');if(heroBtn){heroBtn.onclick=()=>launch.scrollIntoView({behavior:'smooth',block:'start'});heroBtn.textContent='دخول إلى أقسام المدرسة ←'}
 }
 function start(){build()}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
