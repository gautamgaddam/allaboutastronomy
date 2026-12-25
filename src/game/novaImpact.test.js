import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene, PerspectiveCamera, Vector3} from 'three';
import {impactBatches} from './novaImpact.js';

test('Blender debris samples simulation time and respects reduced motion and phone budgets',()=>{
  const scene=new Scene();
  const paint=impactBatches(scene,new PerspectiveCamera(),null,null);
  const pos=new Vector3(1,3,5);
  const burst={kind:'explosion',pos,life:.9,maxLife:1,size:3};
  const shot={kind:'missile',pos,velocity:new Vector3(0,0,-200),trail:[pos.clone().setZ(11)]};
  const state={pos,shots:[shot],effects:[burst]};
  const panels=scene.children.find(mesh=>mesh.material.vertexColors);
  const snapshot=()=>Array.from(panels.instanceMatrix.array.slice(0,16*panels.count));
  paint(state,false,false);
  assert.equal(panels.count,12);
  const first=snapshot();
  paint(state,false,false);
  assert.deepEqual(snapshot(),first);
  burst.life=.4;
  paint(state,false,false);
  assert.notDeepEqual(snapshot(),first);
  paint(state,true,false);
  assert.equal(panels.count,6);
  for(const mesh of scene.children)assert.ok(mesh.instanceMatrix.array.every(Number.isFinite));
  paint(state,true,true);
  assert.equal(panels.count,0);
  assert.ok(scene.children.some(mesh=>mesh.count>0));
  paint({shots:[],effects:[]},false,false);
  assert.ok(scene.children.every(mesh=>mesh.count===0));
});

test('fireball shader has phase data before the first explosion and honors reduced motion',()=>{
  const scene=new Scene();
  const paint=impactBatches(scene,new PerspectiveCamera(),null,null);
  const fire=scene.children.find(m=>m.material.isShaderMaterial);
  assert.ok(fire.instanceColor);
  const state={effects:[{kind:'explosion',pos:new Vector3(),life:.8,maxLife:1,size:2}]};
  paint(state,true,false);
  assert.equal(fire.count,3);
  assert.ok(Math.abs(fire.instanceColor.getX(0)-.2)<1e-5);
  paint(state,false,true);
  assert.equal(fire.count,0);
});

test('bolt heads survive reduced motion while metal sparks fade and stay bounded',()=>{
  const scene=new Scene(),paint=impactBatches(scene,new PerspectiveCamera(),null,null);
  const pos=new Vector3(0,0,-60);
  const hit={pos,kind:'impact',life:.2,maxLife:.4,size:1};
  const state={shots:[{pos,kind:'bolt'}],effects:[hit]};
  const rays=scene.children.find(m=>m.geometry.type==='ConeGeometry');
  paint(state,false,false);assert.equal(rays.count,12);
  paint(state,true,false);assert.equal(rays.count,6);
  paint(state,true,true);assert.equal(rays.count,0);
  assert.equal(scene.children.reduce((n,m)=>n+m.count,0),1);
  state.effects=Array(120).fill(hit);
  paint(state,false,false);assert.equal(rays.count,230);
});
