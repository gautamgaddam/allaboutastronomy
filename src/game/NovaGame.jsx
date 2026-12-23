import {Jump,RadioCaption,warmJump} from './jump/Jump.jsx';
import {GalaxyMap,Transit,Surface,RaceResult,JuniorGuide} from './NovaActivities.jsx';
import {pilotProfile,PILOT_KEY,PORTS,land,travel} from './novaAdventure.js';
import { drawCockpit } from './novaCockpit.js';
import { sitePath } from '../sitePath.js';
import React, {useEffect, useRef, useState} from 'react';
import {createWorld} from './novaWorld.js';
import {createCompatibilityWorld} from './novaCompatibility.js';
import {CELLS,cyclePattern,runFlightClock} from './novaCombat.js';
import {sorties} from './novaWings.js';
import {beginSortie,startPatrol,FIXED_STEP, advanceEffects, skipJump, createGame, stepGame, getSnapshot, MISSIONS, SECTORS, STORY_CAST, setMissionApproach, chooseGateway, chooseSignalRoute, resumeSignalRoute, advanceMission, retryMission, cycleTarget, scanTarget, dock, aimMouse} from './novaSim.js';
import {leaveRoom,connectRoom,applyRoomState} from './novaNetwork.js';
import {createFlightAudio, primeFlightAudio} from './novaAudio.js';
import {SAVE_KEY, DEFAULT_PROGRESS, normalizeProgress, mergeProgress} from './novaProgress.js';
import {boundZoom} from './novaCamera.js';
import {createRadar,lockInfo} from './novaRadar.js';
import './nova.css';
import './novaActivities.css';
import {Menu} from './NovaHangar.jsx';
import {StoryScene,Portrait,Threat,firstOverlay} from './NovaStory.jsx';
import {gameRoute,routeURL,safeEntry} from './novaRoutes.js';
import {Glyph} from './FlightDeck.jsx';
import {flightGuide} from './novaGuide.js';
import './flightDeck.css';
import {queueDash} from './novaTactics.js';

