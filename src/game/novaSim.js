import {hostileShotSpeed,playerShotSpeed,leadSeconds} from './novaBallistics.js';
import {awardSalvage} from './novaSalvage.js';
import {stepFleet} from './novaFleet.js';
import {resetArsenal,stepArsenal,guideShot,impact} from './novaArsenal.js';
import {yardBodies,dockPlates,slabHit,wreckHeight} from './novaYard.js';
import {stackWidth,tacticalSites,resetTactics,stepDash,tacticsHUD,gateRim,coverTime,attackWindow,steerAttack,sideOf,segmentSphereT,gateway} from './novaTactics.js';
// VOIDROIT — independent, deterministic fixed-step gameplay simulation.
// Positions/speeds/combat values are fictional compressed gameplay units, not real astronomy.
import {Vector3, Quaternion, Matrix4} from 'three';
import {ridgeSites,ridgeHeight,islandHeight,islandSurfaceAt,ISLAND_RADIUS,ISLAND_LEVEL} from './novaTerrain.js';

import {pilotProfile,equippedStats} from './novaAdventure.js';
import {collectCells,combatHUD,dropCell,fireVolley,resetCombat,updateFocus} from './novaCombat.js';
import {startOperation,updateOperation} from './novaCampaign.js';
import {rotateShip, thrustShip, steerTo} from './novaMotion.js';
import {signalRoute, startSignals, moveSignalShip, updateSignals} from './novaSignals.js';

export const FIXED_STEP = 1 / 120;
export {playerShotSpeed,leadSeconds};
export const SECTORS = [
  {id:'elysium',name:'Elysium',description:'Aurora homeworld and orbital evacuation corridor.'},
  {id:'vesper',name:'Vesper Reach',description:'Asteroid passages, research signals and a Dominion relay.'},
  {id:'helion',name:'Helion Gateway',description:'Deep-space fleet theater and the ancient transit gate.'},
];
export const STORY_CAST = Object.freeze({
  lin:{name:'Lin Orra',role:'Ridge rescue pilot',color:'#ffc976',bio:'Grounded at East saddle. Your salvage tug carries the only spare cell.'},
  vale:{name:'Captain Mira Vale',role:'Aurora fleet commander',color:'#79dfe3',bio:'Keeps the scattered defense fleet together.'},
  tal:{name:'Tal Renn',role:'Evacuation pilot',color:'#f5bb83',bio:'Flies civilians through the blockade.'},
  iona:{name:'Iona Kest',role:'Engineer and wingmate',color:'#a7d5ff',bio:'Knows every weak seam in a starship.'},
  sera:{name:'Dr. Sera Quill',role:'Gateway scientist',color:'#c7bbff',bio:'Follows the ancient signal through Vesper Reach.'},
  kade:{name:'Kade Rusk',role:'Dominion defector',color:'#e4a6a1',bio:'Offers a dangerous route inside enemy lines.'},
  veyr:{name:'Commander Veyr',role:'Dominion fleet leader',color:'#ff8d78',bio:'Intends to control every passage through Helion.'},
});
export const MISSIONS = [
  {id:'first-flight',title:'The Breaker Yard',kind:'combat',sector:0,reward:200,voices:['vale','iona','lin'],
    stages:['Stop scouts', 'Restore 4 masts', 'Save Aurora'],
    description:'Your salvage crew found a gateway chart in a wreck. Two Dominion scouts are transmitting the location of the yard shelters.',
    briefing:'Vale: “Steer between the amber lights. Hold Fire on the red brackets. Brake at each mast so we can warn the crews.”',
    objective:'Stop both scouts before they expose the shelter',outcome:'Four settlements answer the alarm. Tal has the yard crew aboard, but Haven is still out there.'},
  {id:'invasion',title:'Burning Skies',kind:'escort',sector:0,reward:300,voices:['tal','vale'],
    stages:['Cover Tal', 'Collect Haven', 'Escort both home'],
    description:'A second transport is stranded beyond the islands. Tal will lead you to it.',
    briefing:'Tal: “Stay within 420 units. Kill the bombers first. If either transport goes down, the families aboard go with it.”',
    objective:'Protect Tal on the way to Haven',outcome:'Both crews reach Aurora. A survivor identifies a listening post behind the Vesper blockade.'},
  {id:'shadows',title:'Frostline',kind:'breakthrough',sector:1,reward:400,landmark:'beacon',voices:['iona','vale'],
    stages:['Loop 3 sensors', 'Stop Ravager', 'Reach beacon'],
    description:'The blockade is listening for engines. Slip past all three receivers undetected and Sera can reuse their access code during the siege upload.',
    briefing:'Iona: “Slow to 100 or less before you come within 500 units of each receiver. One alarm burns the code. Take out the blockade lead.”',
    objective:'Approach the first sensor below 100',outcome:'The passage opens. A fragment of Sera’s distress call comes through on the civilian frequency.'},
  {id:'lost-signals',title:'Lost Signals',kind:'scan',sector:1,reward:450,landmark:'beacon',voices:['sera','iona'],
    stages:['Scan wreck', 'Choose a signal', 'Secure survivors or intel'],
    description:'The research vessel is wrecked. Its recorder holds two distress signatures on the same frequency.',
    briefing:'Sera: “Brake near the distress beacon and scan it. If we can separate those signals, we might still reach the survivors.”',
    objective:'Scan the wreck’s distress beacon',outcome:'Sera isolates the Dominion’s command frequency. Only a defector knows the relay codes.'},
  {id:'enemy-lines',title:'Eclipse Forge',kind:'scan',sector:1,reward:550,landmark:'relay',voices:['kade','iona','sera'],
    stages:['Choose cover', 'Scan relay', 'Upload 3 packets'],
    description:'A weapons foundry hides the Dominion’s relay. Send the coordinates through three uplinks before the Leviathan flies into the ambush.',
    briefing:'Kade: “Scan the relay and the clock starts. Jam it to hide your approach or let me fly cover. They’ll recognize my ship.”',
    objective:'Scan the relay for the attack coordinates',outcome:'The Leviathan turns to face the first attack. You arrive just ahead of the bombers.'},
  {id:'great-siege',title:'The Great Siege',kind:'defend',sector:2,reward:700,voices:['vale','tal','iona'],
    stages:['Stop bombers', 'Hit torpedoes', 'Recharge carrier'],
    description:'Three volleys from the Leviathan can cut a path through the fleet. Each shot drains its batteries.',
    briefing:'Vale: “Destroy the bombers. Shoot down incoming torpedoes, then pull alongside to recharge my guns. Lose this carrier and the convoy is trapped.”',
    objective:'Protect the Leviathan through three attack waves',outcome:'The third volley punches through. Two generators still screen Veyr’s flagship.'},
  {id:'eclipse-rising',title:'Eclipse Rising',kind:'boss',sector:2,reward:1000,voices:['veyr','vale','sera'],
    stages:['Clear fighters', 'Cut both links', 'Strike reactor'],
    description:'Veyr is using the Eclipse to seize the gateway. Its shield draws power from two external generators.',
    briefing:'Sera: “Clear nearby fighters first. Destroy both generators, then break through the shield and command armor to hit the reactor.”',
    objective:'Break the two external shield links',outcome:'The reactor dies. A surge travels down the link and destabilizes the gateway with Tal’s ship still outside.'},
  {id:'new-frontier',title:'A New Frontier',kind:'arrival',sector:2,reward:500,landmark:'gateway',voices:['sera','vale','tal'],
    stages:['Escort Tal', 'Set gate access', 'Escape'],
    description:'Tal carries the last evacuees. The gateway is closing and the remnants of the fleet are behind you.',
    briefing:'Tal: “Fly cover to the gate. When we’re through, you can broadcast the safe route or seal it behind us.”',
    objective:'Protect the last convoy to the gateway',outcome:'The last transport clears the Helion Gateway.'}
].map((m,i)=>Object.freeze({...m,name:m.title,chapter:i+1}));
Object.freeze(MISSIONS);
export const SHIP_STATS = Object.freeze({
  spectre: Object.freeze({name:'V-01 Spectre',speed:119,turn:1.75,thrust:88,boost:1.48,armor:1,shieldRegen:5.2,damage:17,fireRate:.19,radius:7}),
  titan: Object.freeze({name:'V-07 Titan',speed:93,turn:1.25,thrust:68,boost:1.40,armor:1.35,shieldRegen:5.4,damage:23,fireRate:.24,radius:10}),
  horizon: Object.freeze({name:'V-12 Horizon',speed:109,turn:1.45,thrust:78,boost:1.52,armor:.95,shieldRegen:6.3,damage:14,fireRate:.17,radius:8}),
  leviathan: Object.freeze({name:'V-90 Leviathan',speed:72,turn:.9,thrust:47,boost:1.35,armor:1.6,shieldRegen:6.5,damage:31,fireRate:.29,radius:18}),
  wraith: Object.freeze({name:'D-03 Wraith',speed:114,turn:1.9,thrust:86,boost:1.48,armor:.95,shieldRegen:4.8,damage:16,fireRate:.18,radius:7}),
  ravager: Object.freeze({name:'D-09 Ravager',speed:87,turn:1.2,thrust:66,boost:1.42,armor:1.25,shieldRegen:5.1,damage:24,fireRate:.25,radius:11}),
  executioner: Object.freeze({name:'D-40 Executioner',speed:75,turn:.95,thrust:54,boost:1.35,armor:1.5,shieldRegen:6,damage:28,fireRate:.28,radius:19}),
  eclipse: Object.freeze({name:'D-99 Eclipse',speed:67,turn:.8,thrust:49,boost:1.27,armor:1.7,shieldRegen:6.2,damage:34,fireRate:.32,radius:27}),
});
const ENEMY_STATS = {
  wraith:{hull:41,shield:23,radius:8,speed:62,turn:1.6,damage:7,cooldown:1.5,preferred:155},
  ravager:{hull:62,shield:32,radius:11,speed:45,turn:1.0,damage:10,cooldown:2.0,preferred:185},
  executioner:{hull:105,shield:65,radius:22,speed:30,turn:.70,damage:12,cooldown:2.25,preferred:220},
  eclipse:{hull:255,shield:125,radius:32,speed:22,turn:.55,damage:15,cooldown:1.9,preferred:210},
};
export const DIFFICULTY = Object.freeze({
  easy:Object.freeze({enemyHull:.8,enemyDamage:.7,enemySpeed:.85,enemyCooldown:1.25}),
  medium:Object.freeze({enemyHull:1,enemyDamage:1,enemySpeed:1,enemyCooldown:1}),
  extreme:Object.freeze({enemyHull:1.32,enemyDamage:1.6,enemySpeed:1.18,enemyCooldown:.68}),
  hard:Object.freeze({enemyHull:1.2,enemyDamage:1.3,enemySpeed:1.12,enemyCooldown:.8}),
});
const WEAPON_BOOST_MULTIPLIER=1.6;
const wingOffset=new Vector3(-72,24,-44);
const LANDMARK_DATA = [
  [{id:'station',name:'Aurora Outpost',pos:[-160,50,-460],radius:90,kind:'station'}],
  [{id:'beacon',name:'Distress Beacon',pos:[130,35,-410],radius:105,kind:'beacon'},
   {id:'relay',name:'Dominion Relay',pos:[-180,75,-500],radius:105,kind:'relay'}],
  [{id:'gateway',name:'Helion Gateway',pos:gateway,radius:125,kind:'gateway'}],
];
const V = (...a)=>new Vector3(...a);

