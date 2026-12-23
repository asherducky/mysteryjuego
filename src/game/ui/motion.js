// ======================= small movements: the tab highlight glides to its new place, bars fill, money counts. Pages themselves never move =======================
let MOTAB='',MOMON=null,MOG=null,MONAV=null;
const moCalm=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion:reduce)').matches;
// where the highlight is now, in the top bar and in each row of tabs on the page
const moMarks=()=>[...document.querySelectorAll('#nav,#page .ttabs')].map(b=>{const e=b.querySelector('.tab.on,.tb.on');if(!e)return null;const r=e.getBoundingClientRect();return {e,x:r.left-b.getBoundingClientRect().left+b.scrollLeft,w:r.width,id:b.id||[...b.children].map(c=>c.textContent).join('|')};}).filter(Boolean);
function moGlide(old){const n=old.find(m=>m.id==='nav');if(n)MONAV=n;else if(MONAV)old=[...old,MONAV];const o={duration:260,easing:'cubic-bezier(.3,.7,.2,1)'};for(const m of moMarks()){const p=old.find(q=>q.id===m.id);if(!p||!m.w||!p.w||Math.abs(p.x-m.x)<1||!m.e.animate)continue;
 m.e.animate([{transform:`translateX(${p.x-m.x}px) scaleX(${p.w/m.w})`},{transform:'none'}],{...o,pseudoElement:'::before'});
 if(m.id==='nav')m.e.animate([{transform:`translate(calc(-50% + ${p.x+p.w/2-m.x-m.w/2}px),50%) rotate(45deg)`},{transform:'translate(-50%,50%) rotate(45deg)'}],{...o,pseudoElement:'::after'});}}
const _pageMo=page;page=function(...a){let old=[],marks=[];const bars=()=>[...document.querySelectorAll('#page .bar i')],calm=moCalm();
 try{if(!calm){old=bars().map(e=>e.style.width);marks=moMarks();}}catch(e){}
 const r=_pageMo(...a);
 try{if(MODE!=='page')return r;const same=MOTAB===TAB;MOTAB=TAB;if(!same)for(const e of [document.scrollingElement,$('app'),$('page')])if(e&&e.scrollTop)e.scrollTop=0;
  const from=MOG===G?MOMON:null,to=G?G.money:0;MOG=G;MOMON=to;if(calm)return r;moGlide(marks);
  if(same){const now=bars();if(now.length===old.length)now.forEach((e,i)=>{const w=e.style.width;if(!old[i]||w===old[i])return;e.style.width=old[i];void e.offsetWidth;e.style.transition='width .45s ease-out';e.style.width=w;});}
  const e=document.querySelector('#nav .money');if(e&&from!=null&&Math.abs(to-from)>.5){const t0=performance.now(),step=t=>{if(!e.isConnected)return;const q=Math.min(1,(t-t0)/420);e.innerHTML=cash(q<1?Math.round(from+(to-from)*(1-(1-q)**3)):to);if(q<1)requestAnimationFrame(step);};requestAnimationFrame(step);}
 }catch(e){}return r;};
{const s=document.createElement('style');s.textContent=`#nav .tab.on::before,#page .ttabs .tb.on::before{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;background:var(--gold);transform-origin:0 50%;pointer-events:none}
#page .ttabs .tb{position:relative}#page .ttabs .tb.on{border-bottom-color:transparent}
button,.opt,.v33t,.crrow,.v33q,.pxs,.acard{transition:background-color .15s,border-color .15s,color .15s}`;document.body.appendChild(s);}
