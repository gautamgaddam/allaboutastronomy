import {guns} from './novaArsenal.js';
// Story combat uses the same fixed simulation tick as normal flight.
// Only the wall time required for each tick changes during an approach.
import {Vector3} from 'three';

export const CELLS = {
  overcharge:{name:'Overcharge', color:'#70ffe0', seconds:30, effect:'Damage ×1.6'},
  splitter:{name:'Splitter', color:'#ffc266', seconds:25, effect:'Two extra bolts per volley'},
  rapid:{name:'Rapid fire', color:'#d2a2ff', seconds:20, effect:'Faster, cooler fire'}
};
const patterns = [
  {name:'Pulse', bolts:1, spread:0, damage:1, cooldown:1},
  {name:'Twin', bolts:2, spread:0, damage:.64, cooldown:1.18},
  {name:'Fan', bolts:3, spread:.085, damage:.64, cooldown:1.27}
];
export function cyclePattern(s) {
  if (s.mode!=='story'||s.missionStatus!=='active') return;
  s.pattern=(s.pattern+1)%patterns.length;
}
export function resetCombat(s) {
  s.pattern=0;
  s.rapidSeconds=0;
  s.splitterSeconds=0;
  s.weaponBoostSeconds=0;
  s.focus={ticks:0,side:0,lockout:0};
  s.powerups=[
    {id:'overcharge-a',kind:'overcharge',pos:new Vector3(22,8,-95)},
    {id:'overcharge-b',kind:'overcharge',pos:new Vector3(-76,18,-255)}
  ];
  if(s.mode==='story'){
    s.powerups.push(
      {id:'splitter-a',kind:'splitter',pos:new Vector3(-13,4,22)},
      {id:'rapid-a',kind:'rapid',pos:new Vector3(86,28,-210)}
    );
  }
}

export function dropCell(s,enemy){
  if(s.mode!=='story'||!['interceptor','bomber'].includes(enemy.role))return;
  if(s.powerups.length>=12)return;
  const kind=enemy.role==='bomber'?'splitter':s.missionKills%2?'rapid':'overcharge';
  s.powerups.push({id:'salvage-'+enemy.id,kind,pos:enemy.pos.clone()});
}

export function collectCells(s,dt,collect){
  s.weaponBoostSeconds=Math.max(0,s.weaponBoostSeconds-dt);
  s.splitterSeconds=Math.max(0,s.splitterSeconds-dt);
  s.rapidSeconds=Math.max(0,s.rapidSeconds-dt);
  for(let i=s.powerups.length-1;i>=0;i--){
    const pickup=s.powerups[i];
    if(s.pos.distanceToSquared(pickup.pos)>=28*28)continue;
    const cell=CELLS[pickup.kind];
    s.powerups.splice(i,1);
    if(pickup.kind==='splitter')s.splitterSeconds=cell.seconds;
    else if(pickup.kind==='rapid')s.rapidSeconds=cell.seconds;
    else s.weaponBoostSeconds=cell.seconds;
    collect(s,pickup,cell);
  }
}

