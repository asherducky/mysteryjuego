// ===== Door: doors stand open for the party and swallow blows. Error: every theft is a Spoil, and Stolen Fire spends them =====
Object.assign(STATUS,{doors:{g:'⌂',c:'#8cc8f0',n:'Open Door',d:'The next blow to land on the party goes halfway into a door, and comes out next to whoever threw it. One door each, up to 3.',u:'doors'},
 spoils:{g:'✋',c:'#e0e0a0',n:'Spoils',d:'One for every theft, up to 5. Stolen Fire spends them all: +20% damage each.',u:'thefts'}});
Object.assign(SKILLS,{
 opendoor:{...SKILLS.opendoor,sp:4,tag:'Evade · Door',d:'A door, where there was only wall. An ally dodges the next attack · Door +1',custom:'opendoor'},
 slip:{...SKILLS.slip,d:'The wall lets you in and doesn\'t mention it. Dodge the next attack · Guard'},
 spark:{...SKILLS.spark,tag:'Medium Spirit · Daze',d:'A small trick, and no smaller for being one. 35% Dazed for a round',st:{k:'panic',v:1,ch:.35,lab:'Shocked'}},
 flash:{...SKILLS.flash,sp:5,tag:'Blind · All · Door',d:'Everyone looks at your hand, which is the point. Foes Blinded 2 · Door +1',custom:'flash'},
 astro:{...SKILLS.astro,sp:8,d:'The stars have already seen this fight. The whole party dodges the next attack'},
 crystalball:{...SKILLS.crystalball,d:'It clouds, and clears, and they are all in it. Every foe Revealed 2, Exposed 1'},
 interfere:{...SKILLS.interfere,d:'You reach between its spirit and its body, and turn the dial. Strips its buffs · Blinded 2'},
 escapetrick:{...SKILLS.escapetrick,sp:5,tag:'Evade · Ward · Door',d:'You left some time ago. Dodge the next attack · Ward 6 · Door +1',custom:'escapetrick'},
 record:{...SKILLS.record,tag:'Copy an Ally · Another Pathway',d:'Reads out the last attack power an ally used, 15% stronger. If nobody has shown you one, a page at random'},
 mirrorrec:{...SKILLS.mirrorrec,d:'You write its next move down before it makes it, and read it back harder than it was written'},
 blink:{...SKILLS.blink,tag:'Heavy Physical · Pierce',d:'Three steps, none of them in between. Ignores Guard and dodge · +25% for each Door standing open · dodge the next attack'},
 travdoor:{...SKILLS.travdoor,tag:'Party Evade · 3 Doors',d:'The Spirit World is a shortcut, if you know who to nod to. The party dodges the next attack · opens all 3 Doors · running away can\'t fail while one stands'},
 pilfer:{...SKILLS.pilfer,tag:'Light Physical · Steal',d:'They check their pocket much later. Steals a few soli · Spoils +1',custom:'pilfer'},
 weakspot:{...SKILLS.weakspot,d:'Everyone has a moment when they aren\'t looking. Exposed 2',vfx:'weakspot'},
 deceive:{...SKILLS.deceive,d:'A lie with one true thing in it. 75% it loses its next turn',vfx:'deceive'},
 silver:{...SKILLS.silver,tag:'Medium Mind',d:'They\'ll be sure it was their own idea. +40% against Dazed or Exposed foes',vfx:'silver'},
 decrypt:{...SKILLS.decrypt,tag:'Strip · Expose · Steal',d:'Every trick is a lock, and every lock has a maker. Strips its buffs, Spoils +1 for each · Exposed 2'},
 superobs:{...SKILLS.superobs,tag:'Reveal · All · Steal',d:'You notice what they hoped you wouldn\'t. Every foe Revealed 3 · Spoils +1',custom:'superobs'},
 stolenfire:{...SKILLS.stolenfire,tag:'Heavy Spirit · Spends Spoils',d:'Someone else\'s fire, in your hand. Takes its buffs first · +20% for each Spoil'},
 theftstr:{...SKILLS.theftstr,tag:'Weaken · Rage · Steal',d:'It reaches for its strength, and finds you there. Weakened 3 · you gain Rage 2 · Spoils +1'},
 stealpower:{...SKILLS.stealpower,tag:'Steal a Move',d:'It opens its hand and nothing happens. Take the move it was about to use, for good · Spoils +1'},
 stealintent:{...SKILLS.stealintent,d:'It came here to do something. What was it? 85% it loses its turn · its buffs are yours · Spoils +1'},
 stealdream:{n:'Steal Dreams',sp:8,tg:'foe',tag:'Heavy Mind · Restore Mind',d:'You were in its head last night, and left with the good parts. ×1.5 against Dazed foes · half comes back as your own Mind · Spoils +1',hit:{el:'mind',base:21,acc:100,sc:'spi'},custom:'stealdream',vfx:'stealdream'}});
