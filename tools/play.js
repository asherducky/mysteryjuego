// Plays the real game very fast, with no screen.
//   node tools/play.js table [style] [n]          win rates and rounds for every Sequence and pathway
//   node tools/play.js play <name> <command> ...  one game kept in tools/saves/<name>.json; several commands per call, each in quotes
// Commands: new [pathway wish] | look | page <tab> | click <n> | js <code> | fight <place> [times] [careless|sensible|sharp] | train [minutes] | wait <minutes> | status | places
const fs=require('fs'),path=require('path');const {boot,ROOT}=require('./engine.js'),bot=require('./bot.js'),{fight,LEARN}=bot;
const [,,mode,...rest]=process.argv,med=a=>{a=a.slice().sort((x,y)=>x-y);return a.length?a[a.length>>1]:0;},pct=x=>Math.round(x*100)+'%',pad=(s,n)=>String(s).padEnd(n);
const TURN=5; // seconds a real player spends on one turn, foes' answers included

async function table(style='sensible',n=16){
 const g=boot(),{ev}=g;ev('newSlot(3);finishCreator()');const PK=ev('PK.slice()');
 const only=process.env.SEQ?process.env.SEQ.split(',').map(Number):[10,9,8,7,6,5];
 // ordinary foes, elites excluded: anything that lives in a place of that Sequence and is not a boss
 const pool=s=>ev(`[...new Set(Object.values(REGIONS).flatMap(R=>R.locs.filter(l=>l.pool&&l.dz===${s}).flatMap(l=>l.pool)))].filter(id=>MOBS[id]&&MOBS[id].seq===${s}&&!MOBS[id].boss)`);
 const bosses=s=>ev(`[...new Set(Object.values(REGIONS).flatMap(R=>R.locs.filter(l=>l.boss).flatMap(l=>l.boss)))].filter(id=>MOBS[id]&&MOBS[id].seq===${s}&&MOBS[id].boss)`);
 const party=(p,s,size,dig)=>ev(`(()=>{const a=${JSON.stringify([p,...(size>1?['giant','sun','red'].filter(x=>x!==p).slice(0,size-1):[])])};G.party=[me()];G.act=null;me().path=null;me().seq=0;me().dig=0;me().slots=[];me().slotPos=null;me().pas=[];for(const k in STATS)me().st[k]=k==='spi'?0:3;
   for(let i=1;i<a.length;i++){const m=JSON.parse(JSON.stringify(me()));m.id='t'+i;m.name='T'+i;m.ally=1;G.party.push(m);}G.act=null;
   if(${s}<10)G.party.forEach((m,i)=>{dbgSeq(m,a[i],${s});m.dig=${dig};const c=capsOf(m);for(const k in STATS)m.st[k]=c[k]*.92;m.slots=[];m.slotPos=null;const ks=knownSkills(m).slice().reverse();m.slots=ks.slice(0,nSlots(m));});
   else G.party.forEach(m=>{const c=capsOf(m);for(const k in STATS)m.st[k]=c[k]*${dig?.95:.6};});
   const gear={10:['cane',${dig}?'jerkin':'wool'],9:['swordcane','vest'],8:['sabre','divesuit'],7:['sabre','bramblecoat'],6:['greatsword','gargoylehide'],5:['greatsword','titanplate']}[${s}];G.party.forEach(m=>{m.weapon=gear[0];m.body=gear[1];m.acc=${s}<9?'pendant':null;});G.region='tingen';return G.party.map(m=>derived(m).hp+'/'+derived(m).mind);})()`);
 const run=async(ids,s)=>{g.box.BOT.ids=ids;ev(`startFight({id:'t',n:'t',d:'',boss:BOT.ids,scene:'street',dz:${s},bty:1})`);const r=await fight(g,style);return r;};
 const rows=[];
 for(const s of only){const P=pool(s),BS=bosses(s),up=pool(s-1).length?pool(s-1):null,paths=s===10?['fool']:PK;const res={};
  for(const p of paths){const R=res[p]={f:[],e:[],b:[],u:[]};
   for(let i=0;i<n;i++){const size=s>=9?1:2;
    R.hpF=party(p,s,size,0)[0];const cnt=s>=9?1:2;R.f.push(await run(Array.from({length:cnt},()=>P[Math.random()*P.length|0]),s));
    R.hpE=party(p,s,size,100)[0];R.e.push(await run(Array.from({length:cnt},()=>P[Math.random()*P.length|0]),s));
    if(up&&i%2===0){party(p,s,size,60);R.u.push(await run(Array.from({length:cnt},()=>up[Math.random()*up.length|0]),s));}
    if(BS.length){party(p,s,3,60);R.b.push(await run([BS[i%BS.length]],s));}}}
  const all=k=>paths.flatMap(p=>res[p][k]),w=a=>a.length?pct(a.filter(x=>x.win).length/a.length):'-',r=a=>a.length?med(a.map(x=>x.rounds)):'-',bad=paths.flatMap(p=>[...res[p].f,...res[p].e,...res[p].b,...res[p].u]).filter(x=>x.crash||x.stuck||x.long);
  console.log(`Seq ${s===10?'-':s}  HP/Mind fresh ${res[paths[0]].hpF} full ${res[paths[0]].hpE} | ordinary fresh ${w(all('f'))} in ${r(all('f'))} rounds, digested ${w(all('e'))} in ${r(all('e'))} | one Sequence up ${w(all('u'))} | boss (party of 3) ${w(all('b'))} in ${r(all('b'))}${bad.length?` | ${bad.length} odd: ${[...new Set(bad.map(x=>x.crash||(x.stuck?'stuck':'over 40 rounds')))].slice(0,3).join('; ')}`:''}`);
  if(paths.length>1){const v=paths.map(p=>[p,[...res[p].f,...res[p].e,...res[p].u]]).map(([p,a])=>[p,a.filter(x=>x.win).length/a.length,med(a.map(x=>x.rounds))]).sort((a,b)=>b[1]-a[1]);console.log('       '+v.map(([p,x,q])=>`${p} ${pct(x)}·${q}r`).join('  '));}}
 process.exit();}

