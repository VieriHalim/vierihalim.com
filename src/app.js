const cursor=$('.cursor'), preview=$('.preview'), hero=$('.hero'), dock=$('.dock');
const menu=$('#menu'), trigger=$('.menu-toggle');
const sections=$$('main > section');
const issuers=$$('.issuer');
const works=$$('.work');
const brandSwitch=$('.brand-switch');
const tabs=$$('a',brandSwitch);
const archiveAll=$('.expand');

function setupClock(){
  const clock=$('.location time');
  const format=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  function update(){clock.textContent=format.format(new Date())+' WIB';}
  update();
  setInterval(update,15000);
  document.addEventListener('visibilitychange',update);
}

// Keep the anchors for direct links and no-JS navigation. In this tab, just scroll.
let pendingSection=null;
function visitSection(section){
  if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);
  section.tabIndex=-1;
  section.focus({preventScroll:true});
  section.scrollIntoView({block:'start',behavior:canMove()?'smooth':'instant'});
}
$$('[data-nav]').forEach(link=>link.addEventListener('click',event=>{
  if(!sameTabClick(event))return;
  const section=document.getElementById(link.dataset.nav);
  if(!section)return;
  event.preventDefault();
  // The dialog restores focus and unlocks the page when its exit animation ends.
  if(menu.open)pendingSection=section;
  else visitSection(section);
}));

function showMenu(open){
  trigger.setAttribute('aria-expanded',String(open));
  if(open){
    if(menu.open)return;
    menu.showModal();
    root.classList.add('menu-open');
    // Establish the closed styles before transitioning the native dialog in.
    menu.getBoundingClientRect();
    menu.classList.add('shown');
  }else if(menu.open){
    menu.classList.remove('shown');
    const fade=canMove()&&menu.getAnimations?.().find(a=>a.transitionProperty==='opacity');
    const close=()=>{if(menu.open&&!menu.classList.contains('shown'))menu.close();};
    if(fade)fade.finished.then(close,close);
    else close();
  }
}
trigger.addEventListener('click',()=>showMenu(true));
$('.menu-close').addEventListener('click',()=>showMenu(false));
menu.addEventListener('cancel',e=>{e.preventDefault();showMenu(false);});
menu.addEventListener('close',()=>{
  menu.classList.remove('shown');
  trigger.setAttribute('aria-expanded','false');
  root.classList.remove('menu-open');
  if(pendingSection){
    visitSection(pendingSection);
    pendingSection=null;
  }
});
menu.addEventListener('click',e=>{
  if(e.target.closest('a'))showMenu(false);
  if(e.target===menu){
    const r=menu.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)showMenu(false);
  }
});
matchMedia('(min-width: 1121px)').addEventListener('change',e=>{if(e.matches&&menu.open)showMenu(false);});

let scrollFrame=0, current='', heroVisible=true;
function updateScroll(){
  scrollFrame=0;
  const section=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.42).at(-1);
  let id=section?.id||'top';
  if(scrollY+innerHeight >= root.scrollHeight-8)id='contact';
  if(id!==current){
    current=id;
    $$('[data-nav]').forEach(link=>{
      if(link.dataset.nav===id) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  heroVisible=hero.getBoundingClientRect().bottom>0;
  if(heroVisible)hero.style.setProperty('--parallax',(canMove()?Math.max(scrollY,0)*.11:0)+'px');
}
function queueScroll(){if(!scrollFrame)scrollFrame=requestAnimationFrame(updateScroll);}
addEventListener('scroll',queueScroll,{passive:true});
addEventListener('resize',queueScroll,{passive:true});

const reveal='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('seen');
      reveal.unobserve(entry.target);
    }
  });
},{rootMargin:'0px 0px 4% 0px',threshold:0}):null;
function updateMotion(){
  const on=canMove();
  root.classList.toggle('has-motion',on && !!reveal);
  root.classList.toggle('reduce-motion',!on);
  if(!on){
    finishPanels();
    clearPointer();
    $$('.motion-reveal').forEach(el=>el.classList.add('seen'));
  }
  queueScroll();
}
systemMotion.addEventListener('change',updateMotion);

