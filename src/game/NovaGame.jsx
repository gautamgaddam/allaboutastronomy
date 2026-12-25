import {useTiltSteering} from './novaTilt.js';
import {Armory,Unlocks,RackSelector,Payload,FleetStatus,loadEquipment} from './NovaArmory.jsx';
import {basicGraphics} from './novaGraphics.js';
import {recoveryKey,stage,readStage,packStage,resumeStage} from './novaRecovery.js';
import {combatRate} from './novaCombat.js';
import {JuniorGuide} from './NovaActivities.jsx';
import {pilotProfile,PILOT_KEY} from './novaAdventure.js';
import { drawCockpit } from './novaCockpit.js';
import { sitePath } from '../sitePath.js';
import React, {useEffect, useRef, useState} from 'react';
import {createWorld} from './novaWorld.js';
import {createCompatibilityWorld} from './novaCompatibility.js';
import {CELLS,cyclePattern,runFlightClock} from './novaCombat.js';
import {divertToLin} from './novaCampaign.js';
import {FIXED_STEP, createGame, stepGame, getSnapshot, MISSIONS, SECTORS, STORY_CAST, setMissionApproach, chooseGateway, chooseSignalRoute, resumeSignalRoute, advanceMission, retryMission, cycleTarget, scanTarget, dock, aimMouse} from './novaSim.js';

import {createFlightAudio, primeFlightAudio,onGamePress,switchClick} from './novaAudio.js';
import {SAVE_KEY, DEFAULT_PROGRESS, normalizeProgress, mergeProgress} from './novaProgress.js';
import {boundZoom} from './novaCamera.js';
import {createRadar,lockInfo} from './novaRadar.js';
import './nova.css';
import './novaActivities.css';
import {Menu} from './NovaHangar.jsx';
import {StoryScene,Portrait,Threat,firstOverlay} from './NovaStory.jsx';
import {queueDash} from './novaTactics.js';
import {FlightGauges} from "./FlightGauges.jsx";
import {MobileControls,LayoutSettings} from './MobileControls.jsx';
import {contract} from './novaSalvage.js';
import './novaMobile.css';
import './novaArcade.css';

