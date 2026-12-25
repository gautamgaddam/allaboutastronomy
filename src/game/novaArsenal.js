import {Vector3} from 'three';
import {coverTime} from './novaTactics.js';

// [unlock chapter, damage multiplier, cycle multiplier, tracer]
export const guns={
  Pulse:[1,1,1,'#80eeff'], Rotary:[1,.38,.34,'#ffcc74'], Plasma:[1,1,1.12,'#8eafff'],
  Trident:[1,.56,1.45,'#fbd161'], Breaker:[2,.94,1.38,'#ff6747'],
  Autocannon:[2,1.45,1.35,'#ffe0aa'], Scatter:[3,.46,1.3,'#ff9966'],
  Arc:[4,.9,1.18,'#6dffff'], Flak:[5,.82,1.27,'#fbdd8c'],
  Laser:[6,.28,.26,'#9effea'], Railgun:[7,4,3.2,'#d4beff']
};
// [unlock chapter, rounds per salvo, damage per round, recycle seconds, speed]
export const racks={
  Seeker:[1,1,65,3,275], Salvo:[1,3,36,4.2,255], Pincer:[1,4,33,5,275], Helix:[2,6,25,5.6,270], Rockets:[2,5,28,3,385],
  Skylance:[1,3,43,5,310], Barrage:[3,8,20,6.8,255],
  Swarm:[3,6,22,6,245], EMP:[4,1,22,5,290], Cluster:[5,1,52,6,265], Torpedo:[6,1,175,8,165]
};
export const systems={Flares:[1],Barrier:[2],Overdrive:[3],Drones:[4],Jammer:[5],Squadron:[6],Strike:[8]};
export const equipment={gun:guns,rack:racks,system:systems};
export function equip(s,choice={},chapter=s.missionIndex+1){
  s.loadout={};
  for(const [slot,list] of Object.entries(equipment)){
    const id=choice?.[slot]??(slot==='rack'?'Salvo':undefined);
    s.loadout[slot]=Object.hasOwn(list,id)&&list[id][0]<=chapter?id:Object.keys(list)[0];
  }
}
export function resetArsenal(s){
  equip(s,s.loadout,Math.max(s.unlockedGear||0,s.missionIndex+1));
  s.arsenal={locks:[],reload:0,system:0,flaring:0,flash:0,ammo:6,charge:0,held:false,perfect:0,barrier:0,jammed:0};
}
const nose=new Vector3(),offset=new Vector3(),right=new Vector3();
const live=e=>e.team==='enemy'&&e.hull>0&&!e.dead;
function acquire(s,capacity){
  if(s.arsenal.jammed>0||!capacity)return [];
  nose.set(0,0,-1).applyQuaternion(s.q);
  const visible=[];
  const shieldLinked=s.entities.some(e=>e.role==='generator'&&live(e));
  for(const e of s.entities){
    if(!live(e)||(shieldLinked&&e.role==='boss'))continue;
    offset.copy(e.pos).sub(s.pos);
    const distance=offset.length();
    const dot=offset.dot(nose)/distance;
    // Keep existing tracks near the edge of the seeker cone to avoid rapid
    // lock switching during a turn. Always revoke through solid cover.
    const tracked=s.arsenal.locks.includes(e.id);
    if(!distance||distance>760||dot<(tracked ? .68 : .76))continue;
    if(coverTime(s,s.pos,e.pos)!==Infinity)continue;
    const manual=s.manualTarget&&s.targetId===e.id;
    const priority=manual?2:e.role==='torpedo' ? .4 : 0;
    visible.push({id:e.id,rank:priority+dot-distance/2700+(tracked ? .055 : 0)});
  }
  return visible.sort((a,b)=>b.rank-a.rank).slice(0,capacity).map(v=>v.id);
}

function rackLocks(s){
  const rack=s.loadout.rack;
  if(rack==='Rockets')return [];
  return acquire(s,rack==='Salvo'||rack==='Barrage'?3:rack==='Pincer'?2:1);
}

