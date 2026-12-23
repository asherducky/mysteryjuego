// ======================= v12: Sequence 6 for all 13 pathways (LotM wiki formulas) =======================
// ---- new statuses ----
Object.assign(STATUS,{
 bleed:{g:'♦',c:'#d02030',n:'Bleeding',d:'Loses 6% of max HP each round.',u:'rounds'},
 turret:{g:'⚙',c:'#e0a060',n:'Clockwork Turret',d:'Fires at a foe at the end of each round.',u:'rounds'},
 faceless:{g:'☺',c:'#c8d0c0',n:'Faceless',d:'Enemies can\'t tell you apart: they often strike their own allies.',u:'rounds'}});
const DOTK=['bleed'];
const _v9RoundV12=v9Round;v9Round=function(){_v9RoundV12();if(!B||B.over)return;
 for(const [k,e] of [...Object.entries(B.E),...Object.entries(B.P)]){if(e.hp<=0||e.gone)continue;
  for(const d of DOTK)if(e.fx[d]>0){const v=Math.max(3,Math.round(e.max*.08));applyHit(k,{h:v,el:'phys',sub:STATUS[d].n.toLowerCase(),dot:1});const b=bodyOf(U[k]);
   for(let i=0;i<6;i++)fx2({k:'ember',x:b.x+(Math.random()-.5)*30,y:b.y,vx:(Math.random()-.5)*2,vy:1,life:22,col:'#c01020'});if(--e.fx[d]<=0)delete e.fx[d];}
  if(!isFoe(k)){if(e.fx.faceless&&--e.fx.faceless<=0)delete e.fx.faceless;
   if(e.fx.turret>0){const t=aliveE();if(t.length){const tg=rand(t),src=U[k],d=U[tg],b=bodyOf(d),x0=src.x-faceOf(src)*50,y0=src.y-40;
     fx2({k:'pix',r:'gear',pal:{k:'#4a3020',w:'#e0a060'},x:x0,y:y0-30,life:30,s:3});for(let i=0;i<3;i++)at(i*90,()=>{fx2({k:'beam',x0,y0:y0-20,x1:b.x,y1:b.y,col:'#ffd080',life:6});fx2({k:'shock',x:b.x,y:b.y,col:'#ffd080',r0:4,r1:22,life:10,w:2});});
     at(200,()=>{if(B&&!B.over&&B.E[tg].hp>0)applyHit(tg,{h:e.turretD||8,el:'phys',sub:'turret'});});}
    if(--e.fx.turret<=0)delete e.fx.turret;}}}};
// enemy-side handling: sleep skips the turn, corruption turns it on its allies, Faceless makes it miss you for its friends
const _enemyActV12=enemyAct;enemyAct=async function(k){const e=B.E[k];
 if(!e.fx.frenzy&&aliveP().some(x=>B.P[x].fx.faceless)&&aliveE().length>1&&Math.random()<.45)e.fx.frenzy=1;
 return _enemyActV12(k);};
