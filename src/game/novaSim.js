// NOVA FRONTIER — independent, deterministic fixed-step gameplay simulation.
// Positions/speeds/combat values are fictional compressed gameplay units, not real astronomy.
import {Vector3, Quaternion, Matrix4} from 'three';
import {islandHeight,islandSurfaceAt,ISLAND_RADIUS,ISLAND_LEVEL} from './novaTerrain.js';

export const FIXED_STEP = 1 / 60;
export const SECTORS = [
  {id:'elysium',name:'Elysium',description:'Aurora homeworld and orbital evacuation corridor.'},
  {id:'vesper',name:'Vesper Reach',description:'Asteroid passages, research signals and a Dominion relay.'},
  {id:'helion',name:'Helion Gateway',description:'Deep-space fleet theater and the ancient transit gate.'},
];
export const STORY_CAST = Object.freeze({
  vale:{name:'Captain Mira Vale',role:'Aurora fleet commander',color:'#79dfe3',bio:'Keeps the scattered defense fleet together.'},
  tal:{name:'Tal Renn',role:'Evacuation pilot',color:'#f5bb83',bio:'Flies civilians through the blockade.'},
  iona:{name:'Iona Kest',role:'Engineer and wingmate',color:'#a7d5ff',bio:'Knows every weak seam in a starship.'},
  sera:{name:'Dr. Sera Quill',role:'Gateway scientist',color:'#c7bbff',bio:'Follows the ancient signal through Vesper Reach.'},
  kade:{name:'Kade Rusk',role:'Dominion defector',color:'#e4a6a1',bio:'Offers a dangerous route inside enemy lines.'},
  veyr:{name:'Commander Veyr',role:'Dominion fleet leader',color:'#ff8d78',bio:'Intends to control every passage through Helion.'},
});
export const MISSIONS = [
  {id:'first-flight',title:'First Flight',description:'Captain Mira Vale calls you into action above Elysium. A Dominion scout wing is approaching the outpost.',briefing:'Vale: “Stay mobile, lieutenant. Iona has your flight systems tuned. Keep those scouts away from the outpost.”',voices:['vale','iona'],outcome:'Iona confirms the outpost is secure. The warning came too late for the outer colonies.',objective:'Destroy the two Dominion scouts',sector:0,reward:200,kind:'combat'},
  {id:'invasion',title:'The Invasion',description:'Dominion assault elements breach the defense perimeter. Escort Tal Renn and the civilian transport to the Aurora outpost.',briefing:'Tal: “We have families aboard and no escort.” Vale: “You are their way through. Stay with Tal until the transport docks.”',voices:['tal','vale'],outcome:'Tal delivers the evacuees. Their accounts point to a second Dominion fleet gathering in Vesper Reach.',objective:'Keep Tal’s transport alive until it docks at Aurora Outpost',sector:0,reward:300,kind:'escort'},
  {id:'shadows',title:'Into the Shadows',description:'Iona traces the attack to the Vesper asteroid passages. Break the blockade and cross the corridor.',briefing:'Iona: “The Ravager anchors their blockade. Disable it, then fly to the Vesper rally beacon. The other patrols can be evaded.”',voices:['iona','vale'],outcome:'The corridor opens. A weak research signal cuts through the debris.',objective:'Disable the blockade Ravager, then reach the rally beacon',sector:1,reward:400,kind:'breakthrough',landmark:'beacon'},
  {id:'lost-signals',title:'Lost Signals',description:'Dr. Sera Quill’s missing research vessel has transmitted its last coordinates from the Vesper nebula.',briefing:'Sera: “The beacon contains a map of the gateway’s inner lattice. Scan it before the Dominion patrol erases it.”',voices:['sera','iona'],outcome:'Sera reconstructs the signal and discovers that Veyr needs the gateway’s control lattice intact.',objective:'Scan the distress beacon while the patrol closes in',sector:1,reward:450,kind:'scan',landmark:'beacon'},
  {id:'enemy-lines',title:'Behind Enemy Lines',description:'Dominion defector Kade Rusk offers access to a relay that exposes Veyr’s fleet route.',briefing:'Kade: “I know their codes. Trust me and I will fly beside you, but they will see us coming.” Iona: “Or jam the relay and go in alone.”',voices:['kade','iona','sera'],outcome:'Sera extracts Veyr’s approach vector. The fleet can now reach Helion.',objective:'Scan the Dominion relay and transmit its route data',sector:1,reward:550,kind:'scan',landmark:'relay'},
  {id:'great-siege',title:'The Great Siege',description:'Aurora and Dominion fleets meet in the Helion theater. Preserve the allied carrier through the assault.',briefing:'Vale: “Keep the Leviathan operational for thirty seconds. Its guns need time to open the gateway corridor.” Tal: “I have the medevac route ready.”',voices:['vale','tal','iona'],outcome:'The Leviathan survives. Its guns carve a passage toward the Eclipse.',objective:'Defend the Leviathan for 30 seconds',sector:2,reward:700,kind:'defend',holdSeconds:30},
  {id:'eclipse-rising',title:'Eclipse Rising',description:'Commander Veyr arrives aboard his dreadnought, determined to monopolize interstellar travel.',briefing:'Veyr: “Only order can end the war.” Vale: “Break his shields, armor and reactor. The gateway cannot belong to one fleet.”',voices:['veyr','vale','sera'],outcome:'The Eclipse is disabled. Veyr’s command network falls silent, and both fleets stand down.',objective:'Disable the Eclipse dreadnought through all three phases',sector:2,reward:1000,kind:'boss'},
  {id:'new-frontier',title:'A New Frontier',description:'With Veyr defeated, the fleets stand down. Reach the liberated gateway to reopen the frontier to everyone.',briefing:'Sera: “The lattice is stable.” Vale: “Then take us through. Let every world choose its own horizon.”',voices:['sera','vale','kade'],outcome:'The Helion Gateway opens to all worlds. The crew begins charting what lies beyond.',objective:'Reach the Helion Gateway',sector:2,reward:500,kind:'arrival',landmark:'gateway'},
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
const WEAPON_BOOST_DURATION=30;
const WEAPON_BOOST_MULTIPLIER=1.6;
const LANDMARK_DATA = [
  [{id:'station',name:'Aurora Outpost',pos:[-160,50,-460],radius:90,kind:'station'}],
  [{id:'beacon',name:'Distress Beacon',pos:[130,35,-410],radius:105,kind:'beacon'},
   {id:'relay',name:'Dominion Relay',pos:[-180,75,-500],radius:105,kind:'relay'}],
  [{id:'gateway',name:'Helion Gateway',pos:[0,20,-900],radius:125,kind:'gateway'}],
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
  return bodies;
});
const UP=V(0,1,0), FORWARD=V(0,0,-1), RIGHT=V(1,0,0), BACK=V(0,0,1);
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const finite=(n,d=0)=>Number.isFinite(n)?n:d;
const matrix=new Matrix4(), rot=new Quaternion(), wantedQ=new Quaternion(), targetV=V(), oldPos=V(), diff=V(), dir=V(), local=V(), center=V(), away=V();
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
  return route==='jam'||route==='trust'?{'enemy-lines':route}:{};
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
function createEntity(s,shipId,team,pos,role='fighter',extra={}){
  const eStats=ENEMY_STATS[shipId]||ENEMY_STATS.wraith;
  const isEnemy=team==='enemy';
  const maxHull=extra.maxHull??(isEnemy?eStats.hull*s.difficultyRules.enemyHull:130),maxShield=extra.maxShield??(isEnemy?eStats.shield*s.difficultyRules.enemyHull:85);
  const p=V(...pos);
  const e={id:extra.id||'unit-'+(++s.objectId),shipId,team,role,pos:p,
    velocity:V(),q:new Quaternion(),hull:maxHull,shield:maxShield,maxHull,maxShield,
    radius:extra.radius??(isEnemy?eStats.radius:stats(shipId).radius),
    cooldown:1+rand(s)*1.5,disabled:false,dead:false,phase:1,spawn:p.clone(),...extra};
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
  if(landmark && (s.manualTarget||s.scanning)) {s.target=landmark.pos; s.targetName=landmark.name; return;}
  if(!old || s.targetId===null){
    const blocker=s.entities.find(e=>e.id==='corridor-blocker');
    const routeOpen=mission?.kind==='breakthrough'&&blocker?.hull<=0;
    if(purpose&&!s.scanned.has(purpose.id)&&(!live.length||mission.kind==='arrival'||mission.kind==='scan'||routeOpen)){
      s.targetId=purpose.id;s.target=purpose.pos;s.targetName=purpose.name;return;
    }
    if(live.length)old=live.reduce((a,b)=>a.pos.distanceToSquared(s.pos)<b.pos.distanceToSquared(s.pos)?a:b);
    else if(mission?.kind==='escort'&&!s.escortArrived) {
      const ally=s.entities.find(e=>e.id==='escort-transport'&&e.hull>0);
      if(ally){s.targetId=ally.id;s.target=ally.pos;s.targetName='Civilian transport';return;}
    }
  }
  if(old){s.targetId=old.id;s.target=old.pos;s.targetName=old.name||stats(old.shipId).name;return;}
  const nav=purpose||s.landmarks[0];
  s.targetId=nav?.id??null;s.target=nav?.pos??null;s.targetName=nav?.name??'No target';
}
function setEncounter(s) {
  const mission=chooseMission(s);
  s.entities=[];s.shots=[];s.effects=[];s.landmarks=LANDMARK_DATA[s.sector].map(l=>({...l,pos:V(...l.pos)}));
  s.scanned=new Set();s.scanning=false;s.scanProgress=0;s.scanId=null;
  s.escortArrived=false;s.missionKills=0;s.bossPhase=1;s.targetId=null;s.target=null;s.targetName='';s.manualTarget=false;
  s.objectiveProgress=0;s.objectiveTotal=0;s.status='active';s.missionStatus='active';
  s.missionElapsed=0;s.missionRewarded=false;s.docked=false;s.paused=false;
  s.hull=100;s.shield=100;s.maxHull=100;s.maxShield=100;s.energy=100;s.heat=0;
  s.cooldown=0;s.lastHit=-100;s.boost=100;s.boosting=false;s.throttle=0;s.speed=0;
  s.weaponBoostSeconds=0;
  s.powerups=[
    {id:'overcharge-a',kind:'overcharge',pos:V(22,8,-95)},
    {id:'overcharge-b',kind:'overcharge',pos:V(-76,18,-255)},
  ];
  s.velocity.set(0,0,0);s.pos.set(0,0,95);s.q.identity();
  s._acc=0;s.rng=(0xDEADBEEF^((s.sector+1)*10037)^((s.missionIndex+1)*11771))>>>0;
  if(!mission){
    createEntity(s,'horizon','ally',[-115,-16,-140],'patrol');
    createEntity(s,'spectre','ally',[125,20,-170],'patrol');
    squad(s,[['wraith',-200,70,-540],['wraith',190,-40,-650]]);
    s.objective='Explore the sector, scan landmarks or engage optional patrols';
    s.message='Free flight. Survey nearby coordinates or engage Dominion patrols.';
  } else {
    s.objective=mission.objective;s.message=mission.briefing;
    switch(mission.kind){
      case 'escort': {
        const destination=s.landmarks.find(l=>l.id==='station').pos.clone().add(V(0,0,43));
        createEntity(s,'horizon','ally',[5,-16,24],'escort',{
          id:'escort-transport',name:'Tal Renn · civilian transport',maxHull:140,maxShield:100,destination,arrived:false,radius:10,
        });
        squad(s,[['wraith',-88,30,-175],['wraith',79,10,-200],['ravager',0,-30,-300]]);
        break;
      }
      case 'scan':
        if(mission.landmark==='beacon')squad(s,[['wraith',70,12,-175],['wraith',-70,50,-230]]);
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
        break;
      case 'breakthrough':
        squad(s,[['wraith',-85,0,-140],['wraith',80,32,-205],['wraith',-160,-40,-275]]);
        spawnEnemy(s,'ravager',[105,65,-330],{id:'corridor-blocker',name:'Dominion Ravager · blockade lead'});
        break;
      case 'boss':
        spawnEnemy(s,'eclipse',[0,22,-330],{id:'eclipse-boss',phase:1,radius:32});
        squad(s,[['wraith',-120,35,-250],['wraith',120,-35,-250]]);
        break;
      case 'arrival': break;
      case 'combat':
      default:
        if(s.missionIndex===0)squad(s,[['wraith',-42,8,-150],['wraith',45,-12,-205]]);
        else squad(s,[['wraith',-85,0,-140],['wraith',80,32,-205],['wraith',-160,-40,-275],['ravager',105,65,-330]]);
    }
  }
  s.objectiveTotal=!mission?0:mission.kind==='combat'?s.entities.filter(e=>e.team==='enemy').length:
    mission.kind==='breakthrough'?2:mission.kind==='defend'?mission.holdSeconds:
    mission.kind==='boss'?3:1;
  refreshTarget(s);
}
/**
 * Create local game state. Mutable Three.Vector3/Quaternion objects.
 * shipId is a SHIP_STATS key; mode 'story' or 'free' (alias multiplayer).
 * Forward is local -Z. sector indices 0..2. HUD hull/shield/energy/heat 0..100.
 */
