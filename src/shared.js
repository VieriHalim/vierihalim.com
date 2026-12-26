const root = document.documentElement;
const $ = (q,p=document) => p.querySelector(q);
const $$ = (q,p=document) => Array.from(p.querySelectorAll(q));
const preferences = {
  get(key){try{return localStorage.getItem('vieri-'+key);}catch{return null;}},
  set(key,v){try{localStorage.setItem('vieri-'+key,v);}catch{}}
};
const systemMotion=matchMedia('(prefers-reduced-motion: reduce)');
const fine=matchMedia('(hover:hover) and (pointer:fine)');
const saved=preferences.get('language');
let language=['en','zh','id'].includes(saved)?saved:'en';
const canMove=()=>!systemMotion.matches;
const words=key=>{
  const [group,...path]=key.split('.');
  return path.reduce((v,k)=>v?.[k], CONTENT[group]?.[language]);
};
function syncTheme(){
  const dark=root.dataset.theme==='dark';
  $('meta[name="theme-color"]').content=dark?'#090909':'#ffffff';
  $('.theme').setAttribute('aria-label',words(dark?'ui.light':'ui.dark'));
}
function localize(code){
  language=code;
  root.lang=code==='zh'?'zh-CN':code;
  $$('[data-i18n]').forEach(el=>{el.textContent=words(el.dataset.i18n);});
  $$('[data-label]').forEach(el=>el.setAttribute('aria-label',words(el.dataset.label)));
  $$('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===code)));
  syncTheme();
  document.dispatchEvent(new Event('translated'));
}
function bindTheme(){
  // Keep the latest requested mode even if a second tap lands mid-blend.
  let requested=root.dataset.theme, active=null;
  function renderTheme(){
    if(active||root.dataset.theme===requested)return;
    const apply=()=>{
      root.dataset.theme=requested;
      syncTheme();
    };
    if(!canMove()||!document.startViewTransition){apply();return;}
    try{
      active=document.startViewTransition(apply);
    }catch{
      apply();
      return;
    }
    const release=()=>{
      active=null;
      if(root.dataset.theme!==requested)renderTheme();
    };
    active.finished.then(release,()=>{apply();release();});
  }
  root.classList.toggle('theme-fallback',!document.startViewTransition);
  root.classList.toggle('reduce-motion',!canMove());
  $('.theme').addEventListener('click',()=>{
    requested=requested==='dark'?'light':'dark';
    preferences.set('theme',requested);
    renderTheme();
  });
  systemMotion.addEventListener('change',()=>{
    root.classList.toggle('reduce-motion',!canMove());
    if(!canMove())active?.skipTransition();
  });
}
const sameTabClick=e=>!e.defaultPrevented&&e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey;
function bindHomeLinks(){
  $$('a[data-home]').forEach(link=>link.addEventListener('click',event=>{
    if(!sameTabClick(event))return;
    // Let the root link navigate normally, including from certificate pages.
    try{sessionStorage.setItem('vieri-intro','restart');}catch{}
    if(location.pathname==='/'&&!location.hash&&!location.search){
      event.preventDefault();
      history.scrollRestoration='manual';
      location.reload();
    }
  }));
}
function bindPreferences(){
  bindHomeLinks();
  bindTheme();
  $$('[data-lang]').forEach(button=>button.addEventListener('click',()=>{
    const code=button.dataset.lang;
    if(code===language)return;
    const marker=$$('main > section').filter(s=>s.getBoundingClientRect().top<innerHeight*.42).at(-1);
    const old=marker?.getBoundingClientRect().top;
    preferences.set('language',code);
    localize(code);
    if(marker && marker.id!=='top')window.scrollBy({top:marker.getBoundingClientRect().top-old,behavior:'instant'});
    if(canMove())$('main').animate([{opacity:.3},{opacity:1}],{duration:320,easing:'ease-out'});
  }));
  localize(language);
}
