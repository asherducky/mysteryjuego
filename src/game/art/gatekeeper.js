// ===== Amantha backdrops: snow, the ice cave, the Shuttered Gate. The Gatekeeper is in redraw/people.js, his halo in redraw/aura.js =====
const _sceneDraw58=sceneDraw;sceneDraw=function(){if(MODE!=='battle'||!['snow','ice','gate'].includes(SCENE))return _sceneDraw58();
 const peaks=(base,step,col,cap,sp,amp)=>{for(let i=-1;i<Math.ceil(W/step)+2;i++){const x0=i*step-((t*sp)%step),h=amp+((i*53+7)%5)*26;for(let k=0;k<h;k+=12){const w=Math.round(step*(1-k/h))+12;rect(x0+(step-w)/2,base-k-12,w,12,col);if(k>h-40)rect(x0+(step-w)/2+4,base-k-12,w-8,6,cap);}}};
 if(SCENE==='snow'){sky('#4e5a6a','#8a98a8','#b8c4d0');
  peaks(GY-60,210,'#6e7c8e','#dce4ee',.6,240);peaks(GY-20,150,'#465464','#c8d2de',1.6,150);
  for(let i=0;i<12;i++){const x=i*96+((i*41)%60)-((t*4)%96),h=110+(i*37%3)*30,by=GY+4;
   for(let k=0;k<5;k++){const w=60-k*11,y=by-30-k*(h/6);rect(x-w/2,y,w,h/6+4,'#1c2828');rect(x-w/2+4,y,w-8,5,'#d8e2ec');}rect(x-4,by-30,8,30,'#2a1e18');}
  rect(0,GY,W,H-GY,'#c8d2dc');rect(0,GY,W,6,'#e6eef6');
  for(let i=0;i<9;i++){X.fillStyle=i%2?'#dfe7ef':'#b4c0cc';X.beginPath();X.ellipse(60+i*130,GY+26+(i%3)*34,70,10,0,0,7);X.fill();}
  for(let i=0;i<14;i++)rect((i*83)%W,GY+18+(i*29)%96,i%3?6:12,i%3?4:6,'#4a5462');
  for(let i=0;i<60;i++){const x=((i*97+t*(14+i%5*4))%(W+40))-20,y=((i*61+t*(24+i%7*5))%H);rect(Math.round(x/3)*3,Math.round(y/3)*3,3,3,'rgba(240,246,255,.7)');}
 }else{sky('#06080e','#101a2a','#0a101a');
  for(let i=0;i<14;i++){const x=i*80-((t*2)%80),w=50+(i*17)%30,h=160+(i*41)%120;rect(x,GY-h,w,h,i%2?'#14202e':'#18283a');rect(x+6,GY-h,6,h,'#2a4a64');rect(x+w-10,GY-h+20,4,h-20,'#3a6a8a');}
  for(let i=0;i<30;i++){const x=(i*37)%W,h=20+(i*23)%60;for(let k=0;k<h;k+=6)rect(x+k/12,k,Math.max(2,10-k/6),6,k<h-6?'#2a4a64':'#9ac8e0');}
  if(SCENE==='gate'){const gx=W/2+120,gy=GY;rect(gx-150,gy-330,300,330,'#0a0e16');for(let k=0;k<330;k+=12)rect(gx-170,gy-k-12,20,12,k%24?'#1c2634':'#223040'),rect(gx+150,gy-k-12,20,12,k%24?'#1c2634':'#223040');
   rect(gx-170,gy-350,340,24,'#26344a');const pulse=.18+.08*Math.sin(t*2);X.fillStyle=`rgba(154,184,176,${pulse})`;X.fillRect(gx-150,gy-330,300,330);
   for(let i=0;i<8;i++)rect(gx-140+i*38,gy-320,6,320,'#141c28');for(let i=0;i<6;i++){const y=gy-60-((t*40+i*60)%300);rect(gx-120+(i*47)%240,y,4,4,'rgba(200,240,230,.7)');}}
  rect(0,GY,W,H-GY,'#1a2836');rect(0,GY,W,4,'#4a7a9a');for(let i=0;i<9;i++){rect(40+i*130,GY+20+(i%3)*34,90,3,'rgba(150,200,230,.35)');}
  for(let i=0;i<25;i++){const x=(i*91+t*8)%W,y=GY-40-((i*53+t*12)%(GY-40));rect(Math.round(x/3)*3,Math.round(y/3)*3,3,3,'rgba(160,220,255,.35)');}}
 if(dim){X.fillStyle=`rgba(5,4,12,${dim})`;X.fillRect(0,0,W,H);}return true;};
for(const l of REGIONS.amantha.locs)l.scene={afoot:'snow',apass:'snow',ahrolf:'snow',aglacier:'ice',aruins:'ice',agate:'gate'}[l.id]||l.scene;
const _rollWeather58=rollWeather;rollWeather=function(R,loc){const w=_rollWeather58(R,loc);return w==='blizzard'&&loc&&['ice','gate'].includes(loc.scene)&&!NEXTWX?'clear':w;};
