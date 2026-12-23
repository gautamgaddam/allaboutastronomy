// Solo activities share Nova's fixed clock, ship pose and resource model.
import {Vector3,Quaternion,Matrix4} from 'three';

export const PORTS = [
  {name:'Sunbreak Atoll',course:'Coral Run',color:'#55e4e8',sky:'#225688',ground:'#24645a',sample:'tide crystal',y:-237},
  {name:'Frostfall Moon',course:'Ice Ribbon',color:'#bba2ff',sky:'#36306d',ground:'#5c6b9c',sample:'ice prism',y:-185},
  {name:'Ember Moon',course:'Solar Slalom',color:'#ff9950',sky:'#822d36',ground:'#93432c',sample:'fire opal',y:-162},
];
export const LIVERIES = [
  {name:'Factory'}, {name:'Solar',body:'#ea4922',trim:'#ffd350',jet:'#ffe070'},
  {name:'Glacier',body:'#3685ca',trim:'#a2fff9',jet:'#57ffff'},
  {name:'Hornet',body:'#343444',trim:'#cdff45',jet:'#bdff36'},
  {name:'Orchid',body:'#ae55cc',trim:'#ffbded',jet:'#ff64e2'},
];
export const MODULES = [
  {id:'engine',name:'Engines',bonus:'+10% speed and thrust'},
  {id:'shield',name:'Shield',bonus:'+30% shield recharge'},
  {id:'guns',name:'Blasters',bonus:'+15% shot damage'},
];
export const PILOT_KEY='nova-frontier-pilot-v1';
export const price=level=>3+level*2;
const count=(x,max)=>Number.isInteger(x)&&x>=0?Math.min(max,x):0;
export function pilotProfile(data){
  const p=data||{};
  const best=PORTS.map((_,i)=>Number.isFinite(p.best?.[i])&&p.best[i]>0?p.best[i]:null);
  return {stars:count(p.stars,999999),samples:count(p.samples,511),chapters:count(p.chapters,255),
    paint:count(p.paint,LIVERIES.length-1),junior:p.junior===true,best,
    engine:count(p.engine,3),shield:count(p.shield,3),guns:count(p.guns,3)};
}
export function upgrade(profile,id){
  if(!MODULES.some(m=>m.id===id)||profile[id]>=3||profile.stars<price(profile[id]))return profile;
  return {...profile,stars:profile.stars-price(profile[id]),[id]:profile[id]+1};
}
export function equippedStats(base,p){
  if(!p||!(p.engine||p.shield||p.guns))return base;
  return {...base,speed:base.speed*(1+p.engine*.1),thrust:base.thrust*(1+p.engine*.1),
    shieldRegen:base.shieldRegen*(1+p.shield*.3),damage:base.damage*(1+p.guns*.15)};
}
export function surfacePort(sector) {
  const pos=new Vector3(0,PORTS[sector].y,-310);
  return {id:'pad',name:PORTS[sector].name,pos,waypoint:true,
    moon:sector?{pos:pos.clone().add(new Vector3(0,-530,0)),r:520,kind:sector===1?'moon':'red'}:null};
}
const identity=new Quaternion(),zero=new Vector3(),up=new Vector3(0,1,0),matrix=new Matrix4(),rotation=new Quaternion(),delta=new Vector3();
export function land(s){
  if((s.battle&&!s.battle.done)||!s.port||s.mode!=='free'||s.transit||s.race||s.missionStatus!=='active')return false;
  const leaving=!!s.surface;
  if(!leaving&&s.pos.distanceTo(s.port.pos)>650)return false;
  const target=leaving?new Vector3(0,0,95):s.port.pos.clone().add(new Vector3(0,s.ship.radius*.48+1,0));
  s.surface=null;
  s.transit={kind:leaving?'takeoff':'landing',duration:leaving?2.6:4,elapsed:0,start:s.pos.clone(),attitude:s.q.clone(),target};
  s.boosting=false;s.throttle=0;s.docked=false;
  s.shots=[];s.scanning=false;
  return true;
}
export function travel(s,index,universe=s.universe){
  if(universe!==1&&universe!==2)return false;
  if(s.mode!=='free'||s.transit||s.surface||s.missionStatus!=='active'||!Number.isInteger(index)||!PORTS[index])return false;
  const gateway=universe!==s.universe;
  s.arrival=0;
  s.transit={kind:'jump',origin:s.sector,destination:index,universe,gateway,elapsed:0,duration:gateway?12:5};
  s.boosting=false;s.throttle=0;
  return true;
}
export function advanceTransit(s,dt,arrive){
  const t=s.transit;
  t.elapsed+=dt;
  if(t.duration-t.elapsed<1e-8)t.elapsed=t.duration;
  const u=Math.min(1,t.elapsed/t.duration);
  if(t.kind==='jump'){
    if(u>=.53&&!t.crossed){
      const remainder=s._acc;
      s.universe=t.universe;
      arrive(s,t.destination);
      s._acc=remainder;
      t.crossed=true;s.transit=t;
    }
    if(u>=1){
      s.transit=null;
      s.arrival=2.6;
    }
    return;
  }
  // Guided ascent stays above the approach lane until directly over the pad.
  const blend=u*u*(3-2*u);
  const prev=delta.copy(s.pos);
  s.pos.lerpVectors(t.start,t.target,blend);
  const landing=t.kind==='landing';
  const lane=landing&&Math.abs(t.start.x)<65&&t.start.y>t.target.y;
  s.pos.y+=Math.sin(Math.PI*blend)*(lane?18:landing?190:55);
  s.velocity.subVectors(s.pos,prev).multiplyScalar(1/dt);
  s.speed=s.velocity.length();
  const look=rotation.identity();
  if(landing&&u<.9){
    look.setFromRotationMatrix(matrix.lookAt(s.pos,t.target,up));
    look.slerp(identity,Math.min(1,Math.max(0,(u-.65)*4)));
  }
  s.q.copy(t.attitude).slerp(look,Math.min(1,u*4));
  if(u>=1){
    s.speed=0;s.velocity.set(0,0,0);s.transit=null;
    s.angularVelocity.set(0,0,0);s.aimOffset.set(0,0,0);
    if(t.kind==='landing'){
      s.surface={x:50,y:72};s.shield=s.hull=s.boost=s.energy=100;s.heat=0;
    }
  }
}
export function specimens(sector) {
  const points=[[[16,38],[53,19],[85,61]],[[27,76],[17,24],[77,35]],[[12,58],[54,26],[88,72]]];
  return points[sector].map(([x,y],i)=>({x,y,bit:1<<(sector*3+i)}));
}
export function moveRover(s,keys,dt){
  const rover=s.surface;
  const down=(k,a)=>Number(keys.has(k)||keys.has(a));
  let dx=down('d','arrowright')-down('a','arrowleft');
  let dy=down('s','arrowdown')-down('w','arrowup');
  if(dx||dy)rover.goal=null;
  if(rover.goal){
    dx=rover.goal.x-rover.x;dy=(rover.goal.y-rover.y)/1.55;
    if(Math.hypot(dx,dy)<1){rover.goal=null;dx=dy=0;}
  }
  const speed=42*dt/Math.max(1,Math.hypot(dx,dy));
  rover.x=Math.max(3,Math.min(97,rover.x+dx*speed));
  rover.y=Math.max(7,Math.min(92,rover.y+dy*speed*1.55));
  for(const sample of specimens(s.sector)){
    if((s.pilot.samples&sample.bit)||Math.hypot(rover.x-sample.x,(rover.y-sample.y)*.65)>7)continue;
    s.pilot.samples|=sample.bit;s.pilot.stars+=2;
    s._events.push({type:'scan'});
  }
}

