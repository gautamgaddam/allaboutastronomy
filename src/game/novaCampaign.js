import {coverTime,crossedGateway} from './novaTactics.js';
// Authored tasks own the reason for each flight leg, the object the HUD
// points to, and the condition that resolves it. Movement remains in the sim.
import {Vector3} from 'three';

const point = (name,x,y,z,radius=110) => ({id:name, name,pos:new Vector3(x,y,z),radius,waypoint:true});
const find = (s,id) => s.entities.find(e=>e.id===id);
const landmark = (s,id) => s.landmarks.find(l=>l.id===id);
const alive = e => e.hull>0 && !e.dead;
const nearby = (s,e,d) => e.pos.distanceToSquared(s.pos)<=d*d;

const towers = [
  point('Tidewatch', -30,-96,-880), point('East saddle',350,-77,-1230),
  point('Storm mast',1020,24,-630), point('West saddle',-855,5,-720)
];
const launchBay=point('Escape channel',-160,50,-905,72);
const crashSite=point('Lin’s grounded fighter',440,114,-1740,85);

// Switching navigation is reversible until one of the two transfers finishes.
export function divertToLin(s){
  if(s.mode!=='story'||s.missionIndex!==0||s.missionStatus!=='active'||s.leg!==3||s.linOutcome)return false;
  s.divert=!s.divert;
  s.linkTime=0;
  s.manualTarget=false;
  s.guide=s.divert?crashSite:towers[2];
  s.objective=s.divert?'Restart Lin’s fighter':'Restore Storm mast · charge the convoy shields';
  return true;
}

const corridor = [
  point('Shadow of the wreck',-485,65,-1080),
  point('Silent crossing',-220,-105,-2440),
  point('Listening post',370,45,-3660)
];
const escape = [
  point('Relay uplink',265,60,-1480),point('Cold channel',-220,-130,-3030),
  point('Fleet transmitter',135,180,-4260)
];

function setGuide(s, target, instruction) {
  s.guide=target;
  s.objective=instruction;
}

function moveOn(s, message) {
  s.leg++;
  s.objectiveProgress=s.leg;
  s.legTime=0;
  s.linkTime=0;
  s.manualTarget=false;
  s.message=message;
}

function launchWave(s,spawn,anchor,ships) {
  return ships.map(([id,x,y,z])=>spawn(s,id,[anchor.x+x,anchor.y+y,anchor.z+z]));
}

function rendezvous(s, target, dt, seconds, instruction) {
  const range=target.radius;
  if(nearby(s,target,range))s.linkTime+=dt;
  else s.linkTime=0;
  setGuide(s,target, s.linkTime>0
    ? instruction+' · hold '+Math.ceil(seconds-s.linkTime)+'s'
    : instruction+' · brake early, hold within '+range+' u');
  return s.linkTime>=seconds;
}

