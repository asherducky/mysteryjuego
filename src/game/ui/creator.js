// ======================= CHARACTER CREATOR =======================
let CC;
const rollTrait=()=>rand(Object.keys(STATS));
function newCharacter(){G=blankGame();CC={name:'',look:{...me().look},weapon:'cane',fresh:1,trait:rollTrait()};page('create');}
function editLook(){CC={name:me().name,look:{...me().look},weapon:me().weapon};page('create');}
function pCreate(){
 const L=CC.look,sw=(arr,key)=>arr.map(c=>`<span class="sw ${L[key]===c?'on':''}" style="background:${c}" onclick="CC.look.${key}='${c}';page()"></span>`).join('');
 AFTER.push(()=>{drawPreview('prev',{...lookUnit(L,CC.weapon,120,280),...gearVis({weapon:CC.weapon,body:'wool'})},1.25);const n=$('ccname');if(mPhone())return;n.focus();n.setSelectionRange(n.value.length,n.value.length);});
 return `<h2>${CC.fresh?'Create your character':'Edit looks'}</h2><p class="small">${CC.fresh?'You start as an ordinary person in Tingen: no Sequence, no allies. Every stat is capped at 5 (Spirit 0) until you drink a potion.':''}</p>
 <div class="grid2" style="grid-template-columns:1fr 360px;margin-top:14px"><div class="box">
 <h3 style="margin-top:0">Name</h3><input type="text" id="ccname" maxlength="16" placeholder="Name" value="${CC.name}" oninput="CC.name=this.value">
 ${CC.fresh?`<h3>Birth trait</h3><div style="display:flex;flex-wrap:wrap;gap:6px">${[...Object.keys(STATS),'all'].map(k=>`<span class="opt ${CC.trait===k?'on':''}" onclick="CC.trait='${k}';page()" title="${k==='all'?'+5% to every stat cap at every Sequence':`+20% to your ${STATS[k]} cap at every Sequence`}">${k==='all'?`${IC('cards',14)} Jack of All Trades`:`${IC(k,14)} Gifted ${STATS[k]}`}</span>`).join('')}</div><p class="small" style="margin-top:4px">${CC.trait==='all'?'+5% to every stat cap at every Sequence.':`+20% to your ${STATS[CC.trait]} cap at every Sequence${CC.trait==='spi'?' (from Sequence 9 on, since humans have none)':''}.`}</p>`:''}
 <h3>Coat</h3>${sw(COATS2,'coat')}<h3>Trim</h3>${sw(TRIMS2,'trim')}
 <h3>Hat</h3>${HATS2.map(h=>`<span class="opt ${L.hat===h?'on':''}" onclick="CC.look.hat='${h}';page()">${h}</span>`).join('')}
 <h3>Coat length</h3><span class="opt ${L.long?'on':''}" onclick="CC.look.long=1;page()">long</span><span class="opt ${!L.long?'on':''}" onclick="CC.look.long=0;page()">short</span>
 <h3>Hair</h3>${sw(HAIRS,'hair')}<h3>Skin</h3>${sw(SKINS,'skin')}
 ${CC.fresh?`<h3>Starting weapon</h3>${['cane','revolver','knife'].map(k=>`<span class="opt ${CC.weapon===k?'on':''}" onclick="CC.weapon='${k}';page()">${itemIcon(k,18)} ${ITEMS[k].n}</span>`).join('')}<p class="small">${itemDesc(CC.weapon)}</p>`:''}
 </div><div class="box" style="text-align:center"><canvas id="prev" width="300" height="380" style="width:300px;background:#2a2d35;image-rendering:pixelated"></canvas>
 <div style="margin-top:14px">${CC.fresh?`<button onclick="titleScreen()">Back to title</button> <button class="gold" onclick="finishCreator()">Begin</button>`:`<button onclick="page('party')">Cancel</button> <button class="gold" onclick="saveLook()">Save</button>`}</div></div></div>`;
}
function lookUnit(L,weapon,x,y){const w=ITEMS[weapon]||{};return {x,y,coat:L.coat,trim:L.trim,pants:'#22212a',hat:L.hat,hair:L.hair,skin:L.skin,eye:'#2a2030',acc:L.trim,long:L.long,cane:w.fx==='cane'?1:0,knife:w.fx==='knife'?1:0};}
function onCanvas(c,fn){const x=c.getContext('2d');x.imageSmoothingEnabled=false;const sv=CX;CX=x;try{fn(x);}finally{CX=sv;x.setTransform(1,0,0,1,0,0);}}
// render a preview canvas at the screen's real pixel density, so art pixels stay even under Windows display scaling
function crisp(c){if(!c.dataset.w){c.dataset.w=c.width;c.dataset.h=c.height;c.dataset.cw=c.clientWidth||c.width;c.dataset.ch=c.clientHeight||c.height;c.style.width=c.dataset.cw+'px';c.style.height=c.dataset.ch+'px';}
 const d=devicePixelRatio||1,W=Math.round(c.dataset.cw*d),H=Math.round(c.dataset.ch*d);if(c.width!==W)c.width=W;if(c.height!==H)c.height=H;return {w:+c.dataset.w,h:+c.dataset.h,k:W/c.dataset.w};}
function drawPreview(id,u,sc=1){const c=$(id);if(!c)return;const Q=crisp(c),s2=Math.max(1,Math.round(PX*sc*Q.k))/PX,ox=Math.round(u.x*(Q.k-s2)),oy=Math.round(u.y*(Q.k-s2));onCanvas(c,x=>{x.setTransform(1,0,0,1,0,0);x.fillStyle='#2a2d35';x.fillRect(0,0,c.width,c.height);
 x.setTransform(s2,0,0,s2,ox,oy);x.fillStyle='#1e2026';x.fillRect(-ox/s2,u.y,c.width/s2,60);person(u,false);});}
function finishCreator(){const m=me();m.name=(CC.name||'').trim()||'Nameless';m.look=CC.look;m.weapon=CC.weapon;m.trait=CC.trait;CC=null;save();page('explore');}
function saveLook(){const m=me();m.name=(CC.name||'').trim()||m.name;m.look=CC.look;save();page('party');}