// every weapon in the same hands: no pathway skills, only the basic attack and the special. Share of an ordinary foe's life taken per turn.
async function weapons(n=24){const g=boot(),{ev}=g;ev('newSlot(3);finishCreator()');const W=ev("Object.keys(ITEMS).filter(i=>ITEMS[i].slot==='weapon')");
 const seqs=(process.env.SEQ||'10,8,6,5').split(',').map(Number),who=(process.env.WHO||'giant,hermit').split(','),out=[];
 for(const w of W){const row={w,r:ev(`ITEMS['${w}'].r||0`),c:[]};for(const s of seqs)for(const p of s===10?['x']:who){let d=0,t=0,win=0,at=0,au=0,odd='';for(const k in LEARN)delete LEARN[k];
   for(let i=0;i<n;i++){ev(`(()=>{const m=me();G.party=[m];G.act=null;m.path=null;m.seq=0;m.wm={'${w}':50};m.art=null;m.acc=null;m.pas=[];if(${s}<10){dbgSeq(m,'${p}',${s});m.dig=60;}m.slots=[];m.slotPos=null;m.wm={'${w}':50};m.weapon='${w}';m.body='wool';const c=capsOf(m);for(const k in STATS)m.st[k]=c[k]*.92;G.region='tingen';BOT.P=Object.keys(MOBS).filter(k=>MOBS[k].seq===${s}&&!MOBS[k].boss&&!MOBS[k].raw&&!MOBS[k].raid);const cnt=${i%2?1:2};startFight({id:'t',n:'t',d:'',boss:Array.from({length:cnt},()=>rand(BOT.P)),scene:'street',dz:${s},bty:1});})()`);
    const r=await fight(g,'sensible');d+=r.dealt;t+=r.turns;win+=r.win?1:0;if(r.crash)odd=r.crash;}
   const L=Object.entries(LEARN),x=id=>{const e=L.find(([k])=>k.endsWith(':'+id));return e?Math.round(e[1].v*100):0;},sp=L.find(([k])=>/:sp_/.test(k));row.c.push([Math.round(d/t*100),x('atk'),sp?Math.round(sp[1].v*100):0,Math.round(win/n*100),odd]);}out.push(row);}
 console.log('weapon'.padEnd(14)+seqs.flatMap(s=>s===10?['mundane']:who.map(p=>p+s)).map(x=>x.padEnd(20)).join('')+'  (per turn % · basic/special · wins)');
 out.sort((a,b)=>b.c.reduce((x,c)=>x+c[0],0)-a.c.reduce((x,c)=>x+c[0],0));for(const o of out)console.log((o.w+' r'+o.r).padEnd(14)+o.c.map(c=>`${c[0]} · ${c[1]}/${c[2]} · ${c[3]}%${c[4]?'!':''}`.padEnd(20)).join(''));process.exit();}