SKILLS.stealdream.id='stealdream';if(!PATHS.error.sk[4].includes('stealdream'))PATHS.error.sk[4].push('stealdream');
const addDoor=(k,n=1)=>{const p=B.P[k];p.fx.doors=Math.min(3,(p.fx.doors||0)+n);num(k,`Door ×${p.fx.doors}`,STATUS.doors.c);},addSpoil=(k,n=1)=>{const p=B.P[k];if(!p||!n)return;p.fx.spoils=Math.min(5,(p.fx.spoils||0)+n);num(k,`Spoils ×${p.fx.spoils}`,STATUS.spoils.c);};
const _calcDE=calc;calc=function(base,el,kind,tg,src,scale){const r=_calcDE(base,el,kind,tg,src,scale),p=B&&B.P[src],E=B&&B.E[tg];if(!p||!E)return r;const up=(m,t)=>{r.v=Math.round(r.v*m);r.sub=(r.sub?r.sub+' ':'')+t;};
 if(CURSK==='silver'&&(E.fx.panic||E.fx.exposed))up(1.4,'+40% sold');if(CURSK==='stealdream'&&E.fx.panic)up(1.5,'×1.5 asleep on its feet');if(CURSK==='stolenfire'&&p._sf)up(1+.2*p._sf,`+${20*p._sf}% spoils`);if(CURSK==='blink'&&p.fx.doors)up(1+.25*p.fx.doors,`+${25*p.fx.doors}% doors`);return r;};
const _customDE=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k],c=a&&a.custom,E=B.E[tg];if(!c)return _customDE(a,k,tg,src,dst,tgs);
 if(c==='opendoor'||c==='flash'||c==='escapetrick'){addDoor(k);return null;}
 if(c==='pilfer'||c==='superobs'){addSpoil(k);return null;}
 if(c==='decrypt'&&E){const n=['ward','rage','enraged','sense','guard'].filter(s=>E.fx[s]).length,r=await _customDE(a,k,tg,src,dst,tgs);if(B&&!B.over)addSpoil(k,n);return r;}
 if(c==='theft'||c==='stealpower'){const r=await _customDE(a,k,tg,src,dst,tgs);if(B&&!B.over)addSpoil(k);return r;}
 if(c==='prometh'){if(a.id==='stolenfire'){p._sf=p.fx.spoils||0;delete p.fx.spoils;}else addSpoil(k);return _customDE(a,k,tg,src,dst,tgs);}
 if(c==='stealdream'){const h=mkHits(a.hit,tg,k)[0],v=playVfx('stealdream',src,dst,a,[tg]),t=(v.impact||[v.ms*.6])[0];await wait(t);if(B&&!B.over&&E&&E.hp>0){applyHit(tg,h);if(h.m){const g=Math.round(h.m*.5);p.mind=Math.min(p.mmax,p.mind+g);num(k,'+'+g,EL.mind,'Mind');}addSpoil(k);}await wait(v.ms-t);return 'done';}
 if(c==='travdoor'){const v=playVfx('travdoor',src,dst,a,tgs);await wait(v.ms);if(!B||B.over)return 'done';for(const x of aliveP())B.P[x].fx.sense=1;addDoor(k,3);return 'done';}
 if(c==='record'){const L=B._lastPow,ok=L&&SKILLS[L.id]&&L.by!==k,pool=PK.filter(x=>x!=='door').flatMap(x=>PATHS[x].sk[2]||[]).filter(x=>SKILLS[x]&&SKILLS[x].hit&&SKILLS[x].tg==='foe'),id=ok?L.id:rand(pool),R=SKILLS[id];
  const v=playVfx('record',src,dst,a,[tg]);at(v.ms*.5,()=>num(k,'Record: '+R.n,'#a0c8ff'));await wait(v.ms);Object.assign(a,{id,hit:{...R.hit,base:Math.round(R.hit.base*1.15)},st:R.st,also:R.also,vfx:R.vfx,custom:null});return null;}
 return _customDE(a,k,tg,src,dst,tgs);};
