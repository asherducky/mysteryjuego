// ======================= PIXEL VFX: everything snaps to the PX grid; fading breaks pixels up instead of blending =======================
const pxs=v=>Math.round(v/PX)*PX;
function R(x,y,c,w=1,h){X.fillStyle=c;X.fillRect(pxs(x),pxs(y),PX*w,PX*(h==null?w:h));}
const keep=(i,k)=>((i*37+13)%17)/17>=k*.95;
function pxLine(x0,y0,x1,y1,c,k=0,w=1){const n=Math.max(1,Math.round(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))/PX));for(let i=0;i<=n;i++)if(keep(i,k))R(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c,w);}
function pxRing(x,y,r,sq,c,k=0){const n=Math.max(8,Math.round(6.283*r/PX));for(let i=0;i<n;i++)if(keep(i,k)){const a=i/n*6.283;R(x+Math.cos(a)*r,y+Math.sin(a)*r*sq,c);}}
function impactFire(x,y){fx2({k:'shock',x,y,col:'#ff9030',r0:10,r1:90,life:24,w:6});flash=.4;flashCol='255,140,60';shakeT=Math.max(shakeT,10);
 for(let i=0;i<22;i++)fx2({k:'ember',x,y,vx:(Math.random()-.5)*9,vy:(Math.random()-.5)*9-2,life:26+Math.random()*12,col:Math.random()<.5?'#ff5020':'#ffb040'});}
