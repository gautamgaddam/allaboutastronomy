import {memo, useEffect, useState} from 'react';
import {LIVERIES, MODULES, PORTS, price, specimens, upgrade} from './novaAdventure.js';
import {SECTORS} from './novaSim.js';

const seconds=t=>t?t.toFixed(2)+' s':'—';
export function Bot(){
  return <svg aria-hidden="true" className="nv-bot" viewBox="0 0 24 20" shapeRendering="crispEdges">
    <path fill="#ffaf38" d="M11 1h2v5h-2zM0 9h24v6H0z"/>
    <path fill="#f9e5be" d="M5 4h14v2h2v10h-3v2H6v-2H3V6h2z"/>
    <path fill="#1b1524" d="M5 7h14v8H5z"/><path fill="#b7ff4c" d="M7 9h3v4H7zm7 0h3v4h-3z"/>
  </svg>;
}
export function Garage({pilot,save,close}){
  return <div className="nf-modal nv-garage" role="dialog" aria-modal="true" aria-label="Garage"><section>
    <div className="nf-eyebrow">FLEET WORKSHOP <strong>★ {pilot.stars}</strong></div>
    <h2>Paint & upgrades</h2>
    <p>Choose a finish for your fleet. Earn stars by racing, collecting crystals or clearing chapters.</p>
    <div className="nv-swatches">{LIVERIES.map((p,i)=>
      <button key={p.name} aria-pressed={pilot.paint===i} onClick={()=>save({...pilot,paint:i})}>
        <i style={{background:'linear-gradient(120deg,'+(p.body||'#efe0bf')+' 65%,'+(p.trim||'#e74f2c')+' 65%)'}}/>{p.name}
      </button>)}</div>
    {MODULES.map(m=>{
      const level=pilot[m.id],cost=price(level);
      return <div key={m.id} className="nv-module">
        <div><b>{m.name} · {level}/3</b><small>{m.bonus} per level</small></div>
        <button className="nf-outline" disabled={level>=3||pilot.stars<cost} onClick={()=>save(upgrade(pilot,m.id))}>{level>=3?'Max':('Upgrade ★ '+cost)}</button>
      </div>;
    })}
    <button className="nf-launch" onClick={close}>Back to hangar</button>
  </section></div>;
}

export function GalaxyMap({sector,universe,pilot,jump,close}){
  const [choice,select]=useState((sector+1)%PORTS.length);
  const [target,setTarget]=useState(universe);
  const gateway=target!==universe;
  const port=PORTS[choice];
  const samples=specimens(choice).filter(c=>pilot.samples&c.bit).length;
  return <>
    <h2>Galaxy map</h2>
    <div className="nf-settings-actions">{[1,2].map(u=>
      <button key={u} className="nf-outline" aria-pressed={target===u} onClick={()=>setTarget(u)}>Universe 0{u}{u===universe?' · Here':''}</button>
    )}</div>
    <div className="nv-chart">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M18 60L49 21L80 53Z" fill="none" stroke="#a89ad9" strokeWidth=".6" strokeDasharray="2 2"/>
      </svg>
      {SECTORS.map((s,i)=><button key={s.id} aria-pressed={choice===i} onClick={()=>select(i)}
        style={{'--tint':PORTS[i].color,left:[18,49,80][i]+'%',top:[60,21,53][i]+'%'}}>
        <i/>{s.name}{!gateway&&sector===i&&<small>YOU ARE HERE</small>}</button>)}
    </div>
    <div className="nv-map-detail"><b>{port.name} · {samples}/3 crystals</b><p>{target===2?'Twin moons · Peaceful surveys · Shared crystals':SECTORS[choice].description}</p></div>
    <button className="nf-launch" onClick={()=>jump(choice,target)}>{gateway?'Cross gateway to '+SECTORS[choice].name:sector===choice?'Return to sector entry':'Jump to '+SECTORS[choice].name}</button>
    <button className="nf-outline" onClick={close}>Resume flight</button>
  </>;
}