const _performDE=perform;perform=async function(a,tg){const k=B&&B.actor,p=k&&B.P[k];if(p&&a&&a.hit&&a.tg==='foe'&&!a.it&&a.id!=='atk'&&!/^s[pt]_/.test(a.id||'')&&p.m.path!=='door')B._lastPow={id:a.id,by:k};return _performDE(a,tg);};
if(typeof fleeCh==='function'){const _fleeDE=fleeCh;fleeCh=function(p){return B&&Object.values(B.P).some(q=>q.hp>0&&q.fx.doors)?100:_fleeDE(p);};}
// a blow goes into one door and out of another
const _applyHitDE=applyHit;applyHit=function(k,v){const T=B&&B.P[k],ek=typeof CURMV!=='undefined'&&CURMV&&CURMV.k;if(!T||!v||v.dot||v.txt||!(v.h||v.m)||!ek||!B.E[ek]||B.E[ek].hp<=0)return _applyHitDE(k,v);
 const o=aliveP().find(x=>B.P[x].fx.doors);if(!o)return _applyHitDE(k,v);const P_=B.P[o];if(--P_.fx.doors<=0)delete P_.fx.doors;
 const h=v.h?Math.ceil(v.h/2):0,m=v.m?Math.ceil(v.m/2):0,b=bodyOf(U[k]),e=bodyOf(U[ek]);fx2({k:'doorway',x:b.x+faceOf(U[k])*42,y:U[k].y,life:44});fx2({k:'doorway',x:e.x-faceOf(U[ek])*-54,y:U[ek].y,life:50,delay:6});
 setTimeout(()=>{if(B&&!B.over&&B.E[ek]&&B.E[ek].hp>0)applyHit(ek,{h,m,el:v.el||'phys',sub:'through the door',dot:1});},300);
 return _applyHitDE(k,{...v,...(h?{h}:{}),...(m?{m}:{}),sub:'half through a door'});};
const _fx3DE=fx3;fx3=function(p,k){if(p.k!=='doorway')return _fx3DE(p,k);const o=Math.sin(Math.min(1,k*1.15)*3.1416),h=132,w=Math.round(66*o);if(w<3)return;for(let j=0;j<h;j+=3)for(let i=-w/2;i<=w/2;i+=3){const arc=j>h-33?Math.sqrt(Math.max(0,1-((j-(h-33))/33)**2)):1;if(Math.abs(i)>w/2*arc)continue;const ed=Math.abs(i)>w/2*arc-6||j>h-6;px3(p.x+i,p.y-j,ed?(j/3|0)%5===0?'#ffffff':'#8cc8f0':(i*7+j*13+(p.f>>2)*3)%89===0?'#ffffff':j%9===0?'#1c3468':'#0e1a3c');}};