// Keep these compressed collision shells aligned with novaWorld.js visible planets.
// Asteroid spheres replay the visual field generator's seed and random calls; terrain and
// complex meshes retain approximate boundaries, not exact triangle contact.
const PLANET_SHELLS=[
  [[0,-4350,0,4103],[4775,1850,-14250,610],[-5375,1450,-12250,390]],
  [[2825,-1225,-8250,1100],[-5000,3750,-13750,620]],
  [[3625,-3125,-10250,1460],[-4750,1875,-11250,590]],
];
const STATIC_COLLIDERS=PLANET_SHELLS.map((planets,sector)=>{
  const bodies=planets.map(([x,y,z,r])=>({pos:V(x,y,z),radius:r,kind:'planet'}));
  let seed=(8629+sector*91)>>>0;
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  for(let j=0;j<4;j++)for(let i=0;i<(sector===0?0:sector===1?7:3);i++){
    const side=random()<.5?-1:1,x=side*(350+random()*(sector===1?950:1350)),
      y=(random()-.5)*(sector===1?670:1000),z=-650-random()*3300;
    const size=.9+random()**3*(sector===1?25:16);
    const sx=size*(.7+random()*.7),sy=size*(.6+random()*.75),sz=size*(.8+random()*.65);
    for(let k=0;k<6;k++)random(); // three rotations and three color parameters
    if(size>3)bodies.push({pos:V(x,y,z),radius:Math.max(sx,sy,sz)*1.18,kind:'asteroid'});
  }
  addSiteBodies(bodies,sector,ridgeSites(sector));
  return bodies;
});
function addSiteBodies(bodies,sector,sites){
  // Overlapping horizontal slices approximate the taper of each tower.
  for(const site of sites){
    const {x,z,base,radius,height}=site;
    for(let h=0;h<height;){
      const taper=sector===0?stackWidth(h/height):sector===1?Math.min(1-h/height*.24,(1-h/height)*3):h/height>.83?.74:1;
      const r=radius*taper;
      bodies.push({pos:V(x,base+h,z),radius:r,kind:'spire'});
      h+=Math.max(6,r*.74);
    }
  }
}
const UP=V(0,1,0), FORWARD=V(0,0,-1);
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const finite=(n,d=0)=>Number.isFinite(n)?n:d;
const matrix=new Matrix4(), wantedQ=new Quaternion(), targetV=V(), oldPos=V(), diff=V(), dir=V(), local=V(), center=V(), away=V();
function rand(s) { // Reproducible PRNG; no wall-clock or rendering dependency.
  s.rng=(Math.imul(s.rng,1664525)+1013904223)>>>0;
  return s.rng/4294967296;
}
function stats(id){return SHIP_STATS[id]||SHIP_STATS.spectre;}
function key(keys,...names){return names.some(n=>keys.has(n));}
function normalizedKeys(input){
  if(!input)return new Set();
  if(input instanceof Set)return new Set([...input].map(k=>String(k).toLowerCase()));
  if(Array.isArray(input))return new Set(input.map(k=>String(k).toLowerCase()));
  return new Set(Object.keys(input).filter(k=>input[k]).map(k=>k.toLowerCase()));
}
function axis(keys,positive,negative){return (key(keys,positive)?1:0)-(key(keys,negative)?1:0);}
function aimQuaternion(from,to,out) {
  if(from.distanceToSquared(to)<.000001)return out;
  matrix.lookAt(from,to,UP);
  return out.setFromRotationMatrix(matrix).normalize();
}
function quantizeMission(index) { return clamp(Math.floor(finite(Number(index),0)),0,MISSIONS.length-1); }
export function normalizeStoryChoices(value){
  const route=value&&typeof value==='object'&&!Array.isArray(value)?value['enemy-lines']:null;
  const choices = route==='jam'||route==='trust'?{'enemy-lines':route}:{};
  const signal = signalRoute(value?.['lost-signals']);
  if(['ghost','traced'].includes(value?.shadows))choices.shadows=value.shadows;
  if(['wing','shield'].includes(value?.['first-flight']))choices['first-flight']=value['first-flight'];
  if(signal) choices['lost-signals'] = signal;
  if(['open','seal'].includes(value?.gateway))choices.gateway=value.gateway;
  return choices;
}
function sectorIndex(index) {
  const n=typeof index==='string'?SECTORS.findIndex(x=>x.id===index):Number(index);
  return clamp(Math.floor(finite(n,0)),0,SECTORS.length-1);
}
function chooseMission(s){
  return s.mode==='story'?MISSIONS[s.missionIndex]:null;
}
function emit(s,kind,details={}) {
  s._events.push({type:kind,id:++s.eventId,tick:s.tick,...details});
}
function effect(s,pos,kind,team,size=1,life=.65){
  if(s.effects.length>=120)s.effects.shift();
  s.effects.push({id:'fx'+(++s.objectId),pos:pos.clone(),kind,team,size,life,maxLife:life});
}
const slabNormal=V();
function separate(body,p,r,n){
  const a=n.x?'x':n.y?'y':'z';
  body.pos[a]=p.pos[a]+n[a]*(p.half[a]+r+.15);
  const speed=Math.min(0,body.velocity.dot(n));
  body.velocity.addScaledVector(n,-1.08*speed);
  return -speed;
}
function clearRidges(s,e){
  for(const p of s.plates)if(slabHit(p,e.pos,e.pos,e.radius,slabNormal)===0)separate(e,p,e.radius,slabNormal);
  if(s.mode==='story')for(const c of s.bodies){
    if(c.kind!=='rim'&&c.kind!=='spire'&&c.kind!=='yard')continue;
    const margin=e.radius+c.radius;
    if(e.pos.distanceToSquared(c.pos)>=margin*margin)continue;
    const normal=center.subVectors(e.pos,c.pos).normalize();
    if(!normal.lengthSq())normal.set(0,1,0);
    e.pos.copy(c.pos).addScaledVector(normal,margin);
    e.velocity.addScaledVector(normal,-Math.min(0,e.velocity.dot(normal)));
  }
  if(!s.sector)return;
  const ground=ridgeHeight(s.sector,e.pos.x,e.pos.z)+e.radius+2;
  if(e.pos.y<ground){
    e.pos.y=ground;
    e.velocity.y=Math.max(0,e.velocity.y);
  }
}
function createEntity(s,shipId,team,pos,role='fighter',extra={}){
  const eStats=ENEMY_STATS[shipId]||ENEMY_STATS.wraith;
  const isEnemy=team==='enemy';
  const maxHull=extra.maxHull??(isEnemy?eStats.hull*s.difficultyRules.enemyHull:130),maxShield=extra.maxShield??(isEnemy?eStats.shield*s.difficultyRules.enemyHull:85);
  const p=V(...pos);
  const e={id:extra.id||'unit-'+(++s.objectId),shipId,team,role,pos:p,
    velocity:V(),q:new Quaternion(),hull:maxHull,shield:maxShield,maxHull,maxShield,
    radius:extra.radius??(isEnemy?eStats.radius:stats(shipId).radius),
    cooldown:1+rand(s)*1.5,disabled:false,dead:false,phase:1,spawn:p.clone(),...extra};
  clearRidges(s,e);e.spawn.copy(e.pos);
  e.q=aimQuaternion(e.pos,s.pos,new Quaternion());
  s.entities.push(e);
  return e;
}
const spawnEnemy=(s,id,pos,extra={})=>createEntity(s,id,'enemy',pos,id==='eclipse'?'boss':id==='ravager'?'bomber':id==='executioner'?'capital':'interceptor',extra);
function squad(s,setup){for(const [id,x,y,z] of setup)spawnEnemy(s,id,[x,y,z]);}
function refreshTarget(s) {
  const live=s.entities.filter(e=>e.team==='enemy'&&!e.dead&&e.hull>0);
  let old=live.find(e=>e.id===s.targetId);
  const landmark=s.landmarks.find(l=>l.id===s.targetId);
  const mission=chooseMission(s), purpose=mission?.landmark?s.landmarks.find(l=>l.id===mission.landmark):null;
  // Keep the navigation marker visible independently of the weapon lock.
  // A distant generator should not suppress local fighter targeting.
  const nearby=live.filter(e=>e.pos.distanceToSquared(s.pos)<440*440);
  const scanDue=mission?.kind==='scan'&&!s.scanned.has(mission.landmark);
  if(s.guide && !s.signals && (!s.manualTarget||!old) &&
      (nearby.includes(s.guide)||!nearby.length||scanDue)){
    const target=s.guide;
    s.targetId=target.id;s.target=target.pos;s.targetName=target.name||stats(target.shipId).name;
    s.manualTarget=false;
    return;
  }
  if(s.signals && (!old || !s.manualTarget || s.signals.phase==='recover')){
    const ship = s.signals.ship;
    s.targetId=ship.id;s.target=ship.pos;s.targetName=ship.name;s.manualTarget=false;
    return;
  }
  if(landmark && (s.manualTarget||s.scanning)) {s.target=landmark.pos; s.targetName=landmark.name; return;}
  if(!s.manualTarget && nearby.length && !nearby.includes(old))old=null;
  if(!old || s.targetId===null){
    if(purpose && (!live.length||scanDue)){
      s.targetId=purpose.id;s.target=purpose.pos;s.targetName=purpose.name;return;
    }
    if(live.length)old=live.reduce((a,b)=>a.pos.distanceToSquared(s.pos)<b.pos.distanceToSquared(s.pos)?a:b);
  }
  if(old){s.targetId=old.id;s.target=old.pos;s.targetName=old.name||stats(old.shipId).name;return;}
  const nav=purpose||s.landmarks[0];
  s.targetId=nav?.id??null;s.target=nav?.pos??null;s.targetName=nav?.name??'No target';
}
function setEncounter(s, checkpoint = null) {
  s.signals = null;
  s.chapterStars=0;

  s.plates=s.mode==='story'?dockPlates(s.missionIndex):[];
  s.bodies=STATIC_COLLIDERS[s.sector];
  s.ship=equippedStats(stats(s.shipId),s.pilot);
  s.bank=0;s.spool=0;s.angularVelocity=V();s.aimOffset=V();s.thrustAxes=V();
  const mission=chooseMission(s);
  s.entities=[];s.shots=[];s.effects=[];s.landmarks=LANDMARK_DATA[s.sector].map(l=>({...l,pos:V(...l.pos)}));
  s.scanned=new Set();s.scanning=false;s.scanProgress=0;s.scanId=null;
  s.salvage=null;
  s.missionKills=0;s.bossPhase=1;s.targetId=null;s.target=null;s.targetName='';s.manualTarget=false;
  s.objectiveProgress=0;s.objectiveTotal=0;s.status='active';s.missionStatus='active';
  s.missionElapsed=0;s.missionRewarded=false;s.docked=false;s.paused=false;
  s.hull=100;s.shield=100;s.maxHull=100;s.maxShield=100;s.energy=100;s.heat=0;
  s.nextGroundHit=0;
  s.cooldown=0;s.lastHit=-100;s.boost=100;s.boosting=false;s.boostCooling=false;s.throttle=0;s.speed=0;
  s.focusEnabled??=s.mode==='story';
  s.flightBudget=0;
  resetCombat(s);resetArsenal(s);s.links=[];s.fleetStage=0;
  resetTactics(s);
  if(mission){
    s.bodies=[...s.bodies,...yardBodies(s.missionIndex)];
    if(mission.kind==='arrival')s.bodies.push(...gateRim());
    addSiteBodies(s.bodies,s.sector,tacticalSites(s.sector));
    s.previousPosition=s.pos.clone();
  }
  s.velocity.set(0,0,0);s.pos.set(0,0,95);s.q.identity();
  s._acc=0;s.rng=(0xDEADBEEF^((s.sector+1)*10037)^((s.missionIndex+1)*11771))>>>0;

  if(!mission){
    createEntity(s,'horizon','ally',[-115,-16,-140],'patrol');
    createEntity(s,'spectre','ally',[125,20,-170],'patrol');
    squad(s,[['wraith',-200,70,-540],['wraith',190,-40,-650]]);
    s.objective='';
    s.message='';
  } else {
    s.objective=mission.objective;s.message=mission.briefing;
    switch(mission.kind){
      case 'escort':
        squad(s,[['wraith',-88,30,-175],['wraith',79,10,-200],['ravager',0,-30,-300]]);
        break;
      case 'scan':
        if(checkpoint && mission.id==='lost-signals')startSignals(s, checkpoint, createEntity);
        else if(mission.landmark==='beacon')squad(s,[['wraith',70,12,-175],['wraith',-70,50,-230]]);
        else {
          squad(s,[['wraith',-100,20,-180],['ravager',35,-50,-260],['wraith',90,50,-315]]);
          if(s.storyChoices['enemy-lines']==='trust'){
            createEntity(s,'spectre','ally',[62,12,30],'patrol',{id:'kade-wing',name:'Kade Rusk · wingmate',maxHull:155,maxShield:110});
            spawnEnemy(s,'wraith',[145,35,-340]);
          }
        }
        break;
      case 'defend':
        createEntity(s,'leviathan','ally',[-130,-50,-160],'carrier',{id:'aurora-carrier',name:'Leviathan · Vale',maxHull:290,maxShield:160,radius:27});
        createEntity(s,'spectre','ally',[98,22,-30],'patrol',{id:'wingman',name:'Iona Kest · wingmate'});
        if(s.storyChoices['enemy-lines']==='trust')createEntity(s,'horizon','ally',[120,-12,-65],'patrol',{id:'kade-wing',name:'Kade Rusk · wingmate'});
        squad(s,[['wraith',-80,30,-200],['wraith',90,-18,-220],['ravager',-175,10,-280],
          ['ravager',140,-22,-360],['executioner',0,40,-420]]);
        if(s.storyChoices['lost-signals']==='rescue'){
          createEntity(s,'horizon','ally',[-100,20,-120],'patrol',{id:'nia-wing',name:'Nia Sol · wingmate'});
        } else if(s.storyChoices['lost-signals']==='pursuit'){
          for(const ship of s.entities.filter(e=>e.role==='bomber')){
            ship.revealed=true;
            ship.cooldown+=8;
          }
        }
        break;
      case 'breakthrough':
        squad(s,[['wraith',-85,0,-140],['wraith',80,32,-205],['wraith',-160,-40,-275]]);
        spawnEnemy(s,'ravager',[105,65,-330],{id:'corridor-blocker',name:'Dominion Ravager · blockade lead'});
        break;
      case 'boss':
        spawnEnemy(s,'eclipse',[0,22,-3200],{id:'eclipse-boss',phase:1,radius:32});
        squad(s,[['wraith',-120,35,-250],['wraith',120,-35,-250]]);
        break;
      case 'arrival': break;
      case 'combat':
      default:
        if(s.missionIndex===0)squad(s,[['wraith',-42,8,-150],['wraith',45,-12,-205]]);
        else squad(s,[['wraith',-85,0,-140],['wraith',80,32,-205],['wraith',-160,-40,-275],['ravager',105,65,-330]]);
    }
  }
  startOperation(s,mission,operations);
  refreshTarget(s);
}
/**
 * Create local game state. Mutable Three.Vector3/Quaternion objects.
 * shipId is a SHIP_STATS key.
 * Forward is local -Z. sector indices 0..2. HUD hull/shield/energy/heat 0..100.
 */