// Native details stay open until the final closing frame. This keeps links and
// their layout intact, while allowing another tap to reverse the same motion.
const movingPanels=new Map(), resizing=new Map();
const isExpanded=row=>row.open&&!row.hasAttribute('data-closing');
function settlePanel(row,open){
  const motion=movingPanels.get(row);
  if(motion){
    motion.onfinish=null;
    motion.cancel();
    movingPanels.delete(row);
  }
  const body=row.lastElementChild;
  row.open=open;
  row.removeAttribute('data-closing');
  body.inert=false;
  body.classList.remove('moving');
}
function finishPanels(){
  for(const row of movingPanels.keys())settlePanel(row,isExpanded(row));
  for(const motion of resizing.values())motion.cancel();
  resizing.clear();
  queueScroll();
}
function setPanels(rows,open){
  const start=[];
  for(const row of rows){
    if(isExpanded(row)===open)continue;
    const body=row.lastElementChild;
    if(!open&&thumbTarget&&row.contains(thumbTarget))clearPreview();
    if(!canMove()||!body.animate){
      settlePanel(row,open);
      continue;
    }
    row.open=true;
    row.toggleAttribute('data-closing',!open);
    body.inert=!open;
    const motion=movingPanels.get(row);
    if(motion)motion.reverse();
    else start.push({row,body});
  }
  // Batch measurements so "Expand all" only forces one layout.
  for(const entry of start)entry.height=entry.body.getBoundingClientRect().height;
  for(const {row,body,height} of start){
    const closed={height:'0px',opacity:0};
    const full={height:height+'px',opacity:1};
    body.classList.add('moving');
    const motion=body.animate(open?[closed,full]:[full,closed],{
      duration:(open?365:310)+Math.min(125,height*.24),
      easing:'cubic-bezier(.33,0,.22,1)',fill:'both'
    });
    movingPanels.set(row,motion);
    motion.onfinish=()=>{
      settlePanel(row,isExpanded(row));
      queueScroll();
    };
  }
  toggleLabel();
  queueScroll();
}
let layoutWidth=innerWidth;
addEventListener('resize',()=>{
  if(layoutWidth!==innerWidth){layoutWidth=innerWidth;finishPanels();}
},{passive:true});
document.addEventListener('translated',finishPanels);
$$('details').forEach(row=>{
  $('summary',row).addEventListener('click',event=>{
    if(event.defaultPrevented||!canMove())return;
    event.preventDefault();
    setPanels([row],!isExpanded(row));
  });
  row.addEventListener('toggle',queueScroll);
});

function toggleLabel(){
  const all=issuers.filter(g=>!g.hidden).every(isExpanded);
  const label=$('span',archiveAll);
  label.dataset.i18n=all?'labels.collapse':'labels.expand';
  const title=words(label.dataset.i18n);
  if(label.textContent!==title)label.textContent=title;
  archiveAll.setAttribute('aria-expanded',String(all));
}
// Start from the current on-screen height, including any unfinished change.
function resizeSection(container,update,duration=390){
  if(!canMove()||!container.animate){update();return;}
  const from=container.getBoundingClientRect().height;
  resizing.get(container)?.cancel();
  resizing.delete(container);
  update();
  const to=container.getBoundingClientRect().height;
  if(Math.abs(to-from)<1)return;
  const motion=container.animate([{height:from+'px'},{height:to+'px'}],
    {duration,easing:'cubic-bezier(.33,0,.22,1)'});
  resizing.set(container,motion);
  motion.onfinish=()=>{
    if(resizing.get(container)===motion)resizing.delete(container);
    queueScroll();
  };
}
function filter(category){
  clearPreview();
  $$('[data-filter]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===category)));
  let count=0,groups=0;
  issuers.forEach(group=>{
    const rows=$$('li',group);
    const active=rows.filter(row=>{
      row.hidden=category!=='all' && category!==row.dataset.category;
      return !row.hidden;
    });
    group.hidden=!active.length;
    settlePanel(group,false);
    if(group.hidden)return;
    count+=active.length;
    groups++;
    $('.item-count',group).textContent=active.length;
  });
  $('[data-docs]').textContent=count;
  $('[data-orgs]').textContent=groups;
  toggleLabel();
  queueScroll();
}
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
  resizeSection($('.registry'),()=>filter(b.dataset.filter));
}));
archiveAll.addEventListener('click',()=>{
  const open=archiveAll.getAttribute('aria-expanded')!=='true';
  setPanels(issuers.filter(g=>!g.hidden),open);
});
issuers.forEach(g=>g.addEventListener('toggle',()=>{
  if(!g.open && thumbTarget && g.contains(thumbTarget))clearPreview();
  toggleLabel();
}));

