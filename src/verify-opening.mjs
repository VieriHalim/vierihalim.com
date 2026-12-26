import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {runInNewContext} from "node:vm";

const source=await readFile(new URL("opening.js",import.meta.url),"utf8");
const plan={dom:10,styles:10,application:15,heroMedia:30,visualPreparation:10,layout:10,stableFrame:10,final:5};

function session({motion=true,brokenVisual=false}={}) {
  let clock=0,serial=0,completed=0;
  const frames=new Map(),timers=new Map(),events=new Map(),samples=[];
  const listen={addEventListener:(type,fn)=>events.set(type,fn),removeEventListener:type=>events.delete(type)};
  const root={dataset:{},style:{setProperty(){}},classList:{add(){},remove(){}}};
  const loader={hidden:true,setAttribute(key,value){if(key==="aria-valuenow")this.progress=value;}};
  const backdrop={hidden:true},content=[{inert:false},{inert:true}];
  const document={...listen,hidden:false,querySelectorAll:()=>content};
  const create=runInNewContext(source+"\ncreateOpening",{
    document,window:listen,performance:{now:()=>clock},
    requestAnimationFrame:fn=>{frames.set(++serial,fn);return serial;},
    cancelAnimationFrame:id=>frames.delete(id),
    setTimeout:(fn,delay)=>{timers.set(++serial,{fn,at:clock+delay});return serial;},
    clearTimeout:id=>timers.delete(id),
    setInterval:(fn,delay)=>{timers.set(++serial,{fn,at:clock+delay,repeat:delay});return serial;},
    clearInterval:id=>timers.delete(id)
  });
  const intro=create({root,loader,backdrop,isMotion:()=>motion,
    onFrame:(progress,passage)=>{samples.push({clock,progress,passage,value:loader.progress});if(brokenVisual)throw Error("Lost visual context");},
    onComplete:()=>completed++
  });
  Object.entries(plan).forEach(([name,weight])=>intro.registerTask(name,weight));
  function advance(ms,{raf=true}={}) {
    clock+=ms;
    for(const [id,timer] of [...timers])if(timer.at<=clock){timers.delete(id);timer.fn();if(timer.repeat&&intro.active)timers.set(id,{...timer,at:clock+timer.repeat});}
    if(raf){const pending=[...frames.values()];frames.clear();for(const fn of pending)fn(clock);}
  }
  function run(max=800){for(let i=0;i<max&&intro.active;i++)advance(1000/60);}
  function ready(failedTask){for(const name of Object.keys(plan))intro.settleTask(name,name===failedTask);}
  return {intro,root,loader,backdrop,content,events,samples,advance,run,ready,get clock(){return clock;},get completed(){return completed;}};
}

const cached=session();cached.ready();cached.run();
assert.equal(cached.samples[0].value,"0");
assert.equal(cached.loader.hidden,true);
const values=cached.samples.map(s=>Number(s.value));
assert(values.every((v,i)=>i===0||(v>=values[i-1]&&v-values[i-1]<=2)),"Counter remains visually continuous at 60 Hz");
assert(new Set(values).size>=90,"Cached readiness still presents most individual values");
assert.equal(values.at(-1),100);
assert(Number(cached.root.dataset.openingDurationMs)<2200,"Cached assets are not artificially delayed");

const slow=session();
for(const name of ["dom","styles","application","visualPreparation","layout"])slow.intro.settleTask(name);
for(let i=0;i<90;i++)slow.advance(1000/60);
assert.equal(slow.intro.active,true);
assert(Number(slow.samples.at(-1).value)<100,"Measured incomplete work cannot display 100");
const held=Number(slow.samples.at(-1).value);
assert(held>=50&&held<=60,"Counter settles near the weighted readiness target");
for(const name of ["heroMedia","stableFrame","final"])slow.intro.settleTask(name);
slow.run();
assert.equal(slow.completed,1);
assert(Number(slow.root.dataset.openingDurationMs)>Number(cached.root.dataset.openingDurationMs),"Slow readiness naturally keeps the opening visible");

const failedMedia=session();failedMedia.ready("heroMedia");failedMedia.run();
assert.equal(failedMedia.completed,1);assert.equal(failedMedia.root.dataset.assetFallback,"true");

const stalled=session();stalled.run();
assert.equal(stalled.completed,1);assert.equal(stalled.root.dataset.initializationFallback,"true");
const noFrames=session();noFrames.advance(9000,{raf:false});assert.equal(noFrames.completed,1);assert.equal(noFrames.loader.hidden,true);
const broken=session({brokenVisual:true});broken.ready();broken.run();assert.equal(broken.completed,1);assert.equal(broken.root.dataset.openingVisualFallback,"true");
const reduced=session({motion:false});reduced.ready();reduced.run();assert.equal(reduced.loader.hidden,true);assert.equal(reduced.samples[0].value,"0");assert.equal(reduced.samples.at(-1).value,"100");
const keyboard=session();keyboard.events.get("keydown")({key:"Tab"});assert.equal(keyboard.completed,1);assert.equal(keyboard.loader.hidden,true);
const navigation=session();navigation.ready();navigation.run();navigation.intro.refresh();navigation.intro.finish();assert.equal(navigation.completed,1,"Completed openings cannot replay");

const app=await readFile(new URL("app.js",import.meta.url),"utf8");
const css=await readFile(new URL("style.css",import.meta.url),"utf8");
assert(app.includes("opening.registerTask(name, weight)"));
assert(app.includes("settleCriticalImages"));
assert(app.includes("image.addEventListener('load'"));
assert(app.includes("image.addEventListener('error'"));
const shared=await readFile(new URL("shared.js",import.meta.url),"utf8");
assert(shared.includes("document.startViewTransition"));
assert(app.includes("IntersectionObserver"));
assert(css.includes(".has-motion .motion-reveal"));
assert(css.includes(".reduce-motion .motion-reveal"));
assert(!css.includes(".reduce-motion .loading-screen{display:none"));
console.log(JSON.stringify({
  result:"PASS",
  cachedDurationMs:cached.root.dataset.openingDurationMs,
  slowDurationMs:slow.root.dataset.openingDurationMs,
  distinctProgressValues:new Set(values).size,
  checks:["weighted real readiness","cached load","slow critical media","failed media fallback","emergency timeout","smooth interpolation","keyboard bypass","no replay","reduced motion","scroll reveal architecture"]
},null,2));