export function createGame(shipId='spectre',mode='story',missionIndex=0,storyChoices={},difficulty='medium',profile={}){
  if(!SHIP_STATS[shipId])shipId='spectre';
  difficulty=DIFFICULTY[difficulty]?difficulty:'medium';
  const index=quantizeMission(missionIndex),story=mode!=='test';
  const pilot=pilotProfile(profile);
  if(pilot.junior)difficulty='easy';
  const s={shipId,pilot,autoGuns:pilot.autoGuns,junior:pilot.junior,mode:story?'story':'test',
    missionIndex:index,sector:story?MISSIONS[index].sector:0,time:0,tick:0,credits:0,kills:0,
    discoveries:[],completedMissions:[],pos:V(),q:new Quaternion(),velocity:V(),speed:0,
    objectId:0,eventId:0,rng:1,_acc:0,_events:[],assist:true,ship:stats(shipId),difficulty,difficultyRules:DIFFICULTY[difficulty],storyChoices:story?normalizeStoryChoices(storyChoices):{}};
  Object.defineProperty(s,'vel',{get(){return this.velocity;},enumerable:false});
  setEncounter(s);
  return s;
}
/** Select an unlocked mission (UI may filter); resets local flight/encounter. */
export function selectMission(s,index){
  if(!s||s.mode!=='story')return false;
  s.missionIndex=quantizeMission(index);
  s.sector=MISSIONS[s.missionIndex].sector;setEncounter(s);return true;
}
/** Select the chapter-five insertion route before launch. The decision carries into the siege. */
export function setMissionApproach(s,approach){
  if(!s||s.mode!=='story'||s.missionIndex!==4||!['jam','trust'].includes(approach)||s.missionStatus!=='active')return false;
  s.storyChoices['enemy-lines']=approach;setEncounter(s);return true;
}
/** Advance only after current success; chapter 8 closes the campaign. */
export function advanceMission(s){
  if(s.mode!=='story'||s.missionStatus!=='success')return false;
  if(s.missionIndex>=MISSIONS.length-1){
    s.status=s.missionStatus='complete';s.message=s.gatePolicy==='seal'?'The gate seals behind the convoy.':'The safe passage is public.';
    return true;
  }
  return selectMission(s,s.missionIndex+1);
}
export function chooseGateway(s,policy){
  if(s.missionStatus!=='gateway'||!['open','seal'].includes(policy))return false;
  s.gatePolicy=policy;
  s.status=s.missionStatus='active';
  s.message=policy==='open'?'Sera: Give every pilot the coordinates.':'Vale: Cut the pursuit fleet off at the switch.';
  s.legTime=0;
  return true;
}
export function chooseSignalRoute(s, route) {
  if(s.missionStatus!=='decision'||!signalRoute(route))return false;
  setEncounter(s, route);
  return true;
}

