import React,{useEffect,useRef,useState} from 'react';
import {STORY_CAST,MISSIONS,SECTORS} from './novaSim.js';
import './story.css';

const cast={...STORY_CAST,nia:{name:'Nia Sol',role:'Shuttle pilot'}};
const crew=['vale','lin','tal','iona','sera','kade','veyr','nia'];
const viewedKey='nova-frontier-scenes-v1';
function viewed(){
  try{
    const ids=JSON.parse(localStorage.getItem(viewedKey));
    return Array.isArray(ids)?ids.filter(id=>MISSIONS.some(m=>m.id===id)):[];
  }catch{return []}
}
export function firstOverlay(index,checkpoint){
  const id=MISSIONS[index].id;
  return (id==='lost-signals'&&checkpoint)||viewed().includes(id)?'briefing':'scene';
}
export function Portrait({id}){
  const i=crew.indexOf(id);
  return <span className="ns-portrait" aria-hidden="true" style={{backgroundPosition:(i%4)*100/3+'% '+(i<4?0:100)+'%'}}/>;
}

function script(index,c){
  const wing=c['first-flight']==='wing',rescue=c['lost-signals']==='rescue';
  return [
    [['lin','East saddle to Aurora. The children are in the tunnels. Did anyone hear the siren?'],
     ['iona','The masts went dark together. Someone cut the network.'],
     ['vale','Two scouts are broadcasting the shelter coordinates. Cut them off, pilot. Then wake the ridge.']],
    [wing?['lin','That battery you brought me? It got me here. Tal, I have your left wing.']:
      ['tal',c['first-flight']==='shield'?'Lin sent her last cell to the convoy. We’re carrying an extra layer of shields.':'We have everyone from the ridge. One ship is still missing.'],
     ['tal','I promised Haven we’d wait. They’ve got eighty people aboard and one working engine.'],
     ['vale','Then we go back for them. Bring both transports home.']],
    [['iona','A child on Haven picked up a voice on her receiver. Listen.'],
     ['sera','…Quill to any civilian vessel. We are drifting. Our beacon is…'],
     ['iona','Vesper is full of listening posts. Keep the engines quiet and we might learn who else heard her.']],
    [['sera','Our recorder survived the breakup. Two ships are using the same distress frequency.'],
     ['nia','My passengers can see your lights. We can’t hold pressure much longer.'],
     ['sera','That second signal is moving away. Scan the wreck. We have time to follow one of them.']],
    [['kade','I installed the relay. I know the code that opens it. I also know what they’ll do if they see my ship.'],
     ['sera',c.shadows==='ghost'?'We slipped past every receiver. I can hide our first transmission.':'Once we start transmitting, the fleet can trace us.'],
     ['vale','Get those coordinates to the Leviathan. Decide whether to jam the relay or let Kade fly cover.']],
    [rescue?['nia','You pulled us out of that wreck. Today my crew flies for you.']:['sera',c['lost-signals']==='pursuit'?'The courier’s flight plan gave us their first attack vector.':'Bombers are closing on the carrier.'],
     ['iona','The Leviathan can clear a path to the gate. Every shot drains an entire battery.'],
     ['vale',c['enemy-lines']==='trust'?'Kade has the flank. You take the torpedoes.':'Keep the bombers off our hull. I need three clean shots.']],
    [['veyr','You’ve brought a refugee fleet to a locked door. Tell them what it will cost to open it.'],
     ['sera','Two generators feed his shield. The instant both go down, the reactor is exposed.'],
     ['vale','Make the opening. Tal will take the convoy through.']],
    [['tal','We lost the lights in the passenger hold. They’re singing back there so the little ones know they’re not alone.'],
     wing?['lin','I see the gate. Same formation as the islands, Tal. Stay on me.']:['sera','The aperture is collapsing. We can still make one crossing.'],
     ['vale','Get Tal through. Then choose who gets the coordinates. I’ll stand by your call.']]
  ][index];
}

export function StoryScene({index,choices,finish,pauseRef}){
  const [shot,setShot]=useState(0),[stopped,setStopped]=useState(false);
  const skip=useRef(null),timing=useRef({shot:0,remaining:6500});
  useEffect(()=>{pauseRef.current=stopped},[pauseRef,stopped]);
  const lines=script(index,choices),[id,line]=lines[shot],mission=MISSIONS[index];
  function end(){
    try{localStorage.setItem(viewedKey,JSON.stringify([...new Set([...viewed(),mission.id])]))}catch{}
    finish();
  }
  const advance=()=>shot===lines.length-1?end():setShot(shot+1);
  const next=useRef(advance);
  next.current=advance;
  useEffect(()=>{
    skip.current?.focus();
    const onHide=()=>{if(document.hidden)setStopped(true)};
    document.addEventListener('visibilitychange',onHide);
    return ()=>document.removeEventListener('visibilitychange',onHide);
  },[]);
  useEffect(()=>{
    if(stopped)return;
    if(timing.current.shot!==shot)timing.current={shot,remaining:6500};
    const timer=timing.current,start=performance.now();
    const id=setTimeout(()=>next.current(),timer.remaining);
    return ()=>{
      clearTimeout(id);
      timer.remaining=Math.max(0,timer.remaining-(performance.now()-start));
    };
  },[shot,stopped]);
  const x=index%2,y=Math.floor(index%4/2);
  return <div className="ns-scene" role="dialog" aria-modal="true" aria-label="Chapter introduction" onKeyDown={e=>{if(e.key==='Escape')end()}}>
    <div className={'ns-art ns-act'+(index<4?1:2)} style={{backgroundPosition:x*100+'% '+y*100+'%'}}/>
    <header><div><b>0{mission.chapter}　/　{SECTORS[mission.sector].name}</b><h2>{mission.title}</h2></div>
      <button ref={skip} onClick={end}>Skip scene</button></header>
    <div className="ns-script" aria-live="polite" key={shot}>
      <Portrait id={id}/>
      <div><b>{cast[id].name}</b><small>{cast[id].role}</small><p>{line}</p></div>
    </div>
    <footer><div aria-hidden="true">{lines.map((_,i)=><i key={i} className={i<=shot?'lit':''}/>)}</div>
      <button onClick={()=>setStopped(!stopped)}>{stopped?'Play scene':'Pause scene'}</button>
      <button onClick={advance}>Continue →</button></footer>
  </div>;
}

export function Threat({combat}){
  const t=combat.threat;
  if(!t&&!combat.broken&&!combat.covered)return null;
  const warning=t?.role==='torpedo'?'Intercept torpedo':t?.escort?'Ally targeted':t?.role==='bomber'?'Bomber lining up':'Incoming lock';
  return <div className={'ns-warning '+(t?'danger':'')} role="status">
    {t?<>{t.side<0?'◀ ':''}{warning}{t.side>0?' ▶':''}</>:combat.broken?'Lock broken · Counterattack':'Cover blocking fire'}
  </div>;
}