function readSave() {
  try {
    return normalizeProgress(JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'));
  } catch { return normalizeProgress(DEFAULT_PROGRESS); }
}
function persist(p) { try { localStorage.setItem(SAVE_KEY,JSON.stringify(p)); } catch {} }
const clamp = (n,a,b)=>Math.max(a,Math.min(b,n));
const display = n=>Math.round(Number(n)||0).toLocaleString('en-US');
const keyMap = new Set(['w','s','a','d','r','v','q','e','arrowup','arrowdown','arrowleft','arrowright',' ','shift','f','fire','m']);
const LANDMARK_GUIDE = [
  [{name:'Aurora Outpost',role:'Dock at low speed with C to repair and rearm.',pos:[-160,50,-460]}],
  [{name:'Distress Beacon',role:'Scan nearby with X to recover the missing crew signal.',pos:[130,35,-410]},{name:'Dominion Relay',role:'Scan nearby with X to gather route intelligence.',pos:[-180,75,-500]}],
  [{name:'Helion Gateway',role:'Fly through its center to complete the final route.',pos:[0,20,-900]}]
];

function Meter({label,value,max=100,tone=''}) {
  const pct=clamp((Number(value)||0)/max*100,0,100);
  return <div className={'nf-meter '+tone}><div><span>{label}</span><b>{display(pct)}%</b></div><i><em style={{width:pct+'%'}}/></i></div>;
}
const signalNames = {rescue: 'Rescue the shuttle', pursuit: 'Pursue the courier'};

function SignalDecision({choose, onMenu}) {
  return <>
    <h2>Two signals in Vesper</h2>
    <p className="nf-dialogue">Sera: “A civilian shuttle is losing power. A courier just left with the Dominion’s attack route. We can only reach one.”</p>
    <div className="nf-approach nf-signal-options">
      <button autoFocus onClick={()=>choose('rescue')}>{signalNames.rescue}
        <small>Repair Nia’s drive and escort her through the patrols. She’ll fly with you at the siege.</small>
      </button>
      <button onClick={()=>choose('pursuit')}>{signalNames.pursuit}
        <small>Trace three transmissions, disable the courier and retrieve its recorder. Give the fleet early warning of the bombers.</small>
      </button>
    </div>
    <small>Your route is saved. Retry returns to your last checkpoint. Restart restores your ship at the route entrance.</small>
    <button className="nf-outline" onClick={onMenu}>Hangar</button>
  </>;
}

function SignalOutcome({mission, route}) {
  if (!route) return null;
  const rescue = route === 'rescue';
  const text = {
    'lost-signals': rescue ? 'Nia and the evacuees made it through. She volunteers to defend the Leviathan.'
      : 'The flight recorder reveals both bomber approaches. Aurora can delay their first strike by eight seconds.',
    'great-siege': rescue ? 'Nia Sol joins your wing to defend the carrier.'
      : 'Both bombers are marked. Aurora has delayed their first strike by eight seconds.',
    'new-frontier': rescue ? 'Nia leads the first civilian convoy through the gateway. The families you saved are aboard.'
      : 'Sera uses the recovered routes to open a safe passage for the first convoy.'
  }[mission.id];
  return text ? <p className="nf-consequence">{text}</p> : null;
}

function MissionBriefing({game,tilt,recovery,restore,replay,mission, choices, checkpoint, resume, approach, begin, onMenu, onSave}) {
  const savedRoute = mission.id==='lost-signals' && checkpoint;
  const insertion = choices['enemy-lines'] || 'jam';
  function launch() {
    if(savedRoute) onSave({checkpoint:null});
    if(mission.id==='enemy-lines' && !choices['enemy-lines']) approach('jam');
    begin();
  }
  return <>
    <h2>{mission.title}</h2>
    <ol className="nf-route" aria-label="Mission stages">
      {mission.stages.map(stage=><li key={stage}>{stage}</li>)}
    </ol>
    {['invasion','new-frontier'].includes(mission.id)&&choices['first-flight']&&<p className="nf-consequence">
      {choices['first-flight']==='wing'?'Lin Orra is flying cover beside Tal.':'Lin’s reserve battery adds 65 shield points to each transport.'}
    </p>}
    {mission.id==='enemy-lines'&&choices.shadows==='ghost'&&<p className="nf-consequence">Your quiet flight through Vesper kept the access code intact. The first upload will pass without reinforcements.</p>}
    {mission.id==='enemy-lines'&&<div className="nf-approach">
      <b>Choose your approach</b>
      <button aria-pressed={insertion==='jam'} onClick={()=>approach('jam')}>
        Jam the relay <small>Quiet insertion. No wingmate.</small>
      </button>
      <button aria-pressed={insertion==='trust'} onClick={()=>approach('trust')}>
        Trust Kade <small>Kade joins your wing, but the Dominion sends another fighter. He returns for the siege.</small>
      </button>
    </div>}
    {mission.id==='great-siege'&&<>
      {insertion==='trust'&&<p className="nf-consequence">Kade kept his word. He will fly with your squad in the siege.</p>}
      <SignalOutcome mission={mission} route={choices['lost-signals']}/>
    </>}
    <p className="vx-order">{mission.objective}</p>
    <div className="vx-contract"><b>Optional</b> {contract(game).label}</div>
    <Armory game={game}/>

    {tilt&&<div className="vx-sensor">
      {tilt.supported&&<button className="nf-outline" onClick={tilt.toggle}>{tilt.enabled?'Use drag':'Enable tilt'}</button>}
      <span role="status">{tilt.status}</span>
    </div>}
    <div className="vx-launch">
    {recovery&&<button className="nf-launch"  onClick={restore}>Resume checkpoint · {recovery.objective}</button>}
    {savedRoute&&<button className="nf-launch" onClick={()=>resume(savedRoute,true)}>Resume · {signalNames[savedRoute]}</button>}
    <button className={savedRoute||recovery?'nf-outline':'nf-launch'} onClick={launch}>
      {savedRoute?'Restart from beacon scan':recovery?'Restart chapter':'Begin mission'}
    </button>
    </div>
    <p className="va-hint">Tap the rocket icon or press M when green marks appear. Rockets fly straight.</p>
    <details className="vx-notes"><summary>Crew & flight notes</summary>
    <p>{mission.description}</p>
    <p className="nf-dialogue">{mission.briefing}</p>
    <div className="nf-cast" aria-label="People in this chapter">
      {mission.voices.map(id=>{
        const {name,role} = STORY_CAST[id];
        return <div className="nf-cast-member" key={id}>
          <Portrait id={id}/>
          <div><b>{name}</b><small>{role}</small></div>
        </div>;
      })}
    </div>
    {mission.id==='first-flight'&&<p className="nf-consequence">Drag or use arrows to aim. Hold Fire or F. Brake with two fingers on open space or Space.</p>}
    </details>
    <div className="ns-options"><button className="nf-outline" onClick={replay}>Replay scene</button>
    <button className="nf-outline" onClick={onMenu}>Hangar</button></div>

  </>;
}

function MissionResult({game, mission, next, onMenu}) {
  const failed = game.missionStatus==='failed';
  const complete = game.missionStatus==='complete';
  const proceed = mission.id==='new-frontier' ? 'Finish campaign' : 'Next chapter';
  return <>
    <h2>{failed?'Mission failed':complete?'Campaign complete':'Mission complete'}</h2>
    <p>{game.message}</p>
    <div className="vx-contract"><b>{game.salvage?.scrap||0} scrap</b> {!failed&&contract(game).earned?'★ Achieved':'◇ Missed'} · {contract(game).label}</div>
    {game.chapterStars>0&&!failed&&!complete&&<p className="nf-consequence">+3 ★ · Upgrade your ship in the hangar.</p>}
    {!failed&&<>
      <Unlocks game={game}/>
      <p className="nf-dialogue">{mission.outcome}</p>
      {mission.id==='shadows'&&<p className="nf-consequence">{game.alarmsRaised
        ? 'The receivers logged your engine signature. Expect reinforcements when you upload the siege coordinates.'
        : 'No alarms. Sera kept a working access code to bypass the first patrol in Eclipse Forge.'}</p>}
      {mission.id==='first-flight'&&<p className="nf-consequence">{game.linOutcome==='wing'
        ? 'Lin got her fighter off the ridge. She’ll fly cover for Tal and Haven.'
        : 'Lin stayed at the shelter. Her battery gives Tal and Haven 65 more shield points each.'}</p>}
      {game.gatePolicy&&<p className="nf-consequence">
        {game.storyChoices['first-flight']==='wing'?'Lin’s call sign is the first on the salvage crews’ memorial flight. ':game.storyChoices['first-flight']==='shield'?'Tal brings Lin’s empty power cell back to the yard. ':''}
        {game.storyChoices['enemy-lines']==='trust'?'Kade signs his name on the Aurora flight roster.':'Iona takes the captured relay off the air.'}
      </p>}
      {game.gatePolicy&&<p>{game.gatePolicy==='open'?'The navigation charts spread across the colonies. Pilots answer distress calls on both sides.':'The pursuit fleet vanishes from Tal’s radar. The colonies begin searching for a second crossing.'}</p>}
      {mission.id!=='great-siege'&&<SignalOutcome mission={mission} route={game.storyChoices['lost-signals']}/>}
    </>}

    <button className="nf-launch" onClick={next}>{failed?'Retry mission':complete?'Return to hangar':proceed}</button>
    {!complete&&<button className="nf-outline" onClick={onMenu}>{failed?'Hangar':'Ship & upgrades'}</button>}
  </>;
}

function TargetPanel({lock}) {
  if(!lock)return null;
  return <aside className="nf-lock-panel" aria-label="Locked hostile">
    <span>{lock.role} · {lock.range} u</span>
    <strong>{lock.name}</strong>
    {lock.obstructed?<div>Shot blocked · Flank target</div>:<div>Shield {lock.shield}% · Hull {lock.hull}%</div>}
  </aside>;
}

function Flight({game,save,onSave,onMenu,savePilot}) {
  const savedStage=useRef(stage(game));
  const slot=useRef();
  if(!slot.current||slot.current.key!==recoveryKey(game)){
    let raw;
    try{raw=localStorage.getItem(recoveryKey(game))}catch{}
    slot.current={key:recoveryKey(game),raw};
  }
  const recovery=React.useMemo(()=>readStage(game,slot.current.raw),[game,slot.current.raw,game.storyChoices['enemy-lines']]);
  function storeStage(raw){
    slot.current={key:recoveryKey(game),raw};
    try{
      if(raw)localStorage.setItem(slot.current.key,raw);
      else localStorage.removeItem(slot.current.key);
    }catch{}
    savedStage.current=stage(game);
  }
  function restore(){
    const snapshot=readStage(game,slot.current.raw);
    cruise.current=!snapshot&&game.pilot.cruise;
    if(snapshot)resumeStage(game,snapshot);
    else retryMission(game);
    savedStage.current=stage(game);
    lastStatus.current='';setHud(getSnapshot(game));setPause(false);
  }
  const savedStars=useRef(game.pilot.stars);

  function restart(){
    storeStage(null);cruise.current=game.pilot.cruise;retryMission(game);lastStatus.current='';setHud(getSnapshot(game));setPause(false);
  }
  const canvas=useRef(null), world=useRef(null), keys=useRef(new Set()), paused=useRef(game.mode==='story'), camera=useRef('chase'), lastStatus=useRef('');
  const audio=useRef(null),muted=useRef(false),held=useRef(new Map()),cruise=useRef(game.pilot.cruise);
  const [hud,setHud]=useState(()=>getSnapshot(game)),[overlay,setOverlay]=useState(()=>game.mode==='story'?firstOverlay(game.missionIndex,save.checkpoint):''),[view,setView]=useState('chase'),[error,setError]=useState(''),[notice,setNotice]=useState(''),[compat,setCompat]=useState(basicGraphics);
  const [touch,setTouch]=useState(()=>matchMedia('(pointer: coarse)').matches);
  const touchMode=useRef(touch), dragVelocity=useRef({x:0,y:0});
  touchMode.current=touch;
  const tilt=useTiltSteering(touch);
  const currentOverlay=useRef(overlay),scenePaused=useRef(false);
  currentOverlay.current=overlay;
  const taps=useRef({});
  const [weapons,setWeapons]=useState(.85),[engines,setEngines]=useState(.7),[radio,setRadio]=useState(1);
  const dashboard=useRef(null), instruments=useRef(null);
  const radarLayer=useRef(null), showDetails=useRef(false), fingers=useRef(new Map());
  const zoom=useRef(1),[zoomUI,setZoom]=useState(1);
  function changeZoom(value){
    zoom.current=boundZoom(value);
    setZoom(zoom.current);
  }
  const [lock,setLock]=useState(()=>lockInfo(game));

  const [mutedUI,setMutedUI]=useState(false),[volume,setVolume]=useState(.7);
  const [details,setDetails]=useState(false),[musicLevel,setMusicLevel]=useState(.45),[audioState,setAudioState]=useState('suspended');
  function clearInput(){dragVelocity.current={x:0,y:0};tapShot.current=false;Object.assign(game.arsenal,{held:false,charge:0,activate:false,launch:false});taps.current={};if(game.dash)game.dash.request=0;keys.current.clear();held.current.clear();fingers.current.clear();tilt.center();}
  const sensitivity=useRef(1),tapShot=useRef(false);
  const [gainUI,setGainUI]=useState(()=>{
    try{const v=Number(localStorage.getItem('voidroit-aim'));if(v>=.4&&v<=2)return v}catch{}
    return 1;
  });
  sensitivity.current=gainUI;
  function aim(x,y){aimMouse(game,x*sensitivity.current,y*sensitivity.current)}
  function inputKeys(){
    const touch=touchMode.current;
    const input=new Set(keys.current);
    if(tapShot.current)input.add("fire");
    for(const key of held.current.values())input.add(key);
    if(touch&&(fingers.current.size===2||game.scanning))input.add(' ');
    if(input.has('shift'))input.add('w');
    else if((touch||cruise.current)&&!game.docked&&!input.has(' ')&&!input.has('s')){
      input.add(touch&&!game.assist?'w':'cruise');
    }
    if(input.has(' ')){input.delete('w');input.delete('shift')}
    return input;
  }

  function steerPhone(dt){
    const v=dragVelocity.current;
    if(!touchMode.current||fingers.current.size===2){v.x=v.y=0;return;}
    const pointer=fingers.current.values().next().value;
    // A deliberate drag overrides even a working sensor for fine corrections.
    if(!pointer){
      const motion=tilt.steer(dt);
      if(motion){v.x=v.y=0;aim(motion.x*410*dt,motion.y*410*dt);return;}
    }
    const x=pointer?pointer[0]-pointer[2]:0,y=pointer?pointer[1]-pointer[3]:0;
    const distance=Math.hypot(x,y);
    const input=Math.max(0,Math.min(1,(distance-4)/60));
    const gain=input*(.6+.4*input)*410/Math.max(distance,1);
    const blend=1-Math.exp(-dt*(pointer?22:32));
    v.x+=(x*gain-v.x)*blend;v.y+=(y*gain-v.y)*blend;
    if(Math.abs(v.x)+Math.abs(v.y)>.05)aim(v.x*dt,v.y*dt);
  }
  function changeGear(value){
    game.gear=value;
    cruise.current=true;
    setHud(getSnapshot(game));
  }

  const reaction=useRef({kind:null,until:0});
  const noticeTimer = useRef();
  useEffect(()=>()=>clearTimeout(noticeTimer.current),[]);
  function showNotice(text){
    clearTimeout(noticeTimer.current);
    setNotice(text);
    if(text)noticeTimer.current=setTimeout(()=>setNotice(''),2400);
  }
  function setPause(v,which='pause'){

    paused.current=v;clearInput();audio.current?.unlock();setOverlay(v?which:'')}
  function action(a,mode){
    if(a==='pattern')cyclePattern(game);
    if(a==='lin')divertToLin(game);
    if(a==='target'){cycleTarget(game);showNotice('Target changed')}
    if(a==='scan'){if(!game.signals)scanTarget(game);showNotice(game.signals?game.objective:game.message)}
    if(a==='dock'){dock(game);showNotice(game.message)}
    if(a==='camera'){
      camera.current=mode||(camera.current==='chase'?'cockpit':'chase');
      setView(camera.current);showNotice('');
    }
    setHud(getSnapshot(game));
  }
  const actions=useRef(action);actions.current=action;
  function approach(route) {
    if(setMissionApproach(game,route)){
      onSave({choices:game.storyChoices});
      setHud(getSnapshot(game));
    }
  }
  function enterRoute(route, resume = false) {
    const enter = resume ? resumeSignalRoute : chooseSignalRoute;
    if (!enter(game, route)) return;
    storeStage(null);onSave({checkpoint:route});
    lastStatus.current = '';
    setHud(getSnapshot(game));
    setPause(false);
  }
  function crossGateway(policy){
    if(!chooseGateway(game,policy))return;
    lastStatus.current='';
    setHud(getSnapshot(game));
    setPause(false);
  }
  function next(){
    if(game.missionStatus==='success'){
      advanceMission(game);
      savedStage.current=stage(game);
      if(game.missionStatus==='complete'){
        setHud(getSnapshot(game));
        return;
      }
      lastStatus.current='';paused.current=true;clearInput();cruise.current=game.pilot.cruise;setOverlay(firstOverlay(game.missionIndex,save.checkpoint));setHud(getSnapshot(game));return;
    }
    if(game.missionStatus==='failed'){restore();return;}
    onMenu();
  }
  useEffect(()=>{
    let raf=0,last=0,ui=0,renderer,lastRender=0;
    const sound=createFlightAudio();audio.current=sound;sound.unlock();
    const unlock=()=>sound.unlock();window.addEventListener('pointerdown',unlock);window.addEventListener('keydown',unlock);

    const recoverGraphics=()=>{
      if(!compat)setCompat(true);
      else setError('Graphics could not start. Reload the page to try again.');
    };
    try{
      renderer=compat?createCompatibilityWorld(canvas.current):createWorld(canvas.current);
      world.current=renderer;
    }catch{
      window.removeEventListener('pointerdown',unlock);
      window.removeEventListener('keydown',unlock);
      sound.dispose();
      recoverGraphics();
      return;
    }
    const drawRadar=createRadar(radarLayer.current,renderer);
    const wheel=e=>{
      if(paused.current)return;
      e.preventDefault();
      changeZoom(zoom.current*Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-180,180)*.0016));
    };
    const surface=canvas.current;
    surface.addEventListener('webglcontextlost',recoverGraphics);
    surface.addEventListener('wheel',wheel,{passive:false});

    const mobile=matchMedia('(pointer:coarse)').matches;
    const levels=['low','medium','high'];
    let level=mobile?1:2,frames=0,sampleTime=0;
    const pose={pos:game.pos.clone(),q:game.q.clone()};
    const lastRotation=game.q.clone();
    const frame=t=>{
      const dt=last?Math.min(.12,(t-last)/1000):1/60;last=t;
      if(!paused.current){

        runFlightClock(game,dt,FIXED_STEP,step=>{
          lastRotation.copy(game.q);steerPhone(step);
          const events=stepGame(game,inputKeys(),step);
          tapShot.current=false;
          for(const event of events){
            sound.play(event.type,event);
            if(event.type==='destroyed'&&event.team==='enemy'&&event.ownerId==='player'){
              const role=game.entities.find(e=>e.id===event.targetId)?.role;
              const haul=game.salvage;
              const reward=role==='generator'?'Link cut':role==='torpedo'?'Intercept':
                haul?.kills%3===0?(game.moduleId||'Reforge')+' active':'+'+(haul?.last||10)+' scrap';
              reaction.current={kind:'kill',reward,until:t+920};
            }else if(event.type==='hit'&&event.ownerId==='player'&&(reaction.current.kind!=='kill'||reaction.current.until<t)){
              reaction.current={kind:event.shield?'shield':'hit',until:t+170};
            }
          }
        });
        if(game.missionStatus==='active'&&stage(game)!==savedStage.current){
          storeStage(packStage(game));
        }
        if(game.pilot.stars!==savedStars.current){
          savedStars.current=game.pilot.stars;savePilot(game.pilot);
        }
        if(game.missionStatus!==lastStatus.current){
          lastStatus.current=game.missionStatus;
          if(game.missionStatus==='success'){
            storeStage(null);
            const unlocked = Math.min(MISSIONS.length-1,game.missionIndex+1);
            onSave({
              unlocked,choices:{...game.storyChoices},
              ...(game.missionIndex===MISSIONS.length-1 ? {completed:true} : {}),
              ...(game.signals ? {checkpoint:null} : {})
            });
          }
          if(game.missionStatus!=='active'){
            paused.current=true;clearInput();showNotice('');setHud(getSnapshot(game));
            setOverlay(['decision','gateway'].includes(game.missionStatus)?game.missionStatus:'result');
          }
        }
      }
      const inScene=currentOverlay.current==='scene';
      sound.update(game,paused.current,inScene&&!scenePaused.current&&!document.hidden);
      // The introduction covers the entire viewport. Keep the score running,
      // but skip GPU work and HUD updates until the briefing becomes visible.
      if(inScene){lastRender=0;raf=requestAnimationFrame(frame);return;}

      if(!renderer.compatibility||!lastRender||t-lastRender>=32){
        const elapsed=lastRender?(t-lastRender)/1000:dt;
        const blend=paused.current?1:clamp(game.flightBudget*combatRate(game)/FIXED_STEP,0,1);
        // Never write presentation transforms back to the simulator.
        pose.pos.copy(game.pos);pose.q.copy(game.q);
        if(game.previousPosition?.distanceToSquared(game.pos)<64){
          pose.pos.lerp(game.previousPosition,1-blend);
          pose.q.slerp(lastRotation,1-blend);
        }
        if(!paused.current&&!renderer.compatibility){
          frames++;sampleTime+=elapsed;
          if(sampleTime>=3){
            const fps=frames/sampleTime;
            if(fps<(mobile?28:47))level=Math.max(0,level-1);
            else if(fps>57)level=Math.min(mobile?1:2,level+1);
            frames=sampleTime=0;
          }
        }
        try{
          renderer.render({...game,...pose},elapsed,{mode:camera.current,quality:levels[level]},zoom.current);
        }catch(e){
          console.error('Flight render failed',e);
          recoverGraphics();
          return;
        }
        if(camera.current==='cockpit'&&dashboard.current&&instruments.current){
          drawCockpit(dashboard.current,game,inputKeys(),instruments.current.offsetWidth);
        }
        drawRadar(game,showDetails.current);
        if(radarLayer.current.hidden)radarLayer.current.hidden=false;
        lastRender=t;
      }
      ui+=dt;
      if(ui>.07){
        ui=0;
        setHud(getSnapshot(game));
        setLock(lockInfo(game));
        setAudioState(sound.status());
      }
      raf=requestAnimationFrame(frame);
    };
    raf=requestAnimationFrame(frame);
    const clear=()=>clearInput();
    const down=e=>{
      if(['INPUT','SELECT','TEXTAREA'].includes(document.activeElement?.tagName))return;
      const k=e.key.toLowerCase();
      if(k==='escape'||k==='p'){
        e.preventDefault();
        if(e.repeat||game.missionStatus!=='active'||(paused.current&&lastStatus.current===''))return;
        setPause(!paused.current);
        return;
      }
      if(paused.current||e.repeat&& !keyMap.has(k))return;

      if(k==='g'&&!e.repeat)toggleCruise();
      if((k==='['||k===']')&&game.assist&&!e.repeat){
        changeGear(Math.max(0,Math.min(2,(game.gear??1)+(k==='['?-1:1))));
        showNotice(['Precision','Cruise','Pursuit'][game.gear]);
      }
      if(k===' '||k==='s'){cruise.current=false;}
      if(['=','+','-','0'].includes(k)&&!e.ctrlKey&&!e.metaKey){
        e.preventDefault();changeZoom(k==='0'?1:zoom.current+(k==='-'?-.1:.1));
      }
      if(!e.repeat&&(k==='a'||k==='d')&&game.mode==='story'){
        const lastTap=taps.current[k];
        if(lastTap!=null&&e.timeStamp-lastTap<=280){
          queueDash(game,k==='a'?-1:1);
          delete taps.current[k];
        }else taps.current[k]=e.timeStamp;
      }
      if(keyMap.has(k)){e.preventDefault();if(k==='m')game.arsenal.held=true;if(k===' '){cruise.current=false;}keys.current.add(k)}
      const cameraKey={'1':'overhead','2':'chase','3':'cockpit',o:camera.current==='overhead'?'chase':'overhead'}[k];
      if(cameraKey&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();actions.current('camera',cameraKey);return}
      if(k==='u'&&!e.repeat&&!e.metaKey&&!e.ctrlKey)game.arsenal.activate=true;
      if(!e.repeat&&game.mode==='story'&&!e.metaKey&&!e.ctrlKey&&k==='b')actions.current('pattern');
      if(!e.repeat){const map={t:'target',x:'scan',c:'dock',z:'camera'};if(map[k])actions.current(map[k])}
    };
    const up=e=>{if(e.key===' '&&!paused.current&&!['INPUT','SELECT','TEXTAREA'].includes(document.activeElement?.tagName))e.preventDefault();keys.current.delete(e.key.toLowerCase())};
    const visibility=()=>{if(document.hidden&&!paused.current){clear();paused.current=true;sound.update(game,true);setOverlay('pause')}};
    document.addEventListener('visibilitychange',visibility);
    window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',clear);
    return ()=>{surface.removeEventListener('webglcontextlost',recoverGraphics);surface.removeEventListener('wheel',wheel);radarLayer.current?.replaceChildren();document.removeEventListener('visibilitychange',visibility);cancelAnimationFrame(raf);renderer.dispose();world.current=null;sound.dispose();window.removeEventListener('pointerdown',unlock);window.removeEventListener('keydown',unlock);window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',clear);clear()};
  },[game,compat]);
  const mission=MISSIONS[game.missionIndex]||MISSIONS[0],sector=SECTORS[game.sector]||SECTORS[0];
  function pointerDown(e){
    if(paused.current||fingers.current.size>=2)return;
    audio.current?.unlock();
    if(e.pointerType==='mouse'){
      if(e.button===0)tapShot.current=true;
      held.current.set(e.pointerId,e.button===2?'m':'fire');
      if(e.button===2)game.arsenal.held=true;
    }
    fingers.current.set(e.pointerId,[e.clientX,e.clientY,e.clientX,e.clientY]);
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function pointerMove(e){
    const points=fingers.current, last=points.get(e.pointerId);
    if(!last||paused.current)return;
    const {clientX:x,clientY:y}=e;
    points.set(e.pointerId,[x,y,last[2],last[3]]);
    if(touch)return;
    if(points.size===2){
      const other=[...points].find(([id])=>id!==e.pointerId)[1];
      const previous=Math.hypot(last[0]-other[0],last[1]-other[1]);
      if(previous>8)changeZoom(zoom.current*Math.hypot(x-other[0],y-other[1])/previous);
    }
    else aim(x-last[0],y-last[1]);
  }
  function pointerUp(e){
    if(e.type==='pointercancel'&&held.current.get(e.pointerId)==='m')game.arsenal.held=false;
    held.current.delete(e.pointerId);
    if(touch&&fingers.current.size===2){
      for(const point of fingers.current.values()){point[2]=point[0];point[3]=point[1];}
    }
    fingers.current.delete(e.pointerId);
  }
  function touchKey(k,down,e){
    e.preventDefault();if(down&&paused.current)return;
    if(k==="fire"&&(down||e.type==="pointercancel"))tapShot.current=down;
    if(down){audio.current?.unlock();e.currentTarget.setPointerCapture(e.pointerId);held.current.set(e.pointerId,k);if(k==="m")game.arsenal.held=true;if(k===' '){cruise.current=false;}}
    else {
      if(k==='m'&&held.current.has(e.pointerId)&&e.type!=='pointerup')game.arsenal.held=false;
      held.current.delete(e.pointerId);
    }
  }
  function toggleCruise(){audio.current?.unlock();cruise.current=!cruise.current;}
  function holdProps(k){
    const release=e=>{
      delete e.currentTarget.dataset.pressed;
      touchKey(k,false,e);
    };
    return {onPointerDown:e=>{e.currentTarget.dataset.pressed='true';touchKey(k,true,e)},
      onPointerUp:release,onPointerCancel:release,onLostPointerCapture:release};
  }

  const impact=performance.now()<reaction.current.until?reaction.current.kind:undefined;
  const soundLabel=audioState==='running'?(mutedUI?'Sound off':'Sound on'):'Enable sound';
  function press(e){onGamePress(e,()=>{audio.current?.unlock();audio.current?.play('ui')})}
  return <main onPointerDownCapture={press} onClickCapture={press} className={'nf-flight nf-clean'+(hud.combat?' ns-story':'')+(view==='cockpit'?' nf-cockpit':'')+(hud.boosting?' nf-boosting':'')+(touch?' nf-has-touch':'')+(details?' nf-detailed':'')}>
    <div className={overlay==='briefing'?'nf-preview-flight':undefined} inert={Boolean(overlay||error)}>
    <canvas key={String(compat)} ref={canvas} className="nf-world" onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp} onLostPointerCapture={pointerUp} onContextMenu={e=>e.preventDefault()}/>
    <div className="nf-flight-shade"/>
    {view==='overhead'&&<div className="nf-north" aria-label="North up">▲ N</div>}
    <div>
    {view==='cockpit'&&<canvas ref={dashboard} className="nf-dashboard" aria-hidden="true"/>}
    <header className="nf-flight-head"><div className="nf-flight-location">{hud.weaponBoostSeconds>0
      ? <small className="nf-weapon-boost" role="status">OVERCHARGE · {Math.ceil(hud.weaponBoostSeconds)}s</small>
      : <small>HELION FLIGHT NETWORK · {(hud.difficulty||'medium').toUpperCase()}</small>}<strong>{sector.name}</strong></div><div className="nf-head-actions">{!touch&&<><button aria-label={'Switch to '+(view==='chase'?'first person cockpit':'third person chase')+' view'} onClick={()=>action('camera')}>{view==='chase'?'Cockpit':'Chase'}</button>
      <button aria-label="Overhead view" title="Overhead view (O)" aria-pressed={view==='overhead'} onClick={()=>action('camera',view==='overhead'?'chase':'overhead')}>Top</button>
      <button aria-pressed={details} onClick={()=>{showDetails.current=!details;setDetails(!details)}}>{details?'Hide details':'Details'}</button></>}<button className={touch?'vm-pause':undefined} aria-label="Pause" onClick={()=>setPause(true)}>{touch?'Ⅱ':'Pause'}</button></div></header>
    <FlightGauges game={game} hud={hud} details={details||overlay==="pause"}/>
    <div className="nf-mission-stack">

      <aside className="nf-objective"><span className="nf-panel-kicker">{game.mode==='story'?`CHAPTER ${game.missionIndex+1} / ${MISSIONS.length}`:'SECTOR OBJECTIVE'}</span><p>{hud.objective||game.objective}</p>
    {hud.linChoice&&<div className="nf-survey nf-lin">
      <span>{hud.linChoice==='wing'?'Lin will fly cover for Tal.':'Storm mast adds 65 shields per transport.'} Finish the transfer to commit.</span>
      <button onClick={()=>action('lin')}>{hud.linChoice==='wing'?'Route power to Storm mast':'Divert to Lin’s fighter'}</button>
    </div>}
    {hud.guide&&<div className="nf-link">{hud.guide.name} · {hud.guide.distance} u</div>}
    {hud.signal&&<div className="nf-link">
      <span style={{transform:'rotate('+hud.signal.bearing+'rad)'}} aria-hidden="true">↑</span>
      {hud.signal.behind?'Turn around':hud.signal.name} · {Math.ceil(hud.signal.distance)} units
    </div>}{hud.survey&&<div className="nf-survey">
      {hud.scanning ? <><span>Scanning {hud.survey.name} · {hud.speed>25?(touch?'auto-braking':'hold Space to brake'):'stay nearby'}</span><progress aria-label="Scan progress" value={hud.scanProgress} max={1}/></> :
        <><span>{hud.survey.name} · {Math.ceil(hud.survey.distance)} units away</span>
        {hud.survey.inRange ? <button type="button" onClick={()=>action('scan')}>Scan {hud.survey.name}{touch?'':' (X)'}</button> :
          <span>Within {hud.survey.range} units, {touch?'tap Scan to brake and scan':'brake with Space, then press X'}.</span>}</>}
    </div>}{details&&<><strong>{game.mode==='story'?mission.title:sector.name}</strong><small>{hud.message||game.message}</small></>}</aside>

    {game.junior&&!details?<JuniorGuide hud={hud}/>:hud.combat&&!overlay&&!details&&hud.message&&<div key={hud.message} className="nf-comms" aria-live="polite"><span>{hud.message}</span></div>}</div>

    {details&&<aside className="nf-nav-guide"><span className="nf-panel-kicker">NAVIGATION · {sector.name.toUpperCase()}</span>{(LANDMARK_GUIDE[game.sector]||[]).filter((_,i)=>game.mode!=='story'||game.missionIndex!==3||!i).map(point=><div key={point.name}><b>{point.name}</b><small>{point.role}</small></div>)}{Object.entries(CELLS).filter(([key])=>hud.combat||key==='overcharge').map(([key,cell])=>
      <div key={key}><b style={{color:cell.color}}>{cell.name}</b><small>{cell.effect} · {cell.seconds}s</small></div>)}</aside>}
    {(hud.heat>90||hud.energy<8||(hud.boostCooling&&hud.boost>=35))&&<div className="nf-resource-warning" role="status">{hud.heat>75?'Cooling engines · release Fire':'Energy low · release Fire to recharge'}</div>}
    {Boolean(hud.combat?.focus||game.focus?.impactTicks>0)&&<div className="nf-focus" data-side={hud.combat.focus<0?'left':'right'}>
      <span>{hud.combat.focus<0?'◀ ':''}{game.focus.impactTicks>0?'Impact':'Combat focus'} · {Math.round(hud.combat.rate*100)}%{hud.combat.focus>0?' ▶':''}</span>
    </div>}
    <div ref={radarLayer} className="nf-radar" aria-hidden="true"/>
    {!touch&&<TargetPanel lock={lock}/>}
    {hud.combat&&<>
      <Threat combat={hud.combat}/>
      {!touch&&<div className="ns-dash">
        <button aria-label="Roll left" disabled={!hud.combat.ready} onClick={()=>queueDash(game,-1)}>«</button>
        <span>{hud.combat.dash>0?hud.combat.dash.toFixed(1)+' s':'Roll'}</span>
        <button aria-label="Roll right" disabled={!hud.combat.ready} onClick={()=>queueDash(game,1)}>»</button>
      </div>}
    </>}
    {view!=='overhead'&&<div className="nf-reticle" data-impact={impact}><i/><b/>
      {game.loadout.rack!=='Rockets'&&<span className="vx-tracks" aria-hidden="true">
        {Array.from({length:['Salvo','Barrage'].includes(game.loadout.rack)?3:game.loadout.rack==='Pincer'?2:1},(_,i)=><em key={i} data-lit={game.arsenal.locks.length>i}/>)}
      </span>}
    </div>}
    {!touch&&<><div ref={instruments} className="nf-flight-bottom"><div className="nf-speed"><b>{display(hud.speed??game.speed)}</b><small>SPEED</small></div><div className="nf-meters nf-secondary-meters"><Meter label={details||hud.combat?'Energy':'Heat'} value={details||hud.combat?(hud.energy??game.energy):(hud.heat??game.heat)} tone={details||hud.combat?'energy':'heat'}/><Meter label={hud.boostCooling?<span className="nf-recharge" aria-label="Boost recharging">Boost ↻</span>:'Boost'} value={hud.boost??game.boost} tone="boost"/></div></div>
    <div className="nf-left-controls">
    <Payload game={game} hold={holdProps("m")}/>
    {hud.combat&&<div className="nf-armament">
      <button onClick={()=>action('pattern')} aria-label={'Cycle firing pattern · '+hud.combat.pattern} title="Cycle firing pattern (B)">
        <span aria-hidden="true">{Array.from({length:hud.combat.bolts},(_,i)=><i key={i} style={{transform:'rotate('+(hud.combat.pattern==='Fan'?(i-(hud.combat.bolts-1)/2)*13:0)+'deg)'}}/>)}</span>
        {hud.combat.pattern} <kbd>B</kbd>
      </button>

      <div className="nf-cell-times" role="group" aria-label="Active weapon boosts">
      {hud.combat.splitter>0&&<small style={{color:CELLS.splitter.color}}>+2 bolts · {Math.ceil(hud.combat.splitter)}s</small>}
      {hud.combat.rapid>0&&<small style={{color:CELLS.rapid.color}}>Rapid · {Math.ceil(hud.combat.rapid)}s</small>}
      </div>
    </div>}
    <button className="nf-fire" aria-label="Fire" {...holdProps('fire')} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();keys.current.add('fire')}}} onKeyUp={e=>{if(e.key==='Enter')keys.current.delete('fire')}} onBlur={()=>keys.current.delete('fire')}>Fire<small>{game.loadout.gun} · F</small></button></div></>}
    {impact==='kill'&&<div className="vm-kill" role="status">{reaction.current.reward}</div>}
    <FleetStatus game={game}/>
    {touch&&<div className="vm-flight">
      <div className="vm-steering" data-hidden={game.missionElapsed>4&&fingers.current.size!==2} role="status">{tilt.ready?'Tilt steering': 'Drag to steer'}{fingers.current.size===2?' · Braking':''}</div>
      <MobileControls game={game} holdProps={holdProps}/>
    </div>}
    {notice&&<div className="nf-notice" role="status">{notice}</div>}
    </div>

    </div>
    {overlay==='scene'&&!error&&<StoryScene pauseRef={scenePaused} key={mission.id} index={game.missionIndex} choices={game.storyChoices} finish={()=>setOverlay('briefing')}/>}
    {((overlay&&overlay!=='scene')||error)&&<div className={overlay==='briefing'?'nf-modal nf-briefing':'nf-modal'} role="dialog" aria-modal="true" aria-label="Flight command"><section key={overlay}>
      <div className="nf-eyebrow">{overlay==='briefing'?
        `CHAPTER ${String(mission.chapter).padStart(2,'0')} / 08 · ${sector.name.toUpperCase()}`:'FLIGHT COMMAND'}</div>
      {error?<><h2>{'Graphics unavailable'}</h2><p>{error}</p><button className="nf-launch" onClick={onMenu}>Return to hangar</button></>:

      overlay==='gateway'?<>
        <h2>The last crossing</h2>
        <p>Tal is through. Your ship holds the only safe coordinates. Who gets to follow?</p>
        <div className="nf-approach nf-signal-options">
          <button autoFocus onClick={()=>crossGateway('open')}>Share the route<small>Reach the public transmitter. Stragglers and hostile ships will both have access.</small></button>
          <button onClick={()=>crossGateway('seal')}>Seal the gateway<small>Reach the quarantine switch. The convoy stays safe, but anyone left behind must find another way.</small></button>
        </div>
      </>:
      overlay==='decision'?<SignalDecision choose={enterRoute} onMenu={onMenu}/>:
      overlay==='briefing'?<MissionBriefing game={game} tilt={touch?tilt:null} key={game.missionIndex} recovery={recovery} restore={restore} replay={()=>setOverlay('scene')} mission={mission} choices={game.storyChoices}
        checkpoint={save.checkpoint} resume={enterRoute} approach={approach}
        begin={()=>{storeStage(null);setPause(false)}} onMenu={onMenu} onSave={onSave}/>:
      overlay==='help'?<><h2>Flight controls</h2><p>1 Overhead · 2 Chase · 3 Cockpit. O toggles the north-up view. Z switches between cockpit and chase.</p><p>Drag across the flight view to steer. Hold F or the left Fire button to shoot. On a phone, tilt the screen or drag across open space. Hold two fingers on open space to brake. Press G for Cruise and [ or ] to change speed gear. Boost includes forward thrust. Brake cancels Cruise. The amber diamond shows your route, blue circles mark allies and red brackets mark enemies. A white dot leads a moving target. Scroll or pinch to zoom.</p><div className="nf-control-table">{[['W / S','Forward / reverse'],['A / D','Strafe'],['R / V','Rise / descend'],['Q / E','Roll'],['Arrow keys','Pitch / yaw'],['Shift / Space','Boost / brake'],['F / left click','Fire'],['M / right click','Launch tracked missiles'],['U','Support system'],['T / X / C','Target / scan / dock'],['Z / P','FPP / TPP view · pause'],['+ / − / 0','Zoom in / out / reset']].map(([k,v])=><div key={k}><b>{k}</b><span>{v}</span></div>)}</div><button className="nf-launch" onClick={()=>setPause(false)}>Resume flight</button></>:
      overlay==='result'?<MissionResult game={game} mission={mission} next={next} onMenu={onMenu}/>:
      <><div className="vx-paused"><h2>Flight paused</h2>
      <button className="nf-launch" onClick={()=>setPause(false)}>Resume flight</button></div>
      <div className="vx-condition">Shield {Math.ceil(game.shield)}% · Hull {Math.ceil(game.hull)}%</div>
      <label className="nf-volume">Aim sensitivity <output>{Math.round(gainUI*100)}%</output>
        <input aria-label="Aim sensitivity" type="range" min=".4" max="2" step=".05" value={gainUI}
          onChange={e=>{setGainUI(+e.target.value);try{localStorage.setItem('voidroit-aim',e.target.value)}catch{}}}/>
      </label>
      <RackSelector game={game} refresh={()=>setHud(getSnapshot(game))}/>
      {game.assist&&<div className="vx-gears" role="group" aria-label="Cruise gear">
        {['Precision','Cruise','Pursuit'].map((name,i)=><button className="nf-outline" key={name}
          aria-pressed={(game.gear??1)===i} onClick={()=>changeGear(i)}>{name} · {[38,69,92][i]}%</button>)}
      </div>}
      {touch&&<div className="nf-settings-actions">
        <LayoutSettings/>
        {tilt.supported&&<button className="nf-outline" onClick={tilt.toggle}>{tilt.enabled?'Use drag steering':'Enable tilt steering'}</button>}
        {tilt.ready&&<button className="nf-outline" onClick={()=>{tilt.center();setPause(false)}}>Center tilt and resume</button>}
        <button className="nf-outline" onClick={()=>action('pattern')}>Gun pattern · {hud.combat.pattern}</button>
        <button className="nf-outline" disabled={game.arsenal.system>0}
          onClick={()=>{setPause(false);game.arsenal.activate=true}}>Deploy {game.loadout.system}</button>
        <p className="nf-assist-status">
          {tilt.status}
          Hold two fingers on open space to brake. Release to cruise.
        </p>
      </div>}
      {hud.combat&&<>
        <button className="nf-outline" aria-pressed={game.focusEnabled} onClick={()=>{
          game.focusEnabled=!game.focusEnabled;
          game.focus.ticks=game.focus.impactTicks=0;
          setHud(getSnapshot(game));
        }}>Combat slow motion {game.focusEnabled?'on':'off'}</button>
        <p className="nf-assist-status">{touch?'Change gun pattern above.':'Double-tap A or D to roll. Press B to change pattern.'} Use Fan for groups and Twin for large ships. Equipped flares deploy automatically against missiles.</p>
      </>}
      {!game.junior&&<div className="nf-settings-actions">
        <button className="nf-outline" aria-pressed={game.assist} onClick={()=>{game.assist=true;setHud(getSnapshot(game))}}>Assisted flight</button>
        <button className="nf-outline" aria-pressed={!game.assist} onClick={()=>{game.assist=false;setHud(getSnapshot(game))}}>Simulation flight</button>
      </div>}
      <div className="nf-settings-actions">
        <button className="nf-outline" aria-pressed={game.autoGuns} onClick={()=>{game.autoGuns=!game.autoGuns;setHud(getSnapshot(game))}}>Auto guns · {game.autoGuns?'On':'Off'}</button>
        {document.fullscreenEnabled&&<button className="nf-outline" onClick={async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{showNotice('Fullscreen unavailable')}}}>Toggle fullscreen</button>}
      </div>
      <label className="nf-volume">Camera zoom <output>{Math.round(zoomUI*100)}%</output>
        <input type="range" min=".55" max="1.25" step=".01" value={zoomUI} onChange={e=>changeZoom(+e.target.value)}/>
      </label>
      <div className="nf-settings-actions nf-zoom-options">{[['Close',1.22],['Standard',1],['Far',.68]].map(([name,value])=>
        <button className="nf-outline" key={name} aria-pressed={zoomUI===value} onClick={()=>changeZoom(value)}>{name}</button>)}</div>
      <p className="nf-assist-status">{game.assist?'Thrusters correct drift while you steer.':'Coast freely. Brake to stop and lead your shots manually.'} Scroll, pinch or use + / − to zoom. 0 resets.</p><p className="nf-settings-status">{compat?'Compatibility graphics':'3D graphics'} · {audioState==='running'?(mutedUI?'Audio muted':'Audio ready'):'Tap Enable sound to start audio'}</p><div className="nf-settings-actions"><button className="nf-outline" onClick={()=>action('camera')}>{view==='chase'?'Switch to FPP':'Switch to TPP'}</button><button className="nf-outline" onClick={()=>{audio.current?.unlock();if(audioState==='running')muted.current=!muted.current;audio.current?.mute(muted.current);setMutedUI(muted.current)}}>{soundLabel}</button><button className="nf-outline" onClick={()=>{clearInput();setTouch(!touch)}}>{touch?'Hide touch controls':'Touch controls'}</button><button className="nf-outline" onClick={()=>setOverlay('help')}>Controls</button></div>{<div className="nf-settings-actions">{[['target','Target'],['scan','Scan'],['dock','Dock']].filter(([id])=>!game.signals||id==='target').map(([id,label])=><button className="nf-outline" key={id} onClick={()=>{action(id);setPause(false)}}>{label}</button>)}</div>}<label className="nf-volume">Audio volume <output>{Math.round(volume*100)}%</output><input aria-label="Audio volume" type="range" min="0" max="1" step=".05" value={volume} onChange={e=>{const v=+e.target.value;setVolume(v);audio.current?.unlock();audio.current?.volume(v)}}/></label>{hud.combat&&[['Weapons',weapons,setWeapons],['Engines',engines,setEngines],['Radio',radio,setRadio]].map(([label,value,set])=>
        <label key={label} className="nf-volume">{label}<output>{Math.round(value*100)}%</output>
        <input aria-label={label} type="range" min="0" max="1" step=".05" value={value} onChange={e=>{set(+e.target.value);audio.current?.channel(label,+e.target.value)}}/></label>)}

      <label className="nf-volume">Music volume <output>{Math.round(musicLevel*100)}%</output><input aria-label="Music volume" type="range" min="0" max="1" step=".05" value={musicLevel} onChange={e=>{const v=+e.target.value;setMusicLevel(v);audio.current?.unlock();audio.current?.musicVolume?.(v)}}/></label>

      <button className="nf-outline" onClick={restart}>Restart encounter</button><button className="nf-outline" onClick={onMenu}>Return to hangar</button></>}
    </section></div>}
  </main>;
}
export default function NovaGame(){
  const [pilot,setPilot]=useState(()=>{
    try{return pilotProfile(JSON.parse(localStorage.getItem(PILOT_KEY)))}catch{return pilotProfile()}
  });
  function savePilot(data){
    const next=pilotProfile(data);
    setPilot(next);
    try{localStorage.setItem(PILOT_KEY,JSON.stringify(next))}catch{/* Session-only when storage is unavailable. */}
  }
  const [save,setSave]=useState(readSave),[game,setGame]=useState(null);
  useEffect(()=>{const title=document.title;document.title='VOIDROIT — The Helion War';return()=>{document.title=title}},[]);
  useEffect(()=>{
    const press=e=>{
      if(e.target.closest?.('.nh'))onGamePress(e,()=>switchClick());
    };
    document.addEventListener('pointerdown',press,true);
    document.addEventListener('click',press,true);
    return ()=>{document.removeEventListener('pointerdown',press,true);document.removeEventListener('click',press,true)};
  },[]);
  const progress = useRef(save);
  function saveProgress(patch){
    const next = mergeProgress(progress.current,patch);
    progress.current = next;
    persist(next);
    setSave(next);
  }

  const last=useRef({difficulty:save.difficulty});
  function launch(ship,chapter,difficulty){
    last.current={chapter,difficulty};
    primeFlightAudio();
    const g=createGame(ship,'story',chapter,save.choices,difficulty,pilot);
    loadEquipment(g,Math.max(save.unlocked,chapter)+1);
    g.focusEnabled=!matchMedia('(prefers-reduced-motion: reduce)').matches;

    saveProgress({ship,difficulty,started:true});setGame(g);
  }
  return game?<Flight savePilot={savePilot} game={game} save={save} onSave={saveProgress} onMenu={()=>{

    const next=game.missionIndex+Number(game.missionStatus==='success');
    last.current.chapter=Math.min(progress.current.unlocked,next);
    setGame(null);
  }}/>:<Menu signalNames={signalNames} last={last.current} pilot={pilot} savePilot={savePilot} save={save} onLaunch={launch} onExit={()=>{window.location.href=sitePath('/')}}/>;
}
