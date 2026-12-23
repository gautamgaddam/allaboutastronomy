import React, {useEffect, useRef, useState} from 'react';
import {Garage} from './NovaActivities.jsx';
import {LIVERIES, PORTS, equippedStats, specimens} from './novaAdventure.js';
import {CRAFT, clock, loadGarage} from './racing/garage.js';
import {sitePath} from '../sitePath.js';
import {SHIP_CATALOG, getShipSpec} from './novaShips.js';
import {createShipPreview} from './novaWorld.js';
import {MISSIONS, SECTORS, SHIP_STATS} from './novaSim.js';
import {joinRoom,leaveRoom} from './novaNetwork.js';
import {paintPort} from './novaPort.js';
import orbit from './art/orbit.webp';
import elysium from './art/elysium.webp';
import circuit from './art/circuit.webp';
import './hangar.css';

const backgrounds={orbit,elysium,circuit};
function Landscape({scene}){
  const [failed,setFailed]=useState(false);
  const canvas=useRef(null);
  useEffect(()=>{
    if(!failed)return;
    const observer=new ResizeObserver(()=>paintPort(canvas.current));
    observer.observe(canvas.current);
    return ()=>observer.disconnect();
  },[failed]);
  return failed ? <canvas className="nh-landscape" ref={canvas} aria-hidden="true"/> :
    <img className="nh-landscape" alt="" src={backgrounds[scene]} onError={()=>setFailed(true)}/>;
}


const RaceMap=React.lazy(()=>import('./racing/Championship.jsx').then(m=>({default:m.CourseMap})));
const RacerPreview=React.lazy(()=>import('./racing/Championship.jsx').then(m=>({default:m.Turntable})));
const Championship=React.lazy(()=>import('./racing/Championship.jsx'));

function HangarView({shipId,paint}) {
  const canvas=useRef(null), preview=useRef(null);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    let raf=0,previous=0;
    try {
      if(!canvas.current.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'}))throw new Error('Use static preview');
      const p=createShipPreview(canvas.current,shipId); preview.current=p;
      const frame=t=>{const dt=previous?Math.min(.05,(t-previous)/1000):1/60;previous=t;p.render(dt);raf=requestAnimationFrame(frame)};
      raf=requestAnimationFrame(frame);
    } catch { setFailed(true); }
    return ()=>{cancelAnimationFrame(raf);preview.current?.dispose();preview.current=null};
  },[]);
  useEffect(()=>{preview.current?.setShip(shipId,LIVERIES[paint])},[shipId,paint]);
  return <>
    <canvas hidden={failed} ref={canvas} aria-label="Interactive 3D spacecraft hangar preview"/>
    {failed&&<img className="nh-still" style={paint?{filter:'sepia(1) saturate(3) hue-rotate('+[0,318,145,55,244][paint]+'deg)'}:undefined}
      src={sitePath('/nova-ships/'+shipId+'.webp')} alt="Selected spacecraft"/>}
    {!failed&&<small>↔ Drag to rotate</small>}
  </>;
}
const missionHooks = {
  'first-flight':'Two scouts have found the shelter. Clear three attack waves to save Aurora.',
  invasion:'A transport is stranded beyond the islands. Cover Tal and bring both crews home.',
  shadows:'Break the blockade in combat or fly the original stealth route to save the access code.',
  'lost-signals':'Two distress calls are coming from one wreck. Destroy the jammers to reveal both signals.',
  'enemy-lines':'The Leviathan is flying into a trap. Steal the attack coordinates and get them to the carrier.',
  'great-siege':'The carrier needs three shots to break the blockade. Stop the bombers and intercept incoming torpedoes.',
  'eclipse-rising':'Two generators keep the Eclipse shielded. Cut both links and strike the reactor before Veyr takes the gate.',
  'new-frontier':'Get Tal’s last transport through the gate. Then decide whether to share the route or seal it behind you.',
};

