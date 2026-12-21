// ======================= TITLE =======================
function titleScreen(){setMode('title');for(const k in U)delete U[k];weather='clear';SCENE='street';const sv=load();
 $('title').innerHTML=`<h1>MYSTERY JUEGO</h1><div class="menu">
 ${sv?`<button onclick="G=load();page('explore')">Continue · ${sv.party[0].name}</button>`:''}<button onclick="newCharacter()">New Game</button></div>`;}
function newMember(name,look,weapon){return {id:'me',name,look,weapon,body:'wool',acc:null,art:null,path:null,seq:0,dig:0,slots:[],trait:null,st:{phy:3,end:3,mnd:3,spi:0,spd:3}};}
function blankGame(){return {party:[newMember('Nameless',{coat:'#2f4a6e',trim:'#c9c3b4',hat:'bowler',hair:'#3a2418',skin:'#e2c4a6',long:1},'cane')],
 money:20,mats:{},items:[],seen:{},wins:0,wr:{},locw:{},merc:0,region:'tingen',met:{},unlocked:{},formulas:{},cd:{},deals:{}};}

