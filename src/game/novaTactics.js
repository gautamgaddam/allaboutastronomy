import {hostileShotSpeed} from './novaBallistics.js';
import {slabHit} from './novaYard.js';
import {Vector3} from 'three';
import {islandSurfaceAt,ridgeHeight} from './novaTerrain.js';

// Local flight units. Both renderers consume these same shells.
export const APERTURE=48;
export const gateway=[0,20,-900];
// Near-lane structures use the same tapered colliders as the ridgeline sites.
export function tacticalSites(sector){
  if(!sector)return [
    [-170,53,-141,64],[178,103,-81,71],
    [-251,48,-693,77],[264,-29,-580,78],
    [-242,-38,-1180,71],[206,86,-1530,79]
  ].map(([x,top,z,radius])=>{
    const base=-4380+Math.sqrt(4100**2-x*x-z*z);
    return {x,base,z,height:top-base,radius};
  });
  return [
    [-146,34,-117,41],[152,109,-45,34],
    [-252,118,-628,52],[279,15,-556,60],
    [-370,39,-1326,68],[370,145,-1254,69],
    [-345,89,-2586,54],[345,181,-2514,48]
  ].map(([x,top,z,radius])=>{
    const base=ridgeHeight(sector,x,z)-50;
    return {x,base,z,height:top-base,radius};
  });
}
export function stackWidth(t){
  const u=Math.max(0,Math.min(1,(t-.71)/.29));
  return (1-.28*t)*(1-u*u*.94);
}
export function gateRim(){
  const bodies=[];
  const add=(x,y,z,radius,kind)=>bodies.push({pos:new Vector3(x,y,z),radius,kind});
  for(let i=0;i<40;i++){
    const a=i*Math.PI/20;
    add(gateway[0]+57*Math.cos(a),gateway[1]+57*Math.sin(a),gateway[2],9,'rim');
  }
  return bodies;
}
export function crossedGateway(from,to,gate,radius){
  const a=from.z-gate.z, b=to.z-gate.z;
  if(a<=0||b>0)return false;
  const t=a/(a-b);
  return Math.hypot(from.x+(to.x-from.x)*t-gate.x,from.y+(to.y-from.y)*t-gate.y)<=APERTURE-radius;
}

export function segmentSphereT(a,b,p,r){
  const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,px=a.x-p.x,py=a.y-p.y,pz=a.z-p.z;
  const qa=dx*dx+dy*dy+dz*dz,qc=px*px+py*py+pz*pz-r*r;
  if(qc<=0)return 0;
  if(qa<1e-10)return Infinity;
  const qb=2*(px*dx+py*dy+pz*dz),disc=qb*qb-4*qa*qc;
  if(disc<0)return Infinity;
  const t=(-qb-Math.sqrt(disc))/(2*qa);
  return t>=0&&t<=1?t:Infinity;
}

// The same obstruction query gates targeting, enemy fire and swept ordnance.
export function coverTime(s,a,b){
  let first=Infinity;
  for(const p of s.plates||[])first=Math.min(first,slabHit(p,a,b,0));
  for(const c of s.bodies){
    if(Math.min(a.x,b.x)>c.pos.x+c.radius||Math.max(a.x,b.x)<c.pos.x-c.radius)continue;
    first=Math.min(first,segmentSphereT(a,b,c.pos,c.radius));
  }
  const count=Math.max(1,Math.ceil(a.distanceTo(b)/8));
  for(let i=1;i<=count&&i/count<first;i++){
    const t=i/count,x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t;
    const ground=s.sector?ridgeHeight(s.sector,x,z):islandSurfaceAt(x,z)?.y;
    if(a.y+(b.y-a.y)*t<=ground)return t;
  }
  return first;
}

const axis=new Vector3(), aim=new Vector3();
export function queueDash(s,side){
  if(s.mode!=='story'||s.docked||s.missionStatus!=='active'||s.dash.cooldown||s.boost<25||s.boostCooling||Math.abs(side)!==1)return false;
  s.dash.request=side;
  return true;
}
export function stepDash(s,brake,emit){
  const d=s.dash;
  if(d.spin)d.spin--;
  if(d.cooldown)d.cooldown--;
  if(d.request&&!brake&&!s.docked&&!s.boostCooling&&s.boost>=25){
    d.axis.set(d.request,0,0).applyQuaternion(s.q);
    d.side=d.request;d.ticks=42;d.cooldown=240;d.spin=98;s.boost-=25;
    emit(s,'dash',{side:d.request});
  }
  d.request=0;
  if(brake)d.ticks=0;
  if(d.ticks){
    // Integrated thrust along the starting right vector, never a position warp.
    s.velocity.addScaledVector(d.axis,s.ship.thrust*2.5/120);
    d.ticks--;
  }
}

