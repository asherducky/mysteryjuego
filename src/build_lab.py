"""Builds art-lab.html, a standalone page for testing new sprites. It never touches the game.
python src/build_lab.py            rebuild after editing src/art-lab/
python src/build_lab.py --refresh  also re-read the current sprites from index.html"""
import glob,os,subprocess,sys
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/art-lab')
if '--refresh' in sys.argv or not os.path.exists('current.json'):subprocess.run(['node','export-current.js'],check=True)
rd=lambda f:open(f,encoding='utf-8').read()
bad=[f for f in ['painter.js',*glob.glob('sprites/*.js'),*glob.glob('vfx/*.js')] if subprocess.run(['node','--check',f]).returncode]
if bad:sys.exit('BUILD STOPPED: fix '+', '.join(bad))
out=rd('lab.html')
for tag,code in {'/*DATA*/':'const CURRENT='+rd('current.json')+';','/*PAINTER*/':rd('painter.js'),'/*SPRITES*/':'\n'.join(rd(f) for f in sorted(glob.glob('sprites/*.js'))),'/*VFX*/':rd('vfx/engine.js')+rd('vfx/fool.js')}.items():
    assert out.count(tag)==1,tag
    out=out.replace(tag,code)
open('../../art-lab.html','w',encoding='utf-8',newline='\n').write(out)
print('art-lab.html',len(out)//1024,'KB')
