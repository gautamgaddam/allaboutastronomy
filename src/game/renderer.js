import * as THREE from 'three';
import {getSystem,getShip} from './data.js';
const randSeed=seed=>()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
function texture(kind){
 const c=document.createElement('canvas');c.width=768;c.height=384;const ctx=c.getContext('2d');const im=ctx.createImageData(c.width,c.height);
 const rng=randSeed(97+kind.charCodeAt(0)),p=rng()*8,q=rng()*8;
 const rgb={
  moon:[118,120,123],mars:[166,85,52],jupiter:[177,141,104],saturn:[181,158,115],neptune:[42,91,160],proxima:[115,105,86],earth:[30,83,143]
 }[kind]||[124,103,86];
 for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){
  const u=x/c.width*Math.PI*2, v=y/c.height*Math.PI, a=Math.sin(u*3+p)*Math.cos(v*5+q)+.58*Math.sin(u*6-v*9+q)+.32*Math.sin(u*17+v*25)+.19*Math.sin(u*39-v*48);
  const n=(rng()-.5)*10;let col=[...rgb];
  if(kind==='earth'){
   if(a>.22){const polar=Math.abs(y/c.height-.5)*2;col=polar>.78?[172,189,187]:a>.91?[125,120,77]:[56+a*49,101+a*33,65+a*20]}
   if(Math.abs(y/c.height-.5)>.44)col=[206,221,226];
   const cloud=Math.sin(u*13+v*6+Math.sin(u*4)*3)+Math.cos(u*19-v*13)+.4*Math.sin(u*29+v*22);
   if(cloud>1.1){const f=(cloud-1.1)*.35;col=col.map(k=>k+(240-k)*f);}
  }else if(['jupiter','saturn','neptune'].includes(kind)){
   const band=Math.sin(v*21+.16*Math.sin(u*4))+0.44*Math.sin(v*47+.25*Math.cos(u*3))+.22*Math.sin(v*79+u*2);
   col=col.map((k,i)=>k+band*(kind==='jupiter'?23:kind==='saturn'?13:8)+a*(i===0?4:6));
   if(kind==='jupiter'){
     const dx=Math.min(Math.abs(x-250),c.width-Math.abs(x-250))/52,dy=(y-230)/15;
     if(dx*dx+dy*dy<1){const t=1-(dx*dx+dy*dy);col=[185+25*t,100+17*t,68+10*t];}
   }
  }else col=col.map((k,i)=>k+a*(kind==='moon'?20:26)+(i===0?2:0));
  const idx=(y*c.width+x)*4;for(let i=0;i<3;i++)im.data[idx+i]=Math.max(0,Math.min(255,col[i]+n));im.data[idx+3]=255;
 }
 ctx.putImageData(im,0,0);
 if(kind==='moon'||kind==='mars'){for(let i=0;i<190;i++){const x=rng()*c.width,y=rng()*c.height,r=1+rng()**3*22;const g=ctx.createRadialGradient(x,y,r*.15,x,y,r);g.addColorStop(0,'rgba(16,12,10,.26)');g.addColorStop(.75,'rgba(15,12,10,.12)');g.addColorStop(.92,'rgba(255,225,193,.14)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}}
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;return tex;
}
function glowTex(){const c=document.createElement('canvas');c.width=c.height=96;const ctx=c.getContext('2d');const g=ctx.createRadialGradient(48,48,1,48,48,48);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.15,'rgba(181,228,255,.9)');g.addColorStop(.4,'rgba(38,155,255,.35)');g.addColorStop(1,'rgba(30,100,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,96,96);return new THREE.CanvasTexture(c);}
const basic=(color,metalness=.65,roughness=.36)=>new THREE.MeshStandardMaterial({color,metalness,roughness});
function box(g,mat,size,pos,rot){const m=new THREE.Mesh(new THREE.BoxGeometry(...size),mat);m.position.set(...pos);if(rot)m.rotation.set(...rot);g.add(m);return m;}
function sphere(g,mat,rad,pos,scale=[1,1,1]){const m=new THREE.Mesh(new THREE.SphereGeometry(rad,24,16),mat);m.position.set(...pos);m.scale.set(...scale);g.add(m);return m}
function cylinder(g,mat,a,b,h,pos,rot=[Math.PI/2,0,0],seg=24){const m=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,seg),mat);m.position.set(...pos);m.rotation.set(...rot);g.add(m);return m;}
function wing(g,material,polygon,y,thickness=.28){const sh=new THREE.Shape();polygon.forEach(([x,z],i)=>i?sh.lineTo(x,z):sh.moveTo(x,z));sh.closePath();const geo=new THREE.ExtrudeGeometry(sh,{depth:thickness,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:1,steps:1});geo.rotateX(Math.PI/2);const m=new THREE.Mesh(geo,material);m.position.y=y;g.add(m);return m;}
const engineMat=color=>new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:2.8,roughness:.4});
export function makeShipModel(id,glow){
 const meta=getShip(id),g=new THREE.Group(),hull=basic(0x9caeb9,.5,.35),dark=basic(0x263748,.7,.39),accent=basic(meta.color,.45,.36),glass=new THREE.MeshStandardMaterial({color:0x113958,metalness:.55,roughness:.17,emissive:0x104b79,emissiveIntensity:.5}),light=engineMat(meta.color);
 const wide=id==='kepler'||id==='odyssey',big=id==='odyssey',interceptor=id==='vortex';
 const width=big?3.1:wide?2.4:interceptor?1.55:1.7, length=big?11:wide?8:6.8;
 sphere(g,hull,1,[0,0,-.3],[width*.56,.68,length*.49]);
 cylinder(g,dark,width*.45,width*.46,length*.48,[0,-.13,.3]);
 cylinder(g,hull,width*.32,0,length*.42,[0,-.05,-length*.37],[-Math.PI/2,0,0],6);
 sphere(g,glass,1,[0,.38,-length*.23],[width*.44,.38,length*.2]);
 box(g,dark,[width*.9,.18,length*.65],[0,.64,.05]);
 box(g,accent,[.22,.22,length*.48],[0,.77,.04]);
 const engineX=big?2.8:wide?2.1:1.7;
 for(const side of [-1,1]){
  const poly=interceptor?[[side*.6,-2.0],[side*4.0,1.4],[side*3.05,2.5],[side*.8,2.05]]:wide?[[side*.85,-2.2],[side*3.35,-.2],[side*3.5,2.7],[side*.7,2.7]]:[[side*.65,-1.9],[side*3.3,.65],[side*2.7,2.7],[side*.65,2.0]];
  wing(g,hull,poly,.06);
  box(g,dark,[.46,.25,length*.46],[side*width*.72,.28,.36],[0,side*.11,0]);
  cylinder(g,dark,.62,.74,length*.53,[side*engineX,-.04,length*.1]);
  cylinder(g,hull,.69,.65,.44,[side*engineX,-.04,length*.36]);
  cylinder(g,dark,.72,.72,.45,[side*engineX,-.04,length*.42]);
  const e=cylinder(g,light,.46,.46,.18,[side*engineX,-.04,length*.455]);
  e.userData.engine=true;
  const pl=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:meta.color,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.7}));pl.position.set(side*engineX,-.04,length*.58);pl.scale.set(2.5,2.5,1);g.add(pl);pl.userData.plume=true;
  sphere(g,light,.09,[side*(wide?3.3:2.7),.05,1.4]);
  for(let k=0;k<4;k++)box(g,dark,[.22,.08,.5],[side*(width*.9+k*.2),.24,1.15+k*.23]);
 }
 if(id==='kepler'||big){for(let i=0;i<(big?3:2);i++){const z=-1.7+i*2.25;cylinder(g,dark,.9,.9,1.34,[0,-.33,z]);box(g,accent,[1.4,.14,.32],[0,.56,z]);}box(g,hull,[.26,1.25,.26],[0,1.13,.2]);const dish=cylinder(g,glass,.82,.15,.28,[0,1.8,.2],[0,0,0]);dish.rotation.z=.26;}
 if(interceptor){for(const side of [-1,1]){box(g,accent,[.15,.2,2.7],[side*2.2,.12,.26],[0,side*.46,0]);box(g,dark,[.22,.95,.8],[side*1.74,.47,1.3]);}}
 g.userData.glows=g.children.filter(o=>o.userData.plume||o.userData.engine);return g;
}
function createStation(station){
 const g=new THREE.Group(),hull=basic(0x71839a,.55,.42),dark=basic(0x263b4c),light=engineMat(0x72d9f3);
 const torus=new THREE.Mesh(new THREE.TorusGeometry(12,1.25,10,64),hull);torus.rotation.x=Math.PI/2;g.add(torus);
 const inner=new THREE.Mesh(new THREE.TorusGeometry(7.5,.48,8,48),dark);inner.rotation.x=Math.PI/2;g.add(inner);
 cylinder(g,hull,2.4,2.4,22,[0,0,0],[0,0,0]);cylinder(g,dark,3.5,3.5,3,[0,2.5,0],[0,0,0]);
 for(let i=0;i<8;i++){const angle=i*Math.PI/4;const arm=box(g,hull,[10,1.2,1],[6*Math.cos(angle),0,6*Math.sin(angle)]);arm.rotation.y=-angle;box(g,dark,[2.8,2.3,3.4],[13*Math.cos(angle),0,13*Math.sin(angle)],[0,-angle,0]);sphere(g,light,.29,[12*Math.cos(angle),2.5,12*Math.sin(angle)]);}
 for(let a of [-1,1]){box(g,dark,[.8,.7,8],[a*6,7,0]);box(g,new THREE.MeshStandardMaterial({color:0x244a76,metalness:.65,roughness:.3,emissive:0x0c2345,emissiveIntensity:.55}),[9,.18,4],[a*10,7,0]);for(let k=0;k<5;k++)box(g,hull,[.12,.12,4],[a*10-4+k*2,7.14,0]);}
 g.position.set(...station.pos);g.rotation.z=.18;return g;
}
function atmo(radius,color){const mat=new THREE.ShaderMaterial({uniforms:{col:{value:new THREE.Color(color)}},vertexShader:'varying vec3 n; varying vec3 p; void main(){vec4 m=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); p=-m.xyz; gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec3 n; varying vec3 p; uniform vec3 col; void main(){float rim=pow(1.-max(0.,dot(normalize(n),normalize(p))),3.);gl_FragColor=vec4(col,rim*.47);}',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.FrontSide});return new THREE.Mesh(new THREE.SphereGeometry(radius*1.035,48,32),mat)}
function ringTexture(){const c=document.createElement('canvas');c.width=512;c.height=1;const ctx=c.getContext('2d');const ga=ctx.createLinearGradient(0,0,512,0);for(let i=0;i<=64;i++){const x=i/64;const alpha=(i<2||i>62||i>30&&i<34)?0:.2+.5*Math.abs(Math.sin(i*2.1));ga.addColorStop(x,'rgba(208,190,151,'+alpha+')')}ctx.fillStyle=ga;ctx.fillRect(0,0,512,1);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function buildPlanet(body){
 const g=new THREE.Group(),tex=texture(body.texture),mat=new THREE.MeshStandardMaterial({map:tex,roughness:1,metalness:0});
 const globe=new THREE.Mesh(new THREE.SphereGeometry(body.r,56,36),mat);globe.rotation.z=.21;g.add(globe);g.userData.globe=globe;
 if(['earth','neptune','proxima','mars'].includes(body.texture))g.add(atmo(body.r,body.color));
 if(body.ring){const ringGeo=new THREE.RingGeometry(body.r*1.27,body.r*2.08,96,1);const pos=ringGeo.attributes.position,uv=ringGeo.attributes.uv;for(let i=0;i<pos.count;i++){const radius=Math.hypot(pos.getX(i),pos.getY(i));uv.setXY(i,(radius-body.r*1.27)/(body.r*.81),.5)}const ring=new THREE.Mesh(ringGeo,new THREE.MeshBasicMaterial({map:ringTexture(),transparent:true,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=1.17;ring.rotation.y=.18;g.add(ring);}
 g.position.set(...body.pos);return g;
}
function generateStars(){const rng=randSeed(9971),pos=[],col=[];const n=4800;for(let i=0;i<n;i++){const phi=Math.acos(2*rng()-1),theta=2*Math.PI*rng(),r=3600+rng()*3600;pos.push(r*Math.sin(phi)*Math.cos(theta),r*Math.cos(phi),r*Math.sin(phi)*Math.sin(theta));const k=.5+rng()*.48;col.push(k*(rng()<.2?1:.85),k*.94,k)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));return new THREE.Points(geo,new THREE.PointsMaterial({size:1.5,sizeAttenuation:false,vertexColors:true,transparent:true,opacity:.84,depthWrite:false}));}
function disposeGroup(g){const geos=new Set(),mats=new Set(),textures=new Set();g.traverse(o=>{if(o.geometry)geos.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])if(m){mats.add(m);for(const v of Object.values(m))if(v&&v.isTexture)textures.add(v);}});geos.forEach(x=>x.dispose());mats.forEach(x=>x.dispose());textures.forEach(x=>x.dispose());}
export class WorldRenderer {
 constructor(host,state){
  this.host=host;this.scene=new THREE.Scene();this.scene.background=new THREE.Color('#020610');
  this.renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance',alpha:false});this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.65));this.renderer.outputColorSpace=THREE.SRGBColorSpace;this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.27;this.renderer.domElement.setAttribute('aria-label','Interactive 3D spaceflight view');host.appendChild(this.renderer.domElement);
  this.camera=new THREE.PerspectiveCamera(65,1,.25,13000);this.camera.up.set(0,1,0);this.scene.add(generateStars());this.glow=glowTex();this.world=new THREE.Group();this.scene.add(this.world);
  this.ambient=new THREE.HemisphereLight(0xb7c9ff,0x15192a,1.25);this.scene.add(this.ambient);this.sunlight=new THREE.DirectionalLight(0xffe1b0,3.2);this.scene.add(this.sunlight);
  this.fill=new THREE.DirectionalLight(0x5f91d1,.7);this.fill.position.set(40,17,90);this.scene.add(this.fill);
  this.cameraPos=new THREE.Vector3();this.camUp=new THREE.Vector3();this.look=new THREE.Vector3();this.targetVec=new THREE.Vector3();this.camQ=new THREE.Quaternion();
  this.setWorld(state.systemId);this.setShip(state.shipId);this.resize();this.observer=new ResizeObserver(()=>this.resize());this.observer.observe(host);
 }
 resize(){const w=Math.max(1,this.host.clientWidth),h=Math.max(1,this.host.clientHeight);this.renderer.setSize(w,h,false);this.camera.aspect=w/h;this.camera.updateProjectionMatrix();}
 setWorld(id){
  if(this.systemId===id)return;
  disposeGroup(this.world);this.world.clear();this.systemId=id;this.system=getSystem(id);this.bodies=[];
  this.station=createStation(this.system.station);this.world.add(this.station);
  for(const b of this.system.bodies){const p=buildPlanet(b);this.bodies.push(p);this.world.add(p);}
  this.sunlight.color.set(this.system.light);this.sunlight.position.set(...this.system.starPos);
  const sun=new THREE.Mesh(new THREE.SphereGeometry(65,32,24),new THREE.MeshBasicMaterial({color:this.system.light}));sun.position.set(...this.system.starPos);this.world.add(sun);
  const sunSprite=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:this.system.light,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.68}));sunSprite.scale.set(370,370,1);sunSprite.position.copy(sun.position);this.world.add(sunSprite);
  // Small asteroid field, distributed away from the approach corridors.
  const rand=randSeed(id.charCodeAt(0)+967),ast=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),basic(0x626876,.15,.98),160),dummy=new THREE.Object3D();
  for(let i=0;i<160;i++){const a=rand()*Math.PI*2,rad=560+rand()*440;dummy.position.set(Math.cos(a)*rad,(rand()-.5)*650,Math.sin(a)*rad-500);dummy.scale.setScalar(.5+rand()*5.0);dummy.rotation.set(rand()*6,rand()*6,rand()*6);dummy.updateMatrix();ast.setMatrixAt(i,dummy.matrix);}this.world.add(ast);
 }
 setShip(id){if(this.shipId===id)return;if(this.ship){this.scene.remove(this.ship); // shared glow texture is renderer-owned; avoid disposing it on refit
 this.ship.traverse(o=>{if(o.geometry)o.geometry.dispose(); if(o.material)o.material.dispose();});}
 this.shipId=id;this.ship=makeShipModel(id,this.glow);this.scene.add(this.ship);}
 frame(s,dt,mode,target){
  this.setWorld(s.systemId);this.setShip(s.shipId);
  this.ship.position.copy(s.pos);this.ship.quaternion.copy(s.q);this.ship.visible=mode==='chase';
  for(const o of this.ship.userData.glows){if(o.userData.plume){o.material.opacity=.35+s.throttle*.58;o.scale.setScalar(1.55+s.throttle*(s.boost?4.8:2.7));}else o.material.emissiveIntensity=.75+s.throttle*3.6;}
  if(!s.paused){for(const p of this.bodies)p.userData.globe.rotation.y+=dt*.019;this.station.rotation.y+=dt*.035;}
  this.cameraPos.set(0,mode==='chase'?7.7:1.2,mode==='chase'?16:-1.8).applyQuaternion(s.q).add(s.pos);
  this.look.set(0,mode==='chase'?1.2:1.2,mode==='chase'?-24:-65).applyQuaternion(s.q).add(s.pos);
  this.camUp.set(0,1,0).applyQuaternion(s.q);this.camera.up.copy(this.camUp);
  this.camera.position.copy(this.cameraPos);this.camera.lookAt(this.look);
  this.camera.updateMatrixWorld();this.renderer.render(this.scene,this.camera);
  if(!target)return null;this.targetVec.set(...target.pos).project(this.camera);
  const world=new THREE.Vector3(...target.pos).sub(this.camera.position),dir=this.camera.getWorldDirection(new THREE.Vector3());const front=world.dot(dir)>0;
  let x=this.targetVec.x,y=this.targetVec.y;if(!front){x=-x;y=-y}
  return {x:Math.max(-.87,Math.min(.87,x)),y:Math.max(-.72,Math.min(.72,y)),visible:front&&Math.abs(x)<.94&&Math.abs(y)<.94,angle:Math.atan2(-y,x)*180/Math.PI};
 }
 dispose(){this.observer.disconnect();disposeGroup(this.scene);this.glow.dispose();this.renderer.dispose();this.renderer.domElement.remove();}
}

