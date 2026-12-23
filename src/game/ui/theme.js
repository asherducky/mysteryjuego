// ======================= the look: brass, gray fog and slow clockwork. Loaded last, and put at the end of the body, so it settles over the older styles =======================
{const uri=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`,X='xmlns="http://www.w3.org/2000/svg"';
 // a plate with scooped corners, cut into nine and stretched round any box
 const frame=(a,b)=>uri(`<svg ${X} width="60" height="60"><g fill="none"><path d="M14 1.5H46Q46 14 58.5 14V46Q46 46 46 58.5H14Q14 46 1.5 46V14Q14 14 14 1.5Z" stroke="${a}"/><path d="M18 5H42M55 18V42M42 55H18M5 42V18" stroke="${b}"/></g><g fill="${a}"><path d="M6 2.5L9.5 6L6 9.5L2.5 6Z"/><path d="M54 2.5L57.5 6L54 9.5L50.5 6Z"/><path d="M6 50.5L9.5 54L6 57.5L2.5 54Z"/><path d="M54 50.5L57.5 54L54 57.5L50.5 54Z"/></g></svg>`);
 const paper=uri(`<svg ${X} width="96" height="128"><g fill="none" stroke="#c9a24a" stroke-opacity=".09" stroke-width="1.4"><path id="a" d="M48 6C60 20 74 24 74 40C74 54 60 58 48 74C36 58 22 54 22 40C22 24 36 20 48 6ZM48 20C54 30 60 32 60 40C60 48 54 50 48 58C42 50 36 48 36 40C36 32 42 30 48 20ZM48 74V92M48 86C38 80 32 84 30 92M48 86C58 80 64 84 66 92"/><path d="M0 70C12 84 26 88 26 104C26 116 14 120 6 128M96 70C84 84 70 88 70 104C70 116 82 120 90 128M0 84C6 94 12 96 12 104C12 112 6 114 0 122M96 84C90 94 84 96 84 104C84 112 90 114 96 122"/></g></svg>`);
 // drifting fog: a seamless tile of soft noise, so it can slide for ever without a join
 const fog=(seed,f)=>uri(`<svg ${X} width="900" height="450"><filter id="f" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="4" seed="${seed}" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .68  0 0 0 0 .71  0 0 0 0 .75  2.6 0 0 0 -1.02"/></filter><rect width="900" height="450" filter="url(#f)"/></svg>`);
 const head='"Palatino Linotype","Book Antiqua",Palatino,Georgia,serif',rivet=c=>['6px','calc(100% - 6px)'].flatMap(x=>['6px','calc(100% - 6px)'].map(y=>`radial-gradient(circle at ${x} ${y},${c} 1.1px,#0000 1.8px)`)).join(),st=document.createElement('style');st.textContent=`
:root{--gold:#d0a955;--ink:#eee3cc;--dim:#a3958c;--line:#46342f;--panel:#121317}
html{color-scheme:dark;scrollbar-color:#6a4a3a #0d0e12}
html,body{background:#0f0f12}
#app{isolation:isolate;background:${paper} 0 0/96px 128px fixed,linear-gradient(#1d1e23,#0f0f12 70%) fixed}
#fogbg{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
#fogbg .cog{position:absolute;color:#c9a24a;opacity:.2}#fogbg .cog svg{display:block;width:100%;height:100%;animation:cogturn var(--t) linear infinite}
#fogbg .fog{position:absolute;top:0;bottom:0;left:0;width:calc(100% + 1800px);background-size:1800px 100%;animation:fogdrift 150s linear infinite;will-change:transform;opacity:.12;-webkit-mask-image:linear-gradient(#0009,#0005 40%,#000);mask-image:linear-gradient(#0009,#0005 40%,#000)}
#fogbg .fog.a{background-image:${fog(4,'.0044 .0089')}}#fogbg .fog.b{background-image:${fog(19,'.0067 .0156')};opacity:.07;animation-duration:95s;animation-direction:reverse}
@keyframes fogdrift{to{transform:translateX(-1800px)}}@keyframes cogturn{to{transform:rotate(var(--r))}}
#nav{height:56px;background:linear-gradient(#1b1a1ef7,#121114f7);border-bottom:1px solid #8a6a3c;box-shadow:0 3px 0 -1px #121114,0 4px 0 -1px #5a4028}
#nav .brand{display:inline-flex;align-items:center;gap:10px;font-family:${head};font-size:18px;margin-right:16px}.nmoon{flex:none;filter:drop-shadow(0 0 5px #b8bcc466)}
#nav .tab{display:inline-flex;align-items:center;gap:7px;padding:17px 11px;white-space:nowrap;position:relative;border-bottom:0}.nico{flex:none;opacity:.75}
#nav .tab.on::after{content:"";position:absolute;left:50%;bottom:-1px;width:9px;height:9px;transform:translate(-50%,50%) rotate(45deg);background:#8f6930;border:1px solid var(--gold)}#nav{overflow-y:visible}
#nav .tab.on .nico{opacity:1;color:var(--gold)}#nav .right{padding-left:12px;white-space:nowrap}#nav .right button{padding:6px 11px}
@media(max-width:1420px){#nav .nico{display:none}#nav .tab{padding:17px 8px}#nav .brand{margin-right:8px}}
@media(max-width:1100px){#nav{padding:0 10px}#nav .tab{padding:17px 5px;font-size:14px}#nav .brand{font-size:15px;gap:7px;letter-spacing:.08em}#nav .right{gap:8px}}
h2,h3{font-family:${head}}h2{font-size:31px;font-variant:small-caps;letter-spacing:.05em;line-height:1.15}
#page>h3{display:flex;align-items:center;gap:10px;font-size:18px;margin-top:22px}#page>h3::after{content:"";flex:1;height:3px;border-top:1px solid #8a6a3c88;border-bottom:1px solid #8a6a3c44}
.box,.tbox,.v33d{background:linear-gradient(#1c1a1ef2,#131215f2);border:1px solid var(--line);position:relative}.box{padding:15px 17px}.v33d{padding:15px;position:sticky}
.box::before,.tbox::before,.v33d::before{content:"";position:absolute;inset:2px;border:14px solid transparent;border-image:${frame('#8a6a3c','#5a4028')} 20 stretch;pointer-events:none}
.box.click:hover::before,.box.click:focus-visible::before{border-image-source:${frame('#d0a955','#8a6a3c')}}.box b{font-family:${head};font-size:17px}
button{background:${rivet("#a8854a")},linear-gradient(#34363d,#212228 55%,#1a1b20);border:1px solid #6e5836;border-radius:2px;box-shadow:inset 0 0 0 2px #101115,inset 0 0 0 3px #8a6a3c44,inset 0 4px 0 -1px #ffffff0d}
button:hover:not(:disabled){background:${rivet("#e6c672")},linear-gradient(#43464f,#2b2d34 55%,#222329);border-color:#b08a4a}button:active:not(:disabled){background:linear-gradient(#1a1b20,#26282e)}button:focus-visible,.opt:focus-visible{outline:2px solid var(--gold);outline-offset:1px}
button.gold{background:${rivet("#4a3414")},linear-gradient(#d9b368,#b08542 50%,#8f6930);border-color:#e6c672;color:#1c1408;box-shadow:inset 0 0 0 2px #6a4c20,inset 0 0 0 3px #f0d08a55}button.gold .small{color:#3a2a10}button.gold:hover:not(:disabled){background:${rivet("#4a3414")},linear-gradient(#ecc87e,#c4974f 50%,#a27a3a);border-color:#ffe6a8}
.opt{background:#15161a;border-color:#4e3a32;border-radius:2px}.opt:hover{border-color:#8a6a3c}.opt.on,button.on{background:linear-gradient(#5c4a2a,#3a2f1c);color:#ffe9b8;border-color:var(--gold)}
.item,.trow,.crline,.v33d .row,.v33q{border-bottom-color:#2f3034}.tile{background:linear-gradient(#1f2024,#111216);border-radius:2px}.tile:hover{background:#27282c}
.v33t,.crrow{background:#15161a;border-color:#333438}.v33t:hover,.crrow:hover{background:#1f2024;border-color:#8a6a3c}.v33t.on,.crrow.on{background:#36301f;border-color:var(--gold)}.v33q:hover{background:#1f2024}.v33qx{background:#15161a}
.v33t canvas,.v33d canvas{background:#25262a}.say{background:#111216}.scene{border-color:#8a6a3c}
.bar{border-color:#4e3a32;background:#08090d}.st i{background:linear-gradient(#e6c672,#9a7434)}
#tip{background:#141519f7;border:1px solid var(--gold);outline:1px solid #141519;box-shadow:0 0 0 3px #5e463a,0 10px 28px #000a}#shopsel{background:#16171b;box-shadow:inset 0 0 0 3px #111216,inset 0 0 0 4px #8a6a3c66,0 8px 30px #000c}
#notes>div{background:#17181cf5!important;box-shadow:inset 0 0 0 2px #101115,inset 0 0 0 3px #8a6a3c55}
.tarot{display:block;font-family:${head};filter:drop-shadow(0 5px 8px #000a)}
.ptop{display:flex;justify-content:center;align-items:stretch;gap:12px;margin:2px 0 10px}.ptop canvas{width:120px;height:172px;background:radial-gradient(circle at 50% 36%,#454b57,#1b1c20 62%);border:1px solid #8a6a3c;border-radius:60px 60px 2px 2px;image-rendering:pixelated}.ptop .tarot{height:174px;width:auto}
.pathbox{display:grid;grid-template-columns:132px minmax(0,1fr);gap:18px;align-items:start}.pathbox .tarot{width:132px}@media(max-width:700px){.pathbox{grid-template-columns:1fr}}
.akc,.aks{min-height:158px}.akc{background:linear-gradient(#1b1c20,#111216);border:1px solid #8a6a3c;border-radius:5px;padding:11px 10px 9px;text-align:center;align-items:center;box-shadow:inset 0 0 0 3px #101115,inset 0 0 0 4px #8a6a3c66}
.akc:hover{border-color:var(--gold);box-shadow:inset 0 0 0 3px #101115,inset 0 0 0 4px #d0a95588,0 8px 18px #000b}.akc.fixed:hover{border-color:#8a6a3c;box-shadow:inset 0 0 0 3px #101115,inset 0 0 0 4px #8a6a3c66}
.akc .gl{width:46px;height:46px;border-radius:50%;background:#3a414e;color:#fbeecb;display:flex;align-items:center;justify-content:center;margin:2px 0 5px;box-shadow:0 0 0 2px #101115,0 0 0 3px #8a6a3c}.akc.art .gl{background:#4a2a72}.akc .n{font-family:${head};font-size:14.5px;line-height:1.15}.akc.fixed{justify-content:center}.aks{border-radius:5px;border-color:#5e463a}
.akghost{border-color:var(--gold)}
.tpc,.acard{background:#121317;border-color:#5e463a;border-radius:3px}.tpc{padding:9px 9px 11px;box-shadow:inset 0 0 0 3px #101115,inset 0 0 0 4px #8a6a3c55}.tpc canvas{background:radial-gradient(circle at 50% 40%,#454b57,#1b1c20 64%);border:1px solid #8a6a3c;border-radius:72px 72px 2px 2px;box-sizing:border-box}
.tscene{border-color:#8a6a3c}.tcap{background:#111216}.ttabs .tb{box-shadow:none}.ttabs .tb:hover:not(:disabled){background:none;color:var(--ink)}.tarr{background:#101115e0}
#battle{background:radial-gradient(ellipse at 50% 30%,#1d1e22,#05060a 74%)}.stage{box-shadow:0 0 0 1px #8a6a3c,0 0 0 4px #101115,0 0 0 5px #5a4028}
.card{background:linear-gradient(#191a1ef0,#0f1014f0);padding:12px 15px}.card::before{inset:1px;border:12px solid transparent;border-image:${frame('#8a6a3c','#5a402899')} 20 stretch}.card .nm b{font-family:${head};font-size:17px}
#order div,#wx{background:#121317e8}#order div.now{background:#54442a}.sk .k{top:5px;right:12px}.sk.artk{border-color:#8a72b0}
#bresult .box{background:#16171b}
body #title .svs{width:226px;padding:16px;text-align:center;background:#111216ee;border-color:#8a6a3c;box-shadow:inset 0 0 0 3px #101115,inset 0 0 0 4px #8a6a3c55}#title .svs .tarot{width:118px;margin:0 auto 12px}body #title .svs .sb{justify-content:center}
body #title h1{font-family:${head};color:#e0bb66}body #title .menu button{box-shadow:none;border-radius:0;font-family:${head};font-size:22px}body #title .menu button:hover:not(:disabled),body #title .menu button:focus-visible{border-left-color:var(--gold);background:linear-gradient(90deg,#c9a24a44,#c9a24a00)}
@media(prefers-reduced-motion:reduce){#fogbg *{animation:none!important}*{animation-duration:.01ms!important;transition-duration:.01ms!important}}`;(document.body||document.head).appendChild(st);
 // two wheels whose teeth meet, one more in the far corner, and the fog in front of them
 const cog=(n,ph,face)=>{const R=n*5,m=5,V=R+m+3,st=Math.PI*2/n,pt=(r,a)=>`${(r*Math.cos(a)).toFixed(1)} ${(r*Math.sin(a)).toFixed(1)}`;let d='',sp='';
  for(let i=0;i<n;i++){const a=ph+i*st;d+=`${i?'L':'M'}${pt(R-m,a-st*.3)}L${pt(R+m,a-st*.15)}L${pt(R+m,a+st*.15)}L${pt(R-m,a+st*.3)}`;}
  const k=face?12:6;for(let i=0;i<k;i++){const a=i*Math.PI*2/k;sp+=`M${pt(face?R*.7:R*.24,a)}L${pt(R*.8,a)}`;}
  return `<svg viewBox="${-V} ${-V} ${2*V} ${2*V}" fill="none" stroke="currentColor" stroke-width="1.6"><path d="${d}Z"/><circle r="${R*.86}"/><circle r="${R*.8}"/><circle r="${R*.24}"/><circle r="${R*.08}"/><path d="${sp}"/>${face?`<circle r="${R*.62}"/><path d="M0 0L${pt(R*.56,-1.1)}M0 0L${pt(R*.38,.5)}" stroke-width="3"/>`:''}</svg>`;};
 const put=(n,x,y,ph,t,dir,face)=>{const w=n*10+16;return `<div class="cog" style="right:${-x-w/2}px;top:${y-w/2}px;width:${w}px;height:${w}px;--t:${t}s;--r:${dir*360}deg">${cog(n,ph,face)}</div>`;};
 const th=2.3,A=48,C=20,pb=((th/(Math.PI*2/A))%1+1)%1,ph=th+Math.PI-(.5-pb)*Math.PI*2/C,D=(A+C)*5,app=$('app');
 if(app&&app.insertAdjacentHTML)app.insertAdjacentHTML('afterbegin',`<div id="fogbg" aria-hidden="true">${put(A,-70,150,0,480,1,1)}${put(C,-70+D*Math.cos(th),150+D*Math.sin(th),ph,200,-1)}<div class="cog" style="left:-130px;bottom:-150px;width:380px;height:380px;--t:360s;--r:360deg">${cog(36,0)}</div><div class="fog a"></div><div class="fog b"></div></div>`);}
