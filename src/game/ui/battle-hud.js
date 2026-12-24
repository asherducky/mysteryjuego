// ----- battle HUD -----
const bar=(c,v,m,thin)=>`<div class="bar ${c} ${thin?'thin':''}"><i style="width:${Math.max(0,v/m*100)}%"></i></div>`;
function stTip(s,v){const S=STATUS[s];const n=typeof v==='number'&&S.u?`<div class=small style='color:#e8e2d4'>${v} ${S.u}</div>`:'';return esc(`<b style='color:${S.c}'>${S.g} ${S.n}</b>${n}<div class=small>${S.d}</div>`);}
const icons=st=>Object.entries(st.fx).filter(([s,v])=>STATUS[s]&&v).map(([s,v])=>`<span class="ic" data-tip="${stTip(s,v)}" style="border-color:${STATUS[s].c};color:${STATUS[s].c}">${STATUS[s].g}${typeof v==='number'&&v>1&&STATUS[s].u?`<sub>${v}</sub>`:''}</span>`).join('');
function cardHTML(k){if(!k||!ST(k))return '';const st=ST(k),foe=isFoe(k);
 const sub=foe?`${SEQN(st.seq)} · ${st.fx.revealed?`Next: ${MOVES[st.q[0]].g} ${MOVES[st.q[0]].n}`:'Next: ?'}`:seqLabel(st.m);
 return `<div class="nm"><b>${NM(k)}</b><span>${sub}</span></div>${bar('hp',st.hp,st.max)}<div class="row2"><span>${IC('hp',11)} HP</span><span>${shortN(st.hp)}/${shortN(st.max)}</span></div>
 ${bar('mn',st.mind,st.mmax,1)}<div class="row2"><span>${IC('mind',11)} Mind</span><span>${shortN(st.mind)}/${shortN(st.mmax)}</span></div>
 ${!foe&&st.msp?`${bar('sp',st.sp,st.msp,1)}<div class="row2"><span>${IC('sp',11)} Spirit</span><span>${st.sp}/${st.msp}</span></div>`:''}<div class="icons">${icons(st)}</div>`;}
function render(){
 if(!B||MODE!=='battle')return;const selK=B.sel?B.sel.list[B.sel.i]:null;
 const ally=selK&&!isFoe(selK)?selK:(B.hover&&!isFoe(B.hover)?B.hover:B.actor||aliveP()[0]);
 const foe=selK&&isFoe(selK)?selK:(B.hover&&isFoe(B.hover)&&aliveE().includes(B.hover)?B.hover:aliveE().includes(B.target)?B.target:aliveE()[0]);
 $('cardL').innerHTML=cardHTML(ally);$('cardR').innerHTML=cardHTML(foe);$('cardR').style.display=foe?'':'none';
 $('order').innerHTML=B.order.filter(k=>ST(k)&&ST(k).hp>0&&!ST(k).gone).map(k=>`<div class="${isFoe(k)?'foe':'ally'} ${B.order[B.oi]===k?'now':''} ${B.order.indexOf(k)<B.oi?'done':''}">${NM(k).split(' ')[0]}</div>`).join('');
 $('wx').style.display=weather==='clear'?'none':'';$('wx').innerHTML=`${WEATHER[weather].n} · ${WEATHER[weather].d}`;
 const SK=$('skills');if(B.over||!B.actor){SK.innerHTML='';$('hint').textContent='';return;}
 SK.innerHTML=actorSkills().map((a,i)=>`<button class="sk ${B.ai===i?'foc':''} ${a.art?'artk':''}" ${B.busy||B.P[B.actor].sp<a.sp||a.cdL?'disabled':''} onclick="pickSkill(${i})" onmouseenter="tipSkill(event,${i})" onmouseleave="tipHide()"><span class="k">${i+1}</span>${a.id==='atk'?itemIcon(a.w,16)+' ':''}${a.n}<span class="c ${a.sp?'':'free'}">${a.cdL?a.cdL:a.sp?a.sp+' SP':'free'}</span><span class="tg">${a.tag}</span></button>`).join('');
 $('hint').textContent=B.sel?mPhone()?`${B.sel.a.n}: tap ${B.sel.a.tg==='ally'?'an ally':'a foe'}, or the move again`:`${B.sel.a.n} → choose ${B.sel.a.tg==='ally'?'an ally':'a target'}`:`${NM(B.actor)}'s turn`;
}
const tip=$('tip');
function tipSkill(ev,i){const a=actorSkills()[i];tip.innerHTML=`<b>${a.n}</b><div class="small" style="color:#c9a24a">${a.tag}</div><div class="small">${a.d}</div>${a.cd?`<div class="small" style="color:#8fb4d8">Cooldown ${a.cd} rounds</div>`:''}`;const r=ev.currentTarget.getBoundingClientRect();tipShow();tip.style.left=r.left+'px';tip.style.top=Math.max(4,Math.min(r.top-84,r.top-tip.offsetHeight-8))+'px';}
addEventListener('keydown',ev=>{if(ev.key==='`'){toggleDebug();return;}if(MODE!=='battle'||!B||B.over||B.busy||!B.actor)return;const K=ev.key,n=actorSkills().length;
 if(B.sel){if(K==='ArrowLeft'||K==='ArrowUp')moveSel(-1);else if(K==='ArrowRight'||K==='ArrowDown')moveSel(1);else if(K==='Enter'||K===' ')confirmSel();else if(K==='Escape'){B.sel=null;render();}else return;}
 else{if(K>='1'&&K<=String(n))pickSkill(+K-1);else if(K==='ArrowLeft'||K==='ArrowUp'){B.ai=(B.ai+n-1)%n;render();}else if(K==='ArrowRight'||K==='ArrowDown'){B.ai=(B.ai+1)%n;render();}else if(K==='Enter'||K===' ')pickSkill(B.ai);else return;}
 ev.preventDefault();});