// ---- Seq 6 data per pathway ----
const S6={
 fool:{d:'Faceless: change your face, body and voice into anyone\'s, down to the bones.',caps:{phy:15,end:15,mnd:22,spi:30,spd:22},
  sk:{thousandfaces:{n:'Thousand Faces',sp:9,tg:'foes',tag:'Turn · All',d:'Wear the face of their friend. Every foe 55% to strike its own side',st:{k:'frenzy',v:1,ch:.55},vfx:'thousandfaces'},
   facelessstep:{n:'Faceless',sp:7,tg:'self',tag:'Buff · Confuse',d:'You stop having a face. For 3 rounds foes often hit each other instead of you',st:{k:'faceless',v:3},also:{k:'sense',v:1},vfx:'facelessstep'}},
  acts:[['Wear 4 faces: use Thousand Faces 4 times','skill:thousandfaces',4],['Be nobody: win 4 fights','win',4]],
  main:{huntergland:['Mutated Pituitary Gland of a Thousand-Faced Hunter','organ','#8a6a5a','thousandhunter'],skinshadow:['Human-Skinned Shadow Characteristic','orb','#2a2a30','skinshadow']},extra:['hunterblood','Thousand-Faced Hunter Blood','vial','#a03030','thousandhunter']},
 red:{d:'Conspirer: plots within plots, fire ravens, and Flame Jumping between any two flames.',caps:{phy:24,end:21,mnd:19,spi:20,spd:22},
  sk:{fireravens:{n:'Flame Ravens',sp:8,tg:'foes',tag:'Medium Fire · All · Burn',d:'A flock of burning ravens, each one a plan: Burning 2',hit:{el:'phys',base:12,acc:100,sc:'spi'},st:{k:'bleed',v:2,lab:'Burning'},vfx:'fireravens'},
   conspiracy:{n:'Conspiracy',sp:7,tg:'foes',tag:'Expose · Reveal · All',d:'You planned for this fight last week: every foe exposed 2, revealed 2',st:{k:'exposed',v:2},also:{k:'revealed',v:2},vfx:'conspiracy'}},
  acts:[['Plot: use Conspiracy 4 times','skill:conspiracy',4],['Burn them out: use Flame Ravens 5 times','skill:fireravens',5]],
  main:{spidereyes:['Black Hunting Spider Composite Eyes','eye','#2a0a10','huntspider'],sphinxbrain:['Sphinx Brain','organ','#d0b070','sphinx']},extra:['spiderpoison','Black Hunting Spider Poison Gland','vial','#40a040','huntspider']},
 vis:{d:'Hypnotist: a word, a look, a swinging light, and their mind is yours to put to sleep.',caps:{phy:13,end:15,mnd:32,spi:24,spd:18},
  sk:{hypnosis:{n:'Hypnosis',sp:7,tg:'foe',tag:'Medium Mind · Sleep',d:'Look at the light. 80% it falls asleep for 2 rounds',hit:{el:'mind',base:10,acc:100,sc:'spi'},st:{k:'panic',v:2,ch:.8,lab:'Asleep'},vfx:'hypnosis'},
   masssuggest:{n:'Mass Suggestion',sp:10,tg:'foes',tag:'Medium Mind · All · Sleep',d:'Suggest it to all of them at once: 45% each falls asleep for 2 rounds',hit:{el:'mind',base:9,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.45,lab:'Asleep'},vfx:'masssuggest'}},
  acts:[['Hypnotise: put 5 foes to sleep with Hypnosis','skill:hypnosis',5],['Win 3 fights without losing any HP','clean',3]],
  main:{mindgland:['Adolescent Mind Dragon Pituitary Gland','organ','#8060c0','minddragon'],chimefruit:['Illusory Chime Tree Fruit','plant','#c0e0ff','chimetree']},extra:['dragonscale','Mind Dragon Scale','crystal','#a080e0','minddragon']},
 tyrant:{d:'Wind-blessed: the wind carries you, cuts for you, and tells you what\'s coming.',caps:{phy:24,end:20,mnd:17,spi:24,spd:28},
  sk:{windblades:{n:'Wind Blades',sp:8,tg:'foes',tag:'Heavy Physical · All · Bleed',d:'Gale knives through the whole line: Bleeding 2',hit:{el:'phys',base:13,acc:95,sc:'spi'},st:{k:'bleed',v:2},vfx:'windblades'},
   galestep:{n:'Ride the Wind',sp:7,tg:'party',tag:'Evasion · Party',d:'The wind lifts all of you: party dodges the next attack',st:{k:'sense',v:1},vfx:'galestep'}},
  acts:[['Be the wind: use Wind Blades 5 times','skill:windblades',5],['Win 2 fights in rain or storm','wet',2]],
  main:{falconfeather:['Blue Shadow Falcon Crystal Feathers','plant','#4080e0','bluefalcon'],condoreye:['Dragon-Eyed Sea Condor Eyeballs','eye','#e0c040','seacondor']},extra:['falconbone','Blue Shadow Falcon Bone','organ','#a0b0d0','bluefalcon']},
 dark:{d:'Soul Assurer: Requiems that calm the living and the dead, and a hold on souls that won\'t rest.',caps:{phy:17,end:20,mnd:26,spi:28,spd:17},
  sk:{requiem:{n:'Requiem',sp:9,tg:'foes',tag:'Heavy Mind · All · Sleep',d:'Sing them to rest: 35% each sleeps 2 rounds',hit:{el:'mind',base:12,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.35,lab:'Asleep'},vfx:'requiem'},
   soulward:{n:'Soul Assurance',sp:8,tg:'party',tag:'Ward · Restore Mind',d:'Hold every soul in place: party Ward 14, +14 Mind',heal:{mind:14},st:{k:'ward',v:14},vfx:'soulward'}},
  acts:[['Sing: use Requiem 4 times','skill:requiem',4],['Win 3 fights in the dark (fog)','fog',3]],
  main:{shepherdcrystal:['Rotten Shepherd Spirit Crystal','crystal','#80a080','rotshepherd'],sleeperskull:['Exotic Deep-Sleeper Skull','organ','#c8c0b0','deepsleeper']},extra:['shepherdpus','Rotten Shepherd Pus','vial','#8aa060','rotshepherd']},
 door:{d:'Scribe: record any Beyonder power you\'ve seen, and spend the record later.',caps:{phy:13,end:15,mnd:24,spi:30,spd:22},
  sk:{record:{n:'Record',sp:8,tg:'foe',tag:'Random · Another Pathway',d:'Spend a recorded power from another pathway. You never know which page opens',custom:'record',vfx:'record'},
   mirrorrec:{n:'Transcribe',sp:7,tg:'foe',tag:'Heavy · Its Own Power',d:'Write its own attack down, and read it back harder than it was written',custom:'mirror',vfx:'mirrorrec'}},
  acts:[['Record: use Record 6 times','skill:record',6],['Transcribe 3 foes','skill:mirrorrec',3]],
  main:{asmannbrain:['Complete Brain of an Asmann','organ','#c0a0c0','asmann'],wraithcurse:['Ancient Wraith Cursed Artifact','crystal','#6a6a8a','ancientwraith']},extra:['oldpages','Diary Pages Over 22 Years Old','plant','#d8c8a0',null]},
 error:{d:'Prometheus: steal Beyonder powers themselves, for a little while.',caps:{phy:17,end:17,mnd:24,spi:26,spd:28},
  sk:{stolenfire:{n:'Stolen Fire',sp:8,tg:'foe',tag:'Heavy Spirit · Steal Buffs',d:'Take its powers for your own, then hit it with them',hit:{el:'spirit',base:14,acc:100,sc:'spi'},custom:'prometh',vfx:'stolenfire'},
   theftstr:{n:'Theft of Strength',sp:6,tg:'foe',tag:'Weaken · Self Rage',d:'Steal its strength: it is Weakened 3, you gain Rage 2',st:{k:'weak',v:3},custom:'theft',vfx:'theftstr'}},
  acts:[['Steal powers: use Stolen Fire 5 times','skill:stolenfire',5],['Steal strength 4 times','skill:theftstr',4]],
  main:{threadworm:['Crystal Threadworm','insect','#c0e0e0','threadworm'],specterattach:['Cloaked Specter Attachment','orb','#4a4060','cloakspecter']},extra:['specterpowder','Cloaked Specter Residual Powder','vial','#6a6080','cloakspecter']},
 sun:{d:'Notary: what they notarize becomes true. Strengthen, weaken, or make void.',caps:{phy:22,end:24,mnd:21,spi:28,spd:15},
  sk:{notarize:{n:'Notarize: Strength',sp:9,tg:'party',tag:'Rage · Ward · Party',d:'Certified: your party is stronger. Rage 2, Ward 10',st:{k:'rage',v:2},also:{k:'ward',v:10},vfx:'notarize'},
   voidseal:{n:'Notarize: Void',sp:8,tg:'foe',tag:'Strip · Daze',d:'Its powers are hereby void: strips buffs, it loses its next turn',custom:'void',vfx:'voidseal'}},
  acts:[['Certify: use Notarize: Strength 4 times','skill:notarize',4],['Void 4 foes','skill:voidseal',4]],
  main:{elderroots:['Crystallised Roots of the Tree of Elders','plant','#e0c060','elderstree'],pactfeather:['Spirit Pact Bird Feathers','plant','#fff0a0','pactbird']},extra:['goldsunflower','Golden-Rimmed Sunflower','plant','#ffd040',null]},
 dem:{d:'Pleasure: desire as a weapon. They lose themselves, and nothing feels like pain.',caps:{phy:21,end:19,mnd:24,spi:26,spd:26},
  sk:{rapture:{n:'Rapture',sp:9,tg:'foes',tag:'Heavy Mind · All · Daze',d:'Pleasure so sharp they forget to fight: 55% each loses a turn',hit:{el:'mind',base:12,acc:100,sc:'spi'},st:{k:'panic',v:1,ch:.55,lab:'Enraptured'},vfx:'rapture'},
   widowsilk:{n:'Black Widow Silk',sp:7,tg:'foe',tag:'Medium Physical · Bind · Bleed',d:'Silk that cuts: it\'s bound, and Bleeding 3',hit:{el:'phys',base:11,acc:100,sc:'spi'},st:{k:'panic',v:1,lab:'Bound'},also:{k:'bleed',v:3},vfx:'widowsilk'}},
  acts:[['Enrapture: use Rapture 4 times','skill:rapture',4],['Bind 4 foes in silk','skill:widowsilk',4]],
  main:{succubuseyes:['A Pair of Succubus Eyes','eye','#ff60a0','succubus'],silkgland:['Black Widow Spider Silk Gland','organ','#1a1018','blackwidow']},extra:['succubushair','Succubus Hair','plant','#a02060','succubus']},
 hermit:{d:'Scrolls Professor: spells sealed into scrolls, ready to tear open in a heartbeat.',caps:{phy:15,end:15,mnd:24,spi:32,spd:19},
  sk:{scrollbarrage:{n:'Scroll Barrage',sp:9,tg:'foe',tag:'3 Hits · Fire, Ice, Lightning',d:'Tear three scrolls at once. Each one is a different spell',custom:'barrage',vfx:'scrollbarrage'},
   sealedscroll:{n:'Sealed Scroll',sp:7,tg:'party',tag:'Ward · Party',d:'A protection scroll, prepared yesterday: party Ward 16',st:{k:'ward',v:16},vfx:'sealedscroll'}},
  acts:[['Use Scroll Barrage 5 times','skill:scrollbarrage',5],['Solve 2 investigations','case',2]],
  main:{treantheart:['Treant Priest Tree Heart','plant','#4a6a2a','treantpriest'],papereye:['Illusory Eye of a Paper Demon','eye','#f4efe4','paperdemon']},extra:['paperashes','Paper Demon Ashes','vial','#8a8070','paperdemon']},
 para:{d:'Artisan: they build Beyonder machines that work, and keep working.',caps:{phy:19,end:22,mnd:29,spi:22,spd:17},
  sk:{turret:{n:'Clockwork Turret',sp:9,tg:'self',tag:'Summon · 4 Rounds',d:'Set down a turret you built. It fires every round for 4 rounds',custom:'turret',vfx:'turret'},
   overclock:{n:'Overclock',sp:7,tg:'party',tag:'Rage · Party',d:'Tune everyone\'s gear past safe limits: party Rage 2',st:{k:'rage',v:2},vfx:'overclock'}},
  acts:[['Build: set down 4 turrets','skill:turret',4],['Win 3 fights in the wilds','wild',3]],
  main:{madmanbrain:['Four-Armed Madman Cerebrum','organ','#c08080','fourarmed'],furnacetinder:['Carnivorous Furnace Tinder','crystal','#ff6020','furnace']},extra:['furnaceash','Carnivorous Furnace Ashes','vial','#5a4a40','furnace']},
 hang:{d:'Rose Bishop: blood and flesh obey them. Wounds move from one body to another.',caps:{phy:15,end:17,mnd:26,spi:35,spd:17},
  sk:{bloodthorns:{n:'Blood Thorns',sp:9,tg:'foes',tag:'Medium Physical · All · Bleed',d:'Thorns of blood from the ground: Bleeding 3',hit:{el:'phys',base:10,acc:100,sc:'spi'},st:{k:'bleed',v:3},vfx:'bloodthorns'},
   fleshgraft:{n:'Flesh Transfer',sp:8,tg:'party',tag:'Heal · Party',d:'Move the wounds somewhere else: party +18 HP',heal:{hp:18},vfx:'fleshgraft'}},
  acts:[['Spread the rose: use Blood Thorns 5 times','skill:bloodthorns',5],['Heal your flock 4 times','skill:fleshgraft',4]],
  main:{fleshfungus:['Immortal Flesh Fungus','plant','#c06070','fleshfungus'],specterfrag:['Largest Fragment of a Vengeful Specter','crystal','#6a2a3a','vengespecter']},extra:['vine','Symbiotic Vine','plant','#6a8a3a','fleshfungus']},
 emp:{d:'Baron of Corruption: rules bend, people bend, and the system starts serving you.',caps:{phy:27,end:27,mnd:24,spi:18,spd:18},
  sk:{corrupt:{n:'Corrupt',sp:9,tg:'foe',tag:'Turn · 3 Rounds',d:'It works for you now. 70% it attacks its own side for 3 rounds',st:{k:'frenzy',v:3,ch:.7,lab:'Corrupted'},vfx:'corrupt'},
   decay:{n:'Decay',sp:8,tg:'foes',tag:'Medium Mind · All · Weaken',d:'Order rots: every foe Weakened 2, exposed 1',hit:{el:'mind',base:9,acc:100,sc:'spi'},st:{k:'weak',v:2},also:{k:'exposed',v:1},vfx:'decay'}},
  acts:[['Corrupt 4 foes','skill:corrupt',4],['Rot their order: use Decay 4 times','skill:decay',4]],
  main:{baboonnose:['Human-Faced Baboon Nose','organ','#c08a70','baboon'],corpseflower:['Rotting Corpse Flower','plant','#6a4a5a','corpseflower']},extra:['baboonblood','Human-Faced Baboon Blood','vial','#a03030','baboon']}};
