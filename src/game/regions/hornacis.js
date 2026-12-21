// ======================= v10c: Loen only (overseas shelved), Hornacis Mountains, green-and-blue map, groups you have to hear about =======================
// ---------- shelve overseas: data stays, for Sequence 6 later ----------
for(const k of ['bayam','sea']){REGIONS[k].hidden=1;REGIONS[k].later='Sequence 6';}
for(const k in ROUTES)if(/bayam|sea/.test(k))delete ROUTES[k];
const hiddenR=k=>!REGIONS[k]||REGIONS[k].hidden;
// ---------- Hornacis Mountains: the Intis border ----------
REGIONS.hornacis={n:'Hornacis Mountains',d:'The range on the Intis border. Smugglers\' roads, mountain beasts, and ruins the churches would rather nobody dug up. Sequence 8 and 7 dangers.',x:13,y:40,
 weather:{fog:12,rain:6,storm:5},
 locs:[{id:'hpass',n:'Hornacis Pass',d:'A smugglers\' road over the border. Bandit Beyonders and mountain beasts.',pool:['panther','raven','rogue8','prowler'].filter(m=>MOBS[m]),cnt:[2,3],scene:'marsh',dz:8,wmob:MOBS.treant?{fog:'treant'}:undefined},
       {id:'hruin',n:'Evernight Ruins',d:'What is left of a nation that worshipped the night. Its shadows still keep watch.',pool:['nshadow','hedgehog','salamander'].filter(m=>MOBS[m]),cnt:[2,3],scene:'chapel',dz:7}],
 contacts:[],town:{sky:'#38404a',bld:['#3a3834','#34302c','#3a3430','#30342e','#38342e'],fog:1}};
for(const l of REGIONS.hornacis.locs)if(!l.wmob)delete l.wmob;
MENTORS.hornacis=MENTORS.backlund;
Object.assign(ROUTES,{'tingen-hornacis':{cost:12,n:'Coach west through Sivellaus'},'backlund-hornacis':{cost:16,n:'Coach west'}});
LOEN_R.push('hornacis');
const _travelV10c=travel;travel=function(k){if(hiddenR(k)){toast('No ship will take you there yet.');return;}return _travelV10c(k);};
const _pageV10c=page;page=function(t){if(G&&hiddenR(G.region)){G.region='pritz';save();setTimeout(()=>toast('The overseas routes are closed for now. You are back in Pritz Harbor.'),50);}return _pageV10c(t);};

