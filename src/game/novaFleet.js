import {Vector3} from 'three';
import {coverTime} from './novaTactics.js';

const names=['Keelbreaker','Ash Talon','Rime Lance','Hush','Crucible','Harbinger','Eclipse','Terminus'];
const classes=['drone','lancer','battery','bulwark','tender','jammer','sniper','warden'];
const alive=e=>e.team==='enemy'&&!e.dead&&e.hull>0;
const offset=new Vector3();
function formation(s,ops,anchor,count){
  // Reinforcements arrive in staggered pairs, including on the last boss phase.
  if(s.difficulty==='extreme')count+=count>=6?4:2;
  for(let i=0;i<count;i++){
    const variant=classes[i%classes.length],side=i%2?1:-1;
    const pos=anchor.clone().add(new Vector3(side*(65+37*Math.floor(i/2)),32+33*(i%3),-75-(i%4)*58));
    const heavy=variant==='bulwark'||variant==='warden';
    const unit=ops.spawnEnemy(s,'wraith',pos.toArray(),{variant,name:'Dominion '+variant,
      maxHull:(heavy?59:variant==='drone'?14:27)*s.difficultyRules.enemyHull,
      maxShield:heavy?31:8,radius:heavy?10:7});
    unit.cooldown+=i*.4;
  }
}
export function stepFleet(s,ops){
  const chapter=s.missionIndex;
  // Preserve the quiet sensor route and the distress signal decision.
  const ready=[s.leg===5,s.leg===1,s.leg===3&&s.entities.some(e=>e.id==='corridor-blocker'&&alive(e)),s.signals?.leg>=1,s.leg===3,
    s.leg===1&&!s.recharging,s.missionElapsed>6,s.leg===1][chapter];
  if(!s.fleetStage&&ready){
    const lead=s.entities.find(e=>alive(e)&&(chapter===0?e.id==='dock-raider':
      chapter===6?e.role==='boss':chapter===2?e.id==='corridor-blocker':['capital','bomber'].includes(e.role)));
    const anchor=s.pos.clone().add(offset.set(0,26,-425).applyQuaternion(s.q));
    const command=lead||ops.spawnEnemy(s,'executioner',anchor.toArray());
    command.command=true;command.variant='command-'+chapter;
    command.name=names[chapter];
    if(chapter!==6){
      command.radius=Math.max(command.radius,14);
      command.hull=command.maxHull=Math.max(command.hull,110*s.difficultyRules.enemyHull);
      command.shield=command.maxShield=Math.max(command.shield,46);
    }
    s.fleetStage=1;
    s.message=[
      'Fox One: Keelbreaker is lining up on the dock. We’ll cover your run. Watch for missiles on its second pass.',
      'Tal: Ash Talon has us bracketed. Strip its shields before the next run!',
      'Iona: Rime Lance is holding the exit. Keep the receivers behind you.',
      'Sera: Hush is tracing the beacon. Stay with the signal while Fox covers you.',
      'Kade: Crucible is guarding the last uplink. Watch the missile boats.',
      'Vale: Harbinger is closing. Save enough power to intercept the next volley.',
      'Iona: Eclipse launched its screen. We’ll draw them away from the generators.',
      'Tal: Terminus has orders to close the gate. Get us through before they fire.'
    ][chapter];
    formation(s,ops,chapter===6?anchor:command.pos,[6,4,3,3,5,4,8,6][chapter]);
    for(const side of [-1,1]){
      const pos=s.pos.clone().add(offset.set(27*side,6,12).applyQuaternion(s.q));
      ops.createEntity(s,'spectre','ally',pos.toArray(),'support',
        {side,expires:s.time+105,name:side===1?'Fox Two':'Fox One'});
    }
    ops.emit(s,'boss-phase',{phase:1});
  }
  if(!s.fleetStage)return;
  const command=s.entities.find(e=>e.command);
  if(chapter===6&&s.fleetStage===1&&command&&alive(command)&&s.bossPhase===3){
    s.fleetStage=2;
    formation(s,ops,command.pos,4);
  }
  if(command&&alive(command)&&chapter!==6){
    if(command.phase===1&&command.shield<=0){
      command.phase=2;
      s.message='Fox Two: '+command.name+' has lost shields. Missiles hot. Break behind cover!';
      ops.emit(s,'boss-phase',{phase:2});
      formation(s,ops,command.pos,3);
    }
    if(command.phase===2&&command.hull<command.maxHull*.4){
      command.phase=3;command.cooldown=0;
      s.message='Fox One: '+command.name+' is overloading its guns. Finish it or break away.';
      ops.emit(s,'boss-phase',{phase:3});
    }
  }
  if(s.tick%120!==0)return;
  for(const e of s.entities){
    if(!alive(e))continue;
    if(e.variant==='jammer'&&e.pos.distanceTo(s.pos)<260&&coverTime(s,e.pos,s.pos)===Infinity)s.arsenal.jammed=1.05;
    if(e.variant==='tender'||e.variant==='warden'){
      const key=e.variant==='tender'?'hull':'shield';
      const max=key==='hull'?'maxHull':'maxShield';
      const ally=s.entities.find(h=>alive(h)&&h!==e&&h[key]<h[max]&&h.pos.distanceTo(e.pos)<180&&coverTime(s,e.pos,h.pos)===Infinity);
      if(ally)ally[key]=Math.min(ally[max],ally[key]+5);
    }
  }
}
