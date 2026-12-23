import {approachWing,beginWings,updateWings,sorties} from './novaWings.js';
import {stackWidth,tacticalSites,resetTactics,stepDash,tacticsHUD,gateRim,coverTime,attackWindow,steerAttack,sideOf,segmentSphereT,gateway} from './novaTactics.js';
// VOIDROIT — independent, deterministic fixed-step gameplay simulation.
// Positions/speeds/combat values are fictional compressed gameplay units, not real astronomy.
import {Vector3, Quaternion, Matrix4} from 'three';
import {ridgeSites,ridgeHeight,islandHeight,islandSurfaceAt,ISLAND_RADIUS,ISLAND_LEVEL} from './novaTerrain.js';

import {pilotProfile,equippedStats,surfacePort,advanceTransit,moveRover,prepareRace,guideRace,scoreRace} from './novaAdventure.js';
import {confirmKill,soloFlight,combatRate,collectCells,combatHUD,dropCell,fireVolley,resetCombat,updateFocus} from './novaCombat.js';
import {startOperation,updateOperation} from './novaCampaign.js';
import {rotateShip, thrustShip, steerTo} from './novaMotion.js';
import {signalRoute, startSignals, moveSignalShip, updateSignals} from './novaSignals.js';

export const FIXED_STEP = 1 / 60;
export const playerShotSpeed = mode => mode==='multiplayer' ? 260 : 440;
export const leadSeconds = (mode, distance) => distance / playerShotSpeed(mode);
export const SECTORS = [
  {id:'elysium',name:'Elysium',description:'Aurora homeworld and orbital evacuation corridor.'},
  {id:'vesper',name:'Vesper Reach',description:'Asteroid passages, research signals and a Dominion relay.'},
  {id:'helion',name:'Helion Gateway',description:'Deep-space fleet theater and the ancient transit gate.'},
];
export const STORY_CAST = Object.freeze({
  lin:{name:'Lin Orra',role:'Ridge rescue pilot',color:'#ffc976',bio:'Grounded at East saddle with the last charged flight battery.'},
  vale:{name:'Captain Mira Vale',role:'Aurora fleet commander',color:'#79dfe3',bio:'Keeps the scattered defense fleet together.'},
  tal:{name:'Tal Renn',role:'Evacuation pilot',color:'#f5bb83',bio:'Flies civilians through the blockade.'},
  iona:{name:'Iona Kest',role:'Engineer and wingmate',color:'#a7d5ff',bio:'Knows every weak seam in a starship.'},
  sera:{name:'Dr. Sera Quill',role:'Gateway scientist',color:'#c7bbff',bio:'Follows the ancient signal through Vesper Reach.'},
  kade:{name:'Kade Rusk',role:'Dominion defector',color:'#e4a6a1',bio:'Offers a dangerous route inside enemy lines.'},
  veyr:{name:'Commander Veyr',role:'Dominion fleet leader',color:'#ff8d78',bio:'Intends to control every passage through Helion.'},
});
export const MISSIONS = [
  {id:'first-flight',title:'First Flight',kind:'combat',sector:0,reward:200,voices:['vale','iona','lin'],
    stages:['Stop scouts', 'Restore 4 masts', 'Save Aurora'],
    description:'Two scouts are mapping the shelter on Elysium. Lin Orra took off to warn the families. Only her distress signal came back.',
    briefing:'Vale: “Follow the red brackets and hold Fire. Then take the ridge route to wake the alarm masts. The colonies need time to run.”',
    objective:'Stop both scouts before they expose the shelter',outcome:'The warning reaches four settlements. Tal is waiting for you at the launch field.'},
  {id:'invasion',title:'The Invasion',kind:'escort',sector:0,reward:300,voices:['tal','vale'],
    stages:['Cover Tal', 'Collect Haven', 'Escort both home'],
    description:'A second transport is stranded beyond the islands. Tal will lead you to it.',
    briefing:'Tal: “Stay within 420 units. Kill the bombers first. If either transport goes down, the families aboard go with it.”',
    objective:'Protect Tal on the way to Haven',outcome:'Both crews reach Aurora. A survivor identifies a listening post behind the Vesper blockade.'},
  {id:'shadows',title:'Into the Shadows',kind:'breakthrough',sector:1,reward:400,landmark:'beacon',voices:['iona','vale'],
    stages:['Loop 3 sensors', 'Stop Ravager', 'Reach beacon'],
    description:'The blockade is listening for engines. Slip past all three receivers undetected and Sera can reuse their access code during the siege upload.',
    briefing:'Iona: “Slow to 100 or less before you come within 500 units of each receiver. One alarm burns the code. Take out the blockade lead.”',
    objective:'Approach the first sensor below 100',outcome:'The passage opens. A fragment of Sera’s distress call comes through on the civilian frequency.'},
  {id:'lost-signals',title:'Lost Signals',kind:'scan',sector:1,reward:450,landmark:'beacon',voices:['sera','iona'],
    stages:['Scan wreck', 'Choose a signal', 'Secure survivors or intel'],
    description:'The research vessel is wrecked. Its recorder holds two distress signatures on the same frequency.',
    briefing:'Sera: “Brake near the distress beacon and scan it. If we can separate those signals, we might still reach the survivors.”',
    objective:'Scan the wreck’s distress beacon',outcome:'Sera isolates the Dominion’s command frequency. Only a defector knows the relay codes.'},
  {id:'enemy-lines',title:'Behind Enemy Lines',kind:'scan',sector:1,reward:550,landmark:'relay',voices:['kade','iona','sera'],
    stages:['Choose cover', 'Scan relay', 'Upload 3 packets'],
    description:'The Leviathan is flying into an ambush. Steal the attack coordinates and send them back through three uplinks.',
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
function clearRidges(s,e){
  if(s.mode==='story')for(const c of s.bodies){
    if(c.kind!=='rim'&&c.kind!=='spire')continue;
    const margin=e.radius+c.radius;
    if(e.pos.distanceToSquared(c.pos)>=margin*margin)continue;
    const normal=center.subVectors(e.pos,c.pos).normalize();
    if(!normal.lengthSq())normal.set(0,1,0);
    e.pos.copy(c.pos).addScaledVector(normal,margin);
    e.velocity.addScaledVector(normal,-Math.min(0,e.velocity.dot(normal)));
  }
  if(!s.sector||s.mode==='multiplayer')return;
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
  const mission=chooseMission(s), purpose=!s.battle&&mission?.landmark?s.landmarks.find(l=>l.id===mission.landmark):null;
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
  s.battle=null;
  s.race=null;s.transit=null;s.surface=null;s.chapterStars=0;
  s.port=s.mode==='free'?surfacePort(s.sector):null;
  const moon=s.port?.moon;
  s.bodies=moon?[...STATIC_COLLIDERS[s.sector],{pos:moon.pos,radius:moon.r,kind:'planet'}]:STATIC_COLLIDERS[s.sector];
  s.ship=equippedStats(stats(s.shipId),s.pilot);
  s.bank=0;s.spool=0;s.angularVelocity=V();s.aimOffset=V();s.thrustAxes=V();
  const mission=chooseMission(s);
  s.entities=[];s.shots=[];s.effects=[];s.landmarks=LANDMARK_DATA[s.sector].map(l=>({...l,pos:V(...l.pos)}));
  s.scanned=new Set();s.scanning=false;s.scanProgress=0;s.scanId=null;
  s.missionKills=0;s.bossPhase=1;s.targetId=null;s.target=null;s.targetName='';s.manualTarget=false;
  s.objectiveProgress=0;s.objectiveTotal=0;s.status='active';s.missionStatus='active';
  s.missionElapsed=0;s.missionRewarded=false;s.docked=false;s.paused=false;
  s.hull=100;s.shield=100;s.maxHull=100;s.maxShield=100;s.energy=100;s.heat=0;
  s.nextGroundHit=0;
  s.cooldown=0;s.lastHit=-100;s.boost=100;s.boosting=false;s.boostCooling=false;s.throttle=0;s.speed=0;
  s.focusEnabled??=soloFlight(s);
  s.flightBudget=0;
  resetCombat(s);
  resetTactics(s);
  if(mission){
    s.bodies=[...s.bodies];
    if(mission.kind==='arrival')s.bodies.push(...gateRim());
    addSiteBodies(s.bodies,s.sector,tacticalSites(s.sector));
    s.previousPosition=s.pos.clone();
  }
  s.velocity.set(0,0,0);s.pos.set(0,0,95);s.q.identity();
  s._acc=0;s.rng=(0xDEADBEEF^((s.sector+1)*10037)^((s.missionIndex+1)*11771))>>>0;
  if(s.mode==='race'){
    prepareRace(s,createEntity);
    return;
  }
  if(s.mode==='free'&&s.universe===2){
    s.objective='Survey the quiet sector or land to collect samples';
    s.message='Universe 02 · No patrols detected.';
  }else if(!mission){
    createEntity(s,'horizon','ally',[-115,-16,-140],'patrol');
    createEntity(s,'spectre','ally',[125,20,-170],'patrol');
    squad(s,[['wraith',-200,70,-540],['wraith',190,-40,-650]]);
    s.objective='Explore the sector, scan landmarks or engage optional patrols';
    s.message='Free flight. Survey nearby coordinates or engage Dominion patrols.';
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
  if(s.combatRoute===mission?.id&&sorties[s.combatRoute]?.plan&&!s.signals){
    beginWings(s,spawnEnemy,s.combatRoute);
    updateWings(s,0,spawnEnemy,success);
  }
  refreshTarget(s);
}
/**
 * Create local game state. Mutable Three.Vector3/Quaternion objects.
 * shipId is a SHIP_STATS key. Race uses the chapter argument as a course index.
 * Forward is local -Z. sector indices 0..2. HUD hull/shield/energy/heat 0..100.
 */
export function createGame(shipId='spectre',mode='story',missionIndex=0,storyChoices={},difficulty='medium',profile={}){
  if(!SHIP_STATS[shipId])shipId='spectre';
  difficulty=DIFFICULTY[difficulty]?difficulty:'medium';
  const index=quantizeMission(missionIndex),story=mode==='story';
  const pilot=pilotProfile(mode==='multiplayer'?{}:profile);
  if(pilot.junior)difficulty='easy';
  const s={shipId,pilot,junior:pilot.junior,mode:story?'story':mode==='race'?'race':mode==='multiplayer'?'multiplayer':'free',
    universe:1,arrival:0,missionIndex:index,sector:story?MISSIONS[index].sector:mode==='race'?sectorIndex(missionIndex):0,time:0,tick:0,credits:0,kills:0,
    discoveries:[],completedMissions:[],pos:V(),q:new Quaternion(),velocity:V(),speed:0,
    objectId:0,eventId:0,rng:1,_acc:0,_events:[],assist:true,ship:stats(shipId),difficulty,difficultyRules:DIFFICULTY[difficulty],storyChoices:story?normalizeStoryChoices(storyChoices):{}};
  Object.defineProperty(s,'vel',{get(){return this.velocity;},enumerable:false});
  setEncounter(s);
  return s;
}
/** Select an unlocked mission (UI may filter); resets local flight/encounter. */
export function beginSortie(s,battery='shield'){
  const id=chooseMission(s)?.id;
  if(!sorties[id]||s.signals||s.missionElapsed||s.missionStatus!=='active')return false;
  s.combatRoute=id;
  s.battery=battery==='wing'?'wing':'shield';
  setEncounter(s);
  return true;
}

export function startPatrol(s){
  if(s.mode!=='free'||s.universe!==1||s.surface||s.transit||s.missionStatus!=='active'||(s.battle&&!s.battle.done))return false;
  beginWings(s,spawnEnemy);
  updateWings(s,0,spawnEnemy,success);
  refreshTarget(s);
  return true;
}

export function selectMission(s,index){
  if(!s||s.mode!=='story')return false;
  s.combatRoute=null;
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
  const patrol=s.mode==='free'&&s.battle&&!s.battle.done;
  setEncounter(s,s.signals?.route);
  return patrol?startPatrol(s):true;
}
export const resetGame=retryMission;
// Skip only the cinematic. Reuse the crossing exactly once without advancing flight time.
export function skipJump(s){
  if(s.mode!=='free'||s.transit?.kind!=='jump')return false;
  advanceTransit(s,s.transit.duration-s.transit.elapsed,selectSector);
  s.arrival=0;
  return true;
}
export function selectSector(s,index){
  if(s.mode==='story'&&s.missionStatus!=='complete')return false;
  if(s.mode==='story')s.mode='free';
  s.sector=sectorIndex(index);setEncounter(s);s.message='Sector reached. Flight systems online.';return true;
}
export function changeShip(s,id){
  if(!SHIP_STATS[id])return false;
  s.shipId=id;s.ship=equippedStats(stats(id),s.pilot);s.message=s.ship.name+' ready.';return true;
}
export function cycleTarget(s){
  const list=s.entities.filter(e=>e.team==='enemy'&&!e.dead&&e.hull>0);
  if(s.battle&&!s.battle.done){
    if(!list.length)return null;
  }else if(s.mode==='story'&&s.missionIndex===3){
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
  if (!s.battle && !s.signals && mission?.kind === 'scan' && !s.scanned.has(mission.landmark)) return s.landmarks.find(l => l.id === mission.landmark);
}
export function scanTarget(s){
  if((s.battle&&!s.battle.done)||s.signals||s.missionStatus!=='active'||s.hull<=0)return false;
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
    prev:origin.clone(),velocity:targetDir.clone().multiplyScalar(player?playerShotSpeed(s.mode):320),
    kind:team==='enemy'?'plasma':'bolt',damage:spec.damage*damageScale*(player?(s.weaponBoostSeconds>0?WEAPON_BOOST_MULTIPLIER:1):team==='enemy'?s.difficultyRules.enemyDamage:1),life:2.9};
  if(s.shots.length>=200)s.shots.shift();
  if(soloFlight(s))effect(s,origin,'muzzle',team,2,.09);
  s.shots.push(shot);if(!player)emit(s,'fire',{team,ownerId:shot.ownerId,side:sideOf(s,owner)});
}
function hurtPlayer(s,amount,pos){
  if(s.junior||s.race)return;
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
  if(ownerId==='player'&&soloFlight(s))s.hitTicks=9;
  e.hitBy=ownerId;
  emit(s,'hit',{targetId:e.id,damage:amount,shield:absorb>0});
}
// Retract the camera boom at intervening rocks and planet shells. Raise it
// over nearby structures when a ship is within their navigation radius.
export function cameraClearance(s, position) {
  for(const body of s.bodies||STATIC_COLLIDERS[s.sector]){
    const t=segmentSphereT(s.pos,position,body.pos,body.radius+2);
    if(t<1)position.lerp(s.pos,1-t);
  }
  if(s.sector>0&&s.mode!=='multiplayer')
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
  if(!first)return;
  const contact=previous.clone().lerp(s.pos,best);
  away.copy(contact).sub(first.pos);
  if(away.lengthSq()<.00001)away.set(0,1,0);else away.normalize();
  s.pos.copy(first.pos).addScaledVector(away,first.radius+radius+.2);
  const inward=s.velocity.dot(away);
  if(inward<0){
    s.velocity.addScaledVector(away,-inward*1.16);
    if(inward< -2){hurtPlayer(s,Math.min(first.kind==='planet'?26:17,2-inward*.22),contact);
      emit(s,'collision',{kind:first.kind});s.message=first.kind==='rim'?'Gate impact. Line up with the center.':first.kind==='spire'?'Structure collision. Steer toward the valley.':first.kind==='planet'?'Surface proximity warning. Maneuver upward.':'Asteroid collision — hull and shields stressed.';}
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
    if(inward< -2&&s.time>=s.nextGroundHit){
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
    bullet.prev.copy(bullet.pos);bullet.pos.addScaledVector(bullet.velocity,dt);
    let hit=null,best=Infinity;
    const friendly=bullet.team!=='enemy';
    if(!friendly&&s.hull>0){
      const t=segmentSphereT(bullet.prev,bullet.pos,s.pos,stats(s.shipId).radius+2);
      if(t<best){best=t;hit=s;}
    }
    for(const e of s.entities){
      if(e.dead||e.hull<=0||e.team==='neutral'||e.id===bullet.ownerId)continue;
      if(friendly?e.team!=='enemy':e.team!=='ally')continue;
      const t=segmentSphereT(bullet.prev,bullet.pos,e.pos,e.radius+1.2);
      if(t<best){best=t;hit=e;}
    }
    const end=bullet.pos;
    if(s.mode==='story'||s.battle){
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
        bullet.passed=true;emit(s,'near-miss',{side:sideOf(s,bullet)});
      }
    }
    if(hit){
      const point=bullet.prev.clone().lerp(bullet.pos,best);
      if(hit===s)hurtPlayer(s,bullet.damage,point);
      else hurtEntity(s,hit,bullet.damage,point,bullet.ownerId);
      s.shots.splice(i,1);
    }
  }
}
function playerControl(s,keys,dt){
  const spec=s.ship;
  const f=axis(keys,'w','s'),strafe=axis(keys,'d','a'),lift=axis(keys,'r','v');
  const pitch=axis(keys,'arrowup','arrowdown'),yaw=axis(keys,'arrowleft','arrowright'),roll=axis(keys,'q','e');
  const brake=key(keys,' ','space','spacebar');
  let firing=key(keys,'fire','f','mouse0');
  let autoTarget=null;
  if(s.junior&&!s.race&&!s.docked){
    const forward=local.copy(FORWARD).applyQuaternion(s.q);
    let best=.72;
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
    thrustShip(s,f,strafe,lift,brake,dt);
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
  if(firing&&s.cooldown<=0&&s.energy>=5&&s.heat<96&&!s.docked){
    let fireDirection=FORWARD.clone().applyQuaternion(s.q).normalize();
    // Assisted target lead only within a tight, visible forward cone.
    const selected=s.entities.find(e=>e.id===s.targetId&&e.team==='enemy'&&e.hull>0&&!e.dead);
    let target=autoTarget||selected;
    if(s.battle&&!s.manualTarget&&s.assist&&!autoTarget){
      let best=.955;
      for(const e of s.entities){
        if(e.team!=='enemy'||e.dead||e.hull<=0||e.blocked)continue;
        const dot=dir.copy(e.pos).sub(s.pos).normalize().dot(fireDirection);
        if(dot>best){best=dot;target=e;}
      }
    }
    if(!target){
      let best=.955;
      for(const e of s.entities){
        if(e.team!=='enemy'||e.dead||e.hull<=0||e.pos.distanceToSquared(s.pos)>430*430)continue;
        const dot=dir.copy(e.pos).sub(s.pos).normalize().dot(fireDirection);
        if(dot>best){best=dot;target=e;}
      }
    }
    if(target&&s.assist){
      const dist=target.pos.distanceTo(s.pos);
      dir.copy(target.pos).sub(s.pos).addScaledVector(target.velocity,leadSeconds(s.mode,dist)).normalize();
      if(dist<620&&((s.mode!=='story'&&!s.battle)||coverTime(s,s.pos,target.pos)===Infinity)&&dir.dot(fireDirection)>(s.junior?.5:s.battle?.955:.945))fireDirection.lerp(dir,s.junior||s.battle?1:.94).normalize();
    }
    fireVolley(s,fireDirection,startShot);
    emit(s,'fire',{team:'player',ownerId:'player',pattern:s.pattern});
  }
  if(s.time-s.lastHit>4.5&&s.shield<100)s.shield=Math.min(100,s.shield+spec.shieldRegen*dt);
  if(key(keys,'x','scan')&&!s.scanning)scanTarget(s);
  if(key(keys,'c','dock')&&!s.docked)dock(s);
}
function updateEntities(s,dt){
  s.attackSlots=0;s.covered=false;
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
      }else if(!s.battle&&s.mode!=='story'&&distance>420&&e.spawn.distanceTo(s.pos)>465){ // Optional patrols until approached.
        targetV.copy(e.spawn).sub(e.pos).clampLength(0,18);
      } else{
        dir.copy(diff).normalize();
        const lateral=away.crossVectors(dir,UP).normalize();
        const response=clamp((distance-spec.preferred)*.75,-24,spec.speed*s.difficultyRules.enemySpeed);
        targetV.copy(dir).multiplyScalar(response)
          .addScaledVector(lateral,Math.sin(s.missionElapsed*.75+e.spawn.x*.02)*Math.min(spec.speed*.20,12));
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
      if(s.mode==='story'||s.battle)steerAttack(s,e,distance,diff,targetV,spec.speed);
      approachWing(e,dt,targetV);
      e.velocity.add(targetV.sub(e.velocity).clampLength(0,spec.speed*1.35*dt));
      e.velocity.clampLength(0,spec.speed*s.difficultyRules.enemySpeed);e.pos.addScaledVector(e.velocity,dt);
      e.q.rotateTowards(aimQuaternion(e.pos,target.pos,wantedQ),dt*spec.turn).normalize();
      e.cooldown=Math.max(0,e.cooldown-dt);
      if((s.mode==='story'||s.battle)?attackWindow(s,e,target,dt,emit):e.cooldown<=0&&distance<385&&s.hull>0){
        dir.copy(target.pos).sub(e.pos).addScaledVector(target.velocity||V(),distance/370).normalize();
        const forward=local.copy(FORWARD).applyQuaternion(e.q);
        if(forward.dot(dir)>.86){
          // Telegraph cadence and slight spread: pilots can evade rather than be perfect targets.
          dir.add(V((rand(s)-.5)*.12,(rand(s)-.5)*.12,(rand(s)-.5)*.04)).normalize();
          if(s.mode==='story'&&['capital','boss'].includes(e.role)){
            const across=away.crossVectors(dir,UP).normalize();
            const phase=e.role==='boss'?Math.sin(s.missionElapsed*1.6)*.11:0;
            for(const lane of [-1,0,1])startShot(s,e,center.copy(dir).addScaledVector(across,phase+.09*lane).normalize(),'enemy',.55);
          }else startShot(s,e,dir,'enemy');
          e.cooldown=spec.cooldown*s.difficultyRules.enemyCooldown*(e.role==='boss'&&s.bossPhase===3?.66:1)*(0.85+rand(s)*.3);
        }
      }
    } else if(e.role==='escort'&&!e.arrived){
      steerTo(e,e.destination,e.waiting?0:31,dt);
      if(e.pos.distanceTo(e.destination)<.12){
        e.arrived=true;
        e.velocity.set(0,0,0);
        emit(s,'escort-arrived');
      }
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
        e.q.slerp(aimQuaternion(e.pos,hostile.pos,wantedQ),Math.min(1,dt*2.0));startShot(s,e,dir,'ally');e.cooldown=2.5+rand(s)*1.5;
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
    const confirmed=confirmKill(s,e);
    e.hull=0;e.dead=true;e.disabled=true;
    effect(s,e.pos,'explosion',e.team,e.role==='boss'?5:e.radius/8+.5,1.3);
    if(confirmed&&s.battle&&!s.battle.done)s.battle.kills++;
    if(confirmed||soloFlight(s)&&e.team==='enemy'&&['interceptor','capital','bomber','boss'].includes(e.role)){
      const burst=s.effects.at(-1);
      burst.breakup=true;
      burst.shipId=e.shipId;
      burst.orientation=e.q.clone();
      burst.unitId=e.id;
      burst.drift=e.velocity.clone();
    }
    e.velocity.set(0,0,0);
    emit(s,'destroyed',{confirmed,side:sideOf(s,e),targetId:e.id,shipId:e.shipId,team:e.team});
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
    const discovery=(s.universe===2?"u2:":"")+SECTORS[s.sector].id+':'+t.id;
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
const operations={spawnEnemy,createEntity,success,fail};
function missionUpdate(s,dt){
  if(s.hull<=0){s.hull=0;effect(s,s.pos,'explosion','player',2.5,1.4);fail(s,'Your spacecraft has been disabled. Retry from the mission checkpoint.');return;}
  const m=chooseMission(s);
  if(s.battle&&!s.battle.done)return updateWings(s,dt,spawnEnemy,success);
  if(s.battle?.done&&!m){
    s.battle.summary-=dt;
    if(s.battle.summary>0)return;
    s.battle=null;s.objectiveTotal=0;
    s.objective='Explore the sector or start another patrol';
  }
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
export function advanceEffects(s,dt){
  for(let i=s.effects.length-1;i>=0;i--){
    const fx=s.effects[i];
    if(fx.drift)fx.pos.addScaledVector(fx.drift,dt);
    fx.life-=dt;
    if(fx.life<=0)s.effects.splice(i,1);
  }
}
function tickGame(s,keys,dt){
  s.tick++;s.time+=dt;
  if(s.arrival)s.arrival=Math.max(0,s.arrival-dt);
  if(s.transit){advanceTransit(s,dt,selectSector);return;}
  if(s.surface){moveRover(s,keys,dt);return;}
  if(s.race){
    const race=s.race;
    if(race.countdown>0){
      const before=Math.ceil(race.countdown);
      race.countdown=Math.max(0,race.countdown-dt);
      if(Math.ceil(race.countdown)!==before)emit(s,race.countdown?'ui':'dock');
      return;
    }
    race.elapsed+=dt;
    guideRace(s,keys,dt);
    playerControl(s,keys,dt);
    scoreRace(s,oldPos);
    return;
  }
  collectCells(s,dt,onCell);
  advanceEffects(s,dt);
  if(s.hull<=0&&s.missionStatus==='active')missionUpdate(s,dt);
  if(s.missionStatus!=='active')return;
  s.missionElapsed+=dt;
  s.previousPosition?.copy(s.pos);
  if(s.hull>0){playerControl(s,keys,dt);updateEntities(s,dt);updateShots(s,dt);updateBoss(s);finishEntities(s);updateScan(s,dt);}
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
  while(s._acc>=FIXED_STEP-1e-10&&n<12&&s.missionStatus==='active'){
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
  const {race,transit,port,surface}=s;
  const activity={
    battle:s.battle&&{name:s.battle.plan[s.battle.index],wave:Math.min(s.battle.index+1,s.battle.plan.length),total:s.battle.plan.length,kills:s.battle.kills,done:s.battle.done,delay:s.battle.delay},
    race:race&&{countdown:Math.ceil(race.countdown),index:race.index,count:race.gates.length,time:race.elapsed,place:race.place,missed:race.elapsed<race.missedUntil},
    transit:transit&&{kind:transit.kind,progress:transit.elapsed/transit.duration,destination:transit.destination,origin:transit.origin,gateway:transit.gateway,universe:transit.universe,elapsed:transit.elapsed},
    surface:surface&&{...surface},portDistance:port?Math.round(port.pos.distanceTo(s.pos)):null,
    stars:s.pilot.stars,samples:s.pilot.samples
  };
  return {...activity,universe:s.universe,arrival:s.arrival,guide,signal,shipId:s.shipId,shipName:stats(s.shipId).name,mode:s.mode,sector:s.sector,sectorName:SECTORS[s.sector].name,
    feedback:soloFlight(s)?{kill:s.killTicks>0,hit:s.hitTicks>0,rate:combatRate(s),splitter:s.splitterSeconds,rapid:s.rapidSeconds}:null,
    patrolThreat:s.mode==='free'&&s.battle&&!s.battle.done?tacticsHUD(s):null,
    combat:s.mode==='story'?{...combatHUD(s),...tacticsHUD(s)}:null,
    linChoice:!s.battle&&s.mode==='story'&&s.missionIndex===0&&s.leg===3&&!s.linOutcome?(s.divert?'wing':'shield'):null,
    difficulty:s.difficulty,powerups:s.powerups.map(p=>({id:p.id,kind:p.kind,pos:p.pos.toArray()})),weaponBoostSeconds:s.weaponBoostSeconds,
    time:s.time,speed:s.speed,hull:s.hull,shield:s.shield,energy:s.energy,heat:s.heat,boost:s.boost,boosting:s.boosting,boostCooling:s.boostCooling,throttle:s.throttle,assist:s.assist,
    missionIndex:s.missionIndex,missionStatus:s.missionStatus,status:s.missionStatus,mission:m,missionTitle:m?.title||'Free Roam',
    objective:s.objective,objectiveProgress:s.objectiveProgress,objectiveTotal:s.objectiveTotal,message:s.message,
    targetId:s.targetId,targetName:s.targetName,targetDistance:s.target?s.pos.distanceTo(s.target):null,
    distance:s.target?s.pos.distanceTo(s.target):null,enemyCount:s.entities.filter(e=>e.team==='enemy'&&!e.dead&&e.hull>0).length,
    survey, canScan:s.signals ? false : survey ? survey.inRange : s.landmarks.some(l=>s.pos.distanceTo(l.pos)<=scanRange(l)&&!s.scanned.has(l.id)),canDock:canDock(s),
    scanning:s.scanning,scanProgress:s.scanProgress,docked:s.docked,credits:s.credits,kills:s.kills,
    discoveries:[...s.discoveries],completedMissions:[...s.completedMissions],bossPhase:s.bossPhase,paused:s.paused,
    allyHull:protectedEntity?100*protectedEntity.hull/protectedEntity.maxHull:null};
}
export const snapshot=getSnapshot;
