import React, {useEffect, useRef, useState} from 'react';
import {SHIP_CATALOG, createShip, getShipSpec} from './novaShips.js';
import {createWorld, createShipPreview} from './novaWorld.js';
import {createCompatibilityWorld} from './novaCompatibility.js';
import {createGame, stepGame, getSnapshot, MISSIONS, SECTORS, STORY_CAST, setMissionApproach, selectMission, advanceMission, retryMission, selectSector, cycleTarget, scanTarget, dock, aimMouse} from './novaSim.js';
import {joinRoom,leaveRoom,connectRoom,applyRoomState} from './novaNetwork.js';
import {createFlightAudio, primeFlightAudio} from './novaAudio.js';
import {SAVE_KEY, DEFAULT_PROGRESS, normalizeProgress, mergeProgress} from './novaProgress.js';
import './nova.css';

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

function HangarView({shipId}) {
  const canvas=useRef(null), preview=useRef(null);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    let raf=0,previous=0;
    try {
      const p=createShipPreview(canvas.current,shipId); preview.current=p;
      const frame=t=>{const dt=previous?Math.min(.05,(t-previous)/1000):1/60;previous=t;p.render(dt);raf=requestAnimationFrame(frame)};
      raf=requestAnimationFrame(frame);
    } catch { setFailed(true); }
    return ()=>{cancelAnimationFrame(raf);preview.current?.dispose();preview.current=null};
  },[]);
  useEffect(()=>{preview.current?.setShip(shipId)},[shipId]);
  return <div className={'nf-preview'+(failed?' nf-preview-fallback':'')}><canvas ref={canvas} aria-label="Interactive 3D spacecraft hangar preview"/>{failed&&<img className="nf-ship-still" src={'/nova-ships/'+shipId+'.webp'} alt="Selected spacecraft"/>}<div className="nf-preview-hint">{failed?'Spacecraft preview':'Drag to inspect · 3D hangar'}</div></div>;
}
function Meter({label,value,max=100,tone=''}) {
  const pct=clamp((Number(value)||0)/max*100,0,100);
  return <div className={'nf-meter '+tone}><div><span>{label}</span><b>{display(pct)}%</b></div><i><em style={{width:pct+'%'}}/></i></div>;
}
function Menu({save,onLaunch,onExit}) {
  const [shipId,setShip]=useState(SHIP_CATALOG.some(s=>s.id===save.ship&&s.playable)?save.ship:'spectre');
  const [mode,setMode]=useState('story'),[chapter,setChapter]=useState(save.unlocked),[difficulty,setDifficulty]=useState('medium');
  const [filter,setFilter]=useState('all');
  const [coop,setCoop]=useState(false),[server,setServer]=useState('http://localhost:8787'),[room,setRoom]=useState('frontier'),[pilot,setPilot]=useState('Pilot'),[joining,setJoining]=useState(false),[joinError,setJoinError]=useState('');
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
  const canLaunch=!!ship.playable;
  return <main className="nf-menu">
    <HangarView shipId={shipId}/>
    <div className="nf-menu-shade"/>
    <header className="nf-menu-head"><a href="/" className="nf-brand"><span className="nf-mark">◈</span><span>ALL ABOUT ASTRONOMY<small>INTERACTIVE DIVISION</small></span></a><button className="nf-outline" onClick={onExit}>Exit game</button></header>
    <section className="nf-menu-intro">
      <div className="nf-eyebrow"><i/> FLIGHT COMMAND</div>
      <h1>NOVA<br/>FRONTIER</h1>
      <p className="nf-subtitle">THE HELION WAR</p>
      <p className="nf-description">Pilot your spacecraft across distant worlds. Explore the frontier and defend the Helion Gate.</p>
      <div className="nf-mode-list" aria-label="Game mode">
        <button className={mode==='story'?'selected':''} onClick={()=>setMode('story')}><b>Story mode</b><small>Eight connected chapters</small></button>
        <button className={mode==='free'?'selected':''} onClick={()=>setMode('free')}><b>Free roam</b><small>Explore three sectors</small></button>
      </div>
      {mode==='story'&&<label className="nf-chapter">Chapter<select value={chapter} onChange={e=>setChapter(+e.target.value)}>{MISSIONS.map((m,i)=><option key={i} value={i} disabled={i>save.unlocked}>{i+1}. {m.title||m.name}{i>save.unlocked?' · Locked':''}</option>)}</select></label>}
      <fieldset className="nf-difficulty"><legend>Solo flight difficulty</legend>{[['easy','Easy'],['medium','Medium'],['hard','Hard']].map(([id,label])=><button type="button" key={id} aria-pressed={difficulty===id} className={difficulty===id?'selected':''} onClick={()=>setDifficulty(id)}>{label}</button>)}</fieldset>
      <button className="nf-launch" disabled={!canLaunch} onClick={()=>onLaunch(shipId,mode,chapter,null,difficulty)}>{canLaunch?(mode==='story'?'Launch mission':'Enter free roam'):'Select a playable ship'}</button>
      <button className="nf-coop-link" disabled={!canLaunch} onClick={()=>{setJoinError('');setCoop(true)}}>Join cooperative patrol</button>
    </section>
    <section className="nf-ship-selector">
      <div className="nf-selector-head"><div><div className="nf-eyebrow">SPACECRAFT HANGAR</div><h2>{ship.name} <small>{ship.role||ship.class}</small></h2></div>
        <div className="nf-filter">{[['all','All ships'],['allied','Allied'],['enemy','Hostile']].map(([id,label])=><button key={id} className={filter===id?'active':''} aria-pressed={filter===id} onClick={()=>chooseFilter(id)}>{label}</button>)}</div></div>
      <p className="nf-ship-desc">{ship.description}</p>
      <div className="nf-ship-tabs">{ships.map(s=><button key={s.id} aria-pressed={shipId===s.id} className={shipId===s.id?'active':''} onClick={()=>setShip(s.id)}><i style={{background:s.color||'#70c9da'}}/><span>{s.name}<small>{s.role}</small></span></button>)}</div>
    </section>
    {coop&&<div className="nf-modal"><section><div className="nf-eyebrow">COOPERATIVE PATROL</div><h2>Join a room</h2>
      <p>Enter the address of a running Nova multiplayer server. All pilots use the same room name.</p>
      <form className="nf-join-form" onSubmit={async e=>{e.preventDefault();setJoining(true);setJoinError('');try{const session=await joinRoom(server,room,pilot,shipId);onLaunch(shipId,'multiplayer',0,session)}catch(err){setJoinError(err.message||'Could not connect to server.')}finally{setJoining(false)}}}>
        <label>Server address<input required type="url" value={server} onChange={e=>setServer(e.target.value)}/></label>
        <label>Room name<input required pattern="[a-z0-9-]{1,32}" maxLength={32} value={room} onChange={e=>setRoom(e.target.value.toLowerCase())}/></label>
        <label>Pilot name<input required maxLength={24} value={pilot} onChange={e=>setPilot(e.target.value)}/></label>
        {joinError&&<p role="alert">{joinError}</p>}<button className="nf-launch" disabled={joining}>{joining?'Connecting…':'Join patrol'}</button>
        <button type="button" className="nf-outline" onClick={()=>setCoop(false)}>Cancel</button>
      </form></section></div>}
  </main>;
}
function Flight({game,session,save,onSave,onMenu}) {
  const canvas=useRef(null), world=useRef(null), keys=useRef(new Set()), paused=useRef(false), drag=useRef(null), camera=useRef('chase'), lastStatus=useRef('');
  const network=useRef(null),audio=useRef(null),muted=useRef(false),held=useRef(new Map()),cruise=useRef(false);
  const [hud,setHud]=useState(()=>getSnapshot(game)),[overlay,setOverlay]=useState(game.mode==='story'?'briefing':''),[view,setView]=useState('chase'),[error,setError]=useState(''),[touch,setTouch]=useState(()=>window.matchMedia?.('(pointer: coarse)').matches||false),[notice,setNotice]=useState(''),[compat,setCompat]=useState(false);
  const [marks,setMarks]=useState([]),[mutedUI,setMutedUI]=useState(false),[volume,setVolume]=useState(.7);
  const stick=useRef(null),stickKnob=useRef(null),stickAim=useRef({x:0,y:0});
  const [details,setDetails]=useState(false),[cruising,setCruising]=useState(false),[musicLevel,setMusicLevel]=useState(.45),[audioState,setAudioState]=useState('suspended');
  function clearInput(){keys.current.clear();held.current.clear();cruise.current=false;setCruising(false);drag.current=null;releaseStick();network.current?.input(new Set())}
  function inputKeys(){const input=new Set(keys.current);for(const k of held.current.values())input.add(k);if(cruise.current||input.has('shift'))input.add('w');if(input.has(' ')){input.delete('w');input.delete('shift')}return input;}
  function stickStep(dt){const x=stickAim.current.x*360*dt,y=stickAim.current.y*360*dt;if(x||y){if(session)network.current?.aim(x,y);else aimMouse(game,x,y)}}
  if(overlay==='briefing')paused.current=true;
  function showNotice(t){setNotice(t);setTimeout(()=>setNotice(''),2400)}
  function setPause(v,which='pause'){paused.current=v;clearInput();audio.current?.unlock();audio.current?.play('ui');setOverlay(v?which:'')}
  function action(a){
    audio.current?.play('ui');
    if(a==='target'){cycleTarget(game);showNotice('Target changed')}
    if(a==='scan'){const ok=scanTarget(game);showNotice(game.message)}
    if(a==='dock'){const ok=dock(game);showNotice(game.message)}
    if(a==='camera'){camera.current=camera.current==='chase'?'cockpit':'chase';setView(camera.current);showNotice(camera.current==='cockpit'?'First person cockpit view':'Third person chase view')}
    setHud(getSnapshot(game));
  }
  const actions=useRef(action);actions.current=action;
  function next(){
    if(game.missionStatus==='success'){
      advanceMission(game);lastStatus.current='';paused.current=true;clearInput();setOverlay('briefing');setHud(getSnapshot(game));return;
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
    const frame=t=>{
      const dt=last?Math.min(.12,(t-last)/1000):1/60;last=t;
      if(!paused.current){
        acc+=dt;let n=0;
        if(session){stickStep(dt);network.current?.input(inputKeys());acc=0;}
        else while(acc>=1/60&&n<8){stickStep(1/60);const events=stepGame(game,inputKeys(),1/60);for(const event of events)sound.play(event.type);acc-=1/60;n++}
        if(n===8)acc=0;
        if(game.missionStatus!==lastStatus.current){
          lastStatus.current=game.missionStatus;
          if(['success','failed','complete'].includes(game.missionStatus)){
            paused.current=true;clearInput();setOverlay('result');
          }
        }
      }
      sound.update(game,paused.current);
      if(!renderer.compatibility||!lastRender||t-lastRender>=32){renderer.render(game,dt,camera.current);lastRender=t;}
      ui+=dt;
      if(ui>.09){ui=0;const snapshot=getSnapshot(game);setHud(snapshot);setAudioState(sound.status());const labels=[];
        for(const e of game.entities||[]){if(!e.pos||e.hull<=0||e.dead)continue;const p=renderer.project(e.pos);if(p?.visible)labels.push({id:e.id,team:e.team,x:p.x,y:p.y,selected:e.id===game.targetId})}
        if(!session&&game.target&&!game.landmarks.some(l=>l.id===game.targetId)&&!game.entities.some(e=>e.id===game.targetId&&e.hull>0)){
          const p=renderer.project(game.target);if(p?.visible)labels.push({id:'landmark',team:'nav',x:p.x,y:p.y,selected:true});
        }
        for(const point of game.landmarks||[]){
          const p=renderer.project(point.pos);
          if(!p?.visible)continue;
          const primary=snapshot.survey?.name===point.name;
          labels.push({id:point.id,team:'nav',x:p.x,y:p.y,selected:point.id===game.targetId,primary,
            name:primary?'OBJECTIVE · '+point.name:point.name});
        }
        for(const pickup of game.powerups||[]){const p=renderer.project(pickup.pos);if(p?.visible)labels.push({id:pickup.id,team:'powerup',x:p.x,y:p.y,selected:false,name:'WEAPON OVERCHARGE'});}
        setMarks(labels);
        if(game.mode==='story'&&['success','complete'].includes(game.missionStatus)){
          const nextUnlocked=Math.min(MISSIONS.length-1,game.missionIndex+1);
          onSave({unlocked:nextUnlocked,completed:game.missionStatus==='complete'||save.completed,ship:game.shipId});
        }
      }
      raf=requestAnimationFrame(frame);
    };
    raf=requestAnimationFrame(frame);
    const clear=()=>clearInput();
    const down=e=>{
      if(['INPUT','SELECT','TEXTAREA'].includes(document.activeElement?.tagName))return;
      const k=e.key.toLowerCase();
      if(k==='escape'||k==='p'){e.preventDefault();if(['success','failed','complete'].includes(game.missionStatus))return;setPause(!paused.current);return}
      if(paused.current||e.repeat&& !keyMap.has(k))return;
      if(keyMap.has(k)){e.preventDefault();if(k===' '){cruise.current=false;setCruising(false)}keys.current.add(k)}
      if(!e.repeat){const map={t:'target',x:'scan',c:'dock',z:'camera'};if(map[k])actions.current(map[k])}
    };
    const up=e=>{if(e.key===' '&&!paused.current&&!['INPUT','SELECT','TEXTAREA'].includes(document.activeElement?.tagName))e.preventDefault();keys.current.delete(e.key.toLowerCase())};
    const visibility=()=>{if(document.hidden){clear();paused.current=true;sound.update(game,true);if(!['success','failed','complete'].includes(game.missionStatus))setOverlay('pause')}};
    document.addEventListener('visibilitychange',visibility);
    window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',clear);
    return ()=>{document.removeEventListener('visibilitychange',visibility);cancelAnimationFrame(raf);renderer.dispose();world.current=null;network.current?.dispose();network.current=null;sound.dispose();window.removeEventListener('pointerdown',unlock);window.removeEventListener('keydown',unlock);window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',clear);clear()};
  },[game]);
  const mission=MISSIONS[game.missionIndex]||MISSIONS[0],sector=SECTORS[game.sector]||SECTORS[0];
  function pointerDown(e){if(paused.current)return;audio.current?.unlock();drag.current={x:e.clientX,y:e.clientY,id:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId)}
  function pointerMove(e){if(!drag.current||drag.current.id!==e.pointerId||paused.current)return;const dx=e.clientX-drag.current.x,dy=e.clientY-drag.current.y;drag.current={x:e.clientX,y:e.clientY,id:e.pointerId};if(session)network.current?.aim(dx,dy);else aimMouse(game,dx,dy)}
  function pointerUp(){drag.current=null}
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
  const soundLabel=audioState==='running'?(mutedUI?'Sound off':'Sound on'):'Enable sound';
  return <main className={'nf-flight nf-clean'+(touch?' nf-has-touch':'')+(details?' nf-detailed':'')}>
    <canvas ref={canvas} className="nf-world" onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp} onLostPointerCapture={pointerUp} onContextMenu={e=>e.preventDefault()}/>
    <div className="nf-flight-shade"/>
    <header className="nf-flight-head"><div className="nf-flight-location"><small>HELION FLIGHT NETWORK · {session?'COOPERATIVE':(hud.difficulty||'medium').toUpperCase()}</small><strong>{sector.name}</strong></div><div className="nf-head-actions"><button aria-label={'Switch to '+(view==='chase'?'first person cockpit':'third person chase')+' view'} onClick={()=>action('camera')}>{view==='chase'?'TPP view':'FPP view'}</button><button aria-pressed={details} onClick={()=>setDetails(!details)}>{details?'Hide details':'Details'}</button><button onClick={()=>setPause(true)}>Pause</button></div></header>
    <div className="nf-mission-stack"><aside className="nf-objective"><span className="nf-panel-kicker">{game.mode==='story'?`CHAPTER ${game.missionIndex+1} / ${MISSIONS.length}`:'SECTOR OBJECTIVE'}</span><p>{hud.objective||game.objective||'Explore the sector'}</p>{hud.survey&&<div className="nf-survey">
      {hud.scanning ? <><span>Scanning {hud.survey.name} · stay nearby</span><progress aria-label="Scan progress" value={hud.scanProgress} max={1}/></> :
        <><span>{hud.survey.name} · {Math.ceil(hud.survey.distance)} units away</span>
        {hud.survey.inRange ? <button type="button" onClick={()=>action('scan')}>Scan {hud.survey.name} (X)</button> :
          <span>Approach within {hud.survey.range} units, then tap Scan or press X.</span>}</>}
    </div>}{details&&<><strong>{game.mode==='story'?mission.title:sector.name}</strong><small>{hud.message||game.message}</small></>}</aside>
    {game.mode==='story'&&!details&&<div className="nf-comms" aria-live="polite"><b>COMMS</b><span>{hud.message||game.message}</span></div>}</div>
    {details&&<aside className="nf-nav-guide"><span className="nf-panel-kicker">NAVIGATION · {sector.name.toUpperCase()}</span>{(LANDMARK_GUIDE[game.sector]||[]).map(point=><div key={point.name}><b>{point.name}</b><small>{point.role}</small></div>)}{!session&&<div><b>Overcharge cell</b><small>Fly through the cyan pickup to boost weapon damage for 30 seconds.</small></div>}</aside>}
    {(hud.weaponBoostSeconds||0)>0&&<div className="nf-weapon-boost" role="status">WEAPON OVERCHARGE <b>{Math.ceil(hud.weaponBoostSeconds)}s</b></div>}
    {((hud.heat??game.heat)>90||(hud.energy??game.energy)<8)&&<div className="nf-resource-warning" role="status">{(hud.heat??game.heat)>90?'Weapons cooling — release Fire':'Energy low — release Fire to recharge'}</div>}
    <div className="nf-reticle"><i/><b/></div>
    {marks.filter(m=>details||m.selected||m.primary||m.team==='powerup').slice(0,details?16:4).map(m=><div key={m.id} className={'nf-target '+(m.team==='enemy'?'hostile':m.team==='nav'?'nav':m.team==='powerup'?'powerup':'friendly')+(m.selected?' locked':'')+(m.primary?' mission-mark':'')} style={{left:(m.x+1)*50+'%',top:(1-m.y)*50+'%'}}><i/><small>{m.team==='nav'&&m.name?(m.selected?m.name+' · '+display(hud.targetDistance):m.name):m.selected?(m.id==='landmark'?(hud.targetName+' · '+display(hud.targetDistance)):'LOCKED'):m.name}</small></div>)}
    <div className="nf-flight-bottom"><div className="nf-meters"><Meter label="Shield" value={hud.shield??game.shield}/><Meter label="Hull" value={hud.hull??game.hull} tone="hull"/></div><div className="nf-speed"><b>{display(hud.speed??game.speed)}</b><small>SPEED</small></div>{details&&<div className="nf-meters nf-secondary-meters"><Meter label="Energy" value={hud.energy??game.energy} tone="energy"/><Meter label="Boost" value={hud.boost??game.boost} tone="energy"/></div>}</div>
    <div className="nf-left-controls"><button className="nf-fire" aria-label="Fire" {...holdProps('fire')} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();keys.current.add('fire')}}} onKeyUp={e=>{if(e.key==='Enter')keys.current.delete('fire')}} onBlur={()=>keys.current.delete('fire')}>Fire<small>HOLD · F</small></button>{touch&&<div className="nf-engine-controls"><button aria-pressed={cruising} className={cruising?'active':''} onClick={toggleCruise}>{cruising?'Cruise on':'Cruise'}</button><button {...holdProps('shift')}>Boost</button><button {...holdProps(' ')}>Brake</button></div>}</div>
    {touch&&<div className="nf-right-steering"><div className="nf-stick" role="group" aria-label="Drag to steer" onPointerDown={e=>steerStick(e,true)} onPointerMove={e=>steerStick(e)} onPointerUp={releaseStick} onPointerCancel={releaseStick} onLostPointerCapture={releaseStick}><span ref={stickKnob}/><small>STEER</small></div></div>}
    {notice&&<div className="nf-notice" role="status">{notice}</div>}
    {(overlay||error)&&<div className="nf-modal"><section><div className="nf-eyebrow">FLIGHT COMMAND</div>
      {error?<><h2>{session?'Connection interrupted':'Graphics unavailable'}</h2><p>{error}</p><button className="nf-launch" onClick={onMenu}>Return to hangar</button></>:
      overlay==='briefing'?<><h2>{mission.title}</h2><p>{mission.description}</p><p className="nf-dialogue">{mission.briefing}</p><div className="nf-cast" aria-label="People in this chapter">{mission.voices.map(id=><div className="nf-cast-member" key={id}><span style={{borderColor:STORY_CAST[id].color,color:STORY_CAST[id].color}}>{STORY_CAST[id].name.split(' ').map(w=>w[0]).slice(-2).join('')}</span><div><b>{STORY_CAST[id].name}</b><small>{STORY_CAST[id].role}</small></div></div>)}</div>{game.missionIndex===4&&<div className="nf-approach"><b>Choose your approach</b><button aria-pressed={(game.storyChoices['enemy-lines']||'jam')==='jam'} className={(game.storyChoices['enemy-lines']||'jam')==='jam'?'selected':''} onClick={()=>{if(setMissionApproach(game,'jam'))onSave({choices:game.storyChoices});setHud(getSnapshot(game))}}>Jam the relay <small>Quiet insertion. No wingmate.</small></button><button aria-pressed={game.storyChoices['enemy-lines']==='trust'} className={game.storyChoices['enemy-lines']==='trust'?'selected':''} onClick={()=>{if(setMissionApproach(game,'trust'))onSave({choices:game.storyChoices});setHud(getSnapshot(game))}}>Trust Kade <small>Kade joins your wing, but the Dominion sends another fighter. He returns for the siege.</small></button></div>}{game.missionIndex===5&&game.storyChoices['enemy-lines']==='trust'&&<p className="nf-consequence">Kade kept his word. He will fly with your squad in the siege.</p>}<button className="nf-launch" onClick={()=>{if(game.missionIndex===4&&!game.storyChoices['enemy-lines']&&setMissionApproach(game,'jam'))onSave({choices:game.storyChoices});setPause(false)}}>Begin mission</button><button className="nf-outline" onClick={onMenu}>Hangar</button></>:
      overlay==='help'?<><h2>Flight controls</h2><p>Drag across the flight view to steer. Hold F or the left Fire button to shoot. On a phone, steer with the right stick. Tap Cruise once to keep moving, then steer and fire with two thumbs. Boost includes forward thrust. Brake cancels Cruise.</p><div className="nf-control-table">{[['W / S','Forward / reverse'],['A / D','Strafe'],['R / V','Rise / descend'],['Q / E','Roll'],['Arrow keys','Pitch / yaw'],['Shift / Space','Boost / brake'],['F','Fire'],['T / X / C','Target / scan / dock'],['Z / P','FPP / TPP view · pause']].map(([k,v])=><div key={k}><b>{k}</b><span>{v}</span></div>)}</div><button className="nf-launch" onClick={()=>setPause(false)}>Resume flight</button></>:
      overlay==='result'?<><h2>{game.missionStatus==='failed'?'Mission failed':game.missionStatus==='complete'?'Campaign complete':'Mission complete'}</h2><p>{game.message}</p>{game.missionStatus!=='failed'&&<p className="nf-dialogue">{mission.outcome}</p>}<button className="nf-launch" onClick={next}>{game.missionStatus==='failed'?'Retry mission':game.missionStatus==='complete'?'Return to hangar':'Next chapter'}</button><button className="nf-outline" onClick={onMenu}>Hangar</button></>:
      <><h2>Flight paused</h2><p className="nf-settings-status">{compat?'Compatibility graphics':'3D graphics'} · {audioState==='running'?(mutedUI?'Audio muted':'Audio ready'):'Tap Enable sound to start audio'}</p><div className="nf-settings-actions"><button className="nf-outline" onClick={()=>action('camera')}>{view==='chase'?'Switch to FPP':'Switch to TPP'}</button><button className="nf-outline" onClick={()=>{audio.current?.unlock();if(audioState==='running')muted.current=!muted.current;audio.current?.mute(muted.current);setMutedUI(muted.current)}}>{soundLabel}</button><button className="nf-outline" onClick={()=>setTouch(!touch)}>{touch?'Hide touch controls':'Touch controls'}</button><button className="nf-outline" onClick={()=>setOverlay('help')}>Controls</button></div>{!session&&<div className="nf-settings-actions">{[['target','Target'],['scan','Scan'],['dock','Dock']].map(([id,label])=><button className="nf-outline" key={id} onClick={()=>{action(id);setPause(false)}}>{label}</button>)}</div>}<label className="nf-volume">Audio volume <output>{Math.round(volume*100)}%</output><input aria-label="Audio volume" type="range" min="0" max="1" step=".05" value={volume} onChange={e=>{const v=+e.target.value;setVolume(v);audio.current?.unlock();audio.current?.volume(v)}}/></label><label className="nf-volume">Music volume <output>{Math.round(musicLevel*100)}%</output><input aria-label="Music volume" type="range" min="0" max="1" step=".05" value={musicLevel} onChange={e=>{const v=+e.target.value;setMusicLevel(v);audio.current?.unlock();audio.current?.musicVolume?.(v)}}/></label><button className="nf-launch" onClick={()=>setPause(false)}>Resume flight</button>
      {game.mode==='free'&&<label className="nf-chapter">Travel to sector<select value={game.sector} onChange={e=>{selectSector(game,+e.target.value);setHud(getSnapshot(game))}}>{SECTORS.map((s,i)=><option key={i} value={i}>{s.name}</option>)}</select></label>}
      <button className="nf-outline" onClick={()=>{retryMission(game);lastStatus.current='';setPause(false)}}>Restart</button><button className="nf-outline" onClick={onMenu}>Return to hangar</button></>}
    </section></div>}
  </main>;
}
export default function NovaGame(){
  const [save,setSave]=useState(readSave),[game,setGame]=useState(null);
  useEffect(()=>{const title=document.title;document.title='Nova Frontier — The Helion War';return()=>{document.title=title}},[]);
  function saveProgress(patch){setSave(old=>{const next=mergeProgress(old,patch);if(old.unlocked===next.unlocked&&old.completed===next.completed&&old.ship===next.ship&&old.choices['enemy-lines']===next.choices['enemy-lines'])return old;persist(next);return next})}
  const [session,setSession]=useState(null);
  function launch(ship,mode,chapter,roomSession=null,difficulty='medium'){primeFlightAudio();const g=createGame(ship,mode==='multiplayer'?'free':mode,chapter,save.choices,difficulty);if(roomSession)g.powerups=[];setSession(roomSession);if(mode==='story')selectMission(g,chapter);saveProgress({ship});setGame(g)}
  return game?<Flight key={game.sessionId||'flight'} game={game} session={session} save={save} onSave={saveProgress} onMenu={()=>{if(session)leaveRoom(session);setSession(null);setGame(null)}}/>:<Menu save={save} onLaunch={launch} onExit={()=>{window.location.href='/'}}/>;
}
