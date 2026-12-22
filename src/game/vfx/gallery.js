// ======================= VFX GALLERY (vfx-demo.html) =======================
const GAL=[
 ['Weapons & basics',[['atk_cane','Walking Cane'],['atk_gun','Revolver'],['atk_axe','Axe of Hurricane'],['atk_knell','Death Knell'],['guard','Guard'],['patch','Patch Up']]],
 ['Seer → Clown',[['vision','Spirit Vision'],['sense','Danger Sense'],['cards','Paper Daggers'],['acro','Acrobatics']]],
 ['Hunter → Provoker',[['trap','Set Trap'],['track','Track Prey'],['provoke','Provoke'],['mock','Mockery']]],
 ['Spectator → Telepathist',[['observe','Observe'],['reassure','Reassure'],['readmind','Read Minds'],['soothe','Soothe']]],
 ['Sailor → Folk of Rage',[['haymaker','Haymaker'],['sealegs','Sea Legs'],['fury','Fury'],['ragingblow','Raging Blow']]],
 ['Sleepless → Midnight Poet',[['nightwatch','Night Watch'],['darkvision','Spirit Vision (Sleepless)'],['lullaby','Lullaby'],['verse','Calming Verse']]],
 ['Apprentice → Trickmaster',[['opendoor','Open Door'],['slip','Slip Through'],['spark','Electric Shock'],['flash','Flash']]],
 ['Marauder → Swindler',[['pilfer','Pilfer'],['weakspot','Opportunity'],['deceive','Deceive'],['silver','Silver Tongue']]],
 ['Sequence 7 I',[['paperfig','Paper Figurine Substitute'],['airbullet','Air Bullet'],['fireball7','Fireball'],['firewall','Wall of Fire'],['frenzy','Frenzy'],['cue','Psychological Cue'],['waterwhip','Water Whip']]],
 ['Sequence 7 II',[['callrain','Call Rain'],['dreaminv','Dream Invasion'],['nightlimb','Nightmare Limbs'],['astro','Astrology'],['crystalball','Crystal Ball'],['decrypt','Decryption'],['superobs','Superior Observation']]],
 ['Sun',[['courage','Song of Courage'],['hymn','Hymn'],['lightburst','Burst of Light'],['holywater','Holy Water'],['holyoath','Holy Oath'],['sunlight','Holy Light Summoning']]],
 ['Demoness',[['mightyblow','Mighty Blow'],['shadowhide','Shadow Concealment'],['instigate','Instigation'],['discord','Sow Discord'],['blackflame','Black Flames'],['frost','Frost']]],
 ['Mystical items',[['messenger',"Azik's Messenger"],['holylight','Holy Light (Sun Brooch)'],['graze','Graze (Creeping Hunger)'],['steal','Steal Power (Tinder)'],['purify','Purify (Sun Emblem)']]],
 ['Mystical items II',[['bugle','Sleep Melody'],['pacify','Pacify (Hair Strands)'],['misfortune','Misfortune (Puppet)'],['keyphase','Master Key'],['wine','Bottomless Wine'],['travel','Travel (Bracelet)']]]
];
const GALSRC={sun:'a1',dem:'a2',fool:'a0',red:'a1',vis:'a2',tyrant:'a1',dark:'a2',door:'a0',error:'a2'};
// ---- gallery ----
GALSRC.hermit='a0';GALSRC.para='a1';GALSRC.hang='a2';GALSRC.emp='a1';
GAL.push(['Hermit',[['pry','Mystery Prying'],['hex','Witchcraft Hex'],['combatpry','Combat Prying'],['scholarguard','Studied Stance'],['arcanebolt','Arcane Bolt'],['wardsigil','Ward Sigil']]],
 ['Paragon',[['recall','Recall'],['nitro','Nitroglycerin'],['survival','Survival Kit'],['taboo','Ruin Taboo'],['appraise','Appraisal'],['relic','Relic Activation']]],
 ['Hanged Man',[['whisper','Secret Prayer'],['aurasense','Aura Sense'],['listen','Listen'],['madwhisper','Mad Whispers'],['shadowsummon','Summon Shadows'],['shadowcurse','Shadow Curse']]],
 ['Black Emperor',[['eloquence','Eloquence'],['loophole','Loophole'],['barbarian','Barbarous Blow'],['unbowed','Unbowed'],['bribeweak','Bribe: Weaken'],['bribecharm','Bribe: Charm']]]);
GAL.push(['Sequence 6 I',[['thousandfaces','Thousand Faces'],['facelessstep','Faceless'],['fireravens','Flame Ravens'],['conspiracy','Conspiracy'],['hypnosis','Hypnosis'],['masssuggest','Mass Suggestion'],['windblades','Wind Blades'],['galestep','Ride the Wind'],['requiem','Requiem'],['soulward','Soul Assurance'],['record','Record'],['mirrorrec','Transcribe'],['stolenfire','Stolen Fire']]],
 ['Sequence 6 II',[['theftstr','Theft of Strength'],['notarize','Notarize: Strength'],['voidseal','Notarize: Void'],['rapture','Rapture'],['widowsilk','Black Widow Silk'],['scrollbarrage','Scroll Barrage'],['sealedscroll','Sealed Scroll'],['turret','Clockwork Turret'],['overclock','Overclock'],['bloodthorns','Blood Thorns'],['fleshgraft','Flesh Transfer'],['corrupt','Corrupt'],['decay','Decay']]]);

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
 if(id==='atk_axe'){playVfx('axe',U.a1,U.e1);at(330,()=>{num('e1','9',EL.phys,'',1);U.e1.hurt=16;});await wait(1150);playVfx('axebolt',U.a1,U.e1);at(150,()=>num('e1','10',EL.spirit,'lightning',1));await wait(700);return;}
 if(id==='atk_knell'){playVfx('knell',U.a2,U.e1);[800,860,920].forEach((ms,j)=>at(ms,()=>{num('e1',String(6+j),EL.phys,'',1);U.e1.hurt=16;}));await wait(1400);return;}
 const a={id,...SKILLS[id]},path=Object.keys(PATHS).find(p=>PATHS[p].sk.flat().includes(id)),sk=path?GALSRC[path]:'a1';
 const src=id==='patch'?'a2':a.art?'a1':sk;B.actor=src;
 const tgs=a.tg==='foes'?['e0','e1','e2']:a.tg==='party'?['a0','a1','a2']:a.tg==='ally'?[src==='a0'?'a1':'a0']:a.tg==='self'?[src]:['e1'];
 const dst=tgs[0],v=playVfx(a.vfx,U[src],U[dst],a,tgs);
 if(a.hit){const times=v.impact||[v.ms*.6];tgs.forEach(t2=>times.forEach((ms,j)=>at(ms,()=>{const c=a.hit.el==='mind';num(t2,String(a.hit.base+(j*2)),EL[a.hit.el],'',1);U[t2].hurt=c?10:16;})));}
 if(a.st)at(v.ms-150,()=>tgs.forEach(t2=>num(t2,a.st.lab||STATUS[a.st.k].n,STATUS[a.st.k].c)));
 if(a.heal)at(v.ms-200,()=>tgs.forEach(t2=>num(t2,'+'+(a.heal.hp||a.heal.mind),a.heal.hp?EL.heal:EL.mind)));
 banner(a.n,'#c9a24a');await wait(v.ms+250);}finally{GALBUSY=false;}}
async function galAll(){for(const [,list] of GAL)for(const [id] of list){await galPlay(id);await wait(300);}}

if(window.VFXDEMO)location.hash==='#weapons'?weaponShow():vfxGallery();else titleScreen();requestAnimationFrame(frame);