STATUS.frenzy.n='Turned';
// stat caps, skills, recipes, characteristics, acting
for(const [p,o] of Object.entries(S6)){const P=PATHS[p];if(!P)continue;P.d[3]=o.d;P.caps[3]=o.caps;P.sk[3]=Object.keys(o.sk);Object.assign(SKILLS,o.sk);
 const main={};for(const [id,[n,ic,col]] of Object.entries(o.main)){MATS[id]=NM7(n,ic,col,'');main[id]=n;}
 const [xid,xn,xic,xcol]=o.extra;MATS[xid]=NM7(xn,xic,xcol,'');RECIPE[p+6]={main,extra:xid};
 MATS['c_'+p+6]={n:`${P.seq[3]} Characteristic`,ic:['orb',P.eye],d:`Left behind by a Sequence 6 ${P.n} Beyonder. Replaces the main ingredients of the ${P.seq[3]} potion.`,char:1,sell:1100};
 ACTS[p][3]=o.acts.map(a=>AE(...a));}
// ---- Seq 6 creatures: one for each main ingredient ----
const C6=(n,hp,mind,atk,spd,moves,look,drop,o={})=>MB(n,6,hp,mind,atk,spd,moves,look,{drop,gold:60,...o});
Object.assign(MOBS,{
 thousandhunter:C6('Thousand-Faced Hunter',230,160,21,16,['claw','pounce','gaze'],LK('hound',{col:'#5a4a40',eyec:'#ffe0a0'}),[['huntergland',.5],['hunterblood',.6]]),
 skinshadow:C6('Human-Skinned Shadow',190,220,19,15,['drain','claw','curse'],LK('wraith',{col:'#2a2228',eyec:'#e0c0a0'}),[['skinshadow',.5]],{dodge:15}),
 huntspider:C6('Black Hunting Spider',210,150,22,18,['spit','web','claw'],LK('gemworm',{col:'#141014',eyec:'#ff2020'}),[['spidereyes',.5],['spiderpoison',.6]]),
 sphinx:C6('Sphinx',280,220,22,13,['riddle','claw','roar'],LK('lostb',{col:'#c8a870',eyec:'#40a0ff'}),[['sphinxbrain',.5]]),
 minddragon:C6('Adolescent Mind Dragon',260,260,21,15,['gaze','wave','claw'],LK('panther',{col:'#4a3a7a',eyec:'#ff80ff'}),[['mindgland',.5],['dragonscale',.6]]),
 chimetree:C6('Illusory Chime Tree',300,240,18,8,['chime','lash','spore'],LK('bramble',{col:'#8aa0c0',eyec:'#ffffff'}),[['chimefruit',.6]]),
 bluefalcon:C6('Blue Shadow Falcon',180,140,22,22,['dive','shriek','dive'],LK('parrot',{col:'#2a4a8a',eyec:'#c0e0ff'}),[['falconfeather',.5],['falconbone',.6]],{dodge:25}),
 seacondor:C6('Dragon-Eyed Sea Condor',230,160,23,18,['dive','gaze','shriek'],LK('parrot',{col:'#6a5a3a',eyec:'#ffd040'}),[['condoreye',.5]],{dodge:15}),
 rotshepherd:C6('Rotten Shepherd',260,240,20,11,['drain','wail','spore'],LK('wraith',{col:'#5a6a4a',eyec:'#c0ff80'}),[['shepherdcrystal',.5],['shepherdpus',.6]],{undead:1}),
 deepsleeper:C6('Exotic Deep-Sleeper',300,260,19,9,['lull','drain','curse'],LK('wraith',{col:'#3a3a5a',eyec:'#a0b8ff'}),[['sleeperskull',.5]]),
 asmann:C6('Asmann',240,240,20,14,['gaze','riddle','claw'],LK('lostb',{col:'#6a5a7a',eyec:'#e0a0ff'}),[['asmannbrain',.5]]),
 ancientwraith:C6('Ancient Wraith',200,280,21,15,['drain','wail','curse'],LK('wraith',{col:'#7a7a9a',eyec:'#ffffff'}),[['wraithcurse',.5]],{dodge:20,undead:1}),
 threadworm:C6('Crystal Threadworm',220,180,21,15,['burrow','web','spit'],LK('gemworm',{col:'#a0d0d0',eyec:'#ffffff'}),[['threadworm',.5]]),
 cloakspecter:C6('Cloaked Specter',200,250,21,17,['drain','claw','curse'],LK('wraith',{col:'#2a2040',eyec:'#ff60ff'}),[['specterattach',.5],['specterpowder',.6]],{dodge:20}),
 elderstree:C6('Tree of Elders Sapling',340,220,19,7,['lash','spore','ward'],LK('bramble',{col:'#8a7a30',eyec:'#ffe060'}),[['elderroots',.5]]),
 pactbird:C6('Spirit Pact Bird',170,200,20,20,['dive','chime','shriek'],LK('parrot',{col:'#e0c060',eyec:'#ffffff'}),[['pactfeather',.6]],{dodge:20}),
 succubus:C6('Succubus',220,240,22,17,['charm','claw','curse'],{...P_('#3a0a20','#ff60a0'),hat:'none',hair:'#2a0a14',long:1,fem:1,hs:'long'},[['succubuseyes',.5],['succubushair',.6]]),
 blackwidow:C6('Black Widow Spider',240,140,23,15,['web','spit','claw'],LK('gemworm',{col:'#0a0a0c',eyec:'#ff1030'}),[['silkgland',.5]]),
 treantpriest:C6('Treant Priest',360,220,20,7,['lash','chime','ward'],LK('bramble',{col:'#3a5a2a',eyec:'#a0ff60'}),[['treantheart',.5]]),
 paperdemon:C6('Paper Demon',190,240,21,17,['papercut','curse','gaze'],LK('wraith',{col:'#d8d0c0',eyec:'#202020'}),[['papereye',.5],['paperashes',.6]],{dodge:20}),
 fourarmed:C6('Four-Armed Madman',300,160,25,13,['charge','claw','roar'],LK('lostb',{col:'#8a6a6a',eyec:'#ff4040'}),[['madmanbrain',.5]]),
 furnace:C6('Carnivorous Furnace',340,160,22,8,['flamespit','charge','ward'],{model:'mound',hound:1,col:'#3a2a20',eyec:'#ff8020'},[['furnacetinder',.5],['furnaceash',.6]]),
 fleshfungus:C6('Immortal Flesh Fungus',320,200,19,8,['spore','lash','drain'],{model:'mound',hound:1,col:'#a05060',eyec:'#ffe0e0'},[['fleshfungus',.5],['vine',.6]]),
 vengespecter:C6('Vengeful Specter',210,260,22,16,['drain','wail','claw'],LK('wraith',{col:'#6a1a2a',eyec:'#ff2030'}),[['specterfrag',.5]],{dodge:20,undead:1}),
 baboon:C6('Human-Faced Baboon',240,180,22,17,['claw','shriek','pounce'],LK('lostb',{col:'#7a5a40',eyec:'#e0c0a0'}),[['baboonnose',.5],['baboonblood',.6]]),
 corpseflower:C6('Rotting Corpse Flower',280,220,19,7,['spore','lash','drain'],LK('bramble',{col:'#5a3a4a',eyec:'#c0ff40'}),[['corpseflower',.6]]),
 rogue6:MB('Rogue Beyonder',6,240,240,22,15,['strike','curse','strike'],P_('#1a1a22','#606070'),{rogue:6,gold:80})});