function firstFlight(s,dt,{spawnEnemy,success,fail}) {
  if(s.leg===0){
    const scouts=s.entities.filter(e=>e.team==='enemy'&&alive(e));
    if(scouts.length){
      setGuide(s,scouts[0],'Silence the scouts · '+scouts.length+' left');
      return;
    }
    moveOn(s,'Iona: They jammed our alarm. Fly the ridge line and restart the four warning masts.');
  }
  if(s.leg===3&&s.divert&&!s.linOutcome){
    if(rendezvous(s,crashSite,dt,5,'Jump-start Lin’s fighter')){
      s.linOutcome='wing';
      s.linkTime=0;
      s.message='Lin: Ignition! I owe you a flight. I’ll take Tal’s left wing tomorrow.';
      s.powerups.push({id:'lin-cache',kind:'rapid',pos:crashSite.pos.clone()});
      setGuide(s,towers[2],'Restore Storm mast · 3/4');
    }
    return;
  }
  const tower=towers[s.leg-1];
  if(tower){
    const flyby=s.leg===4;
    if(flyby)setGuide(s,tower,'Fly through the West saddle uplink · 4/4');
    if(flyby?nearby(s,tower,tower.radius):rendezvous(s,tower,dt,4,'Restore '+tower.name+' · '+s.leg+'/4')){
      if(s.leg===2){
        // The lead cuts across Lin's distress call. Its wing follows the mast route.
        launchWave(s,spawnEnemy,tower.pos,[['wraith',155,60,-410]]);
        for(const side of [-1,1]){
          spawnEnemy(s,'wraith',[tower.pos.x+350,tower.pos.y+side*52,tower.pos.z+280+side*70],
            {variant:'drone',name:'Saddle raider',maxHull:14,maxShield:6});
        }
      }
      const messages=[
        '',
        'Lin: East saddle calling. Is anyone still up there? My flight battery is gone.',
        'Lin: One spare cell. Send it to Storm mast for the transports or bring it to my fighter. I can fly cover.',
        'Iona: Storm mast is live. West saddle is the last one.',
        'Vale: The colonies heard us. A bomber is closing on the docking arm. Get back here!'
      ];
      if(s.leg===3&&!s.linOutcome){
        s.linOutcome='shield';
        messages[3]='Lin: The cell is feeding the convoy shields. I’ll stay in the bunker and guide you to West saddle.';
      }
      moveOn(s,messages[s.leg]);
      if(s.leg===3)setGuide(s,towers[2],'Restore Storm mast · charge the convoy shields');
      if(s.leg===5){
        const bomber=spawnEnemy(s,'ravager',[-110,55,-740],{id:'dock-raider',name:'Dock raider'});
        bomber.guard=landmark(s,'station').pos;
      }
    }
    return;
  }
  const raider=find(s,'dock-raider');
  if(alive(raider)){
    if(s.legTime>=90)return fail(s,'The bomber destroyed the docking arm. Intercept it as soon as the last mast is online.');
    setGuide(s,raider,'Stop the Aurora bombing run · '+Math.ceil(90-s.legTime)+'s');
    return;
  }
  if(s.leg===5)moveOn(s,'Vale: The docks are safe. Send the evacuation order from Aurora.');
  if(s.leg===6){
    if(rendezvous(s,landmark(s,'station'),dt,3,'Transmit the evacuation order')){
      moveOn(s,'Lin: They heard you! The yard is coming apart. Follow the lights out!');
      setGuide(s,launchBay,'Escape through the outer gantry');
    }
    return;
  }
  if(s.legTime>=60)return fail(s,'The yard collapsed. Boost toward the outer gantry after transmitting.');
  setGuide(s,launchBay,'Escape the yard · '+Math.ceil(60-s.legTime)+'s');
  if(nearby(s,launchBay,launchBay.radius))success(s);
}

const evacuation=[
  point('South channel',-65,-75,-1480),point('Haven convoy',-72,44,-3250),
  point('Shelter arc',610,116,-2040),point('Docking lane',-160,50,-417)
];
const finalPass=[
  point('Fleet rendezvous',640,110,-1940),point('Outer stabilizer',-450,80,-3430),
  point('Gate approach',0,20,-900)
];

const gateControls={
  open:point('Public transmitter',720,85,-540),
  seal:point('Quarantine switch',-730,90,-650)
};

