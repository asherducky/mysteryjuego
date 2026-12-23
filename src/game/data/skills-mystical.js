// ---- new moves ----
Object.assign(SKILLS,{
 messenger:{n:"Azik's Messenger",sp:3,tg:'foe',tag:'Medium Physical',d:'Blow the silent whistle: a messenger comes and strikes',hit:{el:'phys',base:11,acc:100},vfx:'messenger',art:1},
 travel:{n:'Travel',sp:0,tg:'self',tag:'Escape',d:'Step through the spirit world and leave the fight. No loot, no penalty',custom:'travel',vfx:'travel',art:1},
 wine:{n:'Drink Deep',sp:0,tg:'self',tag:'Restore',d:'+8 Spirit, +10 Mind. A second drink: −40% Speed',custom:'wine',vfx:'wine',art:1},
 keyphase:{n:'Through the Wall',sp:2,tg:'self',tag:'Evade',d:'Pass into the wall: dodge the next attack',st:{k:'sense',v:1},vfx:'keyphase',art:1},
 purify:{n:'Purify',sp:4,tg:'foes',tag:'Medium Spirit · All',d:'Costs 7% of your Mind. Double damage to undead',hit:{el:'spirit',base:9,acc:100},selfMind:7,custom:'holy',vfx:'purify',art:1},
 misfortune:{n:'Misfortune',sp:3,tg:'foes',tag:'Unlucky · All',d:'Foes −25% hit for 2 rounds. You are Unlucky for 1',st:{k:'unlucky',v:2},custom:'misfortune',vfx:'misfortune',art:1},
 pacify:{n:'Pacify',sp:3,tg:'foe',tag:'Daze',d:'70% it loses its next turn. 30% you do too',st:{k:'panic',v:1,ch:.7,lab:'Pacified'},custom:'pacify',vfx:'pacify',art:1},
 bugle:{n:'Sleep Melody',sp:4,tg:'foes',tag:'Sleep · All',d:'40% for each foe to fall asleep',st:{k:'panic',v:1,ch:.4,lab:'Asleep'},vfx:'bugle',art:1},
 steal:{n:'Steal Power',sp:3,tg:'foe',tag:'Steal',d:'Take every buff it has; you gain Rage for 2 rounds',custom:'steal',vfx:'steal',art:1},
 sunbrooch:{n:'Holy Light Summoning',sp:5,tg:'foe',tag:'Heavy Spirit',d:'A beam of holy light from the sky. Double damage to undead',hit:{el:'spirit',base:18,acc:100},custom:'holy',vfx:'sunlight',art:1},
 hungergraze:{n:'Graze',sp:3,tg:'foe',tag:'Medium Mind · Drain',d:'Pull at its soul and heal from it. Costs 12% of your HP unless a foe has died',hit:{el:'mind',base:12,acc:100},custom:'hungergraze',vfx:'graze',art:1},
 observe:{n:'Observe',sp:3,tg:'foe',tag:'Reveal · Debuff',d:'Read its body language: next moves shown, weak point exposed',st:{k:'revealed',v:2},also:{k:'exposed',v:1},vfx:'observe'},
 darkvision:{n:'Spirit Vision',sp:3,tg:'foe',tag:'Reveal',d:'High spirituality sees its spirit: revealed 3 rounds',st:{k:'revealed',v:3},vfx:'cross'},
 slip:{n:'Slip Through',sp:3,tg:'self',tag:'Evade',d:'Door Opening on yourself: dodge the next attack and Guard',st:{k:'sense',v:1},also:{k:'guard',v:1},vfx:'slip'}
});
STATUS.unlucky={g:'✕',c:'#8a7a9a',n:'Unlucky',d:'−25% hit.',u:'rounds'};
SKILLS.cards.n='Paper Daggers';SKILLS.cards.d='Slips of paper, thrown sharp as steel';
SKILLS.spark.n='Electric Shock';
PATHS.fool.d[1]='Body control, acrobatics, Danger Intuition, Paper Daggers.';
PATHS.vis.sk[0]=['observe','reassure'];PATHS.vis.d[0]='Sharper observation, inference and vision. Reads body language.';
PATHS.dark.sk[0]=['nightwatch','darkvision'];PATHS.dark.d[0]='High spirituality and Spirit Vision. Barely needs sleep, sees in the dark.';
PATHS.door.sk[0]=['opendoor','slip'];PATHS.door.d[0]='Door Opening: passes through doors and walls.';
PATHS.door.d[1]='Spells: Flash, Electric Shock, Fog, Wind, Freezing, Ignition.';
