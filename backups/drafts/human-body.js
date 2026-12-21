// A regular human: 6.5 heads tall, limbs of fixed length, bent by solving each elbow and knee.
// Units are game pixels (6px). Feet at y 36, crown at y 4. Everyone faces right.
const UP=5.1,LOW=4.9,TH=7.4,SH=7.1;
function joint(ax,ay,bx,by,l1,l2,bend){let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||.01;const m=(l1+l2)*.995;if(d>m){bx=ax+dx*m/d;by=ay+dy*m/d;dx=bx-ax;dy=by-ay;d=m;}const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a));return [[ax+dx*a/d-dy*h/d*bend,ay+dy*a/d+dx*h/d*bend],[bx,by]];}
// hip shift, lean (radians), near and far hand from the shoulder, near and far foot [x, lift], coat flare
const POSES={
 idle:{n:[.3,9.7],f:[1.2,9.5]},brow:{n:[.2,9.7],f:[.6,-4.6],fb:1},fan:{lean:-.04,n:[-.6,9.5],f:[6.6,-2.6],fb:1},
 wind:{hip:[-1.6,.9],lean:-.2,n:[-6.6,-4.6],f:[7.6,1.2],feet:[[-5,0],[4.6,0]],fl:2,nb:1},throwA:{hip:[1.2,1.5],lean:.16,n:[-5,7],f:[9.6,-.6],feet:[[-7,0],[5.6,0]],fl:3},
 throwB:{hip:[2,2.2],lean:.3,n:[9.8,-.4],f:[-4.6,6.4],feet:[[-7.6,0],[7,0]],fl:4},aim:{hip:[.4,1],lean:.05,n:[-1.6,8.6],f:[9.9,-.7],feet:[[-5.2,0],[4.8,0]],fl:1},
 recoil:{hip:[-.8,1.2],lean:-.17,n:[-4.4,7],f:[7.2,-6],feet:[[-6,0],[4.8,0]],fl:3,fb:1},snap:{n:[-.2,9.7],f:[5.4,-5.2],fb:1},
 kick:{hip:[-.6,.4],lean:-.42,n:[-6,3.6],f:[5,4.4],feet:[[-1.4,0],[13.4,17.6]],fl:4},veil:{lean:.05,n:[4.2,-3.6],f:[1.2,9.4],fl:1,nb:-1},
 raise:{lean:-.05,n:[-5.4,-7.6],f:[5.8,-7.4],feet:[[-3,0],[2.8,0]],fl:2,nb:1,fb:1},pull:{hip:[-1.6,1.2],lean:-.2,n:[2.6,1.8],f:[4.2,.8],feet:[[-6,0],[4.4,0]],fl:3},
 curl:{n:[-4.6,-6],f:[6.2,-3.6],feet:[[-2.6,0],[2.6,0]],fl:1,nb:1,fb:1},bow:{hip:[-1.4,.3],lean:.62,n:[3,3.4],f:[-4.4,6.6],feet:[[-2,0],[2.4,0]],fl:1}};
const CAST={
 gent:{n:'Top hat',coat:'#434b66',vest:'#b08a40',tie:'#8a2030',pants:'#24242f',hair:'#2a1c1c',skin:'#dcb898',hat:'top',band:'#c9a24a',long:1,gloves:'#dcdce4'},
 bowler:{n:'Bowler, short coat',coat:'#5e4632',vest:'#6e7466',tie:'#2c4a5e',pants:'#34343e',hair:'#6a4426',skin:'#c89a78',hat:'bowler',band:'#3a2a20',long:0,gloves:'#c89a78'},
 lady:{n:'Woman',coat:'#6a2c40',vest:'#d8ccb8',tie:'#c9a24a',pants:'#33202c',hair:'#8a4a26',skin:'#e6c6aa',hat:'lady',band:'#d8a848',long:1,lady:1,gloves:'#ece6e0'},
 plain:{n:'No hat',coat:'#3c5a4c',vest:'#c8c0ac',tie:'#40362c',pants:'#2c2a2a',hair:'#1c181c',skin:'#a87c5c',hat:'none',band:'#000',long:1,gloves:'#a87c5c'}};
