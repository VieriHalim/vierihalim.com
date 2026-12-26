import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

// Drive the CSS completion signal independently from hover and focus events.
export async function verifyRotation(css){
  const source=await readFile(new URL('./art.js',import.meta.url),'utf8');
  assert.match(css,/transform-origin:left;animation:brand-progress 5s linear paused both/);
  assert.match(css,/\.is-playing[^{}]+::after\{animation-play-state:running\}/);
  assert.match(css,/@keyframes brand-progress\{from\{transform:scaleX\(0\)\}to\{transform:scaleX\(1\)\}\}/);
  const document=new EventTarget(),systemMotion=new EventTarget();
  const menu=new EventTarget(),trigger=new EventTarget();
  let visible,focus=false,reduced=false,advances=0,playing=false,active=0;
  const listeners={};
  const carousel={
    classList:{toggle(name,value){assert.equal(name,'is-playing');playing=value;}},
    querySelector:selector=>selector===':focus-visible'&&focus,
    addEventListener(name,fn){listeners[name]=fn;}
  };
  const tabs=Array.from({length:5},(_,i)=>({
    matches:selector=>selector==='[aria-selected=true]' && i===active
  }));
  const finish=(tab=active,animationName='brand-progress')=>listeners.animationend({target:tabs[tab],animationName});
  class IntersectionObserver {
    constructor(fn){visible=ratio=>fn([{isIntersecting:ratio>0,intersectionRatio:ratio}]);}
    observe(target){assert.equal(target,carousel);}
  }
  const bind=runInNewContext(source+'\nbindBrandRotation',{
    window:{IntersectionObserver},IntersectionObserver,document,systemMotion,menu,trigger,queueMicrotask,
    canMove:()=>!reduced
  });
  const fire=(target,name)=>target.dispatchEvent(new Event(name));
  const hover=on=>listeners[on?'pointerenter':'pointerleave']({pointerType:'mouse'});
  bind(carousel,()=>{advances++;active=(active+1)%tabs.length;});
  assert.equal(playing,false);
  visible(.8);
  assert.equal(playing,true);
  finish(0,'other-animation');
  finish(2);
  assert.equal(advances,0);
  for(let i=0;i<5;i++)finish();
  assert.equal(advances,5);
  assert.equal(active,0);
  hover(true);
  assert.equal(playing,false);
  hover(false);
  assert.equal(playing,true);
  assert.equal(advances,5);
  // A queued finish can arrive just after a pause or a manual tab change.
  hover(true);finish();
  assert.equal(advances,5);
  hover(false);
  assert.equal(advances,6);
  hover(true);finish();active=3;listeners.click();hover(false);
  assert.equal(advances,6);
  assert.equal(active,3);
  listeners.pointerenter({pointerType:'touch'});
  listeners.touchstart({touches:[{}]});
  assert.equal(playing,false);
  listeners.touchend({touches:[]});
  assert.equal(playing,true);
  listeners.touchstart({touches:[{}]});
  listeners.touchcancel({touches:[]});
  assert.equal(playing,true);
  focus=true;listeners.focusin();assert.equal(playing,false);
  focus=false;listeners.focusout();await Promise.resolve();assert.equal(playing,true);
  document.hidden=true;fire(document,'visibilitychange');assert.equal(playing,false);
  document.hidden=false;fire(document,'visibilitychange');assert.equal(playing,true);
  reduced=true;fire(systemMotion,'change');assert.equal(playing,false);
  reduced=false;fire(systemMotion,'change');assert.equal(playing,true);
  menu.open=true;fire(trigger,'click');assert.equal(playing,false);
  menu.open=false;fire(menu,'close');assert.equal(playing,true);
  visible(0);assert.equal(playing,false);
  visible(1);assert.equal(playing,true);
  finish();assert.equal(advances,7);
  console.log('Passed 5s progress, synchronized rotation, pause and resume, manual changes, touch, keyboard, hidden page and reduced motion.');
}
