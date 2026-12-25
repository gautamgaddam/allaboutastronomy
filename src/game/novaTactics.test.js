import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {attackWindow,coverTime,crossedGateway,gateway,queueDash,tacticsHUD} from './novaTactics.js';
import {createGame,stepGame} from './novaSim.js';

test('a dash commits thrust once, can be braked and is independent of frame rate',()=>{
  const run=(fps,side)=>{
    const s=createGame();
    assert.ok(queueDash(s,side));
    const events=[];
    for(let i=0;i<fps;i++)events.push(...stepGame(s,[],1/fps));
    assert.equal(events.filter(e=>e.type==='dash').length,1);
    assert.equal(s.dash.ticks,0);
    assert.equal(s.dash.cooldown,121);
    assert.ok(!queueDash(s,-side));
    assert.ok(Math.abs(s.boost-86)<.01);
    assert.ok(s.velocity.x*side>0);
    const x=s.pos.x;
    for(let i=0;i<121;i++)stepGame(s,[' ']);
    assert.ok(queueDash(s,-side));
    stepGame(s,[]);
    stepGame(s,[' ']);
    assert.equal(s.dash.ticks,0);
    return x;
  };
  assert.equal(run(30,1),run(60,1));
  assert.equal(run(120,1),-run(60,-1));
  const s=createGame();s.boost=24;
  assert.ok(!queueDash(s,1));
  assert.ok(!queueDash(createGame('spectre','test'),1));
});

test('both sides lose fire through cover and a lock breaks only when sight is lost',()=>{
  const s=createGame(),e=s.entities[0],events=[];
  const notify=(_,name)=>events.push(name);
  e.pos.copy(s.pos);e.pos.z+=160;e.q.identity();e.cooldown=0;
  s.bodies=[];
  assert.ok(!attackWindow(s,e,s,1/60,notify));
  assert.ok(queueDash(s,1));
  s.attackSlots=0;attackWindow(s,e,s,1/60,notify);
  assert.deepEqual(events,['lock']);
  assert.equal(tacticsHUD(s).threat.escort,false);
  s.bodies=[{kind:'cover',pos:s.pos.clone().lerp(e.pos,.5),radius:30}];
  for(const [a,b] of [[s,e],[e,s]])assert.equal(coverTime(s,a.pos,b.pos),.3125);
  s.attackSlots=0;attackWindow(s,e,s,1/60,notify);
  assert.deepEqual(events,['lock','break-lock']);
  assert.ok(tacticsHUD(s).broken&&s.covered);
  assert.equal(e.lockTime,0);
  for(const [a,b,team] of [[s,e,'player'],[e,s,'enemy']]){
    const pos=a.pos.clone().lerp(b.pos,.30);
    s.shots.push({team,pos,prev:pos.clone(),velocity:b.pos.clone().sub(a.pos).setLength(500),damage:10,life:1});
  }
  stepGame(s,[]);
  assert.equal(s.shots.length,0);
  assert.equal(s.effects.filter(f=>f.kind==='impact').length,2);
});

test('cross the open gateway plane forward with hull clearance, even on a long step',()=>{
  const gate=new Vector3(...gateway),a=gate.clone(),b=gate.clone();
  a.z+=80;b.z-=100;
  assert.ok(!crossedGateway(a,a,gate,7));
  assert.ok(!crossedGateway(b,a,gate,7));
  assert.ok(crossedGateway(a,b,gate,7));
  a.x=b.x=42;
  assert.ok(!crossedGateway(a,b,gate,7));
});

test('difficulty limits simultaneous warnings and bombers give a longer cue',()=>{
  for(const [difficulty,slots] of [['easy',1],['medium',2],['hard',3]]){
    const s=createGame('spectre','story',0,{},difficulty);
    const attacker={pos:s.pos.clone(),q:s.q.clone(),role:'interceptor',cooldown:0};
    attacker.pos.z+=180;
    const locks=[];
    for(let i=0;i<4;i++){
      const e={...attacker};
      attackWindow(s,e,s,1/60,()=>{});
      if(e.lockTime)locks.push(e);
    }
    assert.equal(locks.length,slots);
    s.attackSlots=0;
    const bomber={...attacker,role:'bomber'};
    attackWindow(s,bomber,s,1/60,()=>{});
    assert.ok(bomber.lockDuration>locks[0].lockDuration);
    s.velocity.x=120;
    s.attackSlots=0;
    attackWindow(s,locks[0],s,1/60,()=>{});
    assert.ok(locks[0].cooldown>0&&tacticsHUD(s).broken);
  }
});
