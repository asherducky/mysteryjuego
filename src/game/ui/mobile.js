// ======================= phones: a tab bar under the thumb, fights that fit one screen, details that open over the list. Loaded last; wider windows are left alone =======================
const MQP='(max-width:900px),(max-height:480px)';
function mPhone(){return typeof matchMedia==='function'&&!!matchMedia(MQP).matches;}
function mWide(){return innerWidth>innerHeight;} // held sideways
{const st=document.createElement('style');st.textContent=`
#msheetx{display:none}
@media ${MQP}{
html{touch-action:manipulation;-webkit-text-size-adjust:100%;overscroll-behavior-y:none}
button,.opt,.tile,.akc,.aks,.v33t,.crrow,.v33q,.acard,.tpc,.tspot,.box.click,.trow,.tab,[data-tip],#c{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:#c9a24a22}
input[type=text]{font-size:16px;width:100%;box-sizing:border-box}
#fogbg .cog{display:none}
/* top strip and bottom tab bar */
#nav{height:46px;padding:env(safe-area-inset-top) max(12px,env(safe-area-inset-right)) 0 max(12px,env(safe-area-inset-left));overflow:visible}
#nav .mtabs~.right{margin-left:0;flex:1;padding:0;gap:8px;font-size:14px}#nav .right>span:first-child{color:var(--ink);overflow:hidden;text-overflow:ellipsis}#nav .right .money{margin-right:auto}
#nav .right button{padding:6px 10px;min-height:34px;font-size:13px}#nav .brand:has(+.mtabs){display:none}
#nav .mtabs{position:fixed;left:0;right:0;bottom:0;z-index:5;display:flex;background:linear-gradient(#1b1a1e,#121114);border-top:1px solid #8a6a3c;padding:0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
#nav .mtabs .tab{flex:1 1 0;min-width:0;height:54px;padding:0!important;box-sizing:border-box;flex-direction:column;justify-content:center;gap:3px;position:relative}
#nav .mtabs .nico{display:block;width:20px;height:20px}#nav .lb{font-size:0;line-height:1}#nav .lb::after{content:attr(data-s);font-size:11px;letter-spacing:-.01em}
#nav .mtabs .tab.on{background:#c9a24a18}#nav .mtabs .tab.on::after{display:none}#nav .mtabs .tab.on::before{bottom:auto!important;top:-1px}#nav .qdot{position:absolute;top:2px;right:8px;font-size:10px}
#page{padding:12px max(12px,env(safe-area-inset-right)) calc(72px + env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left))}
h2{font-size:25px}h3{margin:14px 0 6px}#page>h3{margin-top:14px;flex-wrap:wrap;row-gap:0}.box{padding:12px}
#notes{bottom:calc(62px + env(safe-area-inset-bottom))!important;width:94vw}#notes>div{max-width:100%!important;padding:7px 12px!important;font-size:13px!important}
#tip{left:12px!important;right:12px;top:auto!important;bottom:calc(64px + env(safe-area-inset-bottom));width:auto;font-size:14px;transition:opacity .12s!important;z-index:70}#tip.show{transition:opacity .12s!important}
body[data-mode=battle] #tip{top:calc(6px + env(safe-area-inset-top))!important;bottom:auto}
/* rows of choices slide sideways instead of stacking up */
.v33bar,.ttabs,.mrow{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;margin-left:-12px!important;margin-right:-12px!important;padding-left:12px;padding-right:12px}
.v33bar::-webkit-scrollbar,.ttabs::-webkit-scrollbar,.mrow::-webkit-scrollbar{display:none}.v33bar>*,.ttabs>*,.mrow>*{flex:none;white-space:nowrap}.mrow{gap:6px;padding-bottom:2px}
.opt{padding:7px 11px;min-height:20px}.v33bar .opt{font-size:13px!important;padding:8px 11px}
/* the details of what you tapped open over the list */
#page .v33d{display:none}
body.msheet #page .v33d{display:block;position:fixed;left:0;right:0;top:auto;bottom:calc(52px + env(safe-area-inset-bottom));max-height:72vh;overflow-y:auto;overscroll-behavior:contain;z-index:8;margin:0;background:#17181c;border-width:1px 0 0;border-color:#8a6a3c;box-shadow:0 0 0 200vmax #000a}
body.msheet #page .v33d::before{display:none}body.msheet #msheetx{display:block;position:fixed;left:0;right:0;bottom:0;height:calc(52px + env(safe-area-inset-bottom));padding-bottom:env(safe-area-inset-bottom);z-index:60;text-align:center;font-size:16px;border-radius:0}
.v33split,.crwrap{display:block!important}.v33d canvas{max-width:120px;height:auto!important}
#shopsel,#invsel{left:8px!important;right:8px;bottom:calc(62px + env(safe-area-inset-bottom))!important;transform:none!important;width:auto!important;box-sizing:border-box;flex-wrap:wrap;gap:10px!important;padding:14px!important;animation:none!important}
/* portraits keep their heads */
.tpc canvas{width:96px!important;height:128px!important}.tcap:not(:has(b)){display:none}
/* the title */
body #title .mwrap{padding:24px 20px}body #title .menu{margin-top:24px}body #title .svs{box-sizing:border-box}
/* fights */
#battle{overflow-y:auto;justify-content:safe center;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
body[data-mode=battle] #stage{margin-top:var(--cards,142px)}
.stage{box-shadow:0 0 0 1px #8a6a3c}
#bov .card{top:auto;bottom:calc(100% + 5px);width:calc(50% - 3px);box-sizing:border-box;min-height:135px;padding:8px 10px;font-size:12px}#bov .card.l{left:0}#bov .card.r{right:0}#bov .card::before{border-width:8px}
.card .nm{flex-wrap:wrap;column-gap:6px}.card .nm b{font-size:14.5px;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.card .nm span{font-size:11px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.card .row2{font-size:11px;line-height:1.2}.card .icons{margin-top:3px;min-height:0;flex-wrap:nowrap;overflow:hidden}
#order{top:4px;left:4px;right:4px;transform:none;justify-content:center;gap:3px;overflow:hidden}#order div{font-size:11px;padding:1px 5px;white-space:nowrap}#order div.done{display:none}
#wx{top:26px;font-size:11px;padding:1px 7px;max-width:94%;box-sizing:border-box;overflow:hidden;text-overflow:ellipsis}
#bbar{display:flex;flex-direction:column}#hint{order:-1;font-size:13px;color:var(--ink);margin:7px 0 0;min-height:18px;text-align:center}
#skills{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:6px;min-height:0!important;align-content:start}
.sk{padding:8px 9px;font-size:14px;line-height:1.15;min-height:58px;overflow:hidden}.sk .k,#skills .skph{display:none!important}.sk .c{font-size:12px;margin-left:4px;white-space:nowrap}.sk .tg{font-size:11.5px;line-height:1.2;margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#bresult .box{min-width:0;width:90%;box-sizing:border-box;padding:14px}
}
@media(max-width:760px){
#page .grid2,#page .grid3,#page .grid4{grid-template-columns:minmax(0,1fr)!important}
/* a page's name and its line of text stack; the button stays at the side */
#page>div:has(>h2){flex-wrap:wrap;gap:4px 10px!important}#page>div:has(>h2)>.small{order:3;flex:1 0 100%}
.scene{max-height:96px;object-fit:cover}#hsc.scene{max-height:none}
/* explore and town */
.acards{gap:8px;grid-template-columns:1fr 1fr}.acard .acap{padding:6px 8px 2px;gap:5px}.acard .acap b{font-size:14.5px;line-height:1.15}.acard .inf{font-size:12px;line-height:16px;min-height:16px;max-height:32px;padding:0;margin:0 8px 7px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
#page.p-explore .tscene .small{display:none}#page.p-explore .tscene button,.ptop+*{white-space:nowrap}#page.p-explore>h3 .small{margin-left:0!important;font-size:12px}.acard .dz{padding:0 5px;font-size:12px}
.pill{font-size:11px;padding:1px 5px;top:4px;left:4px;max-width:90%;box-sizing:border-box}.tcap{display:none}.tcap:has(b){display:none}
#page .tppl{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px}.tpc{padding:6px 5px 8px}.tpc canvas{width:72px!important;height:96px!important;max-width:100%}.tpc>b{font-size:14px;line-height:1.15;display:block}.tpc .small{font-size:11.5px;line-height:1.2}
.tact{grid-template-columns:1fr!important}.bboard{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;padding:14px!important;align-items:stretch}.bboard>*{flex:0 0 88%;box-sizing:border-box;scroll-snap-align:center}.bboard>*:only-child{flex-basis:100%}
/* party: one person a screen, swipe for the next */
#page.p-party>.grid3{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;scrollbar-width:none;margin:0 -12px;padding:0 12px}#page.p-party>.grid3>.box{flex:0 0 calc(100% - 16px);box-sizing:border-box;scroll-snap-align:center}#page.p-party>.grid3>.box:only-child{flex-basis:100%}
.statrow{grid-template-columns:96px 1fr 52px}.ptop canvas{width:90px;height:129px}.ptop .tarot{height:130px}
/* gear, shops and abilities use the whole width */
.inv{grid-template-columns:repeat(auto-fill,minmax(76px,1fr))}#page .inv[style*="repeat(4,84px)"]{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:6px}.tile{width:100%;min-height:84px}
.inv:has(.shc){display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:7px}.tile.shc{width:100%;min-height:132px;padding-top:9px}
.akgrid{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:6px!important}.akc,.aks{width:100%;min-height:104px;padding:6px 4px}.aks{padding:0}.aks.lock{min-height:44px}.aks .e{text-align:center}.aks>.akc{min-height:104px}.akc .gl{width:28px;height:28px;margin:0 0 3px}.akc .gl svg{width:17px;height:17px}.akc .n{font-size:12.5px!important;overflow-wrap:anywhere}.akc .t{font-size:10.5px;line-height:1.15}.akc .l{display:none}
.v33grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.v33t{width:100%;box-sizing:border-box}.v33t canvas,.v33t .ic{max-width:100%}
/* people as short rows, two across */
#page.p-people>.grid3{grid-template-columns:1fr 1fr!important;gap:7px}#page.p-people>.grid3>.box{padding:8px;gap:7px!important;min-width:0}#page.p-people>.grid3 canvas{width:36px!important;height:48px!important}#page.p-people>.grid3 .small{font-size:11.5px;line-height:1.2}#page.p-people>.grid3 b{font-size:14px;line-height:1.15;display:block}
#page.p-contact>.grid2>.box:first-child canvas{width:88px!important;height:auto!important;float:left;margin-right:12px}#page.p-contact>.grid2>.box:first-child{text-align:left!important}#page.p-contact>.grid2>.box:first-child>div{justify-content:flex-start!important}
.v33q{padding:5px 10px}.item button{white-space:nowrap}
/* the map fills the width, the town's details sit under it */
#page div:has(>#mapwrap){flex-direction:column;gap:10px!important}#page #mapwrap{width:100%!important;flex:none!important;box-sizing:border-box}#page div:has(>#mapwrap)>:not(#mapwrap){flex:none!important;width:100%!important;box-sizing:border-box}
/* character creator: the preview comes first and stays in sight */
#page.p-create>.grid2{display:flex!important;flex-direction:column}#page.p-create>.grid2>.box:last-child{order:-1;position:sticky;top:46px;z-index:3;display:flex;align-items:center;justify-content:center;gap:14px;padding:8px}#page.p-create #prev{width:104px!important;height:132px!important}
#dbg{left:8px;right:8px;width:auto;max-height:70vh}
}
@media(max-width:760px) and (max-height:640px){.sk{min-height:48px;padding:6px 8px;font-size:13px}.sk .tg{-webkit-line-clamp:1;margin-top:2px}#skills{gap:5px}}
@media(max-height:480px){
#nav .mtabs .tab{height:42px;flex-direction:row;gap:5px}#nav .mtabs .nico{width:16px;height:16px}#nav{height:40px}#page{padding-bottom:58px}#page.p-explore .tscene{max-height:150px!important}
body[data-mode=battle] #battle{flex-direction:row;gap:10px;align-items:flex-start;padding-left:max(8px,env(safe-area-inset-left));padding-right:max(8px,env(safe-area-inset-right))}
#stage{flex:none}#bbar{flex:1;min-width:0;max-height:100vh;max-height:100dvh;overflow-y:auto;padding:2px}#skills{gap:5px;margin-top:4px}.sk{min-height:50px;padding:6px 8px;font-size:13px}#hint{margin-top:4px}
#bov .card{min-height:0;padding:4px 9px}.card .row2{line-height:1.05}.card .icons{margin-top:1px}.card .ic{width:15px;height:15px}.card .bar{height:6px;margin:2px 0 0}.card .bar.thin{height:4px}
}`;(document.body||document.head).appendChild(st);}

