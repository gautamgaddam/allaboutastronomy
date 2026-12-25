import test from 'node:test';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {FIXED_STEP,createGame,stepGame,resumeSignalRoute} from './novaSim.js';
import {queueDash,coverTime} from './novaTactics.js';
import {packStage,readStage,resumeStage} from './novaRecovery.js';
import {slabHit} from './novaYard.js';

test('campaign recovery preserves entity identity and subsequent combat without restoring spent points',()=>{
  for(let i=0;i<8;i++){
    const s=createGame('spectre','story',i);
    if(i===3)resumeSignalRoute(s,'rescue');
    queueDash(s,1);
    for(let j=0;j<20;j++)stepGame(s,['fire','cruise']);
    const fresh=createGame('spectre','story',i);
    fresh.pilot.stars=17;
    const raw=packStage(s), checkpoint=readStage(fresh,raw);
    assert.ok(checkpoint,'chapter '+(i+1));
    resumeStage(fresh,checkpoint);
    assert.equal(fresh.pilot.stars,17);
    if(i===3)assert.ok(fresh.entities.includes(fresh.signals.ship));
    if(i===1)assert.ok(fresh.entities.includes(fresh.guide));
    for(let j=0;j<120;j++)for(const g of [s,fresh])stepGame(g,['cruise']);
    assert.deepEqual(fresh.pos,s.pos);
    assert.deepEqual(fresh.entities.map(e=>e.pos),s.entities.map(e=>e.pos));
    assert.equal(fresh.shield,s.shield);
    assert.equal(readStage(fresh,raw.slice(0,60)),null);
    fresh.pilot.engine++;
    assert.equal(readStage(fresh,raw),null);
  }
});

test('automatic cruising, firing and roll are deterministic across display rates',()=>{
  const run=hz=>{
    const s=createGame();s.autoGuns=true;
    queueDash(s,-1);
    const events=[];
    for(let i=0;i<hz;i++)events.push(...stepGame(s,['cruise'],1/hz));
    assert.ok(events.some(e=>e.type==='fire'&&e.team==='player'));
    assert.equal(s.tick,120);
    assert.equal(s.dash.spin,0);
    assert.ok(s.pos.x<0&&s.pos.z<95&&s.speed>80);
    return [s.pos,s.velocity,s.energy,s.heat];
  };
  assert.equal(FIXED_STEP,1/120);
  for(const hz of [30,60,90,144])assert.deepEqual(run(hz),run(120));
});

test('deck and gantries block fire and glancing contact does not strip shields',()=>{
  const s=createGame(),from=new Vector3(0,0,0),to=new Vector3(0,-300,0);
  assert.equal(slabHit(s.plates[0],from,to,0),63/300);
  assert.equal(coverTime(s,from,to),63/300);
  const g=s.bodies.find(b=>b.kind==='yard');
  assert.ok(coverTime(s,g.pos.clone().addScalar(100),g.pos)<1);
  s.pos.set(0,-55.99,0);s.velocity.set(30,-6,0);
  stepGame(s,[]);
  assert.equal(s.shield,100);
  s.pos.y=-55.99;s.velocity.y=-100;
  stepGame(s,[]);
  assert.ok(s.shield<100&&s.pos.y>=-56);
});
