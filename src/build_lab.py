"""Builds art-lab.html, a standalone page for testing new sprites. It never touches the game.
python src/build_lab.py            rebuild after editing src/art-lab/
python src/build_lab.py --refresh  also re-read the current sprites from index.html"""
import glob,os,subprocess,sys
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/art-lab')
if '--refresh' in sys.argv or not os.path.exists('current.json'):subprocess.run(['node','export-current.js'],check=True)
subprocess.run(['node','export-current.js','players'],check=True)
rd=lambda f:open(f,encoding='utf-8').read()
# art already in the game lives in src/game/art/redraw, new drafts in src/art-lab/sprites
LATE=['birds.js','spirits.js','giants.js','sea.js','growths.js','people.js']
ART=[f for f in sorted(glob.glob('../game/art/redraw/*.js'),key=lambda f:(LATE.index(os.path.basename(f)) if os.path.basename(f) in LATE else -1,f)) if os.path.basename(f) not in ('painter.js','install.js','aura.js')]+sorted(glob.glob('sprites/*.js'))
bad=[f for f in ['../game/art/redraw/painter.js',*ART,*glob.glob('../game/vfx/rework/*.js')] if subprocess.run(['node','--check',f]).returncode]
if bad:sys.exit('BUILD STOPPED: fix '+', '.join(bad))
out=rd('lab.html')
for tag,code in {'/*DATA*/':'const CURRENT='+rd('current.json')+';','/*PAINTER*/':rd('../game/art/redraw/painter.js'),'/*SPRITES*/':'\n'.join(rd(f) for f in ART),'/*VFX*/':rd('../game/vfx/rework/engine.js')+rd('../game/vfx/rework/fool.js')+rd('../game/vfx/rework/fool-more.js')+rd('../game/vfx/rework/tyrant.js')+rd('../game/vfx/rework/visionary.js')+'const CAST='+rd('players.json')+';'}.items():
    assert out.count(tag)==1,tag
    out=out.replace(tag,code)
open('../../art-lab.html','w',encoding='utf-8',newline='\n').write(out)
print('art-lab.html',len(out)//1024,'KB')
