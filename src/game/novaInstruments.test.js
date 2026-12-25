import test from 'node:test';
import assert from 'node:assert/strict';
import {integrityVisible} from './novaInstruments.js';
import {horizon} from './novaHorizon.js';

test('impact rails show on hits, expire in simulation time, and retain critical or inspected readings',()=>{
  const s={time:6,lastHit:-100,hull:100,shield:100};
  assert.equal(integrityVisible(s,false),false);
  s.shield=38;s.lastHit=6;
  assert.equal(integrityVisible(s,false),true);
  s.time=10;
  assert.equal(integrityVisible(s,false),false);
  assert.equal(integrityVisible(s,true),true);
  s.hull=25;
  assert.equal(integrityVisible(s,false),true);
  s.hull=100;s.shield=100;s.lastHit=10;s.docked=true;
  assert.equal(integrityVisible(s,false),false);
});
test('city and mountain backdrops stay outside the playable foreground',()=>{
  for(const [sector,count] of [[0,2],[1,1],[2,0]]){
    const scene=horizon(sector,0);
    assert.equal(scene.children.length,count);
    if(count){
      const points=scene.children[0].geometry.attributes.position;
      for(let i=0;i<points.count;i++)assert.ok(Math.hypot(points.getX(i),points.getZ(i))>5800);
    }
  }
});
