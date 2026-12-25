import test from 'node:test';
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {createRadio} from './novaRadio.js';
import {gunTrace,playerShotSpeed,hostileShotSpeed} from './novaBallistics.js';

test('orders play once per launch, cooldown drops stale warnings and late loads skip orders',()=>{
  const radio=createRadio();
  const game={missionIndex:1,missionStatus:'active',missionElapsed:0,hull:100,shield:100};
  assert.deepEqual(radio(game),{offset:4,duration:4});
  assert.equal(radio(game),undefined);
  game.shield=0;game.missionElapsed=1;
  assert.equal(radio(game),undefined);
  game.missionElapsed=6;
  assert.equal(radio(game),undefined);
  game.shots=[{team:'enemy',seek:'player'}];
  assert.equal(radio(game).offset,32);
  game.missionElapsed=14;
  assert.equal(radio(game),undefined);
  assert.equal(createRadio()(game),undefined);
  game.missionElapsed=0;
  assert.equal(radio(game).offset,4);
});
test('slower tracers grow from the muzzle, leaving collision segments intact',()=>{
  for(const [team,speed,length] of [['enemy',hostileShotSpeed({}),36],['player',playerShotSpeed(),46]]){
    assert.equal(speed,team==='enemy'?240:330);
    const shot={kind:team==='enemy'?'plasma':'bolt',team,life:2.89,velocity:new Vector3(0,0,speed),pos:new Vector3(0,0,100),prev:new Vector3(0,0,99)};
    assert.ok(Math.abs(gunTrace(shot).prev.z-100+speed*.01)<1e-6);
    shot.life=2;
    assert.equal(gunTrace(shot).prev.z,100-length);
    assert.equal(shot.prev.z,99);
  }
});
