import React,{useState} from 'react';
import {equipment,equip} from './novaArsenal.js';

import {modules} from './novaSalvage.js';
const labels={gun:'Primary',rack:'Missiles',system:'Support'};
const tips={
  Trident:'Converging bolts · focus at 200 units',Breaker:'2.4× damage to exposed hull',
  Skylance:'Three diving missiles · one target',Barrage:'Eight missiles · up to three targets',
  Pulse:'Accurate single bolts',Rotary:'Rapid alternating tracers',Plasma:'Burn through shields',
  Autocannon:'Heavy alternating rounds',Scatter:'Close-range spread',Arc:'Chains to two nearby ships',
  Flak:'Area bursts',Laser:'Sustained rapid fire',Railgun:'Heavy piercing shots',
  Pincer:'Four flanking missiles · two targets',Helix:'Six spiraling missiles · one target',Seeker:'One tracking missile',Salvo:'Tracks up to three ships',Rockets:'Five unguided rockets',
  Swarm:'Six seekers on one target',EMP:'Disrupt enemy guns',Cluster:'Fragmentation burst',Torpedo:'Heavy guided payload',
  Flares:'Auto-deflect missiles',Barrier:'Five seconds of protection',Overdrive:'Faster, stronger fire',
  Drones:'Deploy two sentinels',Jammer:'Interrupt enemy locks',Squadron:'Call two reserve fighters',Strike:'Bombard the marked area'
};
const key='voidroit-loadout-v1';
export function loadEquipment(game,chapter){
  game.unlockedGear=chapter;
  game.moduleId='Reforge';
  try{const id=localStorage.getItem('voidroit-module');if(Object.hasOwn(modules,id))game.moduleId=id}catch{}
  try{equip(game,JSON.parse(localStorage.getItem(key)),chapter)}catch{equip(game,{},chapter)}
}
export function Unlocks({game}){
  const next=game.missionIndex+2;
  const items=Object.values(equipment).flatMap(list=>Object.keys(list).filter(id=>list[id][0]===next));
  return items.length&&game.chapterStars>0?<p className="nf-consequence">Available next briefing · {items.join(' / ')}</p>:null;
}
export function Armory({game}){
  const [kit,setKit]=useState(game.loadout);
  const [mod,setMod]=useState(game.moduleId||'Reforge');
  const level=Math.max(game.unlockedGear||1,game.missionIndex+1);
  function change(slot,value){
    equip(game,{...kit,[slot]:value},level);
    setKit(game.loadout);
    try{localStorage.setItem(key,JSON.stringify(game.loadout))}catch{}
  }
  return <div className="va-kit">
    {Object.entries(equipment).map(([slot,list])=><label key={slot}>{labels[slot]}
      <select aria-label={labels[slot]} value={kit[slot]} onChange={e=>change(slot,e.target.value)}>
        {Object.entries(list).map(([id,[unlock]])=><option key={id} value={id} disabled={level<unlock}>{id}{level<unlock?' · Ch '+unlock:''}</option>)}
      </select>
      <small>{tips[kit[slot]]}</small>
    </label>)}
    <label>Every 3 kills
      <select aria-label="Salvage module" value={mod} onChange={e=>{
        game.moduleId=e.target.value;setMod(game.moduleId);
        try{localStorage.setItem('voidroit-module',game.moduleId)}catch{}
      }}>{Object.keys(modules).map(id=><option key={id}>{id}</option>)}</select>
      <small>{modules[mod]} + one missile reload</small>
    </label>
  </div>;
}
export function RackSelector({game,refresh}){
  const level=Math.max(game.unlockedGear||1,game.missionIndex+1);
  return <label className="vx-rack">Missile pattern
    <select aria-label="Missile pattern" value={game.loadout.rack} onChange={e=>{
      equip(game,{...game.loadout,rack:e.target.value},level);
      game.arsenal.locks=[];
      try{localStorage.setItem(key,JSON.stringify(game.loadout))}catch{}
      refresh();
    }}>
      {Object.entries(equipment.rack).filter(([,v])=>v[0]<=level).map(([id])=><option key={id}>{id}</option>)}
    </select>
    <small>{tips[game.loadout.rack]}</small>
  </label>
}
export function MissileButton({game,hold,mobile=false}){
  const a=game.arsenal, {rack}=game.loadout;
  const locked=a.locks.length>0&&!a.jammed;
  const status=a.reload?Math.ceil(a.reload)+'s':!a.ammo?'Reloading':rack==='Rockets'?'Ready':a.jammed?'Jammed':
    locked?'Lock ×'+a.locks.length:'Aim';
  return <button {...hold} className={mobile?'vm-missile':undefined} data-locked={locked&&a.ammo>0&&!a.reload}
    aria-label="Launch missiles" title="Tap to fire at tracked enemies"
    onClick={e=>{if(!e.detail&&!a.held)a.launch=true}}>
    {rack} <span>{a.ammo}</span><small>{status}{!mobile&&<> <kbd>M</kbd></>}</small>
  </button>;
}

export function Payload({game,hold}){
  const a=game.arsenal, {system}=game.loadout;
  return <div className="va-payload">
    <MissileButton game={game} hold={hold}/>
    <button aria-label={'Deploy '+system} onClick={()=>{a.activate=true}}>{system}
      <small>{a.system?Math.ceil(a.system)+'s':'Ready'} <kbd>U</kbd></small>
    </button>
  </div>;
}
export function FleetStatus({game}){
  const a=game.arsenal, command=game.entities.find(e=>e.command&&e.hull>0&&!e.dead);
  const incoming=game.shots.some(b=>b.seek==='player');
  const warning=a.flaring?'Flares deployed':incoming?'Missile incoming':a.flash?'Aim at a visible hostile':a.perfect?'Perfect dodge · +12 boost':a.barrier?'Barrier active':a.jammed?'Jammed · destroy jammer':a.windup>0?'Charging railgun':'';
  return <>
    {command&&<div className="va-command">{command.name} · {['','Shield','Barrage','Overload'][command.phase]}
      <progress max={command.maxShield+command.maxHull} value={command.hull+command.shield}/></div>}
    {warning&&<div className="va-warning" data-danger={incoming}>{warning}</div>}
  </>;
}