let WHO='gent';const seerCache={};
// five steps from one colour: shadows lean blue, lights lean warm
function ramp5(c){const n=parseInt(c.slice(1),16),q=[n>>16,n>>8&255,n&255],mix=(to,k)=>'#'+q.map((v,i)=>Math.round(v+(to[i]-v)*k).toString(16).padStart(2,'0')).join('');return [mix([10,9,24],.66),mix([14,14,34],.36),c,mix([255,238,214],.22),mix([255,246,232],.46)];}
function seer(name,who=WHO){const id=who+name;if(seerCache[id])return seerCache[id];
 const v=CAST[who],P=POSES[name],k=2,ox=20,oy=10,p=shift(Painter(43*k,48*k),ox*k,oy*k,k),R=c=>ramp5(c),dim=c=>{const r=ramp5(c);return [r[0],r[0],r[1],r[1],r[2]];};
 const coat=R(v.coat),coatF=dim(v.coat),pant=R(v.pants),pantF=dim(v.pants),skin=R(v.skin),hair=R(v.hair),boot=R('#1e1a20'),glove=R(v.gloves),hatC=R('#25252f'),[hx,hd]=P.hip||[0,0],L=P.lean||0,HY=20+hd;
 // T: a point on the upright torso, turned around the hip
 const T=([x,y,...r])=>[hx+x*Math.cos(L)-(y-20)*Math.sin(L),HY+x*Math.sin(L)+(y-20)*Math.cos(L),...r],TT=a=>a.map(T);
 const sn=T([-1.5,11.6]),sf=T([1.7,11.5]),nh=[sn[0]+P.n[0],sn[1]+P.n[1]],fh=[sf[0]+P.f[0],sf[1]+P.f[1]],[ne,nH]=joint(...sn,...nh,UP,LOW,P.nb||1),[fe,fH]=joint(...sf,...fh,UP,LOW,P.fb||1),feet=P.feet||[[-1.5,0],[1.7,0]];
 const arm=(s,e,h,r,g)=>{p.limb([[...s,1.55],[...e,1.25],[e[0]+(h[0]-e[0])*.82,e[1]+(h[1]-e[1])*.82,1.05]],r,{round:2});p.ell(h[0],h[1],.95,1.05,g,{round:1.5});};
 const leg=(i,r)=>{const [fx,up]=feet[i],a=[hx+(i?.8:-.7),HY],an=[fx,34.4-up],[kn,A]=joint(...a,...an,TH,SH,-1);p.limb([[...a,1.9],[...kn,1.5],[...A,1.1]],r,{round:2.5});
  if(up>4)p.poly([[A[0]-.4,A[1]-1.4],[A[0]+1.4,A[1]-3.4],[A[0]+2.2,A[1]-3],[A[0]+1.4,A[1]+1.2],[A[0]-.6,A[1]+1.2]],boot,{round:1.5});else p.poly([[A[0]-1.2,A[1]-1.6],[A[0]+1,A[1]-1.6],[A[0]+1.4,A[1]-.2],[A[0]+3,A[1]+.6],[A[0]+3,A[1]+1.6],[A[0]-1.2,A[1]+1.6]],boot,{round:1.5});};
 const fl=P.fl||0;
 arm(sf,fe,fH,coatF,glove);leg(1,pantF);leg(0,pant);
 if(v.lady){const kick=feet[1][1]>4;p.poly([[hx-2.4,HY-1.6],[hx+2.6,HY-1.6],[hx+(kick?8:3.6),HY+(kick?1:5)],[hx+(kick?7:4.6)+fl*.3,HY+(kick?6:12.6)],[hx-1,HY+13.4],[hx-4.4-fl*.8,HY+12.8],[hx-3.6-fl*.3,HY+5]],R(v.pants),{round:4});for(const q of [-2.4,0,2])p.line(hx+q*.6,HY+3,hx+q*1.5-fl*.3,HY+12,pant[1],1);}
 else if(v.long)p.poly([[hx-2.7,HY-1.5],[hx+2.7,HY-1.5],[hx+3.1+fl*.25,HY+7.4],[hx+1.2,HY+6.6],[hx+.6,HY+1.6],[hx-.4,HY+7.6],[hx-3.4-fl*.9,HY+9.2-fl*.35],[hx-3.4-fl*.3,HY+4]],coat,{round:3});
 // torso: shoulders wider than the waist
 p.poly(TT(v.lady?[[-3,10.8],[-1,10],[1.6,10],[3.1,11],[3.3,14],[2.1,17.6],[2.8,20.6],[-2.6,20.6],[-2,17.6],[-3,14]]:[[-3.5,10.9],[-1.2,10],[1.6,10],[3.4,11],[3.6,14.5],[2.8,18],[2.8,v.long?20.6:22],[-2.9,v.long?20.6:22],[-2.7,18],[-3.5,14.5]]),coat,{round:3.5});
 p.poly(TT([[.6,10.2],[2.6,10.2],[2.7,17.6],[1.7,18.8]]),R(v.vest),{round:1.5,seam:coat[0]});p.poly(TT([[.7,9.9],[2.3,9.9],[1.8,12.6]]),'#ece8dc',{seam:0});p.line(...T([1.6,10.4]),...T([1.8,12.4]),v.tie,1);p.line(...T([.2,10.6]),...T([1.4,18.4]),coat[3],1);p.px([T([2.2,14]),T([2.2,15.6])],'#fff0b0');
 // neck and head
 const H=([x,y])=>{const c=T([.5,9.6]),b=L*.35;return [c[0]+(x-.5)*Math.cos(b)-(y-9.6)*Math.sin(b),c[1]+(x-.5)*Math.sin(b)+(y-9.6)*Math.cos(b)];},HH=a=>a.map(H);
 p.limb([[...T([.3,10.6]),1],[...H([.5,8.4]),1]],dim(v.skin),{round:1.5});p.poly(HH([[-1.2,4.6],[.4,4],[2,4.5],[2.6,5.8],[2.9,6.9],[2.5,7.3],[2.4,8.4],[1.5,9.3],[.2,9],[-1.1,7.8]]),skin,{round:2});
 p.poly(HH([[-1.9,5.4],[-.9,4],[.8,3.6],[2.3,4.4],[2.4,5.1],[.6,5.2],[.1,6.7],[-.4,8.1],[-1.5,7.8]]),hair,{round:1.5,seam:0});if(v.lady)p.ell(...H([-2,7.4]),1.5,1.4,hair,{round:1.5});
 p.px([H([1.75,6.5]),H([2.35,6.5])],'#000000');p.px([H([1.6,5.95]),H([2.3,5.95])],hair[1]);p.px([H([1.9,8.2])],skin[0]);
 if(v.hat==='top'){p.poly(HH([[-1.7,.1],[2.3,.1],[2,4],[-1.5,4]]),hatC,{round:2});p.poly(HH([[-1.6,3],[2.1,3],[2.1,3.8],[-1.6,3.8]]),v.band,{seam:0});p.poly(HH([[-3,3.9],[3.7,3.9],[3.5,4.7],[-2.8,4.7]]),hatC,{round:1});}
 if(v.hat==='bowler'){p.ell(...H([.3,3.3]),2.4,2.3,hatC.map((c,i)=>ramp5('#3a2e2a')[i]),{round:2});p.poly(HH([[-2.8,3.6],[3.5,3.6],[3.2,4.4],[-2.6,4.4]]),ramp5('#3a2e2a'),{round:1});p.line(...H([-1.7,3.1]),...H([2.3,3.1]),v.band,1);}
 if(v.hat==='lady'){p.poly(HH([[-3.4,3.9],[-1.4,2],[2,2.2],[3.8,4.4],[-3,4.9]]),R(v.coat),{round:1.5});p.line(...H([-2,3.8]),...H([2.8,3.8]),v.band,1);p.poly(HH([[-1.4,2.6],[-4,.2],[-4.8,1.4],[-2.4,3.4]]),R('#e8dcc8'),{round:1.5});}
 arm(sn,ne,nH,coat,glove);const at=([x,y])=>[x*2,(y-36)*2];
 return seerCache[id]={g:p.done(),z:1,ax:ox*k,sink:(48-46)*k,near:at(nH),far:at(fH),head:at(H([1,6.6]))};}
