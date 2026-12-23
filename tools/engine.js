// Runs the real game (index.html) with no screen and a skipping clock. Used by play.js.
const fs=require('fs'),vm=require('vm'),path=require('path');
const ROOT=path.join(__dirname,'..');
function boot(){
 const html=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
 const code=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
 // a stand-in page: any property exists, any call works, nothing is drawn; elements asked for by id are remembered
 const stub=()=>{const f=function(){};return new Proxy(f,{get:(o,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:k==='length'?0:k==='then'?undefined:k in o&&k!=='name'?o[k]:(o[k]=stub()),set:(o,k,v)=>{o[k]=v;return true;},apply:()=>stub(),construct:()=>stub()});};
 const els={},doc=stub();doc.getElementById=id=>els[id]||(els[id]=stub());doc.querySelectorAll=()=>[];
 const clock={t:1.8e12,q:[],n:0,t0:1.8e12};
 class VDate extends Date{constructor(...a){if(a.length)super(...a);else super(clock.t);}static now(){return clock.t;}}
 const mem={};
 const box={console,Math,JSON,Date:VDate,document:doc,localStorage:{getItem:k=>k in mem?mem[k]:null,setItem(k,v){mem[k]=String(v);},removeItem(k){delete mem[k];}},
  setTimeout:(f,ms=0)=>{const i=++clock.n;clock.q.push({t:clock.t+Math.max(0,+ms||0),f,i});return i;},clearTimeout:i=>{clock.q=clock.q.filter(x=>x.i!==i);},setInterval:()=>0,clearInterval(){},
  requestAnimationFrame:()=>0,performance:{now:()=>clock.t-clock.t0},addEventListener(){},removeEventListener(){},devicePixelRatio:1,innerWidth:1200,innerHeight:900,location:{href:'',search:'',hash:''},navigator:{},alert(){},Image:stub(),Audio:stub(),
  getComputedStyle:()=>stub(),IntersectionObserver:class{observe(){}unobserve(){}},matchMedia:()=>({matches:false,addEventListener(){}}),BOT:{toasts:[],errs:0}};
 box.window=box;box.self=box;box.globalThis=box;vm.createContext(box);
 vm.runInContext(code+`;
 ;(()=>{ // no drawing, no animation: hits land at once
  const flush=()=>{for(const k in U){const u=U[k];if(!u||!u._dmgQ)continue;const q=u._dmgQ;u._dmgQ=null;for(const v of q)if(v)applyHit(k,v);}};
  toast=m=>{BOT.toasts.push(String(m).replace(/<br>/g,' ').replace(/<[^>]+>/g,''));if(BOT.toasts.length>200)BOT.toasts.shift();};
  iconURL=()=>'';render=()=>{};artErr=()=>{};drawDebug=()=>{};drawRoom=()=>{};drawPreview=()=>{};
  playVfx=()=>({ms:30,impact:[1]});playFoe=()=>({ms:30,at:()=>1});melee=()=>{};curse=()=>{};weaponFx=async()=>{flush();};
  const ea=enemyAct;enemyAct=async function(k){const r=await ea(k);flush();return r;};
  const ba=basicAttack;basicAttack=async function(...a){const r=await ba.apply(this,a);flush();return r;};
  const cm=customMove;customMove=async function(...a){const r=await cm.apply(this,a);flush();return r;};
  const nr=newRound;newRound=function(){FX2.length=0;if(typeof parts!=='undefined'&&parts.length)parts.length=0;if(B)B.nums.length=0;return nr.apply(this,arguments);};
 })();`,box);
 const ev=s=>vm.runInContext(s,box);
 const tick=()=>new Promise(r=>setImmediate(r));
 // run the game forward until test() is true, jumping from timer to timer
 async function until(test,max=6000){for(let i=0;i<max;i++){await tick();if(test())return true;if(!clock.q.length){await tick();return test();}
   let b=0;for(let j=1;j<clock.q.length;j++)if(clock.q[j].t<clock.q[b].t)b=j;const x=clock.q.splice(b,1)[0];clock.t=Math.max(clock.t,x.t);try{x.f();}catch(e){box.BOT.errs++;box.BOT.last=e.message;}}return false;}
 return {box,ev,until,clock,els,mem};}
module.exports={boot,ROOT};