function championshipGoal(tier){
  if(tier===4)return 'You hold the Helion Cup. Take your hovercraft back to the circuits and beat your best times.';
  if(tier>=2)return 'Win Helion Circuit to claim the cup and unlock the Zenith hovercraft.';
  if(tier===1)return 'Race through Vesper Canyon. Finish in the top three to unlock Helion Circuit.';
  return 'Race seven rivals along the Elysium coast. Finish in the top three to unlock Vesper Canyon.';
}

function explorationGoal(pilot){
  const remaining=PORTS.map((_,i)=>specimens(i).filter(item=>!(pilot.samples&item.bit)).length);
  const sector=remaining.findIndex(count=>count>0);
  const samples=9-remaining.reduce((sum,count)=>sum+count,0);
  if(sector<0)return {samples,goal:'Your crystal collection is complete. Revisit the islands or take on a patrol in Vesper Reach.'};
  const destination=sector===0?'Land at Sunbreak Atoll':('Jump to '+SECTORS[sector].name+' and land at '+PORTS[sector].name);
  return {samples,goal:destination+'. Take the rover out to find your next '+PORTS[sector].sample+'.'};
}

const paths = {
  story:'M12 20 7 18H2V4h5l5 2 5-2h5v14h-5l-5 2V6',
  free:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM16.5 7.5l-3 6-6 3 3-6z',
  race:'M4 21V4m0 0c6-5 10 5 17 0v10c-7 5-11-5-17 0m6-10v5l6 2V6m-6 8V9l-6-1m12 8v-5l5-1',
  garage:'M2 20V8l10-5 10 5v12h-4V10H6v10zm5-6h10M7 18h10',
  exit:'M10 4H3v16h7m-1-8h13m-5-5 5 5-5 5',
  next:'m9 5 7 7-7 7',prev:'m15 5-7 7 7 7',down:'m6 9 6 6 6-6',close:'m5 5 14 14M5 19 19 5',
  launch:'m4 5 7 7-7 7m9-14 7 7-7 7',
  difficulty:'M3 19v-4h3v4zm7 0V9h3v10zm7 0V4h3v15z',
  fleet:'M2 3h8v7H2zm12 0h8v7h-8zm0 11h8v7h-8zM2 14h8v7H2z',
  coop:'M14 21v-2a5 5 0 0 0-5-5H6a5 5 0 0 0-5 5v2m10-14a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Zm4-3q7 3 0 6m2 4q5 0 5 7',
  arcade:'M5 7h14l3 12h-4l-4-4h-4l-4 4H2zM6 11h4m-2-2v4m7-1h.5M18 10h.5',
  save:'M6 3h12v18l-6-5-6 5z',
};
function Icon({name}){
  return <svg className="nh-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>;
}

function Picker({name, value, label, onChange, children}){
  return <label className="nh-picker">
    {label}<Icon name="down"/>
    <select aria-label={name} value={value} onChange={e=>onChange(e.target.value)}>{children}</select>
  </label>;
}

function Fleet({dialog, shipId, pilot, select}){
  const [filter,setFilter]=useState('All ships');
  const factions={'Allied':'Aurora Vanguard','Hostile':'Obsidian Dominion'};
  const visible=SHIP_CATALOG.filter(s=>!factions[filter]||s.faction===factions[filter]);
  return <dialog className="nh-fleet" ref={dialog} aria-label="Choose your ship"
    onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
    <div>
      <div className="nh-tools">
        <h2>Choose your ship</h2>
        <button aria-label="Close fleet" onClick={()=>dialog.current.close()}><Icon name="close"/></button>
      </div>
      <div className="nh-filters" role="group" aria-label="Fleet filter">
        {['All ships',...Object.keys(factions)].map(group=>
          <button key={group} aria-pressed={group===filter} onClick={()=>setFilter(group)}>{group}</button>)}
      </div>
      <div className="nh-ships">{visible.map(s=>{
        const stats=equippedStats(SHIP_STATS[s.id],pilot);
        return <button key={s.id} aria-label={s.name} aria-pressed={shipId===s.id}
          aria-describedby={'stats-'+s.id} disabled={!s.playable} onClick={()=>{select(s.id);dialog.current.close()}}>
          <img src={sitePath('/nova-ships/'+s.id+'.webp')} alt=""/>
          <b>{s.name}</b><span>{s.role}</span>
          <span className="nh-stats" id={'stats-'+s.id}>Speed {Math.round(stats.speed)} · Armor {Math.round(stats.armor*100)}%</span>
        </button>;
      })}</div>
    </div>
  </dialog>;
}

