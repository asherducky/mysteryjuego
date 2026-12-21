// ======================= ART: gear on characters =======================
const basePerson=person;
person=function(u,sil){
 if(u.model){try{drawModel(u,sil);}catch(e){artErr(e);}return;}if(!u.coat)return;
 const _eye=u.eye;u.eye='#0b0a0f';
 const fa=u.fadeA==null?1:u.fadeA;const ga=CX.globalAlpha;if(fa<1)CX.globalAlpha=ga*fa;
 basePerson(u,sil);
 const p=PX,ps=pose(u),f=u.flip?-1:1,x=u.x+ps.ox,bob=Math.round((Math.sin(t*2.2+u.x)+1)*.5)*p/3,top=u.y-bob+(ps.crouch||0),cy=top-20*p,C=c=>ps.white?'#f4efe4':sil?'#07060a':c;
 if(u.plates){for(let i=0;i<3;i++){rect(x-4*p,cy+1*p+i*2*p,3*p,p,C('#6a6a74'));rect(x+1*p,cy+1*p+i*2*p,3*p,p,C('#6a6a74'));}if(!sil)rect(x-4*p,cy+p,3*p,p/2,'#9a9aa4');}
 if(u.pendant){rect(x-p/2,cy+1*p,p,p,C(u.pendant));if(!sil)rect(x-p/2,cy,p/2,p,'#9a9aa8');}
 if(u.chain&&!sil){rect(x+p,cy+5*p,3*p,p/2,'#d8b040');rect(x+3*p,cy+5*p,p,p,'#e8c860');}
 // holstered guns, silver blades
 if(u.wpn==='revolver'||u.wpn==='heavyrev'){if(!(ps.gun&&ps.arm==='fwd')){const hx=f>0?x+3*p:x-5*p;rect(hx,cy+8*p,2*p,u.wpn==='heavyrev'?4*p:3*p,C('#3a2418'));rect(hx,cy+8*p,2*p,p,C('#4a4a54'));}}
 if(u.blade&&u._hand&&ps.weap){const h=u._hand;if(ps.arm==='up')rect(h.x-p/2,h.y-15*p,p,4*p,C('#e8ecf8'));else if(ps.arm==='fwd')rect(f>0?h.x+11*p:h.x-15*p,h.y-p,4*p,p,C('#e8ecf8'));}
 if(u.silver&&u._hand&&!sil){const h=u._hand;rect(h.x-p/2,h.y,p/2,p,'#ffffff');}
 // sealed artifact: a small orbiting glint
 if(u.artGlow&&!sil){const a=t*2.2+u.x,ox=Math.cos(a)*9*p,oy=Math.sin(a*1.3)*3*p;CX.save();CX.globalAlpha=.5+.3*Math.sin(t*5);rect(x+ox-p/2,cy-2*p+oy,p,p,u.artGlow);CX.globalAlpha=.2;rect(x+ox-p,cy-2*p+oy-p/2,2*p,2*p,u.artGlow);CX.restore();}
 CX.globalAlpha=ga;u.eye=_eye;
};
