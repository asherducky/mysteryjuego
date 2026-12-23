// Plays the reworked effects in real fights: the caster is the player's own character, the targets are the real enemies.
// at: the frames where damage lands. RATE speeds the effects up a little compared with the Art Lab.
const FXPLAY={vision:{},cards:{at:[37,51,72]},airbullet:{at:[54]},flamejump:{at:[76]},thousandfaces:{len:132,all:1},marionette:{at:[170],len:206},
 sense:{},acro:{},paperfig:{},dmgtransfer:{},facelessstep:{},haymaker:{at:[34]},holddeck:{},fury:{},ragingblow:{at:[66]},rageroar:{all:1,at:[34]},waterwhip:{at:[84]},callrain:{},tidalwave:{all:1,at:[74]},windblades:{all:1,at:[50]},stormwall:{all:1},galestep:{at:[54]},
 oceansong:{all:1},boltarrow:{at:[126]},lightningstrike:{at:[38]},breakwater:{},observe:{},reassure:{},readmind:{all:1,at:[56]},soothe:{all:1},frenzy:{at:[58]},cue:{},hypnosis:{at:[84]},masssuggest:{all:1,at:[86]},dragonscales:{},psyinvis:{},dreamwalk:{},placate:{all:1},
 illusion2:{all:1},threads:{all:1,at:[74]},
 opendoor:{},slip:{},spark:{at:[50]},flash:{all:1,at:[40]},astro:{all:1},crystalball:{all:1},interfere:{},escapetrick:{},record:{},mirrorrec:{at:[88]},blink:{at:[62]},travdoor:{all:1},
 pilfer:{at:[42]},weakspot:{},deceive:{},silver:{at:[74]},decrypt:{},superobs:{all:1},stolenfire:{at:[112]},theftstr:{},stealpower:{at:[70]},stealintent:{},stealdream:{at:[104]},
 dooruppercut:{at:[56,112]},doorbarrage:{at:[56,63,70,77,82,87,92,97,124]},
 trap:{},track:{},provoke:{all:1},mock:{at:[60]},fireball:{at:[68]},firewall:{all:1,at:[54]},firearmor:{},blazingspear:{at:[72]},fireravens:{all:1,at:[90]},conspiracy:{all:1},reap:{at:[104]},weakinv:{},
 courage:{all:1},hymn:{all:1},lightburst:{all:1,at:[48]},holywater:{all:1},holyoath:{},sunlight:{at:[50]},sunhalo:{all:1},cleave:{at:[56]},notarize:{all:1},voidseal:{},holylight:{at:[84]},purehalo:{all:1},
 nightwatch:{all:1},darkvision:{},lullaby:{all:1},verse:{all:1},dreaminv:{at:[92]},nightlimb:{at:[86,102,126]},nightmare:{all:1,at:[88]},requiem:{all:1,at:[84]},soulward:{all:1},midnightpoem:{all:1},bindspirit:{at:[54]},releasespirits:{all:1,at:[54,64,74,84,94,104]},
 tgstrike:{at:[48]},tgbrace:{},pugcombo:{at:[40,54,76]},ironbody:{},wmastery:{at:[70]},disarm:{},dawnsword:{at:[76]},dawnarmor:{},protection:{all:1},giantstr:{at:[92]},
 undeadlore:{},coldtouch:{at:[44]},spiritcall:{all:1,at:[66]},gravespade:{at:[70]},channel:{at:[70]},possess:{},langdead:{at:[68]},raisedead:{},underdoor:{all:1,at:[104]},deathmark:{},
 mightyblow:{at:[62]},shadowhide:{},instigate:{},discord:{all:1,at:[66]},blackflame:{at:[66]},frost:{at:[58]},mirrorsub:{},bloodcurse:{at:[56,68,80]},rapture:{all:1,at:[84]},widowsilk:{at:[78]},icespear:{at:[66]},invis:{},spreadplague:{all:1,at:[78]},agony:{at:[80]},
 pry:{},hex:{at:[54]},combatpry:{at:[70]},scholarguard:{},arcanebolt:{at:[68]},wardsigil:{all:1},plantsnare:{at:[56]},lightning:{at:[56]},scrollbarrage:{at:[60,78,96]},sealedscroll:{all:1},chartstar:{},starpillar:{all:1,at:[86]},
 recall:{all:1},nitro:{all:1,at:[62]},survival:{},taboo:{at:[82]},appraise:{},relic:{at:[72]},turret:{},overclock:{all:1},predict:{all:1},starcurse:{at:[82]},
 whisper:{at:[60]},aurasense:{all:1},listen:{at:[70]},madwhisper:{all:1,at:[62]},shadowsummon:{at:[76]},shadowcurse:{at:[64]},shadowlurk:{},bloodthorns:{all:1,at:[62]},fleshgraft:{all:1},fleshbomb:{all:1,at:[74]},fleshcloak:{},graze:{at:[96]},soulguide:{all:1},
 eloquence:{},loophole:{at:[78]},barbarian:{at:[58,80]},unbowed:{},bribeweak:{all:1},bribecharm:{},corrupt:{},decay:{all:1,at:[68]},distortion:{at:[70]},disorder:{all:1},tilt:{all:1},
 authority:{},order:{all:1},jurisdiction:{all:1},recognize:{},psylash:{at:[54,76]},torture:{at:[88]},verdict:{},sentence:{at:[86]},punish:{at:[84]},execution:{at:[118]},
 mooncure:{all:1},moontonic:{},tamebeast:{},beastgaze:{},bloodclaw:{at:[52]},abyssshackle:{at:[60]},profelixir:{all:1},dragonbreath:{all:1,at:[72]},fullmoon:{},moonflash:{at:[66]},sickleswing:{at:[46]},weathersign:{all:1},treatment:{},surgeoncut:{at:[62]},seedburst:{all:1,at:[62]},harvestrite:{all:1},crossbreed:{},toxinhair:{at:[52]},swampcall:{all:1},naturewrath:{all:1,at:[92]},makeshift:{at:[44]},temperance:{},berserk:{at:[56,72,92]},lunaticgrin:{at:[62]},wolfform:{},darkhorror:{at:[74]},zombieform:{},witherburst:{all:1,at:[64]},wraithshriek:{all:1,at:[66]},wraithpossess:{at:[106]},lowblow:{at:[56]},backalley:{at:[68]},slowpress:{},poisonflame:{at:[54]},serialkill:{at:[78]},devilpact:{at:[88]},sulfurball:{all:1,at:[70]},worddie:{at:[70]},desireseed:{at:[58]},desireburst:{at:[96]},quotepage:{at:[58]},minorrite:{at:[70]},ratiocinate:{},conclusion:{at:[70]},reconstruct:{at:[108]},caneform:{at:[48,66]},analysis:{},imitation:{at:[84]},freezeray:{at:[66]},elemorder:{all:1,at:[70,88,106,124]},danintuit:{},illomen:{at:[70]},calcshot:{at:[94]},robomotion:{at:[48,64,80]},luckyday:{all:1},luckystrike:{at:[78]},calamitycall:{},psychestorm:{all:1,at:[62]},misfortunecurse:{},winnerall:{at:[112]}},RATE=1.2;let FXRUN=null;
// two mystical items borrow a pathway's effect under their own name
FXR.MOVES.sunbrooch=FXR.MOVES.sunlight;FXPLAY.sunbrooch=FXPLAY.sunlight;FXR.MOVES.hungergraze=FXR.MOVES.graze;FXPLAY.hungergraze=FXPLAY.graze;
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
