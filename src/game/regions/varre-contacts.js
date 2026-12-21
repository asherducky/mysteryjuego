// ---------- text cleanup ----------
const CUT=[/Hover to compare with what \S+ has on\. Click to equip\./,/ · next: [^<]*/,/More as they trust you\./,/\d+ more as trust grows\./,/People you know\. Trust grows from their quests, visits and gifts, and opens what they offer\./,
 /They would take you\./,/Open to you, if you leave your current group\./,/· more opens as you rank up/,/Up to 3 fight at once; up to \d+ can travel with you\. Beyonder allies come from deals at gatherings and stay for good\. Mercenaries work on contracts counted in fights\./,
 /Each potion needs its novel main ingredients \(or a matching Beyonder Characteristic\), Purified Water, and one monster drop\. You also need the formula\./,/Digest fully for a guaranteed advance\. Failing wastes the ingredients and half your digestion\./];
function cleanTxt(){const root=$('page');if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const hit=[];let n;while(n=w.nextNode())if(CUT.some(re=>re.test(n.nodeValue)))hit.push(n);
 for(const t of hit){let v=t.nodeValue;for(const re of CUT)v=v.replace(re,'');t.nodeValue=v;const el=t.parentElement;if(el&&!el.textContent.trim()&&!el.querySelector('button,img,canvas,input'))el.remove();}}
// churches and societies on the contacts page: a button with their name
const _pPeopleV20=pPeople;pPeople=function(){let h=_pPeopleV20();if(FACV)return h;
 h=h.replace(/<h3>Churches and secret societies<\/h3><div class="grid3">/,'<h3>Churches and secret societies</h3><div style="display:flex;flex-wrap:wrap;gap:6px">');
 return h.replace(/<div class="box click" onclick="FACV='(\w+)';page\(\)"[^>]*>[\s\S]*?<\/p><\/div>/g,(m0,k)=>{const F=FACS[k],mine=G.fac&&G.fac.id===k;return `<button onclick="FACV='${k}';page()" style="color:${F.col};${mine?`border-color:${F.col}`:''}">${F.n}${mine?` <span class="small">· ${F.ranks[G.fac.rank]}</span>`:''}</button>`;});};
// ---------- the parasite strikes at Sequence 6; a fellow victim wants revenge ----------
checkBetrayal=function(){if(!G||G.flags.betrayed||!G.met.varre||trustOf('varre')<2)return;if(!G.party.some(m=>m.path&&m.seq<=6))return;G.flags.betrayed=1;G.flags.raid_varre=1;
 const cands=Object.keys(G.formulas).filter(f=>{const s=+f.slice(-1);return G.party.some(m=>m.path&&f.startsWith(m.path)&&s<m.seq);});
 if(G.flags.suspect){toast('Mr. Varre smiles at you across his study, and you see the second shadow move. You were ready. He leaves with nothing.');G.stolen=null;}
 else{const f=cands.length?rand(cands):null;const money=Math.round(G.money*.4*12)/12;G.money-=money;if(f)delete G.formulas[f];G.stolen={money,f};
  toast(`Mr. Varre is gone. So is ${cash(money)}${f?` and your ${PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]} formula`:''}. His study is empty, as if nobody ever lived there.`);}
 const T=REGIONS.tingen.contacts,i=T.indexOf('varre');if(i>=0)T.splice(i,1);save();};