function readSave() {
  try {
    return normalizeProgress(JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'));
  } catch { return normalizeProgress(DEFAULT_PROGRESS); }
}
function persist(p) { try { localStorage.setItem(SAVE_KEY,JSON.stringify(p)); } catch {} }
const clamp = (n,a,b)=>Math.max(a,Math.min(b,n));
const display = n=>Math.round(Number(n)||0).toLocaleString('en-US');
const keyMap = new Set(['w','s','a','d','r','v','q','e','arrowup','arrowdown','arrowleft','arrowright',' ','shift','f','fire']);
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
    <small>Retry starts here with your chosen route and a fully restored ship.</small>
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

function MissionBriefing({replay,mission, choices, checkpoint, resume, approach, begin, onMenu, onSave}) {
  const sortie=sorties[mission.id];
  const [combat,setCombat]=useState(!!sortie);
  const [battery,setBattery]=useState('shield');
  const savedRoute = mission.id==='lost-signals' && checkpoint;
  const insertion = choices['enemy-lines'] || 'jam';
  function launch() {
    if(savedRoute) onSave({checkpoint:null});
    if(mission.id==='enemy-lines' && !choices['enemy-lines']) approach('jam');
    begin(combat,battery);
  }
  return <>
    <h2>{mission.title}</h2>
    {sortie&&!['first-flight','great-siege'].includes(mission.id)&&<div className="fd-path" role="group" aria-label="Mission route">
      <button aria-pressed={combat} onClick={()=>setCombat(true)}>Combat</button>
      <button aria-pressed={!combat} onClick={()=>setCombat(false)}>Original route</button>
    </div>}
    <ol className="nf-route" aria-label="Mission stages">
      {(combat?sortie.steps.filter((_,i)=>mission.id!=='enemy-lines'||choices.shadows!=='ghost'||i!==1):mission.stages).map(stage=><li key={stage}>{stage}</li>)}
    </ol>
    {combat?<p>{sortie.brief}</p>:<><p>{mission.description}</p><p className="nf-dialogue">{mission.briefing}</p></>}
    {combat&&mission.id==='first-flight'&&<p>Steer toward red markers and hold Fire or F. Release to cool the blasters.</p>}
    {combat&&mission.id==='first-flight'&&<div className="nf-approach">
      <b>Who gets Lin’s battery after the battle?</b>
      <button aria-pressed={battery==='shield'} onClick={()=>setBattery('shield')}>Convoy · +65 shields per transport</button>
      <button aria-pressed={battery==='wing'} onClick={()=>setBattery('wing')}>Lin · She joins your wing</button>
    </div>}
    <div className="nf-cast" aria-label="People in this chapter">
      {mission.voices.map(id=>{
        const {name,role} = STORY_CAST[id];
        return <div className="nf-cast-member" key={id}>
          <Portrait id={id}/>
          <div><b>{name}</b><small>{role}</small></div>
        </div>;
      })}
    </div>
    {['invasion','new-frontier'].includes(mission.id)&&choices['first-flight']&&<p className="nf-consequence">
      {choices['first-flight']==='wing'?'Lin Orra is flying cover beside Tal.':'Lin’s reserve battery adds 65 shield points to each transport.'}
    </p>}
    {mission.id==='enemy-lines'&&choices.shadows==='ghost'&&<p className="nf-consequence">{combat?'Your stealth code bypasses the diamond patrol.':'The first upload will pass without reinforcements.'}</p>}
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
    {savedRoute&&<button className="nf-launch" onClick={()=>resume(savedRoute,true)}>Resume · {signalNames[savedRoute]}</button>}
    <button className={savedRoute?'nf-outline':'nf-launch'} onClick={launch}>
      {savedRoute?(combat?'Restart from jammers':'Restart from beacon scan'):'Begin mission'}
    </button>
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
    {game.chapterStars>0&&!failed&&!complete&&<p className="nf-consequence">+3 ★ · Spend your stars in the garage.</p>}
    {!failed&&<>
      <p className="nf-dialogue">{mission.outcome}</p>
      {mission.id==='shadows'&&<p className="nf-consequence">{game.alarmsRaised
        ? 'The receivers logged your engine signature. Expect reinforcements at the relay.'
        : 'No alarms. Sera kept a working access code to bypass the first patrol in Behind Enemy Lines.'}</p>}
      {mission.id==='first-flight'&&<p className="nf-consequence">{game.linOutcome==='wing'
        ? 'Lin got her fighter off the ridge. She’ll fly cover for Tal and Haven.'
        : 'Lin stayed at the shelter. Her battery gives Tal and Haven 65 more shield points each.'}</p>}
      {game.gatePolicy&&<p>{game.gatePolicy==='open'?'The navigation charts spread across the colonies. Pilots answer distress calls on both sides.':'The pursuit fleet vanishes from Tal’s radar. The colonies begin searching for a second crossing.'}</p>}
      {mission.id!=='great-siege'&&<SignalOutcome mission={mission} route={game.storyChoices['lost-signals']}/>}
    </>}
    <button className="nf-launch" onClick={next}>{failed?'Retry mission':complete?'Return to hangar':proceed}</button>
    {!complete&&<button className="nf-outline" onClick={onMenu}>Hangar</button>}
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

function FlightSight({hud}){
  const {hit,kill}=hud.feedback;
  return <svg className="nf-sight" viewBox="-32 -32 64 64" aria-hidden="true">
    {[-1,1].map(side=>{
      const value=side<0?hud.boost:hud.heat;
      return <g key={side} transform={'scale('+side+' 1)'}>
        <path d="M15 17 A23 23 0 0 0 15 -17" stroke="#cdeaff55"/>
        <path d="M15 17 A23 23 0 0 0 15 -17" pathLength="100" strokeDasharray={value+' 100'} stroke={side<0?'#54edff':value>80?'#ff5248':'#ffbc68'}/>
        <path d="M10 0h6" stroke="#fff"/>
      </g>
    })}
    <circle r="2" fill="#eeffb5" stroke="none"/>
    {(hit||kill)&&<path d="M5 5l6 6M-5 5l-6 6M5 -5l6 -6M-5 -5l-6 -6" stroke={kill?'#ffb347':'white'}/>}
  </svg>
}

function Flight({game,session,save,onSave,onMenu,savePilot}) {
  const savedStars=useRef(game.pilot.stars);
  function skipTransit(){
    if(!skipJump(game))return;
    // Compatibility graphics can retain the old sector's projected labels until the next paint.
    if(radarLayer.current)radarLayer.current.hidden=true;
    audio.current?.update(game,false);
    setLock(lockInfo(game));
    setHud(getSnapshot(game));
  }
  function beginTrip(destination,universe){
    const jumping=destination!==undefined;
    if(!(jumping?travel(game,destination,universe):land(game))){
      showNotice('Fly closer to the green landing pad or return via the map.');
      return;
    }
    setPause(false);if(!jumping)audio.current?.play('dock');setHud(getSnapshot(game));
  }
  function restart(){
    retryMission(game);lastStatus.current='';setHud(getSnapshot(game));setPause(false);
  }
  const canvas=useRef(null), world=useRef(null), keys=useRef(new Set()), paused=useRef(game.mode==='story'), camera=useRef('chase'), lastStatus=useRef('');
  const network=useRef(null),audio=useRef(null),muted=useRef(false),held=useRef(new Map()),cruise=useRef(false);
  const [hud,setHud]=useState(()=>getSnapshot(game)),[overlay,setOverlay]=useState(()=>game.mode==='story'?firstOverlay(game.missionIndex,save.checkpoint):''),[view,setView]=useState('chase'),[error,setError]=useState(''),[touch,setTouch]=useState(()=>window.matchMedia?.('(pointer: coarse), (max-width:760px)').matches||navigator.maxTouchPoints>0),[notice,setNotice]=useState(''),[compat,setCompat]=useState(false);
  const currentOverlay=useRef(overlay),scenePaused=useRef(false);
  currentOverlay.current=overlay;
  const taps=useRef({});
  const [weapons,setWeapons]=useState(.85),[engines,setEngines]=useState(.7);
  const dashboard=useRef(null), instruments=useRef(null);
  const radarLayer=useRef(null), showDetails=useRef(false), fingers=useRef(new Map());
  const zoom=useRef(1),[zoomUI,setZoom]=useState(1);
  function changeZoom(value){
    zoom.current=boundZoom(value);
    setZoom(zoom.current);
  }
  const [lock,setLock]=useState(()=>lockInfo(game));
  const [radioLevel,setRadioLevel]=useState(1);
  const [mutedUI,setMutedUI]=useState(false),[volume,setVolume]=useState(.7);
  const stick=useRef(null),stickKnob=useRef(null),stickAim=useRef({x:0,y:0});
  const [details,setDetails]=useState(false),[cruising,setCruising]=useState(false),[musicLevel,setMusicLevel]=useState(.45),[audioState,setAudioState]=useState('suspended');
  function clearInput(){taps.current={};if(game.dash)game.dash.request=0;keys.current.clear();held.current.clear();cruise.current=false;setCruising(false);fingers.current.clear();releaseStick();network.current?.input(new Set())}
  function inputKeys(){const input=new Set(keys.current);for(const k of held.current.values())input.add(k);if(cruise.current||input.has('shift'))input.add('w');if(input.has(' ')){input.delete('w');input.delete('shift')}return input;}
  function stickStep(dt){const x=stickAim.current.x*360*dt,y=stickAim.current.y*360*dt;if(x||y){if(session)network.current?.aim(x,y);else aimMouse(game,x,y)}}

  const noticeTimer = useRef();
  useEffect(()=>()=>clearTimeout(noticeTimer.current),[]);
  function showNotice(text){
    clearTimeout(noticeTimer.current);
    setNotice(text);
    if(text)noticeTimer.current=setTimeout(()=>setNotice(''),2400);
  }
  function setPause(v,which='pause'){
    if(v&&which==='map'){warmJump();audio.current?.warmRadio();}
    paused.current=v;clearInput();audio.current?.unlock();audio.current?.play('ui');setOverlay(v?which:'')}
  function action(a,mode){
    audio.current?.play('ui');
    if(a==='patrol'){
      if(!session&&startPatrol(game)){setHud(getSnapshot(game))}
      return;
    }
    if(a==='map'){if(!session&&game.mode==='free'&&!game.transit&&!game.surface)setPause(true,'map');return;}
    if(a==='land'){if(!session&&game.mode==='free'&&!game.transit)beginTrip();return;}
    if(game.transit||game.surface||(game.race&&a!=='camera'))return;
    if(a==='pattern')cyclePattern(game);
    if(a==='target'&&cycleTarget(game)&&!game.battle)showNotice('Target changed')
    if(a==='scan'&&!game.battle&&(game.mode==='free'||getSnapshot(game).survey)){scanTarget(game);if(!game.scanning)showNotice(game.message)}
    if(a==='dock'&&game.mode==='free'&&!game.battle){dock(game);showNotice(game.message)}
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
    onSave({checkpoint:route});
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
      if(game.missionStatus==='complete'){
        setHud(getSnapshot(game));
        return;
      }
      lastStatus.current='';paused.current=true;clearInput();setOverlay(firstOverlay(game.missionIndex,save.checkpoint));setHud(getSnapshot(game));return;
    }
    if(game.missionStatus==='failed'){retryMission(game);lastStatus.current='';setPause(false);setHud(getSnapshot(game));return;}
    onMenu();
  }
  useEffect(()=>{
    let raf=0,last=0,ui=0,renderer,lastRender=0;
    const sound=createFlightAudio(!session&&!game.race);audio.current=sound;sound.unlock();
    const unlock=()=>sound.unlock();window.addEventListener('pointerdown',unlock);window.addEventListener('keydown',unlock);
    if(session)network.current=connectRoom(session,p=>applyRoomState(game,p),msg=>{paused.current=true;setError('Cooperative connection lost. '+msg)});
    try{
      const probe=document.createElement('canvas'),gl=probe.getContext('webgl2');
      if(gl){gl.getExtension('WEBGL_lose_context')?.loseContext();renderer=createWorld(canvas.current)}
      else{renderer=createCompatibilityWorld(canvas.current);setCompat(true)}
      world.current=renderer;
    } catch(e){setError('3D graphics could not start. Try enabling hardware acceleration or using another browser.');window.removeEventListener('pointerdown',unlock);window.removeEventListener('keydown',unlock);sound.dispose();network.current?.dispose();return}
    const drawRadar=createRadar(radarLayer.current,renderer);
    const wheel=e=>{
      if(paused.current)return;
      e.preventDefault();
      changeZoom(zoom.current*Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-180,180)*.0016));
    };
    const surface=canvas.current;
    surface.addEventListener('wheel',wheel,{passive:false});
    let wasJumping=false,finale=0;
    const frame=t=>{
      const dt=last?Math.min(.12,(t-last)/1000):1/60;last=t;
      // Progress is already saved. Only the debris moves during the final shot.
      if(finale>0){
        advanceEffects(game,dt*.72);
        finale-=dt;
        if(finale<=0)setOverlay(game.missionStatus==='decision'?'decision':'result');
      }
      if(!paused.current){
        if(session){stickStep(dt);network.current?.input(inputKeys());}
        else runFlightClock(game,dt,FIXED_STEP,step=>{
          stickStep(step);
          for(const event of stepGame(game,inputKeys(),step))sound.play(event.type,event);
        });
        if(!session&&game.pilot.stars!==savedStars.current){
          savedStars.current=game.pilot.stars;savePilot(game.pilot);
        }
        if(game.missionStatus!==lastStatus.current){
          lastStatus.current=game.missionStatus;
          if(game.missionStatus==='success'){
            const unlocked = Math.min(MISSIONS.length-1,game.missionIndex+1);
            onSave({
              unlocked,choices:{...game.storyChoices},
              ...(game.missionIndex===MISSIONS.length-1 ? {completed:true} : {}),
              ...(game.signals ? {checkpoint:null} : {})
            });
          }
          if(game.missionStatus!=='active'){
            paused.current=true;clearInput();showNotice('');setHud(getSnapshot(game));
            if(!session&&(game.missionStatus==='success'||game.missionStatus==='decision'&&game.battle)&&game.killTicks&&game.focusEnabled)finale=1.05;
            else setOverlay(['decision','gateway'].includes(game.missionStatus)?game.missionStatus:'result');
          }
        }
      }
      const inScene=currentOverlay.current==='scene';
      sound.update(game,paused.current,inScene&&!scenePaused.current&&!document.hidden);
      // The introduction covers the entire viewport. Keep the score running,
      // but skip GPU work and HUD updates until the briefing becomes visible.
      if(inScene){lastRender=0;raf=requestAnimationFrame(frame);return;}
      // Render the destination under the final fade. Avoid drawing a second full scene behind the deck.
      const trip=game.transit;
      const covered=trip?.kind==='jump'&&trip.elapsed>.35&&trip.duration-trip.elapsed>.7;
      if(covered)lastRender=0;
      else if(!renderer.compatibility||!lastRender||t-lastRender>=32){
        const elapsed=lastRender?(t-lastRender)/1000:dt;
        if(!game.surface)renderer.render(game,elapsed,camera.current,zoom.current);
        if(camera.current==='cockpit'&&dashboard.current){
          drawCockpit(dashboard.current,game,inputKeys(),instruments.current.offsetWidth);
        }
        drawRadar(game,showDetails.current);
        if(radarLayer.current.hidden)radarLayer.current.hidden=false;
        lastRender=t;
      }
      ui+=dt;
      if(ui>.09||(!game.transit&&wasJumping)){
        wasJumping=game.transit?.kind==='jump';ui=0;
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
        if(['settings','help','audio'].includes(currentOverlay.current))setOverlay('pause');
        else setPause(!paused.current);
        return;
      }
      if(paused.current||e.repeat&& !keyMap.has(k))return;
      if(game.transit?.kind==='jump'){
        if(k===' '){e.preventDefault();if(!e.repeat)skipTransit();}
        return;
      }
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
      if(keyMap.has(k)){e.preventDefault();if(k===' '){cruise.current=false;setCruising(false)}keys.current.add(k)}
      const cameraKey={'1':'overhead','2':'chase','3':'cockpit',o:camera.current==='overhead'?'chase':'overhead'}[k];
      if(cameraKey&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();actions.current('camera',cameraKey);return}
      if(!e.repeat&&game.mode==='story'&&!e.metaKey&&!e.ctrlKey&&k==='b')actions.current('pattern');
      if(!e.repeat){const map={t:'target',x:'scan',c:'dock',z:'camera',g:'map',l:'land'};if(map[k])actions.current(map[k])}
    };
    const up=e=>{if(e.key===' '&&!paused.current&&!['INPUT','SELECT','TEXTAREA'].includes(document.activeElement?.tagName))e.preventDefault();keys.current.delete(e.key.toLowerCase())};
    const visibility=()=>{if(document.hidden&&!paused.current){clear();paused.current=true;sound.update(game,true);setOverlay('pause')}};
    document.addEventListener('visibilitychange',visibility);
    window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',clear);
    return ()=>{surface.removeEventListener('wheel',wheel);radarLayer.current?.replaceChildren();document.removeEventListener('visibilitychange',visibility);cancelAnimationFrame(raf);renderer.dispose();world.current=null;network.current?.dispose();network.current=null;sound.dispose();window.removeEventListener('pointerdown',unlock);window.removeEventListener('keydown',unlock);window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',clear);clear()};
  },[game]);
  const mission=MISSIONS[game.missionIndex]||MISSIONS[0],sector=SECTORS[game.sector]||SECTORS[0];
  function pointerDown(e){
    if(paused.current||game.surface||game.transit||fingers.current.size>=2)return;
    audio.current?.unlock();
    fingers.current.set(e.pointerId,[e.clientX,e.clientY]);
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function pointerMove(e){
    const points=fingers.current, last=points.get(e.pointerId);
    if(!last||paused.current)return;
    const {clientX:x,clientY:y}=e;
    points.set(e.pointerId,[x,y]);
    if(points.size===2){
      const other=[...points].find(([id])=>id!==e.pointerId)[1];
      const previous=Math.hypot(last[0]-other[0],last[1]-other[1]);
      if(previous>8)changeZoom(zoom.current*Math.hypot(x-other[0],y-other[1])/previous);
    }else if(session)network.current?.aim(x-last[0],y-last[1]);
    else aimMouse(game,x-last[0],y-last[1]);
  }
  function pointerUp(e){fingers.current.delete(e.pointerId)}
  function touchKey(k,down,e){
    e.preventDefault();if(down&&paused.current)return;
    if(down){audio.current?.unlock();e.currentTarget.setPointerCapture(e.pointerId);held.current.set(e.pointerId,k);if(k===' '){cruise.current=false;setCruising(false)}}
    else held.current.delete(e.pointerId);
  }
  function toggleCruise(){audio.current?.unlock();audio.current?.play('ui');cruise.current=!cruise.current;setCruising(cruise.current)}
  function steerStick(e,start=false){
    e.preventDefault();if(paused.current)return;
    if(start){audio.current?.unlock();e.currentTarget.setPointerCapture(e.pointerId);const r=e.currentTarget.getBoundingClientRect();stick.current={id:e.pointerId,x:r.left+r.width/2,y:r.top+r.height/2};}
    if(!stick.current||stick.current.id!==e.pointerId)return;
    const dx=e.clientX-stick.current.x,dy=e.clientY-stick.current.y,d=Math.max(1,Math.hypot(dx,dy)/38),x=dx/d,y=dy/d;
    if(stickKnob.current)stickKnob.current.style.transform=`translate(${x}px,${y}px)`;
    const amount=Math.hypot(x,y),gain=amount>5?(amount-5)/33/amount:0;stickAim.current={x:x*gain,y:y*gain};
  }
  function releaseStick(){stick.current=null;stickAim.current={x:0,y:0};if(stickKnob.current)stickKnob.current.style.transform='translate(0,0)';}
  function holdProps(k){return {onPointerDown:e=>touchKey(k,true,e),onPointerUp:e=>touchKey(k,false,e),onPointerCancel:e=>touchKey(k,false,e),onLostPointerCapture:e=>touchKey(k,false,e)}}
  const feedback=!session&&hud.feedback;
  const racing=!!hud.race;
  const [goal,tip,rules,portHint]=flightGuide(game,hud,touch,session,lock);
  const battle=hud.battle&&!hud.battle.done?hud.battle:null;
  const streamlined=game.mode==='story'||!!hud.battle;
  const exploring=game.mode==='free'&&!session;
  const soundLabel=audioState==='running'?(mutedUI?'Sound off':'Sound on'):'Enable sound';
  return <main className={'nf-flight nf-clean'+(streamlined?' fd-sortie':'')+(hud.combat?' ns-story':'')+(racing?' nv-racing':'')+(exploring?' nv-roaming':'')+(view==='cockpit'?' nf-cockpit':'')+(hud.boosting?' nf-boosting':'')+(touch?' nf-has-touch':'')+(details?' nf-detailed':'')}>
    <div className={overlay==='briefing'?'nf-preview-flight':undefined} inert={Boolean(overlay||error||game.missionStatus!=='active')}>
    <canvas ref={canvas} className="nf-world" onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp} onLostPointerCapture={pointerUp} onContextMenu={e=>e.preventDefault()}/>
    <div className="nf-flight-shade"/>
    {view==='overhead'&&<div className="nf-north" aria-label="North up">▲ N</div>}
    <div hidden={!!(hud.surface||hud.transit)}>
    {view==='cockpit'&&<canvas ref={dashboard} className="nf-dashboard" aria-hidden="true"/>}
    <header className="nf-flight-head"><div className="nf-flight-location">{!feedback&&hud.weaponBoostSeconds>0
      ? <small className="nf-weapon-boost" role="status">OVERCHARGE · {Math.ceil(hud.weaponBoostSeconds)}s</small>
      : <small>HELION FLIGHT NETWORK · {session?'COOPERATIVE':(hud.difficulty||'medium').toUpperCase()}</small>}<strong>{sector.name}{hud.universe===2?' · U02':''}</strong></div><div className="nf-head-actions"><button aria-label={'Switch to '+(view==='chase'?'first person cockpit':'third person chase')+' view'} onClick={()=>action('camera')}><Glyph name="camera"/></button>
      <button aria-label="Overhead view" title="Overhead view (O)" aria-pressed={view==='overhead'} onClick={()=>action('camera',view==='overhead'?'chase':'overhead')}>Top</button>
      <button aria-pressed={details} onClick={()=>{showDetails.current=!details;setDetails(!details)}}>{details?'Hide details':'Details'}</button><button aria-label="Pause" onClick={()=>setPause(true)}><Glyph name="pause"/></button></div></header>
    <div className="nf-mission-stack">
    {racing?<aside className="nf-objective nv-race-hud"><b>{PORTS[game.sector].course} · {hud.race.place}/4</b>
      <p>Gate {Math.min(hud.race.index+1,hud.race.count)} / {hud.race.count} · {hud.race.time.toFixed(1)} s</p>
      <progress value={hud.race.index} max={hud.race.count} aria-label="Gates cleared"/>
      <div className="fd-tip">{hud.race.missed?'Missed · Line up with green again':!hud.speed&&!game.junior?(touch?'Tap Cruise · Steer through green':'Hold W · Steer through green'):'Green first · Blue next'}</div></aside>:streamlined?<aside className="nf-objective fd-strip" aria-label="Current objective">
      {battle&&<b>{battle.wave}/{battle.total}</b>}
      {hud.survey?.inRange&&!hud.scanning?
        <button onClick={()=>action('scan')}>Scan {hud.survey.name}</button>:
        <span>{hud.scanning?'Scanning '+Math.round(hud.scanProgress*100)+'%':hud.survey?'Approach '+hud.survey.name:goal}</span>}
      {!battle&&(hud.guide||hud.signal||hud.survey)&&<small>{Math.ceil((hud.signal||hud.survey||hud.guide).distance)} u</small>}
    </aside>:<aside className="nf-objective"><span className="nf-panel-kicker">SECTOR OBJECTIVE</span><p>{exploring?goal+' · '+hud.portDistance+' u':goal}</p>
      {exploring&&!game.junior&&<div className="fd-tip">{portHint}</div>}
      {details&&<><strong>{sector.name}</strong><small>{hud.message||game.message}</small></>}
    </aside>}
    {exploring&&!battle&&<div className="nv-travel-actions">
      {hud.universe===1&&<button className="fd-patrol" onClick={()=>action('patrol')}>{hud.battle?'Patrol again':'Combat patrol'}</button>}
      <button onClick={()=>action('map')}>Galaxy map</button>
      {hud.portDistance<=650&&<button onClick={()=>action('land')}>Land</button>}</div>}
    {game.junior&&!details&&<JuniorGuide hud={hud} muted={mutedUI||!!overlay} mode={game.mode}/>}</div>
    {racing&&hud.race.countdown>0&&<div className="nv-count"><b>{hud.race.countdown}</b><span>{game.junior?'I steer. Tap Boost!':touch?'Tap Cruise, then steer':'W to fly · Arrows to steer · Shift to boost'}</span></div>}
    {details&&racing&&<aside className="nf-nav-guide">Fly through green gates in order. Blue gates follow. Boost on straights.</aside>}
    {details&&!racing&&<aside className="nf-nav-guide"><span className="nf-panel-kicker">NAVIGATION · {sector.name.toUpperCase()}</span>{(LANDMARK_GUIDE[game.sector]||[]).filter((_,i)=>game.mode!=='story'||game.missionIndex!==3||!i).map(point=><div key={point.name}><b>{point.name}</b><small>{point.role}</small></div>)}{!session&&Object.entries(CELLS).filter(([key])=>feedback||key==='overcharge').map(([key,cell])=>
      <div key={key}><b style={{color:cell.color}}>{cell.name}</b><small>{cell.effect} · {cell.seconds}s</small></div>)}</aside>}
    {(hud.heat>90||hud.energy<8||(hud.boostCooling&&hud.boost>=35))&&<div className="nf-resource-warning" role="status">{hud.heat>90?'Weapon hot · release Fire':hud.energy<8?'Energy low · release Fire to recharge':'Boost recharging'}</div>}
    {!feedback?.kill&&Boolean(hud.combat?.focus)&&<div className="nf-focus" data-side={hud.combat.focus<0?'left':'right'}>
      <span>{hud.combat.focus<0?'◀ ':''}Combat focus · {Math.round(hud.combat.rate*100)}%{hud.combat.focus>0?' ▶':''}</span>
    </div>}
    <div ref={radarLayer} className="nf-radar" aria-hidden="true"/>
    <TargetPanel lock={lock}/>
    {hud.patrolThreat&&<Threat combat={hud.patrolThreat}/>}
    {hud.combat&&<>
      <Threat combat={hud.combat}/>
      <div className="ns-dash">
        <button aria-label="Dash left" disabled={!hud.combat.ready} onClick={()=>queueDash(game,-1)}><Glyph name="left"/></button>
        <span>{hud.combat.dash>0?hud.combat.dash.toFixed(1)+' s':'Dash'}</span>
        <button aria-label="Dash right" disabled={!hud.combat.ready} onClick={()=>queueDash(game,1)}><Glyph name="right"/></button>
      </div>
    </>}
    {feedback&&feedback.kill&&<div className="nf-kill" role="status">Hostile destroyed {feedback.rate<1&&<b> · {Math.round(feedback.rate*100)}% speed</b>}</div>}
    {view!=='overhead'&&(feedback?<FlightSight hud={hud}/>:<div className="nf-reticle"><i/><b/></div>)}
    <div ref={instruments} className="nf-flight-bottom"><div className="nf-meters"><Meter label="Shield" value={hud.shield??game.shield}/><Meter label="Hull" value={hud.hull??game.hull} tone="hull"/></div><div className="nf-speed"><b>{display(hud.speed??game.speed)}</b><small>SPEED</small></div><div className="nf-meters nf-secondary-meters"><Meter label={details||hud.combat?'Energy':'Heat'} value={details||hud.combat?(hud.energy??game.energy):(hud.heat??game.heat)} tone={details||hud.combat?'energy':'heat'}/><Meter label={hud.boostCooling?<span className="nf-recharge" aria-label="Boost recharging">Boost ↻</span>:'Boost'} value={hud.boost??game.boost} tone="boost"/></div></div>
    <div className="nf-left-controls">
    {feedback&&<div className="nf-armament">
      {hud.combat&&<>
      <button onClick={()=>action('pattern')} aria-label={'Cycle firing pattern · '+hud.combat.pattern} title="Cycle firing pattern (B)">
        <span aria-hidden="true">{Array.from({length:hud.combat.bolts},(_,i)=><i key={i} style={{transform:'rotate('+(hud.combat.pattern==='Fan'?(i-(hud.combat.bolts-1)/2)*13:0)+'deg)'}}/>)}</span>
        {hud.combat.pattern} <kbd>B</kbd>
      </button>
      <Meter label="Heat" tone="heat" value={hud.heat}/>
      </>}
      <div className="nf-cell-times" role="group" aria-label="Active weapon boosts">
      {['splitter','rapid','overcharge'].map(kind=>{
        const cell=CELLS[kind],left=kind==='overcharge'?hud.weaponBoostSeconds:feedback[kind];
        return left>0&&<small key={kind} style={{color:cell.color,'--remaining':100*left/cell.seconds+'%'}}>
          {{splitter:'+2 bolts',rapid:'Rapid',overcharge:'×1.6 DMG'}[kind]} · {Math.ceil(left)}s
        </small>
      })}
      </div>
    </div>}
    {racing?<button className="nf-fire nv-go" {...holdProps('shift')} aria-label="Boost"><Glyph name="boost"/>Boost</button>:<button className="nf-fire" aria-label="Fire" {...holdProps('fire')} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();keys.current.add('fire')}}} onKeyUp={e=>{if(e.key==='Enter')keys.current.delete('fire')}} onBlur={()=>keys.current.delete('fire')}><Glyph name="fire"/>Fire</button>}{touch&&<div className="nf-engine-controls"><button aria-pressed={cruising} className={cruising?'active':''} aria-label={cruising?'Cruise on':'Cruise'} onClick={toggleCruise}><Glyph name="cruise"/>{cruising?'Cruise on':'Cruise'}</button> {!racing&&<button aria-label="Boost" {...holdProps('shift')}><Glyph name="boost"/>Boost</button>}<button aria-label="Brake" {...holdProps(' ')}><Glyph name="brake"/>Brake</button></div>}</div>
    {touch&&<div className="nf-right-steering"><div className="nf-stick" role="group" aria-label="Drag to steer" onPointerDown={e=>steerStick(e,true)} onPointerMove={e=>steerStick(e)} onPointerUp={releaseStick} onPointerCancel={releaseStick} onLostPointerCapture={releaseStick}><span ref={stickKnob}/><small>STEER</small></div></div>}
    {notice&&!feedback?.kill&&<div className="nf-notice" role="status">{notice}</div>}
    </div>
    {hud.transit?.kind==='jump'?<Jump game={game} trip={hud.transit} skip={skipTransit} pause={()=>setPause(true)}/>:hud.transit&&<Transit trip={hud.transit}/>}
    {!!hud.arrival&&!hud.transit&&!overlay&&<RadioCaption/>}
    {hud.surface&&<Surface game={game} hud={hud} takeoff={()=>beginTrip()} pause={()=>setPause(true)}/>}
    </div>
    {overlay==='scene'&&!error&&<StoryScene pauseRef={scenePaused} key={mission.id} index={game.missionIndex} choices={game.storyChoices} finish={()=>setOverlay('briefing')}/>}
    {((overlay&&overlay!=='scene')||error)&&<div className={overlay==='briefing'?'nf-modal nf-briefing':'nf-modal'} role="dialog" aria-modal="true" aria-label="Flight command"><section key={overlay} className={['pause','help','settings','audio'].includes(overlay)?'fd-panel fd-'+overlay:''}>
      <div className="nf-eyebrow">{overlay==='briefing'?
        `CHAPTER ${String(mission.chapter).padStart(2,'0')} / 08 · ${sector.name.toUpperCase()}`:'FLIGHT COMMAND'}</div>
      {error?<><h2>{session?'Connection interrupted':'Graphics unavailable'}</h2><p>{error}</p><button className="nf-launch" onClick={onMenu}>Return to hangar</button></>:
      overlay==='map'?<GalaxyMap universe={game.universe} sector={game.sector} pilot={game.pilot} jump={beginTrip} close={()=>setPause(false)}/>:
      overlay==='result'&&game.race?<RaceResult game={game} restart={restart} hangar={onMenu}/>:
      overlay==='gateway'?<>
        <h2>The last crossing</h2>
        <p>Tal is through. Your ship holds the only safe coordinates. Who gets to follow?</p>
        <div className="nf-approach nf-signal-options">
          <button autoFocus onClick={()=>crossGateway('open')}>Share the route<small>Reach the public transmitter. Stragglers and hostile ships will both have access.</small></button>
          <button onClick={()=>crossGateway('seal')}>Seal the gateway<small>Reach the quarantine switch. The convoy stays safe, but anyone left behind must find another way.</small></button>
        </div>
      </>:
      overlay==='decision'?<SignalDecision choose={enterRoute} onMenu={onMenu}/>:
      overlay==='briefing'?<MissionBriefing replay={()=>setOverlay('scene')} mission={mission} choices={game.storyChoices}
        checkpoint={save.checkpoint} resume={enterRoute} approach={approach}
        begin={(combat,battery)=>{
          if(combat&&!beginSortie(game,battery))return;
          setHud(getSnapshot(game));
          setPause(false);
        }} onMenu={onMenu} onSave={onSave}/>:
      overlay==='help'?<>
        <h2>How to play</h2>
        <p className="fd-current">{goal}</p><p>{tip}</p><p>{rules}</p>
        {!hud.surface&&!hud.transit&&<>
        <div className="nf-control-table">{[
          [touch?'Cruise':'W / S',touch?'Keep moving':'Forward / reverse'],
          [touch?'Right stick':'Arrows','Turn and climb'],
          [touch?'Boost / Brake':'Shift / Space','Accelerate / stop'],
          ...(!racing?[[touch?'Hold Fire':'Hold F','Shoot at the white lead dot'],[touch?'Camera':'Z','Cockpit / chase']]:[]),
          ...(hud.combat?[[touch?'Double arrows':'Double A / D','Dodge for 25 boost'],[touch?'Weapon':'B','Cycle Pulse, Twin and Fan']]:[]),
          ...(!touch&&!racing?[['A / D','Strafe'],['R / V','Rise / descend'],['Q / E','Roll'],...(exploring&&!battle?[['T / X / C','Target / scan / dock']]:[['T','Change target']])]:[])
        ].map(([k,v])=><div key={k}><b>{k}</b><span>{v}</span></div>)}</div>
        {feedback&&<p>Red brackets mark enemies. The left sight arc shows boost and the right shows heat. Release Fire to cool down. Fly through glowing cells for temporary upgrades.</p>}</>}
        <button className="nf-outline" onClick={()=>setOverlay('pause')}>Back to pause</button>
      </>:
      overlay==='result'?<MissionResult game={game} mission={mission} next={next} onMenu={onMenu}/>:
      overlay==='pause'?<>
        <h2>Flight paused</h2>
        <div className="fd-current"><b>{goal}</b><p>{tip}</p>
          {streamlined&&hud.message&&hud.message!==goal&&<p>{hud.message}</p>}
          </div>
        <div className="fd-actions">
          <button className="nf-launch" onClick={()=>setPause(false)}><Glyph name="resume"/>Resume flight</button>
          <button onClick={()=>setOverlay('help')}><Glyph name="rules"/>How to play</button>
          <button onClick={()=>setOverlay('settings')}><Glyph name="settings"/>Settings</button>
          <button onClick={onMenu}><Glyph name="home"/>Return to hangar</button>
          {!session&&<button onClick={restart}>Restart</button>}
          {exploring&&!game.surface&&!game.transit&&<button onClick={()=>setPause(true,'map')}>Galaxy map</button>}
        </div>
        {!session&&!game.race&&!game.surface&&!game.transit&&<div className="nf-settings-actions">{[['target','Target'],['scan','Scan'],['dock','Dock']].filter(([id])=>id==='target'||(exploring&&!battle&&(id==='scan'?hud.canScan:hud.canDock))).map(([id,label])=><button className="nf-outline" key={id} onClick={()=>{action(id);setPause(false)}}>{label}</button>)}</div>}<p className="nf-settings-status">{compat?'Compatibility graphics':'3D graphics'} · {audioState==='running'?(mutedUI?'Audio muted':'Audio ready'):'Tap Enable sound to start audio'}</p>
      </>:overlay==='settings'?<>
        <button className="nf-outline" onClick={()=>setOverlay('pause')}>‹ Back to pause</button>
        <h2>Flight settings</h2>
        <button className="nf-outline" onClick={()=>setOverlay('audio')}>Audio levels</button>
        <div className="nf-settings-actions"><button className="nf-outline" onClick={()=>action('camera',view==='overhead'?'chase':'overhead')}>Overhead view</button>
        <button className="nf-outline" onClick={()=>{showDetails.current=!details;setDetails(!details);setPause(false)}}>{details?'Hide details':'Details'}</button></div>
        <div className="nf-settings-actions"><button className="nf-outline" onClick={()=>action('camera')}>{view==='chase'?'Switch to FPP':'Switch to TPP'}</button><button className="nf-outline" onClick={()=>{audio.current?.unlock();if(audioState==='running')muted.current=!muted.current;audio.current?.mute(muted.current);setMutedUI(muted.current)}}>{soundLabel}</button><button className="nf-outline" onClick={()=>setTouch(!touch)}>{touch?'Hide touch controls':'Touch controls'}</button><button className="nf-outline" onClick={()=>setOverlay('help')}>Controls</button></div>      {feedback&&<>
        <button className="nf-outline" aria-pressed={game.focusEnabled} onClick={()=>{
          game.focusEnabled=!game.focusEnabled;
          game.focus.ticks=0;game.killTicks=0;
          setHud(getSnapshot(game));
        }}>Combat slow motion {game.focusEnabled?'on':'off'}</button>

      </>}
      {!session&&!game.junior&&<div className="nf-settings-actions">
        <button className="nf-outline" aria-pressed={game.assist} onClick={()=>{game.assist=true;setHud(getSnapshot(game))}}>Assisted flight</button>
        <button className="nf-outline" aria-pressed={!game.assist} onClick={()=>{game.assist=false;setHud(getSnapshot(game))}}>Simulation flight</button>
      </div>}
      <label className="nf-volume">Camera zoom <output>{Math.round(zoomUI*100)}%</output>
        <input type="range" min=".55" max="1.25" step=".01" value={zoomUI} onChange={e=>changeZoom(+e.target.value)}/>
      </label>
      <div className="nf-settings-actions nf-zoom-options">{[['Close',1.22],['Standard',1],['Far',.68]].map(([name,value])=>
        <button className="nf-outline" key={name} aria-pressed={zoomUI===value} onClick={()=>changeZoom(value)}>{name}</button>)}</div>
      <p className="nf-assist-status">{game.assist?'Thrusters correct drift while you steer.':'Coast freely. Brake to stop and lead your shots manually.'} Scroll, pinch or use + / − to zoom. 0 resets.</p><button className="nf-launch" onClick={()=>setPause(false)}>Resume flight</button>
      </>:<>
      <button className="nf-outline" onClick={()=>setOverlay('settings')}>‹ Flight settings</button>
      <h2>Audio levels</h2><label className="nf-volume">Audio volume <output>{Math.round(volume*100)}%</output><input aria-label="Audio volume" type="range" min="0" max="1" step=".05" value={volume} onChange={e=>{const v=+e.target.value;setVolume(v);audio.current?.unlock();audio.current?.volume(v)}}/></label>{feedback&&[['Weapons',weapons,setWeapons],['Engines',engines,setEngines]].map(([label,value,set])=>
        <label key={label} className="nf-volume">{label}<output>{Math.round(value*100)}%</output>
        <input aria-label={label} type="range" min="0" max="1" step=".05" value={value} onChange={e=>{set(+e.target.value);audio.current?.channel(label,+e.target.value)}}/></label>)}
      {exploring&&<label className="nf-volume">Radio volume <output>{Math.round(radioLevel*100)}%</output><input aria-label="Radio volume" type="range" min="0" max="1" step=".05" value={radioLevel} onChange={e=>{setRadioLevel(+e.target.value);audio.current?.channel('Radio',+e.target.value)}}/></label>}
      <label className="nf-volume">Music volume <output>{Math.round(musicLevel*100)}%</output><input aria-label="Music volume" type="range" min="0" max="1" step=".05" value={musicLevel} onChange={e=>{const v=+e.target.value;setMusicLevel(v);audio.current?.unlock();audio.current?.musicVolume?.(v)}}/></label><button className="nf-launch" onClick={()=>setPause(false)}>Resume flight</button>
</>}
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
  const progress = useRef(save);
  function saveProgress(patch){
    const next = mergeProgress(progress.current,patch);
    progress.current = next;
    persist(next);
    setSave(next);
  }
  const [session,setSession]=useState(null);
  const [route,setRoute]=useState(()=>safeEntry(gameRoute(location.search)));
  const last=useRef({course:0,difficulty:'medium'});
  const current=useRef(null);
  const [run,setRun]=useState(null);
  function navigate(next,track=null){
    if(next===route&&track===null)return;
    if(history.state?.parent===next && (route.endsWith('-flight')||['coop','cup','run'].includes(route))){
      history.back();
      return;
    }
    const state={novaTrack:track,parent:next===route?history.state?.parent:route};
    history[next==='run'&&route==='run'?'replaceState':'pushState'](state,'',routeURL(next,location.href));
    setRoute(next);
    setRun(track);
  }
  function leave(){
    if(session)leaveRoom(session);
    if(game?.mode==='story'){
      const next=game.missionIndex+Number(game.missionStatus==='success');
      last.current.chapter=Math.min(progress.current.unlocked,next);
    }
    setSession(null);setGame(null);
  }
  current.current={leave,launch};
  useEffect(()=>{
    // Only restore this tab's own launch parameters. Do not rejoin network rooms.
    const initial=gameRoute(location.search);
    if(initial!==safeEntry(initial))history.replaceState(null,'',routeURL(safeEntry(initial),location.href));
    function pop(e){
      current.current.leave();
      const next=gameRoute(location.search);
      if(next.endsWith('-flight')&&launches.current.has(e.state?.launch)){
        current.current.launch(...launches.current.get(e.state.launch),true);
        return;
      }
      const track=e.state?.novaTrack;
      const dest=next==='run'&&Number.isInteger(track)?next:safeEntry(next);
      if(dest!==next)history.replaceState(null,'',routeURL(dest,location.href));
      setRun(dest==='run'?track:null);
      setRoute(dest);
    }
    window.addEventListener('popstate',pop);
    return ()=>window.removeEventListener('popstate',pop);
  },[]);
  const launches=useRef(new Map());
  function launch(ship,mode,chapter,roomSession=null,difficulty='medium',restore=false){
    const next=(mode==='race'?'gate':roomSession?'coop':mode)+'-flight';
    if(!restore){
      const id=crypto.randomUUID?.()||String(performance.now());
      if(!roomSession)launches.current.set(id,[ship,mode,chapter,null,difficulty]);
      history.pushState({launch:id,parent:route},'',routeURL(next,location.href));
    }
    setRoute(next);
    last.current={...last.current,course:mode==='race'?chapter:last.current.course,difficulty};
    primeFlightAudio();const g=createGame(ship,mode,chapter,save.choices,difficulty,pilot);
    if(!roomSession&&(mode==='story'||mode==='free'))g.focusEnabled=!matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(roomSession){g.powerups=[];g.port=null;}setSession(roomSession);saveProgress({ship});setGame(g)}
  return game?<Flight savePilot={savePilot} key={game.sessionId||'flight'} game={game} session={session} save={save} onSave={saveProgress} onMenu={()=>{
    if(session){
      leave();
      history.replaceState(null,'',routeURL('free',location.href));
      setRoute('free');
    }else{
      if(history.state?.parent!==safeEntry(route))leave();
      navigate(safeEntry(route));
    }
  }}/>:<Menu route={route} navigate={navigate} run={run} signalNames={signalNames} last={last.current} pilot={pilot} savePilot={savePilot} save={save} onLaunch={launch} onExit={()=>{window.location.href=sitePath('/')}}/>;
}
