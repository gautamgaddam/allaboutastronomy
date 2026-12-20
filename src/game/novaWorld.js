import {createFlightCamera} from './novaCamera.js';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createShip } from './novaShips.js';
import { createCockpitView } from './novaCockpit.js';
import { ELYSIUM_ISLANDS, ISLAND_RADIUS, ISLAND_LEVEL, hash, fbm, islandHeight, clearElysiumSurface } from './novaTerrain.js';

const PI=Math.PI, TAU=2*PI, WHITE=new THREE.Color(0xffffff), UP=new THREE.Vector3(0,1,0);
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
function seeded(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
function crater(u,v,seed,grid){
 const x=u*grid,y=v*grid*.5,ix=Math.floor(x),iy=Math.floor(y);let depth=0,rim=0;
 for(let oy=0;oy<=1;oy++)for(let ox=0;ox<=1;ox++){
  const cx=ix+ox,cy=iy+oy;if(hash(cx,cy,seed)<.57)continue;
  const radius=.22+hash(cx,cy,seed+19)*.27;
  const dx=x-(cx+.16+hash(cx,cy,seed+3)*.68),dy=y-(cy+.16+hash(cx,cy,seed+7)*.68);
  const d=Math.hypot(dx,dy)/radius;
  depth+=Math.max(0,1-d*d)*.72;
  rim+=Math.exp(-Math.pow((d-1)*5,2))*.48;
 }
 return {depth:clamp(depth),rim:clamp(rim)};
}
const texCache=new Map();
function makeTex(key,w,h,fn){
 if(texCache.has(key))return texCache.get(key).clone();
 const data=new Uint8Array(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const [r,g,b,a=255]=fn(x/w,y/h,x,y),i=(y*w+x)*4;
  data[i]=clamp(r,0,255);data[i+1]=clamp(g,0,255);data[i+2]=clamp(b,0,255);data[i+3]=clamp(a,0,255);
 }
 const t=new THREE.DataTexture(data,w,h,THREE.RGBAFormat);t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.wrapS=THREE.RepeatWrapping;t.needsUpdate=true;texCache.set(key,t);return t.clone();
}
function skyMap(sector){
 const pal=[[23,69,126],[71,37,133],[116,63,28]][sector]||[23,69,126],accent=[[83,42,128],[21,116,145],[132,34,54]][sector]||[83,42,128],seed=177+sector*17;
 return makeTex('sky-'+sector,1024,512,(u,v)=>{
  const w1=fbm(u,v,seed+34,4,3)-.5,w2=fbm(u,v,seed+65,4,3)-.5;
  const f=fbm(u+w1*.17,v+w2*.16,seed,5,6),fine=fbm(u,v,seed+20,18,4);
  const band=.48+.11*Math.sin(TAU*u*2+.8)+.07*Math.sin(TAU*u*3+2.4);
  const mid=Math.exp(-Math.pow((v-band)/(0.115+.045*f),2)),cloud=smooth(.32,.79,f)*Math.pow(mid,.7);
  const second=Math.exp(-Math.pow((v-.34-.11*Math.cos(TAU*u))/.20,2))*smooth(.48,.83,fine);
  const dust=(1-smooth(.30,.54,fine))*cloud,glow=smooth(.58,.85,f)*mid;
  const t=clamp(fine*1.65-.38),h=.72+.35*fine;
  return [3+cloud*mix(pal[0],accent[0],t)*h+second*accent[0]*.34+glow*42-dust*15,5+cloud*mix(pal[1],accent[1],t)*h+second*accent[1]*.26+glow*24-dust*12,14+cloud*mix(pal[2],accent[2],t)*h+second*accent[2]*.40+glow*26-dust*12];
 });
}
function planetMap(kind,seed){
 return makeTex(kind+'-'+seed,1024,512,(u,v)=>{
  const w=(fbm(u,v,seed+20,4,3)-.5)*.16,wv=(fbm(u,v,seed+30,4,3)-.5)*.09;
  const f=fbm(u+w,v+wv,seed,5,6),n=fbm(u,v,seed+123,24,4),detail=hash(Math.floor(u*1024),Math.floor(v*512),seed)-.5;
  const scars=kind==='red'||kind==='moon'?crater(u,v,seed+401,kind==='moon'?37:49):null;
  let r,g,b;
  if(kind==='ocean'){
   const pole=smooth(.73,.98,Math.abs(v-.5)*2),land=smooth(.495,.535,f);
   const vegetation=smooth(.5,.68,f);const coast=smooth(.45,.505,f)*(1-land);
   r=mix(8+f*12,54+50*vegetation,land)+coast*14;g=mix(35+f*49,71+45*vegetation,land)+coast*36;b=mix(67+f*68,39+29*vegetation,land)+coast*28;
   let mountain=smooth(.63,.77,f)*land;r+=mountain*71;g+=mountain*65;b+=mountain*60;
   r=mix(r,215,pole*.90);g=mix(g,230,pole*.90);b=mix(b,235,pole*.92);
   const c=fbm(u+w*.4,v+wv*.4,seed+501,9,5);const cloud=smooth(.56,.79,c)*(1-.16*pole);r=mix(r,225,cloud);g=mix(g,235,cloud);b=mix(b,243,cloud);
  }else if(kind==='gas'){
   const bands=Math.sin((v+.018*(f-.5))*PI*43)+.6*Math.sin((v+.035*(n-.5))*PI*91);
   const t=clamp(.50+bands*.17+(f-.5)*.45);
   r=mix(83,233,t);g=mix(67,202,t);b=mix(68,158,t);r+=n*14;g+=n*12;b+=n*9;
   const storm=Math.exp(-((u-.32)**2/.007+(v-.62)**2/.0015))*smooth(.35,.65,f);r=mix(r,175,storm);g=mix(g,99,storm);b=mix(b,59,storm);
  }else if(kind==='red'){
   let t=f*.65+n*.35;r=mix(47,195,t);g=mix(25,105,t);b=mix(22,64,t);
   const vein=smooth(.79,.96,1-4*Math.abs(n-.51))*smooth(.52,.68,f);
   const dune=Math.sin((u*63+v*27+f*9)*TAU)*Math.sin((v*18+n*2)*TAU);
   const strata=smooth(.60,.74,f)*(.5+.5*Math.sin(v*TAU*120+u*24));
   r=mix(r,238,vein*.7)+dune*7+strata*17-scars.depth*28+scars.rim*35;
   g=mix(g,98,vein*.55)+dune*4+strata*12-scars.depth*17+scars.rim*20;
   b+=strata*7-scars.depth*12+scars.rim*12;
  }else{
   const t=f*.75+n*.25,ice=smooth(.54,.73,f);
   const fracture=Math.pow(1-Math.abs(Math.sin((u*27+v*11+f*4)*TAU)),14)*.55;
   r=50+115*t+ice*34-fracture*37-scars.depth*36+scars.rim*42;
   g=55+111*t+ice*42-fracture*32-scars.depth*37+scars.rim*42;
   b=70+105*t+ice*53-fracture*24-scars.depth*33+scars.rim*42;
  }
  return [r+detail*6,g+detail*6,b+detail*6];
 });
}
function heightMap(kind,seed){
 const map=makeTex('height-'+kind+'-'+seed,512,256,(u,v)=>{
  const broad=fbm(u,v,seed+71,5,4),fine=fbm(u,v,seed+117,33,3);
  const scar=kind==='red'||kind==='moon'?crater(u,v,seed+401,kind==='moon'?37:49):{depth:0,rim:0};
  const h=clamp(.35+broad*.42+fine*.20-scar.depth*.28+scar.rim*.18);
  return [h*255,h*255,h*255];
 });map.colorSpace=THREE.NoColorSpace;return map;
}
function cloudMap(seed){
 return makeTex('planet-cloud-'+seed,512,256,(u,v)=>{
  const n=fbm(u,v,seed+619,8,5),wisps=fbm(u+.03,v-.04,seed+111,22,3);
  const a=smooth(.52,.76,n*.75+wisps*.25);
  return [235,242,247,Math.round(a*205)];
 });
}
function radialTexture(){
 return makeTex('radial',128,128,(u,v)=>{
  const r=Math.hypot((u-.5)*2,(v-.5)*2),a=Math.max(0,1-r);
  return [255,255,255,255*Math.pow(a,2.7)];
 });
}
function atmosphere(radius,color,sunDirection){
 const material=new THREE.ShaderMaterial({
  transparent:true,side:THREE.FrontSide,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,
  uniforms:{col:{value:new THREE.Color(color)},sun:{value:sunDirection.clone()}},
  vertexShader:`varying vec3 wPos;varying vec3 wNor;void main(){wNor=normalize(mat3(modelMatrix)*normal);wPos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wPos,1.);}`,
  fragmentShader:`varying vec3 wPos;varying vec3 wNor;uniform vec3 col;uniform vec3 sun;void main(){vec3 n=normalize(wNor);float rim=pow(1.-max(0.,dot(n,normalize(cameraPosition-wPos))),3.1);float day=smoothstep(-.35,.79,dot(n,sun));float a=rim*(.28+day*.72);gl_FragColor=vec4(col,a*.32);
#include <colorspace_fragment>
}`
 });
 return new THREE.Mesh(new THREE.SphereGeometry(radius*1.024,88,56),material);
}
function ringMap(){
 return makeTex('rings',512,8,(u,v)=>{
  const s=.4+.28*Math.sin(u*TAU*41)+.13*Math.sin(u*TAU*103)+.10*Math.sin(u*TAU*157);
  const gap=(u>.44&&u<.51)||(u>.78&&u<.805);let a=(gap?.035:.45+.4*s)*smooth(0,.055,u)*(1-smooth(.90,1,u));
  return [166+s*70,151+s*67,119+s*59,a*255];
 });
}
function planet({pos,r,kind,seed=1,ring=false,atmoColor},sun){
 const group=new THREE.Group(),map=planetMap(kind,seed),surface=new THREE.Mesh(new THREE.SphereGeometry(r,kind==='gas'?88:128,kind==='gas'?58:80),new THREE.MeshStandardMaterial({map,bumpMap:kind==='gas'?null:heightMap(kind,seed),bumpScale:kind==='moon'?r*.004:r*.0025,roughness:kind==='ocean'?.82:1,metalness:0}));
 surface.rotation.z=.13;group.add(surface);group.userData.body=surface;
 if(kind==='ocean'){
  const clouds=new THREE.Mesh(new THREE.SphereGeometry(r*1.008,88,58),new THREE.MeshBasicMaterial({map:cloudMap(seed),transparent:true,depthWrite:false,side:THREE.FrontSide,opacity:.62}));
  group.add(clouds);group.userData.clouds=clouds;
 }
 if(atmoColor){
  const shell=atmosphere(r,atmoColor,sun);
  group.add(shell);
  if(kind==='ocean')group.userData.surfaceAtmosphere=shell;
 }
 if(ring){
  const geo=new THREE.RingGeometry(r*1.28,r*2.19,128,16),p=geo.attributes.position,uv=geo.attributes.uv;
  for(let i=0;i<p.count;i++)uv.setXY(i,(Math.hypot(p.getX(i),p.getY(i))-r*1.28)/(r*.91),.5);
  const mesh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:ringMap(),transparent:true,depthWrite:false,side:THREE.DoubleSide,opacity:.88,color:0xc7bfab}));mesh.rotation.x=1.22;mesh.rotation.y=.32;group.add(mesh);
 }
 group.position.set(...pos);return group;
}
function stars(seed=231){
 const rand=seeded(seed),p=[],colors=[],sizes=[],n=6700;
 for(let i=0;i<n;i++){
  const y=rand()*2-1,r=Math.sqrt(1-y*y),a=rand()*TAU;
  p.push(Math.cos(a)*r*14500,y*14500,Math.sin(a)*r*14500);
  const t=rand(),brightness=.34+.66*rand()**.7;
  colors.push((t<.16?1:t>.86?.66:.88)*brightness,(t<.16?.83:.92)*brightness,(t<.16?.67:1)*brightness);
  sizes.push(.75+rand()**8*3.6);
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.setAttribute('aSize',new THREE.Float32BufferAttribute(sizes,1));
 const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,uniforms:{opacity:{value:1},pixelRatio:{value:1}},vertexShader:`attribute vec3 color;attribute float aSize;varying vec3 c;uniform float pixelRatio;void main(){c=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*pixelRatio;}`,fragmentShader:`varying vec3 c;uniform float opacity;void main(){vec2 p=gl_PointCoord*2.-1.;float d=length(p);float a=pow(max(0.,1.-d),1.8);float core=exp(-d*d*22.);gl_FragColor=vec4(c*(.62+core*.9),opacity*max(a,core*.5));}`});
 const points=new THREE.Points(geo,mat);points.frustumCulled=false;points.renderOrder=-8;return points;
}
function createSky(sector,sun){
 const root=new THREE.Group();
 const cloudNoise=sector===0 ? makeTex('cloud-density',512,512,(u,v)=>{
  // Sample a periodic square of the noise field, including its north/south seam.
  const field=(x,y,key,freq,octaves)=>mix(fbm(x,y,key,freq,octaves),fbm(x,y-1,key,freq,octaves),smooth(0,1,y));
  const warp=field(u,v,48,4,4)-.5;
  const weather=field(u+warp*.13,v,75,7,6);
  const detail=field(u+warp*.24,v,91,20,4);
  return [weather*255,detail*255,0];
 }) : null;
 if(cloudNoise){cloudNoise.colorSpace=THREE.NoColorSpace;cloudNoise.wrapT=THREE.RepeatWrapping;}
 const sky=new THREE.Mesh(new THREE.SphereGeometry(15500,40,24),new THREE.ShaderMaterial({
  side:THREE.BackSide,depthWrite:false,toneMapped:false,uniforms:{map:{value:skyMap(sector)},cloudNoise:{value:cloudNoise},haze:{value:sector===0?.8:0},sun:{value:sun.clone()},time:{value:0}},
  vertexShader:`varying vec2 vUv;varying vec3 dir;void main(){vUv=uv;dir=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 vUv;varying vec3 dir;uniform sampler2D map;uniform sampler2D cloudNoise;uniform float haze;uniform float time;uniform vec3 sun;
void main(){
 vec3 d=normalize(dir);
 vec3 radial=cameraPosition-vec3(0.,-4350.,0.);
 float elevation=dot(d,normalize(radial));
 float horizon=exp(-4.*abs(elevation));
 float sunward=max(0.,dot(d,sun));
 vec3 air=mix(vec3(.034,.145,.37),vec3(.43,.56,.65),horizon);
 air+=vec3(.22,.105,.032)*pow(sunward,14.);
 vec3 c=mix(texture2D(map,vUv).rgb*.28,air,haze);
 if(haze>.001){
  // Project the view ray onto a curved cloud deck. The horizon stays finite
  // even during a bank or when the pilot looks straight across the water.
  float along=dot(radial,d);
  float disc=along*along+4650.*4650.-dot(radial,radial);
  float distanceToDeck=-along+sqrt(max(0.,disc));
  vec2 uv=(cameraPosition.xz+d.xz*distanceToDeck+time*vec2(1.3,.4))/4800.;
  vec2 noise=texture2D(cloudNoise,uv).rg;
  float cloud=smoothstep(.40,.56,noise.r+.23*(noise.g-.5));
  float lightEdge=clamp((noise.r-texture2D(cloudNoise,uv+sun.xz*.009).r)*6.+.48,0.,1.);
  vec3 cloudColor=mix(vec3(.31,.39,.47),vec3(1.,.98,.93),lightEdge);
  cloudColor+=vec3(.09,.055,.015)*pow(sunward,9.);
  float visibility=smoothstep(-.24,.08,elevation)*(1.-smoothstep(4460.,4650.,length(radial)));
  c=mix(c,cloudColor,cloud*haze*visibility*.91);
 }
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`
 }));
 sky.renderOrder=-20;sky.frustumCulled=false;root.add(sky);const points=stars(531+sector);root.add(points);root.userData={sky,points};return root;
}
function makeSun(pos,color){
 const group=new THREE.Group(),light=new THREE.Mesh(new THREE.SphereGeometry(65,30,20),new THREE.MeshBasicMaterial({color:0xfff4db,toneMapped:false}));
 light.position.copy(pos);group.add(light);
 const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:radialTexture(),color,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,opacity:.84}));glow.position.copy(pos);glow.scale.set(950,950,1);group.add(glow);
 const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:radialTexture(),color:0xffe3ba,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,opacity:.95}));halo.position.copy(pos);halo.scale.set(360,360,1);group.add(halo);
 return group;
}
function asteroidField(sector){
 const rand=seeded(8629+sector*91),root=new THREE.Group(),dummy=new THREE.Object3D();
 if(sector===0)return root;
 const mat=new THREE.MeshStandardMaterial({color:sector===2?0x655b62:0x736f7d,roughness:1,metalness:.03,flatShading:false});
 for(let j=0;j<4;j++){
  const g=new THREE.IcosahedronGeometry(1,2),p=g.attributes.position;
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=.82+.18*Math.sin(x*8+j*2)*Math.cos(y*9+z*4)+.08*Math.sin(z*12+y*2);p.setXYZ(i,x*f*(1+j*.1),y*f,z*f*(1.20-j*.065));}g.computeVertexNormals();
  const n=sector===0?0:sector===1?7:3,inst=new THREE.InstancedMesh(g,mat,n);inst.instanceMatrix.setUsage(THREE.StaticDrawUsage);
  for(let i=0;i<n;i++){
   const side=rand()<.5?-1:1;const x=side*(350+rand()*(sector===1?950:1350)),y=(rand()-.5)*(sector===1?670:1000),z=-650-rand()*3300;
   const sz=.9+rand()**3*(sector===1?25:16);dummy.position.set(x,y,z);dummy.scale.set(sz*(.7+rand()*.7),sz*(.6+rand()*.75),sz*(.8+rand()*.65));dummy.rotation.set(rand()*TAU,rand()*TAU,rand()*TAU);dummy.updateMatrix();inst.setMatrixAt(i,dummy.matrix);
   inst.setColorAt(i,new THREE.Color().setHSL(.56+rand()*.09,.02+rand()*.08,.52+rand()*.32));
  }inst.computeBoundingSphere();root.add(inst);
 }
 return root;
}
const metal=(c=0x7e8996,m=.68,r=.42)=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r});
const emit=(color,intensity=1.15)=>new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:intensity,roughness:.4});
function mesh(parent,geo,mat,pos=[0,0,0],rot){const m=new THREE.Mesh(geo,mat);m.position.set(...pos);if(rot)m.rotation.set(...rot);parent.add(m);return m;}
function box(parent,size,mat,pos,rot){return mesh(parent,new THREE.BoxGeometry(...size),mat,pos,rot);}
function tube(parent,r,thick,mat,pos=[0,0,0],rot=[0,0,0],arc=TAU){return mesh(parent,new THREE.TorusGeometry(r,thick,10,76,arc),mat,pos,rot);}
function landmark(kind,pos){
 const root=new THREE.Group(),body=metal(0xa5b6c0),dark=metal(0x263544),accent=metal(0x465e6a),glass=emit(kind==='gateway'?0x8af5f9:0x68dfff),warm=emit(0xff9c58);
 if(kind==='station'){
  root.rotation.set(.12,.30,.14);
  tube(root,31,2.2,body);tube(root,28,.65,dark);tube(root,33,.7,accent,[0,0,1.8]);tube(root,23,1.3,dark);
  mesh(root,new THREE.CylinderGeometry(5,5,33,12),body,[0,0,0],[PI/2,0,0]);
  mesh(root,new THREE.CylinderGeometry(8,8,5,16),dark,[0,0,10],[PI/2,0,0]);
  for(let i=0;i<12;i++){const a=i*TAU/12,x=Math.cos(a),y=Math.sin(a);
   const arm=box(root,[22,1.6,2],accent,[x*18,y*18,0],[0,0,a]);
   box(root,[6,5.5,6],body,[x*30,y*30,0],[0,0,a]);
   box(root,[4.8,1.2,6.2],dark,[x*30,y*30,0],[0,0,a]);
   box(root,[2.7,.23,6.4],glass,[x*30,y*30,0],[0,0,a]);
   for(let j=0;j<3;j++)box(root,[.7,2.1,.9],warm,[x*(33+j*1.3),y*(33+j*1.3),1.8],[0,0,a]);
  }
  for(let x of [-1,1]){box(root,[20,1.2,7.5],dark,[x*15,0,-14]);for(let j=0;j<7;j++)box(root,[.19,1.35,7.7],accent,[x*15-9+j*3,0,-14]);}
  root.userData.spin=.018;
 }else if(kind==='gateway'){
  root.rotation.set(.04,.12,-.05);
  tube(root,57,3.4,dark);tube(root,54.8,.65,glass);tube(root,59,.85,body);
  for(let i=0;i<12;i++){let a=i*TAU/12,c=Math.cos(a),s=Math.sin(a);
   box(root,[12,6,9],body,[c*58,s*58,0],[0,0,a]);box(root,[6,6.6,10.8],dark,[c*58,s*58,0],[0,0,a]);
   box(root,[8,.7,10.9],warm,[c*62,s*62,0],[0,0,a]);
  }
  const rotor=new THREE.Group();for(let i=0;i<4;i++)tube(rotor,49,.44,glass,[0,0,1],[0,0,i*PI/2],PI*.37);root.add(rotor);root.userData.rotor=rotor;
  const field=new THREE.Mesh(new THREE.CircleGeometry(48,96),new THREE.ShaderMaterial({side:THREE.DoubleSide,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,uniforms:{t:{value:0}},vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float t;void main(){float r=length(v);float a=atan(v.y,v.x);float w=0.5+0.5*sin(24.*r-2.*a-t*3.);float outer=smoothstep(.60,1.,r);gl_FragColor=vec4(.10,.72,1.,(.06+w*.09+outer*.14)*(1.-smoothstep(.94,1.,r)));}`}));
  root.add(field);root.userData.field=field;
 }else{
  const ringRadius=kind==='relay'?13:7;
  mesh(root,new THREE.CylinderGeometry(ringRadius*.31,ringRadius*.38,ringRadius*3,10),dark,[0,0,0]);
  for(let s of [-1,1]){tube(root,ringRadius,1,body,[0,s*ringRadius*.44,0],[PI/2,0,0]);tube(root,ringRadius*.85,.29,glass,[0,s*ringRadius*.44,0],[PI/2,0,0]);}
  const sp=mesh(root,new THREE.SphereGeometry(ringRadius*.35,16,12),glass,[0,ringRadius*1.75,0]);root.userData.spin=.17;
  if(kind==='relay'){for(let i=0;i<4;i++){let a=i*PI/2;box(root,[18,2,6],body,[Math.cos(a)*15,0,Math.sin(a)*15],[0,-a,0]);}}
 }
 root.position.set(...pos);return root;
}
function islandDetails(cx,cz,sx,sz,seed,R,level){
 const root=new THREE.Group(),rng=seeded(seed+911),dummy=new THREE.Object3D();
 const rocks=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:0x887f72,roughness:1,flatShading:true}),120);
 const spires=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:0x736d64,roughness:.9,flatShading:true}),50);
 const plants=new THREE.InstancedMesh(new THREE.ConeGeometry(1,1,5),new THREE.MeshStandardMaterial({color:0x596b48,roughness:.92,flatShading:true}),95);
 for(const [kind,inst,count] of [['rock',rocks,120],['spire',spires,50],['plant',plants,95]]){
  let placed=0,tries=0;while(placed<count&&tries++<count*12){
   const x=(rng()*2-1)*sx*.9,z=(rng()*2-1)*sz*.9;
   if((x/sx)**2+(z/sz)**2>.78)continue;
   const {y,elev}=islandHeight(cx,cz,sx,sz,seed,R,level,x,z);
   if(elev<22)continue;
   const size=kind==='rock'?1+rng()*4:kind==='spire'?3+rng()*8:2+rng()*6;
   dummy.position.set(x,y+(kind==='plant'?size*.30:-size*.15),z);
   dummy.rotation.set(kind==='rock'?rng()*TAU:0,rng()*TAU,kind==='spire'?(rng()-.5)*.2:0);
   dummy.scale.set(kind==='rock'?size*(.75+rng()):kind==='spire'?size*.84:size*.17,kind==='rock'?size*.55:size,kind==='rock'?size*(.6+rng()):kind==='spire'?size*.52:size*.17);
   dummy.updateMatrix();inst.setMatrixAt(placed,dummy.matrix);placed++;
  }
  inst.count=placed;inst.instanceMatrix.needsUpdate=true;inst.computeBoundingSphere();root.add(inst);
 }
 return root;
}
function terrainIsland(cx,cz,sx,sz,seed,R,level){
 const g=new THREE.PlaneGeometry(sx*2,sz*2,96,112);
 g.rotateX(-PI/2);
 const p=g.attributes.position, colors=[], samples=[];
 for(let i=0;i<p.count;i++){
  const sample=islandHeight(cx,cz,sx,sz,seed,R,level,p.getX(i),p.getZ(i));
  p.setY(i,sample.y);
  samples.push(sample);
 }
 g.computeVertexNormals();
 const meadow=new THREE.Color(0x66724c),rock=new THREE.Color(0x79766b);
 const snow=new THREE.Color(0xd2d9d5),shore=new THREE.Color(0xa3977a),col=new THREE.Color();
 for(let i=0;i<p.count;i++){
  const {elev,f}=samples[i], normalY=g.attributes.normal.getY(i);
  const scree=smooth(.14,.56,1-normalY);
  col.copy(meadow).lerp(rock,Math.max(scree,smooth(90,240,elev)));
  col.lerp(shore,1-smooth(15,32,elev));
  col.lerp(snow,smooth(218,310,elev+80*(f-.5))*smooth(.34,.85,normalY));
  const bedding=Math.sin(elev*.41+p.getX(i)*.035+f*7);
  col.multiplyScalar(.82+.32*f+.11*scree*bedding);
  colors.push(col.r,col.g,col.b);
 }
 g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
 const grain=makeTex('elysium-rock-grain',256,256,(u,v,x,y)=>{
  const value=68+154*fbm(u,v,69,8,5)+24*hash(x,y,77);
  return [value,value,value];
 });
 grain.colorSpace=THREE.NoColorSpace;
 grain.wrapT=THREE.RepeatWrapping;
 grain.repeat.set(sx/25,sz/25);
 const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,map:grain,bumpMap:grain,bumpScale:.85,roughness:.98}));
 m.castShadow=true;m.receiveShadow=true;m.position.set(cx,0,cz);m.add(islandDetails(cx,cz,sx,sz,seed,R,level));return m;
}
function ocean(sun,R,level){
 const g=new THREE.PlaneGeometry(2500,2500,90,90);g.rotateX(-PI/2);
 const m=new THREE.ShaderMaterial({uniforms:{time:{value:0},radius:{value:R},level:{value:level},sun:{value:sun.clone()}},
  vertexShader:`uniform float time;uniform float radius;uniform float level;varying vec3 vPos;varying vec3 vNorm;void main(){vec3 p=position;float root=sqrt(max(1.,radius*radius-dot(p.xz,p.xz)));p.y=level-radius+root+1.8*sin(p.x*.040+time*.7)*cos(p.z*.030-time*.6)+.55*sin(p.x*.14+p.z*.13-time*1.);vPos=(modelMatrix*vec4(p,1.)).xyz;vNorm=normalize(vec3(p.x,root,p.z));gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);}`,
  fragmentShader:`uniform float time;uniform vec3 sun;varying vec3 vPos;varying vec3 vNorm;void main(){vec3 v=normalize(cameraPosition-vPos);vec3 n=normalize(vNorm+vec3(.041*sin(vPos.x*.105+vPos.z*.071+time*1.7)+.024*cos(vPos.z*.37-time),0.,.033*cos(vPos.z*.13-vPos.x*.067-time*1.3)+.028*sin(vPos.x*.27+time*1.2)));float fres=pow(1.-max(0.,dot(n,v)),4.);float spec=pow(max(0.,dot(n,normalize(v+sun))),108.);float light=max(.07,dot(n,sun));vec3 deep=vec3(.008,.061,.083)*(.65+light);vec3 reflected=reflect(-v,n);float sunset=pow(max(0.,dot(reflected,sun)),7.);vec3 sky=mix(vec3(.15,.25,.34),vec3(.75,.40,.17),sunset);float ripple=sin(vPos.x*.6+sin(vPos.z*.27)+time)*cos(vPos.z*.39-time*.8);vec3 c=mix(deep,sky,.12+fres*.78)+vec3(1.,.72,.35)*spec*2.2+vec3(.11,.18,.19)*pow(max(0.,ripple),16.)*.12;float dist=length(cameraPosition-vPos);float air=1.-exp(-dist*.00050);c=mix(c,vec3(.10,.26,.32),air*.62);gl_FragColor=vec4(c,1.);#include <tonemapping_fragment>\n#include <colorspace_fragment>
}`.replace(';#include',';\n#include')
 });
 return new THREE.Mesh(g,m);
}
function cleanObject(obj,disposeTextures=true){
 const geometries=new Set(),materials=new Set(),textures=new Set();
 obj.traverse(o=>{if(o.geometry)geometries.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])if(m){materials.add(m);for(const v of Object.values(m))if(v?.isTexture)textures.add(v);if(m.uniforms)for(const u of Object.values(m.uniforms))if(u.value?.isTexture)textures.add(u.value);}});
 geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());if(disposeTextures)textures.forEach(t=>{if(!t.userData.sharedShipTexture)t.dispose()});
}
function setupRenderer(canvas){
 let renderer;
 try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});}
 catch(err){throw new Error('A WebGL2-compatible GPU is required for NOVA FRONTIER. '+(err?.message||''));}
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.86;renderer.setClearColor(0x02040a);
 return renderer;
}
// Prefiltered environment supplies broad specular highlights on the metal hulls.
function installEnvironment(renderer,scene){
 const generator=new THREE.PMREMGenerator(renderer),room=new RoomEnvironment(),target=generator.fromScene(room,.06);
 scene.environment=target.texture;scene.environmentIntensity=.18;room.dispose();generator.dispose();return target;
}
function cinematicPipeline(renderer,scene,camera){
 const composer=new EffectComposer(renderer),bloom=new UnrealBloomPass(new THREE.Vector2(640,360),.045,.06,1.65);
 composer.addPass(new RenderPass(scene,camera));composer.addPass(bloom);composer.addPass(new OutputPass());let width=0,height=0;
 return {render(v,quality,dt){if(quality==='high'){let w=Math.round(v.w*v.dpr),h=Math.round(v.h*v.dpr);if(w!==width||h!==height){width=w;height=h;composer.setPixelRatio(1);composer.setSize(w,h);}composer.render(dt);}else renderer.render(scene,camera);},dispose(){for(const pass of composer.passes)pass.dispose?.();composer.dispose();}};
}
function dimensions(canvas,renderer,camera,quality='high'){
 const w=Math.max(1,canvas.clientWidth||canvas.width||640),h=Math.max(1,canvas.clientHeight||canvas.height||360),dpr=Math.min(globalThis.devicePixelRatio||1,quality==='low'?1:quality==='medium'?1.35:1.7);
 const old=renderer.getSize(new THREE.Vector2());if(old.x!==w||old.y!==h||renderer.getPixelRatio()!==dpr){renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}return {w,h,dpr};
}
function factionColor(team){return team==='enemy'?0xff624d:team==='neutral'?0xffd275:0x8ceeff;}
function attachJets(ship,color){
 const sockets=ship.userData.engineSockets||[],jets=[];
 for(const socket of sockets){
  const jet=new THREE.Group();
  const mat=new THREE.MeshBasicMaterial({color,transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});
  const core=new THREE.Mesh(new THREE.ConeGeometry(.18,2.0,12,1,true),mat);core.rotation.x=PI/2;core.position.z=1;jet.add(core);
  const inner=new THREE.Mesh(new THREE.ConeGeometry(.09,1.3,8,1,true),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.30,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));inner.rotation.x=PI/2;inner.position.z=.65;jet.add(inner);
  socket.add(jet);jets.push(jet);
 }return jets;
}
function setJetPower(jets,pulse,time){for(let i=0;i<jets.length;i++){const j=jets[i];j.visible=pulse>.015;j.scale.set(.6+pulse*.2,.6+pulse*.2,.3+pulse*.7);}}
function missionObject(e){
 const model=new THREE.Group(),dark=metal(0x243749),rim=metal(0xbecad5),red=emit(0xff5738,1.8);
 if(e.role==='torpedo'){
  mesh(model,new THREE.CylinderGeometry(.55,1.05,7,8),rim,[0,0,0],[-PI/2,0,0]);
  for(const side of [-1,1])box(model,[1.8,.28,2.7],dark,[side*1.2,0,2]);
  mesh(model,new THREE.ConeGeometry(.93,5,10),red,[0,0,5.9],[PI/2,0,0]);
 }else{
  mesh(model,new THREE.IcosahedronGeometry(5,1),red);
  for(const side of [-1,1]){
   tube(model,9,.9,rim,[0,0,side*3]);
   tube(model,8,.35,red,[0,0,side*3]);
   box(model,[5,17,4],dark,[side*10,0,0]);
   box(model,[1,15,1],red,[side*10,0,-2.2]);
  }
 }
 return {model,shipId:e.shipId,team:e.team,jets:[]};
}

function flightScenery(scene){
 const beacon=landmark('relay',[0,0,0]);
 const wreck=new THREE.Group(),rng=seeded(892),hull=metal(0x526679),rail=metal(0x202832),ember=emit(0xff7832,.95);
 // Twisted spars around the edge of the survey zone, clear of the scan path.
 for(let i=0;i<24;i++){
  const piece=new THREE.Group();
  const a=i*2.4;
  piece.position.set(130+Math.cos(a)*154,35+Math.sin(a)*150,-545-rng()*95);
  piece.rotation.set(rng()*PI,rng()*PI,rng()*PI);
  box(piece,[2+rng()*7,1.5,3+rng()*19],hull,[0,0,0]);
  box(piece,[2,1,18],rail,[1,1,1]);
  if(i%4===0)box(piece,[1,1,3],ember,[1,1,-7]);
  wreck.add(piece);
 }
 const jets=new THREE.Group();
 const exhaust=emit(0x7feeff,.9);
 for(const side of [-1,1]){
  for(const axis of [0,1]){
   const jet=mesh(jets,new THREE.ConeGeometry(.011,.23,8),exhaust);
   jet.position.set(axis?0:side*.34,axis?side*.16:0,.22);
   jet.rotation.z=axis?(side>0?0:PI):-side*PI/2;
   jet.userData={side,axis};
  }
 }
 scene.add(beacon,wreck,jets);
 return (state,mode,size)=>{
  beacon.visible=!!state.guide?.waypoint;
  if(beacon.visible){
   beacon.position.copy(state.guide.pos);
   beacon.rotation.y=state.time*.21;
  }
  wreck.visible=state.mode==='story'&&state.missionIndex===3;
  jets.visible=mode!=='cockpit' && !!state.thrustAxes;
  if(jets.visible){
   jets.position.copy(state.pos);jets.quaternion.copy(state.q);jets.scale.setScalar(size);
   for(const jet of jets.children){
    const {side,axis}=jet.userData;
    jet.visible=side*(axis?state.thrustAxes.y:state.thrustAxes.x)<0;
   }
  }
 };
}

function newShipVisual(id,team='ally'){
 const model=createShip(id);
 return {model,shipId:id,jets:attachJets(model,factionColor(team)),team};
}
// Boost trails use elapsed time and fixed sampling, independent of render FPS.
function flightTrails(scene){
 const count=16,lanes=4,interval=1/60;
 const positions=new Float32Array(count*lanes*6),colors=new Float32Array(count*lanes*6),indices=[],history=[];
 for(let lane=0;lane<lanes;lane++)for(let j=0;j<count-1;j++){let a=(lane*count+j)*2;indices.push(a,a+1,a+2,a+1,a+3,a+2);}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3).setUsage(THREE.DynamicDrawUsage));geo.setAttribute('color',new THREE.BufferAttribute(colors,3).setUsage(THREE.DynamicDrawUsage));geo.setIndex(indices);
 const material=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.14,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,toneMapped:false});
 const ribbon=new THREE.Mesh(geo,material);ribbon.frustumCulled=false;scene.add(ribbon);let lastId='',lastSector=-1,clock=0,nextSample=0,previous=null;
 const a=V(),b=V(),side=V(),eye=V();
 return (player,state,camera,mode)=>{
  // A fast display can render the same tick twice. Never add duplicate trail samples.
  const dt=clamp(state.time-clock,0,.2);
  clock=state.time;const sockets=player.model.userData.engineSockets||[];
  if(lastId!==state.shipId||lastSector!==state.sector){history.length=0;previous=null;lastId=state.shipId;lastSector=state.sector;nextSample=clock;}
  player.model.updateMatrixWorld(true);const next=sockets.slice(0,lanes).map(socket=>socket.getWorldPosition(V()));
  if(previous?.[0]&&next[0]&&previous[0].distanceTo(next[0])>200){history.length=0;previous=null;nextSample=clock;}
  if(!state.boosting||mode==='cockpit'){history.length=0;nextSample=clock;previous=next;ribbon.visible=false;return;}
  if(nextSample<clock-.21)nextSample=clock-dt;
  while(nextSample<=clock+1e-9){const t=dt>0?clamp((nextSample-(clock-dt))/dt):1;history.unshift({t:nextSample,p:next.map((p,i)=>previous?.[i]?previous[i].clone().lerp(p,t):p.clone())});nextSample+=interval;}
  // Limit the trail's length so the chase camera stays behind it at full boost.
  const lifetime = Math.min(.22, 7 / Math.max(1, state.speed));
  previous=next;while(history.length&&(clock-history.at(-1).t>lifetime||history.length>count))history.pop();
  ribbon.visible=history.length>2&&state.speed>10;if(!ribbon.visible)return;
  for(let lane=0;lane<lanes;lane++)for(let j=0;j<count;j++){
   const h=history[Math.min(j,history.length-1)],point=h?.p[lane]||next[lane]||state.pos,prev=history[Math.max(0,Math.min(j-1,history.length-1))]?.p[lane]||point;
   a.copy(point);b.copy(prev).sub(a);eye.copy(camera.position).sub(a);side.crossVectors(b,eye).normalize();if(side.lengthSq()<.01)side.set(1,0,0);
   const fade=j>=history.length?0:clamp(1-(clock-h.t)/lifetime),width=.075*fade,k=(lane*count+j)*6;
   for(let v=0;v<2;v++){const sign=v?1:-1;positions[k+v*3]=a.x+side.x*width*sign;positions[k+v*3+1]=a.y+side.y*width*sign;positions[k+v*3+2]=a.z+side.z*width*sign;colors[k+v*3]=.65*fade;colors[k+v*3+1]=.8*fade;colors[k+v*3+2]=fade;}
  }
  geo.attributes.position.needsUpdate=geo.attributes.color.needsUpdate=true;
 };
}
const MAX_SHOTS=720,MAX_FX=96;
function shotsBatch(scene){
 const material=new THREE.MeshBasicMaterial({color:WHITE,transparent:true,opacity:.94,toneMapped:false,blending:THREE.AdditiveBlending,depthWrite:false});
 const core=new THREE.InstancedMesh(new THREE.CylinderGeometry(.12,.12,1,6),material,MAX_SHOTS);
 const halo=new THREE.InstancedMesh(new THREE.CylinderGeometry(.30,.26,1,6),new THREE.MeshBasicMaterial({color:WHITE,transparent:true,opacity:.27,toneMapped:false,blending:THREE.AdditiveBlending,depthWrite:false}),MAX_SHOTS);
 core.instanceMatrix.setUsage(THREE.DynamicDrawUsage);halo.instanceMatrix.setUsage(THREE.DynamicDrawUsage);core.frustumCulled=halo.frustumCulled=false;core.count=halo.count=0;scene.add(core,halo);const dummy=new THREE.Object3D(),delta=V(),pos=V(),col=new THREE.Color();
 return list=>{const n=Math.min(list.length,MAX_SHOTS);for(let i=0;i<n;i++){const shot=list[i];delta.copy(shot.pos).sub(shot.prev||shot.pos);let len=delta.length();if(len<.01){delta.copy(shot.velocity||V(0,0,-1));len=delta.length()*.015||1;}
  delta.normalize();pos.copy(shot.pos).addScaledVector(delta,-len*.5);dummy.position.copy(pos);dummy.quaternion.setFromUnitVectors(UP,delta);dummy.scale.set(shot.kind==='plasma'?2.3:1,Math.max(.7,len),shot.kind==='plasma'?2.3:1);dummy.updateMatrix();core.setMatrixAt(i,dummy.matrix);halo.setMatrixAt(i,dummy.matrix);
  col.set(factionColor(shot.team));core.setColorAt(i,col);halo.setColorAt(i,col);}
  core.count=halo.count=n;core.instanceMatrix.needsUpdate=halo.instanceMatrix.needsUpdate=true;if(core.instanceColor)core.instanceColor.needsUpdate=true;if(halo.instanceColor)halo.instanceColor.needsUpdate=true;
 };
}
function effectsBatch(scene){
 const glowTex=radialTexture(),items=[];for(let i=0;i<MAX_FX;i++){const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffad6c,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));sprite.visible=false;scene.add(sprite);items.push(sprite);}
 return list=>{for(let i=0;i<items.length;i++){const o=items[i],fx=list[i];o.visible=!!fx;if(!fx)continue;const t=clamp(1-fx.life/Math.max(fx.maxLife,.01)),size=fx.size||3;let scale=size*(.7+2.8*t);let color=fx.kind==='shield'?0x5ce8ff:fx.kind==='scan'||fx.kind==='warp'?0x79f0ff:fx.kind==='explosion'?0xffa448:factionColor(fx.team);o.material.color.set(color);o.material.opacity=(1-t)**1.6*(fx.kind==='explosion'?.9:.63);o.scale.set(scale,scale,1);o.position.copy(fx.pos);}};
}
function overchargeVisual(){
 const root=new THREE.Group();
 const core=new THREE.Mesh(new THREE.OctahedronGeometry(2.2,0),new THREE.MeshBasicMaterial({color:0xb8fff0,toneMapped:false}));
 const shell=new THREE.Mesh(new THREE.OctahedronGeometry(3.7,0),new THREE.MeshBasicMaterial({color:0x3be6c9,transparent:true,opacity:.45,wireframe:true,depthWrite:false,toneMapped:false}));
 const ring=new THREE.Mesh(new THREE.TorusGeometry(5.2,.24,6,32),new THREE.MeshBasicMaterial({color:0x56eddc,transparent:true,opacity:.8,depthWrite:false,toneMapped:false}));
 root.add(core,shell,ring);root.userData={core,shell,ring};return root;
}
const SECTORS=[
 {sun:[-6200,950,-7200],sunColor:0xffdcc0,planets:[{pos:[0,-4350,0],r:4100,kind:'ocean',seed:20,atmoColor:0x499dda},{pos:[4775,1850,-14250],r:610,kind:'gas',seed:77,ring:true},{pos:[-5375,1450,-12250],r:390,kind:'moon',seed:51}]},
 {sun:[-6000,1000,-3900],sunColor:0xb5dbff,planets:[{pos:[2825,-1225,-8250],r:1100,kind:'gas',seed:334,ring:true,atmoColor:0x916ddd},{pos:[-5000,3750,-13750],r:620,kind:'red',seed:459,atmoColor:0xc26c49}]},
 {sun:[-3700,2800,-7400],sunColor:0xffcb98,planets:[{pos:[3625,-3125,-10250],r:1460,kind:'red',seed:71,atmoColor:0xf8814b},{pos:[-4750,1875,-11250],r:590,kind:'moon',seed:82}]}
];
export function createWorld(canvas){
 const renderer=setupRenderer(canvas),scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(66,1,.16,33000);
 const env=new THREE.Group(),entityRoot=new THREE.Group();scene.add(env,entityRoot,camera);
 const cockpit=createCockpitView(camera);
 const ambient=new THREE.HemisphereLight(0x9bc9ed,0x243348,.78),key=new THREE.DirectionalLight(0xffe1bf,1.85),fill=new THREE.DirectionalLight(0x81bfff,.50);
 fill.position.set(70,45,90);scene.add(ambient,key,fill);
 const imageLighting=installEnvironment(renderer,scene),pipeline=cinematicPipeline(renderer,scene,camera);
 const scenery=flightScenery(scene),trails=flightTrails(scene),shots=shotsBatch(scene),effects=effectsBatch(scene),models=new Map(),pickupModels=new Map();let player=null,sector=-1,sky=null,worldBodies=[],worldLandmarks=[],water=null,camReady=false,disposed=false,viewport={w:1,h:1,dpr:1},lastTime=0;
 const followShip=createFlightCamera(camera),camUp=V(),pvec=V(),direction=V(),tmp=V();
 function changeSector(next){
  next=clamp(Math.floor(Number(next)||0),0,2);if(next===sector)return;
  cleanObject(env);env.clear();sector=next;const spec=SECTORS[sector],sun=V(...spec.sun).normalize();key.position.set(...spec.sun);key.color.set(spec.sunColor);ambient.color.set(sector===2?0xffc9b4:0x95c9ef);
  sky=createSky(sector,sun);env.add(sky);env.add(makeSun(V(...spec.sun),spec.sunColor));worldBodies=spec.planets.map(p=>planet(p,sun));worldBodies.forEach(g=>env.add(g));env.add(asteroidField(sector));worldLandmarks=[];water=null;
  if(sector===0){
   worldLandmarks.push(landmark('station',[-160,50,-460]));
   water=ocean(sun,4100,-247);env.add(water);
   for(const island of ELYSIUM_ISLANDS)env.add(terrainIsland(island.cx,island.cz,island.sx,island.sz,island.seed,ISLAND_RADIUS,ISLAND_LEVEL));
  }else if(sector===1){worldLandmarks.push(landmark('beacon',[130,35,-410]),landmark('relay',[-180,75,-500]));}
  else worldLandmarks.push(landmark('gateway',[0,20,-900]));
  worldLandmarks.forEach(g=>env.add(g));camReady=false;
 }
 function project(pos){
  if(disposed||!pos)return null;
  pvec.copy(pos?.isVector3?pos:Array.isArray(pos)?tmp.fromArray(pos):tmp.set(pos.x||0,pos.y||0,pos.z||0));
  const front=direction.copy(pvec).sub(camera.position).dot(camera.getWorldDirection(tmp))>0;
  pvec.project(camera);
  const x=front?pvec.x:-pvec.x,y=front?pvec.y:-pvec.y;
  return {x,y,front,visible:front&&Math.abs(x)<=1&&Math.abs(y)<=1&&pvec.z>=-1&&pvec.z<=1,screenX:(x*.5+.5)*viewport.w,screenY:(.5-y*.5)*viewport.h,angle:Math.atan2(-y,x)*180/PI};
 }
 function render(state,dt=1/60,view='chase',zoom=1){
  if(disposed||!state?.pos||!state?.q)return null;
  const mode=typeof view==='string'?view:view?.mode||'chase',quality=typeof view==='string'?(globalThis.matchMedia?.('(pointer: coarse)').matches?'medium':'high'):view?.quality||'high',time=Number(state.time)||lastTime+dt;
  lastTime=time;dt=clamp(dt,0,.09);viewport=dimensions(canvas,renderer,camera,quality);changeSector(state.sector);
  if(!player||player.shipId!==state.shipId){if(player){entityRoot.remove(player.model);cleanObject(player.model);}player=newShipVisual(state.shipId,'player');entityRoot.add(player.model);camReady=false;}
  player.model.position.copy(state.pos);player.model.quaternion.copy(state.q);player.model.visible=mode!=='cockpit';const enginePower=clamp((Number(state.throttle)||0)*(state.boosting?1.3:.6),0,1.3);setJetPower(player.jets,enginePower,time);
  const activeIds=new Set();for(const e of state.entities||[]){
   if(!e||e.id===undefined||e.id==='player'||e.hull<=0)continue;activeIds.add(e.id);
   let item=models.get(e.id);if(!item||item.shipId!==e.shipId||item.team!==e.team){if(item){entityRoot.remove(item.model);cleanObject(item.model);}item=['torpedo','generator'].includes(e.role)?missionObject(e):newShipVisual(e.shipId,e.team);models.set(e.id,item);entityRoot.add(item.model);}
   item.model.position.copy(e.pos);item.model.quaternion.copy(e.q);setJetPower(item.jets,clamp(e.velocity.length()/52,.04,1),time);
  }
  for(const [id,item] of models)if(!activeIds.has(id)){entityRoot.remove(item.model);cleanObject(item.model);models.delete(id);}
  const activePickups=new Set();for(const pickup of state.powerups||[]){
   if(!pickup?.id||!pickup.pos)continue;activePickups.add(pickup.id);
   let visual=pickupModels.get(pickup.id);if(!visual){visual=overchargeVisual();pickupModels.set(pickup.id,visual);entityRoot.add(visual);}
   visual.position.copy(pickup.pos?.isVector3?pickup.pos:tmp.fromArray(pickup.pos));visual.rotation.y=time*.8;visual.userData.shell.rotation.y=-time*1.3;visual.userData.ring.rotation.x=Math.sin(time*1.2)*.28;
  }
  for(const [id,visual] of pickupModels)if(!activePickups.has(id)){entityRoot.remove(visual);cleanObject(visual);pickupModels.delete(id);}
  shots(state.shots||[]);effects(state.effects||[]);
  const size=clamp(player.model.userData.size||12,8,118),dist=Math.max(21,size*1.78),elev=Math.max(5,size*.31);
  scenery(state,mode,size);
  const cameraTarget=followShip(state,mode,size,dist,elev,dt,!camReady,zoom);camReady=true;
  if(sector===0)clearElysiumSurface(camera.position);
  camUp.set(0,1,0).applyQuaternion(state.q);camera.up.lerp(camUp,1-Math.exp(-dt*(mode==='cockpit'?25:5))).normalize();camera.lookAt(cameraTarget);
  camera.updateMatrixWorld(true);trails(player,state,camera,mode);sky.position.copy(camera.position);sky.userData.points.material.uniforms.pixelRatio.value=viewport.dpr;
  cockpit.update(state,mode,time);
  const altitude=camera.position.distanceTo(V(0,-4350,0))-4100,haze=sector===0?.96*(1-smooth(450,1400,altitude)):0;
  sky.userData.sky.material.uniforms.haze.value=haze;sky.userData.sky.material.uniforms.time.value=time;sky.userData.points.material.uniforms.opacity.value=(1-haze)**2;
  for(const g of worldBodies){if(g.userData.body&&!(sector===0&&g===worldBodies[0]))g.userData.body.rotation.y+=dt*.007;if(g.userData.surfaceAtmosphere)g.userData.surfaceAtmosphere.visible=altitude>500;
   if(g.userData.clouds){
    g.userData.clouds.rotation.y+=dt*.012;
    g.userData.clouds.material.opacity=.62*smooth(450,1100,altitude);
  }}
  if(water){water.material.uniforms.time.value=time;water.visible=altitude<1500;}
  for(const g of worldLandmarks){if(g.userData.spin)g.rotation.z+=dt*g.userData.spin;if(g.userData.rotor)g.userData.rotor.rotation.z+=dt*.12;if(g.userData.field)g.userData.field.material.uniforms.t.value=time;}
  pipeline.render(viewport,quality,dt);return state.target?project(state.target):null;
 }
 return {render,project,dispose(){if(disposed)return;disposed=true;cockpit.dispose();cleanObject(scene);pipeline.dispose();imageLighting.dispose();renderer.dispose();},renderer,camera};
}

function previewHangar(){
 const h=new THREE.Group(),floor=metal(0x253744,.42,.72),steel=metal(0x435867,.48,.64),dark=metal(0x17242e,.7,.47),trim=metal(0x758894,.7,.38);
 const strip=emit(0x658fa0,.48),amber=emit(0xb47945,.55),blue=emit(0x398299,.52);
 // Architecture is expressed in ship-length units, so the same bay comfortably accommodates a carrier.
 box(h,[6.2,.12,6.7],floor,[0,-.06,0]);
 const platform=mesh(h,new THREE.CylinderGeometry(.83,.93,.05,64),dark,[0,.022,0]);
 const deck=mesh(h,new THREE.CylinderGeometry(.71,.71,.016,64),steel,[0,.055,0]);
 tube(h,.80,.012,trim,[0,.065,0],[PI/2,0,0]);tube(h,.74,.008,blue,[0,.066,0],[PI/2,0,0]);
 // Recessed panel seams, guide-lights, bay numbering grooves and deck markings.
 for(let i=-5;i<=5;i++){
  box(h,[.006,.006,6.4],dark,[i*.52,.004,0]);
  box(h,[6,.006,.006],dark,[0,.004,i*.57]);
 }
 for(let side of [-1,1]){
  for(let i=0;i<6;i++){
   box(h,[.05,.018,.22],strip,[side*1.02,.017,-2.7+i*.92]);
   box(h,[.015,.009,.52],trim,[side*.90,.013,-2.7+i*.92]);
   box(h,[.22,.012,.045],amber,[side*.88,.014,-1.35+i*.54],[0,side*.38,0]);
  }
  box(h,[.07,.27,6.45],dark,[side*2.97,.14,0]);box(h,[.25,.14,6.4],steel,[side*2.90,.05,0]);
 }
 // Distant star field is visible through the open docking hatch, behind the ship.
 for(let side of [-1,1]){
  box(h,[.12,1.65,6.45],dark,[side*3.02,.83,0]);
  box(h,[.17,.46,6.45],steel,[side*2.95,.33,0]);
  for(let i=0;i<6;i++){
   const z=-2.64+i*1.05;
   box(h,[.27,1.92,.10],steel,[side*2.90,.89,z]);
   box(h,[.09,.88,.64],trim,[side*2.91,.93,z+.40]);
   box(h,[.10,.61,.56],dark,[side*2.855,.96,z+.40]);
   box(h,[.07,.035,.49],blue,[side*2.81,1.21,z+.40]);
   for(let j=0;j<3;j++)box(h,[.065,.055,.40],steel,[side*2.81,.80+j*.12,z+.40]);
   box(h,[.03,1.21,.025],strip,[side*2.75,.98,z]);
  }
  box(h,[.065,.04,6.3],blue,[side*2.82,1.58,0]);
  // Bay door frame, leaving a real 3D opening to space at +Z.
  box(h,[.49,1.75,.25],steel,[side*1.77,.88,3.15]);
  box(h,[.30,1.49,.28],dark,[side*1.58,.86,3.15]);
  box(h,[.035,1.39,.29],blue,[side*1.425,.87,3.13]);
  box(h,[.93,1.75,.16],dark,[side*2.53,.87,3.15]);
  for(let k=0;k<5;k++)box(h,[.70,.035,.19],trim,[side*2.54,.24+k*.28,3.05]);
 }
 box(h,[3.77,.28,.35],steel,[0,1.78,3.15]);
 box(h,[3.05,.07,.37],blue,[0,1.61,3.12]);
 box(h,[3.8,.12,.29],dark,[0,.06,3.15]);
 for(let i=0;i<8;i++)box(h,[.18,.03,.29],amber,[-1.46+i*.415,.135,3.14]);
 // Overhead beams sit far enough from the inspection orbit not to clip the camera.
 for(let z of [-2.55,-1.25,.16,1.55,2.87]){
  box(h,[6.05,.15,.15],steel,[0,1.91,z]);box(h,[5.9,.06,.30],dark,[0,1.82,z]);
  for(let side of [-1,1]){
   box(h,[1.11,.033,.105],strip,[side*1.50,1.77,z]);
   box(h,[.13,.63,.20],trim,[side*2.87,1.51,z],[0,0,-side*.28]);
  }
 }
 box(h,[6.1,.11,6.7],dark,[0,2.06,0]);
 // Ambient contact cue and mooring platform, no false reflections.
 const shadow=new THREE.Mesh(new THREE.PlaneGeometry(1.25,1.08),new THREE.MeshBasicMaterial({map:radialTexture(),color:0x000000,transparent:true,opacity:.78,depthWrite:false,toneMapped:false}));
 shadow.rotation.x=-PI/2;shadow.position.y=.074;h.add(shadow);
 return h;
}
export function createShipPreview(canvas,initialId){
 const renderer=setupRenderer(canvas),scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(44,1,.12,5000),group=new THREE.Group();
 scene.background=new THREE.Color(0x071019);scene.add(group);
 renderer.toneMappingExposure=.78;const imageLighting=installEnvironment(renderer,scene),pipeline=cinematicPipeline(renderer,scene,camera);
 const key=new THREE.DirectionalLight(0xffe9d9,1.55);key.position.set(-20,28,-21);
 const fill=new THREE.DirectionalLight(0x8dcfff,.46);fill.position.set(23,7,-12);
 const back=new THREE.DirectionalLight(0xc7eaff,.58);back.position.set(0,18,35);
 scene.add(key,fill,back,new THREE.HemisphereLight(0x96bcd9,0x263746,.9));
 const hangar=previewHangar();scene.add(hangar);
 const sky=createSky(1,V(-.6,.4,.7).normalize());sky.scale.setScalar(.245);scene.add(sky);
 const moon=new THREE.Mesh(new THREE.SphereGeometry(400,40,24),new THREE.MeshStandardMaterial({color:0x8cacc3,map:planetMap('moon',51),roughness:1}));moon.position.set(690,380,2200);scene.add(moon);
 let model=null,shipId=null,angle=2.52,tilt=.27,drag=false,px=0,py=0,size=12,disposed=false,inspected=false,elapsed=0;
 function setShip(id){
  if(id===shipId&&model)return;if(model){group.remove(model);cleanObject(model);}shipId=id;model=createShip(id);group.add(model);
  const bounds=new THREE.Box3().setFromObject(model),center=bounds.getCenter(V()),ext=bounds.getSize(V());
  size=Math.max(ext.x,ext.y,ext.z,8);model.position.sub(center);
  hangar.scale.setScalar(size);hangar.position.y=-ext.y*.5-size*.095;
  angle=2.52;tilt=.27;inspected=false;elapsed=0;
 }
 const down=e=>{drag=true;inspected=true;px=e.clientX;py=e.clientY;canvas.setPointerCapture?.(e.pointerId);},
 move=e=>{if(!drag)return;angle+=(e.clientX-px)*.009;tilt=clamp(tilt+(e.clientY-py)*.008,-.24,.65);px=e.clientX;py=e.clientY;},up=()=>{drag=false;};
 canvas.style.touchAction='none';canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
 setShip(initialId);
 function render(dt=1/60){
  if(disposed)return;const dim=dimensions(canvas,renderer,camera,'high'),mobile=dim.w<760;
  elapsed+=clamp(dt,0,.08);if(!drag&&!inspected)angle=2.52+Math.sin(elapsed*.19)*.22;
  const dist=size*(mobile?1.70:1.66);
  camera.position.set(Math.sin(angle)*Math.cos(tilt)*dist,Math.sin(tilt)*dist,Math.cos(angle)*Math.cos(tilt)*dist);camera.lookAt(0,0,0);
  if(mobile){if(camera.view?.enabled)camera.clearViewOffset();}else camera.setViewOffset(dim.w,dim.h,-dim.w*.175,dim.h*.045,dim.w,dim.h);
  pipeline.render(dim,mobile?'medium':'high',dt);
 }
 return {setShip,render,dispose(){if(disposed)return;disposed=true;canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerup',up);canvas.removeEventListener('pointercancel',up);cleanObject(scene);pipeline.dispose();imageLighting.dispose();renderer.dispose();}};
}
