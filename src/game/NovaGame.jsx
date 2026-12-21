import {Bot,Garage,GalaxyMap,Transit,Surface,RaceResult,JuniorGuide} from './NovaActivities.jsx';
import {pilotProfile,PILOT_KEY,LIVERIES,PORTS,land,travel} from './novaAdventure.js';
import { drawCockpit } from './novaCockpit.js';
import NovaLogo from './NovaLogo.jsx';
import { paintPort } from './novaPort.js';
import { sitePath } from '../sitePath.js';
import React, {useEffect, useRef, useState} from 'react';
import {SHIP_CATALOG, createShip, getShipSpec} from './novaShips.js';
import {createWorld, createShipPreview} from './novaWorld.js';
import {createCompatibilityWorld} from './novaCompatibility.js';
import {createGame, stepGame, getSnapshot, MISSIONS, SECTORS, STORY_CAST, setMissionApproach, chooseGateway, chooseSignalRoute, resumeSignalRoute, advanceMission, retryMission, cycleTarget, scanTarget, dock, aimMouse} from './novaSim.js';
import {joinRoom,leaveRoom,connectRoom,applyRoomState} from './novaNetwork.js';
import {createFlightAudio, primeFlightAudio} from './novaAudio.js';
import {SAVE_KEY, DEFAULT_PROGRESS, normalizeProgress, mergeProgress} from './novaProgress.js';
import {boundZoom} from './novaCamera.js';
import {createRadar,lockInfo} from './novaRadar.js';
import './nova.css';
import './novaActivities.css';

const Championship=React.lazy(()=>import('./racing/Championship.jsx'));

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