// The launch plane follows the piloted ship. Camera lean never alters aim.
// Keep the assisted centre line even when aiming straight up or upside down.
const right=new Vector3(),bolt=new Vector3();
export function fireVolley(s,aim,launch){
  const pattern=patterns[s.pattern];
  const rapid=s.rapidSeconds>0;
  const gun=s.loadout?.gun||'Pulse', [,power,cycle,tint]=guns[gun];
  const count=gun==='Trident'?pattern.bolts+2:gun==='Scatter'?pattern.bolts+3:pattern.bolts;
  const burst=gun==='Rotary'||gun==='Laser';
  s.port=-(s.port||1);
  right.set(1,0,0).applyQuaternion(s.q);
  right.addScaledVector(aim,-right.dot(aim)).normalize();
  const color=s.splitterSeconds>0?CELLS.splitter.color:s.rapidSeconds>0?CELLS.rapid.color:null;
  for(let i=0;i<count;i++){
    const lane=i-(count-1)*.5;
    bolt.copy(aim).addScaledVector(right,lane*(gun==='Trident'?(pattern.spread||-.02):gun==='Scatter'?.042:pattern.spread)).normalize();
    const shot=launch(s,s,bolt,'player',pattern.damage*power,right,
      count===1&&gun!=='Pulse'?s.port*2.65:lane*4,color||tint);
    if(shot){
      shot.gun=gun;
      if(gun==='Laser')shot.life=shot.duration=720/shot.velocity.length();
      if(gun==='Railgun')shot.penetrations=1;
    }
  }
  if(s.splitterSeconds>0){
    for(const sign of [-1,1]){
      const spread=pattern.spread ? 2*pattern.spread : .045;
      bolt.copy(aim).addScaledVector(right,sign*spread).normalize();
      launch(s,s,bolt,'player',.48*power,right,sign*(count+1)*2,color);
    }
  }
  // One trigger pull, one resource charge and one audio cue.
  s.energy-=(rapid?3.2:4.8)*(burst?.35:1);
  s.heat=Math.min(100,s.heat+(rapid?1.4:2.1)*(burst?.42:1));
  s.cooldown=s.ship.fireRate*cycle*pattern.cooldown*(rapid ? .64 : 1);
}

const offset=new Vector3(),relative=new Vector3(),nose=new Vector3();
export function updateFocus(s){
  if(s.mode!=='story')return;
  const f=s.focus;
  if(f.impactLockout>0)f.impactLockout--;
  if(!s.focusEnabled){f.impactTicks=0;return;}
  if(f.impactTicks>0)f.impactTicks--;
  if(f.ticks>0)f.ticks--;
  if(f.lockout>0){f.lockout--;return;}
  nose.set(0,0,-1).applyQuaternion(s.q);
  let nearest=230;
  for(const enemy of s.entities){
    if(enemy.team!=='enemy'||enemy.dead||enemy.hull<=0||!['interceptor','bomber'].includes(enemy.role))continue;
    offset.copy(enemy.pos).sub(s.pos);
    const distance=offset.length();
    if(distance>=nearest||distance<1||offset.dot(nose)<distance*.2)continue;
    const closing=relative.copy(s.velocity).sub(enemy.velocity).dot(offset)/distance;
    if(closing<24)continue;
    nearest=distance;
    const side=offset.dot(right.set(1,0,0).applyQuaternion(s.q));
    f.side=side<0?-1:1;
    f.ticks=120;
    f.lockout=12*120;
  }
}

export function focusWeight(s){
  if(!s.focusEnabled||!s.focus?.ticks)return 0;
  const t=Math.min(1,(120-s.focus.ticks)/24,s.focus.ticks/36);
  return t*t*(3-2*t);
}
export function combatRate(s){
  const rate=1-.55*focusWeight(s);
  if(!s.focusEnabled||!s.focus?.impactTicks)return rate;
  const t=Math.min(1,s.focus.impactTicks/24);
  return Math.min(rate,1-.68*t*t*(3-2*t));
}
export const focusBank=s=>-(s.focus?.side||0)*focusWeight(s);

// Integrate elapsed wall time one step at a time. Sampling the rate just
// once per animation frame would give different durations at 30 and 120 Hz.
export function runFlightClock(s,elapsed,step,tick){
  s.flightBudget+=Math.min(.12,Math.max(0,Number.isFinite(elapsed)?elapsed:0));
  while(s.missionStatus==='active'){
    const cost=step/combatRate(s);
    if(s.flightBudget+1e-10<cost)break;
    s.flightBudget=Math.max(0,s.flightBudget-cost);
    tick(step);
  }
  if(s.missionStatus!=='active')s.flightBudget=0;
}
export function combatHUD(s){
  const pattern=patterns[s.pattern];
  return {
    pattern:pattern.name, bolts:pattern.bolts+(s.splitterSeconds>0?2:0),
    splitter:s.splitterSeconds, rapid:s.rapidSeconds,
    focus:focusWeight(s)>0?s.focus.side:0, rate:combatRate(s)
  };
}