export function Menu({route,navigate,run,save,onLaunch,onExit,pilot,savePilot,last,signalNames}) {
  const [garage,setGarage]=useState(false),[course,setCourse]=useState(last.course);
  const joinRequest=useRef(null);
  useEffect(()=>()=>{joinRequest.current=null},[route]);
  const coop=route==="coop",setCoop=v=>navigate(v?"coop":"free"),[server,setServer]=useState('http://localhost:8787'),[room,setRoom]=useState('frontier'),[pilotName,setPilotName]=useState('Pilot'),[joining,setJoining]=useState(false),[joinError,setJoinError]=useState('');
  useEffect(()=>{
    if(!coop)setJoining(false);
    if(!garage&&!coop)return;
    const trigger=document.activeElement;
    const dialog=document.querySelector('.nh .nf-modal');
    dialog.querySelector('input,button:not(:disabled)')?.focus();
    const key=e=>{if(e.key==='Escape'&&!dialog.querySelector('[aria-busy=true]')){if(garage)setGarage(false);else setCoop(false)}};
    window.addEventListener('keydown',key);
    return ()=>{window.removeEventListener('keydown',key);trigger?.focus()};
  },[garage,coop]);
  const [shipId,setShip]=useState(SHIP_CATALOG.some(s=>s.id===save.ship&&s.playable)?save.ship:'spectre');
  const mode=route==='story'?'story':route==='free'||coop?'free':'race';
  const [chapter,setChapter]=useState(()=>last.chapter ?? (save.checkpoint
    ? MISSIONS.findIndex(m=>m.id==='lost-signals') : save.unlocked));
  const [difficulty,setDifficulty]=useState(last.difficulty);
  const gate=route==='gate';
  const fleet=useRef(null);
  const ship=getShipSpec(shipId);
  const championship=route==='cup'||route==='run';
  const hover=mode==='race'&&!gate;
  const [race,setRace]=useState(loadGarage);
  const racer=race.craft;
  const raceButton=useRef(null);
  function exitChampionship(){
    setRace(loadGarage());
    navigate('race');
    requestAnimationFrame(()=>raceButton.current?.focus());
  }
  if(championship)return <React.Suspense fallback={<main className="nh" role="status">Loading Helion Championship…</main>}>
    <Championship runTrack={run} navigate={navigate} exit={exitChampionship}/>
  </React.Suspense>;

  const story=mode==='story', free=mode==='free';
  const mission=MISSIONS[chapter];
  const checkpoint=story && mission.id==='lost-signals' && save.checkpoint;
  const heading=story?mission.title:free?SECTORS[0].name:hover?'Helion Cup':PORTS[course].course;
  const exploration=free && explorationGoal(pilot);
  const description=story ? missionHooks[mission.id] || mission.objective :
    free ? 'Start a three-wave combat patrol or explore. '+exploration.goal : hover ? championshipGoal(race.tier) :
    'Fly through all nine gates in order. Stay ahead of three rivals to take first place.';
  const scene=story?'orbit':free?'elysium':'circuit';
  const launch=()=>hover?navigate('cup'):onLaunch(shipId,mode,mode==='race'?course:chapter,null,difficulty);
  function cycle(step){
    const index=SHIP_CATALOG.indexOf(ship);
    setShip(SHIP_CATALOG[(index+step+SHIP_CATALOG.length)%SHIP_CATALOG.length].id);
  }
  return <main className={'nh nh-'+scene}>
    <Landscape key={scene} scene={scene}/>
    <div className="nh-frame" inert={garage||coop}>
      <header className="nh-head">
        <a className="nh-brand" href={sitePath('/')} aria-label="All About Astronomy home">
          <svg aria-hidden="true" viewBox="0 0 48 40"><path fill="currentColor" d="M0 5h15l9 13L33 5h15L24 39zm10 5 14 21 14-21h-3L24 26 13 10z"/><path fill="#fff" d="m24 0 4 6-4 6-4-6z"/></svg>
          <span>VOIDROIT</span>
        </a>
        <div className="nh-modes" role="group" aria-label="Game mode">
          {[['story','Story mode'],['free','Free roam'],['race','Race mode']].map(([id,label])=>
            <button key={id} aria-pressed={mode===id} onClick={()=>navigate(id)}><Icon name={id}/>{label}</button>)}
        </div>
        <div className="nh-actions">
          {!hover&&<button onClick={()=>setGarage(true)}><Icon name="garage"/>Garage <strong>★ {pilot.stars}</strong></button>}
          <button aria-label="Exit game" title="Exit game" onClick={onExit}><Icon name="exit"/></button>
        </div>
      </header>
      <div className="nh-stage">
        <section className="nh-launch" aria-label="Launch options">
          {mode==='race'&&<div className="nh-events" role="group" aria-label="Race event">
            <button aria-pressed={hover} onClick={()=>navigate('race')}>Championship</button>
            <button aria-pressed={gate} onClick={()=>navigate('gate')}>Gate Run</button>
          </div>}
          <div className="nh-context">
            {story?<><Picker name="Chapter" value={chapter} onChange={v=>setChapter(+v)}
              label={'Chapter '+String(chapter+1).padStart(2,'0')+' / '+String(MISSIONS.length).padStart(2,'0')}>
              {MISSIONS.map((m,i)=><option key={m.id} value={i} disabled={i>save.unlocked}>{i+1}. {m.title}{i>save.unlocked?' · Locked':save.checkpoint&&m.id==='lost-signals'?' · Checkpoint':''}</option>)}
            </Picker><span>{SECTORS[mission.sector].name}</span></>:
            free?<>3 sectors <span>{exploration.samples} / 9 crystals</span></>:
            hover?<>Hover racing <span>{Math.min(3,race.tier+1)} / 3 circuits open</span></>:
            <><Picker name="Course" value={course} label={'Course 0'+(course+1)+' / 03'} onChange={v=>setCourse(+v)}>
              {PORTS.map((port,i)=><option value={i} key={port.course}>{port.course}</option>)}
            </Picker><span>{pilot.best[course]?'Best '+clock(pilot.best[course]):'Ship race'}</span></>}
          </div>
          <div aria-live="polite" key={heading} className="nh-brief">
            <h1 className={heading.length>14?'nh-long':''}>{heading}</h1>
            {checkpoint&&<div className="nh-saved"><Icon name="save"/>Checkpoint · {signalNames[checkpoint]}</div>}
            <p>{checkpoint?'Open the briefing to resume this route or restart at the beacon.':description}</p>
          </div>
          {hover&&<div className="nh-race-preview"><React.Suspense fallback={null}><RaceMap id={Math.min(2,race.tier)}/></React.Suspense>
            <div><b>{['Elysium Coast','Vesper Canyon','Helion Circuit'][Math.min(2,race.tier)]}</b><br/>3 laps · 7 rivals · {race.difficulty}</div></div>}
          <button className="nh-primary" ref={raceButton} disabled={!hover&&!ship.playable} onClick={launch}>
            {story?'Mission briefing':free?'Enter free roam':hover?'Open championship':'Start Gate Run'}<Icon name="launch"/>
          </button>
          {free&&<div className="nh-extras">
            <button onClick={()=>{setJoinError('');setCoop(true)}}><Icon name="coop"/>Join cooperative patrol</button>
            <a href={sitePath('/Scrapjaw.html?hangar=1')}><Icon name="arcade"/>Scrapjaw arcade</a>
          </div>}
        </section>
        <section className="nh-view" aria-label="Vehicle preview">
          <div className="nh-model">
            {hover?<React.Suspense fallback={<span>Loading racer…</span>}>
              <RacerPreview id={racer} reduced={race.reduced}/>
            </React.Suspense>:<HangarView shipId={shipId} paint={pilot.paint}/>}
          </div>
        </section>
      </div>
      <footer className="nh-dock">
        {hover?<div className="nh-settings"><Icon name="race"/>Tune your hovercraft in the racing garage</div>:
          <div className="nh-settings">
            {pilot.junior?<span>{gate&&mode==='race'?'Steering assist':'Auto fire · Damage protection'}</span>:
              <Picker name="Difficulty" value={difficulty} onChange={setDifficulty}
                label={<><Icon name="difficulty"/>Difficulty <b>{difficulty}</b></>}>
                <option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option>
              </Picker>}
            <button role="switch" aria-checked={pilot.junior} onClick={()=>savePilot({...pilot,junior:!pilot.junior})}>Junior Pilot <i/></button>
          </div>}
        <div className="nh-loadout">
          {!hover&&<button aria-label="Previous ship" onClick={()=>cycle(-1)}><Icon name="prev"/></button>}
          <div className="nh-caption" aria-live="polite">
            <h2>{hover?CRAFT[racer].name:ship.name}</h2>
            <span>{hover?CRAFT[racer].type+' hover racer':ship.role}</span>
          </div>
          {!hover&&<>
            <button aria-label="Next ship" onClick={()=>cycle(1)}><Icon name="next"/></button>
            <button className="nh-change" aria-haspopup="dialog" onClick={()=>fleet.current.showModal()}><Icon name="fleet"/>Change ship</button>
          </>}
        </div>
      </footer>
      {!hover&&<Fleet dialog={fleet} shipId={shipId} pilot={pilot} select={setShip}/>}
    </div>
    {garage&&<Garage pilot={pilot} save={savePilot} close={()=>setGarage(false)}/>}
    {coop&&<div className="nf-modal" role="dialog" aria-modal="true" aria-label="Cooperative patrol"><section><div className="nf-eyebrow">COOPERATIVE PATROL</div><h2>Join a room</h2>
      <p>Enter the address of a running VOIDROIT multiplayer server. All pilots use the same room name.</p>
      <form aria-busy={joining} className="nf-join-form" onSubmit={async e=>{e.preventDefault();
        const request=Symbol();
        joinRequest.current=request;
        setJoining(true);
        setJoinError('');
        try{
          const session=await joinRoom(server,room,pilotName,shipId);
          if(joinRequest.current!==request){leaveRoom(session);return;}
          onLaunch(shipId,'multiplayer',0,session);
        }catch(err){
          if(joinRequest.current===request)setJoinError(err.message||'Could not connect to server.');
        }finally{if(joinRequest.current===request)setJoining(false)}}}>
        <label>Server address<input required type="url" value={server} onChange={e=>setServer(e.target.value)}/></label>
        <label>Room name<input required pattern="[a-z0-9-]{1,32}" maxLength={32} value={room} onChange={e=>setRoom(e.target.value.toLowerCase())}/></label>
        <label>Pilot name<input required maxLength={24} value={pilotName} onChange={e=>setPilotName(e.target.value)}/></label>
        {joinError&&<p role="alert">{joinError}</p>}<button className="nf-launch" disabled={joining}>{joining?'Connecting…':'Join patrol'}</button>
        <button type="button" className="nf-outline" disabled={joining} onClick={()=>setCoop(false)}>Cancel</button>
      </form></section></div>}
  </main>;
}
