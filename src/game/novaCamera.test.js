import assert from 'node:assert/strict';
import test from 'node:test';
import {PerspectiveCamera, Quaternion, Vector3} from 'three';
import {boundZoom, createFlightCamera} from './novaCamera.js';
import {markerPoint, lockInfo} from './novaRadar.js';
import {createGame, stepGame, leadSeconds} from './novaSim.js';

test('zoom has a safe range, eases in both directions and leaves the pilot untouched', () => {
  assert.deepEqual([-2,.9,12,NaN].map(boundZoom),[.55,.9,1.25,1]);
  const camera=new PerspectiveCamera(64,16/9);
  const follow=createFlightCamera(camera);
  const state={q:new Quaternion(),pos:new Vector3(50,90,0)};
  const update=(zoom,mode='chase')=>follow(state,mode,10,24,5,1/60,false,zoom);
  update(1);
  for(const zoom of [.55,1.25,1]){
    const end=24/zoom;
    for(let i=0;i<120;i++){
      const before=camera.position.z;
      update(zoom);
      assert.ok(camera.position.z>=Math.min(before,end) && camera.position.z<=Math.max(before,end));
      assert.ok(Math.abs(camera.position.z-before)<2);
    }
    assert.ok(Math.abs(camera.position.z-end)<.001);
  }
  update(1,'cockpit');
  const eye=camera.position.clone();
  for(let i=0;i<60;i++)update(1.25,'cockpit');
  assert.ok(camera.fov<70);
  assert.ok(camera.position.equals(eye));
  update(1);
  assert.equal(camera.fov,64);
  assert.deepEqual(state.pos.toArray(),[50,90,0]);
  assert.deepEqual(state.q.toArray(),[0,0,0,1]);
});

test('radar keeps the reticle on screen-space coordinates and points to rear contacts', () => {
  for(const [width,height] of [[390,844],[844,390],[1280,800]]){
    const at=p=>markerPoint(p,width,height);
    const center=at({x:0,y:0,front:true,visible:true});
    assert.deepEqual(center,{left:width/2,top:height/2,edge:false});
    for(const [x,y] of [[-2,0],[2,0],[0,2],[0,-2],[0,0]]){
      const point=at({x,y,front:false,visible:false});
      assert.ok(point.edge && Number.isFinite(point.angle));
      assert.ok(point.left>15 && point.left<width-15 && point.top>15 && point.top<height-15);
      if(x)assert.equal(Math.sign(point.left-width/2),Math.sign(x));
      if(y)assert.equal(Math.sign(point.top-height/2),-Math.sign(y));
    }
    assert.equal(at({x:Infinity,y:NaN}),null);
  }
});

test('a distant generator keeps its mission marker while nearby fighters get the combat lock', () => {
  const s=createGame('spectre','story',6);
  stepGame(s,[]);
  assert.equal(s.guide.role,'generator');
  assert.equal(lockInfo(s).role,'interceptor');
  const fighter=s.entities.find(e=>e.id===s.targetId);
  fighter.hull=0;
  assert.equal(lockInfo(s),null);
  stepGame(s,[]);
  assert.notEqual(s.targetId,fighter.id);
  assert.equal(lockInfo(s).role,'interceptor');
});

test('lead time tracks the weapon velocity in solo and cooperative flight',()=>{
  assert.equal(leadSeconds('story',220),.5);
  assert.equal(leadSeconds('free',440),1);
  assert.equal(leadSeconds('multiplayer',130),.5);
});
