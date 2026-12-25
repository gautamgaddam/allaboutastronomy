import {Pixel} from './FlightGauges.jsx';
import {basicGraphics} from './novaGraphics.js';
import React, {useEffect, useRef, useState} from 'react';
import {Garage} from './NovaActivities.jsx';
import {LIVERIES, equippedStats} from './novaAdventure.js';

import {sitePath} from '../sitePath.js';
import {SHIP_CATALOG, getShipSpec} from './novaShips.js';
import {createShipPreview} from './novaWorld.js';
import {MISSIONS, SECTORS, SHIP_STATS} from './novaSim.js';

import {paintPort} from './novaPort.js';
import orbit from './art/orbit.webp';

import './hangar.css';

const backgrounds={orbit};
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

function HangarView({shipId,paint}) {
  const canvas=useRef(null), preview=useRef(null);
  const [failed,setFailed]=useState(basicGraphics);
  useEffect(()=>{
    if(failed)return;
    const surface=canvas.current, lost=()=>setFailed(true);
    surface.addEventListener('webglcontextlost',lost);
    let raf=0,previous=0;
    try {
      if(!canvas.current.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'high-performance'}))throw new Error('Use static preview');
      const p=createShipPreview(canvas.current,shipId); preview.current=p;
      const frame=t=>{const dt=previous?Math.min(.05,(t-previous)/1000):1/60;previous=t;try{p.render(dt)}catch{setFailed(true);return}raf=requestAnimationFrame(frame)};
      raf=requestAnimationFrame(frame);
    } catch { setFailed(true); }
    return ()=>{surface.removeEventListener("webglcontextlost",lost);cancelAnimationFrame(raf);preview.current?.dispose();preview.current=null};
  },[failed]);
  useEffect(()=>{try{preview.current?.setShip(shipId,LIVERIES[paint])}catch{setFailed(true)}},[shipId,paint]);
  return <>
    <canvas hidden={failed} ref={canvas} aria-label="Interactive 3D spacecraft hangar preview"/>
    {failed&&<img className="nh-still" style={paint?{filter:'sepia(1) saturate(3) hue-rotate('+[0,318,145,55,244][paint]+'deg)'}:undefined}
      src={sitePath('/nova-ships/'+shipId+'.webp')} alt="Selected spacecraft"/>}
    {!failed&&<small>↔ Drag to rotate</small>}
  </>;
}
const missionHooks = {
  'first-flight':'You found a military chart in the wreckage. Now the Dominion is coming for your crew.',
  invasion:'A transport is stranded beyond the islands. Cover Tal and bring both crews home.',
  shadows:'Slip past three listening posts without raising the alarm. Sera can use their code to warn the fleet.',
  'lost-signals':'Two distress calls are coming from one wreck. Brake near the beacon and scan it to separate the signals.',
  'enemy-lines':'The Leviathan is flying into a trap. Steal the attack coordinates and get them to the carrier.',
  'great-siege':'The carrier needs three shots to break the blockade. Intercept the torpedoes and recharge its guns.',
  'eclipse-rising':'Two generators keep the Eclipse shielded. Cut both links and strike the reactor before Veyr takes the gate.',
  'new-frontier':'Get Tal’s last transport through the gate. Then decide whether to share the route or seal it behind you.',
};