function unitAt(ev){const r=cv.getBoundingClientRect(),x=(ev.clientX-r.left)*W/r.width,y=(ev.clientY-r.top)*H/r.height;
 for(const k in U){const u=U[k],st=ST(k);if(!st||st.gone||u.gone>=1)continue;const w=u.ww||(u.hound?90:55);if(Math.abs(x-u.x)<w&&y>u.y-(u.hh||(u.hound?190:250))&&y<u.y+12)return k;}return null;}
cv.addEventListener('click',ev=>{if(MODE!=='battle'||!B||B.over)return;const k=unitAt(ev);if(!k)return;if(B.sel){if(B.sel.list.includes(k))confirmSel(k);return;}if(isFoe(k)){B.target=k;render();}});
cv.addEventListener('mousemove',ev=>{if(MODE!=='battle'||!B)return;const k=unitAt(ev);if(k!==B.hover){B.hover=k;if(B.sel&&k&&B.sel.list.includes(k))B.sel.i=B.sel.list.indexOf(k);render();}
 if(!k){tipHide();return;}const st=ST(k),foe=isFoe(k);
 const info=foe?[`${SEQN(st.seq)} · Attack ${st.atk} · Speed ${st.spd}${st.dodge?` · Dodge ${st.dodge}%`:''}`,st.fx.revealed?`Next: ${st.q.map(x=>MOVES[x].n).join(' → ')}`:'Next: ?','At 0 Mind it flees']:[seqLabel(st.m),`Turn speed ${st.spd}`,'At 0 Mind: panics, loses a turn'];
 tip.innerHTML=`<b>${NM(k)}</b>${bar('hp',st.hp,st.max)}<div class="row2"><span>${IC('hp',11)} HP</span><span>${shortN(st.hp)}/${shortN(st.max)}</span></div>${bar('mn',st.mind,st.mmax,1)}<div class="row2"><span>${IC('mind',11)} Mind</span><span>${shortN(st.mind)}/${shortN(st.mmax)}</span></div><div class="small" style="margin-top:4px">${info.join('<br>')}</div><div class="icons">${icons(st)}</div>`;
 tipShow();tip.style.left=Math.min(innerWidth-260,ev.clientX+16)+'px';tip.style.top=(ev.clientY+16)+'px';});
cv.addEventListener('mouseleave',()=>{tipHide();if(B){B.hover=null;render();}});