const up=new Vector3();
function launchRack(s,ops){
  const a=s.arsenal,rack=s.loadout.rack,[,count,damage,delay,speed]=racks[rack];
  if(a.reload||!a.ammo||s.docked)return;
  // Resample on release so a newly obscured target never spends a salvo.
  const targets=a.locks=rackLocks(s);
  if(!targets.length&&rack!=='Rockets'){a.flash=1;return;}
  nose.set(0,0,-1).applyQuaternion(s.q);
  right.set(1,0,0).applyQuaternion(s.q);
  up.set(0,1,0).applyQuaternion(s.q);
  let launched=0;
  for(let i=0;i<count;i++){
    const side=i%2?1:-1;
    const lane=side*(1+Math.floor(i/2)*.52);
    const spread=rack==='Rockets'?.024:.32;
    const dir=nose.clone().addScaledVector(right,lane*spread);
    if(rack==='Swarm'||rack==='Salvo')dir.addScaledVector(up,(i%3-1)*.24);
    if(rack==='Skylance')dir.copy(nose).addScaledVector(up,.75+.22*i).addScaledVector(right,(i-1)*.24);
    if(rack==='Barrage')dir.copy(nose).addScaledVector(right,side*.46).addScaledVector(up,(Math.floor(i/2)-1.5)*.32);
    if(rack==='Pincer')dir.copy(nose).addScaledVector(right,side*.74).addScaledVector(up,i<2?.23:-.23);
    const phase=i*2*Math.PI/count;
    if(rack==='Helix')dir.copy(nose).addScaledVector(right,.44*Math.cos(phase)).addScaledVector(up,.44*Math.sin(phase));
    dir.normalize();
    const shot=ops.startShot(s,s,dir,'player',1,right,side*3.4,'#ffb753');
    if(!shot)continue;
    launched++;
    Object.assign(shot,{kind:'missile',rack,damage,life:4,trail:[],
      seek:targets.length?targets[i%targets.length]:null});
    if(rack==='Helix')Object.assign(shot,{phase,launchRight:right.clone(),launchUp:up.clone()});
    shot.velocity.setLength(speed);
  }
  if(!launched){a.flash=1;return;}
  a.flash=0;
  a.reload=delay;
  a.ammo--;
  ops.emit(s,'launch',{count:launched,targets:targets.length});
}
function activate(s,ops){
  const a=s.arsenal,system=s.loadout.system;
  if(a.system)return;
  if(system==='Flares'||system==='Jammer'){
    if(system==='Flares')a.flaring=1.1;
    for(const shot of s.shots)if(shot.team==='enemy'&&shot.seek==='player'){
      shot.seek=null;
      // Pull the seeker toward a decoy first, then let it coast ballistically.
      if(system==='Flares'){
        right.set(1,0,0).applyQuaternion(s.q);
        const speed=shot.velocity.length();
        const side=shot.velocity.dot(right)<0?-1:1;
        shot.velocity.addScaledVector(right,side*speed*.35).setLength(speed);
      }
    }
    for(const e of s.entities)if(live(e)&&(system==='Jammer'||e.trackingId==='player')){
      e.lockTime=0;e.cooldown=Math.max(e.cooldown,system==='Jammer'?4:1.6);
    }
    for(let i=-3;i<=3;i++)ops.effect(s,s.pos.clone().add(new Vector3(i*3,Math.abs(i),6).applyQuaternion(s.q)),'muzzle','player',3,.55);
  }else if(system==='Barrier'){a.barrier=5;s.shield=Math.min(100,s.shield+32);}
  else if(system==='Overdrive'){s.rapidSeconds=Math.max(9,s.rapidSeconds);s.weaponBoostSeconds=Math.max(9,s.weaponBoostSeconds);}
  else if(system==='Strike'){
    const id=acquire(s,1)[0],target=s.entities.find(e=>e.id===id);
    if(!target){a.flash=1;return;}
    for(const e of s.entities)if(live(e)&&e.pos.distanceTo(target.pos)<115&&coverTime(s,target.pos,e.pos)===Infinity)
      ops.hurtEntity(s,e,145,e.pos,'player');
    ops.effect(s,target.pos,'explosion','player',6,1.2);
  }else{
    for(const side of [-1,1]){
      const drone=system==='Drones';
      ops.createEntity(s,drone?'wraith':'spectre','ally',s.pos.clone().add(new Vector3(24*side,8,14).applyQuaternion(s.q)).toArray(),'support',
        {side,expires:s.time+(drone?14:24),name:drone?'Sentinel drone':'Aurora reserve',maxHull:drone?35:120});
    }
  }
  a.system=system==='Flares'?8:system==='Strike'?36:26;
  ops.emit(s,'dash');
}
export function stepArsenal(s,keys,dt,ops){
  if(!s.arsenal)resetArsenal(s);
  const a=s.arsenal;
  for(const k of ['reload','system','flash','perfect','barrier','jammed'])a[k]=Math.max(0,a[k]-dt);
  a.flaring=Math.max(0,(a.flaring||0)-dt);
  if(!a.system&&s.loadout.system==='Flares'&&s.shots.some(b=>b.team==='enemy'&&b.seek==='player'))activate(s,ops);
  if(s.tick%6===1||a.jammed>0)a.locks=rackLocks(s);
  if(a.ammo<6){
    a.supply=(a.supply||0)+dt;
    if(a.supply>=12){a.ammo++;a.supply=0;}
  }
  const hold=keys.has('m');
  if(hold)a.charge=Math.min(1,a.charge+dt);
  if((a.held&&!hold)||a.launch){launchRack(s,ops);a.launch=false;}
  if(!hold)a.charge=0;
  a.held=hold;
  if(a.activate){activate(s,ops);a.activate=false;}
}
export function guideShot(s,b,dt){
  if(b.seek){
    const target=b.seek==='player'?s:s.entities.find(e=>e.id===b.seek&&e.hull>0&&!e.dead);
    if(!target)b.seek=null;
    else{
      const speed=b.velocity.length();
      offset.copy(target.pos).sub(b.pos);
      const time=offset.length()/speed;
      offset.addScaledVector(target.velocity,Math.min(.9,time)*.85).setLength(speed);
      const age=4-b.life;
      if(b.rack==='Helix'&&age<.6){
        const angle=b.phase+age*14;
        const arc=speed*.63*Math.min(1,time*4)*(1-age/.6);
        offset.addScaledVector(b.launchRight,Math.cos(angle)*arc).addScaledVector(b.launchUp,Math.sin(angle)*arc);
      }
      const response=target===s?2.3:b.rack==='Torpedo'?4:b.rack==='Helix'?19:
        b.rack==='Skylance'&&age<.19&&time>.32?2:b.rack==='Pincer'&&age<.16&&time>.36?3:10;
      b.velocity.lerp(offset,dt*response).setLength(speed);
    }
  }
  if(b.trail&&s.tick%4===0){
    if(b.trail.length>=12)b.trail.shift();
    b.trail.push(b.pos.clone());
  }
}
export function impact(s,b,hit,point,ops){
  const weapon=b.rack||b.gun;
  if(weapon==='EMP'){
    for(const e of s.entities)if(live(e)&&e.pos.distanceTo(point)<92&&coverTime(s,point,e.pos)===Infinity){
      e.cooldown=Math.max(e.cooldown,4);e.lockTime=0;
    }
  }
  if(weapon==='Cluster'){
    const nearby=s.entities.filter(e=>live(e)&&e!==hit&&e.pos.distanceTo(point)<145).slice(0,5);
    for(const e of nearby){
      if(s.shots.length>=200)break;
      const velocity=e.pos.clone().sub(point).setLength(330);
      s.shots.push({kind:'missile',rack:'Fragment',id:'shot-'+(++s.objectId),team:'player',
        pos:point.clone(),prev:point.clone(),ownerId:'player',seek:e.id,velocity,trail:[],color:'#ff964b',damage:34,life:.85,pierced:hit.id});
    }
  }
  if(['Arc','Flak'].includes(weapon)){
    let left=weapon==='Arc'?2:5;
    for(const e of s.entities){
      if(e===hit||!live(e)||e.pos.distanceTo(point)>(weapon==='Arc'?125:75)||coverTime(s,point,e.pos)<Infinity)continue;
      ops.hurtEntity(s,e,b.damage*.65,e.pos,'player');
      const fx={id:'link'+(++s.objectId),pos:e.pos.clone(),prev:point.clone(),color:b.color,team:'player',life:.14,kind:'link'};
      s.links.push(fx);
      if(!--left)break;
    }
  }
  if(b.kind==='missile'){
    ops.effect(s,point,'explosion',b.team,2.5,.55);
    ops.emit(s,'detonation',{team:b.team});
    if(b.ownerId==='player'&&hit.team==='enemy'&&s.focusEnabled&&!s.focus.impactLockout){
      // Count simulated ticks. A salvo and its cluster fragments share one beat.
      s.focus.impactTicks=31;
      s.focus.impactLockout=360;
    }
  }
}