// ---- which page is showing, so a page can have its own phone layout ----
const _pageMob=page;page=function(...a){const was=TAB,r=_pageMob(...a);try{const p=$('page');if(p&&MODE==='page'){p.className='p-'+TAB;if(was!==TAB||!mPhone())mSheet(0);
 if(mPhone())for(const d of p.children)if(d.tagName==='DIV'&&!d.className&&d.children.length>2&&[...d.children].every(c=>c.tagName==='BUTTON'||(c.classList&&c.classList.contains('opt'))))d.classList.add('mrow');
 for(const on of p.querySelectorAll('.mrow>.on,.mrow>.gold,.v33bar>.on')){const b=on.parentElement;if(b.querySelectorAll('.on,.gold').length===1&&on.offsetLeft+on.offsetWidth>b.scrollLeft+b.clientWidth)b.scrollLeft=on.offsetLeft-40;}}}catch(e){}return r;};
const _setModeMob=setMode;setMode=function(m){const r=_setModeMob(m);if(document.body&&document.body.dataset)document.body.dataset.mode=m;if(m!=='page')mSheet(0);fitStage();return r;};

// ---- the sheet of details ----
function mSheet(on){const c=document.body&&document.body.classList;if(!c)return;let b=$('msheetx');if(on&&(!b||!b.isConnected)){b=document.createElement('button');b.id='msheetx';b.textContent='Close';b.onclick=()=>mSheet(0);document.body.appendChild(b);}on?c.add('msheet'):c.remove('msheet');}
document.addEventListener('click',e=>{if(!mPhone()||!e.target.closest)return;
 if(document.body.classList.contains('msheet')&&!e.target.closest('.v33d,#msheetx,#shopsel,#invsel,#tip')){mSheet(0);e.stopPropagation();e.preventDefault();return;}
 if(e.target.closest('.v33t,.crrow')){const y=scrollY;setTimeout(()=>{if(MODE!=='page'||!document.querySelector('#page .v33d'))return;mSheet(1);const d=document.querySelector('#page .v33d');if(d)d.scrollTop=0;if(scrollY!==y)scrollTo(0,y);},0);}},true);