export const GATE_RADIUS=48;
const layouts=[
  [[0,0],[22,0],[-16,8],[-57,15],[-18,-9],[32,-20],[66,2],[22,9],[0,0]],
  [[0,0],[-35,-6],[-84,20],[-8,43],[62,12],[25,-16],[-48,4],[-19,34],[34,8]],
  [[0,0],[50,16],[91,42],[10,27],[-74,-14],[-19,-53],[85,-15],[54,43],[-40,0]],
];
export function prepareRace(s,spawn){
  const gates=layouts[s.sector].map(([x,y],i)=>({id:'ring'+i,waypoint:true,name:'Gate '+(i+1),pos:new Vector3(x,y,-85-i*218)}));
  const pace=s.junior ? .88 : ({easy:.78,medium:1,hard:1.16})[s.difficulty];
  const racers=['wraith','horizon','spectre'].map((id,i)=>{
    const x=[-22,23,-10][i];
    const rival=spawn(s,id,'ally',[x,i===2?13:0,86],'racer',{name:['Pip','Juno','Lux'][i]});
    rival.q.identity();rival.lane=x;rival.gate=0;rival.pace=(.84+.075*i)*pace*s.ship.speed;
    return rival;
  });
  s.race={gates,racers,index:0,elapsed:0,countdown:3,place:4};
  s.guide=gates[0];s.target=s.guide.pos;s.targetId=s.guide.id;
  s.powerups=[];s.landmarks=[];s.objective='Follow the glowing gates';
}
// A gate is a disk. Test its plane at the instant of crossing, even if
// the step ends outside the gate. Starting behind the plane earns no credit.
const previousRival=new Vector3();
function clearedGate(from,to,gate){
  const t=(from.z-gate.z)/(from.z-to.z);
  return delta.lerpVectors(from,to,t).distanceToSquared(gate)<=GATE_RADIUS**2;
}
function retryGate(body,gate){
  body.pos.copy(gate);
  body.pos.z+=103;
  body.velocity.set(0,0,0);
  body.q.identity();
}
function flyRival(r,gate,dt,time){
  const path=delta.copy(gate.pos).sub(r.pos);
  path.x+=r.lane;
  const speed=r.pace*(1+.10*Math.sin(time*1.3+r.lane));
  r.velocity.add(path.setLength(speed).sub(r.velocity).clampLength(0,135*dt));
  r.q.rotateTowards(rotation.setFromRotationMatrix(matrix.lookAt(zero,r.velocity,up)),2.5*dt);
  r.pos.addScaledVector(r.velocity,dt);
}
export function guideRace(s,keys,dt){
  const r=s.race;
  keys.delete('fire');keys.delete('f');keys.delete('mouse0');
  if(s.junior&&!keys.has(' ')){
    keys.add('w');
    if(!['arrowleft','arrowright','arrowup','arrowdown','a','d','q','e'].some(k=>keys.has(k))&&s.aimOffset.lengthSq()<.001){
      delta.copy(s.guide.pos).sub(s.pos).addScaledVector(s.velocity,-.22);
      delta.z=Math.min(-15,delta.z);
      s.q.rotateTowards(rotation.setFromRotationMatrix(matrix.lookAt(zero,delta,up)),dt*2.4);
    }
  }
  for(const rival of r.racers){
    if(rival.finished)continue;
    const gate=r.gates[rival.gate];
    previousRival.copy(rival.pos);
    flyRival(rival,gate,dt,r.elapsed);
    if(previousRival.z>gate.pos.z&&rival.pos.z<=gate.pos.z){
      if(!clearedGate(previousRival,rival.pos,gate.pos))retryGate(rival,gate.pos);
      else if(++rival.gate===r.gates.length)rival.finished=r.elapsed;
    }
  }
}
export function scoreRace(s,previous){
  const r=s.race,gate=s.guide.pos;
  const passed=previous.z>gate.z&&s.pos.z<=gate.z;
  if(passed){
    if(clearedGate(previous,s.pos,gate)){
      r.index++;s._events.push({type:'scan'});
      if(r.index===r.gates.length){
        r.place=1+r.racers.filter(e=>e.finished).length;
        r.reward=5-r.place;s.pilot.stars+=r.reward;
        const best=s.pilot.best[s.sector];
        r.record=!best||r.elapsed<best;
        if(r.record)s.pilot.best[s.sector]=r.elapsed;
        s.missionStatus=s.status='finished';s.boosting=false;
        s._events.push({type:'mission-success'});
        return;
      }
      s.guide=r.gates[r.index];s.target=s.guide.pos;s.targetId=s.guide.id;
    }else{
      retryGate(s,gate);
      s.angularVelocity.set(0,0,0);s.aimOffset.set(0,0,0);s.speed=0;
      r.missedUntil=r.elapsed+1.8;
    }
  }
  r.place=1+r.racers.filter(e=>e.gate>r.index||e.gate===r.index&&e.pos.z<s.pos.z).length;
  s.objective='Gate '+(r.index+1)+' / '+r.gates.length+' · '+Math.round(s.pos.distanceTo(s.guide.pos))+' u';
}
