// ---- pathways (names, abilities and formulas from the LotM wiki) ----
const PATHS={
 fool:{n:'Fool',alias:'Seer Pathway',eye:'#c9a24a',
  seq:['Seer','Clown','Magician','Faceless','Marionettist','Bizarro Sorcerer','Scholar of Yore','Miracle Invoker','Attendant of Mysteries','Fool'],
  d:['Spirituality, intuition and memory grow; Spirit Vision and divination arts. Barely any physical gain.','Body control, acrobatics, controlled expressions, thrown cards.'],
  sk:[['vision','sense'],['cards','acro']],caps:[{phy:6,end:6,mnd:9,spi:12,spd:7},{phy:12,end:12,mnd:14,spi:20,spd:15}]},
 red:{n:'Red Priest',alias:'Hunter Pathway',eye:'#ff9a3c',
  seq:['Hunter','Provoker','Pyromaniac','Conspirer','Reaper','Iron-blooded Knight','War Bishop','Weather Warlock','Conqueror','Red Priest'],
  d:['Strength, agility, natural healing. Tracks by scent and faint footprints. Traps.','Provocation that makes targets lose composure.'],
  sk:[['trap','track'],['provoke','mock']],caps:[{phy:9,end:9,mnd:6,spi:8,spd:8},{phy:15,end:15,mnd:11,spi:12,spd:13}]},
 vis:{n:'Visionary',alias:'Spectator Pathway',eye:'#7fd0ff',
  seq:['Spectator','Telepathist','Psychiatrist','Hypnotist','Dreamwalker','Manipulator','Dream Weaver','Discerner','Author','Visionary'],
  d:['Sharper observation, inference and memory. Reads body language.','Reads deeper, into aura and Ether Body.'],
  sk:[['unsettle','reassure'],['readmind','soothe']],caps:[{phy:6,end:6,mnd:10,spi:12,spd:6},{phy:9,end:10,mnd:16,spi:20,spd:10}]},
 tyrant:{n:'Tyrant',alias:'Sailor Pathway',eye:'#60c0e0',
  seq:['Sailor','Folk of Rage','Seafarer','Wind-blessed','Ocean Songster','Cataclysmic Interrer','Sea King','Calamity','Thunder God','Tyrant'],
  d:['Great strength and balance, swims and breathes long underwater.','Rage that turns into raw strength.'],
  sk:[['haymaker','sealegs'],['fury','ragingblow']],caps:[{phy:9,end:9,mnd:7,spi:7,spd:7},{phy:15,end:15,mnd:10,spi:12,spd:12}]},
 dark:{n:'Darkness',alias:'Sleepless Pathway',eye:'#8a9aff',
  seq:['Sleepless','Midnight Poet','Nightmare','Soul Assurer','Spirit Warlock','Nightwatcher','Horror Bishop','Servant of Concealment','Knight of Misfortune','Darkness'],
  d:['Barely needs sleep, sees in the dark, grows stronger at night.','Poems that calm allies or put enemies to sleep.'],
  sk:[['nightwatch','darkstrike'],['lullaby','verse']],caps:[{phy:7,end:8,mnd:9,spi:10,spd:8},{phy:10,end:11,mnd:15,spi:18,spd:12}]},
 door:{n:'Door',alias:'Apprentice Pathway',eye:'#b0e0ff',
  seq:['Apprentice','Trickmaster','Astrologer','Scribe','Traveler','Secrets Sorcerer','Wanderer','Planeswalker','Key of Stars','Door'],
  d:['Door Opening: passes through walls. Spirit vision and ritual knowledge.','Small tricks: flame, lightning, flash, smoke, wind.'],
  sk:[['opendoor','spiritsight'],['spark','flash']],caps:[{phy:6,end:6,mnd:8,spi:12,spd:9},{phy:9,end:9,mnd:12,spi:20,spd:14}]},
 error:{n:'Error',alias:'Marauder Pathway',eye:'#e0e0a0',
  seq:['Marauder','Swindler','Cryptologist','Prometheus','Dream Stealer','Parasite','Mentor of Deceit','Trojan Horse of Destiny','Worm of Time','Error'],
  d:['Theft, sleight of hand and an eye for openings.','Charm and lies that other people believe.'],
  sk:[['pilfer','weakspot'],['deceive','silver']],caps:[{phy:7,end:6,mnd:8,spi:10,spd:9},{phy:10,end:9,mnd:12,spi:16,spd:15}]}
};
const PK=Object.keys(PATHS);
const FUTURE=[['Sun','Bard'],['White Tower','Reader'],['Hanged Man','Secrets Supplicant'],['Death','Corpse Collector'],['Twilight Giant','Warrior'],['Demoness','Assassin'],['Hermit','Mystery Pryer'],['Paragon','Savant'],['Wheel of Fortune','Monster'],['Mother','Planter'],['Moon','Apothecary'],['Abyss','Criminal'],['Chained','Prisoner'],['Black Emperor','Lawyer'],['Justiciar','Arbiter']];
const seqIdx=s=>9-s;
// every Sequence someone can reach right now, weakest first: 4 joins once a pathway has it (pathways/seq4.js)
const SEQS=()=>[9,8,7,6,5].concat(Object.keys(RECIPE).some(f=>f.endsWith('4'))?[4]:[]),topSeq=()=>SEQS().slice(-1)[0];
// long numbers, short: 12,400 is 12.4k
const shortN=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e4?(n/1e3).toFixed(1).replace('.0','')+'k':String(n);