export function resumeSignalRoute(s, route) {
  if(chooseMission(s)?.id!=='lost-signals'||s.missionElapsed!==0||s.signals||!signalRoute(route))return false;
  setEncounter(s, route);
  return true;
}

export function retryMission(s){
  if(!s)return false;
  // Keep currency, progression and cumulative discoveries; no duplicate mission rewards.
  setEncounter(s,s.signals?.route);return true;
}
export const resetGame=retryMission;

export function selectSector(s,index){
  if(s.mode!=='test')return false;

  s.sector=sectorIndex(index);setEncounter(s);s.message='Sector reached. Flight systems online.';return true;
}
export function changeShip(s,id){
  if(!SHIP_STATS[id])return false;
  s.shipId=id;s.ship=equippedStats(stats(id),s.pilot);s.message=s.ship.name+' ready.';return true;
}
export function cycleTarget(s){
  const list=s.entities.filter(e=>e.team==='enemy'&&!e.dead&&e.hull>0);
  if(s.mode==='story'&&s.missionIndex===3){
    if(!s.signals)list.push(s.landmarks.find(l=>l.id==='beacon'));
  }else if(!list.length || s.mode!=='story')list.push(...s.landmarks);
  if(s.signals&&s.signals.ship.team!=='enemy')list.push(s.signals.ship);
  if(!list.length){s.targetId=null;s.target=null;return null;}
  let i=list.findIndex(e=>e.id===s.targetId);
  const t=list[(i+1)%list.length];s.targetId=t.id;s.target=t.pos;
  s.targetName=t.name||stats(t.shipId).name;s.manualTarget=true;
  return t;
}
export function selectTarget(s,id) {
  const t=s.entities.find(e=>e.id===id&&e.hull>0&&!e.dead)||s.landmarks.find(l=>l.id===id);
  if(!t)return false;
  s.targetId=id;s.target=t.pos;s.targetName=t.name||stats(t.shipId).name;s.manualTarget=true;return true;
}
/** Mouse look in bounded pixel deltas. Does not affect frame-step timing. */
export function aimMouse(s,dx=0,dy=0){
  if(s.paused||s.hull<=0||s.missionStatus!=='active')return;
  const x=clamp(finite(Number(dx)),-100,100)*-.0032;
  const y=clamp(finite(Number(dy)),-100,100)*-.0032;
  s.aimOffset.x=clamp(s.aimOffset.x+y,-.65,.65);
  s.aimOffset.y=clamp(s.aimOffset.y+x,-.65,.65);
}
function nearestLandmark(s,kind){
  const list=s.landmarks.filter(l=>!kind||l.kind===kind);
  return list.length?list.reduce((a,b)=>a.pos.distanceToSquared(s.pos)<b.pos.distanceToSquared(s.pos)?a:b):null;
}
const scanRange = landmark => landmark.radius + 20;
function missionScanLandmark(s) {
  const mission = chooseMission(s);
  if (!s.signals && mission?.kind === 'scan' && !s.scanned.has(mission.landmark)) return s.landmarks.find(l => l.id === mission.landmark);
}
export function scanTarget(s){
  if(s.signals||s.missionStatus!=='active'||s.hull<=0)return false;
  const t = missionScanLandmark(s)
    || s.landmarks.find(l => l.id === s.targetId)
    || s.landmarks.find(l => l.id === chooseMission(s)?.landmark)
    || nearestLandmark(s);
  if(!t)return false;
  const d=s.pos.distanceTo(t.pos);
  if(d>scanRange(t)){s.message='Approach '+t.name+' within ' +scanRange(t)+' navigation units to scan.';s.targetId=t.id;s.target=t.pos;s.targetName=t.name;s.manualTarget=true;return false;}
  if(s.scanned.has(t.id)){s.message=t.name+' already surveyed.';return false;}
  if(s.scanId===t.id&&s.scanning)return true;
  s.scanId=t.id;s.scanning=true;s.scanProgress=0;s.manualTarget=true;
  s.targetId=t.id;s.target=t.pos;s.targetName=t.name;s.message='Scanning '+t.name+'…';return true;
}
export function canDock(s){
  const t=nearestLandmark(s,'station');
  return Boolean(t&&s.hull>0&&s.pos.distanceTo(t.pos)<t.radius+20&&s.speed<30);
}
export function dock(s){
  if(s.missionStatus!=='active'||!canDock(s)){s.message='Approach the outpost at low speed to dock and repair.';return false;}
  if(s.docked)return true;
  s.hull=s.shield=s.energy=s.boost=100;s.heat=0;s.docked=true;s.speed=0;s.velocity.set(0,0,0);
  s.lastHit=s.time;s.message='Docked at Aurora Outpost. Hull and shields restored.';emit(s,'dock');return true;
}
function startShot(s,owner,targetDir,team,damageScale=1,lateral=null,offset=0,color=null){
  const player=owner===s,spec=player?s.ship:ENEMY_STATS[owner.shipId]||ENEMY_STATS.wraith;
  const origin=owner.pos.clone().addScaledVector(targetDir,(player?stats(s.shipId).radius:owner.radius)+5);
  if(lateral)origin.addScaledVector(lateral,offset);
  if(s.mode==='story'&&coverTime(s,owner.pos,origin)<Infinity)return;
  const shot={color,id:'shot-'+(++s.objectId),team,ownerId:player?'player':owner.id,pos:origin,
    prev:origin.clone(),velocity:targetDir.clone().multiplyScalar(player?playerShotSpeed(s.mode,s.loadout?.gun):team==='enemy'?hostileShotSpeed(owner):320),
    kind:team==='enemy'?'plasma':'bolt',damage:spec.damage*damageScale*(player?(s.weaponBoostSeconds>0?WEAPON_BOOST_MULTIPLIER:1):team==='enemy'?s.difficultyRules.enemyDamage:1),life:2.9};
  if(s.shots.length>=200)s.shots.shift();
  if(s.mode==='story')effect(s,origin,'muzzle',team,2,.09);
  s.shots.push(shot);if(!player)emit(s,'fire',{team,ownerId:shot.ownerId,side:sideOf(s,owner)});
  return shot;
}
function hurtPlayer(s,amount,pos){
  if(s.junior||s.arsenal?.barrier>0)return;
  let damage=amount/stats(s.shipId).armor;
  const absorb=Math.min(s.shield,damage);s.shield-=absorb;damage-=absorb;
  s.hull=clamp(s.hull-damage,0,100);s.lastHit=s.time;
  effect(s,pos,absorb>0?'shield':'damage','player',1,.35);
  emit(s,'player-hit',{damage:amount,shield:absorb>0});
}
function hurtEntity(s,e,amount,hitPos,ownerId){
  if(e.role==='boss' && s.entities.some(t=>t.role==='generator'&&t.hull>0)){
    effect(s,hitPos,'shield',e.team,1,.3);
    return;
  }
  let damage=amount,absorb=Math.min(e.shield,damage);
  e.shield-=absorb;damage-=absorb;
  e.hull=Math.max(0,e.hull-damage);
  effect(s,hitPos,absorb>0?'shield':'impact',e.team,1,.42);
  if(s.mode==='story'&&s.missionIndex>0&&e.role==='interceptor'&&e.shield===0&&!e.evadeUntil)e.evadeUntil=s.missionElapsed+.85;
  e.hitBy=ownerId;
  emit(s,'hit',{targetId:e.id,ownerId,damage:amount,shield:absorb>0});
}
// Retract the camera boom at intervening rocks and planet shells. Raise it
// over nearby structures when a ship is within their navigation radius.
export function cameraClearance(s, position) {
  for(const p of s.plates||[]){
    const hit=slabHit(p,s.pos,position,2);
    if(hit<1)position.lerp(s.pos,1-hit);
  }
  for(const body of s.bodies||STATIC_COLLIDERS[s.sector]){
    const t=segmentSphereT(s.pos,position,body.pos,body.radius+2);
    if(t<1)position.lerp(s.pos,1-t);
  }
  if(s.sector>0)
    position.y=Math.max(position.y,ridgeHeight(s.sector,position.x,position.z)+5);
  for(const point of s.landmarks){
    const radius=point.kind==='station'?38:point.kind==='gateway'?0:16;
    if(radius && position.distanceToSquared(point.pos)<radius*radius){
      const outward=diff.copy(position).sub(point.pos);
      if(outward.lengthSq()<1e-8)outward.copy(s.pos).sub(point.pos);
      position.copy(point.pos).addScaledVector(outward.normalize(),radius);
    }
  }
}

