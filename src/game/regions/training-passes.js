// ======================= hall passes, better mentors further out, and a fighting style for every town =======================
{const q=(by,n,d,need)=>({by,t:0,n,d,need,rw:{tp:2,flags:[],txt:'training pass'},note:'Opens the training hall.'});
 Object.assign(QUESTS,{
  tp1:q('mags','A day on the docks','"One honest shift. If you can lift, you can train."',{kind:'job',n:1}),
  tp2:q('mercer','Earn your berth','"Two scraps out on the water with my flag up. Then you\'re crew."',{kind:'win',loc:'waters',n:2}),
  tp3:q('hollis','Character reference','"The navy wants proof you are useful. The flats need clearing. Twice should do."',{kind:'win',loc:'pflats',n:2}),
  tp4:q('hale','A respectable applicant','"The club admits people the East Borough speaks well of. Give it a reason to."',{kind:'win',loc:'east2',n:3}),
  tp5:q('cortez','Blood on the pier','"Three fights at the port. Win them where my people can see."',{kind:'win',loc:'bayport',n:3}),
  tp6:q('ingrid','The outer path','"Those who train here also keep the path open. Go down to the foothills and do so."',{kind:'win',loc:'afoot',n:3})});
 for(const r in HALLS)QUESTS[HALLS[r].q].rw.flags=['tp_'+r];}
MENTORS.sea=[...MENTORS.sea,{id:'scards',n:'Cards with the Crew',stat:'mnd',cost:4,gain:.7}];
MENTORS.pritz=[{id:'pdrill',n:'Navy Drill',stat:'phy',cost:8,gain:.9},{id:'prig',n:'Rigging Races',stat:'spd',cost:8,gain:.9},{id:'pcargo',n:'Loading Cargo',stat:'end',cost:-5,gain:.8,d:'Pays you 5 soli'},{id:'pchart',n:'Chart Room Lessons',stat:'mnd',cost:8,gain:.9},{id:'pstars',n:'Reading the Tides',stat:'spi',cost:12,gain:.9}];
MENTORS.amantha=[{id:'aice',n:'Breaking Ice',stat:'phy',cost:24,gain:1.5},{id:'aridge',n:'Ridge Runs',stat:'spd',cost:24,gain:1.5},{id:'asnow',n:'A Night in the Snow',stat:'end',cost:0,gain:1.4},{id:'asil',n:'Vow of Silence',stat:'mnd',cost:24,gain:1.5},{id:'avigil',n:'Night Vigil',stat:'spi',cost:32,gain:1.6}];
Object.assign(SKILLS,{
 st_pin:{n:'Belaying Pin',sp:0,cd:2,tg:'foe',tag:'Boarding · Weaken',d:'Across the forearm, hard. Weakened 2',custom:'wspec',wmul:1.2,acc:92,wk:['blunt','blade'],st:{k:'weak',v:2},style:'boarding'},
 st_deck:{n:'Clear the Deck',sp:0,cd:3,tg:'foes',tag:'Boarding · All · Daze',d:'Drive the whole line back: each foe 25% to lose its next turn',custom:'wspec',wmul:.65,acc:88,wk:['blunt','blade'],st:{k:'panic',v:1,ch:.25,lab:'Driven back'},style:'boarding'},
 st_harpoon:{n:'Harpoon Thrust',sp:0,cd:2,tg:'foe',tag:'Whaling · Heavy',d:'All your weight behind one point',custom:'wspec',wmul:1.9,acc:92,wk:['blade'],style:'whaling'},
 st_gaff:{n:'Find the Gap',sp:0,cd:2,tg:'foe',tag:'Whaling · Weak Point',d:'Feel for where the hide is thin: 2 Weak Points',custom:'wspec',wmul:.9,acc:96,wk:['blade'],st:{k:'weakpt',v:2},style:'whaling'},
 st_cross:{n:'Crossing Cuts',sp:0,cd:3,tg:'foe',tag:'Cutlass · 3 hits',d:'Left, right, and the one they never see',custom:'wspec',wmul:.6,n2:3,acc:88,wk:['blade'],style:'cutlass'},
 st_chum:{n:'Blood in the Water',sp:0,cd:3,tg:'foes',tag:'Cutlass · All · Bleed',d:'One long cut through all of them: Bleeding 3',custom:'wspec',wmul:.6,acc:90,wk:['blade'],st:{k:'bleed',v:3},style:'cutlass'},
 st_palm:{n:'Winter Palm',sp:0,cd:2,tg:'foe',tag:'Stillness · Sure hit · Daze',d:'An open hand, no wasted motion. Can\'t miss. 40% it loses its next turn',custom:'wspec',fist:1,base:10,acc:999,st:{k:'panic',v:1,ch:.4,lab:'Stilled'},style:'stillness'},
 st_thaw:{n:'Break the Ice',sp:0,cd:3,tg:'foe',tag:'Stillness · Heavy · Expose',d:'Wait. Wait. Now. Exposed 2',custom:'wspec',wmul:2.1,acc:94,st:{k:'exposed',v:2},style:'stillness'}});
Object.assign(STYLES,{
 whaling:{n:'Whaler\'s Craft',where:'sea',cost:120,d:'How Sonia hunts things bigger than its boats. Needs a blade.',moves:['st_harpoon','st_gaff']},
 boarding:{n:'Navy Boarding Drill',where:'pritz',cost:60,d:'For decks and other crowded places. Needs a cane or a blade.',moves:['st_pin','st_deck']},
 cutlass:{n:'Cutlass Dance',where:'bayam',cost:200,d:'Pirate fencing. Pretty, until it isn\'t. Needs a blade.',moves:['st_cross','st_chum']},
 stillness:{n:'Hermitage Stillness',where:'amantha',cost:400,d:'What the hermits do all winter. Works with any weapon.',moves:['st_palm','st_thaw']}});
// each borrows the motion of the move it is closest to
for(const [a,b] of [['st_pin','st_body'],['st_deck','sp_sweep'],['st_harpoon','sp_draw'],['st_gaff','st_vein'],['st_cross','st_flurry'],['st_chum','sp_sweep'],['st_palm','sp_hook'],['st_thaw','st_bind']])if(WS[b]&&!WS[a])WS[a]=WS[b];
{const st=document.createElement('style');st.textContent='.hpips{display:inline-flex;gap:4px;margin-right:8px;vertical-align:1px}.hpips i{width:9px;height:9px;transform:rotate(45deg);border:1px solid var(--gold)}.hpips i.on{background:var(--gold)}';document.head.appendChild(st);}
