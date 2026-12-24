"""Joins src/game/*.js (in the order listed in src/game/order.txt) with the page and engine into index.html."""
import re,sys,os,shutil,subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
if len(sys.argv)<5:sys.argv=[sys.argv[0],'src/art-demo.html','src/battle-body.html','src/game/order.txt','index.html']
src=open(sys.argv[1],encoding='utf-8').read()
def rep(a,b):
    global src
    assert src.count(a)==1,a
    src=src.replace(a,b)
rep("for(const k in U){const u=U[k];X.fillStyle","for(const k in U){const u=U[k];if(u.gone>=1)continue;X.fillStyle")
rep("for(const k of['hunt','seer','spec','cult'])person(U[k],sil);hound(U.hound,sil);",
    "for(const k of Object.keys(U).sort((a,b)=>U[a].y-U[b].y)){const u=U[k];if(u.gone>=1)continue;CLX.globalAlpha=u.down?.35:1-(u.gone||0);u.model?drawModel(u,sil):u.hound?hound(u,sil):person(u,sil);}CLX.globalAlpha=1;")
rep("o=noirish()?.16:.07;","o=weather==='fog'?.34:.05;")
rep("if(noirish()){X.strokeStyle","if(weather==='fog'){X.fillStyle='rgba(170,175,188,.22)';X.fillRect(0,0,W,H);}if(weather==='rain'){X.strokeStyle")
rep("const dist=(tg.x-src.x)-(tg.hound?130:80);","const sgn=src.flip?-1:1,dist=(tg.x-src.x)-sgn*(tg.hound?130:80);")
rep("const h={x:tg.x-(tg.hound?60:20)","const h={x:tg.x-sgn*(tg.hound?60:20)")
src=src.replace("hurt(tg,","hurtHook(tg,")
rep("ui();requestAnimationFrame(frame);","")
rep("function backdrop(){","function backdrop(){if(typeof sceneDraw==='function'&&sceneDraw())return;")
rep("C=c=>ps.white?'#f4efe4':sil?'#07060a':c,col='#1a1622';","C=c=>ps.white?'#f4efe4':sil?'#07060a':c,col=u.col||'#1a1622';")
src=src.replace("rect(x-13*p,y-12*p-b,p,p,'#b04cff');rect(x-11*p,y-12*p-b,p,p,'#b04cff');","rect(x-13*p,y-12*p-b,p,p,u.eyec||'#b04cff');rect(x-11*p,y-12*p-b,p,p,u.eyec||'#b04cff');")
rep("const W=1056,H=500,","const W=1056,H=560,")
body=open(sys.argv[2],encoding='utf-8').read()
gdir=os.path.dirname(sys.argv[3])
order=[l.strip() for l in open(sys.argv[3],encoding='utf-8') if l.strip() and not l.startswith('#')]
lines,order=order,[l for l in order if l[0]!='!'] # lines starting with ! are written into the page as they are
found={os.path.relpath(os.path.join(d,f),gdir).replace(os.sep,'/') for d,_,fs in os.walk(gdir) for f in fs if f.endswith('.js')}
problems=[f'{f}: listed twice in order.txt' for f in {f for f in order if order.count(f)>1}]
problems+=[f'{f}: exists but is not in order.txt' for f in sorted(found-set(order))]+[f'{f}: in order.txt but missing' for f in order if f not in found]
if problems:sys.exit('BUILD STOPPED\n'+'\n'.join(problems))
logic=''.join(open(os.path.join(gdir,f),encoding='utf-8').read() if f[0]!='!' else f[1:]+'\n' for f in lines)
if shutil.which('node'):
    chk="const fs=require('fs'),vm=require('vm');let bad=0;for(const f of process.argv.slice(1))try{new vm.Script(fs.readFileSync(f,'utf8'),{filename:f})}catch(e){bad=1;console.error(e.stack.split('\\n').slice(0,5).join('\\n'))}process.exit(bad)"
    if subprocess.run(['node','-e',chk]+[os.path.join(gdir,f) for f in order]).returncode:sys.exit('BUILD STOPPED: fix the syntax error above')
src=re.sub(r"<body>.*?<script>","<body>\n"+body+"\n<script>",src,count=1,flags=re.S)
src=src.replace("</script>\n</body>","</script>\n<script>\n"+logic+"\n</script>\n</body>")
src=src.replace("<title>Art & VFX Style Demo</title>",'<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#121114"><title>Mystery Juego</title>')
open(sys.argv[4],'w',encoding='utf-8').write(src)
open('vfx-demo.html','w',encoding='utf-8').write(src.replace('<head>','<head><script>window.VFXDEMO=1</script>',1))
print("ok")
