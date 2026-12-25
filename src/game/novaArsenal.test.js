import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {createGame,stepGame,retryMission} from './novaSim.js';
import {combatRate} from './novaCombat.js';
import {equip,guns,racks,systems} from './novaArsenal.js';
import {packStage,readStage,resumeStage} from './novaRecovery.js';

function range(){
  const s=createGame();
  s.bodies=[];s.plates=[];s.unlockedGear=8;
  s.entities.forEach((e,i)=>{e.pos.set(30*i,0,-120);e.spawn.copy(e.pos);});
  return s;
}
test('fresh Salvo acquires before input and a tap launches without charging',()=>{
  const s=range();
  assert.equal(s.loadout.rack,'Salvo');
  stepGame(s,[]);
  assert.equal(s.arsenal.locks.length,2);
  s.arsenal.launch=true;
  stepGame(s,[]);
  assert.equal(s.shots.length,3);
  assert.deepEqual(new Set(s.shots.map(b=>b.seek)),new Set(s.arsenal.locks));
});

test('salvo impacts trigger one brief slowdown unless focus is disabled',()=>{
  for(const enabled of [true,false]){
    const s=range();
    s.focusEnabled=enabled;
    s.arsenal.launch=true;
    let beats=0,minRate=1;
    for(let i=0;i<200;i++){
      const active=s.focus.impactTicks>0;
      stepGame(s,[]);
      if(!active&&s.focus.impactTicks>0)beats++;
      minRate=Math.min(minRate,combatRate(s));
    }
    assert.equal(beats,enabled?1:0);
    assert.ok(Math.abs(minRate-(enabled ? .32 : 1))<1e-6);
    assert.ok(!s.focus.impactTicks);
  }
});

test('automatic flares deflect incoming seekers once per cooldown',()=>{
  const s=range();
  const incoming=()=>({
    team:'enemy',kind:'missile',seek:'player',life:4,damage:20,
    pos:s.pos.clone().add(new Vector3(0,0,-100)),prev:new Vector3(),velocity:new Vector3(0,0,180)
  });
  const first=incoming(),second=incoming();
  s.shots.push(first);
  stepGame(s,[]);
  assert.equal(first.seek,null);
  assert.ok(first.velocity.x>0);
  assert.ok(s.arsenal.flaring>0);
  assert.equal(s.arsenal.system,8);
  s.shots.push(second);
  stepGame(s,[]);
  assert.equal(second.seek,'player');
});

test('aim assist can lead a visible fighter while the selected one is behind the ship',()=>{
  for(const assist of [true,false]){
    const s=range();
    s.assist=assist;
    s.entities[0].pos.copy(s.pos).add(new Vector3(0,0,120));
    s.targetId=s.entities[0].id;
    s.manualTarget=true;
    s.entities[1].pos.copy(s.pos).add(new Vector3(24,0,-120));
    stepGame(s,['f']);
    const bolt=s.shots.find(b=>b.ownerId==='player');
    assert.ok(bolt);
    assert.equal(bolt.velocity.x>10,assist);
  }
});

test('new cover between lock and launch cancels a salvo without spending ammo',()=>{
  const s=range();
  stepGame(s,[]);
  assert.equal(s.arsenal.locks.length,2);
  s.bodies.push({pos:s.pos.clone().add(new Vector3(0,0,-30)),radius:20});
  s.arsenal.launch=true;
  stepGame(s,[]);
  assert.equal(s.shots.length,0);
  assert.equal(s.arsenal.ammo,6);
  assert.deepEqual(s.arsenal.locks,[]);
});

