import {Vector3,Quaternion,Matrix4} from 'three';
import {getShip, getSystem, targetsFor} from './data.js';
export const STEP=1/60;
const UP=new Vector3(0,1,0);
const forward=new Vector3(0,0,-1), axes=[new Vector3(1,0,0),new Vector3(0,1,0),new Vector3(0,0,1)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export function makeFlight(shipId='pathfinder',systemId='sol'){
 const ship=getShip(shipId);
 return {shipId,systemId,pos:new Vector3(0,12,65),vel:new Vector3(),q:new Quaternion(),fuel:ship.fuel,hull:100,heat:4,assist:true,autopilot:false,waypoint:null,boost:false,throttle:0,paused:false,targetId:getSystem(systemId).bodies[0].id,scanProgress:0,scanning:false,jump:null,docked:false,message:'Flight systems online. Select a destination.',elapsed:0};
}
export function findTarget(s){return targetsFor(getSystem(s.systemId)).find(t=>t.id===s.targetId)||getSystem(s.systemId).bodies[0]}
export function surfaceDistance(s,t=findTarget(s)){return Math.max(0,s.pos.distanceTo(new Vector3(...t.pos))-t.r)}
export function isStationNear(s){const t=getSystem(s.systemId).station;return s.pos.distanceTo(new Vector3(...t.pos))<=t.radius+55&&s.vel.length()<9}
export function canScan(s){return !s.jump&&!s.docked&&s.hull>0&&findTarget(s).kind!=='station'&&surfaceDistance(s)<=95&&s.vel.length()<22}
export function canDock(s){return !s.jump&&s.hull>0&&isStationNear(s)}
export function selectTarget(s,id){if(targetsFor(getSystem(s.systemId)).some(t=>t.id===id)){s.targetId=id;s.autopilot=false;s.waypoint=null;s.scanning=false;s.scanProgress=0;s.docked=false}}
export function beginJump(s,id){if(id===s.systemId||s.jump||s.fuel<14||s.hull<=0||s.paused)return false;s.jump={id,time:2.6};s.fuel-=14;s.autopilot=false;s.scanning=false;s.scanProgress=0;s.docked=false;s.message='Jump corridor charging — fictional faster-than-light transit.';return true}
export function arrive(s){const id=s.jump.id;const fuel=s.fuel;const hull=s.hull;const assist=s.assist;Object.assign(s,makeFlight(s.shipId,id),{fuel,hull,assist,message:'Jump complete. New sector acquired.'});}
export function startScan(s){if(!canScan(s)||s.scanning)return false;s.autopilot=false;s.scanning=true;s.scanProgress=0;s.message='Acquiring scientific survey…';return true}
export function dock(s){if(!canDock(s))return false;s.docked=true;s.autopilot=false;s.scanning=false;s.scanProgress=0;s.vel.set(0,0,0);s.fuel=getShip(s.shipId).fuel;s.hull=100;s.heat=3;s.message='Docking confirmed. Ship repaired and refueled.';return true;}
export function recover(s){const ship=s.shipId,system=s.systemId;Object.assign(s,makeFlight(ship,system),{message:'Emergency recovery complete. Returned to the outpost.'});}
export function changeShip(s,id){if(!isStationNear(s)&&!s.docked)return false;s.shipId=id;s.vel.set(0,0,0);s.fuel=getShip(id).fuel;s.hull=100;s.heat=3;s.autopilot=false;s.scanning=false;s.scanProgress=0;s.message=getShip(id).name+' ready for launch.';return true}
const keyAny=(keys,names)=>names.some(k=>keys.has(k));
const signed=(keys,p,n)=>(keyAny(keys,p)?1:0)-(keyAny(keys,n)?1:0);
const acceleration=new Vector3(),targetV=new Vector3(),delta=new Vector3(),local=new Vector3(),rotation=new Quaternion(),rotMat=new Matrix4(),goalQ=new Quaternion(),temp=new Vector3(),oldPos=new Vector3();
export function stepFlight(s,keys,dt=STEP){
 const events=[];
 if(s.paused)return events;
 s.elapsed+=dt;
 if(s.jump){s.jump.time-=dt;if(s.jump.time<=0){arrive(s);events.push({type:'jump',systemId:s.systemId});}return events}
 if(s.hull<=0){s.vel.set(0,0,0);s.autopilot=false;s.scanning=false;return events}
 const spec=getShip(s.shipId), system=getSystem(s.systemId), target=findTarget(s);
 const pitch=signed(keys,['arrowup'],['arrowdown']),yaw=signed(keys,['arrowleft'],['arrowright']),roll=signed(keys,['q'],['e']);
 const f=signed(keys,['w'],['s']),strafe=signed(keys,['d'],['a']),lift=signed(keys,['r'],['v']);
 const brake=keys.has(' '),manual=!!(pitch||yaw||roll||f||strafe||lift||brake);
 s.boost=keys.has('shift')&&s.fuel>0&&s.heat<92;
 if(manual){s.autopilot=false;s.waypoint=null;s.docked=false;if(s.scanning){s.scanning=false;s.scanProgress=0;s.message='Survey interrupted by manual input.'}}
 s.throttle=0; acceleration.set(0,0,0);
 if(s.docked)return events;
 if(!s.autopilot){
  for(const [value,axis] of [[pitch,axes[0]],[yaw,axes[1]],[roll,axes[2]]])if(value){rotation.setFromAxisAngle(axis,value*spec.turn*dt);s.q.multiply(rotation)}
  s.q.normalize();
  if(s.fuel>0){
   local.set(strafe,lift,-f);if(local.lengthSq()>1)local.normalize();
   s.throttle=local.length(); local.applyQuaternion(s.q).multiplyScalar(spec.thrust*(s.boost?spec.boost:1));acceleration.add(local);
   if(brake||s.assist&&s.throttle===0){const max=spec.thrust*(brake?2.0:.62);delta.copy(s.vel).multiplyScalar(-1/dt).clampLength(0,max);acceleration.add(delta);s.throttle=Math.max(s.throttle,Math.min(1,delta.length()/spec.thrust))}
  }
 }else if(s.fuel>0){
  // Approach a stand-off radius and decelerate before arrival; don't fly through the target.
  const goal=new Vector3(...target.pos), targetDistance=goal.distanceTo(s.pos);
  const stand=target.kind==='station'?target.r+37:target.r+49;
  // Route around intervening bodies, preserving an approach corridor outside the collision boundaries.
  if(s.waypoint&&s.pos.distanceTo(s.waypoint)<12)s.waypoint=null;
  if(!s.waypoint){
   const course=goal.clone().sub(s.pos),len=course.length(),dir=course.clone().normalize();
   let first=Infinity;
   for(const obstacle of targetsFor(system)){
    if(obstacle.id===target.id)continue;
    const center=new Vector3(...obstacle.pos),relative=center.clone().sub(s.pos),along=relative.dot(dir),safe=obstacle.r+23;
    if(along<=0||along>=len-stand)continue;
    const closest=s.pos.clone().addScaledVector(dir,along),side=closest.clone().sub(center);
    if(side.length()<safe&&along<first){
     if(side.length()<.01){side.crossVectors(dir,UP);if(side.length()<.01)side.set(1,0,0);}
     s.waypoint=center.clone().addScaledVector(side.normalize(),safe+27);
     first=along;
    }
   }
  }
  const destination=s.waypoint||goal;
  delta.copy(destination).sub(s.pos);const dist=delta.length();
  const rem=Math.max(0,dist-(s.waypoint?0:stand));
  const desired=Math.min(spec.speed*.9,Math.sqrt(2*spec.thrust*.85*rem),rem*1.15);
  if(dist>.001){targetV.copy(delta).multiplyScalar(desired/dist);rotMat.lookAt(s.pos,temp.copy(s.pos).add(delta),UP);goalQ.setFromRotationMatrix(rotMat);s.q.slerp(goalQ,Math.min(1,dt*spec.turn*1.6)).normalize()}
  else targetV.set(0,0,0);
  acceleration.copy(targetV.sub(s.vel)).multiplyScalar(2.2).clampLength(0,spec.thrust*1.05);s.throttle=clamp(acceleration.length()/spec.thrust,0,1);
  if(!s.waypoint&&rem<2&&s.vel.length()<2.5){s.vel.set(0,0,0);s.autopilot=false;s.message=target.kind==='station'?'Docking range reached. Press Dock & refuel.':'Survey range reached. Scan the celestial body.';events.push({type:'arrive'})}
 } else {s.autopilot=false;s.message='Propellant exhausted. Use emergency recovery.'}
 // Simplified, capped gravitational field. Game units deliberately compress astronomical scale.
 for(const b of system.bodies){delta.set(...b.pos).sub(s.pos);let d=delta.length();if(d<Math.max(350,b.r*6)&&d>1)acceleration.addScaledVector(delta,Math.min(7,b.r*b.r*8/(d*d))/d)}
 s.fuel=clamp(s.fuel-(s.throttle*(s.boost?.19:.075))*dt,0,spec.fuel);
 s.heat=clamp(s.heat+(s.boost&&s.throttle>0?14:s.throttle>0?1.9:-5.8)*dt,0,100);
 if(s.heat>=100)s.hull=clamp(s.hull-4*dt,0,100);
 oldPos.copy(s.pos);s.vel.addScaledVector(acceleration,dt);
 // Speed ceiling is a gameplay assist, not physical drag in unassisted coasting mode.
 if(s.assist||s.autopilot) s.vel.clampLength(0,spec.speed*(s.boost?1.35:1));
 s.pos.addScaledVector(s.vel,dt);
 for(const b of targetsFor(system)){
  temp.set(...b.pos);const r=b.r+5;const path=s.pos.clone().sub(oldPos);const len2=path.lengthSq();
  const fraction=len2>0?clamp(temp.clone().sub(oldPos).dot(path)/len2,0,1):0;
  const closest=oldPos.clone().addScaledVector(path,fraction);
  if(closest.distanceToSquared(temp)<r*r){const normal=closest.sub(temp);if(normal.lengthSq()<.0001)normal.set(0,1,0);normal.normalize();s.pos.copy(temp).addScaledVector(normal,r+.1);const inward=s.vel.dot(normal);if(inward<0)s.vel.addScaledVector(normal,-inward*1.25);s.hull=clamp(s.hull-Math.min(38,4+Math.abs(inward)*.23),0,100);s.autopilot=false;s.scanning=false;s.scanProgress=0;s.message='Collision warning. Hull damage sustained.';events.push({type:'collision'});}
 }
 if(s.scanning){
  if(!canScan(s)){s.scanning=false;s.scanProgress=0;s.message='Move closer and reduce velocity before scanning.'}
  else{s.scanProgress+=dt/spec.scan;if(s.scanProgress>=1){s.scanProgress=1;s.scanning=false;events.push({type:'scan',id:target.id});s.message='Scientific survey complete.';}}
 }
 // Emergency boundary avoids permanently losing the playable sector.
 if(s.pos.length()>55000||!Number.isFinite(s.pos.length())){recover(s);events.push({type:'recover'});}
 return events;
}
export function snapshot(s){const t=findTarget(s);return {shipId:s.shipId,systemId:s.systemId,targetId:s.targetId,distance:surfaceDistance(s,t),speed:s.vel.length(),fuel:s.fuel,hull:s.hull,heat:s.heat,throttle:s.throttle,assist:s.assist,autopilot:s.autopilot,boost:s.boost,paused:s.paused,scanProgress:s.scanProgress,scanning:s.scanning,jump:s.jump?{...s.jump}:null,docked:s.docked,canScan:canScan(s),canDock:canDock(s),canRefit:isStationNear(s)||s.docked,message:s.message}};
