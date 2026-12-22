"""Builds art-lab.html, a standalone page that plays every reworked move. It never touches the game.
python src/build_lab.py   (build index.html first: the characters and targets are read from it)"""
import os,json,subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/art-lab')
subprocess.run(['node','export-current.js'],check=True)
subprocess.run(['node','export-current.js','players'],check=True)
rd=lambda f:open(f,encoding='utf-8').read()
FX='../game/vfx/rework/'
# move files in the order they were made; the last pathway is shown first
FILES=[('fool','fool.js'),('fool','fool-more.js'),('tyrant','tyrant.js'),('vis','visionary.js'),('door','door.js'),('error','error.js'),('red','red.js'),('sun','sun.js'),('dark','dark.js'),('giant','giant.js'),('death','death.js'),('dem','demoness.js'),('hermit','hermit.js'),('para','paragon.js'),('hang','hanged.js'),('emp','emperor.js'),('just','justiciar.js'),('moon','moon.js'),('mother','mother.js'),('chain','chained.js'),('abyss','abyss.js'),('tower','tower.js'),('wheel','wheel.js')]
foes={}
for s in json.loads(rd('current.json')):
    if s['id'] in ('cultist','stonegiant'):
        rows=s['frames'][0];w=max(map(len,rows));pal=s['pal'];big=s['id']!='cultist'
        g=[[None if i>=len(r) or r[i]=='.' else pal[ord(r[i])-256] for i in range(w)] for r in rows]
        foes[s['id']]={'n':'Big creature' if big else 'Person','face':0 if big else 47,'S':{'g':g,'z':1}}
code='const FXR=(()=>{'+rd(FX+'engine.js')+''.join(rd(FX+f)+f"\nfor(const k in MOVES)MOVES[k].path=MOVES[k].path||'{p}';\n" for p,f in FILES)+'return {MOVES,VX,VC,VB,VS,VW,VH,setup,begin,stage,advance};})();\nconst CAST='+rd('players.json')+',FOES_='+json.dumps(foes)+';'
out=rd('lab.html')
assert out.count('/*VFX*/')==1
out=out.replace('/*VFX*/',code)
open('../../art-lab.html','w',encoding='utf-8',newline='\n').write(out)
print('art-lab.html',len(out)//1024,'KB')