// A canvas software-perspective renderer for devices without WebGL 2.
// It shares the same scene geometry, position, quaternion, flight loop, and scan/dock rules.
function makePlanetDisc(body){
 const tex=texture(body.texture),source=tex.image,src=source.getContext('2d').getImageData(0,0,source.width,source.height).data;
 const out=document.createElement('canvas');out.width=out.height=384;const ctx=out.getContext('2d'),im=ctx.createImageData(384,384);
 for(let j=0;j<384;j++)for(let i=0;i<384;i++){
  const x=(i-191.5)/191.5,y=(j-191.5)/191.5,r2=x*x+y*y;if(r2>1)continue;
  const z=Math.sqrt(1-r2),u=(Math.atan2(x,z)/Math.PI/2+.5+.1)%1,v=Math.asin(y)/Math.PI+.5;
  const px=Math.min(source.width-1,Math.floor(u*source.width)),py=Math.min(source.height-1,Math.max(0,Math.floor(v*source.height))),idx=(py*source.width+px)*4;
  const light=Math.max(.025,Math.min(1.24,.15+Math.max(0,-x*.54-y*.37+z*.64)*1.15));
  const rim=Math.pow(1-z,4),a=(j*384+i)*4;
  im.data[a]=Math.min(255,src[idx]*light+rim*12);im.data[a+1]=Math.min(255,src[idx+1]*light+rim*18);im.data[a+2]=Math.min(255,src[idx+2]*light+rim*31);im.data[a+3]=Math.min(255,(1-r2)*2300);
 }
 ctx.putImageData(im,0,0);tex.dispose();return out;
}
function glow2d(ctx,x,y,r,color){if(r<.5||!Number.isFinite(r))return;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+'de');g.addColorStop(.2,color+'8c');g.addColorStop(.5,color+'27');g.addColorStop(1,color+'00');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
const ccolor=(hex,light)=>{const c=new THREE.Color(hex);return '#'+[c.r,c.g,c.b].map(v=>Math.round(Math.min(1,Math.pow(v,.64)*light)*255).toString(16).padStart(2,'0')).join('')};
function shipPolys(id){
 const spec=getShip(id),a=[],wide=id==='kepler'||id==='odyssey',big=id==='odyssey',fast=id==='vortex',w=big?1.7:wide?1.35:1.05,l=big?5.8:wide?4.4:3.5;
 function f(vertices,col){a.push({verts:vertices.map(v=>new THREE.Vector3(...v)),color:col})}
 function cub(center,size,col,shade=col){const [x,y,z]=center,[dx,dy,dz]=size.map(v=>v/2),v=[[x-dx,y-dy,z-dz],[x+dx,y-dy,z-dz],[x+dx,y+dy,z-dz],[x-dx,y+dy,z-dz],[x-dx,y-dy,z+dz],[x+dx,y-dy,z+dz],[x+dx,y+dy,z+dz],[x-dx,y+dy,z+dz]];[[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[3,7,6,2],[0,1,5,4]].forEach((p,i)=>f(p.map(j=>v[j]),i===4?shade:col))}
 const rearL=[-w,-.38,l*.82],rearR=[w,-.38,l*.82],rearTop=[0,.8,l*.72],left=[-w,.15,-l*.24],right=[w,.15,-l*.24],ridge=[0,.96,-l*.24],nose=[0,.05,-l*1.24],belly=[0,-.42,-l*.24];
 f([rearTop,ridge,left,rearL],'#9bb1be');f([rearTop,rearR,right,ridge],'#8b9ea9');f([left,ridge,nose],'#e3e8e8');f([ridge,right,nose],'#afc4d2');f([left,nose,belly,rearL],'#526679');f([nose,right,rearR,belly],'#42576b');f([rearL,rearR,rearTop],'#263a4c');
 f([[-.55,.75,-l*.2],[.55,.75,-l*.2],[.38,.51,-l*.72],[-.38,.51,-l*.72]],'#367eac');
 const engineX=big?2.55:wide?2.08:1.75;
 for(const side of [-1,1]){
  const outer=big?4.3:fast?3.9:3.25;const tip=[side*outer,.02,fast?l*.6:l*.34],tail=[side*(outer-.32),.02,l*.88];
  f([[side*w,.17,-l*.23],tip,tail,[side*w,.14,l*.7]],'#9bafbe');
  f([[side*w,-.18,-l*.23],[tip[0],-.15,tip[2]],[tail[0],-.15,tail[2]],[side*w,-.18,l*.7]],'#415567');
  f([tip,[tip[0],-.15,tip[2]],[tail[0],-.15,tail[2]],tail],spec.color);
  cub([side*engineX,.05,l*.46],[.98,.92,l*.8],'#52697b','#b6c9d4');
  cub([side*engineX,.02,l*.87],[1.13,1.07,.28],'#2d4356','#a3bacd');
  cub([side*engineX,.02,l*1.01],[.72,.64,.16],spec.color,spec.color);
  for(let i=0;i<3;i++)cub([side*(w+.28+i*.21),.18,l*.42+i*.36],[.16,.1,.35],'#334a5c','#688b9d');
 }
 if(wide){cub([0,.69,.64],[1.1,.45,2.6],'#718a98','#bed0d0');cub([0,1.12,0],[.19,1.1,.19],'#728f9f');f([[-.92,1.8,-.65],[.92,1.8,-.65],[.8,1.7,.4],[-.8,1.7,.4]],'#98c5c9')}
 if(fast){cub([0,.65,1.6],[.22,.65,1.4],'#849da6',spec.color);}
 return {faces:a,engines:[[-engineX,.02,l*1.07],[engineX,.02,l*1.07]]};
}
export class SoftwareWorldRenderer{
 constructor(host,state){
  this.host=host;this.canvas=document.createElement('canvas');this.ctx=this.canvas.getContext('2d');if(!this.ctx)throw new Error('Canvas unavailable');
  this.canvas.setAttribute('aria-label','Interactive perspective spaceflight view');host.appendChild(this.canvas);
  this.camera=new THREE.PerspectiveCamera(65,1,.2,13000);this.inv=new THREE.Quaternion();this.camPos=new THREE.Vector3();this.camUp=new THREE.Vector3();this.camLook=new THREE.Vector3();this.tmp=new THREE.Vector3();
  this.stars=[];const rng=randSeed(77103);for(let i=0;i<2200;i++){const p=Math.acos(rng()*2-1),t=rng()*Math.PI*2;this.stars.push({v:new THREE.Vector3(Math.sin(p)*Math.cos(t),Math.cos(p),Math.sin(p)*Math.sin(t)).multiplyScalar(6500),size:rng()**5*1.9+.38,alpha:.22+rng()*.72,color:rng()>.83?'#ffdec5':'#cee3ff'});}
  this.setWorld(state.systemId);this.setShip(state.shipId);this.observer=new ResizeObserver(()=>this.resize());this.observer.observe(host);this.resize();
 }
 setWorld(id){if(this.systemId===id)return;this.systemId=id;this.system=getSystem(id);this.discs=this.system.bodies.map(b=>({body:b,image:makePlanetDisc(b)}));}
 setShip(id){if(this.shipId===id)return;this.shipId=id;this.mesh=shipPolys(id);}
 resize(){const r=Math.min(window.devicePixelRatio||1,1.5);this.w=Math.max(1,this.host.clientWidth);this.h=Math.max(1,this.host.clientHeight);this.canvas.width=Math.round(this.w*r);this.canvas.height=Math.round(this.h*r);this.ctx.setTransform(r,0,0,r,0,0);this.f=this.h/(2*Math.tan(65/360*Math.PI));this.camera.aspect=this.w/this.h;this.camera.updateProjectionMatrix();}
 view(v){return v.clone().sub(this.camPos).applyQuaternion(this.inv)}
 screen(v){const p=this.view(v),z=-p.z;if(z<=.2)return null;return {x:this.w*.5+p.x/z*this.f,y:this.h*.5-p.y/z*this.f,z}}
 frame(s,dt,mode,target){
  this.setWorld(s.systemId);this.setShip(s.shipId);
  const {ctx,w,h}=this,cam=this.camera;this.camPos.set(0,mode==='chase'?7.7:1.2,mode==='chase'?16:-1.8).applyQuaternion(s.q).add(s.pos);
  this.camUp.set(0,1,0).applyQuaternion(s.q);this.camLook.set(0,1.2,mode==='chase'?-24:-65).applyQuaternion(s.q).add(s.pos);cam.position.copy(this.camPos);cam.up.copy(this.camUp);cam.lookAt(this.camLook);this.inv.copy(cam.quaternion).invert();
  const bg=ctx.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#040915');bg.addColorStop(.5,'#01040b');bg.addColorStop(1,'#070e1a');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
  // A subtle diffuse stellar haze moves with the viewpoint.
  const haze=this.screen(new THREE.Vector3(-1200,350,-4600));if(haze){let g=ctx.createRadialGradient(haze.x,haze.y,0,haze.x,haze.y,Math.min(w,h)*.85);g.addColorStop(0,'#39466735');g.addColorStop(.4,'#15274524');g.addColorStop(1,'#04070d00');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);}
  for(const star of this.stars){const v=this.tmp.copy(star.v).sub(this.camPos).applyQuaternion(this.inv),z=-v.z;if(z<=.2)continue;const x=w*.5+v.x/z*this.f,y=h*.5-v.y/z*this.f;if(x<-5||x>w+5||y<-5||y>h+5)continue;ctx.globalAlpha=star.alpha;ctx.fillStyle=star.color;ctx.fillRect(x,y,star.size,star.size);if(star.size>1.8){ctx.globalAlpha=.12;ctx.fillRect(x-1,y+.4,star.size+2,1);ctx.fillRect(x+.4,y-1,1,star.size+2)}}ctx.globalAlpha=1;
  const sun=this.screen(new THREE.Vector3(...this.system.starPos));if(sun){const r=Math.min(w*1.2,65*this.f/sun.z),color='#'+this.system.light.toString(16).padStart(6,'0');if(r>0){glow2d(ctx,sun.x,sun.y,r*3.5,color);ctx.fillStyle=color;ctx.beginPath();ctx.arc(sun.x,sun.y,r,0,Math.PI*2);ctx.fill();}}
  const objects=this.discs.map(b=>({...b,p:this.screen(new THREE.Vector3(...b.body.pos))})).filter(b=>b.p).sort((a,b)=>b.p.z-a.p.z);
  const station=this.system.station,stationPos=this.screen(new THREE.Vector3(...station.pos));
  const paintStation=()=>{if(!stationPos)return;const {x,y,z}=stationPos,r=12*this.f/z;if(r<1||r>Math.max(w,h)*2)return;ctx.save();ctx.translate(x,y);ctx.rotate(-.12);ctx.strokeStyle='#66798d';ctx.lineWidth=Math.max(1,r*.12);ctx.beginPath();ctx.ellipse(0,0,r,r*.32,0,0,Math.PI*2);ctx.stroke();ctx.strokeStyle='#a4b5c0';ctx.lineWidth=Math.max(1,r*.045);ctx.beginPath();ctx.ellipse(0,-r*.025,r,r*.34,0,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#9aabb8';ctx.fillRect(-r*.14,-r*.9,r*.28,r*1.8);ctx.fillStyle='#384d65';ctx.fillRect(-r*.18,-r*.67,r*.36,r*.19);ctx.fillRect(-r*.78,-r*.62,r*.57,r*.23);ctx.fillRect(r*.22,-r*.62,r*.57,r*.23);ctx.fillStyle='#6c8fb4';for(let i=0;i<5;i++){ctx.fillRect(-r*.76+i*r*.11,-r*.60,r*.055,r*.17);ctx.fillRect(r*.24+i*r*.11,-r*.60,r*.055,r*.17)}ctx.strokeStyle='#698899';ctx.lineWidth=Math.max(.8,r*.065);for(let i=0;i<8;i++){let a=i*Math.PI/4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r*.32);ctx.stroke();}ctx.fillStyle='#9ce0e2';ctx.fillRect(-r*.08,-r*.78,r*.16,r*.09);ctx.restore();};
  let stationDrawn=false;for(const o of objects){if(stationPos&&!stationDrawn&&stationPos.z>o.p.z){paintStation();stationDrawn=true}const b=o.body,p=o.p,r=Math.min(Math.max(w,h)*2,b.r*this.f/Math.max(1,Math.sqrt(Math.max(1,p.z*p.z-b.r*b.r))));
   if(r<.7||p.x+r*2.4<0||p.x-r*2.4>w||p.y+r*2.4<0||p.y-r*2.4>h)continue;
   if(b.ring){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(-.23);for(let i=0;i<12;i++){const q=r*(1.32+i*.066);ctx.beginPath();ctx.ellipse(0,0,q,q*.32,0,0,Math.PI*2);ctx.strokeStyle='rgba(211,192,151,'+(i===5?.12:.26+i*.023)+')';ctx.lineWidth=Math.max(1,r*.055);ctx.stroke()}ctx.restore();}
   if(['earth','neptune','proxima','mars'].includes(b.texture)){ctx.strokeStyle=b.color+'55';ctx.lineWidth=Math.max(1.2,r*.025);ctx.beginPath();ctx.arc(p.x,p.y,r*1.01,0,Math.PI*2);ctx.stroke();}
   ctx.drawImage(o.image,p.x-r,p.y-r,r*2,r*2);
   if(b.ring){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(-.23);for(let i=0;i<12;i++){const q=r*(1.32+i*.066);ctx.beginPath();ctx.ellipse(0,0,q,q*.32,0,0,Math.PI);ctx.strokeStyle='rgba(211,192,151,'+(i===5?.12:.27+i*.02)+')';ctx.lineWidth=Math.max(1,r*.055);ctx.stroke()}ctx.restore();}
  }if(!stationDrawn)paintStation();
  if(mode==='chase'){
   const facets=[];for(const f of this.mesh.faces){const worlds=f.verts.map(v=>v.clone().applyQuaternion(s.q).add(s.pos)),points=worlds.map(v=>this.screen(v));if(points.some(v=>!v))continue;const camP=points[0];const normal=worlds[1].clone().sub(worlds[0]).cross(worlds[2].clone().sub(worlds[0])).normalize();const light=.53+.47*Math.abs(normal.dot(new THREE.Vector3(-.65,.85,-.1).normalize()));facets.push({points,z:points.reduce((n,p)=>n+p.z,0)/points.length,color:ccolor(f.color,light)});}
   facets.sort((a,b)=>b.z-a.z);ctx.lineJoin='round';for(const face of facets){ctx.fillStyle=face.color;ctx.strokeStyle='#27394c';ctx.lineWidth=.68;ctx.beginPath();face.points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fill();ctx.stroke();}
   for(const e of this.mesh.engines){const p=this.screen(new THREE.Vector3(...e).applyQuaternion(s.q).add(s.pos));if(!p)continue;const core=Math.max(3,this.f*.42/p.z),r=core*(1.7+s.throttle*2.5);glow2d(ctx,p.x,p.y,r,getShip(s.shipId).color);ctx.fillStyle='#defaff';ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(p.x,p.y,core*.56,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}
  }
  const v=this.view(new THREE.Vector3(...target.pos)),z=-v.z;let x=v.x/Math.max(1,Math.abs(z))*this.f/(w*.5),y=v.y/Math.max(1,Math.abs(z))*this.f/(h*.5);if(z<=0){x=-x;y=-y}return {x:Math.max(-.87,Math.min(.87,x)),y:Math.max(-.72,Math.min(.72,y)),visible:z>0&&Math.abs(x)<.94&&Math.abs(y)<.94,angle:Math.atan2(-y,x)*180/Math.PI};
 }
 dispose(){this.observer.disconnect();this.canvas.remove();}
}
