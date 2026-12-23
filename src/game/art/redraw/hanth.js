// ===== The Demon of Hanth: a crowned priest, and what is left when he sheds the man =====
const hnGrid=([w,s])=>{const L='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',o=[],r=/([A-Za-z.])(\d*)/g,g=[];let m;while((m=r.exec(s))){const i=m[1]==='.'?null:HNPAL[L.indexOf(m[1])];for(let n=+(m[2]||1);n>0;n--)o.push(i);}for(let i=0;i<o.length;i+=w)g.push(o.slice(i,i+w));return g;};
const HNF=12,HNSRC={},HNSPR={},hnSrc=k=>HNSRC[k]||(HNSRC[k]=k==='man'?hnGrid(HNART.man).map(r=>r.reverse()):hnGrid(HNART.myth));   // the man is turned, so his flame is on the party's side
// one frame of a standing loop, bent from the picture: nothing is redrawn
function hnFrame(k,f){const S=hnSrc(k),h=S.length,w=S[0].length,a=f/HNF*6.2832,P=k==='man'?2:5,g=[],at=(x,y)=>S[y]&&S[y][x]||null;
 for(let y=-P;y<h+(k==='man'?0:P);y++){const row=[];for(let x=-P;x<w+P;x++){let c;
  if(k==='man'){const flame=x<12&&y<36;   // breath above the belt, the hem a beat behind, the flame on its own
   if(flame)c=at(x-Math.round(Math.sin(a*2+y*.45)*.9),y-Math.round(Math.sin(a)*1));
   else{const by=y<45?Math.round(.5+Math.sin(a)*.5):0,dx=y>52?Math.round(Math.sin(a-1.2-y*.05)*1.1*(y-52)/36):0;c=at(x-dx,y-by);if(!c&&by&&y>=44&&y<46)c=at(x,y);}
  }else{const far=Math.max(0,(x-55)/156),low=x<115?Math.max(0,(y-88)/54):0;   // the crown and face hold still, the cloak streams away from them
   c=at(x-Math.round(Math.sin(a-y*.11)*2.4*low),y-Math.round(Math.sin(a-x*.055)*4*far+Math.sin(a)*(x<=55?1:1)*.6));}
  row.push(c);}g.push(row);}
 return g;}
const hnSprite=(k,f)=>{const q=k+f;if(HNSPR[q])return HNSPR[q];const g=hnFrame(k,f);return HNSPR[q]={d:{w:g[0].length,h:g.length,lift:0,c:[]},n:gridCanvas(g),wh:gridCanvas(g,'white'),sl:gridCanvas(g,'sil')};};
const hnForm=u=>{const e=u.key&&B&&B.E&&B.E[u.key];return e&&e.shed?'myth':'man';};
// one picture per frame gets made while he stands, so neither loop stutters the first time round
const HNWARM=[];for(const k of ['myth','man'])for(let i=0;i<HNF;i++)HNWARM.push([k,i]);
NEWART.hanth={n:'The Demon of Hanth',k:1,w:60,h:88,hi:1,scene:'chapel',draw:()=>hnFrame('man',0),pick:u=>{const k=u.key?hnForm(u):'man';if(u.key){u.px=k==='man'?3:2;if(HNWARM.length)hnSprite(...HNWARM.pop());}return hnSprite(k,u.key?Math.floor(t*(k==='man'?6:9))%HNF:0);}};
