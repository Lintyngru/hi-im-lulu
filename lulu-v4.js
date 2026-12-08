const english=document.documentElement.lang==='en';
const primaryNav=document.querySelector('.nav');
if(primaryNav){
 const secondary=[...primaryNav.querySelectorAll('a')].filter(link=>/^(?:education|research|certifications|life)\.html/.test(link.getAttribute('href')||''));
 if(secondary.length){
  const more=document.createElement('details');
  more.className='nav-more';
  if(secondary.some(link=>link.hasAttribute('aria-current')))more.classList.add('has-current');
  const summary=document.createElement('summary');
  summary.textContent=english?'More':'更多';
  const menu=document.createElement('div');
  menu.className='nav-more-menu';
  secondary.forEach(link=>menu.append(link));
  more.append(summary,menu);
  primaryNav.append(more);
 }
}
const headerTop=document.querySelector('.header-top');
const headerActions=document.querySelector('.header-actions');
if(headerTop&&primaryNav&&headerActions){
 headerTop.insertBefore(primaryNav,headerActions);
}
const currentNavLink=primaryNav?.querySelector('[aria-current="page"]');
if(primaryNav&&currentNavLink&&primaryNav.scrollWidth>primaryNav.clientWidth){
 requestAnimationFrame(()=>{primaryNav.scrollLeft=currentNavLink.offsetLeft-(primaryNav.clientWidth-currentNavLink.offsetWidth)/2;});
}
const photoDialog=document.getElementById('photo-dialog');
let opener;
document.querySelectorAll('[data-photo]').forEach(button=>button.addEventListener('click',()=>{
 opener=button;
 const image=document.getElementById('large-photo');
 image.src=button.dataset.photo;image.alt=button.dataset.caption;
 document.getElementById('photo-caption').textContent=button.dataset.caption;
 photoDialog.showModal();document.body.style.overflow='hidden';
}));
document.querySelector('.dialog-close')?.addEventListener('click',()=>photoDialog.close());
photoDialog?.addEventListener('close',()=>{document.body.style.overflow='';opener?.focus({preventScroll:true});});
photoDialog?.addEventListener('click',event=>{if(event.target===photoDialog){const r=photoDialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)photoDialog.close();}});
document.getElementById('copy-email')?.addEventListener('click',async()=>{
 const status=document.getElementById('copy-status');
 try{await navigator.clipboard.writeText('lint96409@gmail.com');status.textContent=english?'Copied! I look forward to your message :)':'複製好了！期待收到你的訊息 :)';}
 catch{status.textContent=english?'You can copy it manually: lint96409@gmail.com':'也可以手動複製：lint96409@gmail.com';}
});

const researchTabs=[...document.querySelectorAll('[data-research-tab]')];
if(researchTabs.length){
 const researchPanels=[...document.querySelectorAll('.research-tab-panel')];
 const activateResearchTab=(tab,updateHash=false)=>{
  researchTabs.forEach(item=>{
   const active=item===tab;
   item.setAttribute('aria-selected',String(active));
   item.tabIndex=active?0:-1;
  });
  researchPanels.forEach(panel=>panel.hidden=panel.id!==tab.dataset.researchTab);
  if(updateHash)history.replaceState(null,'','#'+tab.dataset.researchTab);
 };
 researchTabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>activateResearchTab(tab,true));
  tab.addEventListener('keydown',event=>{
   let next=index;
   if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(index+1)%researchTabs.length;
   else if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(index-1+researchTabs.length)%researchTabs.length;
   else if(event.key==='Home')next=0;
   else if(event.key==='End')next=researchTabs.length-1;
   else return;
   event.preventDefault();researchTabs[next].focus();activateResearchTab(researchTabs[next],true);
  });
 });
 const requested=researchTabs.find(tab=>'#'+tab.dataset.researchTab===location.hash);
 activateResearchTab(requested||researchTabs[0]);
}

const academicTabs=[...document.querySelectorAll('[data-academic-tab]')];
if(academicTabs.length){
 const academicPanels=[...document.querySelectorAll('.academic-tab-panel')];
 const activateAcademicTab=tab=>{
  academicTabs.forEach(item=>{
   const active=item===tab;
   item.setAttribute('aria-selected',String(active));
   item.tabIndex=active?0:-1;
  });
  academicPanels.forEach(panel=>panel.hidden=panel.id!==tab.dataset.academicTab);
 };
 academicTabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>activateAcademicTab(tab));
  tab.addEventListener('keydown',event=>{
   let next=index;
   if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(index+1)%academicTabs.length;
   else if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(index-1+academicTabs.length)%academicTabs.length;
   else if(event.key==='Home')next=0;
   else if(event.key==='End')next=academicTabs.length-1;
   else return;
   event.preventDefault();academicTabs[next].focus();activateAcademicTab(academicTabs[next]);
  });
 });
 activateAcademicTab(academicTabs.find(tab=>tab.getAttribute('aria-selected')==='true')||academicTabs[0]);
}

