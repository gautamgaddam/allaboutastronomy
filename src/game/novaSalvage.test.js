import test from 'node:test';
import assert from 'node:assert/strict';
import {awardSalvage,contract} from './novaSalvage.js';
import {createGame,retryMission} from './novaSim.js';
import {packStage,readStage,resumeStage} from './novaRecovery.js';

test('salvage persists through checkpoints and clears on retry',()=>{
  const s=createGame();
  const foe={hitBy:'player'};
  awardSalvage(s,{hitBy:'wing'});
  assert.equal(s.salvage,null);
  awardSalvage(s,foe);
  awardSalvage(s,foe);
  const next=createGame();
  resumeStage(next,readStage(next,packStage(s)));
  next.shield=60;
  next.arsenal.ammo=2;
  awardSalvage(next,{...foe,command:true});
  assert.equal(next.salvage.scrap,70);
  assert.equal(next.shield,85);
  assert.equal(next.arsenal.ammo,3);
  assert.ok(contract(next).earned);
  retryMission(next);
  assert.equal(next.salvage,null);
});
test('special targets advance their challenges independently of module kills',()=>{
  const s=createGame();
  for(const index of [5,6]){
    s.missionIndex=index;
    assert.equal(contract(s).earned,false);
    for(let i=0;i<index-4;i++)awardSalvage(s,{role:index===5?'torpedo':'generator',hitBy:'player'});
    assert.ok(contract(s).earned);
  }
  assert.equal(s.salvage.kills,0);
  for(const moduleId of ['Afterburn','Spitfire']){
    Object.assign(s,{moduleId,boost:0,heat:70});
    for(let i=0;i<3;i++)awardSalvage(s,{hitBy:'player'});
    if(moduleId==='Afterburn'){assert.equal(s.boost,100);assert.equal(s.heat,0);}
    else assert.equal(s.rapidSeconds,6);
    assert.equal(s.arsenal.ammo,6);
  }
});