if(G&&G.flags&&G.flags.betrayed){const T=REGIONS.tingen.contacts,i=T.indexOf('varre');if(i>=0)T.splice(i,1);}
// ---------- new contacts ----------
const NEWC={
 crane:{r:'backlund',c:{n:'Mrs. Lydia Crane',role:'Widow, Backlund',meet:'"A kind old gentleman with a warm study? He took my husband\'s fortune and half his mind. You too, then."',req:()=>!!G.flags.betrayed,hint:''},
  p:{at:'bar',look:{coat:'#1a1a22',trim:'#6a6a7a',hat:'none',hair:'#3a2a20',skin:'#e8ccb0',long:1,fem:1},likes:['lily','rose','sapphire'],
   bio:['A widow in black who keeps a scrapbook of newspaper cuttings about one man.','Elias Varre has had nine names in forty years. She found six of them.','She doesn\'t want him caught. She wants him gone.'],svc:[]},
  q:{cr1:{t:0,n:'Nine names',d:'Mrs. Crane has a list of the names Varre used. Someone in the East Borough sold him papers. Lean on them.',need:{kind:'win',loc:'east2',n:4},rw:{money:20,tp:4}},
   cr2:{t:1,after:'cr1',n:'His old hands',d:'Varre always leaves rogue Beyonders behind him, people he used up. Find the ones at the Backlund docks.',need:{kind:'kill',mob:'rogue8',n:3},rw:{money:35,tp:4}},
   cr3:{t:2,after:'cr2',n:'Where he sleeps',d:'The trail ends in the old catacombs under Backlund. He keeps a nest there.',need:{kind:'win',loc:'b6',n:3},rw:{money:60,tp:3,flags:['raid_revenge']},note:'Opens the revenge raid. You will need Sequence 5 to survive it.'}}},
 hoyt:{r:'tingen',c:{n:'Mr. Wendell Hoyt',role:'Apothecary, Tingen',meet:'A thin apothecary with stained fingers who notices exactly which jars you look at.',req:()=>true,hint:''},
  p:{at:'apoth',look:{coat:'#3a4a3a',trim:'#c8c0b0',hat:'none',hair:'#6a5a4a',skin:'#e8ccb0',long:1},likes:['mbflower','star','illusion'],
   bio:['He runs the apothecary and says very little.','Once he trusts you he shows you the drawer under the counter: he is a Beyonder, and he knows where ingredients come from.','Track a formula in the Potions menu, then ask him about it.'],svc:[]},
  q:{hy1:{t:0,n:'Fresh specimens',d:'He wants Bewitching Larvae from the outskirts, for tinctures.',need:{kind:'kill',mob:'larva',n:3},rw:{money:8,tp:4}},
   hy2:{t:1,after:'hy1',n:'A bad batch',d:'Someone in the Misty Woods is selling poisoned "Beyonder" herbs under his name.',need:{kind:'win',loc:'woods',n:3},rw:{money:16,tp:4}}}},
 hollis:{r:'pritz',c:{n:'Miss Ada Hollis',role:'Shipping clerk, Pritz Harbor',meet:'She books passage on every ship leaving Pritz, and knows which captains come back.',req:()=>true,hint:''},
  p:{at:'bar',look:{coat:'#2a3a4a',trim:'#d8ccb0',hat:'none',hair:'#8a5a2a',skin:'#f0d0b0',long:1,fem:1},likes:['watch','pendant','lavos'],
   bio:['Liners to Bayam sail from Pritz. The Sonia Sea is further on, past Bayam. Use the map.','No captain takes passengers below Sequence 8. Ordinary people don\'t come back.','She keeps a list of ships that never returned. It is long.'],svc:[]},
  q:{ah1:{t:0,n:'Rats on the docks',d:'Smugglers keep breaking into the shipping office.',need:{kind:'win',loc:'pdocks',n:3},rw:{money:15,tp:4}},
   ah2:{t:1,after:'ah1',n:'Ink in the water',d:'Lavos Squid foul the moorings. Clear them so the liners can dock.',need:{kind:'kill',mob:'squid',n:4},rw:{money:25,tp:4}}}},
 brine:{r:'pritz',c:{n:'Old Tobias Brine',role:'Pearl diver, Pritz Harbor',meet:'A diver with ruined ears and a pearl he swears talks to him.',req:()=>(G.wr.pritz||0)>=3,hint:''},
  p:{at:'bar',look:{coat:'#3a3a2a',trim:'#8a8a70',hat:'wide',hair:'#c8c8c8',skin:'#a87850',long:1},likes:['conch','lavos','manhal'],
   bio:['Forty years under the Tide Flats.','He saw a Murloc wearing a diving helmet once. He hasn\'t been down since.','The pearl talks louder near Bansy.'],svc:[]},
  q:{tb1:{t:0,n:'Down where it\'s dark',d:'Murlocs nest under his old diving spot.',need:{kind:'kill',mob:'murloc',n:4},rw:{money:18,tp:4}},
   tb2:{t:1,after:'tb1',n:'The flats at low tide',d:'Clear the Tide Flats so he can dive one last time.',need:{kind:'win',loc:'pflats',n:3},rw:{money:28,tp:4}}}},
 amaya:{r:'bayam',c:{n:'Amaya',role:'Herbalist, Bayam',meet:'She sells jungle herbs from a stall and knows which ones are Beyonder ingredients.',req:()=>(G.wr.bayam||0)>=2,hint:''},
  p:{at:'bar',look:{coat:'#4a5a2a',trim:'#e0c060',hat:'none',hair:'#1a1a1a',skin:'#8a5a3a',long:1,fem:1},likes:['salamander','eldersfruit','sunflower'],
   bio:['Born in Bayam, trained by a Loen doctor, trusts neither.','She pays well for what the jungle grows on its dead.','She has seen the Sphinx in the rain. She doesn\'t talk about it.'],svc:[]},
  q:{am1:{t:0,n:'Panther pelts',d:'Black Panthers keep killing her gatherers.',need:{kind:'kill',mob:'panther',n:3},rw:{money:30,tp:4}},
   am2:{t:1,after:'am1',n:'Into the green',d:'Escort her gatherers through the Jungle Edge.',need:{kind:'win',loc:'jungle',n:3},rw:{money:45,tp:4}}}},
 kettle:{r:'bayam',c:{n:'Kettle',role:'Informant, Bayam',meet:'A boy of maybe fourteen who sells secrets by the ounce.',req:()=>(G.wr.bayam||0)>=1,hint:''},
  p:{at:'bar',look:{coat:'#5a4a30',trim:'#a08060',hat:'cap',hair:'#2a1a10',skin:'#a87850'},likes:['coin','watch','sapphire'],
   bio:['Nobody knows his real name.','He works for every crew and none of them.','He wants a ticket to Backlund and a new name.'],svc:[]},
  q:{kt1:{t:0,n:'Loose lips',d:'Pirate Beyonders found out he talks. Deal with them first.',need:{kind:'kill',mob:'pirate8',n:3},rw:{money:35,tp:4}},
   kt2:{t:1,after:'kt1',n:'The harbour at night',d:'Keep the harbour quiet while he moves a crate.',need:{kind:'win',loc:'bayport',n:4},rw:{money:50,tp:4}}}}};