export function Transit({trip}){
  return <div className="nv-descent" role="status">
    <strong>{trip.kind==='landing'?'Landing':'Taking off'}
      <progress max="1" value={trip.progress}/></strong>
  </div>;
}

// Terrain is static while the rover moves. The three sites have different
// shorelines, mineral seams and outposts. The rocky tracks are traversable.
const GroundArt = memo(function GroundArt({sector}) {
  const tones=[
    ['#14565b','#228477','#a9ce87','#ecbf75'],
    ['#3a4679','#5368a4','#abc5ed','#dff9ff'],
    ['#542339','#9e3c31','#fe772a','#ffcc68']
  ][sector];
  return <svg viewBox="0 0 400 230" preserveAspectRatio="none" aria-hidden="true">
    <rect width="400" height="230" fill="var(--ground)"/>
    <path d="M0 0H400V22L310 4L207 35L166 24L77 33L0 79ZM0 180L109 150L198 196L320 176L400 204V230H0Z" fill={tones[0]} opacity=".32"/>
    <path d="M0 0H44L25 34L33 57L19 104L41 113L19 153L0 162ZM400 230H236L264 206L302 213L372 184L385 121L400 99Z" fill={tones[1]} stroke={tones[2]} strokeWidth="3"/>
    <path d="M400 230H263L320 220L385 196L400 135ZM0 0H28L13 33L18 56L0 103Z" fill={tones[0]}/>
    {sector===0?<g fill="#56dbb6">
      {Array.from({length:12},(_,i)=><path key={i} d={'M'+(i%3*8)+' '+(7+i*6)+'h8v1h-8z'}/>)}
      </g>:<g fill="none" strokeLinejoin="bevel">
      <path d="M85 -5L134 62L124 102L170 140L96 232M126 99L81 137L44 130M314 -4L313 46L272 72L296 120L277 149L354 204M277 149L309 134L346 148" stroke={tones[0]} strokeWidth="6"/>
      <path d="M85 -5L134 62L124 102L170 140L96 232M126 99L81 137L44 130M314 -4L313 46L272 72L296 120L277 149L354 204M277 149L309 134L346 148" stroke={tones[2]} strokeWidth="2"/>
    </g>}
    {Array.from({length:6},(_,i)=><g key={i} transform={'translate('+([58,245,330,195,79,353][i])+' '+([130,23,196,93,13,50][i])+')'}>
      <ellipse rx="20" ry="8" fill={tones[0]} stroke={tones[1]} strokeWidth="3"/>
      <path d="M-17 0L-12-4L0-6L14-3L17 1L3-2Z" fill={tones[2]} opacity=".55"/>
    </g>)}
    {Array.from({length:82},(_,i)=><g key={i} transform={'translate('+((i*97+21)%400)+' '+((i*i*9+25)%231)+') scale('+(.3+(i%7)*.13)+')'}>
      <path d="M0 0h8l5 3H1z" fill="#0b123a55"/>
      <path d="M0 0l4-4h3l2 4" fill={tones[0]}/><path d="M0 0l4-4h2L4 0" fill={tones[2]}/>
    </g>)}
    <g transform="translate(200 167)">
      <path d="M-30-10L-15-18H15L30-10V10L15 18H-15L-30 10Z" fill="#25213a" stroke="#d77e45" strokeWidth="3"/>
      <ellipse rx="22" ry="12" stroke="#ffda74" fill="#51445e" strokeDasharray="5 3" strokeWidth="2"/>
      <path d="M-12 0H12M0 -8V8" stroke="#ffd589" strokeWidth="3"/>
      <path d="M32 -5H54V10H32ZM60-5H78V10H60Z" fill="#112442" stroke="#c7956e" strokeWidth="2"/>
      <path d="M43 -5V10M32 2H54M69-5V10M60 2H78" stroke="#617491"/>
      <path d="M-44 2h-10v-17h10zM-49-15V-31" stroke="#ece3c7" strokeWidth="2" fill="#211d33"/>
      <path d="M-50-31h3v4h-3zM-53-12h8v3h-8z" fill="#ff9538"/>
    </g>
  </svg>;
});

