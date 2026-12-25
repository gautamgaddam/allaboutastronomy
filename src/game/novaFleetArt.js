import {gunTrace} from './novaBallistics.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Box3,Mesh,MeshStandardMaterial,Vector3,InstancedMesh,Object3D,DynamicDrawUsage} from 'three';
import {sitePath} from '../sitePath.js';

const models=new Map();
const loader=new GLTFLoader();
// A missing or late GLB leaves the procedural hull in place. Cache CPU geometry
// only; each attached mesh has independent GPU resources for world disposal.
function geometryFor(name){
  if(!models.has(name)){
    models.set(name,loader.loadAsync(sitePath('/helion/'+name+'.glb')).then(({scene})=>{
      const mesh=scene.getObjectByProperty('isMesh',true);
      mesh.updateWorldMatrix(true,false);
      return mesh.geometry.applyMatrix4(mesh.matrixWorld);
    }).catch(()=>null));
  }
  return models.get(name);
}
export function mountFleetArt(model,name,radius){
  geometryFor(name).then(geometry=>{
    if(!geometry||!model.parent)return;
    const mount=new Mesh(geometry.clone(),new MeshStandardMaterial({vertexColors:true,roughness:.52,metalness:.36}));
    if(name==='hardpoints'){
      mount.scale.setScalar(model.userData.size/15);
      mount.position.set(0,.038*model.userData.size,-.09*model.userData.size);
      model.userData.mount=mount;
    }else{
      const size=new Box3().setFromObject(mount).getSize(new Vector3());
      mount.scale.setScalar(radius*1.92/Math.max(size.x,size.z));
      model.getObjectByName('ship_visual').visible=false;
    }
    model.add(mount);
  });
}

// Draw short, tapered segments sampled from actual trajectories in both renderers.
export function traces(state){
  const lines=[...(state.shots||[]).map(gunTrace),...(state.links||[])];
  for(const shot of state.shots||[]){
    if(!shot.trail)continue;
    for(let i=0;i<shot.trail.length;i++){
      lines.push({prev:shot.trail[i],pos:shot.trail[i+1]||shot.pos,kind:'trail',
        color:i<4?'#554d47':i<9?'#b8b5ad':'#ffe6be',team:shot.team});
    }
  }
  return lines;
}

export function missileBatch(scene){
  const pose=new Object3D(),dir=new Vector3(),forward=new Vector3(0,0,-1);
  let darts;
  geometryFor('dart').then(geometry=>{
    if(!geometry||scene.userData.closed)return;
    darts=new InstancedMesh(geometry.clone(),new MeshStandardMaterial({vertexColors:true,roughness:.44,metalness:.32}),48);
    darts.count=0;darts.frustumCulled=false;darts.instanceMatrix.setUsage(DynamicDrawUsage);
    scene.add(darts);
  });
  return shots=>{
    if(!darts)return;
    let n=0;
    for(const b of shots){
      if(b.kind!=='missile'||n>=48)continue;
      dir.copy(b.velocity).normalize();
      pose.quaternion.setFromUnitVectors(forward,dir);
      pose.scale.setScalar(b.rack==='Torpedo'?1.55:b.rack==='Fragment'?.6:1);
      pose.position.copy(b.pos).addScaledVector(dir,-3.7*pose.scale.x);
      pose.updateMatrix();darts.setMatrixAt(n++,pose.matrix);
    }
    darts.count=n;
    if(n)darts.instanceMatrix.needsUpdate=true;
  };
}
