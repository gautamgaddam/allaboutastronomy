import {instrumentData} from './novaCockpit.js';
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

test('cockpit shows sector heading, bank, pitch and target range without rotating the ship',()=>{
  const s={q:new Quaternion(),pos:new Vector3(1,2,3),target:new Vector3(4,6,3)};
  assert.equal(instrumentData(s).range,5);
  for(const [angle,heading] of [[0,0],[Math.PI/2,270],[-Math.PI/2,90],[Math.PI,180]]){
    s.q.setFromAxisAngle(new Vector3(0,1,0),angle);
    const before=s.q.clone();
    assert.equal(instrumentData(s).heading,heading);
    assert.ok(s.q.equals(before));
  }
  s.q.setFromAxisAngle(new Vector3(1,0,0),.45);
  assert.ok(Math.abs(instrumentData(s).pitch-.45)<1e-8);
  s.q.setFromAxisAngle(new Vector3(0,0,1),-.34);
  assert.ok(Math.abs(instrumentData(s).bank+.34)<1e-8);
});

test('cooperative range follows the current snapshot and clears on lost contact',()=>{
  const s={mode:'multiplayer',q:new Quaternion(),pos:new Vector3(),target:new Vector3(20,0,0),targetId:'chosen',
    entities:[{id:'chosen',pos:new Vector3(0,0,48),hull:40}]};
  assert.equal(instrumentData(s).range,48);
  s.entities[0].pos.z=-101;
  assert.equal(instrumentData(s).range,101);
  s.entities=[];
  assert.equal(instrumentData(s).range,null);
});

test('camera arcs through chase, north-up and cockpit while facing either pole',()=>{
  for(const heading of [0,175,180,269]){
    const camera=new PerspectiveCamera(64,16/9);
    const follow=createFlightCamera(camera,true);
    const state={q:new Quaternion().setFromAxisAngle(new Vector3(0,1,0),heading*Math.PI/180),pos:new Vector3()};
    const frame=mode=>camera.lookAt(follow(state,mode,12,26,8,1/60,false,1));
    frame('chase');
    for(const mode of ['overhead','chase','cockpit','overhead','cockpit','chase']){
      for(let tick=0;tick<38;tick++){
        const prev=camera.quaternion.clone(),p=camera.position.clone();
        frame(mode);
        assert.ok(prev.angleTo(camera.quaternion)<.19,mode+' orientation at '+tick);
        assert.ok(p.distanceTo(camera.position)<16,mode+' position at '+tick);
        if(mode==='overhead'&&tick===15)assert.ok(camera.position.y>15&&camera.position.y<103);
      }
      if(mode==='overhead'){
        assert.ok(camera.position.distanceTo(new Vector3(0,108,0))<1e-7);
        assert.ok(camera.up.distanceTo(new Vector3(0,0,-1))<1e-7);
      }
    }
  }
});
test('sustained yaw keeps cockpit sight aligned with the weapon direction',()=>{
  const state=createGame('spectre','free'),camera=new PerspectiveCamera(64,16/9);
  const follow=createFlightCamera(camera,true);
  for(let tick=0;tick<60;tick++){
    stepGame(state,['arrowleft']);
    camera.lookAt(follow(state,'cockpit',12,24,5,1/60,false,1));
    const nose=new Vector3(0,0,-1).applyQuaternion(state.q);
    assert.ok(camera.getWorldDirection(new Vector3()).distanceTo(nose)<1e-8);
  }
});