function convoy(s,dt,ops,finale) {
  const formation=s.entities.filter(e=>e.role==='escort');
  const lead=formation[0];
  const lost=formation.find(e=>!alive(e));
  if(lost)return ops.fail(s,lost.name+' was destroyed. Intercept bombers before they reach the convoy.');
  const route=finale?finalPass:evacuation;
  const waypoint=route[s.leg];
  if(!waypoint){
    if(!finale)return ops.success(s);
    if(!s.gatePolicy){
      s.entities=s.entities.filter(e=>e.role!=='escort');
      s.guide=null;
      s.status=s.missionStatus='gateway';
      s.boosting=false;
      return;
    }
    const beacon=gateControls[s.gatePolicy];
    if(s.leg===route.length){
      const action=s.gatePolicy==='open'?'Publish the safe route':'Lock out the pursuit fleet';
      if(rendezvous(s,beacon,dt,5,action))moveOn(s,'Sera: Convoy through. Cross the gateway before the aperture closes.');
    }else{
      const gate=landmark(s,'gateway');
      if(crossedGateway(s.previousPosition,s.pos,gate.pos,s.ship.radius))return ops.success(s);
      const aligned=s.pos.z>gate.pos.z&&Math.hypot(s.pos.x-gate.pos.x,s.pos.y-gate.pos.y)<Math.max(35,(s.pos.z-gate.pos.z)*.52);
      const aim=aligned?{...gate,radius:1}:{...gate,name:'Gate approach',pos:new Vector3(0,20,-645),radius:55,waypoint:true};
      setGuide(s,aim,(aligned?'Fly through the ring':'Line up with the gate')+' · '+Math.ceil(90-s.legTime)+'s');
      if(s.legTime>=90)return ops.fail(s,'The aperture closed before you crossed.');
    }
    return;
  }
  const close=nearby(s,lead,420);
  const holding=formation.every(e=>e.arrived);
  for(const e of formation)e.waiting=!close;
  const threat=s.entities.find(e=>alive(e)&&e.role==='bomber');
  const hull=Math.ceil(100*Math.min(...formation.map(e=>e.hull/e.maxHull)));
  if(!close)setGuide(s,lead,'Rejoin the convoy within 420 u · hull '+hull+'%');
  else if(threat)setGuide(s,threat,'Intercept the bomber · convoy hull '+hull+'%');
  else setGuide(s,lead,'Cover '+lead.name+' to '+waypoint.name+' · '+(s.leg+1)+'/'+route.length+' · hull '+hull+'%');
  if(!holding || !close || threat)return;
  if(!finale&&s.leg===1){
    const second=ops.createEntity(s,'horizon','ally',lead.pos.clone().add(new Vector3(80,5,-70)).toArray(),'escort',{
      name:'Haven transport',maxHull:180,maxShield:s.storyChoices['first-flight']==='shield'?195:130,arrived:true
    });
    formation.push(second);
  }
  moveOn(s,!finale&&s.leg===0?'Tal: The Haven families are stranded. We’re turning out to pick them up.':
    !finale&&s.leg===1?'Tal: Haven is in formation. Cover both transports back to Aurora.':
    s.leg===route.length-1?'Tal: Everyone made it. The last ship is clear.':'Tal: New contacts. Draw them away from the transports!');
  const next=route[s.leg];
  if(next){
    formation.forEach((e,i)=>{
      e.destination=next.pos.clone().add(new Vector3(i*70,i*24,i*55));
      e.arrived=false;
      e.shield=e.maxShield;
    });
    launchWave(s,ops.spawnEnemy,lead.pos,[['ravager',215,30,-370],['wraith',-120,65,-320]]);
  }
}

function infiltration(s,dt,ops) {
  const wp=corridor[s.leg];
  if(wp){
    if(s.speed>100 && !s.alarm && nearby(s,wp,500) && coverTime(s,s.pos,wp.pos)===Infinity){
      s.alarm=true;s.alarmsRaised++;
      launchWave(s,ops.spawnEnemy,wp.pos,[['wraith',110,90,-260],['wraith',-110,-15,-290]]);
      s.message='Iona: Our access code just went dead. They heard our engines. Interceptors inbound!';
    }
    const status=s.alarmsRaised?'Code burned':'Code intact';
    if(rendezvous(s,wp,dt,5,'Sensor '+(s.leg+1)+'/3 · '+status+' · speed ≤100')){
      s.alarm=false;
      const finalOrder=alive(find(s,'corridor-blocker'))
        ? 'Vale: Their receivers are down. Destroy the Ravager.'
        : 'Vale: Receivers down and the Ravager is gone. Head for the beacon.';
      moveOn(s,s.leg===2?finalOrder:'Iona: Sensor looped. Stay below 100 near the next receiver.');
    }
    return;
  }
  const blocker=find(s,'corridor-blocker');
  if(alive(blocker))setGuide(s,blocker,'Disable the blockade ship to open the passage');
  else{
    const gate=landmark(s,'beacon');
    setGuide(s,gate,'Take the stolen access codes to the distress beacon');
    if(nearby(s,gate,gate.radius))ops.success(s);
  }
}