export function createGame(shipId='spectre',mode='story',missionIndex=0,storyChoices={},difficulty='medium'){
  if(!SHIP_STATS[shipId])shipId='spectre';
  difficulty=DIFFICULTY[difficulty]?difficulty:'medium';
  const index=quantizeMission(missionIndex),story=mode==='story';
  const s={shipId,mode:story?'story':mode==='multiplayer'?'multiplayer':'free',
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
    s.status=s.missionStatus='complete';s.message='The Helion Gateway stands open. The frontier is free.';
    return true;
  }
  return selectMission(s,s.missionIndex+1);
}
export function retryMission(s){
  if(!s)return false;
  // Keep currency, progression and cumulative discoveries; no duplicate mission rewards.
  setEncounter(s);return true;
}
export const resetGame=retryMission;
export function selectSector(s,index){
  if(s.mode==='story'&&s.missionStatus!=='complete')return false;
  if(s.mode==='story')s.mode='free';
  s.sector=sectorIndex(index);setEncounter(s);s.message='Sector reached. Flight systems online.';return true;
}
export function changeShip(s,id){
  if(!SHIP_STATS[id])return false;
  s.shipId=id;s.ship=stats(id);s.message=s.ship.name+' ready.';return true;
}
export function cycleTarget(s){
  const list=[...s.entities.filter(e=>e.team==='enemy'&&!e.dead&&e.hull>0),
    ...s.landmarks];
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
  s.q.multiply(rot.setFromAxisAngle(UP,x));
  s.q.multiply(rot.setFromAxisAngle(RIGHT,y)).normalize();
}
function nearestLandmark(s,kind){
  const list=s.landmarks.filter(l=>!kind||l.kind===kind);
  return list.length?list.reduce((a,b)=>a.pos.distanceToSquared(s.pos)<b.pos.distanceToSquared(s.pos)?a:b):null;
}
const scanRange = landmark => landmark.radius + 20;
function missionScanLandmark(s) {
  const mission = chooseMission(s);
  if (mission?.kind === 'scan') return s.landmarks.find(l => l.id === mission.landmark);
}
export function scanTarget(s){
  if(s.missionStatus!=='active'||s.hull<=0)return false;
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
function startShot(s,owner,targetDir,team){
  const player=owner===s,spec=player?stats(s.shipId):ENEMY_STATS[owner.shipId]||ENEMY_STATS.wraith;
  const origin=owner.pos.clone().addScaledVector(targetDir,(player?stats(s.shipId).radius:owner.radius)+5);
  const shot={id:'shot-'+(++s.objectId),team,ownerId:player?'player':owner.id,pos:origin,
    prev:origin.clone(),velocity:targetDir.clone().multiplyScalar(player?440:320),
    kind:team==='enemy'?'plasma':'bolt',damage:spec.damage*(player?(s.weaponBoostSeconds>0?WEAPON_BOOST_MULTIPLIER:1):team==='enemy'?s.difficultyRules.enemyDamage:1),life:2.9};
  if(s.shots.length>=200)s.shots.shift();
  s.shots.push(shot);emit(s,'fire',{team,ownerId:shot.ownerId});
}
function hurtPlayer(s,amount,pos){
  let damage=amount/stats(s.shipId).armor;
  const absorb=Math.min(s.shield,damage);s.shield-=absorb;damage-=absorb;
  s.hull=clamp(s.hull-damage,0,100);s.lastHit=s.time;
  effect(s,pos,absorb>0?'shield':'damage','player',1,.35);
  emit(s,'player-hit',{damage:amount});
}
function hurtEntity(s,e,amount,hitPos,ownerId){
  let damage=amount,absorb=Math.min(e.shield,damage);
  e.shield-=absorb;damage-=absorb;
  e.hull=Math.max(0,e.hull-damage);
  effect(s,hitPos,absorb>0?'shield':'impact',e.team,1,.42);
  e.hitBy=ownerId;
  emit(s,'hit',{targetId:e.id,damage:amount});
}
// Closest point along a shot's segment; first hit ordered by intersection parameter.
function segmentSphereT(a,b,p,r){
  const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,px=a.x-p.x,py=a.y-p.y,pz=a.z-p.z;
  const qa=dx*dx+dy*dy+dz*dz,qc=px*px+py*py+pz*pz-r*r;
  if(qc<=0)return 0;
  if(qa<1e-10)return Infinity;
  const qb=2*(px*dx+py*dy+pz*dz),disc=qb*qb-4*qa*qc;
  if(disc<0)return Infinity;
  const t=(-qb-Math.sqrt(disc))/(2*qa);
  return t>=0&&t<=1?t:Infinity;
}
function collideWorld(s,previous){
  const colliders=STATIC_COLLIDERS[s.sector]||[],radius=stats(s.shipId).radius;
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
      emit(s,'collision',{kind:first.kind});s.message=first.kind==='planet'?'Surface proximity warning. Maneuver upward.':'Asteroid collision — hull and shields stressed.';}
  }
}
function collideIslands(s){
  if(s.sector!==0)return;
  const surface=islandSurfaceAt(s.pos.x,s.pos.z),radius=stats(s.shipId).radius;
  if(!surface||s.pos.y>=surface.y+radius)return;
  const {island}=surface,x=s.pos.x,z=s.pos.z;
  const height=(wx,wz)=>islandHeight(island.cx,island.cz,island.sx,island.sz,island.seed,ISLAND_RADIUS,ISLAND_LEVEL,wx-island.cx,wz-island.cz).y;
  const sx=(height(x+2,z)-height(x-2,z))/4,sz=(height(x,z+2)-height(x,z-2))/4;
  away.set(-sx,1,-sz).normalize();
  s.pos.y=surface.y+radius+.2;
  const inward=s.velocity.dot(away);
  if(inward<0){
    s.velocity.addScaledVector(away,-inward*1.16);
    if(inward< -2){hurtPlayer(s,Math.min(26,2-inward*.22),s.pos);emit(s,'collision',{kind:'terrain'});s.message='Island surface collision — gain altitude.';}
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
    if(hit){
      const point=bullet.prev.clone().lerp(bullet.pos,best);
      if(hit===s)hurtPlayer(s,bullet.damage,point);
      else hurtEntity(s,hit,bullet.damage,point,bullet.ownerId);
      s.shots.splice(i,1);
    }
  }
}
function playerControl(s,keys,dt){
  const spec=stats(s.shipId);s.ship=spec;
  const f=axis(keys,'w','s'),strafe=axis(keys,'d','a'),lift=axis(keys,'r','v');
  const pitch=axis(keys,'arrowup','arrowdown'),yaw=axis(keys,'arrowleft','arrowright'),roll=axis(keys,'q','e');
  const brake=key(keys,' ','space','spacebar'),firing=key(keys,'fire','f','mouse0');
  const boost=key(keys,'shift','shiftleft','shiftright')&&f>0&&s.energy>1&&s.boost>1&&s.heat<94;
  s.boosting=boost;s.throttle=Math.min(1,Math.abs(f)+Math.abs(strafe)+Math.abs(lift));
  if(pitch)s.q.multiply(rot.setFromAxisAngle(RIGHT,pitch*spec.turn*dt));
  if(yaw)s.q.multiply(rot.setFromAxisAngle(UP,yaw*spec.turn*dt));
  if(roll)s.q.multiply(rot.setFromAxisAngle(BACK,roll*spec.turn*dt));
  s.q.normalize();
  if(s.docked&&(f||strafe||lift||pitch||yaw||roll||firing)){s.docked=false;s.message='Departure cleared.';}
  if(!s.docked) {
    local.set(strafe,lift,-f).clampLength(0,1).applyQuaternion(s.q);
    if(brake||(!f&&!strafe&&!lift&&s.assist)){
      const slowdown=brake?4.7:1.4;
      s.velocity.multiplyScalar(Math.max(0,1-slowdown*dt));
    }
    s.velocity.addScaledVector(local,spec.thrust*(boost?1.7:1)*dt);
    if(s.sector===0){
      const ocean=STATIC_COLLIDERS[0][0],height=s.pos.distanceTo(ocean.pos)-ocean.radius;
      if(height<660){
        const density=clamp(1-height/660,0,1);
        s.velocity.multiplyScalar(1-.045*density*dt);
        if(!s.assist)s.velocity.addScaledVector(dir.copy(ocean.pos).sub(s.pos).normalize(),2.5*density*dt);
      }
    }
    s.velocity.clampLength(0,spec.speed*(boost?spec.boost:1));
    oldPos.copy(s.pos);s.pos.addScaledVector(s.velocity,dt);
    collideWorld(s,oldPos);
    collideIslands(s);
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
    let target=selected;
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
      dir.copy(target.pos).sub(s.pos).addScaledVector(target.velocity,dist/440).normalize();
      if(dist<620&&dir.dot(fireDirection)>.945)fireDirection.lerp(dir,.94).normalize();
    }
    startShot(s,s,fireDirection,'player');s.energy-=4.8;s.heat=clamp(s.heat+2.1,0,100);
    s.cooldown=spec.fireRate;
  }
  if(s.time-s.lastHit>4.5&&s.shield<100)s.shield=Math.min(100,s.shield+spec.shieldRegen*dt);
  if(key(keys,'x','scan')&&!s.scanning)scanTarget(s);
  if(key(keys,'c','dock')&&!s.docked)dock(s);
}
function updateEntities(s,dt){
  for(const e of s.entities) {
    if(e.dead||e.hull<=0)continue;
    if(e.team==='enemy'){
      const spec=ENEMY_STATS[e.shipId]||ENEMY_STATS.wraith;
      // Protect/escort missions draw some threat toward allies; enemy types have distinct roles.
      const protectedAlly=s.entities.find(a=>a.team==='ally'&&['escort','carrier'].includes(a.role)&&!a.dead&&a.hull>0);
      const target=protectedAlly&&(e.role==='bomber'||(e.role==='capital'&&Math.floor(s.missionElapsed/7)%2===0))?protectedAlly:s;
      diff.copy(target.pos).sub(e.pos);const distance=diff.length();
      if(s.mode!=='story'&&distance>420&&e.spawn.distanceTo(s.pos)>465){ // Optional patrols until approached.
        targetV.copy(e.spawn).sub(e.pos).clampLength(0,18);
      } else{
        dir.copy(diff).normalize();
        const lateral=away.crossVectors(dir,UP).normalize();
        const response=clamp((distance-spec.preferred)*.75,-24,spec.speed*s.difficultyRules.enemySpeed);
        targetV.copy(dir).multiplyScalar(response)
          .addScaledVector(lateral,Math.sin(s.time*.75+e.spawn.x*.02)*Math.min(spec.speed*.20,12));
        for(const other of s.entities){
          if(other===e||other.dead||other.hull<=0)continue;
          center.copy(e.pos).sub(other.pos);const d=center.length(),safe=e.radius+other.radius+13;
          if(d>.1&&d<safe)targetV.addScaledVector(center.normalize(),(safe-d)*1.2);
        }
      }
      e.velocity.lerp(targetV,Math.min(1,dt*1.9));
      e.velocity.clampLength(0,spec.speed*s.difficultyRules.enemySpeed);e.pos.addScaledVector(e.velocity,dt);
      e.q.slerp(aimQuaternion(e.pos,target.pos,wantedQ),Math.min(1,dt*spec.turn*1.7)).normalize();
      e.cooldown=Math.max(0,e.cooldown-dt);
      if(e.cooldown<=0&&distance<385&&s.hull>0){
        dir.copy(target.pos).sub(e.pos).addScaledVector(target.velocity||V(),distance/370).normalize();
        const forward=local.copy(FORWARD).applyQuaternion(e.q);
        if(forward.dot(dir)>.86){
          // Telegraph cadence and slight spread: pilots can evade rather than be perfect targets.
          dir.add(V((rand(s)-.5)*.12,(rand(s)-.5)*.12,(rand(s)-.5)*.04)).normalize();
          startShot(s,e,dir,'enemy');
          e.cooldown=spec.cooldown*s.difficultyRules.enemyCooldown*(e.role==='boss'&&s.bossPhase===3?.66:1)*(0.85+rand(s)*.3);
        }
      }
    } else if(e.role==='escort'&&!e.arrived){
      diff.copy(e.destination).sub(e.pos);const distance=diff.length();
      e.velocity.copy(diff).normalize().multiplyScalar(Math.min(38,distance*1.6));
      e.pos.addScaledVector(e.velocity,dt);
      e.q.slerp(aimQuaternion(e.pos,e.destination,wantedQ),Math.min(1,dt*1.7));
      if(distance<12){e.arrived=true;s.escortArrived=true;e.velocity.set(0,0,0);emit(s,'escort-arrived');s.message='The civilian transport has reached safety.';}
    } else if(e.role==='patrol'){
      diff.copy(e.spawn).sub(e.pos);
      e.velocity.lerp(diff.clampLength(0,18),Math.min(1,dt*1.2));e.pos.addScaledVector(e.velocity,dt);
    }
    if(e.team==='ally'&&e.role!=='escort'){ // Wingmen and carriers apply cover fire.
      e.cooldown=Math.max(0,e.cooldown-dt);
      let hostile=null,best=360*360;
      for(const h of s.entities){const d=e.pos.distanceToSquared(h.pos);if(h.team==='enemy'&&!h.dead&&h.hull>0&&d<best){hostile=h;best=d;}}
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
  if(!boss)return;
  if(s.bossPhase===1&&(boss.shield<=0||boss.hull<=0)){
    s.bossPhase=boss.phase=2;
    s.message='Eclipse shields collapsed. Break through its armored command section.';
    // Preserve actual player damage; if forced down to zero before phase progression, expose next phase with modest hull.
    if(boss.hull<=0)boss.hull=110;
    spawnEnemy(s,'wraith',[-125,35,-360]);spawnEnemy(s,'wraith',[125,-35,-360]);
    emit(s,'boss-phase',{phase:2});effect(s,boss.pos,'shield','enemy',3,1.0);
  } else if(s.bossPhase===2&&boss.hull<=105){
    s.bossPhase=boss.phase=3;
    if(boss.hull<=0)boss.hull=45;
    s.message='Command armor breached. Target its exposed reactor to end the siege.';
    emit(s,'boss-phase',{phase:3});effect(s,boss.pos,'damage','enemy',3,1.0);
  }
}
function finishEntities(s){
  for(const e of s.entities){
    if(e.dead||e.hull>0)continue;
    e.hull=0;e.dead=true;e.disabled=true;e.velocity.set(0,0,0);
    effect(s,e.pos,'explosion',e.team,e.role==='boss'?5:e.radius/8+.5,1.3);
    emit(s,'destroyed',{targetId:e.id,shipId:e.shipId,team:e.team});
    if(e.team==='enemy'){
      s.kills++;s.missionKills++;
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
  s.status=s.missionStatus='success';s.objectiveProgress=s.objectiveTotal;
  if(!s.completedMissions.includes(mission.id)){s.completedMissions.push(mission.id);s.credits+=mission.reward;s.missionRewarded=true;}
  s.message=s.missionIndex===MISSIONS.length-1?'Helion Gateway liberated. Campaign complete.':'Mission accomplished. Return to command to continue.';
  emit(s,'mission-success',{missionId:mission.id,reward:s.missionRewarded?mission.reward:0,chapter:mission.chapter});
}
function missionUpdate(s){
  if(s.hull<=0){s.hull=0;effect(s,s.pos,'explosion','player',2.5,1.4);fail(s,'Your spacecraft has been disabled. Retry from the mission checkpoint.');return;}
  const m=chooseMission(s);
  if(!m){s.objectiveProgress=s.discoveries.length;return;}
  const enemyCount=s.entities.filter(e=>e.team==='enemy'&&e.hull>0&&!e.dead).length;
  const cleared=enemyCount===0;
  let done=cleared,progress=s.missionKills;
  if(m.kind==='escort'){
    const ally=s.entities.find(e=>e.id==='escort-transport');
    if(!ally||ally.hull<=0){fail(s,'The civilian transport has been lost. Retry the evacuation.');return;}
    done=s.escortArrived;progress=done?1:0;
  } else if(m.kind==='breakthrough'){
    const blocker=s.entities.find(e=>e.id==='corridor-blocker');
    const gate=s.landmarks.find(l=>l.id===m.landmark);
    const opened=Boolean(blocker&&blocker.hull<=0);
    const reached=Boolean(opened&&gate&&s.pos.distanceTo(gate.pos)<gate.radius);
    done=reached;progress=(opened?1:0)+(reached?1:0);
    s.objective=opened?'Fly through the Vesper corridor to the rally beacon':'Disable the blockade Ravager';
  } else if(m.kind==='defend'){
    const ally=s.entities.find(e=>e.id==='aurora-carrier');
    if(!ally||ally.hull<=0){fail(s,'The Aurora carrier has fallen. Retry the fleet defense.');return;}
    done=s.missionElapsed>=m.holdSeconds;
    progress=Math.min(m.holdSeconds,Math.floor(s.missionElapsed));
    s.objective=`Defend the Leviathan · ${Math.max(0,Math.ceil(m.holdSeconds-s.missionElapsed))} seconds remaining`;
  } else if(m.kind==='scan'){
    const scanned=s.scanned.has(m.landmark);done=scanned;progress=scanned?1:s.scanProgress;
  } else if(m.kind==='boss'){
    const boss=s.entities.find(e=>e.id==='eclipse-boss');
    done=s.bossPhase===3&&Boolean(boss&&boss.hull<=0);
    progress=done?3:s.bossPhase-1;
    s.objective=s.bossPhase===1?'Phase I — collapse Eclipse shields':s.bossPhase===2?'Phase II — breach command armor':'Phase III — disable the exposed reactor';
  } else if(m.kind==='arrival'){
    const gate=s.landmarks.find(l=>l.id===m.landmark);
    done=Boolean(gate&&s.pos.distanceTo(gate.pos)<gate.radius);
    progress=done?1:0;
  }
  s.objectiveProgress=Math.min(progress,s.objectiveTotal);
  if(done)success(s);
}
function tickGame(s,keys,dt){
  s.tick++;s.time+=dt;
  s.weaponBoostSeconds=Math.max(0,s.weaponBoostSeconds-dt);
  for(let i=s.powerups.length-1;i>=0;i--){
    const pickup=s.powerups[i];
    if(s.pos.distanceToSquared(pickup.pos)<28*28){
      s.powerups.splice(i,1);
      s.weaponBoostSeconds=WEAPON_BOOST_DURATION;
      s.message='Weapon overcharge collected. Blaster damage increased for 30 seconds.';
      effect(s,pickup.pos,'scan','ally',2,.7);
      emit(s,'powerup',{powerupId:pickup.id,kind:pickup.kind,duration:WEAPON_BOOST_DURATION});
    }
  }
  for(let i=s.effects.length-1;i>=0;i--){s.effects[i].life-=dt;if(s.effects[i].life<=0)s.effects.splice(i,1);}
  if(s.hull<=0&&s.missionStatus==='active')missionUpdate(s);
  if(s.missionStatus!=='active')return;
  s.missionElapsed+=dt;
  if(s.hull>0){playerControl(s,keys,dt);updateEntities(s,dt);updateShots(s,dt);updateBoss(s);finishEntities(s);updateScan(s,dt);}
  refreshTarget(s);missionUpdate(s);
  s.speed=s.velocity.length();
}
/**
 * Advance time with fixed simulation steps. Accepts Set<string>, string[] or
 * key=>boolean object. Controls W/S strafe A/D, lift R/V, roll Q/E, arrows pitch/yaw,
 * shift boost, space brake, F / fire weapon, X scan, C dock.
 * Call aimMouse/cycleTarget separately. Returns events produced during this call.
 */
export function stepGame(s,input,dt=FIXED_STEP){
  if(!s||s.paused)return [];
  s._events=[];
  const keys=normalizedKeys(input);
  s._acc+=clamp(finite(Number(dt),FIXED_STEP),0,.2);
  let n=0;
  while(s._acc>=FIXED_STEP-1e-10&&n<12){
    s._acc=Math.max(0,s._acc-FIXED_STEP);tickGame(s,keys,FIXED_STEP);n++;
  }
  return s._events;
}
/** Plain HUD snapshot consumed by React, no Three.js references. */
export function getSnapshot(s){
  const m=chooseMission(s),protectedEntity=s.entities.find(e=>['escort','carrier'].includes(e.role));
  const landmark = missionScanLandmark(s);
  const distance = landmark && s.pos.distanceTo(landmark.pos);
  const survey = landmark ? {
    name: landmark.name, distance, range: scanRange(landmark),
    inRange: distance <= scanRange(landmark)
  } : null;
  return {shipId:s.shipId,shipName:stats(s.shipId).name,mode:s.mode,sector:s.sector,sectorName:SECTORS[s.sector].name,
    difficulty:s.difficulty,powerups:s.powerups.map(p=>({id:p.id,kind:p.kind,pos:p.pos.toArray()})),weaponBoostSeconds:s.weaponBoostSeconds,
    time:s.time,speed:s.speed,hull:s.hull,shield:s.shield,energy:s.energy,heat:s.heat,boost:s.boost,boosting:s.boosting,throttle:s.throttle,assist:s.assist,
    missionIndex:s.missionIndex,missionStatus:s.missionStatus,status:s.missionStatus,mission:m,missionTitle:m?.title||'Free Roam',
    objective:s.objective,objectiveProgress:s.objectiveProgress,objectiveTotal:s.objectiveTotal,message:s.message,
    targetId:s.targetId,targetName:s.targetName,targetDistance:s.target?s.pos.distanceTo(s.target):null,
    distance:s.target?s.pos.distanceTo(s.target):null,enemyCount:s.entities.filter(e=>e.team==='enemy'&&!e.dead&&e.hull>0).length,
    survey, canScan:survey ? survey.inRange : s.landmarks.some(l=>s.pos.distanceTo(l.pos)<=scanRange(l)&&!s.scanned.has(l.id)),canDock:canDock(s),
    scanning:s.scanning,scanProgress:s.scanProgress,docked:s.docked,credits:s.credits,kills:s.kills,
    discoveries:[...s.discoveries],completedMissions:[...s.completedMissions],bossPhase:s.bossPhase,paused:s.paused,
    allyHull:protectedEntity?100*protectedEntity.hull/protectedEntity.maxHull:null};
}
export const snapshot=getSnapshot;