const paths = {

  garage:'M2 20V8l10-5 10 5v12h-4V10H6v10zm5-6h10M7 18h10',
  exit:'M10 4H3v16h7m-1-8h13m-5-5 5 5-5 5',
  next:'m9 5 7 7-7 7',prev:'m15 5-7 7 7 7',down:'m6 9 6 6 6-6',close:'m5 5 14 14M5 19 19 5',
  launch:'m4 5 7 7-7 7m9-14 7 7-7 7',
  difficulty:'M3 19v-4h3v4zm7 0V9h3v10zm7 0V4h3v15z',
  fleet:'M2 3h8v7H2zm12 0h8v7h-8zm0 11h8v7h-8zM2 14h8v7H2z',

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

export function Menu({save,onLaunch,onExit,pilot,savePilot,last,signalNames}) {
  const [garage,setGarage]=useState(false);
  const [settings,setSettings]=useState(false);

  useEffect(()=>{
    if(!garage&&!settings)return;
    const trigger=document.activeElement;
    const dialog=document.querySelector('.nh .nf-modal');
    dialog.querySelector('input,button:not(:disabled)')?.focus();
    const key=e=>{if(e.key==='Escape'&&!dialog.querySelector('[aria-busy=true]')){setGarage(false);setSettings(false)}};
    window.addEventListener('keydown',key);
    return ()=>{window.removeEventListener('keydown',key);trigger?.focus()};
  },[garage,settings]);
  const [shipId,setShip]=useState(SHIP_CATALOG.some(s=>s.id===save.ship&&s.playable)?save.ship:'spectre');

  const [chapter,setChapter]=useState(()=>last.chapter ?? (save.checkpoint
    ? MISSIONS.findIndex(m=>m.id==='lost-signals') : save.unlocked));
  const [difficulty,setDifficulty]=useState(last.difficulty);

  const fleet=useRef(null);
  const ship=getShipSpec(shipId);

  const mission=MISSIONS[chapter];
  const checkpoint= mission.id==='lost-signals' && save.checkpoint;

  const scene='orbit',heading=mission.title,description=missionHooks[mission.id]||mission.objective;
  const launch=()=>onLaunch(shipId,chapter,difficulty);
  function cycle(step){
    const index=SHIP_CATALOG.indexOf(ship);
    setShip(SHIP_CATALOG[(index+step+SHIP_CATALOG.length)%SHIP_CATALOG.length].id);
  }
  return <main className={'nh nh-'+scene}>
    <Landscape key={scene} scene={scene}/>
    <div className="nh-frame" inert={garage||settings}>
      <header className="nh-head">
        <a className="nh-brand" href={sitePath('/')} aria-label="All About Astronomy home">
          <Pixel text="VOIDROIT" logo/>
        </a>

        <div className="nh-war">THE HELION WAR</div>
        <div className="nh-actions">
          <button onClick={()=>setSettings(true)}>Settings</button>
          <button onClick={()=>setGarage(true)}><Icon name="garage"/>Upgrades <strong>★ {pilot.stars}</strong></button>
          <button aria-label="Exit game" title="Exit game" onClick={onExit}><Icon name="exit"/></button>
        </div>
      </header>
      <div className="nh-stage">
        <section className="nh-launch" aria-label="Launch options">

          <div className="nh-context">
            <Picker name="Chapter" value={chapter} onChange={v=>setChapter(+v)}
              label={'Chapter '+String(chapter+1).padStart(2,'0')+' / '+String(MISSIONS.length).padStart(2,'0')}>
              {MISSIONS.map((m,i)=><option key={m.id} value={i} disabled={i>save.unlocked}>{i+1}. {m.title}{i>save.unlocked?' · Locked':save.checkpoint&&m.id==='lost-signals'?' · Checkpoint':''}</option>)}
            </Picker><span>{SECTORS[mission.sector].name}</span>

          </div>
          <div aria-live="polite" key={heading} className="nh-brief">
            <h1 className={heading.length>14?'nh-long':''}>{heading}</h1>
            {checkpoint&&<div className="nh-saved"><Icon name="save"/>Checkpoint · {signalNames[checkpoint]}</div>}
            <p>{checkpoint?'Open the briefing to resume this route or restart at the beacon.':description}</p>
          </div>

          <button className="nh-primary" disabled={!ship.playable} onClick={launch}>
            {checkpoint||save.started||save.unlocked||pilot.chapters?'Continue mission':'Start campaign'}<Icon name="launch"/>

          </button>

        </section>
        <section className="nh-view" aria-label="Vehicle preview">
          <div className="nh-model">

            <HangarView shipId={shipId} paint={pilot.paint}/>
          </div>
        </section>
      </div>
      <footer className="nh-dock">

          <div className="nh-settings">
            {pilot.junior?<span>Auto fire · Damage protection</span>:
              <Picker name="Difficulty" value={difficulty} onChange={setDifficulty}
                label={<><Icon name="difficulty"/>Difficulty <b>{difficulty}</b></>}>
                <option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option><option value="extreme">Extreme</option>
              </Picker>}
            <button role="switch" aria-checked={pilot.junior} onClick={()=>savePilot({...pilot,junior:!pilot.junior})}>Junior Pilot <i/></button>
          </div>
        <div className="nh-loadout">
          <button aria-label="Previous ship" onClick={()=>cycle(-1)}><Icon name="prev"/></button>
          <div className="nh-caption" aria-live="polite">
            <h2>{ship.name}</h2>
            <span>{ship.role}</span>
          </div>
            <button aria-label="Next ship" onClick={()=>cycle(1)}><Icon name="next"/></button>
            <button className="nh-change" aria-haspopup="dialog" onClick={()=>fleet.current.showModal()}><Icon name="fleet"/>Change ship</button>
        </div>
      </footer>
      <Fleet dialog={fleet} shipId={shipId} pilot={pilot} select={setShip}/>
    </div>
    {garage&&<Garage pilot={pilot} save={savePilot} close={()=>setGarage(false)}/>}

    {settings&&<div className="nf-modal" role="dialog" aria-label="Settings" aria-modal="true"><section>
      <h2>Flight settings</h2>
      {Object.entries({cruise:'Automatic cruise',autoGuns:'Auto guns',clearance:'Terrain assistance'}).map(([key,label])=>
        <button key={key} className="nf-outline" aria-pressed={pilot[key]} onClick={()=>savePilot({...pilot,[key]:!pilot[key]})}>{label} · {pilot[key]?'On':'Off'}</button>)}
      <p>Brake to cancel cruise. Double-tap A or D to roll. Pause in flight for audio, camera and touch controls.</p>
      <button className="nf-launch" onClick={()=>setSettings(false)}>Done</button>
    </section></div>}
  </main>;
}
