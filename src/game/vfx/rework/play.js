// Plays the reworked effects in real fights: the caster is the player's own character, the targets are the real enemies.
// at: the frames where damage lands. RATE speeds the effects up a little compared with the Art Lab.
const FXPLAY={vision:{},cards:{at:[37,51,72]},airbullet:{at:[54]},flamejump:{at:[76]},thousandfaces:{len:132,all:1},marionette:{at:[170],len:206},
 sense:{},acro:{},paperfig:{},dmgtransfer:{},facelessstep:{},haymaker:{at:[34]},holddeck:{},fury:{},ragingblow:{at:[66]},rageroar:{all:1,at:[34]},waterwhip:{at:[84]},callrain:{},tidalwave:{all:1,at:[74]},windblades:{all:1,at:[50]},stormwall:{all:1},galestep:{at:[54]},
 oceansong:{all:1},boltarrow:{at:[126]},lightningstrike:{at:[38]},breakwater:{},observe:{},reassure:{},readmind:{all:1,at:[56]},soothe:{all:1},frenzy:{at:[58]},cue:{},hypnosis:{at:[84]},masssuggest:{all:1,at:[86]},dragonscales:{},psyinvis:{},dreamwalk:{},placate:{all:1},
 illusion2:{all:1},threads:{all:1,at:[74]},
 opendoor:{},slip:{},spark:{at:[50]},flash:{all:1,at:[40]},astro:{all:1},crystalball:{all:1},interfere:{},escapetrick:{},record:{},mirrorrec:{at:[88]},blink:{at:[62]},travdoor:{all:1},
 pilfer:{at:[42]},weakspot:{},deceive:{},silver:{at:[74]},decrypt:{},superobs:{all:1},stolenfire:{at:[112]},theftstr:{},stealpower:{at:[70]},stealintent:{},stealdream:{at:[104]}},RATE=1.2;let FXRUN=null;
const _playVfxRework=playVfx;playVfx=function(kind,src,dst,a,tgs){const id=a&&a.id,cfg=FXPLAY[id];if(FXRUN&&performance.now()>FXRUN.end)FXRUN=null; // finished, just not cleared yet
 if(!cfg||a.vfx!==kind||!B||MODE!=='battle'||FXRUN||!src||!dst||src.flip||src.model||src.hound||!src.coat)return _playVfxRework(kind,src,dst,a,tgs);
 try{const T=(cfg.all?tgs.map(k=>U[k]).filter(u=>u!==src):src===dst?[]:[dst]).filter(u=>u&&!(u.gone>=1)),len=cfg.len||FXR.MOVES[id].len;src.anim=null;
  FXR.setup({live:1,sx:src.x/3,floor:src.y/3,caster:n=>grabPlayer(src,n),foes:T.map(u=>({x:u.x/3,y:u.y/3,S:grabUnit(u),u,face:u.model||u.hound?0:47})),won:()=>{const e=B&&B.E[dst.key];return !!(e&&e.fx.frenzy&&e.puppetOf===src.key);}});
  const ms=FXR.timing(id,len).map(n=>n/60/RATE*1000);FXR.begin(id);FXRUN={src,T,len,t0:performance.now(),end:performance.now()+ms[len]-40,n:0};
  return {ms:ms[len],impact:cfg.at?cfg.at.map(f=>ms[f]):undefined};}
 catch(e){artErr(e);FXRUN=null;return _playVfxRework(kind,src,dst,a,tgs);}};
const _drawCastRework=drawCast;drawCast=function(){const r=FXRUN;if(!r)return _drawCastRework();
 if(MODE!=='battle'||!B||U[r.src.key]!==r.src||FXR.VX.f>=r.len){FXRUN=null;return _drawCastRework();}
 const hide=[r.src,...r.T],g=hide.map(u=>u.gone);hide.forEach(u=>u.gone=1);try{_drawCastRework();}finally{hide.forEach((u,i)=>u.gone=g[i]);}
 try{const due=(performance.now()-r.t0)*.06*RATE;while(r.n<due&&FXR.VX.f<r.len){r.n++;FXR.advance();} // by the clock, so it stays in step with the damage
  const b=FXR.VB.getContext('2d');b.imageSmoothingEnabled=false;b.drawImage(X.canvas,0,0,W,H,0,0,352,H/3);FXR.stage();X.save();X.setTransform(1,0,0,1,0,0);X.imageSmoothingEnabled=false;X.drawImage(FXR.VC,0,0,1056,561);X.restore();}
 catch(e){artErr(e);FXRUN=null;}};