for(const [k,o] of Object.entries(NEWC)){CONTACTS[k]={offers:[],...o.c};PEOPLE[k]=o.p;if(!REGIONS[o.r].contacts.includes(k))REGIONS[o.r].contacts.push(k);for(const [q,Q] of Object.entries(o.q))QUESTS[q]={by:k,...Q};}
// meet the apothecary by visiting his shop in Tingen
const _pApothV20=pApoth;pApoth=function(){if(G.region==='tingen'&&!G.met.hoyt){G.met.hoyt=1;save();setTimeout(()=>toast(`You met ${CONTACTS.hoyt.n}. ${CONTACTS.hoyt.meet}`),200);}return _pApothV20();};
// ingredient sources: only what Mr. Hoyt has told you
const _matWhereV20=matWhere;matWhere=function(k){if(k==='water'||(G.mwk&&G.mwk[k]))return _matWhereV20(k);return '<span style="opacity:.6">Unknown. Track the formula and ask an apothecary.</span>';};
function trackF(f){G.track=G.track===f?null:f;save();page();}
const _pPotionV20=pPotion;pPotion=function(){let h=_pPotionV20();return h.replace(/onclick="drink\('([a-z]+\d)'\)">Drink<\/button>/g,(m0,f)=>`${m0} <button style="margin-top:10px" ${G.track===f?'class="gold"':''} onclick="trackF('${f}')">${G.track===f?'Tracked':'Track'}</button>`);};
function askHoyt(){const f=G.track,r=RECIPE[f];if(!r||!can(2))return;G.money-=2;G.mwk=G.mwk||{};for(const k of [...Object.keys(r.main),r.extra,'c_'+f])G.mwk[k]=1;save();
 toast(`Mr. Hoyt writes on a slip of paper: where to find each ingredient of the ${PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]} potion. It's in your Potions menu now.`);page();}
const _pContactV20=pContact;pContact=function(){let h=_pContactV20();if(CON!=='hoyt')return h;const t=trustOf('hoyt'),f=G.track,r=f&&RECIPE[f];
 const nm=f?PATHS[f.replace(/\d/g,'')].seq[seqIdx(+f.slice(-1))]:'';const told=r&&[...Object.keys(r.main),r.extra].every(k=>G.mwk&&G.mwk[k]);
 const box=t<1?`<div class="box" style="margin-top:12px"><b>Under the counter</b><p class="small">He doesn't trust you yet.</p></div>`
  :`<div class="box" style="margin-top:12px"><b>Ask about ingredients</b>${f?`<p class="small">Tracking: ${nm}${told?' · he already told you':''}</p><button ${!told&&can(2)?'':'disabled'} onclick="askHoyt()">Ask about the ${nm} potion · ${cash(2)}</button>`:'<p class="small">Track a formula in the Potions menu first.</p>'}</div>`;
 const i=h.lastIndexOf('</div>');return h.slice(0,i)+box+h.slice(i);};
// ---------- the revenge raid: Sequence 5 only ----------
RAIDS.revenge={n:'The Parasite\'s Nest',where:'backlund',boss:'varre',scene:'chapel',lead:'raid_revenge',d:'Elias Varre, in the nest under Backlund. This time you can kill him, if you are strong enough. Sequence 5 needed.',rw:{money:400},needSeq:5};
const _raidFightV20=raidFight;raidFight=function(id,nm){const R=RAIDS[id];if(R&&R.needSeq&&!G.party.some(m=>m.path&&m.seq<=R.needSeq)){toast(`Nobody in your party would survive this yet. (Sequence ${R.needSeq})`);return;}return _raidFightV20(id,nm);};
