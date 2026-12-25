import {equip} from './novaArsenal.js';
import {wreckHeight} from './novaYard.js';
import {Quaternion,Vector3} from 'three';

// Save once per encounter boundary. Rebuild static geometry, upgrades and
// inputs from the current campaign instead of rolling back pilot progress.
const transient=new Set(['plates','bodies','pilot','ship','difficultyRules','storyChoices','autoGuns','focusEnabled','_events','effects','flightBudget','_acc','unlockedGear','links']);
export const recoveryKey=s=>'voidroit-stage-v1-'+s.missionIndex;
export const stage=s=>[s.missionIndex,s.leg,s.linOutcome,s.bossPhase,s.recharging,s.gatePolicy,
  s.signals?.phase,s.signals?.leg].join('/');
const signature=s=>JSON.stringify([s.missionIndex,s.shipId,s.difficulty,s.junior,
  s.pilot.engine,s.pilot.guns,s.pilot.shield,Object.entries(s.storyChoices).sort()]);

export function packStage(s){
  const seen=new Map();
  // Preserve references between the guide, the signal ship, targets and ordnance.
  function encode(v){
    if(!v||typeof v!=='object')return v;
    if(seen.has(v))return {ref:seen.get(v)};
    seen.set(v,seen.size);
    if(v.isVector3)return {vector:v.toArray()};
    if(v.isQuaternion)return {rotation:v.toArray()};
    if(v instanceof Set)return {items:[...v]};
    if(Array.isArray(v))return v.map(encode);
    return Object.fromEntries(Object.entries(v).filter(([k])=>v!==s||!transient.has(k)).map(([k,x])=>[k,encode(x)]));
  }
  return JSON.stringify([signature(s),encode(s)]);
}

export function readStage(s,raw){
  try{
    if(!raw||raw.length>300000)return null;
    const [key,data]=JSON.parse(raw);
    if(key!==signature(s))return null;
    const seen=[];
    function decode(v){
      if(typeof v==='number'&&!Number.isFinite(v))throw Error();
      if(!v||typeof v!=='object')return v;
      if(Object.hasOwn(v,'ref')){
        if(!Number.isInteger(v.ref)||!seen[v.ref])throw Error();
        return seen[v.ref];
      }
      const out=v.vector?new Vector3().fromArray(v.vector):v.rotation?new Quaternion().fromArray(v.rotation):
        v.items?new Set(v.items):Array.isArray(v)?[]:{};
      seen.push(out);
      if(!v.vector&&!v.rotation&&!v.items)for(const [k,x] of Object.entries(v)){
        if(k==='__proto__'||k==='constructor'||k==='prototype')throw Error();
        out[k]=decode(x);
      }
      return out;
    }
    const state=decode(data);
    if(state.mode!=='story'||state.missionStatus!=='active'||state.missionIndex!==s.missionIndex||
      state.shipId!==s.shipId||state.sector!==s.sector||state.difficulty!==s.difficulty||
      !(state.hull>0&&state.hull<=100)||!state.pos?.isVector3||!state.velocity?.isVector3||
      !(Math.abs(state.q.length()-1)<.001)||!state.dash.axis.isVector3||!state.scanned.has||
      !state.entities.every(e=>e.pos.isVector3&&e.q.isQuaternion&&e.velocity.isVector3)||
      !Array.isArray(state.shots)||!Array.isArray(state.powerups)||!state.focus||
      [...transient].some(k=>Object.hasOwn(state,k)))return null;
    return state;
  }catch{return null}
}
export function resumeStage(s,state){
  Object.assign(s,state,{flightBudget:0,_acc:0,_events:[],effects:[]});
  equip(s,s.loadout,Math.max(s.unlockedGear||0,s.missionIndex+1));
  s.links=[];
  Object.assign(s.arsenal,{held:false,launch:false,activate:false,charge:0,windup:0});
  const wreck=s.plates.find(p=>p.finish==='wreck');
  if(wreck)wreck.pos.y=wreckHeight(s.leg===7?s.legTime:0);
  s.aimOffset.set(0,0,0);s.dash.request=0;
}