const competitionTimeline=document.querySelector('[data-competition-list]');
const competitionEras=[...document.querySelectorAll('[data-competition-era]')];
if(competitionTimeline&&competitionEras.length){
 const [latest,...archiveEras]=competitionEras;
 competitionEras.forEach(era=>{era.hidden=false;era.removeAttribute('role');era.removeAttribute('aria-labelledby');});
 latest.classList.add('is-latest');
 const archiveEvents=archiveEras.flatMap(era=>[...era.querySelectorAll('.timeline-event')]);
 // These indexes follow the source archive order. Keep every earlier entry in exactly one topic.
 const topics=[
  {id:'ai',indices:[4,6,8,9],zh:['AI 與快速原型','從學習、租屋到互動體驗，把想法做成能展示的服務。'],en:['AI & rapid prototypes','From learning to housing and interactive experiences, making ideas testable.']},
  {id:'access',indices:[0,1,2,5,7,10],zh:['無障礙與公共服務','讓技術靠近真實使用情境，也讓更多人的需求被看見。'],en:['Accessibility & public service','Bringing technology closer to real use and making more needs visible.']},
  {id:'business',indices:[11,12,13,14],zh:['品牌與商業提案','從消費者洞察出發，設計品牌、保險與服務接觸點。'],en:['Brand & business','Turning consumer insight into brand, insurance and service touchpoints.']},
  {id:'explore',indices:[3],zh:['探索與挑戰','保留一次沒有獲獎，卻推動我重新釐清問題的經驗。'],en:['Exploration','A competition without an award that still sharpened how I frame a problem.']}
 ];
 if(archiveEvents.length===15){
  const archive=document.createElement('section');
  archive.className='competition-topic-archive';
  const heading=document.createElement('div');
  heading.className='topic-archive-heading';
  heading.innerHTML=english?'<p class="eyebrow">EXPLORE BY THEME</p><h3>Choose a kind of problem.</h3><p>Each record keeps its date and result. The theme shows what I was trying to build.</p>':'<p class="eyebrow">EXPLORE BY THEME</p><h3>從感興趣的主題開始。</h3><p>每筆紀錄仍保留日期與結果；分類先呈現作品要解的問題。</p>';
  const tablist=document.createElement('div');
  tablist.className='competition-topic-tabs';
  tablist.setAttribute('role','tablist');
  tablist.setAttribute('aria-label',english?'Competition themes':'競賽作品主題');
  archive.append(heading,tablist);
  const tabs=[];
  const panels=[];
  topics.forEach((topic,index)=>{
   const [title,description]=topic[english?'en':'zh'];
   const tab=document.createElement('button');
   tab.type='button';
   tab.id=`topic-tab-${topic.id}`;
   tab.className='competition-topic-tab';
   tab.setAttribute('role','tab');
   tab.setAttribute('aria-controls',`topic-panel-${topic.id}`);
   tab.innerHTML=`<span>${title}</span><small>${topic.indices.length} ${english?'projects':'項紀錄'}</small>`;
   const panel=document.createElement('section');
   panel.id=`topic-panel-${topic.id}`;
   panel.className='timeline-era competition-topic-panel';
   panel.setAttribute('role','tabpanel');
   panel.setAttribute('aria-labelledby',tab.id);
   panel.tabIndex=0;
   panel.hidden=index!==0;
   const panelHeader=document.createElement('header');
   panelHeader.innerHTML=`<span>${english?'SELECTED WORK':'精選作品'}</span><h3>${title}</h3><p>${description}</p>`;
   const events=document.createElement('div');
   events.className='timeline-events';
   topic.indices.forEach(eventIndex=>events.append(archiveEvents[eventIndex]));
   panel.append(panelHeader,events);
   tablist.append(tab);
   archive.append(panel);
   tabs.push(tab);
   panels.push(panel);
  });
  const activate=(index,focus=false)=>{
   tabs.forEach((tab,tabIndex)=>{
    const selected=tabIndex===index;
    tab.setAttribute('aria-selected',String(selected));
    tab.tabIndex=selected?0:-1;
    panels[tabIndex].hidden=!selected;
   });
   if(focus)tabs[index].focus();
  };
  tabs.forEach((tab,index)=>{
   tab.addEventListener('click',()=>activate(index));
   tab.addEventListener('keydown',event=>{
    let next=index;
    if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(index+1)%tabs.length;
    else if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(index-1+tabs.length)%tabs.length;
    else if(event.key==='Home')next=0;
    else if(event.key==='End')next=tabs.length-1;
    else return;
    event.preventDefault();activate(next,true);
   });
  });
  activate(0);
  archiveEras.forEach(era=>era.remove());
  competitionTimeline.append(archive);
  competitionTimeline.classList.add('is-tabbed','is-topic-archive');
 }
}

// 2026.11 — subtle, accessible page motion
const progress=document.createElement('div');
progress.className='scroll-progress';
progress.setAttribute('aria-hidden','true');
document.body.append(progress);
const updateProgress=()=>{
 const max=document.documentElement.scrollHeight-innerHeight;
 progress.style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%';
};
addEventListener('scroll',updateProgress,{passive:true});updateProgress();

if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const revealItems=[...document.querySelectorAll('main > section, main > div, main > article, main > aside, .project-card, .bento, .latest-card, .ongoing-card')];
 revealItems.forEach((item,index)=>{item.classList.add('reveal-ready');item.style.transitionDelay=Math.min(index%4*.06,.18)+'s';});
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
 }),{threshold:.08,rootMargin:'0px 0px -5%'});
 revealItems.forEach(item=>observer.observe(item));
}

document.querySelectorAll('.project-archive-grid').forEach(grid=>{
 const drawer=document.createElement('details');
 drawer.className='archive-drawer';
 const summary=document.createElement('summary');
 summary.textContent=english?'View the complete project archive':'展開全部競賽作品';
 grid.before(drawer);drawer.append(summary,grid);
});

document.addEventListener('click',event=>{
 document.querySelectorAll('.nav-more[open]').forEach(menu=>{
  if(!menu.contains(event.target))menu.removeAttribute('open');
 });
});