function drawFX2(){for(const p of FX2){p.f++;if(p.delay&&p.f<p.delay)continue;const k=Math.min(1,p.f/p.life);X.save();
 try{switch(p.k){
  case 'shock':{const r=p.r0+(p.r1-p.r0)*(1-Math.pow(1-k,3)),sq=p.flat?.25:1;pxRing(p.x,p.y,r,sq,p.col,k);if(p.w>4&&k<.5)pxRing(p.x,p.y,Math.max(PX,r-PX),sq,'#ffffff',k*2);break;}
  case 'line':{const d=p.d0+p.len*k;pxLine(p.x+Math.cos(p.a)*d,p.y+Math.sin(p.a)*d,p.x+Math.cos(p.a)*(d+p.len*.4),p.y+Math.sin(p.a)*(d+p.len*.4),p.col,k);break;}
  case 'debris':{p.x+=p.vx;p.y+=p.vy;p.vy+=.45;if(p.y>GY+90){p.y=GY+90;p.vy*=-.3;p.vx*=.7;}if(keep(p.f,k))R(p.x,p.y,p.col);break;}
  case 'ember':{p.x+=p.vx||0;p.y+=p.vy;if(keep(p.f+(p.x|0),k))R(p.x,p.y,k<.35?'#fff0a0':p.col);break;}
  case 'aura':{const u=p.u;if(!u)break;for(let i=0;i<10;i++){const ox=Math.sin(t*9+i*1.7)*30,hh=40+((t*200+i*37)%90);if(keep(i+p.f,k*.7)){R(u.x+ox,u.y-hh-60,i%2?p.col:'#ffffff');R(u.x+ox,u.y-hh-60+PX,p.col);}}break;}
  case 'crack':{for(let i=0;i<5;i++){let x=p.x,y=p.y;for(let j=0;j<4;j++){const nx=x+(i-2)*18+Math.sin(i*7+j)*10,ny=y+4+j*2;pxLine(x,y,nx,ny,'#0a0806',k);x=nx;y=ny;}}break;}
  case 'card':{const at_=q=>[p.x0+(p.x1-p.x0)*q,p.y0+(p.y1-p.y0)*q-Math.sin(q*Math.PI)*60];const [x,y]=at_(k),side=(p.f>>1)%2,w=side?3:2,h=side?2:3;
   for(let i=1;i<4;i++){const q=Math.max(0,k-i*.07),[tx,ty]=at_(q);if(keep(i,i/4))R(tx,ty,'#e8e2d4');}
   X.fillStyle=OUT;X.fillRect(pxs(x)-3,pxs(y)-3,w*PX+6,h*PX+6);R(x,y,'#f4efe4',w,h);R(x+(w>2?PX:0),y+(h>2?PX:0),'#c02030');break;}
  case 'slash':{const r=p.big?60:40,sw=(1-k)*2.4;for(let a=0;a<sw;a+=.12){const aa=(p.a||0)-1.2+a;R(p.x+Math.cos(aa)*r,p.y+Math.sin(aa)*r,p.col);if(p.big||a%.36<.12)R(p.x+Math.cos(aa)*(r-PX),p.y+Math.sin(aa)*(r-PX),'#ffffff');}break;}
  case 'flip':{const u=p.u;for(let i=1;i<4;i++){const ox=u.x-20-i*14,oy=u.y-150+Math.sin(k*Math.PI)*-40;for(let yy=0;yy<140;yy+=PX)for(let xx=0;xx<30;xx+=PX)if(((xx+yy)/PX+i)%2===0&&keep(i+yy,k))R(ox+xx,oy+yy,'#e8e2d4');}break;}
  case 'trap':{const c=1-Math.min(1,k*2.5),gap=Math.round(c*3)*PX;for(let i=0;i<7;i++){const x=p.x-21+i*PX;R(x,p.y-2*PX-gap,'#a08060');R(x,p.y+gap,'#a08060');if(i%2){R(x,p.y-PX-gap,'#d8d0c0');R(x,p.y-gap+(-PX),'#d8d0c0');}}R(p.x-27,p.y-PX,'#5a4030',1,2);R(p.x+21,p.y-PX,'#5a4030',1,2);break;}
  case 'cross':{const r=40-k*14;pxRing(p.x,p.y,r,1,p.col,k*k);pxLine(p.x-r-12,p.y,p.x-r+10,p.y,p.col,k*k);pxLine(p.x+r-10,p.y,p.x+r+12,p.y,p.col,k*k);pxLine(p.x,p.y-r-12,p.x,p.y-r+10,p.col,k*k);pxLine(p.x,p.y+r-10,p.x,p.y+r+12,p.col,k*k);break;}
  case 'text':{p.y+=p.vy||0;X.globalAlpha=1-k;X.fillStyle=p.col;X.font=`bold ${p.size||20}px monospace`;X.textAlign='center';X.fillStyle='#000';X.fillText(p.t,p.x+2,p.y+2);X.fillStyle=p.col;X.fillText(p.t,p.x,p.y);break;}
  case 'note':{const x=p.x0+(p.x1-p.x0)*k+Math.sin(k*12)*14,y=p.y0+(p.y1-p.y0)*k-Math.sin(k*Math.PI)*50;if(!keep(p.f,k))break;R(x,y,'#b0c0ff',2,1);R(x+PX,y-3*PX,'#b0c0ff',1,3);R(x+2*PX,y-3*PX,'#b0c0ff');break;}
  case 'door':{const w=pxs(60*Math.min(1,k*3)),o=Math.max(0,(k-.35)/.65),x0=pxs(p.x-w/2),y0=pxs(p.y-168);if(k>.85&&!keep(p.f,(k-.85)*6))break;
   X.fillStyle='#9ad0f0';X.fillRect(x0-PX,y0-PX,w+2*PX,PX);X.fillRect(x0-PX,y0,PX,168);X.fillRect(x0+w,y0,PX,168);X.fillStyle='#e8f6ff';X.fillRect(x0,y0,w,168);
   X.fillStyle='#1a2a3a';const hw=pxs(w/2*(1-o));X.fillRect(x0,y0,hw,168);X.fillRect(x0+w-hw,y0,hw,168);break;}
  case 'bolt':{if(!p.pts){p.pts=[];for(let i=0;i<=7;i++){const q=i/7;p.pts.push([p.x0+(p.x1-p.x0)*q+(i&&i<7?(Math.random()-.5)*36:0),p.y0+(p.y1-p.y0)*q+(i&&i<7?(Math.random()-.5)*36:0)]);}}
   for(let i=0;i<7;i++){const [a,b]=p.pts[i],[c,d]=p.pts[i+1];pxLine(a,b-PX,c,d-PX,'#6080ff',k);pxLine(a,b,c,d,'#f4f8ff',k);}break;}
  case 'burst':{for(let i=0;i<12;i++){const a=i*Math.PI/6+k,L=40+k*240;pxLine(p.x+Math.cos(a)*30,p.y+Math.sin(a)*30,p.x+Math.cos(a)*L,p.y+Math.sin(a)*L,'#fffff0',k);}if(k<.5)R(p.x-PX,p.y-PX,'#ffffff',3);break;}
  case 'stars':{for(let i=0;i<3;i++){const a=t*4+i*2.1,x=p.x+Math.cos(a)*24,y=p.y+Math.sin(a)*8;if(keep(i+p.f,k)){R(x,y,'#fff0a0');R(x-PX,y,'#c9a24a');R(x+PX,y,'#c9a24a');R(x,y-PX,'#c9a24a');R(x,y+PX,'#c9a24a');}}break;}
  case 'coin':{const x=p.x0+(p.x1-p.x0)*k,y=p.y0+(p.y1-p.y0)*k-Math.sin(k*Math.PI)*80;R(x,y,'#e0c060');break;}
  case 'fade':{p.u.fadeA=k<.5?1-k*2:(k-.5)*2;break;}
  case 'chain':{const e=k<.55?k/.55:k<.75?1:Math.max(0,1-(k-.75)/.25),hx=p.x0+(p.x1-p.x0)*e,hy=p.y0+(p.y1-p.y0)*e-Math.sin(e*Math.PI)*30,n=Math.max(1,Math.round(Math.hypot(hx-p.x0,hy-p.y0)/PX));
   for(let i=0;i<=n;i++){const q=i/n,x=p.x0+(hx-p.x0)*q,y=p.y0+(hy-p.y0)*q+Math.sin(q*Math.PI)*-8;R(x,y,i%2?'#5a3a2a':'#9a6a4a');}R(hx-PX,hy-PX,'#7a4a2a',2);R(hx,hy,'#b08060');break;}
  case 'noose':{const drop=Math.min(1,k*2.2),yb=p.y*drop;pxLine(p.x,0,p.x,yb,'#8a6a3a');pxLine(p.x+PX,0,p.x+PX,yb,'#5a4020');
   if(k>.45){const r=Math.max(PX*2,30*(1-(k-.45)*1.4));pxRing(p.x,p.y+18,r,.45,'#a08050',k>.9?(k-.9)*10:0);R(p.x-PX,p.y,'#6a4a2a',3,2);}break;}
  case 'fire':{const x=p.x0+(p.x1-p.x0)*k,y=p.y0+(p.y1-p.y0)*k-Math.sin(k*Math.PI)*50;
   for(let i=0;i<8;i++){const a=i/8*6.283+t*8;R(x+Math.cos(a)*PX*1.5,y+Math.sin(a)*PX*1.5,i%2?'#c03020':'#ff7020');}R(x-PX,y-PX,'#ffb040',2);R(x,y,'#fff0a0');
   if(p.f%2===0)FX2.push({k:'ember',f:0,x,y,vx:(Math.random()-.5)*2,vy:-1-Math.random()*1.5,life:16,col:'#ff6020'});break;}
 default:fx3(p,k);
 }}catch(e){artErr(e);p.f=p.life+999;}finally{X.restore();}}
 for(let i=FX2.length-1;i>=0;i--)if(FX2[i].f>=FX2[i].life+(FX2[i].delay||0)){if(FX2[i].k==='fade'&&FX2[i].u)FX2[i].u.fadeA=1;FX2.splice(i,1);}}