test('release launches a multi-lock salvo and reload prevents rapid relaunch',()=>{
  const s=range();
  equip(s,{rack:'Salvo'});
  for(let i=0;i<54;i++)stepGame(s,['m']);
  assert.equal(s.shots.length,0);
  stepGame(s,[]);
  assert.equal(s.shots.length,3);
  assert.equal(new Set(s.shots.map(b=>b.seek)).size,2);
  stepGame(s,['m']);stepGame(s,[]);
  assert.equal(s.arsenal.ammo,5);
  const fresh=range();
  resumeStage(fresh,readStage(fresh,packStage(s)));
  assert.equal(fresh.loadout.rack,'Salvo');
  assert.equal(fresh.arsenal.ammo,5);
  for(let i=0;i<135;i++)stepGame(fresh,[]);
  assert.ok(fresh.entities.some(e=>e.shield<e.maxShield||e.dead));
  retryMission(fresh);
  assert.equal(fresh.arsenal.ammo,6);
  assert.equal(fresh.loadout.rack,'Salvo');
});
test('solid cover denies lock and consumes no ammo',()=>{
  const s=range();
  s.bodies.push({pos:new Vector3(0,0,0),radius:35});
  stepGame(s,['m']);stepGame(s,[]);
  assert.equal(s.shots.length,0);assert.equal(s.arsenal.ammo,6);
});
test('all guns, payloads and support systems obey chapter unlocks and cooldowns',()=>{
  const s=range();
  equip(s,{gun:'Railgun',rack:'EMP',system:'Strike'});
  assert.deepEqual(s.loadout,{gun:'Pulse',rack:'Seeker',system:'Flares'});
  for(const gun of Object.keys(guns)){
    const g=range();equip(g,{gun},8);
    for(let i=0;i<60;i++)stepGame(g,['f']);
    assert.ok(g.energy<100,gun);
    assert.ok(g.shots.length||g.links.length||g.entities.some(e=>e.shield<e.maxShield),gun);
  }
  for(const rack of Object.keys(racks)){
    const g=range();equip(g,{rack},8);stepGame(g,['m']);stepGame(g,[]);
    assert.equal(g.shots.length,racks[rack][1]);
    for(let i=0;i<200;i++)stepGame(g,[]);
    assert.ok(g.shots.every(b=>Number.isFinite(b.pos.length())));
  }
  for(const system of Object.keys(systems)){
    const g=range();equip(g,{system},8);g.arsenal.activate=true;stepGame(g,[]);
    const cooldown=g.arsenal.system;assert.ok(cooldown>0,system);
    g.arsenal.activate=true;stepGame(g,[]);assert.ok(g.arsenal.system<cooldown);
  }
});
test('dock ambush spawns once, brings two allies and enters barrage after shield loss',()=>{
  const s=range();s.leg=5;
  const lead=s.entities[0];lead.id='dock-raider';
  stepGame(s,[]);
  assert.equal(s.entities.filter(e=>e.role==='support').length,2);
  const n=s.entities.length;
  lead.shield=0;stepGame(s,[]);stepGame(s,[]);
  assert.equal(lead.phase,2);
  assert.equal(s.entities.length,n+3);
  assert.equal(s.entities.filter(e=>e.command).length,1);
});
test('identical lock and release inputs agree at 30, 60 and 120 Hz',()=>{
  const results=[30,60,120].map(rate=>{
    const s=range();equip(s,{rack:'Salvo'});
    for(let i=0;i<rate;i++)stepGame(s,i<rate/2?['m']:[],1/rate);
    return s.shots.map(b=>[b.seek,b.pos.toArray(),b.trail.length]);
  });
  assert.deepEqual(results[0],results[1]);assert.deepEqual(results[1],results[2]);
});

test('Pincer flanks two contacts and Helix converges on one without spending extra magazines',()=>{
  for(const rack of ['Pincer','Helix']){
    const s=range();
    equip(s,{rack},2);
    s.arsenal.launch=true;
    stepGame(s,[]);
    const salvo=[...s.shots];
    assert.equal(new Set(salvo.map(b=>b.seek)).size,rack==='Pincer'?2:1);
    assert.equal(s.arsenal.ammo,5);
    assert.ok(salvo.some(b=>b.velocity.x<0)&&salvo.some(b=>b.velocity.x>0));
    const start=s.entities.map(e=>e.hull+e.shield);
    for(let n=0;n<110;n++)stepGame(s,[]);
    assert.ok(s.entities[0].hull+s.entities[0].shield<start[0]);
    if(rack==='Pincer')assert.ok(s.entities[1].hull+s.entities[1].shield<start[1]);
  }
});
test('assisted cruise gears increase speed without instantly teleporting velocity',()=>{
  const speeds=[0,1,2].map(gear=>{
    const s=range();
    s.velocity.set(0,0,0);s.gear=gear;
    stepGame(s,['cruise']);
    assert.ok(s.velocity.length()<3);
    for(let i=0;i<80;i++)stepGame(s,['cruise']);
    return s.velocity.length();
  });
  assert.ok(speeds[0]<speeds[1]&&speeds[1]<speeds[2]);
});

test('Extreme adds four dock escorts, two more reinforcements and resets on retry',()=>{
  function ambush(level){
    const s=createGame('spectre','story',0,{},level);
    s.leg=5;s.entities[0].id='dock-raider';stepGame(s,[]);
    return s;
  }
  const hard=ambush('hard'),extreme=ambush('extreme');
  assert.equal(extreme.entities.length,hard.entities.length+4);
  const n=extreme.entities.length;
  extreme.entities.find(e=>e.command).shield=0;
  stepGame(extreme,[]);stepGame(extreme,[]);
  assert.equal(extreme.entities.length,n+5);
  retryMission(extreme);
  assert.equal(extreme.difficulty,'extreme');
  assert.equal(extreme.fleetStage,0);
});

test('Trident converges and Skylance climbs above the line of fire',()=>{
  const s=range();equip(s,{gun:'Trident',rack:'Skylance'},1);
  stepGame(s,['f']);
  assert.equal(s.shots.length,3);
  const [left,center,right]=s.shots;
  assert.ok(left.velocity.x>center.velocity.x&&right.velocity.x<center.velocity.x);
  s.arsenal.launch=true;stepGame(s,[]);
  const rockets=s.shots.filter(b=>b.rack==='Skylance');
  assert.equal(rockets.length,3);
  assert.ok(rockets.every(b=>b.velocity.y>100));
});
