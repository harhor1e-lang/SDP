/* New school-wide welcome + section dashboard. No data/auth/storage logic touched. */
(function(){
 const publicSections=[
 ['إعلانات الكادر التدريسي','أخبار وأنشطة الكادر','sd-teacher-advertisements','المدرسة'],
 ['الإدارة المدرسية','المدير والمعاونون','sd-school-leadership','المدرسة'],
 ['المختبرات العلمية','حاسوب · فيزياء · كيمياء · أحياء','labs-section','التعلم'],
 ['تبليغات الإدارة','الإعلانات الرسمية','notices-section','المدرسة'],
 ['الإرشاد التربوي','التوجيهات والإرشادات','guidance-public-section','المدرسة'],
 ['بنك الأسئلة والوزاريات','مراجعة حسب المرحلة','question-bank-section','التعلم'],
 ['المكتبة الرقمية','كتب · ملازم · ملخصات','library-section','التعلم'],
 ['التقارير السنوية','تقارير المدرسة','annual-report-public','المدرسة'],
 ['المعلمون','الكادر التعليمي','teachers-section','المدرسة'],
 ['معلومات المدرسة','التعريف والهوية','school-info-section','المدرسة']
 ];
 function makeIntro(){
  if(document.querySelector('.sdp-global-intro'))return;
  const intro=document.createElement('div');intro.className='sdp-global-intro';intro.setAttribute('role','dialog');intro.setAttribute('aria-label','مقدمة إعدادية صلاح الدين');
  intro.innerHTML='<div class="sdp-intro-grid" aria-hidden="true"></div><div class="sdp-intro-card"><div class="sdp-intro-orbit" aria-hidden="true"></div><img class="sdp-intro-logo" src="./assets/salah-al-din-emblem.svg" alt="شعار إعدادية صلاح الدين للبنين"><p class="sdp-intro-school">وزارة التربية · بغداد الرصافة الأولى · الشعب</p><h1 class="sdp-intro-title">إعدادية صلاح الدين<br>للبنين</h1><p class="sdp-intro-sub">بوابتك إلى العلم، المعرفة، وخدمات المدرسة<br>بهوية عراقية ورؤية مستقبلية ٢٢٢٢</p><button class="sdp-intro-enter" type="button">دخول إلى فضاء المدرسة ←</button><button class="sdp-intro-skip" type="button">تجاوز المقدمة</button></div>';
  const close=()=>{intro.classList.add('is-leaving');setTimeout(()=>intro.remove(),700)};
  intro.querySelector('.sdp-intro-enter').addEventListener('click',close);intro.querySelector('.sdp-intro-skip').addEventListener('click',close);
  document.body.appendChild(intro);
 }
 function openPublic(id,title){
  const section=document.getElementById(id);if(!section)return;
  document.querySelectorAll('.sdp-public-section.sdp-public-open').forEach(s=>s.classList.remove('sdp-public-open'));
  section.classList.add('sdp-public-open');
  if(!section.querySelector(':scope>.sdp-section-back')){const b=document.createElement('button');b.className='sdp-section-back';b.type='button';b.textContent='← رجوع إلى أقسام المدرسة';b.addEventListener('click',()=>{section.classList.remove('sdp-public-open');document.getElementById('v7-launch')?.scrollIntoView({behavior:'smooth',block:'start'})});section.prepend(b)}
  section.scrollIntoView({behavior:'smooth',block:'start'});
 }
 function redesignDashboard(){
  document.body.classList.remove('sdp-button-sections');
  const launch=document.getElementById('v7-launch');if(!launch)return;
  const panel=launch.querySelector('.v7-panel');if(!panel)return;
  panel.querySelector('.sdp-sections-hub')?.remove();
  let grid=panel.querySelector('.v7-launch-grid');
  if(!grid){grid=document.createElement('div');grid.className='v7-launch-grid';panel.appendChild(grid)}
  if(!grid.children.length){
   const actions=[
    ['🎓','بوابة الطالب','الرابع · الخامس · السادس','students'],
    ['🗓️','جدول الدروس الأسبوعي','جداول المراحل','timetable'],
    ['🧮','الحاسبة الطلابية','أدوات الحساب','calculator'],
    ['🖨️','مركز التقارير والطباعة','تقارير وملفات PDF','reports'],
    ['✉️','مراسلة الإدارة بسرية','تواصل باحترام وخصوصية','contact'],
    ['📢','تبليغات الإدارة','إعلانات المدرسة','admin'],
    ['🧭','الإرشاد التربوي','إرشادات الطلبة','guidance']
   ];
   actions.forEach(([icon,title,sub,id])=>{const b=document.createElement('button');b.type='button';b.className='sdp-dashboard-tile';b.innerHTML='<span>'+icon+'</span><strong>'+title+'</strong><small>'+sub+'</small>';b.addEventListener('click',()=>{if(id==='admin'||id==='guidance'){if(typeof window.openPublicNoticeTab==='function')window.openPublicNoticeTab(id);else openPublic(id==='admin'?'notices-section':'guidance-public-section',title)}else if(typeof window.v7Open==='function')window.v7Open(id)});grid.appendChild(b)});
  }
  grid.querySelectorAll('button').forEach(btn=>{btn.classList.add('sdp-dashboard-tile')});
  const group=document.createElement('div');group.className='sdp-global-dashboard';
  const sectionsWrap=document.createElement('div');sectionsWrap.className='sdp-global-section-grid';
  publicSections.forEach(([title,sub,id,groupName])=>{
    const btn=document.createElement('button');btn.type='button';btn.className='sdp-global-section-tile';
    btn.innerHTML='<span class="sdp-global-tile-kicker">'+groupName+'</span><strong>'+title+'</strong><small>'+sub+'</small><span class="sdp-global-tile-arrow">↗</span>';
    btn.addEventListener('click',()=>openPublic(id,title));sectionsWrap.appendChild(btn);
  });
  const heading=document.createElement('h3');heading.className='sdp-global-section-heading';heading.textContent='أقسام المدرسة ومحتواها';
  group.append(heading,sectionsWrap);panel.appendChild(group);
  const heroButton=document.querySelector('.hero-primary');if(heroButton){heroButton.onclick=()=>launch.scrollIntoView({behavior:'smooth',block:'start'});heroButton.innerHTML='افتح بوابة المدرسة <span>←</span>'}
  document.querySelectorAll('section[id]').forEach(s=>{
   if(publicSections.some(x=>x[2]===s.id)){s.classList.add('sdp-public-section');s.classList.remove('sdp-public-open')}
  });
 }
 function init(){makeIntro();redesignDashboard();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