// ---- fights: the two cards sit above the picture, the moves under it (or beside it, held sideways) ----
const _fitMob=fitStage;fitStage=function(){const s=$('stage');if(!mPhone()||MODE!=='battle')return _fitMob();
 const side=mWide()&&innerHeight<=480,cards=side?128:142,w=side?Math.min(innerWidth*.56,(innerHeight-cards-8)*W/H):Math.min(innerWidth-8,W);
 s.style.setProperty('--cards',cards+'px');s.style.width=w+'px';s.style.height=w*H/W+'px';$('bbar').style.width=side?'auto':w+'px';};
addEventListener('resize',()=>fitStage());
// words over a fighter's head keep a readable size when the picture shrinks
function mText(){return mPhone()&&MODE==='battle'?Math.min(2.1,Math.max(1,W/(parseFloat($('stage').style.width)||W)*.72)):1;}

// ---- fingers: tap to act, hold to read ----
let MTOUCH=-1e9,MHELD=false,MALLOW=false;
{let T=0,x=0,y=0;const now=()=>performance.now();
 const hold=el=>{MHELD=true;MALLOW=true;try{const r=el.getBoundingClientRect();
   if(el===cv)cv.dispatchEvent(new MouseEvent('mousemove',{clientX:x,clientY:y,bubbles:true}));
   else if(el.dataset.tip){tip.innerHTML=el.dataset.tip;tipShow();}
   else el.onmouseenter({currentTarget:el,target:el,clientX:r.left,clientY:r.top});
   if(navigator.vibrate)navigator.vibrate(12);}catch(e){}MALLOW=false;};
 addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;MTOUCH=now();MHELD=false;clearTimeout(T);if(!(e.target.closest&&e.target.closest('#tip')))tipHide();x=e.clientX;y=e.clientY;
  const el=e.target===cv?cv:e.target.closest&&(e.target.closest('[data-tip]')||e.target.closest('.sk'));if(el&&(el===cv||el.dataset.tip||el.onmouseenter))T=setTimeout(()=>hold(el),420);},true);
 addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&Math.hypot(e.clientX-x,e.clientY-y)>10)clearTimeout(T);},true);
 for(const t of ['pointerup','pointercancel'])addEventListener(t,e=>{if(e.pointerType==='touch'){clearTimeout(T);MTOUCH=now();}},true);
 addEventListener('contextmenu',e=>{if(now()-MTOUCH<1500)e.preventDefault();},true);
 // the click that ends a hold does nothing
 addEventListener('click',e=>{if(MHELD&&now()-MTOUCH<900){MHELD=false;e.stopPropagation();e.preventDefault();}},true);
 // a tap also sends made-up mouse moves: only things that do nothing when tapped may show their note from one
 for(const t of ['mouseover','mouseenter','mousemove'])addEventListener(t,e=>{if(MALLOW||now()-MTOUCH>900)return;const q=e.target;if(q===cv||(q.closest&&q.closest('button,.opt,.tile,.akc,.v33t,.crrow,.v33q,.tspot,[onclick]')))e.stopImmediatePropagation();},true);}

