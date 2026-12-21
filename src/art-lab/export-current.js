// Reads every creature and person the game can draw out of index.html and saves them as plain pixels in current.json.
// Run through `python src/build_lab.py --refresh`. The game itself is never changed.
const fs=require('fs'),vm=require('vm'),path=require('path'),root=path.join(__dirname,'..','..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const code=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
// a stand-in page: any property exists, any call works, nothing is drawn
const stub=()=>{const f=function(){};return new Proxy(f,{get:(o,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:k==='length'?0:k==='then'?undefined:k in o&&k!=='name'?o[k]:(o[k]=stub()),set:(o,k,v)=>{o[k]=v;return true;},apply:()=>stub(),construct:()=>stub()});};
const store={getItem:()=>null,setItem(){},removeItem(){}};
const box={console,Math,Date,JSON,document:stub(),localStorage:store,setTimeout:()=>0,setInterval:()=>0,clearTimeout(){},clearInterval(){},requestAnimationFrame:()=>0,performance:{now:()=>0},addEventListener(){},removeEventListener(){},devicePixelRatio:1,innerWidth:1200,innerHeight:900,location:{href:'',search:'',hash:''},navigator:{},alert(){},Image:stub(),Audio:stub(),getComputedStyle:()=>stub(),matchMedia:()=>({matches:false,addEventListener(){}}),OUTBOX:{}};
box.window=box;box.self=box;box.globalThis=box;
const tail=`
;(()=>{const CELL=3;
 gridCanvas=g=>({g});for(const k in SPR)delete SPR[k];
 // people, hounds and swarms are drawn with rect(): record those calls on a 3px grid
 const shoot=u=>{const m=new Map();const keep=rect;
  rect=(x,y,w,h,c)=>{if(/^rgba/.test(c))return;for(let j=Math.round(y/CELL);j<Math.round((y+h)/CELL);j++)for(let i=Math.round(x/CELL);i<Math.round((x+w)/CELL);i++)m.set(i+','+j,c);};
  try{u.hound&&!u.model?hound(u,false):u.model==='swarm'?drawSwarm(u,false,pose(u)):person(u,false);}finally{rect=keep;}
  return m;};
 const toRows=ms=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const m of ms)for(const k of m.keys()){const [i,j]=k.split(',').map(Number);x0=Math.min(x0,i);x1=Math.max(x1,i);y0=Math.min(y0,j);y1=Math.max(y1,j);}
  return ms.map(m=>Array.from({length:y1-y0+1},(_,j)=>Array.from({length:x1-x0+1},(_,i)=>m.get((i+x0)+','+(j+y0))||null)));};
 const one=(look,extra)=>{const u={x:300,y:450,key:'lab',...look,...extra};
  if(u.model&&u.model!=='swarm')return {cell:6,lift:sprite(u,0).d.lift||0,left:1,frames:[0,1].map(f=>sprite(u,f).n.g)};
  u.flip=1;const at=v=>{t=v;return shoot(u);};return {cell:3,lift:0,left:1,frames:toRows([at(.2),at(1.6)])};};
 const fails=[],list=[];
 const add=(id,n,cat,seq,look)=>{try{const o=one(look,{});if(!o.frames[0]||!o.frames[0].length)throw Error('empty');list.push({id,n,cat,seq,kind:look.model||(look.hound?'hound':'person'),...o});}catch(e){fails.push(id+': '+e.message);}};
 for(const k in MOBS){const m=MOBS[k];if(m&&m.look)add(k,m.n||k,m.boss?'boss':'mob',m.seq,m.look);}
 for(const k in MOBS)if(k==='gatekeeper'&&typeof GATEATK!=='undefined'){const e=list.find(v=>v.id===k);if(e)e.attack=gGrid(GATEATK,true);}
 OUTBOX.list=list;OUTBOX.fails=fails;})();`;
vm.runInNewContext(code+tail,box,{filename:'game'});
const ch=i=>String.fromCharCode(0x100+i);
const out=box.OUTBOX.list.map(s=>{const pal=[],ix=new Map(),enc=g=>g.map(r=>Array.from(r,c=>{if(!c)return '.';if(!ix.has(c)){ix.set(c,pal.length);pal.push(c);}return ch(ix.get(c));}).join('').replace(/\.+$/,''));
 const o={id:s.id,n:s.n,cat:s.cat,seq:s.seq,kind:s.kind,cell:s.cell,lift:s.lift,w:Math.max(...s.frames.map(f=>f[0].length)),h:s.frames[0].length,frames:s.frames.map(enc)};if(s.attack)o.attack=enc(s.attack);o.pal=pal;return o;});
fs.writeFileSync(path.join(__dirname,'current.json'),JSON.stringify(out));
console.log('exported',out.length,'sprites; failed',box.OUTBOX.fails.length,box.OUTBOX.fails.slice(0,8).join(' | '));
