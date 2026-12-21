// ======================= VFX GALLERY (vfx-demo.html) =======================
const GAL=[
 ['Weapons & basics',[['atk_cane','Walking Cane'],['atk_gun','Revolver'],['guard','Guard'],['patch','Patch Up']]],
 ['Seer → Clown',[['vision','Spirit Vision'],['sense','Danger Sense'],['cards','Thrown Cards'],['acro','Acrobatics']]],
 ['Hunter → Provoker',[['trap','Set Trap'],['track','Track Prey'],['provoke','Provoke'],['mock','Mockery']]],
 ['Spectator → Telepathist',[['unsettle','Unsettle'],['reassure','Reassure'],['readmind','Read Minds'],['soothe','Soothe']]],
 ['Sailor → Folk of Rage',[['haymaker','Haymaker'],['sealegs','Sea Legs'],['fury','Fury'],['ragingblow','Raging Blow']]],
 ['Sleepless → Midnight Poet',[['nightwatch','Night Watch'],['darkstrike','Dark Strike'],['lullaby','Lullaby'],['verse','Calming Verse']]],
 ['Apprentice → Trickmaster',[['opendoor','Open Door'],['spiritsight','Spirit Sight'],['spark','Lightning Spark'],['flash','Flash']]],
 ['Marauder → Swindler',[['pilfer','Pilfer'],['weakspot','Opportunity'],['deceive','Deceive'],['silver','Silver Tongue']]],
 ['Sealed artifacts',[['glare','Mirror Glare'],['strangle','Strangle (Noose)'],['toll','Toll (Drowned Bell)'],['lash','Chain Lash (Shackle)'],['match','Strike a Match']]]
];
const GALSRC={fool:'a0',red:'a1',vis:'a2',tyrant:'a1',dark:'a2',door:'a0',error:'a2'};
function vfxGallery(){
 G=blankGame();save=()=>{};for(const k in U)delete U[k];FX2.length=0;weather='clear';SCENE='chapel';
 const looks=[{coat:'#2f4a6e',trim:'#c9c3b4',hat:'top',hair:'#3a2418',skin:'#e2c4a6',long:1},{coat:'#3a4a5a',trim:'#c8c8c8',hat:'cap',hair:'#1c1820',skin:'#c99a78',long:0},{coat:'#5a3a6e',trim:'#e0a0c0',hat:'bowler',hair:'#8a6a3a',skin:'#f0d0b0',long:1}];
 const ws=['cane','knife','revolver'];B={E:{},P:{},nums:[],over:null,order:[],oi:0,actor:null,loot:{money:0,mats:{},items:[]},round:1};
 looks.forEach((L,i)=>{const k='a'+i,pos=[[130,512],[250,500],[370,518]][i];U[k]=Object.assign(lookUnit(L,ws[i],pos[0],pos[1]),{key:k});B.P[k]={hp:40,max:40,mind:30,mmax:30,sp:20,msp:20,fx:{},m:{name:['Seer','Sailor','Spectator'][i],path:null}};});
 [['cultist','e0'],['murloc','e1'],['lostb','e2']].forEach(([id,k],i)=>{const M=MOBS[id],pos=[[690,506],[820,516],[960,502]][i];U[k]=Object.assign({x:pos[0],y:pos[1],flip:1,key:k},M.look);sizeUnit(U[k]);B.E[k]={id,n:M.n,seq:M.seq,hp:M.hp,max:M.hp,mind:M.mind,mmax:M.mind,atk:M.atk,spd:M.spd,fx:{},q:['strike','strike'],moves:M.moves};});
 setMode('battle');$('bbar').style.display='none';
 let g=$('gal');if(!g){g=document.createElement('div');g.id='gal';$('battle').appendChild(g);}
 g.innerHTML=`<div class="gtop"><b>VFX Gallery</b> <span class="small">Click any move. Numbers are for show; nobody gets hurt.</span> <select id="galScene" onchange="SCENE=this.value"><option>chapel</option><option>street</option><option>marsh</option><option>deck</option><option>reef</option><option>sewer</option></select> <button onclick="galAll()">Play all</button></div>`+
  GAL.map(([n,list])=>`<div class="grp"><div class="gn">${n}</div>${list.map(([id,l])=>`<button onclick="galPlay('${id}')">${l}</button>`).join('')}</div>`).join('');
 banner('VFX Gallery','#c9a24a');
}
let GALBUSY=false;
async function galPlay(id){if(GALBUSY)return;GALBUSY=true;try{
 for(const k in U){const u=U[k];u.down=0;u.dying=0;u.gone=0;u.fadeA=1;}for(const k in B.E)B.E[k].fx={};for(const k in B.P)B.P[k].fx={};
 if(id==='atk_cane'){const s=U.a0;melee(s,U.e1,'cane');await wait(1000);return;}
 if(id==='atk_gun'){const s=U.a2;revolver(s,U.e1);await wait(1150);return;}
 const a={id,...SKILLS[id]},path=Object.keys(PATHS).find(p=>PATHS[p].sk.flat().includes(id)),sk=path?GALSRC[path]:'a1';
 const src=id==='patch'?'a2':a.art?'a1':sk;B.actor=src;
 const tgs=a.tg==='foes'?['e0','e1','e2']:a.tg==='party'?['a0','a1','a2']:a.tg==='ally'?[src==='a0'?'a1':'a0']:a.tg==='self'?[src]:['e1'];
 const dst=tgs[0],v=playVfx(a.vfx,U[src],U[dst],a,tgs);
 if(a.hit){const times=v.impact||[v.ms*.6];tgs.forEach(t2=>times.forEach((ms,j)=>at(ms,()=>{const c=a.hit.el==='mind';num(t2,String(a.hit.base+(j*2)),EL[a.hit.el],'',1);U[t2].hurt=c?10:16;})));}
 if(a.st)at(v.ms-150,()=>tgs.forEach(t2=>num(t2,a.st.lab||STATUS[a.st.k].n,STATUS[a.st.k].c)));
 if(a.heal)at(v.ms-200,()=>tgs.forEach(t2=>num(t2,'+'+(a.heal.hp||a.heal.mind),a.heal.hp?EL.heal:EL.mind)));
 banner(a.n,'#c9a24a');await wait(v.ms+250);}finally{GALBUSY=false;}}
async function galAll(){for(const [,list] of GAL)for(const [id] of list){await galPlay(id);await wait(300);}}