function collideWorld(s,previous){
  const colliders=s.bodies,radius=stats(s.shipId).radius;
  let first=null,best=Infinity;
  // Test the entire travelled segment, not just the final position.
  for(const c of colliders){
    const t=segmentSphereT(previous,s.pos,c.pos,c.radius+radius);
    if(t<best){best=t;first=c;}
  }
  for(const p of s.plates){
    const t=slabHit(p,previous,s.pos,radius,slabNormal);
    if(t<best){best=t;first=p;away.copy(slabNormal)}
  }
  if(!first)return;
  if(first.half){
    s.pos.lerp(previous,1-best);
    const speed=separate(s,first,radius,away);
    if(speed>14){
      hurtPlayer(s,Math.min(22,speed*.22),s.pos);
      emit(s,'collision',{kind:'dock'});s.message='Dock impact. Steer along the lit channel.';
    }
    return;
  }
  const contact=previous.clone().lerp(s.pos,best);
  away.copy(contact).sub(first.pos);
  if(away.lengthSq()<.00001)away.set(0,1,0);else away.normalize();
  s.pos.copy(first.pos).addScaledVector(away,first.radius+radius+.2);
  const inward=s.velocity.dot(away);
  if(inward<0){
    s.velocity.addScaledVector(away,-inward*1.16);
    if(inward< -14){hurtPlayer(s,Math.min(first.kind==='planet'?26:17,2-inward*.22),contact);
      emit(s,'collision',{kind:first.kind});s.message=first.kind==='rim'?'Gate impact. Line up with the center.':first.kind==='yard'?'Gantry strike. Steer between the light strips.':first.kind==='spire'?'Structure collision. Steer toward the valley.':first.kind==='planet'?'Surface proximity warning. Maneuver upward.':'Asteroid collision — hull and shields stressed.';}
  }
}
function collideTerrain(s){
  const radius=stats(s.shipId).radius,x=s.pos.x,z=s.pos.z;
  const surface=s.sector===0?islandSurfaceAt(x,z):{y:ridgeHeight(s.sector,x,z)};
  if(!surface||s.pos.y>=surface.y+radius)return;
  const {island}=surface;
  const height=(wx,wz)=>island?islandHeight(island.cx,island.cz,island.sx,island.sz,island.seed,ISLAND_RADIUS,ISLAND_LEVEL,wx-island.cx,wz-island.cz).y:ridgeHeight(s.sector,wx,wz);
  const sx=(height(x+2,z)-height(x-2,z))/4,sz=(height(x,z+2)-height(x,z-2))/4;
  away.set(-sx,1,-sz).normalize();
  s.pos.y=surface.y+radius+.2;
  const inward=s.velocity.dot(away);
  if(inward<0){
    s.velocity.addScaledVector(away,-inward*1.16);
    // Keep resolving the surface every tick. A continuous scrape should not
    // charge the initial impact damage again on every solver correction.
    if(inward< -14&&s.time>=s.nextGroundHit){
      s.nextGroundHit=s.time+.6;
      hurtPlayer(s,Math.min(26,2-inward*.22),s.pos);
      emit(s,'collision',{kind:'terrain'});s.message='Terrain collision — gain altitude.';
    }
  }
}
function updateShots(s,dt){
  for(let i=s.shots.length-1;i>=0;i--){
    const bullet=s.shots[i];bullet.life-=dt;
    if(bullet.life<=0){s.shots.splice(i,1);continue;}
    if(bullet.kind==="missile")guideShot(s,bullet,dt);
    bullet.prev.copy(bullet.pos);bullet.pos.addScaledVector(bullet.velocity,dt);
    let hit=null,best=Infinity;
    const friendly=bullet.team!=='enemy';
    if(!friendly&&s.hull>0){
      const t=segmentSphereT(bullet.prev,bullet.pos,s.pos,stats(s.shipId).radius+2);
      if(t<best){best=t;hit=s;}
    }
    for(const e of s.entities){
      if(e.dead||e.hull<=0||e.team==='neutral'||e.id===bullet.ownerId||e.id===bullet.pierced)continue;
      if(friendly?e.team!=='enemy':e.team!=='ally')continue;
      const t=segmentSphereT(bullet.prev,bullet.pos,e.pos,e.radius+(bullet.gun==='Flak'?7:1.2));
      if(bullet.gun==='Flak'&&t<best&&coverTime(s,bullet.prev.clone().lerp(bullet.pos,t),e.pos)<Infinity)continue;
      if(t<best){best=t;hit=e;}
    }
    const end=bullet.pos;
    if(s.mode==='story'){
      const wall=coverTime(s,bullet.prev,end);
      if(wall<Infinity&&wall<=best){
        effect(s,bullet.prev.clone().lerp(end,wall),'impact',bullet.team,.55,.2);
        s.shots.splice(i,1);continue;
      }
    }else if(s.sector>0&&(end.y<ridgeHeight(s.sector,end.x,end.z)||
       (Math.abs(end.x)>462&&s.bodies.some(o=>o.kind==='spire'&&segmentSphereT(bullet.prev,end,o.pos,o.radius)<best)))){
      s.shots.splice(i,1);
      continue;
    }
    if(!friendly&&!hit&&s.mode==='story'&&!bullet.passed){
      const distance=end.distanceToSquared(s.pos);
      if(distance<(s.ship.radius+16)**2&&distance>bullet.prev.distanceToSquared(s.pos)){
        if(s.dash?.ticks&&!s.arsenal.perfect){
          s.arsenal.perfect=1.4;s.heat=Math.max(0,s.heat-30);s.boost=Math.min(100,s.boost+12);
          emit(s,'break-lock');
        }
        bullet.passed=true;emit(s,'near-miss',{side:sideOf(s,bullet)});
      }
    }
    if(hit){
      const point=bullet.prev.clone().lerp(bullet.pos,best);
      if(hit===s)hurtPlayer(s,bullet.damage,point);
      else hurtEntity(s,hit,bullet.damage*(bullet.gun==='Plasma'&&hit.shield>0?1.45:bullet.gun==='Breaker'&&hit.shield<=0?2.4:1),point,bullet.ownerId);
      if(bullet.kind==='missile'||bullet.gun)impact(s,bullet,hit,point,operations);
      if(bullet.penetrations&&hit.shield===0&&hit.role!=='generator'){
        bullet.pierced=hit.id;bullet.penetrations--;bullet.damage*=.6;bullet.pos.copy(point);continue;
      }
      s.shots.splice(i,1);
    }
  }
}
function playerControl(s,keys,dt){
  const spec=s.ship;
  const cruise=key(keys,'cruise')&&!key(keys,'w','s')&&s.assist;
  const f=cruise?1:axis(keys,'w','s'),strafe=axis(keys,'d','a'),lift=axis(keys,'r','v');
  const pitch=axis(keys,'arrowup','arrowdown'),yaw=axis(keys,'arrowleft','arrowright'),roll=axis(keys,'q','e');
  const brake=key(keys,' ','space','spacebar');
  const trigger=key(keys,'fire','f','mouse0');
  let firing=trigger;
  let autoTarget=null;
  if((s.junior||(!trigger&&s.autoGuns))&&!s.docked){
    const forward=local.copy(FORWARD).applyQuaternion(s.q);
    let best=s.junior ? .72 : .96;
    for(const e of s.entities){
      if(e.team!=='enemy'||e.dead||e.hull<=0||e.pos.distanceToSquared(s.pos)>550*550)continue;
      const alignment=dir.copy(e.pos).sub(s.pos).normalize().dot(forward);
      if(alignment>best&&(s.mode!=='story'||coverTime(s,s.pos,e.pos)===Infinity)){best=alignment;autoTarget=e;}
    }
    if(autoTarget&&s.energy>18&&s.heat<80)firing=true;
  }
  // Separate cut-off and restart thresholds prevent rapid engine flicker
  // when a held boost recovers a fraction of one resource per tick.
  if(s.energy<=1||s.boost<=1||s.heat>=94)s.boostCooling=true;
  else if(s.energy>=20&&s.boost>=35&&s.heat<=75)s.boostCooling=false;
  const boost=key(keys,'shift','shiftleft','shiftright')&&f>0&&!brake&&!s.boostCooling;
  s.spool=clamp(s.spool+(boost?6:-4)*dt,0,1);
  s.boosting=boost;s.throttle=brake?0:Math.max(f,0);
  s.thrustAxes.set(brake?0:strafe,brake?0:lift,f);
  rotateShip(s,pitch,yaw,roll,dt);
  if(s.docked&&(f||strafe||lift||pitch||yaw||roll||firing)){s.docked=false;s.message='Departure cleared.';}
  if(!s.docked) {
    if(cruise&&!brake){
      // Chase a moving nose-relative velocity. Counterthrust is bounded so
      // rolling still carries the hull sideways through the turn.
      const speed=spec.speed*(s.gear===0?.38:s.gear===2?.92:.69);
      const goal=dir.set(strafe,lift,-1).normalize().applyQuaternion(s.q).multiplyScalar(speed);
      if(s.pilot.clearance){
        const x=s.pos.x+goal.x*.6,z=s.pos.z+goal.z*.6;
        const floor=s.sector?ridgeHeight(s.sector,x,z):islandSurfaceAt(x,z)?.y;
        if(Number.isFinite(floor))goal.y=Math.max(goal.y,Math.min(speed,(floor+spec.radius+16-s.pos.y)/.6));
      }
      s.velocity.add(goal.sub(s.velocity).clampLength(0,spec.thrust*(s.dash.ticks ? .55 : 2.2)*dt));
    }else thrustShip(s,f,strafe,lift,brake,dt);
    if(s.mode==='story')stepDash(s,brake,emit);
    if(s.sector===0){
      const ocean=STATIC_COLLIDERS[0][0],height=s.pos.distanceTo(ocean.pos)-ocean.radius;
      if(height<660){
        const density=clamp(1-height/660,0,1);
        s.velocity.multiplyScalar(1-.045*density*dt);
        if(!s.assist)s.velocity.addScaledVector(dir.copy(ocean.pos).sub(s.pos).normalize(),2.5*density*dt);
      }
    }
    oldPos.copy(s.pos);s.pos.addScaledVector(s.velocity,dt);
    collideWorld(s,oldPos);
    collideTerrain(s);
    s.speed=s.velocity.length();
    // Local gameplay boundary and emergency recovery; prevents precision loss or lost missions.
    if(s.pos.length()>5300||!Number.isFinite(s.pos.length())){
      s.pos.set(0,0,95);s.velocity.set(0,0,0);s.speed=0;s.message='Navigation boundary reached. Returned to sector entry.';
      emit(s,'recover');
    }
  }
  s.cooldown=Math.max(0,s.cooldown-dt);
  s.heat=clamp(s.heat+(boost?12:-9)*dt,0,100);
  s.energy=clamp(s.energy+(boost?-10:13)*dt,0,100);
  s.boost=clamp(s.boost+(boost?-19:11)*dt,0,100);
  if(s.mode==='story')stepArsenal(s,keys,dt,operations);
  if(s.loadout.gun==='Railgun'){
    s.arsenal.windup=firing&&s.cooldown<=0?(s.arsenal.windup||0)+dt:0;
    firing=s.arsenal.windup>=.38;
  }
  if(firing&&s.cooldown<=0&&s.energy>=5&&s.heat<96&&!s.docked){
    let fireDirection=FORWARD.clone().applyQuaternion(s.q).normalize();
    if(s.assist){
      const alignment=s.junior?.5:.925;
      let best=-Infinity;
      const intercept=new Vector3();
      for(const e of s.entities){
        if(e.team!=='enemy'||e.dead||e.hull<=0)continue;
        const distance=e.pos.distanceTo(s.pos);
        if(distance>620)continue;
        const lead=leadSeconds(s.mode,distance,s.loadout.gun);
        dir.copy(e.pos).sub(s.pos).addScaledVector(e.velocity,lead).normalize();
        const dot=dir.dot(fireDirection);
        if(dot<alignment)continue;
        const priority=(e===autoTarget||e.id===s.targetId) ? .08 : 0;
        if(dot+priority<=best)continue;
        if(s.mode==='story'&&coverTime(s,s.pos,e.pos)!==Infinity)continue;
        best=dot+priority;
        intercept.copy(dir);
      }
      if(best>-Infinity)fireDirection.lerp(intercept,s.junior?1:.97).normalize();
    }
    fireVolley(s,fireDirection,startShot);
    emit(s,'fire',{team:'player',ownerId:'player',pattern:s.pattern,gun:s.loadout.gun});
  }
  if(s.time-s.lastHit>4.5&&s.shield<100)s.shield=Math.min(100,s.shield+spec.shieldRegen*dt);
  if(key(keys,'x','scan')&&!s.scanning)scanTarget(s);
  if(key(keys,'c','dock')&&!s.docked)dock(s);
}
function updateEntities(s,dt){
  s.attackSlots=0;s.covered=false;
  for(let i=s.entities.length-1;i>=0;i--){
    const e=s.entities[i];
    if(e.role==='support'&&(e.dead||e.expires<=s.time))s.entities.splice(i,1);
  }
  if(s.signals)moveSignalShip(s,dt);
  for(const e of s.entities) {
    if(e.dead||e.hull<=0)continue;
    if(e===s.signals?.ship)continue;
    if(e.role==='torpedo'){
      const start=e.pos.clone();
      steerTo(e,e.tracking.pos,44,dt,90);
      if(s.mode==='story'&&coverTime(s,start,e.pos)<Infinity){
        e.hull=0;
        continue;
      }
      if(e.pos.distanceTo(e.tracking.pos)<32){
        hurtEntity(s,e.tracking,115,e.pos,e.id);
        e.dead=true;e.hull=0;
        effect(s,e.pos,'explosion','enemy',2,1);
      }
      continue;
    }
    if(e.team==='enemy'){
      const spec=ENEMY_STATS[e.shipId]||ENEMY_STATS.wraith;
      // Protect/escort missions draw some threat toward allies; enemy types have distinct roles.
      const protectedAlly=s.entities.find(a=>a.team==='ally'&&['escort','carrier','shuttle'].includes(a.role)&&!a.dead&&a.hull>0);
      const target=protectedAlly&&(e.role==='bomber'||(e.role==='capital'&&Math.floor(s.missionElapsed/7)%2===0))?protectedAlly:s;
      diff.copy(target.pos).sub(e.pos);const distance=diff.length();
      if(e.role==='generator'||(e.role==='boss'&&s.bossPhase===1)){
        targetV.set(0,0,0);
      }else if(e.guard && (distance>470||e.recallUntil>s.missionElapsed)){
        targetV.copy(e.guard).sub(e.pos).clampLength(0,e.recallUntil>s.missionElapsed?spec.speed:20);
      }else if(s.mode!=='story'&&distance>420&&e.spawn.distanceTo(s.pos)>465){ // Optional patrols until approached.
        targetV.copy(e.spawn).sub(e.pos).clampLength(0,18);
      } else{
        dir.copy(diff).normalize();
        const lateral=away.crossVectors(dir,UP).normalize();
        const standOff=({drone:60,lancer:90,battery:295,sniper:335,bulwark:130,tender:275,warden:250,jammer:195})[e.variant]||spec.preferred;
        const response=clamp((distance-standOff)*.75,-24,spec.speed*s.difficultyRules.enemySpeed);
        targetV.copy(dir).multiplyScalar(response)
          .addScaledVector(lateral,Math.sin(s.missionElapsed*.75+e.spawn.x*.02)*(e.variant==="lancer"?42:Math.min(spec.speed*.20,12)));
        for(const other of s.entities){
          if(other===e||other.dead||other.hull<=0)continue;
          center.copy(e.pos).sub(other.pos);const d=center.length(),safe=e.radius+other.radius+13;
          if(d>.1&&d<safe)targetV.addScaledVector(center.normalize(),(safe-d)*1.2);
        }
      }
      // Fighters weave under fire and turn faster than bombers and capital ships.
      if(e.role==='interceptor' && distance<300){
        const bank = Math.sin(s.missionElapsed*1.1+e.spawn.z);
        targetV.y+=bank*12;
        targetV.addScaledVector(away.crossVectors(diff,UP).normalize(),bank*14);
      }
      if(s.mode==='story')steerAttack(s,e,distance,diff,targetV,spec.speed);
      e.velocity.add(targetV.sub(e.velocity).clampLength(0,spec.speed*1.35*dt));
      e.velocity.clampLength(0,spec.speed*s.difficultyRules.enemySpeed);e.pos.addScaledVector(e.velocity,dt);
      e.q.rotateTowards(aimQuaternion(e.pos,target.pos,wantedQ),dt*spec.turn).normalize();
      e.cooldown=Math.max(0,e.cooldown-dt);
      if(s.mode==='story'?attackWindow(s,e,target,dt,emit):e.cooldown<=0&&distance<385&&s.hull>0){
        dir.copy(target.pos).sub(e.pos).addScaledVector(target.velocity||V(),distance/hostileShotSpeed(e)).normalize();
        const forward=local.copy(FORWARD).applyQuaternion(e.q);
        if(forward.dot(dir)>.86){
          // Telegraph cadence and slight spread: pilots can evade rather than be perfect targets.
          dir.add(V((rand(s)-.5)*.12,(rand(s)-.5)*.12,(rand(s)-.5)*.04)).normalize();
          if((e.variant==='battery'||e.command&&e.phase>=2)&&target===s){
            const rocket=startShot(s,e,dir,'enemy',1.4,null,0,'#ff5b36');
            if(rocket){
              Object.assign(rocket,{kind:'missile',seek:'player',trail:[]});
              rocket.velocity.setLength(172);emit(s,'lock');
            }
          }else if(s.mode==='story'&&['capital','boss'].includes(e.role)){
            const across=away.crossVectors(dir,UP).normalize();
            const phase=e.role==='boss'?Math.sin(s.missionElapsed*1.6)*.11:0;
            for(const lane of [-1,0,1])startShot(s,e,center.copy(dir).addScaledVector(across,phase+.09*lane).normalize(),'enemy',.55);
          }else if(e.variant==='sniper'){
            startShot(s,e,dir,'enemy',1.6,null,0,'#ff89cc');
          }else startShot(s,e,dir,'enemy',e.variant==='drone' ? .45 : e.variant ? .75 : 1);
          e.cooldown=spec.cooldown*(e.variant==='sniper'?2:e.command&&e.phase===3?.65:1)*s.difficultyRules.enemyCooldown*(e.role==='boss'&&s.bossPhase===3?.66:1)*(0.85+rand(s)*.3);
        }
      }
    } else if(e.role==='escort'&&!e.arrived){
      steerTo(e,e.destination,e.waiting?0:31,dt);
      if(e.pos.distanceTo(e.destination)<.12){
        e.arrived=true;
        e.velocity.set(0,0,0);
        emit(s,'escort-arrived');
      }
    } else if(e.role==='support'){
      if(s.time>=e.expires){e.dead=true;continue;}
      center.set(e.side*26,4,9).applyQuaternion(s.q).add(s.pos);
      steerTo(e,center,Math.min(195,center.distanceTo(e.pos)*3+s.velocity.length()),dt,200);
    } else if(e.role==='wingmate'){
      const leader=s.entities.find(a=>a.role==='escort');
      if(leader)steerTo(e,center.copy(leader.pos).add(wingOffset),60,dt);
    } else if(e.role==='patrol'){
      diff.copy(e.spawn).sub(e.pos);
      e.velocity.lerp(diff.clampLength(0,18),Math.min(1,dt*1.2));e.pos.addScaledVector(e.velocity,dt);
    }
    clearRidges(s,e);
    if(e.team==='ally'&&e.role!=='escort'){ // Wingmen and carriers apply cover fire.
      e.cooldown=Math.max(0,e.cooldown-dt);
      let hostile=null,best=360*360;
      for(const h of s.entities){const d=e.pos.distanceToSquared(h.pos);if(h.team==='enemy'&&h.role!=='torpedo'&&!h.dead&&h.hull>0&&d<best){hostile=h;best=d;}}
      if(hostile&&e.cooldown<=0){
        dir.copy(hostile.pos).sub(e.pos).normalize();
        e.q.slerp(aimQuaternion(e.pos,hostile.pos,wantedQ),Math.min(1,dt*2.0));startShot(s,e,dir,'ally');e.cooldown=e.role==='support'?1.55:2.5+rand(s)*1.5;
      }
    }
    // Resolve player-ship contact. Only one contact damage pulse until separated.
    if(s.hull>0){
      away.copy(s.pos).sub(e.pos);const distance=away.length(),radius=stats(s.shipId).radius+e.radius;
      if(distance<radius&&e.role!=='escort'){
        if(distance<.001)away.set(0,1,0);else away.multiplyScalar(1/distance);
        s.pos.copy(e.pos).addScaledVector(away,radius+.2);
        const toward=s.velocity.dot(away);if(toward<0)s.velocity.addScaledVector(away,-toward*1.2);
        if(!e.contact&&e.team==='enemy'){hurtPlayer(s,Math.min(11,3+Math.abs(toward)*.08),s.pos);emit(s,'collision',{targetId:e.id});s.message='Collision warning.';}
        e.contact=true;
      }else e.contact=false;
    }
  }
}
function updateBoss(s){
  if(chooseMission(s)?.kind!=='boss')return;
  const boss=s.entities.find(e=>e.id==='eclipse-boss');
  if(!boss||s.entities.some(e=>e.role==='generator'&&e.hull>0))return;
  if(s.bossPhase===1&&(boss.shield<=0||boss.hull<=0)){
    s.bossPhase=boss.phase=2;
    s.message='Veyr: You’ve killed life support on my command deck. How many of my crew will you sacrifice to save yours?';
    // Preserve actual player damage; if forced down to zero before phase progression, expose next phase with modest hull.
    if(boss.hull<=0)boss.hull=110;
    for(const side of [-1,1])spawnEnemy(s,'wraith',[boss.pos.x+side*125,boss.pos.y+side*35,boss.pos.z-30]);
    emit(s,'boss-phase',{phase:2});effect(s,boss.pos,'shield','enemy',3,1.0);
  } else if(s.bossPhase===2&&boss.hull<=105){
    s.bossPhase=boss.phase=3;
    if(boss.hull<=0)boss.hull=45;
    s.message='Vale: Escape pods are clear. Hit the exposed reactor before Veyr can jump.';
    emit(s,'boss-phase',{phase:3});effect(s,boss.pos,'damage','enemy',3,1.0);
  }
}
function finishEntities(s){
  for(const e of s.entities){
    if(e.dead||e.hull>0)continue;
    e.hull=0;e.dead=true;e.disabled=true;e.velocity.set(0,0,0);
    effect(s,e.pos,'explosion',e.team,e.role==='boss'?5:e.radius/8+.78,1.3);
    emit(s,'destroyed',{side:sideOf(s,e),targetId:e.id,shipId:e.shipId,team:e.team,ownerId:e.hitBy});
    if(e.role==='generator'){
      const other=s.entities.find(unit=>unit.role==='generator'&&unit.hull>0);
      if(other){
        s.message='One shield link down. The remaining generator is calling its guard back.';
        const guard=s.entities.find(unit=>unit.guard===other.pos&&unit.hull>0);
        if(guard){guard.cooldown=0;guard.recallUntil=s.missionElapsed+4;}
      }else s.message='Both links down. Fire on the Eclipse.';
    }
    if(e.team==='enemy'){
      s.kills++;s.missionKills++;
      awardSalvage(s,e);
      dropCell(s,e);
      if(s.mode!=='story'){s.credits+=35;s.message='Hostile defeated. +35 credits.';}
    }
  }
  // Preserve disabled entries for mission checks; renderer should skip dead or hull<=0.
}
function updateScan(s,dt){
  if(!s.scanning)return;
  const t=s.landmarks.find(l=>l.id===s.scanId);
  if(!t||s.pos.distanceTo(t.pos)>t.radius+25){s.scanning=false;s.scanProgress=0;s.message='Scan interrupted. Return to scan range and restart the scan.';return;}
  s.scanProgress=clamp(s.scanProgress+dt/1.6,0,1);
  if(s.scanProgress>=1-1e-8){
    s.scanProgress=1;s.scanning=false;s.scanned.add(t.id);
    const discovery=SECTORS[s.sector].id+':'+t.id;
    if(!s.discoveries.includes(discovery)){s.discoveries.push(discovery);if(s.mode!=='story')s.credits+=85;}
    s.message=t.name+' survey complete.';s.manualTarget=false;
    effect(s,t.pos,'scan','ally',4,1.2);emit(s,'scan',{landmarkId:t.id});
  }
}
function fail(s,message){
  if(s.missionStatus!=='active')return;
  s.status=s.missionStatus='failed';s.message=message;s.boosting=false;s.throttle=0;
  emit(s,'failure',{reason:message});
}
function success(s){
  if(s.missionStatus!=='active')return;
  const mission=chooseMission(s);if(!mission)return;
  if(mission.id==='shadows')s.storyChoices.shadows=s.alarmsRaised?'traced':'ghost';
  if(mission.id==='first-flight'&&s.linOutcome)s.storyChoices['first-flight']=s.linOutcome;
  if(s.gatePolicy)s.storyChoices.gateway=s.gatePolicy;
  if(s.signals)s.storyChoices['lost-signals']=s.signals.route;
  s.status=s.missionStatus='success';s.objectiveProgress=s.objectiveTotal;
  if(!s.completedMissions.includes(mission.id)){s.completedMissions.push(mission.id);s.credits+=mission.reward;s.missionRewarded=true;}
  const bit=1<<s.missionIndex;
  if(!(s.pilot.chapters&bit)){s.pilot.chapters|=bit;s.pilot.stars+=3;s.chapterStars=3;}
  s.message=s.missionIndex===MISSIONS.length-1?'Helion Gateway liberated. Campaign complete.':'Mission accomplished. Return to command to continue.';
  emit(s,'mission-success',{missionId:mission.id,reward:s.missionRewarded?mission.reward:0,chapter:mission.chapter});
}
const operations={spawnEnemy,createEntity,success,fail,effect,emit,startShot,hurtEntity};
function missionUpdate(s,dt){
  if(s.hull<=0){s.hull=0;effect(s,s.pos,'explosion','player',2.5,1.4);fail(s,'Your spacecraft has been disabled. Retry from the mission checkpoint.');return;}
  const m=chooseMission(s);
  if(!m){s.objectiveProgress=s.discoveries.length;return;}
  if(m.id!=='lost-signals')return updateOperation(s,m,dt,operations);
  if(s.signals)return updateSignals(s,dt,spawnEnemy,fail,success);
  if(s.scanned.has(m.landmark)){
    s.status=s.missionStatus='decision';
    s.boosting=false;
    s.message='Two signals recovered. Choose which one to follow.';
  }
  s.objectiveProgress=s.scanProgress;
}
function onCell(s,pickup,cell){
  if(s.mode!=='story')s.message=cell.name+' collected. '+cell.effect+' for '+cell.seconds+' seconds.';
  effect(s,pickup.pos,'scan','ally',2,.7);
  emit(s,'powerup',{powerupId:pickup.id,kind:pickup.kind,duration:cell.seconds});
}
function tickGame(s,keys,dt){
  s.tick++;s.time+=dt;

  if(!s.arsenal)resetArsenal(s);
  s.links??=[];
  for(let i=s.links.length-1;i>=0;i--)if((s.links[i].life-=dt)<=0)s.links.splice(i,1);
  collectCells(s,dt,onCell);
  for(let i=s.effects.length-1;i>=0;i--){s.effects[i].life-=dt;if(s.effects[i].life<=0)s.effects.splice(i,1);}
  if(s.hull<=0&&s.missionStatus==='active')missionUpdate(s,dt);
  if(s.missionStatus!=='active')return;
  s.missionElapsed+=dt;
  if(s.missionIndex===0&&s.leg===7){
    // The suspended wreck drops across the exit. Its time and collision
    // shell come from the same fixed clock in every graphics setting.
    const wreck=s.plates.find(p=>p.finish==='wreck');
    if(wreck){
      wreck.pos.y=wreckHeight(s.legTime);
      if(Math.floor(s.legTime*2)!==Math.floor((s.legTime+dt)*2)){
        const spark=wreck.pos.clone();
        spark.x+=Math.sin(s.legTime*13)*110;spark.y-=17;
        effect(s,spark,'explosion','enemy',3,1);
        emit(s,'collision',{kind:'collapse'});
      }
    }
  }
  s.previousPosition?.copy(s.pos);
  if(s.hull>0){if(s.mode==='story')stepFleet(s,operations);playerControl(s,keys,dt);updateEntities(s,dt);updateShots(s,dt);updateBoss(s);finishEntities(s);updateScan(s,dt);}
  missionUpdate(s,dt);refreshTarget(s);
  updateFocus(s);
  s.speed=s.velocity.length();
}
/**
 * Advance time with fixed simulation steps. Accepts Set<string>, string[] or
 * key=>boolean object. Controls W/S strafe A/D, lift R/V, roll Q/E, arrows pitch/yaw,
 * shift boost, space brake, F / fire weapon, X scan, C dock.
 * Call aimMouse/cycleTarget separately. Returns events produced during this call.
 */