async function play(name,cmds){
 const dir=path.join(__dirname,'saves'),file=path.join(dir,name.replace(/\W/g,'')+'.json');fs.mkdirSync(dir,{recursive:true});
 const g=boot(),{ev,until,clock,els,box}=g;let S={t:clock.t,play:0,wins:0,loss:0,links:[],marks:[],log:{}};
 const have=fs.existsSync(file);if(have){S=JSON.parse(fs.readFileSync(file,'utf8'));clock.t=S.t;Object.assign(LEARN,S.learn||{});ev(`SLOT=3;G=${JSON.stringify(S.G)};VEN=${JSON.stringify(S.VEN||null)};CON=${JSON.stringify(S.CON||null)};TM=${JSON.stringify(S.TM||'me')};page(${JSON.stringify(S.TAB||'explore')})`);}
 else if(cmds[0]!=='new'&&!/^new /.test(cmds[0]||'')){console.log('No such game yet. Start with: new');process.exit(1);}
 box.BOT.toasts.length=0;let mark='';
 const sec=s=>{clock.t+=s*1000;S.play+=s;};
 const flushT=async()=>{await until(()=>!clock.q.some(x=>x.t<=clock.t+5000),300);const t=box.BOT.toasts.splice(0);if(t.length)console.log(t.map(x=>'  * '+x).slice(-12).join('\n'));};
 const milestone=()=>{const m=ev("G.party.filter(m=>!m.merc).map(m=>m.name.split(' ')[0]+(m.path?' '+m.path+' '+m.seq:' mundane')).join(', ')");if(m!==S.mark){S.mark=m;S.marks.push(`${(S.play/60).toFixed(0)} min, ${S.wins} wins ${S.loss} losses: ${m}`);console.log('  == '+S.marks[S.marks.length-1]);}};
 const show=()=>{let h=String(els.page&&els.page.innerHTML||'');S.links=[];
  h=h.replace(/<canvas[\s\S]*?<\/canvas>/g,'').replace(/<(button|span|div|i|b)\b([^>]*?)onclick="([^"]*)"([^>]*)>/g,(m,t,a,c,b)=>{const dis=/\bdisabled\b|class="[^"]*\bdis\b/.test(a+b);const tip=/data-tip="([^"]*)"/.exec(a+b);if(!dis)S.links.push(c.replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"').replace(/&amp;/g,'&'));return ` [${dis?'x':S.links.length}] ${tip?'('+tip[1].replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/<[^>]+>/g,' ').replace(/&[^;]+;/g,"'").slice(0,140)+') ':''}`;})
   .replace(/<(option)[^>]*>[\s\S]*?<\/option>/g,'').replace(/<\/(p|div|h\d|button|li|tr)>|<br\s*\/?>/g,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n');
  console.log(h.trim().slice(0,7000));};
 const status=()=>console.log(ev(`(()=>{const f=n=>Math.round(n*10)/10;return 'Region '+G.region+' · money '+cash(G.money).replace(/<[^>]+>/g,'')+' · wins '+G.wins+'\\n'+G.party.map(m=>{const d=derived(m),s=statsOf(m),c=capsOf(m);return '  '+m.id+' '+m.name+' · '+seqLabel(m)+' · HP '+d.hp+' Mind '+d.mind+' Spirit '+d.sp+(m.merc?' · contract '+m.left:' · digestion '+Math.floor(m.dig)+'% · stats/cap '+Object.keys(STATS).map(k=>k+' '+f(s[k])+'/'+c[k]).join(' ')+' · wears '+[m.weapon,m.body,m.acc,m.art].filter(Boolean).join(','));}).join('\\n')
   +'\\nMaterials: '+Object.entries(G.mats).filter(e=>e[1]>0).map(e=>MATS[e[0]].n+' x'+e[1]).join(', ')+'\\nBag: '+G.items.map(i=>ITEMS[i].n).join(', ')+'\\nFormulas: '+Object.keys(G.formulas).join(' ')+' · Potions: '+(G.pots||[]).map(p=>p.f).join(' ');})()`)+`\nPlayed about ${(S.play/60).toFixed(0)} min · ${S.wins} wins, ${S.loss} losses`);
 for(const c of cmds){const [w,...a]=c.trim().split(/\s+/),arg=a.join(' ');console.log('> '+c);
  try{
   if(w==='new'){Object.assign(S,{play:0,wins:0,loss:0,marks:[],mark:'',links:[]});ev('newSlot(3);finishCreator()');}
   else if(w==='look')show();
   else if(w==='page'){ev(`page(${JSON.stringify(arg)})`);sec(3);await flushT();show();}
   else if(w==='click'){const l=S.links[+arg-1];if(!l){console.log('  no such link; look first');continue;}
    if(/startFight/.test(l)){console.log('  use: fight '+(/startFight\('([^']+)'/.exec(l)||[])[1]);continue;}
    ev(`(function(event){${l}}).call(document.createElement('div'),{stopPropagation(){},preventDefault(){},target:document.createElement('div'),currentTarget:document.createElement('div')})`);sec(2);await flushT();if(ev('!!(B&&!B.over)')){const r=await fight(g,'sensible');S[r.win?'wins':'loss']++;sec(r.turns*TURN);console.log(`  fight: ${r.res} in ${r.rounds} rounds`);await flushT();}show();}
   else if(w==='js'){const r=ev(arg);if(r!==undefined)console.log('  '+(typeof r==='string'?r:JSON.stringify(r)||'').slice(0,3000));sec(2);await flushT();}
   else if(w==='places')console.log(ev(`REGIONS[G.region].locs.map(l=>{const s=locState(l);return '  '+l.id+' · '+l.n+' · danger '+(l.dz===10?'mundane':'Seq '+l.dz)+(l.boss?' · BOSS':'')+' · '+s;}).join('\\n')+'\\n  Regions: '+Object.keys(REGIONS).join(' ')`));
   else if(w==='fight'){const [loc,n,sty]=a,N=+n||1;let W=0,L=0,R=0;for(let i=0;i<N;i++){const s=ev(`(()=>{const l=REGIONS[G.region].locs.find(l=>l.id===${JSON.stringify(loc)});return !l?'none':locState(l);})()`);if(s!=='open'){console.log('  that place is '+s);break;}
     ev(`startFight(${JSON.stringify(loc)})`);if(i===0||N<4)console.log('  foes: '+ev("Object.values(B.E).map(e=>e.n+' (Seq '+(e.seq===10?'-':e.seq)+', '+e.max+' HP)').join(', ')"));
     const r=await fight(g,sty||(n&&isNaN(n)?n:'sensible'));r.win?W++:L++;S[r.win?'wins':'loss']++;R+=r.rounds;sec(r.turns*TURN+6);if(r.crash||r.stuck)console.log('  PROBLEM: '+(r.crash||'stuck')+' '+(r.last||''));milestone();}
    console.log(`  ${W} won, ${L} lost, ${(R/Math.max(1,W+L)).toFixed(1)} rounds each`);await flushT();}
   else if(w==='wait'){clock.t+=(+arg||1)*60000;S.play+=(+arg||1)*60;await flushT();}
   else if(w==='train'&&!ev('hasPass()'))console.log('  no pass for this hall yet: js passAsk() takes the errand, then turnIn(HALLS[G.region].q)');
   else if(w==='train'){const end=S.play+(+arg||2)*60;let k=0;while(S.play<end){const d=ev(`(()=>{let n=0;for(const m of G.party.filter(m=>!m.merc))for(const t of MENTORS[G.region]||[]){const c=capsOf(m);if(!(c[t.stat]>0)||m.st[t.stat]>=c[t.stat]-.01||(t.req&&!t.req())||(t.cost>0&&!can(t.cost))||cdLeft(t.id+':'+m.id))continue;TM=m.id;train(t.id);n++;}return n;})()`);k+=d;sec(d?d*2:0);const left=ev(`(()=>{let b=1e9;for(const m of G.party.filter(m=>!m.merc))for(const t of MENTORS[G.region]||[]){const c=capsOf(m);if(!(c[t.stat]>0)||m.st[t.stat]>=c[t.stat]-.01||(t.req&&!t.req())||(t.cost>0&&!can(t.cost)))continue;b=Math.min(b,cdLeft(t.id+':'+m.id));}return b;})()`);if(left>1e8){console.log('  nothing left to train here (capped, locked or no money)');break;}sec(left/1000+.1);}
    box.BOT.toasts.length=0;console.log(`  ${k} sessions`);}
   else if(w==='status')status();
   else console.log('  unknown command');
  }catch(e){console.log('  ERROR '+e.message);}
  milestone();}
 S.t=clock.t;S.G=JSON.parse(ev('JSON.stringify(G)'));for(const v of ['TAB','VEN','CON','TM'])S[v]=ev(v);S.learn=LEARN;fs.writeFileSync(file,JSON.stringify(S));process.exit();}

if(mode==='table')table(rest[0],+rest[1]||16);else if(mode==='weapons')weapons(+rest[0]||24);else if(mode==='play')play(rest[0]||'game',rest.slice(1));else console.log(fs.readFileSync(__filename,'utf8').split('\n').slice(0,5).join('\n'));
