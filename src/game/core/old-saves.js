// ======================= old saves: people, quests and flags that are no longer in the game =======================
// v1.1 took out Elias Varre, Mrs. Crane and the raids. Professor Aldous is back in his study.
function mendSave(g){if(!g||!g.flags)return g;const F=g.flags;g.met=g.met||{};g.tp=g.tp||{};g.q=g.q||{};
 if(g.met.varre){g.met.aldous=1;g.tp.aldous=Math.max(g.tp.aldous||0,g.tp.varre||0);}
 if(g.stolen){g.money=(g.money||0)+(g.stolen.money||0);if(g.stolen.f){g.formulas=g.formulas||{};g.formulas[g.stolen.f]=1;}}
 delete g.stolen;delete g.raid;for(const f of ['vdeal','vofferN','betrayed','suspect','raid_tris','raid_dog','raid_varre','raid_revenge'])delete F[f];
 // Miss Hollis's bank quest and Dr. Merrow's first one shared the id bk1 until v1.2
 if(g.q.bk1&&!g.q.bkc1&&(F.bcredit||!g.met.merrow)){g.q.bkc1=g.q.bk1;if(!F.starlake)delete g.q.bk1;}
 for(const id in g.met)if(!CONTACTS[id])delete g.met[id];for(const id in g.tp)if(!CONTACTS[id])delete g.tp[id];for(const id in g.q)if(!QUESTS[id])delete g.q[id];
 for(const o of [g.kills,g.seen])if(o)for(const m of ['tris','devildog','varre'])delete o[m];
 return g;}
const _loadOld=load;load=function(n){const g=_loadOld(n);try{return mendSave(g);}catch(e){return g;}};