async function perform(a,tg){
 const k=B.actor,p=B.P[k];B.busy=true;p.sp-=a.sp;render();const src=U[k],dst=U[tg];
 if(a.id==='atk'){p.used.atk=1;await basicAttack(ITEMS[a.w],src,dst,k,tg);if(B&&p.hp>0&&p.sp<p.msp){const g=Math.min(p.msp-p.sp,Math.max(1,Math.round(p.msp*ATKSP)));p.sp+=g;num(k,'+'+g+' Spirit',EL.spirit);}}
 else{
  if(a.id!=='guard'&&a.id!=='patch'&&!a.art)p.used.skill=(p.used.skill||0)+1;actEv(p.m,'skill:'+a.id);
  if(a.selfHp){const c=Math.max(1,Math.round(p.max*a.selfHp/100));p.hp=Math.max(0,p.hp-c);num(k,'-'+c,EL.phys,'artifact');if(p.hp<=0){U[k].dying=1;num(k,'Torn apart','#ff3060');}}
  if(a.selfMind){const c=Math.max(1,Math.round(p.mmax*a.selfMind/100));p.mind=Math.max(1,p.mind-c);num(k,'-'+c,EL.mind,'artifact');}
  if(a.partyMind)for(const q of aliveP()){const Q=B.P[q];Q.mind=Math.max(1,Q.mind-Math.max(1,Math.round(Q.mmax*a.partyMind/100)));}
  const tgs=a.tg==='foes'?aliveE():a.tg==='party'?aliveP():[tg];
  const cr=a.custom?await customMove(a,k,tg,src,dst,tgs):null;if(cr==='end')return;
  if(cr==='done'){}else if(a.special==='trap'){const E=B.E[tg],d=E.seq-p.seq,ch=d>0?1:d===0?.5:.25;E.fx.trap=calc(10,'phys','trap',tg,k,'phy').v;E.trapCh=ch;
   await wait(playVfx('trap',src,dst,a,tgs).ms);num(tg,ch<1?`Trap set (${Math.round(ch*100)}%)`:'Trap set','#d8b070');}
  else{
   const hits=a.hit?tgs.map(t=>mkHits(a.hit,t,k)):null;const v=playVfx(a.vfx,src,dst,a,tgs);
   if(hits&&v.q){queue(tgs[0],hits[0]);}
   else if(hits){const times=v.impact||[v.ms*.6];
    tgs.forEach((t,i)=>hits[i].forEach((hv,j)=>at(times[Math.min(j,times.length-1)]+i*60,()=>{if(B&&!B.over)applyHit(t,hv);})));}
   await wait(v.ms);
   tgs.forEach((t,i)=>{if(hits&&v.q&&i>0)hits[i].forEach(hv=>applyHit(t,hv));
    const S=ST(t);if(!S||S.gone||S.hp<=0)return;if(hits&&hits[i]&&hits[i].every(hv=>hv.txt))return;
    for(const st of [a.st,a.also].filter(Boolean)){if(st.ch&&Math.random()>st.ch){num(t,'Resisted','#9a96a4');continue;}S.fx[st.k]=Math.max(S.fx[st.k]||0,st.k==='ward'?Math.round(st.v*fixOf(B.P[k])):st.v);num(t,st.lab||STATUS[st.k].n,STATUS[st.k].c);if(st.k==='panic'&&isFoe(t))fxZzz(U[t]);}
    if(a.heal){{const hp_=Math.round((a.heal.hp||0)*fixOf(B.P[k])),mn_=Math.round((a.heal.mind||0)*fixOf(B.P[k]));if(hp_){S.hp=Math.min(S.max,S.hp+hp_);num(t,'+'+hp_,EL.heal,'HP');}if(mn_){S.mind=Math.min(S.mmax,S.mind+mn_);num(t,'+'+mn_,EL.mind,'Mind');}}}});
   if(a.money&&hits&&hits[0].some(x=>x.h)){const g=Math.round((1+Math.random()*3)*12)/12;B.loot.money+=g;num(k,'+'+cashT(g),'#e0c870');}
  }
 }
 render();B.busy=false;if(checkEnd())return;nextTurn();
}
async function enemyAct(k){
 const e=B.E[k],mv=e.q.shift();e.q.push(rand(e.moves));const M=MOVES[mv];const src=U[k];
 if(e.fx.frenzy&&await frenzyAct(k))return;
 if(e.fx.trap){const d=e.fx.trap,ch=e.trapCh||1;delete e.fx.trap;
  if(Math.random()<ch){shakeT=8;fx2({k:'beartrap',x:src.x,y:src.y-PX,life:40,snap:0});for(let i=0;i<16;i++)P({kind:'mote',x:src.x,y:src.y-20,vx:(Math.random()-.5)*5,vy:-2-Math.random()*3,g:.15,life:35,col:'#c8a070'});
   applyHit(k,{h:d,el:'phys',sub:'trap'});num(k,'Trapped!','#d8b070');G.party.forEach(m=>actEv(m,'trapped'));await wait(900);return;}
  num(k,'Sees through the trap','#9a96a4');await wait(600);}
 if(M.self){e.fx.ward=(e.fx.ward||0)+Math.max(1,Math.round(e.max*(e.boss?.05:.14)));P({kind:'ring',x:src.x,y:src.y,life:30,col:'#c4ecff'});num(k,'Ward','#c4ecff');await wait(700);return;}
 const taunter=aliveP().find(x=>B.P[x].fx.taunt);
 const targets=M.all?aliveP():[taunter||(typeof pickTarget==='function'?pickTarget():rand(aliveP()))];if(!targets[0])return;
 const vals=targets.map(tk=>{const tp=B.P[tk];if(tp.fx.sense&&!M.all&&!M.pierce){delete tp.fx.sense;actEv(tp.m,'dodge');return {txt:'Dodged!'};}
  const hc=(weather==='fog'?75:90)-(e.fx.blind?30:0)-(e.fx.unlucky?25:0)-tp.spd*.6;if(!roll(Math.max(35,hc))){actEv(tp.m,'dodge');return {txt:'Miss'};}const c=calc(e.atk*M.m,M.el,'',tk,k);
  if(M.el==='mind')return {m:c.v,sub:c.sub};const o={h:c.v,el:'phys',sub:c.sub};if(M.mind)o.m=Math.round(e.atk*M.mind);return o;});
 if(mv==='smash'){const d=U[targets[0]];fxAura(src,'#ff3020',700);await wait(500);lungeTo(src,d,44,70);await wait(330);impact(hd(d).x,hd(d).y+60,'#ff4020',1);applyHit(targets[0],vals[0]);await wait(700);return;}
 if(mv==='roar'){anim(src,'curse',60);for(let i=0;i<3;i++)setTimeout(()=>fx2({k:'shock',x:src.x,y:src.y-90,col:'#ff5030',r0:20,r1:420,life:34,w:6}),i*150);shakeT=14;await wait(600);targets.forEach((tk,i)=>applyHit(tk,vals[i]));await wait(500);return;}
 if(mv==='chainlash'){await wait((WCH.wind+WCH.lash*.35)*1000);shakeT=10;targets.forEach((tk,i)=>applyHit(tk,vals[i]));await wait(900);return;}
 if(M.el==='mind'){if(!src.hound&&!src.model)anim(src,'curse',100);queue(targets[0],[vals[0]]);curse(src,U[targets[0]]);await wait(1350);targets.slice(1).forEach((tk,i)=>applyHit(tk,vals[i+1]));await wait(400);}
 else{queue(targets[0],[vals[0]]);melee(src,U[targets[0]],'knife');await wait(1000);}
}
function victory(){
 const mult=weather==='crimson'?2:1;
 for(const e of Object.values(B.E)){if(e.tamed)continue;const M=MOBS[e.id];B.loot.money+=(M.gold+Math.floor(Math.random()*12)/12)*mult;
  for(const [m,c] of M.drop||[])if(Math.random()<(B.lone?1-(1-c)*(1-c):c))B.loot.mats[m]=(B.loot.mats[m]||0)+mult;
  for(const [a,c] of M.art||[])if(Math.random()<c)B.loot.items.push(a);
  const chars=[[e.path&&'c_'+e.path+(M.rogue>1?M.rogue:9),.5],[M.char9&&'c_'+rand(PK)+'9',M.char9]];
  for(const [id,c] of chars)if(id&&Math.random()<c)B.loot.mats[id]=(B.loot.mats[id]||0)+1;}
 G.money+=B.loot.money;for(const [m,n] of Object.entries(B.loot.mats))addMat(m,n);G.items.push(...B.loot.items);G.wins++;v9Win();G.wr[G.region]=(G.wr[G.region]||0)+1;G.locw[B.loc.id]=(G.locw[B.loc.id]||0)+1;
 const lines=[];for(const p of Object.values(B.P)){const m=p.m;if(m.merc)continue;const g={};
  if(p.used.atk)g.phy=grow(m,'phy',.25);if(p.took.hp)g.end=grow(m,'end',.2);if(p.took.mind)g.mnd=grow(m,'mnd',.2);if(p.used.skill)g.spi=grow(m,'spi',.15);g.spd=grow(m,'spd',.1);
  const dg=digest(m,(B.loc.boss?5:2)+Math.min(2,p.used.skill||0));
  const parts=Object.entries(g).filter(([s,v])=>v>0).map(([s,v])=>`${IC(s,12)} +${v.toFixed(2)}`);if(dg)parts.push(`digestion +${dg}%`);
  if(parts.length)lines.push(`<span style="color:#c9a24a">${m.name}</span> <span class="small">${parts.join(' · ')}</span>`);}
 save();
 winNote(lines);
}
function defeat(){const lost=Math.max(0,Math.min(Math.round(G.money*(G.party.every(m=>m.merc||!m.path)?.1:.25)*12)/12,G.money-1));G.money-=lost;save();
 lossNote(lost);}

