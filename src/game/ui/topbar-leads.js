// ======================= v23: top bar never pushes the page sideways =======================
{const st=document.createElement('style');st.textContent='#nav{overflow-x:auto;overflow-y:hidden;scrollbar-width:none}#nav::-webkit-scrollbar{display:none}@media (max-width:1150px){#nav .tab{padding:15px 9px}}';document.head.appendChild(st);}

// ======================= v24: Backlund leads come from Backlund people; Varre keeps to Tingen =======================
Object.assign(QUESTS.vr2,{by:'clement',t:1,after:undefined,d:'"The papers say crowds in the East Borough keep tearing into each other for no reason. Somebody is whispering to them."'});
Object.assign(QUESTS.vr3,{by:'clement',t:2,after:'vr2'});
Object.assign(QUESTS.vr4,{by:'ivo',t:1,after:'iv1',d:'"Two of my couriers vanished near the sewers. Something with very sharp teeth, the beggars say."'});
Object.assign(QUESTS.vr5,{by:'ivo',t:2,after:'vr4'});
delete QUESTS.vr2.after;
Object.assign(QUESTS,{
 vr6:{by:'varre',t:1,after:'vr1',n:'An old friend\'s grave',d:'"Someone keeps digging at a friend\'s grave in Raphael Cemetery. Would you watch it for an old man?"',need:{kind:'win',loc:'cemetery',n:3},rw:{money:14,tp:3}},
 vr7:{by:'varre',t:2,after:'vr6',n:'A borrowed book',d:'"The university library has a book I lent them forty years ago. Something sits on it now."',need:{kind:'win',loc:'library',n:3},rw:{money:22,tp:3}}});