// Keep each brand readable as a separate article when scripting is disabled.
let slide=0;
bindBrandArt();
const stage=$('.brand-stage');
// Center the whole logo + name within the strip without moving the page.
function revealBrand(animate){
  if(brandSwitch.scrollWidth<=brandSwitch.clientWidth)return;
  const strip=brandSwitch.getBoundingClientRect();
  const tab=tabs[slide].getBoundingClientRect();
  brandSwitch.scrollTo({
    left:brandSwitch.scrollLeft+tab.left-strip.left+(tab.width-strip.width)/2,
    behavior:animate&&canMove()?'smooth':'instant'
  });
}
function selectWork(i,focus=false){
  const next=(i+works.length)%works.length;
  const select=()=>{
    slide=next;
    tabs.forEach((a,j)=>{
      a.setAttribute('aria-selected',String(j===slide));
      a.tabIndex=j===slide?0:-1;
      works[j].inert=j!==slide;
      works[j].setAttribute('aria-hidden',String(j!==slide));
    });
  };
  const initial=!stage.classList.contains('tabbed');
  if(initial){
    select();
    stage.classList.add('tabbed');
  }else if(next!==slide)resizeSection(stage,select,500);
  if(focus)tabs[slide].focus({preventScroll:true});
  revealBrand(!initial);
  queueScroll();
}
brandSwitch.setAttribute('role','tablist');
// Font swaps can change the tab widths without resizing the strip.
if('ResizeObserver' in window){
  const align=new ResizeObserver(()=>revealBrand(false));
  align.observe(brandSwitch);
  tabs.forEach(tab=>align.observe(tab));
}
tabs.forEach((a,i)=>{
  a.setAttribute('role','tab');
  a.setAttribute('aria-controls',works[i].id);
  works[i].setAttribute('role','tabpanel');
  works[i].setAttribute('aria-labelledby',a.id);
  a.addEventListener('click',e=>{if(!sameTabClick(e))return;e.preventDefault();selectWork(i);});
  a.addEventListener('keydown',e=>{
    const to={ArrowLeft:slide-1,ArrowRight:slide+1,Home:0,End:works.length-1}[e.key];
    if(to!==undefined){e.preventDefault();selectWork(to,true);}
  });
});
let swipe=null;
stage.addEventListener('touchstart',e=>{
  swipe=e.touches.length===1?e.touches[0]:null;
},{passive:true});
stage.addEventListener('touchcancel',()=>{swipe=null;},{passive:true});
stage.addEventListener('touchend',e=>{
  if(!swipe)return;
  const touch=e.changedTouches[0], dx=touch.clientX-swipe.clientX, dy=touch.clientY-swipe.clientY;
  if(Math.abs(dx)>52 && Math.abs(dx)>Math.abs(dy)*1.7)selectWork(slide+(dx<0?1:-1));
  swipe=null;
},{passive:true});

