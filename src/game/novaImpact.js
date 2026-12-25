import * as THREE from 'three';
import {orderedLight} from './novaLandscapes.js';
import breakup from './art/impact.json' with { type:'json' };

function heatShield(){
  const geometry = new THREE.BufferGeometry();
  const color = new THREE.Color();
  const colors = breakup.shard.colors.flatMap(hex => color.setHex(hex).toArray());
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(breakup.shard.vertices, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

// Every effect samples the current simulation state. Paused scenes and slow
// motion share the same missile path, timing and fragments as live combat.
export function impactBatches(scene, camera, glow, smoke){
  const pose = new THREE.Object3D();
  const color = new THREE.Color();
  const groups = [];
  function batch(geometry, material, capacity){
    const mesh = new THREE.InstancedMesh(geometry,material,capacity);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    mesh.count = 0;
    if(material.isShaderMaterial)mesh.setColorAt(0,color);
    scene.add(mesh);
    groups.push(mesh);
    return tint => {
      if(mesh.count >= capacity)return;
      pose.updateMatrix();
      mesh.setMatrixAt(mesh.count,pose.matrix);
      if(tint!==undefined)mesh.setColorAt(mesh.count,color.set(tint));
      mesh.count++;
    };
  }
  const fragment = batch(heatShield(),new THREE.MeshStandardMaterial({
    vertexColors:true,roughness:.65,metalness:.38
  }),96);
  const puff = batch(new THREE.PlaneGeometry(),new THREE.MeshBasicMaterial({
    map:smoke,transparent:true,depthWrite:false,toneMapped:false,opacity:.5
  }),440);
  const flash = batch(new THREE.PlaneGeometry(),new THREE.MeshBasicMaterial({
    map:glow,transparent:true,depthWrite:false,toneMapped:false,blending:THREE.AdditiveBlending
  }),240);
  const ray = batch(new THREE.ConeGeometry(.5,1,5),new THREE.MeshBasicMaterial({
    transparent:true,opacity:.95,depthWrite:false,toneMapped:false,blending:THREE.AdditiveBlending
  }),230);
  // Each instance carries the simulation age in red and a phase offset in green.
  const fire=batch(new THREE.PlaneGeometry(),new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,toneMapped:false,
    vertexShader:`varying vec2 coord,phase;
      void main(){
        coord=uv*2.-1.;phase=instanceColor.rg;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader:`varying vec2 coord,phase;
      ${orderedLight}
      void main(){
        float t=phase.x;
        vec2 p=coord*(2.7-t)+phase.y*73.;
        float grain=terrainNoise(p+terrainNoise(p*2.+t*2.));
        float heat=1.-length(coord)+.82*(grain-.55)-t*.8;
        float alpha=smoothstep(.01,.22,heat)*(1.-smoothstep(.76,1.,length(coord)))*(1.-t*t);
        vec3 c=mix(vec3(.083,.025,.012),vec3(1.,.045,.002),smoothstep(.09,.34,heat));
        c=mix(c,vec3(1.,.47,.035),smoothstep(.32,.57,heat));
        c=mix(c,vec3(1.,.96,.68),smoothstep(.54,.79,heat));
        gl_FragColor=vec4(c,alpha);
        #include <colorspace_fragment>
      }`
  }),64);
  const phase=new THREE.Color();
  const flareVectors = new WeakMap();
  const normal = new THREE.Vector3(0,1,0);
  const direction = new THREE.Vector3();
  const position = new THREE.Vector3();

  function sprite(add, center, width, height, tint){
    pose.position.copy(center);
    pose.quaternion.copy(camera.quaternion);
    pose.scale.set(width,height,1);
    add(tint);
  }
  function streak(center, vector, length, thickness, tint){
    pose.position.copy(center).addScaledVector(vector,-length*.5);
    pose.quaternion.setFromUnitVectors(normal,vector);
    pose.scale.set(thickness,length,thickness);
    ray(tint);
  }
  function rocket(shot, lite){
    direction.copy(shot.velocity).normalize();
    const scale = shot.rack==='Torpedo'?1.55:shot.rack==='Fragment'?.6:1;
    position.copy(shot.pos).addScaledVector(direction,-scale*3.7);
    const hot = shot.team==='enemy'?0xff522b:0xffbd67;
    streak(position,direction,scale*9,scale*.95,hot);
    sprite(flash,position,scale*10,scale*6,hot);
    const trail = shot.trail || [];
    for(let i=0;i<trail.length;i++){
      const age = (trail.length-i)/trail.length;
      const next = trail[i+1]||position;
      const steps = lite?1:2;
      const size = (2.7+age*7)*Math.min(1,(1.12-age)*4)*scale;
      for(let j=0;j<steps;j++){
        pose.position.lerpVectors(trail[i],next,j/steps);
        pose.quaternion.copy(camera.quaternion);
        pose.rotateZ(i*1.75+j);
        pose.scale.set(size,size,1);
        puff(age>.28?0xd3d4ce:0xffd1a0);
      }
    }
  }
  function burst(fx,t,lite){
    const size=fx.size;
    const frame=t*24;
    const base=Math.min(23,Math.floor(frame));
    const mix=frame-base;
    const intensity=Math.max(0,1-t*3.7);
    if(intensity>0){
      sprite(flash,fx.pos,55*size*intensity,2.7*size*intensity,0xffbe78);
      sprite(flash,fx.pos,16*size*intensity,16*size*intensity,0xffefb4);
    }
    const radius=size*(5+19*Math.sqrt(t));
    const sparks=lite?12:26;
    for(let i=0;i<sparks;i++){
      const z=1-(2*i+1)/sparks,radial=Math.sqrt(1-z*z);
      direction.set(Math.cos(i*2.4)*radial,Math.sin(i*2.4)*radial,z);
      if(i<(lite?3:6)){
        position.copy(fx.pos).addScaledVector(direction,i===0?0:radius*(.16+.28*t));
        const w=radius*(i===0?1.25:.73);
        sprite(fire,position,w,w,phase.setRGB(t,i*.143));
      }
      if(t<.7){
        position.copy(fx.pos).addScaledVector(direction,size*(2+36*(1-Math.exp(-t*4)))*(.54+.46*Math.sin(i*57)**2));
        streak(position,direction,size*(1-t)*4.5,size*.17,t<.16?0xfff5a3:0xff6014);
      }
    }
    const count=lite?6:12;
    for(let i=0;i<count;i++){
      const path=breakup.paths[i];
      const a=path[base],b=path[base+1];
      const value=k=>a[k]+(b[k]-a[k])*mix;
      position.set(value(0),value(1),value(2)).multiplyScalar(size);
      direction.copy(position).normalize();
      position.add(fx.pos);
      pose.position.copy(position);
      pose.rotation.set(value(3),value(4),value(5));
      pose.scale.setScalar(size*value(6)*(i%3===0?1.4:.65));
      fragment();
      if(t<.5)streak(position,direction,size*4*(1-t*2),size*.27,0xffae49);
      if(i%2===0){
        position.lerp(fx.pos,.6);
        const width=size*(3+12*t)*(1-t*t);
        sprite(puff,position,width,width,t<.16?0x934322:0x494248);
      }
    }
  }
  // Short ion arcs on shields, hotter ballistic sparks on bare metal.
  function contact(fx,t,lite){
    const shield=fx.kind==='shield';
    const size=Math.min(1.6,fx.size),fade=1-t;
    const tint=shield?0x32bcff:0xff6519;
    const radius=size*(1+10*Math.sqrt(t));
    sprite(flash,fx.pos,size*17*fade,size*10*fade,tint);
    const count=lite?6:12;
    for(let i=0;i<count;i++){
      const a=i*2.4+fx.pos.x;
      direction.set(Math.cos(a),Math.sin(a),.7*Math.sin(i*37)).normalize();
      direction.applyQuaternion(camera.quaternion);
      position.copy(fx.pos).addScaledVector(direction,radius*(shield?1:.55+.55*Math.cos(i*13)**2));
      if(shield)direction.set(-Math.sin(a),Math.cos(a),0).applyQuaternion(camera.quaternion);
      streak(position,direction,size*fade*(shield?2:4),.31*fade,shield?0xa6faff:t<.22?0xfff5b0:tint);
    }
  }
  return (state,lite,reduced)=>{
    for(const mesh of groups)mesh.count=0;
    for(const shot of state.shots||[]){
      if(shot.kind==='missile')rocket(shot,lite||reduced);
      if(shot.kind==='bolt'||shot.kind==='plasma'){
        const enemy=shot.kind==='plasma';
        const w=enemy?7:shot.gun==='Railgun'?9:5;
        sprite(flash,shot.pos,w,w,enemy?0xff3216:shot.color||0xff9238);
        if(!lite&&!reduced)sprite(flash,shot.pos,w*1.8,w*.2,enemy?0xff7045:0xffdb91);
      }
    }
    for(const fx of state.effects||[]){
      const t=Math.min(1,Math.max(0,1-fx.life/fx.maxLife));
      if(fx.kind==='explosion'){
        if(!reduced)burst(fx,t,lite);
        continue;
      }
      if(!reduced&&(fx.kind==='impact'||fx.kind==='shield'||fx.kind==='damage'))contact(fx,t,lite);
      if(fx.kind!=='muzzle')continue;
      if(fx.maxLife>.3){
        // Keep each decoy on its ejection vector as the pilot banks away.
        if(!flareVectors.has(fx))flareVectors.set(fx,fx.pos.clone().sub(state.pos).normalize());
        direction.copy(flareVectors.get(fx));
        position.copy(fx.pos).addScaledVector(direction,t*24);
        const size=(1-t)*11;
        sprite(flash,position,size,size,0xffe490);
        streak(position,direction,size,.52,0xff7c31);
      }else if(!reduced){
        const width=(1-t)*fx.size;
        sprite(flash,fx.pos,width*6,width*.65,fx.team==='enemy'?0xff7044:0xffdf94);
        sprite(flash,fx.pos,width*3,width*3,0xff6619);
        if(fx.team==='player'){
          direction.set(0,0,-1).applyQuaternion(state.q);
          position.copy(fx.pos).addScaledVector(direction,width*3);
          streak(position,direction,width*3,width*.88,0xffefa2);
          // Expanding star of incandescent gas, fixed to the firing plane.
          for(let i=0;i<(lite?4:7);i++){
            const a=i*2.4+fx.pos.z;
            direction.set(Math.cos(a),Math.sin(a),-.9).normalize().applyQuaternion(state.q);
            position.copy(fx.pos).addScaledVector(direction,1+t*(4+i%3));
            streak(position,direction,width*1.55,.34*(1-t),i%2?0xff6922:0xffd77c);
          }
        }
      }
    }
    for(const mesh of groups){
      if(!mesh.count)continue;
      mesh.instanceMatrix.needsUpdate=true;
      if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
    }
  };
}