export function Surface({game,hud,takeoff,pause}){
  const {sector}=game,port=PORTS[sector],samples=specimens(sector);
  const remaining=samples.filter(c=>!(hud.samples&c.bit));
  function go(x,y){
    if(game.surface)game.surface.goal={x,y};
  }
  function drive(e){
    const r=e.currentTarget.getBoundingClientRect();
    go(Math.max(3,Math.min(97,100*(e.clientX-r.left)/r.width)),Math.max(7,Math.min(92,100*(e.clientY-r.top)/r.height)));
  }
  return <section className="nv-surface" style={{'--tint':port.color,'--sky':port.sky,'--ground':port.ground}}>
    <div className="nv-surface-head">
      <div><small>LANDED · {SECTORS[sector].name}</small><h2>{port.name}</h2></div>
      <b>★ {hud.stars}</b>
    </div>
    <div className="nv-ground" onPointerDown={drive}>
      <GroundArt sector={sector}/>
      {remaining.map((c,i)=><button className="nv-crystal" key={c.bit} aria-label={'Collect '+port.sample+' '+(i+1)}
        style={{left:c.x+'%',top:c.y+'%'}} onPointerDown={e=>e.stopPropagation()} onClick={()=>go(c.x,c.y)}>♦</button>)}
      <svg className="nv-rover" style={{left:hud.surface.x+'%',top:hud.surface.y+'%'}} viewBox="0 0 36 25" aria-label="Rover">
        <path d="M7 6h2V0H7zM1 14h34v9H1z" fill="#20172e"/>
        <path fill="#ffaf27" d="M3 10h5V5h17v5h7v7H3z"/><path fill="#79edff" d="M13 7h10v5H13z"/>
        <path fill="#ffedbc" d="M4 19h4v4H4zm11 0h4v4h-4zm11 0h4v4h-4zM6 0h4v3H6z"/>
      </svg>
    </div>
    <div className="nv-surface-footer"><p>{remaining.length?'Tap a crystal or drive with arrows · '+(3-remaining.length)+'/3':'All crystals collected!'}</p>
      <button className="nf-outline" onClick={pause}>Pause</button><button className="nf-launch" onClick={takeoff}>Take off</button></div>
  </section>;
}

export function RaceResult({game,restart,hangar}){
  const r=game.race;
  return <>
    <h2>{r.place===1?'You won!':'Finish · '+r.place+' of 4'}</h2>
    <p>{PORTS[game.sector].course} · {seconds(r.elapsed)} · +{r.reward} ★</p>
    <div className="nv-score">{[...r.racers,{name:'You',finished:r.elapsed}].sort((a,b)=>(a.finished||Infinity)-(b.finished||Infinity))
      .map((r,i)=><div key={r.name}><b>{r.finished?(i+1)+'. ':''}{r.name}</b> {r.finished?seconds(r.finished):'On course'}</div>)}</div>
    <p>{r.record?'New personal best!':'Best time · '+seconds(game.pilot.best[game.sector])}</p>
    <button className="nf-launch" onClick={restart}>Race again</button>
    <button className="nf-outline" onClick={hangar}>Return to hangar</button>
  </>;
}

export function JuniorGuide({hud,muted,mode}){
  const line=hud.surface?'Tap the crystals to collect stars.':hud.race?'Fly through the green rings. I will help you steer.':
    mode==='free'?'Select a destination on the galaxy map.':hud.objective?.split(' · ')[0];
  useEffect(()=>{
    const voice=window.speechSynthesis;
    if(mode==='free'||muted||!line||!voice||!window.SpeechSynthesisUtterance)return;
    const speaker=voice.getVoices().find(v=>v.localService&&v.lang.startsWith('en'));
    if(!speaker)return;
    const cue=new SpeechSynthesisUtterance(line);
    cue.voice=speaker;cue.rate=.94;
    const id=setTimeout(()=>voice.speak(cue),350);
    return ()=>{clearTimeout(id);if(voice.speaking||voice.pending)voice.cancel()};
  },[line,muted,mode]);
  return <div className="nv-tip"><Bot/><span>{line}</span></div>;
}