export function resetTactics(s){
  s.dash={axis:new Vector3(),request:0,ticks:0,cooldown:0};
  s.attackSlots=0;s.lockBrokenUntil=0;s.covered=false;
}
const tactics={
  easy:{warning:1.25,slots:1},medium:{warning:.85,slots:2},hard:{warning:.62,slots:3},extreme:{warning:.5,slots:4}
};
export function steerAttack(s,e,distance,diff,desired,speed){
  if(e.role==='generator'||e.role==='boss'&&s.bossPhase===1)return;
  const side=e.spawn.x<0?-1:1;
  const fighter=e.role==='interceptor';
  if(e.evadeUntil>s.missionElapsed){
    e.maneuver='evade';
    desired.copy(diff).normalize().multiplyScalar(-speed*.65);
    desired.y+=speed*.5;
  }else if(e.blocked||distance>385){
    e.maneuver=e.blocked?'flank':'approach';
    if(e.blocked){
      desired.addScaledVector(axis.crossVectors(diff,up).normalize(),speed*side);
      desired.y+=speed*.55;
    }
  }else if(e.regroupUntil>s.missionElapsed){
    e.maneuver='regroup';
    if(fighter)desired.addScaledVector(diff.normalize(),-speed*.45);
  }else{
    e.maneuver=e.lockTime?'attack':'flank';
    if(fighter&&s.missionIndex!==0){
      desired.addScaledVector(axis.crossVectors(diff,up).normalize(),speed*.68*side);
      desired.y+=side*speed*.24;
    }
  }
}
const up=new Vector3(0,1,0);
export function attackWindow(s,e,target,dt,emit){
  const rule=tactics[s.difficulty], range=e.pos.distanceTo(target.pos);
  const lead=aim.copy(target.pos).sub(e.pos).addScaledVector(target.velocity,range/hostileShotSpeed(e)).normalize();
  const aligned=axis.set(0,0,-1).applyQuaternion(e.q).dot(lead)>.92;
  // Once an attack is telegraphed, large changes in the intercept bearing
  // spoil the firing solution even if the gunner can turn fast enough.
  const lostBearing=e.lockTime>0&&e.lockBearing.dot(lead)<.965;
  const blocked=range<390&&coverTime(s,e.pos,target.pos)<Infinity;
  e.blocked=blocked;
  if(target===s&&blocked)s.covered=true;
  const can=range<385&&!blocked&&aligned&&!lostBearing&&e.cooldown<=0&&!(e.evadeUntil>s.missionElapsed)&&
    e.role!=='generator'&&s.attackSlots<rule.slots;
  const trackingId=target===s?'player':target.id;
  if(!can||e.trackingId!==trackingId){
    if(e.lockTime&&target===s&&(blocked||!aligned||lostBearing)){
      // The attacker must reacquire. Peeking out now gives a short return-fire opportunity.
      e.cooldown=Math.max(e.cooldown,.8);
      s.lockBrokenUntil=s.missionElapsed+.8;
      emit(s,'break-lock');
    }
    e.lockTime=0;e.trackingId=trackingId;
    if(!can)return false;
  }
  s.attackSlots++;
  e.lockDuration=rule.warning*(e.role==='bomber'?1.5:1);
  if(!e.lockTime){
    e.lockBearing??=new Vector3();
    e.lockBearing.copy(lead);
    emit(s,'lock',{side:sideOf(s,e),role:e.role});
  }
  e.lockTime+=dt;
  if(e.lockTime<e.lockDuration)return false;
  e.lockTime=0;e.regroupUntil=s.missionElapsed+1.1;
  return true;
}
export function sideOf(s,e){
  return Math.sign(axis.set(1,0,0).applyQuaternion(s.q).dot(aim.subVectors(e.pos,s.pos)));
}
export function tacticsHUD(s){
  let threat=null;
  for(const e of s.entities){
    if(e.dead||e.hull<=0||e.team!=='enemy')continue;
    const missile=e.role==='torpedo';
    if(!missile&&!e.lockTime)continue;
    const remaining=missile?0:e.lockDuration-e.lockTime;
    if(!threat||remaining<threat.remaining){
      threat={remaining,side:sideOf(s,e),role:e.role,escort:missile||e.trackingId!=='player'};
    }
  }
  return {threat,covered:s.covered,broken:s.missionElapsed<s.lockBrokenUntil,dash:s.dash.cooldown/120,
    ready:!s.dash.cooldown&&s.boost>=25&&!s.boostCooling&&!s.docked};
}