function relay(s,dt,ops) {
  if(!s.scanned.has('relay')){
    setGuide(s,landmark(s,'relay'),'Scan the relay to steal the siege coordinates');
    return;
  }
  if(!s.leg){
    moveOn(s,'Sera: The transmission is fragmented. Carry the data through three uplinks before they trace us.');
    s.traceTime=175;
  }
  const uplink=escape[s.leg-1];
  s.traceTime-=dt;
  if(s.traceTime<=0)return ops.fail(s,'Dominion traced the upload. Follow the amber uplinks and brake inside each signal.');
  if(rendezvous(s,uplink,dt,6,'Upload '+s.leg+'/3 · trace in '+Math.ceil(s.traceTime)+'s')){
    if(s.leg===3)return ops.success(s);
    if(s.leg===1&&s.storyChoices.shadows==='ghost'){
      moveOn(s,'Sera: Your stolen code still works. Their first patrol just waved us through. Go!');
      return;
    }
    launchWave(s,ops.spawnEnemy,uplink.pos,[['wraith',-160,95,-280],['ravager',120,-70,-420]]);
    moveOn(s,s.leg===2?'Kest: One last burst and we can warn the Leviathan.':'Sera: Packet received. Move before they triangulate.');
  }
}

function siege(s,dt,ops) {
  const carrier=find(s,'aurora-carrier');
  if(!alive(carrier))return ops.fail(s,'Leviathan lost. Destroy the red torpedoes before they hit the flight deck.');
  s.objectiveProgress=s.leg*2-(s.recharging?1:0);
  if(s.leg<3&&!s.recharging){
    if(!s.salvo && s.legTime>=10){
      s.salvo=true;
      for(const side of [-1,1]){
        const from=carrier.pos.clone().add(new Vector3(side*370,55,-670));
        ops.createEntity(s,'wraith','enemy',from.toArray(),'torpedo',{
          name:'Siege torpedo',maxHull:13,maxShield:0,radius:6,tracking:carrier
        });
      }
      s.message='Vale: Torpedoes on both flanks! Shoot them down before impact.';
    }
    const threat=s.entities.find(e=>alive(e)&&e.role==='torpedo');
    const attacker=s.entities.find(e=>alive(e)&&e.role==='bomber');
    const action=threat?'Shoot down torpedoes':attacker?'Intercept bombers':'Torpedoes in '+Math.max(0,Math.ceil(10-s.legTime))+'s';
    setGuide(s,threat||attacker||carrier,action+' · wave '+(s.leg+1)+'/3 · hull '+Math.ceil(100*carrier.hull/carrier.maxHull)+'%');
    if(s.salvo&&!threat&&!attacker){
      moveOn(s,['Vale: The first shot cracked their line. Bring your ship alongside to recharge us.',
        'Iona: The coupling is melting. Stay inside the marker while I bridge it.',
        'Vale: Last volley. Give me five seconds of power and I can open the corridor.'][s.leg]);
      s.recharging=true;
      s.objectiveProgress=s.leg*2-1;
    }
    if(!s.recharging)return;
  }
  if(rendezvous(s,carrierService(s,carrier),dt,5,'Transfer power to the Leviathan')){
    if(s.leg===3)return ops.success(s);
    s.recharging=false;s.salvo=false;s.legTime=0;
    s.objectiveProgress=s.leg*2;
    carrier.shield=carrier.maxShield;
    s.shield=s.maxShield;
    launchWave(s,ops.spawnEnemy,carrier.pos,[['ravager',230,56,-440],['wraith',-230,-28,-400],['ravager',-180,140,-620]]);
    s.powerups.push({id:'salvo-'+s.leg,kind:s.leg===1?'splitter':'rapid',pos:s.pos.clone()});
    s.message=s.leg===1?'Iona: I split your beam. Sweep the next formation with Fan fire.':'Vale: Rapid fire online. Keep the last torpedoes off our deck.';
  }
}
function carrierService(s,carrier){
  if(!s.service)s.service=point('Power coupling',carrier.pos.x+96,carrier.pos.y,carrier.pos.z,82);
  return s.service;
}