for(const k of Object.keys(S6))for(const [id,a] of Object.entries(S6[k].main)){const m=MOBS[a[3]];if(m)MATS[id].d=m.n+'s.';}
for(const k of Object.keys(S6)){const x=S6[k].extra;MATS[x[0]].d=x[4]&&MOBS[x[4]]?MOBS[x[4]].n+'s.':'Antique dealers.';}
// ---- Seq 6 zones ----
const Z6=(r,o)=>{REGIONS[r].locs.push({cnt:[2,3],dz:6,...o});};
Z6('tingen',{id:'t6',n:'Beneath Raphael Cemetery',d:'The Nighthawks seal this place for a reason. Old things sleep in the deep vaults.',pool:['rotshepherd','deepsleeper','ancientwraith','skinshadow','vengespecter','rogue6'],scene:'chapel'});
Z6('backlund',{id:'b6',n:'The Old Backlund Catacombs',d:'Under the East Borough, under the old city, under the one before that.',pool:['asmann','cloakspecter','paperdemon','threadworm','fourarmed','furnace','baboon','rogue6'],scene:'sewer'});
Z6('pritz',{id:'p6',n:'Bansy Harbor',d:'A harbor town gone wrong. Something in the bay looks up at the ships.',pool:['seacondor','bluefalcon','succubus','blackwidow','huntspider','thousandhunter','rogue6'],scene:'street'});
Z6('hornacis',{id:'h6',n:'The Hornacis Summit',d:'Above the clouds. The trees here are older than Loen and they still think.',pool:['minddragon','sphinx','chimetree','elderstree','treantpriest','pactbird','fleshfungus','corpseflower'],scene:'marsh'});
// ---- formulas: Backlund gathering sells Seq 7 (Bayam is closed) and Seq 6 ----
// rare stock: only the next formula someone in your party needs, at most one per restock, not every time
for(const f of Object.keys(VENUES.gather_backlund.formulas))if(/[76]$/.test(f))delete VENUES.gather_backlund.formulas[f];VENUES.gather_backlund.rare={};for(const p of PK){VENUES.gather_backlund.rare[p+7]=180;VENUES.gather_backlund.rare[p+6]=480;}
function venueRare(k){const v=VENUES[k];if(!v.rare||!G)return [];const want=G.party.filter(m=>!m.merc&&m.path&&v.rare[m.path+(m.seq-1)]&&!G.formulas[m.path+(m.seq-1)]).map(m=>m.path+(m.seq-1));
 if(!want.length)return [];const r=seeded(hashS(k+'r')+rotation()*197);if(r()>.35)return [];const f=want[Math.floor(r()*want.length)];return [[f,v.rare[f]]];}