// Pointer tracking sleeps when the dot and the certificate have settled.
let x=0,y=0,px=0,py=0,cx=0,cy=0,pointerFrame=0,tracking=false,thumbTarget=null,keyboardTarget=null;
const thumbImage=$('img',preview);
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
function placeThumb(tx,ty){
  const w=preview.offsetWidth,h=preview.offsetHeight;
  const left=tx+w+40>innerWidth?tx-w-28:tx+28;
  const top=ty+h+38>dock.getBoundingClientRect().top?ty-h-20:ty+20;
  preview.style.transform=`translate3d(${clamp(left,16,innerWidth-w-16)}px,${clamp(top,16,innerHeight-h-16)}px,0)`;
}
function clearPreview(){
  thumbTarget=keyboardTarget=null;
  preview.classList.remove('show');
}
function showPreview(el,keyboard=false){
  if(!el?.dataset.thumbnail){clearPreview();return;}
  if(thumbTarget===el&&Boolean(keyboardTarget)===keyboard)return;
  thumbTarget=el;
  keyboardTarget=keyboard?el:null;
  const src=el.dataset.thumbnail;
  const previous=thumbImage.getAttribute('src');
  if(previous!==src){
    preview.classList.remove('show');
    thumbImage.src=src;
    thumbImage.decode().then(()=>{
      if(thumbTarget?.dataset.thumbnail===src)preview.classList.add('show');
    }).catch(()=>{if(thumbImage.complete&&thumbImage.naturalWidth&&thumbTarget?.dataset.thumbnail===src)preview.classList.add('show');});
  }else if(thumbImage.naturalWidth)preview.classList.add('show');
  if(keyboard){
    const r=el.getBoundingClientRect();
    placeThumb(Math.min(r.right,innerWidth*.9),r.top>innerHeight/2?r.top-8:r.bottom+8);
  }else placeThumb(x,y);
}
function animatePointer(){
  pointerFrame=0;
  if(!tracking)return;
  cx+=(x-cx)*.29; cy+=(y-cy)*.29;
  cursor.style.transform=`translate3d(${cx}px,${cy}px,0)`;
  if(thumbTarget&&!keyboardTarget)placeThumb(cx,cy);
  if(Math.abs(x-cx)+Math.abs(y-cy)>.2)pointerFrame=requestAnimationFrame(animatePointer);
}
function clearPointer(){
  tracking=false;
  cursor.className='cursor';
  $('.portrait').classList.remove('touched');
  if(!keyboardTarget)clearPreview();
}
document.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||!fine.matches||menu.open)return;
  const target=e.target.closest('[data-thumbnail]');
  x=e.clientX;y=e.clientY;
  if(target)showPreview(target);
  else if(thumbTarget)clearPreview();
  if(!canMove()){
    if(target)placeThumb(x,y);
    return;
  }
  if(!tracking){cx=x;cy=y;tracking=true;}
  cursor.classList.add('present');
  cursor.classList.toggle('ring',!!e.target.closest('a,button,summary,[data-portrait]'));
  if(!pointerFrame)pointerFrame=requestAnimationFrame(animatePointer);
  if(heroVisible){
    const photo=$('.portrait');
    const over=e.target.closest('[data-portrait]');
    photo.classList.toggle('touched',!!over);
    if(over){
      const bounds=photo.getBoundingClientRect();
      px=(x-bounds.left)/bounds.width;py=(y-bounds.top)/bounds.height;
      photo.style.setProperty('--mx',px*100+'%');
      photo.style.setProperty('--my',py*100+'%');
    }
  }
  if(e.target.closest('.dock')){
    const r=dock.getBoundingClientRect();
    dock.style.setProperty('--gleam',x-r.left+'px');
  }
},{passive:true});
document.documentElement.addEventListener('pointerleave',clearPointer);
addEventListener('blur',clearPointer);
document.addEventListener('pointerdown',()=>{cursor.classList.add('pressed');clearPreview();});
addEventListener('pointerup',()=>cursor.classList.remove('pressed'));
document.addEventListener('focusin',e=>{
  const el=e.target.closest('[data-thumbnail]');
  if(el?.matches(':focus-visible')&&innerWidth>760)showPreview(el,true);
});
document.addEventListener('focusout',()=>{if(keyboardTarget)clearPreview();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')clearPreview();});
addEventListener('scroll',()=>{if(thumbTarget)clearPreview();},{passive:true});
$$('[data-magnet]').forEach(link=>{
  link.addEventListener('pointermove',e=>{
    if(!canMove()||!fine.matches)return;
    const bounds=link.getBoundingClientRect();
    link.style.translate=`${(e.clientX-bounds.x-bounds.width/2)*.26}px ${(e.clientY-bounds.y-bounds.height/2)*.26}px`;
  });
  link.addEventListener('pointerleave',()=>link.style.translate='');
});

// Follow the browser's selection on first paint, viewport changes and DPR changes.
// The layer URLs use the loaded picture candidate, never the WebP fallback by default.
const portraitImage=$('.portrait .subject');
function syncPortrait(){
  if(!portraitImage.naturalWidth)return;
  const url=portraitImage.currentSrc || portraitImage.src;
  $('.portrait').style.setProperty('--portrait-image','url('+JSON.stringify(url)+')');
}
portraitImage.addEventListener('load',syncPortrait);
if(portraitImage.complete)syncPortrait();

function settleCriticalImages(opening){
  const image=portraitImage;
  if(image.complete){
    opening.settleTask('portrait',!image.naturalWidth);
    return;
  }
  image.addEventListener('load',()=>opening.settleTask('portrait'),{once:true});
  image.addEventListener('error',()=>opening.settleTask('portrait',true),{once:true});
}
function ready(){
  root.classList.add('ready');
  try{sessionStorage.setItem('vieri-intro','seen');}catch{}
  queueScroll();
}
function launch(){
  let intro;
  try{intro=sessionStorage.getItem('vieri-intro');}catch{}
  if(intro==='restart'&&!location.hash){
    // Same-URL reloads can restore the previous position underneath the loader.
    history.scrollRestoration='manual';
    addEventListener('pageshow',()=>requestAnimationFrame(()=>{
      window.scrollTo({top:0,behavior:'instant'});
      history.scrollRestoration='auto';
    }),{once:true});
  }
  if(location.hash||!canMove()||intro==='seen'){ready();return;}
  const opening=createOpening({root,loader:$('#loader'),backdrop:$('#backdrop'),isMotion:canMove,
    onFrame(){},onComplete:ready});
  for(const [name,weight] of Object.entries({markup:30,portrait:45,fonts:25}))opening.registerTask(name, weight);
  opening.settleTask('markup');
  settleCriticalImages(opening);
  (document.fonts?.ready||Promise.resolve()).then(()=>opening.settleTask('fonts'),()=>opening.settleTask('fonts',true));
  $('#loader').addEventListener('click',opening.finish,{once:true});
}
document.addEventListener('translated',()=>{updateMotion();toggleLabel();clearPreview();});
setupClock();
bindPreferences();
function selectLinkedBrand(){
  const target=document.getElementById(location.hash.slice(1));
  const index=works.indexOf(target?.closest('.work'));
  if(index===-1&&stage.classList.contains('tabbed'))return;
  selectWork(Math.max(0,index));
}
selectLinkedBrand();
bindBrandRotation($('.brand-carousel'),()=>selectWork(slide+1));
addEventListener('hashchange',selectLinkedBrand);
$$('.motion-reveal').forEach(el=>reveal?.observe(el));
updateScroll();
launch();
