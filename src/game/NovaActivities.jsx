
import {LIVERIES, MODULES, price, refund, upgrade} from './novaAdventure.js';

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
    <p>Choose a finish for your fleet. Earn three points on each first chapter clear. Reassign them freely.</p>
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
    <button className="nf-outline" onClick={()=>save(refund(pilot))}>Refund all upgrades</button>
    <button className="nf-launch" onClick={close}>Back to hangar</button>
  </section></div>;
}

export function JuniorGuide({hud}){
  const line=hud.objective?.split(" · ")[0];

  return <div className="nv-tip"><Bot/><span>{line}</span></div>;
}