function HangarView({shipId,paint}) {
  const port=useRef(null), canvas=useRef(null), preview=useRef(null);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    const observer=new ResizeObserver(()=>{if(port.current)paintPort(port.current)});
    observer.observe(port.current);
    let raf=0,previous=0;
    try {
      if(!canvas.current.getContext('webgl2',{alpha:true,antialias:false,powerPreference:'high-performance'}))throw new Error('Use static preview');
      const p=createShipPreview(canvas.current,shipId); preview.current=p;
      const frame=t=>{const dt=previous?Math.min(.05,(t-previous)/1000):1/60;previous=t;p.render(dt);raf=requestAnimationFrame(frame)};
      raf=requestAnimationFrame(frame);
    } catch { setFailed(true); }
    return ()=>{observer.disconnect();cancelAnimationFrame(raf);preview.current?.dispose();preview.current=null};
  },[]);
  useEffect(()=>{preview.current?.setShip(shipId,LIVERIES[paint])},[shipId,paint]);
  return <div className={'nf-preview'+(failed?' nf-preview-fallback':'')}><canvas className="nf-port" ref={port} aria-hidden="true"/><canvas ref={canvas} aria-label="Interactive 3D spacecraft hangar preview"/>{failed&&<img className="nf-ship-still" style={paint?{filter:'sepia(1) saturate(3) hue-rotate('+[0,318,145,55,244][paint]+'deg)'}:undefined} src={sitePath('/nova-ships/'+shipId+'.webp')} alt="Selected spacecraft"/>}<div className="nf-preview-hint">{failed?'Spacecraft preview':'Drag to rotate'}</div></div>;
}
function Meter({label,value,max=100,tone=''}) {
  const pct=clamp((Number(value)||0)/max*100,0,100);
  return <div className={'nf-meter '+tone}><div><span>{label}</span><b>{display(pct)}%</b></div><i><em style={{width:pct+'%'}}/></i></div>;
}
function Menu({save,onLaunch,onExit,pilot,savePilot}) {
  const [garage,setGarage]=useState(false),[course,setCourse]=useState(0);
  useEffect(()=>{
    if(!garage)return;
    const key=e=>{if(e.key==='Escape')setGarage(false)};
    window.addEventListener('keydown',key);
    return ()=>window.removeEventListener('keydown',key);
  },[garage]);
  const [shipId,setShip]=useState(SHIP_CATALOG.some(s=>s.id===save.ship&&s.playable)?save.ship:'spectre');
  const [mode,setMode]=useState('story'),[chapter,setChapter]=useState(save.unlocked),[difficulty,setDifficulty]=useState('medium');
  const [filter,setFilter]=useState('all');
  const [coop,setCoop]=useState(false),[server,setServer]=useState('http://localhost:8787'),[room,setRoom]=useState('frontier'),[pilotName,setPilotName]=useState('Pilot'),[joining,setJoining]=useState(false),[joinError,setJoinError]=useState('');
  const ship=getShipSpec(shipId);
  function shipsInFilter(group) {
    if (group === 'all') return SHIP_CATALOG;
    const faction = group === 'allied' ? 'Aurora Vanguard' : 'Obsidian Dominion';
    return SHIP_CATALOG.filter(candidate => candidate.faction === faction);
  }
  const ships = shipsInFilter(filter);
  function chooseFilter(group) {
    setFilter(group);
    const visible = shipsInFilter(group);
    if (!visible.some(candidate => candidate.id === shipId)) setShip(visible[0].id);
  }
  const [championship,setChampionship]=useState(false);
  if(championship)return <React.Suspense fallback={<main className="nf-menu">Loading Helion Championship…</main>}>
    <Championship exit={()=>setChampionship(false)}/>
  </React.Suspense>;
  const canLaunch=!!ship.playable;
  return <main className="nf-menu">
    <HangarView shipId={shipId} paint={pilot.paint}/>
    <div className="nf-menu-shade"/>
    <header className="nf-menu-head"><a href={sitePath("/")} className="nf-brand" aria-label="All About Astronomy home"><svg className="nf-mark" aria-hidden="true" viewBox="0 0 40 32"><path fill="currentColor" d="M0 3h13l7 9 7-9h13l-4 5h-7l-9 12-9-12H4zm5 8h5l10 13 10-13h5L20 31z"/><path fill="#fff6d7" d="m20 0 3 4-3 4-3-4z"/></svg><span>ALL ABOUT ASTRONOMY<small>INTERACTIVE DIVISION</small></span></a><div className="nf-hangar-links"><a className="nf-arcade" href={sitePath("/Scrapjaw.html?hangar=1")}><span aria-hidden="true">▶</span> Scrapjaw <small>ARCADE</small></a><button className="nf-outline" onClick={onExit}>Exit game</button></div></header>
    <section className="nf-menu-intro">
      <NovaLogo/>
      <p className="nf-subtitle">THE HELION WAR</p>
      <p className="nf-description">{mode==='story'?'Protect the convoy. Defend the Helion Gate.':mode==='race'?'Beat three rivals through nine glowing gates.':'Jump between worlds and collect crystals.'}</p>
      <div className="nf-mode-list" aria-label="Game mode">
        <button className={mode==='story'?'selected':''} onClick={()=>setMode('story')}><b>Story mode</b></button>
        <button className={mode==='free'?'selected':''} onClick={()=>setMode('free')}><b>Free roam</b></button>
        <button className={mode==='race'?'selected':''} onClick={()=>setMode('race')}><b>Gate run</b></button>
        <button className="nf-championship" onClick={()=>setChampionship(true)}><b>Race mode</b></button>
      </div>
      {mode==='story'&&<label className="nf-chapter">Chapter<select value={chapter} onChange={e=>setChapter(+e.target.value)}>{MISSIONS.map((m,i)=><option key={i} value={i} disabled={i>save.unlocked}>{i+1}. {m.title||m.name}{i>save.unlocked?' · Locked':''}</option>)}</select></label>}
      {mode==='race'&&<label className="nf-chapter">Course<select value={course} onChange={e=>setCourse(+e.target.value)}>{PORTS.map((port,i)=><option value={i} key={port.name}>{port.course}{pilot.best[i]?' · '+pilot.best[i].toFixed(2)+' s':''}</option>)}</select></label>}
      <div className="nv-pilot-tools">
        <button aria-pressed={pilot.junior} onClick={()=>savePilot({...pilot,junior:!pilot.junior})}><Bot/>Junior Pilot {pilot.junior?'on':'off'}</button>
        <button onClick={()=>setGarage(true)}>Garage <strong>★ {pilot.stars}</strong></button>
      </div>
      {pilot.junior?<p className="nv-junior-info">Auto fire · Safe bumps · Race steering help</p>:<fieldset className="nf-difficulty"><legend>Solo flight difficulty</legend>{[['easy','Easy'],['medium','Medium'],['hard','Hard']].map(([id,label])=><button type="button" key={id} aria-pressed={difficulty===id} className={difficulty===id?'selected':''} onClick={()=>setDifficulty(id)}>{label}</button>)}</fieldset>}
      <button className="nf-launch" disabled={!canLaunch} onClick={()=>onLaunch(shipId,mode,mode==='race'?course:chapter,null,difficulty)}>{canLaunch?(mode==='story'?'Launch mission':mode==='race'?'Start race':'Enter free roam'):'Select a playable ship'}</button>
      <button className="nf-coop-link" disabled={!canLaunch} onClick={()=>{setJoinError('');setCoop(true)}}>Join cooperative patrol</button>
    </section>
    <section className="nf-ship-selector">
      <div className="nf-selector-head"><div><div className="nf-eyebrow">CHOOSE YOUR SHIP</div><h2>{ship.name} <small>{ship.role||ship.class}</small></h2></div>
        <div className="nf-filter">{[['all','All ships'],['allied','Allied'],['enemy','Hostile']].map(([id,label])=><button key={id} className={filter===id?'active':''} aria-pressed={filter===id} onClick={()=>chooseFilter(id)}>{label}</button>)}</div></div>
      <p className="nf-ship-desc">{ship.description}</p>
      <div className="nf-ship-tabs">{ships.map(s=><button key={s.id} aria-pressed={shipId===s.id} className={shipId===s.id?'active':''} onClick={()=>setShip(s.id)}><img src={sitePath('/nova-ships/'+s.id+'.webp')} alt=""/><span>{s.name}</span></button>)}</div>
    </section>
    {garage&&<Garage pilot={pilot} save={savePilot} close={()=>setGarage(false)}/>}
    {coop&&<div className="nf-modal"><section><div className="nf-eyebrow">COOPERATIVE PATROL</div><h2>Join a room</h2>
      <p>Enter the address of a running Nova multiplayer server. All pilots use the same room name.</p>
      <form className="nf-join-form" onSubmit={async e=>{e.preventDefault();setJoining(true);setJoinError('');try{const session=await joinRoom(server,room,pilotName,shipId);onLaunch(shipId,'multiplayer',0,session)}catch(err){setJoinError(err.message||'Could not connect to server.')}finally{setJoining(false)}}}>
        <label>Server address<input required type="url" value={server} onChange={e=>setServer(e.target.value)}/></label>
        <label>Room name<input required pattern="[a-z0-9-]{1,32}" maxLength={32} value={room} onChange={e=>setRoom(e.target.value.toLowerCase())}/></label>
        <label>Pilot name<input required maxLength={24} value={pilotName} onChange={e=>setPilotName(e.target.value)}/></label>
        {joinError&&<p role="alert">{joinError}</p>}<button className="nf-launch" disabled={joining}>{joining?'Connecting…':'Join patrol'}</button>
        <button type="button" className="nf-outline" onClick={()=>setCoop(false)}>Cancel</button>
      </form></section></div>}
  </main>;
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

function MissionBriefing({mission, choices, checkpoint, resume, approach, begin, onMenu, onSave}) {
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
    <p>{mission.description}</p>
    <p className="nf-dialogue">{mission.briefing}</p>
    <div className="nf-cast" aria-label="People in this chapter">
      {mission.voices.map(id=>{
        const {name,color,role} = STORY_CAST[id];
        return <div className="nf-cast-member" key={id}>
          <span style={{borderColor:color,color}}>{name.split(' ').map(w=>w[0]).slice(-2).join('')}</span>
          <div><b>{name}</b><small>{role}</small></div>
        </div>;
      })}
    </div>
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
      {savedRoute?'Restart from beacon scan':'Begin mission'}
    </button>
    <button className="nf-outline" onClick={onMenu}>Hangar</button>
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
    <div>Shield {lock.shield}% · Hull {lock.hull}%</div>
  </aside>;
}

function Flight({game,session,save,onSave,onMenu,savePilot}) {
  const savedStars=useRef(game.pilot.stars);
  function beginTrip(destination){
    const jumping=destination!==undefined;
    if(!(jumping?travel(game,destination):land(game))){
      showNotice('Fly closer to the green landing pad or return via the map.');
      return;
    }
    setPause(false);audio.current?.play(jumping?'jump':'dock');setHud(getSnapshot(game));
  }
  function restart(){
    retryMission(game);lastStatus.current='';setHud(getSnapshot(game));setPause(false);
  }
  const canvas=useRef(null), world=useRef(null), keys=useRef(new Set()), paused=useRef(game.mode==='story'), camera=useRef('chase'), lastStatus=useRef('');
  const network=useRef(null),audio=useRef(null),muted=useRef(false),held=useRef(new Map()),cruise=useRef(false);
  const [hud,setHud]=useState(()=>getSnapshot(game)),[overlay,setOverlay]=useState(game.mode==='story'?'briefing':''),[view,setView]=useState('chase'),[error,setError]=useState(''),[touch,setTouch]=useState(()=>window.matchMedia?.('(pointer: coarse)').matches||false),[notice,setNotice]=useState(''),[compat,setCompat]=useState(false);
  const dashboard=useRef(null), instruments=useRef(null);
  const radarLayer=useRef(null), showDetails=useRef(false), fingers=useRef(new Map());
  const zoom=useRef(1),[zoomUI,setZoom]=useState(1);
  function changeZoom(value){
    zoom.current=boundZoom(value);
    setZoom(zoom.current);
  }
  const [lock,setLock]=useState(()=>lockInfo(game));
  const [mutedUI,setMutedUI]=useState(false),[volume,setVolume]=useState(.7);
  const stick=useRef(null),stickKnob=useRef(null),stickAim=useRef({x:0,y:0});
  const [details,setDetails]=useState(false),[cruising,setCruising]=useState(false),[musicLevel,setMusicLevel]=useState(.45),[audioState,setAudioState]=useState('suspended');
  function clearInput(){keys.current.clear();held.current.clear();cruise.current=false;setCruising(false);fingers.current.clear();releaseStick();network.current?.input(new Set())}
  function inputKeys(){const input=new Set(keys.current);for(const k of held.current.values())input.add(k);if(cruise.current||input.has('shift'))input.add('w');if(input.has(' ')){input.delete('w');input.delete('shift')}return input;}
  function stickStep(dt){const x=stickAim.current.x*360*dt,y=stickAim.current.y*360*dt;if(x||y){if(session)network.current?.aim(x,y);else aimMouse(game,x,y)}}

  const noticeTimer = useRef();
  useEffect(()=>()=>clearTimeout(noticeTimer.current),[]);
  function showNotice(text){
    clearTimeout(noticeTimer.current);
    setNotice(text);
    if(text)noticeTimer.current=setTimeout(()=>setNotice(''),2400);
  }
  function setPause(v,which='pause'){paused.current=v;clearInput();audio.current?.unlock();audio.current?.play('ui');setOverlay(v?which:'')}
  function action(a,mode){
    audio.current?.play('ui');
    if(a==='map'){if(!session&&game.mode==='free'&&!game.transit&&!game.surface)setPause(true,'map');return;}
    if(a==='land'){if(!session&&game.mode==='free'&&!game.transit)beginTrip();return;}
    if(game.transit||game.surface||(game.race&&a!=='camera'))return;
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
      lastStatus.current='';paused.current=true;clearInput();setOverlay('briefing');setHud(getSnapshot(game));return;
    }
    if(game.missionStatus==='failed'){retryMission(game);lastStatus.current='';setPause(false);setHud(getSnapshot(game));return;}
    onMenu();
  }
  useEffect(()=>{
    let raf=0,last=0,acc=0,ui=0,renderer,lastRender=0;
    const sound=createFlightAudio();audio.current=sound;sound.unlock();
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
    const frame=t=>{
      const dt=last?Math.min(.12,(t-last)/1000):1/60;last=t;
      if(!paused.current){
        acc+=dt;let n=0;
        if(session){stickStep(dt);network.current?.input(inputKeys());acc=0;}
        else while(acc>=1/60&&n<8){stickStep(1/60);const events=stepGame(game,inputKeys(),1/60);for(const event of events)sound.play(event.type);acc-=1/60;n++}
        if(n===8||game.missionStatus!=='active')acc=0;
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
            setOverlay(['decision','gateway'].includes(game.missionStatus)?game.missionStatus:'result');
          }
        }
      }
      sound.update(game,paused.current);
      if(!renderer.compatibility||!lastRender||t-lastRender>=32){
        const elapsed=lastRender?(t-lastRender)/1000:dt;
        if(!game.surface)renderer.render(game,elapsed,camera.current,zoom.current);
        if(camera.current==='cockpit'&&dashboard.current){
          drawCockpit(dashboard.current,game,inputKeys(),instruments.current.offsetWidth);
        }
        drawRadar(game,showDetails.current);
        lastRender=t;
      }
      ui+=dt;
      if(ui>.09){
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
      if(['=','+','-','0'].includes(k)&&!e.ctrlKey&&!e.metaKey){
        e.preventDefault();changeZoom(k==='0'?1:zoom.current+(k==='-'?-.1:.1));
      }
      if(keyMap.has(k)){e.preventDefault();if(k===' '){cruise.current=false;setCruising(false)}keys.current.add(k)}
      const cameraKey={'1':'overhead','2':'chase','3':'cockpit',o:camera.current==='overhead'?'chase':'overhead'}[k];
      if(cameraKey&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();actions.current('camera',cameraKey);return}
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
  const racing=!!hud.race;
  const exploring=game.mode==='free'&&!session;
  const soundLabel=audioState==='running'?(mutedUI?'Sound off':'Sound on'):'Enable sound';
  return <main className={'nf-flight nf-clean'+(racing?' nv-racing':'')+(exploring?' nv-roaming':'')+(view==='cockpit'?' nf-cockpit':'')+(hud.boosting?' nf-boosting':'')+(touch?' nf-has-touch':'')+(details?' nf-detailed':'')}>
    <div className={overlay==='briefing'?'nf-preview-flight':undefined} inert={Boolean(overlay||error)}>
    <canvas ref={canvas} className="nf-world" onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp} onLostPointerCapture={pointerUp} onContextMenu={e=>e.preventDefault()}/>
    <div className="nf-flight-shade"/>
    {view==='overhead'&&<div className="nf-north" aria-label="North up">▲ N</div>}
    <div hidden={!!(hud.surface||hud.transit)}>
    {view==='cockpit'&&<canvas ref={dashboard} className="nf-dashboard" aria-hidden="true"/>}
    <header className="nf-flight-head"><div className="nf-flight-location">{hud.weaponBoostSeconds>0
      ? <small className="nf-weapon-boost" role="status">OVERCHARGE · {Math.ceil(hud.weaponBoostSeconds)}s</small>
      : <small>HELION FLIGHT NETWORK · {session?'COOPERATIVE':(hud.difficulty||'medium').toUpperCase()}</small>}<strong>{sector.name}</strong></div><div className="nf-head-actions"><button aria-label={'Switch to '+(view==='chase'?'first person cockpit':'third person chase')+' view'} onClick={()=>action('camera')}>{view==='chase'?'Cockpit':'Chase'}</button>
      <button aria-label="Overhead view" title="Overhead view (O)" aria-pressed={view==='overhead'} onClick={()=>action('camera',view==='overhead'?'chase':'overhead')}>Top</button>
      <button aria-pressed={details} onClick={()=>{showDetails.current=!details;setDetails(!details)}}>{details?'Hide details':'Details'}</button><button onClick={()=>setPause(true)}>Pause</button></div></header>
    <div className="nf-mission-stack">
    {racing?<aside className="nf-objective nv-race-hud"><b>{PORTS[game.sector].course} · {hud.race.place}/4</b>
      <p>Gate {Math.min(hud.race.index+1,hud.race.count)} / {hud.race.count} · {hud.race.time.toFixed(1)} s</p>
      <progress value={hud.race.index} max={hud.race.count} aria-label="Gates cleared"/>
      {hud.race.missed&&<small>Missed! Try again.</small>}</aside>:<aside className="nf-objective"><span className="nf-panel-kicker">{game.mode==='story'?`CHAPTER ${game.missionIndex+1} / ${MISSIONS.length}`:'SECTOR OBJECTIVE'}</span><p>{exploring?PORTS[game.sector].name+' · '+hud.portDistance+' u · ★ '+hud.stars:hud.objective||game.objective}</p>
    {hud.guide&&<div className="nf-link">{hud.guide.name} · {hud.guide.distance} u</div>}
    {hud.signal&&<div className="nf-link">
      <span style={{transform:'rotate('+hud.signal.bearing+'rad)'}} aria-hidden="true">↑</span>
      {hud.signal.behind?'Turn around':hud.signal.name} · {Math.ceil(hud.signal.distance)} units
    </div>}{hud.survey&&<div className="nf-survey">
      {hud.scanning ? <><span>Scanning {hud.survey.name} · stay nearby</span><progress aria-label="Scan progress" value={hud.scanProgress} max={1}/></> :
        <><span>{hud.survey.name} · {Math.ceil(hud.survey.distance)} units away</span>
        {hud.survey.inRange ? <button type="button" onClick={()=>action('scan')}>Scan {hud.survey.name} (X)</button> :
          <span>Approach within {hud.survey.range} units, then tap Scan or press X.</span>}</>}
    </div>}{details&&<><strong>{game.mode==='story'?mission.title:sector.name}</strong><small>{hud.message||game.message}</small></>}</aside>}
    {exploring&&<div className="nv-travel-actions"><button onClick={()=>action('map')}>Galaxy map</button>
      <button onClick={()=>action('land')}>Land</button></div>}
    {game.junior&&!details?<JuniorGuide hud={hud} muted={mutedUI||!!overlay} mode={game.mode}/>:game.mode==='story'&&!details&&<div className="nf-comms" aria-live="polite"><b>COMMS</b><span>{hud.message||game.message}</span></div>}</div>
    {racing&&hud.race.countdown>0&&<div className="nv-count"><b>{hud.race.countdown}</b><span>{game.junior?'I steer. Tap Boost!':touch?'Tap Cruise, then steer':'W to fly · Arrows to steer · Shift to boost'}</span></div>}
    {details&&racing&&<aside className="nf-nav-guide">Fly through green gates in order. Blue gates follow. Boost on straights.</aside>}
    {details&&!racing&&<aside className="nf-nav-guide"><span className="nf-panel-kicker">NAVIGATION · {sector.name.toUpperCase()}</span>{(LANDMARK_GUIDE[game.sector]||[]).map(point=><div key={point.name}><b>{point.name}</b><small>{point.role}</small></div>)}{!session&&<div><b>Overcharge cell</b><small>Fly through the cyan pickup to boost weapon damage for 30 seconds.</small></div>}</aside>}
    {(hud.heat>90||hud.energy<8||(hud.boostCooling&&hud.boost>=35))&&<div className="nf-resource-warning" role="status">{hud.heat>75?'Cooling engines · release Fire':'Energy low · release Fire to recharge'}</div>}
    <div ref={radarLayer} className="nf-radar" aria-hidden="true"/>
    <TargetPanel lock={lock}/>
    {view!=='overhead'&&<div className="nf-reticle"><i/><b/></div>}
    <div ref={instruments} className="nf-flight-bottom"><div className="nf-meters"><Meter label="Shield" value={hud.shield??game.shield}/><Meter label="Hull" value={hud.hull??game.hull} tone="hull"/></div><div className="nf-speed"><b>{display(hud.speed??game.speed)}</b><small>SPEED</small></div><div className="nf-meters nf-secondary-meters"><Meter label={details?'Energy':'Heat'} value={details?(hud.energy??game.energy):(hud.heat??game.heat)} tone={details?'energy':'heat'}/><Meter label={hud.boostCooling?<span className="nf-recharge" aria-label="Boost recharging">Boost ↻</span>:'Boost'} value={hud.boost??game.boost} tone="boost"/></div></div>
    <div className="nf-left-controls">{racing?<button className="nf-fire nv-go" {...holdProps('shift')}>Boost<small>HOLD</small></button>:<button className="nf-fire" aria-label="Fire" {...holdProps('fire')} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();keys.current.add('fire')}}} onKeyUp={e=>{if(e.key==='Enter')keys.current.delete('fire')}} onBlur={()=>keys.current.delete('fire')}>Fire<small>HOLD · F</small></button>}{touch&&<div className="nf-engine-controls"><button aria-pressed={cruising} className={cruising?'active':''} onClick={toggleCruise}>{cruising?'Cruise on':'Cruise'}</button> {!racing&&<button {...holdProps('shift')}>Boost</button>}<button {...holdProps(' ')}>Brake</button></div>}</div>
    {touch&&<div className="nf-right-steering"><div className="nf-stick" role="group" aria-label="Drag to steer" onPointerDown={e=>steerStick(e,true)} onPointerMove={e=>steerStick(e)} onPointerUp={releaseStick} onPointerCancel={releaseStick} onLostPointerCapture={releaseStick}><span ref={stickKnob}/><small>STEER</small></div></div>}
    {notice&&<div className="nf-notice" role="status">{notice}</div>}
    </div>
    {hud.transit&&<Transit trip={hud.transit}/>}
    {hud.surface&&<Surface game={game} hud={hud} takeoff={()=>beginTrip()} pause={()=>setPause(true)}/>}
    </div>
    {(overlay||error)&&<div className={overlay==='briefing'?'nf-modal nf-briefing':'nf-modal'} role="dialog" aria-modal="true" aria-label="Flight command"><section key={overlay}>
      <div className="nf-eyebrow">{overlay==='briefing'?
        `CHAPTER ${String(mission.chapter).padStart(2,'0')} / 08 · ${sector.name.toUpperCase()}`:'FLIGHT COMMAND'}</div>
      {error?<><h2>{session?'Connection interrupted':'Graphics unavailable'}</h2><p>{error}</p><button className="nf-launch" onClick={onMenu}>Return to hangar</button></>:
      overlay==='map'?<GalaxyMap sector={game.sector} pilot={game.pilot} jump={beginTrip} close={()=>setPause(false)}/>:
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
      overlay==='briefing'?<MissionBriefing mission={mission} choices={game.storyChoices}
        checkpoint={save.checkpoint} resume={enterRoute} approach={approach}
        begin={()=>setPause(false)} onMenu={onMenu} onSave={onSave}/>:
      overlay==='help'?<><h2>Flight controls</h2><p>1 Overhead · 2 Chase · 3 Cockpit. O toggles the north-up view. Z switches between cockpit and chase.</p><p>Drag across the flight view to steer. Hold F or the left Fire button to shoot. On a phone, steer with the right stick. Tap Cruise once to keep moving, then steer and fire with two thumbs. Boost includes forward thrust. Brake cancels Cruise. The amber diamond shows your route, blue circles mark allies and red brackets mark enemies. A white dot leads a moving target. Scroll or pinch to zoom.</p>{exploring&&<p>G opens the galaxy map. L lands within 650 units of the pad or takes off. Tap a crystal to drive to it.</p>}{racing&&<p>Cross green rings in order. Use Boost on straights. Missing a ring gives you another approach.</p>}<div className="nf-control-table">{[['W / S','Forward / reverse'],['A / D','Strafe'],['R / V','Rise / descend'],['Q / E','Roll'],['Arrow keys','Pitch / yaw'],['Shift / Space','Boost / brake'],['F','Fire'],['T / X / C','Target / scan / dock'],['Z / P','FPP / TPP view · pause'],['+ / − / 0','Zoom in / out / reset']].map(([k,v])=><div key={k}><b>{k}</b><span>{v}</span></div>)}</div><button className="nf-launch" onClick={()=>setPause(false)}>Resume flight</button></>:
      overlay==='result'?<MissionResult game={game} mission={mission} next={next} onMenu={onMenu}/>:
      <><h2>Flight paused</h2>
      {!session&&!game.junior&&<div className="nf-settings-actions">
        <button className="nf-outline" aria-pressed={game.assist} onClick={()=>{game.assist=true;setHud(getSnapshot(game))}}>Assisted flight</button>
        <button className="nf-outline" aria-pressed={!game.assist} onClick={()=>{game.assist=false;setHud(getSnapshot(game))}}>Simulation flight</button>
      </div>}
      <label className="nf-volume">Camera zoom <output>{Math.round(zoomUI*100)}%</output>
        <input type="range" min=".55" max="1.25" step=".01" value={zoomUI} onChange={e=>changeZoom(+e.target.value)}/>
      </label>
      <div className="nf-settings-actions nf-zoom-options">{[['Close',1.22],['Standard',1],['Far',.68]].map(([name,value])=>
        <button className="nf-outline" key={name} aria-pressed={zoomUI===value} onClick={()=>changeZoom(value)}>{name}</button>)}</div>
      <p className="nf-assist-status">{game.assist?'Thrusters correct drift while you steer.':'Coast freely. Brake to stop and lead your shots manually.'} Scroll, pinch or use + / − to zoom. 0 resets.</p><p className="nf-settings-status">{compat?'Compatibility graphics':'3D graphics'} · {audioState==='running'?(mutedUI?'Audio muted':'Audio ready'):'Tap Enable sound to start audio'}</p><div className="nf-settings-actions"><button className="nf-outline" onClick={()=>action('camera')}>{view==='chase'?'Switch to FPP':'Switch to TPP'}</button><button className="nf-outline" onClick={()=>{audio.current?.unlock();if(audioState==='running')muted.current=!muted.current;audio.current?.mute(muted.current);setMutedUI(muted.current)}}>{soundLabel}</button><button className="nf-outline" onClick={()=>setTouch(!touch)}>{touch?'Hide touch controls':'Touch controls'}</button><button className="nf-outline" onClick={()=>setOverlay('help')}>Controls</button></div>{!session&&!game.race&&!game.surface&&!game.transit&&<div className="nf-settings-actions">{[['target','Target'],['scan','Scan'],['dock','Dock']].filter(([id])=>!game.signals||id==='target').map(([id,label])=><button className="nf-outline" key={id} onClick={()=>{action(id);setPause(false)}}>{label}</button>)}</div>}<label className="nf-volume">Audio volume <output>{Math.round(volume*100)}%</output><input aria-label="Audio volume" type="range" min="0" max="1" step=".05" value={volume} onChange={e=>{const v=+e.target.value;setVolume(v);audio.current?.unlock();audio.current?.volume(v)}}/></label><label className="nf-volume">Music volume <output>{Math.round(musicLevel*100)}%</output><input aria-label="Music volume" type="range" min="0" max="1" step=".05" value={musicLevel} onChange={e=>{const v=+e.target.value;setMusicLevel(v);audio.current?.unlock();audio.current?.musicVolume?.(v)}}/></label><button className="nf-launch" onClick={()=>setPause(false)}>Resume flight</button>
      {exploring&&!game.surface&&!game.transit&&<button className="nf-outline" onClick={()=>setOverlay('map')}>Galaxy map</button>}
      <button className="nf-outline" onClick={restart}>Restart</button><button className="nf-outline" onClick={onMenu}>Return to hangar</button></>}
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
  useEffect(()=>{const title=document.title;document.title='Nova Frontier — The Helion War';return()=>{document.title=title}},[]);
  const progress = useRef(save);
  function saveProgress(patch){
    const next = mergeProgress(progress.current,patch);
    progress.current = next;
    persist(next);
    setSave(next);
  }
  const [session,setSession]=useState(null);
  function launch(ship,mode,chapter,roomSession=null,difficulty='medium'){primeFlightAudio();const g=createGame(ship,mode,chapter,save.choices,difficulty,pilot);if(roomSession){g.powerups=[];g.port=null;}setSession(roomSession);saveProgress({ship});setGame(g)}
  return game?<Flight savePilot={savePilot} key={game.sessionId||'flight'} game={game} session={session} save={save} onSave={saveProgress} onMenu={()=>{if(session)leaveRoom(session);setSession(null);setGame(null)}}/>:<Menu pilot={pilot} savePilot={savePilot} save={save} onLaunch={launch} onExit={()=>{window.location.href=sitePath('/')}}/>;
}
