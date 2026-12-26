// Keep the marks at native vector resolution. Only the light behind them moves.
function bindBrandArt(){
  $$('.artwork').forEach(surface=>{
    const reset=()=>{
      surface.style.removeProperty('--lit-x');
      surface.style.removeProperty('--lit-y');
    };
    surface.addEventListener('pointermove',event=>{
      if(!canMove()||!fine.matches||event.pointerType==='touch')return;
      const bounds=surface.getBoundingClientRect();
      const dx=(event.clientX-bounds.left)/bounds.width-.5;
      const dy=(event.clientY-bounds.top)/bounds.height-.5;
      surface.style.setProperty('--lit-x',dx*44+'%');
      surface.style.setProperty('--lit-y',dy*44+'%');
    },{passive:true});
    surface.addEventListener('pointerleave',reset);
    surface.addEventListener('pointercancel',reset);
    systemMotion.addEventListener('change',reset);
  });
}

// The active underline is the only clock. Pausing it preserves the time left.
function bindBrandRotation(carousel,advance){
  let completed=null,hovered=false,touching=false;
  let visible=!('IntersectionObserver' in window);
  function sync(){
    const playing=visible && canMove() && !document.hidden && !menu.open
      && !hovered && !touching && !carousel.querySelector(':focus-visible');
    carousel.classList.toggle('is-playing',playing);
    // A pause can arrive on the last frame, before animationend is delivered.
    if(completed && !completed.matches('[aria-selected=true]'))completed=null;
    if(playing && completed){
      completed=null;
      advance();
    }
  }
  carousel.addEventListener('animationend',event=>{
    if(event.animationName!=='brand-progress')return;
    completed=event.target;
    sync();
  });
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      const entry=entries.at(-1);
      visible=entry.isIntersecting && entry.intersectionRatio>=.1;
      sync();
    },{threshold:.1});
    observer.observe(carousel);
  }
  // A touch also emits pointerenter on phones. It must not leave a sticky hover.
  for(const type of ['pointerenter','pointerleave']){
    carousel.addEventListener(type,event=>{
      if(event.pointerType==='touch')return;
      hovered=type==='pointerenter';
      sync();
    });
  }
  for(const type of ['touchstart','touchend','touchcancel']){
    carousel.addEventListener(type,event=>{
      touching=event.touches.length>0;
      sync();
    },{passive:true});
  }
  carousel.addEventListener('click',sync);
  carousel.addEventListener('focusin',sync);
  carousel.addEventListener('focusout',()=>queueMicrotask(sync));
  carousel.addEventListener('keydown',sync);
  document.addEventListener('visibilitychange',sync);
  systemMotion.addEventListener('change',sync);
  trigger.addEventListener('click',sync);
  menu.addEventListener('close',sync);
  sync();
}