Object.assign(VENUES.gather_backlund.pool,{oldpages:40,goldsunflower:60});
// groups: a fourth order at the top rank, for the Seq 6 formula
const FM6={night:'rotshepherd',storm:'seacondor',psy:'minddragon',dem:'succubus',aurora:'vengespecter',know:'paperdemon',steam:'furnace'};
for(const [f,mob] of Object.entries(FM6))if(FACS[f]&&MOBS[mob])FACS[f].m.push({n:'The deep work',d:`The ${FACS[f].ranks[3]}s trust you with a ${MOBS[mob].n}. Bring proof.`,mob,c:2});
// ---- customs ----
const _customV12=customMove;customMove=async function(a,k,tg,src,dst,tgs){const p=B.P[k];
 if(a.custom==='record'){const pool=PK.filter(x=>x!=='door').flatMap(x=>PATHS[x].sk[2]||[]).filter(x=>SKILLS[x]&&SKILLS[x].hit&&SKILLS[x].tg==='foe');const id=rand(pool),R=SKILLS[id];
  num(k,'Record: '+R.n,'#a0c8ff');const v=playVfx('record',src,dst,a,[tg]);await wait(v.ms);Object.assign(a,{hit:{...R.hit,base:Math.round(R.hit.base*1.15)},st:R.st,also:R.also,vfx:R.vfx,custom:null});return null;}
 if(a.custom==='mirror'){const E=B.E[tg],mv=MOVES[E.q[0]]||MOVES.strike,el=mv.el||'phys';const c=calc(E.atk*Math.min(1.6,mv.m||1)*1.3/(B.P[k].pow||1),el,'',tg,k);
  c.v=Math.min(c.v,Math.round(calc(30,el,'',tg,k,'spi').v/2));   // its power, through your hand: never more than a very heavy hit of your own
  const v=playVfx('mirrorrec',src,dst,a,[tg]);at(v.impact[0],()=>{if(B&&!B.over)applyHit(tg,el==='mind'?{m:c.v*2,sub:mv.n}:{h:c.v*2,el:'phys',sub:mv.n});});await wait(v.ms);return 'done';}
 if(a.custom==='prometh'){const E=B.E[tg],took=Object.keys(E.fx).filter(s=>['ward','rage','enraged','sense','guard'].includes(s));for(const s of took){p.fx[s]=E.fx[s];delete E.fx[s];}
  if(took.length)setTimeout(()=>num(k,'Stole '+took.map(s=>STATUS[s].n).join(', '),'#ff8040'),900);return null;}
 if(a.custom==='theft'){p.fx.rage=Math.max(p.fx.rage||0,2);setTimeout(()=>num(k,'Rage',STATUS.rage.c),1100);return null;}
 if(a.custom==='void'){const E=B.E[tg];const v=playVfx('voidseal',src,dst,a,[tg]);await wait(v.ms);for(const s of ['ward','rage','enraged','sense','guard','taunt'])delete E.fx[s];E.fx.panic=1;num(tg,'Void',STATUS.panic.c);return 'done';}
 if(a.custom==='barrage'){const v=playVfx('scrollbarrage',src,dst,a,[tg]);const els=[['phys','burn','Fire'],['spirit',null,'Ice'],['spirit',null,'Lightning']];
  els.forEach(([el,st,lab],i)=>at(v.impact[i],()=>{if(!B||B.over)return;const t=B.E[tg]&&B.E[tg].hp>0?tg:aliveE()[0];if(!t)return;const h=mkHits({el,base:9,acc:100,sc:'spi'},t,k)[0];h.sub=lab;applyHit(t,h);if(st&&h.h&&B.E[t]){B.E[t].fx.bleed=2;}}));await wait(v.ms);return 'done';}
 if(a.custom==='turret'){p.fx.turret=4;p.turretD=calc(10,'phys','blade',aliveE()[0]||tg,k,'spi').v;const v=playVfx('turret',src,src,a,[k]);await wait(v.ms);num(k,'Turret ready',STATUS.turret.c);return 'done';}
 return _customV12(a,k,tg,src,dst,tgs);};