export function stepGame(s,input,dt=FIXED_STEP){
  if(!s||s.paused||s.missionStatus!=='active')return [];
  s._events=[];
  const keys=normalizedKeys(input);
  s._acc+=clamp(finite(Number(dt),FIXED_STEP),0,.2);
  let n=0;
  while(s._acc>=FIXED_STEP-1e-10&&n<24&&s.missionStatus==='active'){
    s._acc=Math.max(0,s._acc-FIXED_STEP);tickGame(s,keys,FIXED_STEP);n++;
  }
  return s._events;
}
/** Plain HUD snapshot consumed by React, no Three.js references. */
export function getSnapshot(s){
  const m=chooseMission(s),protectedEntity=s.entities.find(e=>['escort','carrier','shuttle'].includes(e.role));
  const landmark = missionScanLandmark(s);
  const distance = landmark && s.pos.distanceTo(landmark.pos);
  const survey = landmark ? {
    name: landmark.name, distance, range: scanRange(landmark),
    inRange: distance <= scanRange(landmark)
  } : null;
  let signal = null;
  if(s.signals){
    const {ship} = s.signals;
    const relative = ship.pos.clone().sub(s.pos).applyQuaternion(s.q.clone().invert());
    const behind = relative.z > 0;
    const bearing = behind ? (relative.x < 0 ? -1 : 1) * Math.PI/2 : Math.atan2(relative.x, relative.y);
    signal = {name:ship.name,distance:relative.length(),bearing,behind};
  }
  const guide=s.guide && !s.signals && !survey ? {
    name:s.guide.name||stats(s.guide.shipId).name,
    distance:Math.ceil(s.guide.pos.distanceTo(s.pos))
  }:null;

  return {guide,signal,shipId:s.shipId,shipName:stats(s.shipId).name,mode:s.mode,sector:s.sector,sectorName:SECTORS[s.sector].name,
    combat:s.mode==='story'?{...combatHUD(s),...tacticsHUD(s)}:null,
    linChoice:s.mode==='story'&&s.missionIndex===0&&s.leg===3&&!s.linOutcome?(s.divert?'wing':'shield'):null,
    difficulty:s.difficulty,powerups:s.powerups.map(p=>({id:p.id,kind:p.kind,pos:p.pos.toArray()})),weaponBoostSeconds:s.weaponBoostSeconds,
    time:s.time,speed:s.speed,hull:s.hull,shield:s.shield,energy:s.energy,heat:s.heat,boost:s.boost,boosting:s.boosting,boostCooling:s.boostCooling,throttle:s.throttle,assist:s.assist,
    missionIndex:s.missionIndex,missionStatus:s.missionStatus,status:s.missionStatus,mission:m,missionTitle:m?.title||'',
    objective:s.objective,objectiveProgress:s.objectiveProgress,objectiveTotal:s.objectiveTotal,message:s.message,
    targetId:s.targetId,targetName:s.targetName,targetDistance:s.target?s.pos.distanceTo(s.target):null,
    distance:s.target?s.pos.distanceTo(s.target):null,enemyCount:s.entities.filter(e=>e.team==='enemy'&&!e.dead&&e.hull>0).length,
    survey, canScan:s.signals ? false : survey ? survey.inRange : s.landmarks.some(l=>s.pos.distanceTo(l.pos)<=scanRange(l)&&!s.scanned.has(l.id)),canDock:canDock(s),
    scanning:s.scanning,scanProgress:s.scanProgress,docked:s.docked,credits:s.credits,kills:s.kills,
    discoveries:[...s.discoveries],completedMissions:[...s.completedMissions],bossPhase:s.bossPhase,paused:s.paused,
    allyHull:protectedEntity?100*protectedEntity.hull/protectedEntity.maxHull:null};
}
export const snapshot=getSnapshot;