export function startOperation(s, mission, ops) {
  s.leg=0;s.legTime=0;s.linkTime=0;s.alarm=false;s.guide=null;
  s.linOutcome=null;s.divert=false;s.alarmsRaised=0;
  s.gatePolicy=null;s.service=null;s.recharging=false;s.salvo=false;
  if(!mission||s.signals)return;
  // Each step ends at moveOn, except for the flagship's damage phases.
  s.objectiveTotal={
    combat:towers.length+4, escort:evacuation.length,
    arrival:finalPass.length+2, breakthrough:corridor.length+1,
    scan:mission.id==='lost-signals'?1:escape.length+1, defend:6, boss:5
  }[mission.kind];
  if(mission.kind==='arrival'||mission.kind==='escort'){
    const finale=mission.kind==='arrival';
    const leader=ops.createEntity(s,'horizon','ally',[5,-16,-90],'escort',{
      id:'escort-transport',name:'Tal Renn',maxHull:185,
      maxShield:s.storyChoices['first-flight']==='shield'?220:155,radius:10,
      destination:(finale?finalPass:evacuation)[0].pos.clone(),arrived:false
    });
    if(s.storyChoices['first-flight']==='wing'){
      ops.createEntity(s,'spectre','ally',[-67,8,-134],'wingmate',{id:'lin-wing',name:'Lin Orra · rescue wing'});
      s.message=finale?'Lin: I heard your voice over East saddle. Let me guide the last ship home.':'Lin: Tal, check your left. That spare cell got me airborne. I have your wing.';
    }else if(s.storyChoices['first-flight']==='shield'){
      s.message=finale?'Tal: That old Storm mast cell still has one crossing left in it.':'Tal: Lin is guiding us from the bunker. Her battery just added 65 shield points to each transport.';
    }
    s.guide=leader;
    if(finale)launchWave(s,ops.spawnEnemy,leader.pos,[['ravager',135,85,-460],['wraith',-90,-50,-220]]);
  }
  if(mission.kind==='breakthrough'){
    for(const e of s.entities)e.guard=e.spawn;
    s.guide=corridor[0];
  }
  if(mission.kind==='scan'&&!s.signals)s.guide=landmark(s,mission.landmark);
  if(mission.kind==='boss'){
    for(const side of [-1,1]){
      const generator=ops.createEntity(s,'ravager','enemy',[side*1250,side*120,-1700],'generator',{
        name:side>0?'Starboard generator':'Port generator',maxHull:135,maxShield:60,radius:13
      });
      const guard=ops.spawnEnemy(s,'wraith',[side*1120,side*140,-1470]);
      guard.guard=generator.pos;
      if(!s.guide)s.guide=generator;
    }
  }
}

export function updateOperation(s,m,dt,ops){
  s.legTime+=dt;
  if(m.kind==='combat')return firstFlight(s,dt,ops);
  if(m.kind==='escort'||m.kind==='arrival')return convoy(s,dt,ops,m.kind==='arrival');
  if(m.kind==='breakthrough')return infiltration(s,dt,ops);
  if(m.kind==='scan')return relay(s,dt,ops);
  if(m.kind==='defend')return siege(s,dt,ops);
  const boss=find(s,'eclipse-boss');
  const active=s.entities.filter(e=>e.role==='generator'&&alive(e));
  const emitter=active[0];
  s.objectiveProgress=2-active.length+s.bossPhase-1;
  if(emitter)setGuide(s,emitter,'Destroy generators · '+active.length+' left · Eclipse shield linked');
  else if(!alive(boss)&&s.bossPhase===3)ops.success(s);
  else setGuide(s,boss,['','Break the exposed shield','Breach the command armor','Destroy the reactor'][s.bossPhase]);
}
