// ======================= v23: top bar never pushes the page sideways =======================
{const st=document.createElement('style');st.textContent='#nav{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}#nav::-webkit-scrollbar{display:none}@media (max-width:1150px){#nav .tab{padding:15px 9px}}';document.head.appendChild(st);}

// ======================= Backlund leads, from Backlund people =======================
Object.assign(QUESTS,{
 vr2:{by:'clement',t:1,n:'Riots in the East Borough',d:'"The papers say crowds in the East Borough keep tearing into each other for no reason. Somebody is whispering to them."',need:{kind:'win',loc:'east2',n:3},rw:{money:15,tp:3}},
 vr3:{by:'clement',t:2,after:'vr2',n:'The whisperers',d:'Everyone who started a riot had spoken to an acolyte first. Thin them out, and the streets go quiet.',need:{kind:'kill',mob:'acolyte',n:3},rw:{money:35,tp:3}},
 vr4:{by:'ivo',t:1,after:'iv1',n:'Missing near the docks',d:'"Two of my couriers vanished near the sewers. Something with very sharp teeth, the beggars say."',need:{kind:'win',loc:'sewer',n:3},rw:{money:25,tp:3}},
 vr5:{by:'ivo',t:2,after:'vr4',n:'The scent trail',d:'Bring hound fangs, so his tracker can tell which kennel the beasts came from.',need:{kind:'mat',mat:'fang',n:3},rw:{money:45,tp:3}},
 vr1:{by:'aldous',t:0,after:'a1',n:'Followed home',d:'His assistant keeps being followed home along Iron Cross Street. He would sleep better if someone looked into it.',need:{kind:'win',loc:'east',n:3},rw:{money:10,tp:3}},
 vr6:{by:'aldous',t:2,after:'a2',n:'A colleague\'s grave',d:'"Someone keeps digging at a colleague\'s grave in Raphael Cemetery. He was buried with his notes."',need:{kind:'win',loc:'cemetery',n:3},rw:{money:14,tp:3}},
 vr7:{by:'aldous',t:3,after:'vr6',n:'A borrowed book',d:'"The university library has a book of mine, lent out forty years ago. Something sits on it now."',need:{kind:'win',loc:'library',n:3},rw:{money:22,tp:3}}});