// one foe left: a tap on the move is enough. With more, tap a foe, or the same move again for the marked one
const _pickMob=pickSkill;pickSkill=function(i){const touch=performance.now()-MTOUCH<900,again=touch&&B&&B.sel&&B.ai===i;if(again){confirmSel();return;}const r=_pickMob(i);if(touch&&B&&B.sel&&B.sel.list.length===1)confirmSel();return r;};
// fingers are wider than arrows: take the nearest fighter
const _unitMob=unitAt;unitAt=function(ev){const k=_unitMob(ev);if(k||performance.now()-MTOUCH>900||!B)return k;const r=cv.getBoundingClientRect(),px=(ev.clientX-r.left)*W/r.width,py=(ev.clientY-r.top)*H/r.height;let best=null,bd=120;
 for(const q in U){const u=U[q],s=ST(q);if(!s||s.gone||u.gone>=1||s.hp<=0||(B.sel&&!B.sel.list.includes(q)))continue;const d=Math.abs(px-u.x)+Math.max(0,py-u.y-30)*.6;if(d<bd){bd=d;best=q;}}return best;};
// tapping a friend shows their card for a moment
let MALLY=0;cv.addEventListener('click',ev=>{if(performance.now()-MTOUCH>900||MODE!=='battle'||!B||B.over||B.sel)return;const k=unitAt(ev);if(!k||isFoe(k))return;B.hover=k;render();clearTimeout(MALLY);const b=B;MALLY=setTimeout(()=>{if(B===b&&B.hover===k){B.hover=null;render();}},3000);});

// ---- two fingers zoom the map ----
const _mapBindMob=mapBind;mapBind=function(){_mapBindMob();const w=$('mapwrap');if(!w||!w.addEventListener)return;const P=new Map();let d0=0;const gap=()=>{const [a,b]=[...P.values()];return Math.hypot(a.x-b.x,a.y-b.y);};
 w.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});if(P.size===2){d0=gap();MAPV.drag=null;MAPV.moved=1;}});
 w.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});if(P.size!==2)return;MAPV.drag=null;const g=gap();if(d0>0&&Math.abs(g-d0)>3){const [a,b]=[...P.values()],r=w.getBoundingClientRect();mapZoom(g/d0,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);d0=g;}});
 for(const t of ['pointerup','pointercancel','pointerleave'])w.addEventListener(t,e=>{P.delete(e.pointerId);if(t==='pointercancel')MAPV.drag=null;});};
