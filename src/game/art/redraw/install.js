// Puts every redrawn creature into the game. NEWART comes from the files in this folder.
for(const id in NEWART){if(!MOBS[id])continue;const old=MOBS[id].look||{},key='new_'+id;
 MODELS[key]=()=>({w:1,h:1,lift:NEWART[id].lift||0,c:[]});
 MOBS[id].look={hound:1,model:key,col:old.col||old.coat||'#808080',eyec:'#000000',redraw:id,noShadow:NEWART[id].shadow===0};delete MOBPV[id];}
// bosses and Seq 6+ switch to their attack drawing while they act
const _spriteRedraw=sprite;sprite=function(u,f){const n=u.redraw&&NEWART[u.redraw];if(!n)return _spriteRedraw(u,f);if(n.pick)return n.pick(u);
 const pose=(n.hi||MOBS[u.redraw].boss)&&u.key&&CURMV&&CURMV.k===u.key?'attack':'idle',e=B&&B.E&&B.E[u.key],open=!!(e&&e.phase2),key='NEW'+u.redraw+pose+(open?'open':'')+(MOBS[u.redraw].rogue?(u.coat||'')+(u.eye||''):'');if(SPR[key])return SPR[key];
 const g=n.draw(pose,u,open);return SPR[key]={d:{w:g[0].length,h:g.length,lift:n.lift||0,c:[]},n:gridCanvas(g),wh:gridCanvas(g,'white'),sl:gridCanvas(g,'sil')};};
