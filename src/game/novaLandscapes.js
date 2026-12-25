// Sector surfaces are built from the simulation grid, with a shared diagonal.
import * as THREE from 'three';
import {GRID,EXTENT,ridgeHeight,hash} from './novaTerrain.js';

export const orderedLight = `
float rockHash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float stone(vec2 p){
  vec2 f=fract(p),i=floor(p);
  f=f*f*(3.-2.*f);
  return mix(mix(rockHash(i),rockHash(i+vec2(1,0)),f.x),
             mix(rockHash(i+vec2(0,1)),rockHash(i+1.),f.x),f.y);
}
float terrainNoise(vec2 p){
  mat2 m=mat2(1.63,1.18,-1.18,1.63);
  return .52*stone(p)+.26*stone(m*p)+.14*stone(m*m*p)+.08*stone(m*m*m*p);
}
vec3 ramp(vec3 c,float steps){
  return max(c+vec3((rockHash(gl_FragCoord.xy)-.5)*.001),0.);
}`;

export function canyon(sector,sun) {
  const n=2*EXTENT/GRID;
  const g=new THREE.PlaneGeometry(2*EXTENT,2*EXTENT,n,n);
  g.rotateX(-Math.PI/2);
  const p=g.attributes.position;
  for(let i=0;i<p.count;i++)p.setY(i,ridgeHeight(sector,p.getX(i),p.getZ(i)));
  g.computeVertexNormals();
  const material=new THREE.ShaderMaterial({
    uniforms:{ice:{value:sector===1},sun:{value:sun},clock:{value:0}},
    vertexShader:`
      varying vec3 point;
      varying vec3 slope;
      void main(){
        point=position; slope=normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 point;
      varying vec3 slope;
      uniform bool ice;
      uniform vec3 sun;
      uniform float clock;
      ${orderedLight}
      void main(){
        vec3 p=point;
        vec3 n=normalize(mix(normalize(cross(dFdx(p),dFdy(p))),normalize(slope),ice?.18:.5));
        vec3 eye=normalize(cameraPosition-p);
        float dist=length(cameraPosition-p);
        float lit=max(0.,dot(n,normalize(sun+vec3(0.,.57,0.))));
        float rim=pow(1.-clamp(dot(n,eye),0.,1.),3.);
        vec2 uv=(p.xz+p.y*vec2(.42,.78))*.012;
        float weather=terrainNoise(uv);
        float strata=terrainNoise(vec2(uv.x+uv.y,p.y*.08+weather*4.));
        float grit=stone(uv*27.);
        float seam=abs(terrainNoise(uv*.49+weather*.7)-.46);
        float aa=max(fwidth(seam),.002);
        vec3 col,air;
        if(ice){
          air=vec3(.068,.148,.24);
          float cap=smoothstep(-245.,100.,p.y+120.*strata+54.*n.y);
          col=mix(vec3(.016,.042,.093),vec3(.063,.28,.36),strata);
          col=mix(col,vec3(.68,.84,.95),cap*smoothstep(.3,.8,n.y+weather*.19));
          col*=.32+.81*lit;
          col+=vec3(.07,.47,.74)*rim*.38;
          col+=vec3(.15,.54,.74)*exp(-seam*85.)*(1.-cap)*.27;
        }else{
          air=vec3(.082,.063,.081);
          float pool=1.-smoothstep(-322.,-302.,p.y+weather*31.);
          float fissure=(1.-smoothstep(.001,.009+aa,seam))*.008/(aa+.006);
          float heat=max(pool,fissure)*smoothstep(.17,.62,strata+.12*sin(clock*.7+weather*13.));
          col=mix(vec3(.009,.013,.021),vec3(.134,.105,.102),strata*strata);
          col*=.54+lit*.8;
          col+=vec3(.78,.062,.004)*heat+vec3(.32,.15,.013)*heat*heat;
          col+=vec3(.15,.018,.002)*exp(-seam*29.)*strata;
          col+=vec3(.052,.064,.09)*rim*lit;
        }
        col*=.87+.23*weather+.12*grit;
        float haze=smoothstep(60.,4200.,dist);
        col=mix(col,air,haze*.91);
        gl_FragColor=vec4(ramp(col,52.),1.);
        #include <colorspace_fragment>
      }`
  });
  return new THREE.Mesh(g,material);
}

// Soft cloud banks occupy fixed world positions. They become transparent
// near the camera, so a low pass never hides a mast or the fighter.
export function cloudBanks(){
  const geometry=new THREE.IcosahedronGeometry(1,1);
  const material=new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`
      varying vec3 p;
      varying vec3 local;
      void main(){
        local=position;
        vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
        p=world.xyz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,
    fragmentShader:`
      varying vec3 p;
      varying vec3 local;
      ${orderedLight}
      void main(){
        float dist=distance(cameraPosition,p);
        float opacity=smoothstep(150.,450.,dist)*(1.-smoothstep(1250.,2650.,dist));
        float sun=clamp(.45+local.y*.56-local.x*.28,0.,1.);
        vec3 shade=mix(vec3(.36,.29,.45),vec3(1.,.77,.55),sun);
        float edge=1.-smoothstep(.6,.96,length(local.xy));
        float wisps=terrainNoise(p.xz*.008+vec2(.003,.017)*p.y);
        gl_FragColor=vec4(shade,opacity*edge*wisps*.47);
        #include <colorspace_fragment>
      }`
  });
  const clouds=new THREE.InstancedMesh(geometry,material,36*9),helper=new THREE.Object3D();
  for(let i=0;i<36;i++){
    const angle=i*2.39996,r=580+hash(i,0,92)*1640;
    for(let j=0;j<9;j++){
      const f=hash(i,j,47),size=35+f*72;
      helper.position.set(r*Math.cos(angle)+(j-4)*42,130+hash(i,4,7)*201+33*f+23*hash(i,j,177),r*Math.sin(angle)+hash(j,i,97)*103);
      helper.scale.set(size,size*(.25+.3*f),size*.84);
      helper.updateMatrix();clouds.setMatrixAt(i*9+j,helper.matrix);
    }
  }
  return clouds;
}

export const polarSky=`
  if(sector==1){
    float a=atan(d.x,-d.z);
    float curtain=.22+.097*sin(4.*a+time*.048)+.04*sin(13.*a+time*.12);
    float strands=.53+.23*sin(a*87.+time*.13)+.12*sin(a*213.+.019*time);
    float light=exp(-abs(d.y-curtain)*(d.y>curtain?8.:30.));
    c+=mix(vec3(.012,.61,.43),vec3(.34,.089,.63),smoothstep(.11,.4,d.y))*strands*light;
    c+=vec3(.066,.16,.31)*exp(-abs(d.y)*5.);
  }
  if(sector==2){
    c*=.52;
    float dust=terrainNoise(d.xy*4.+d.z*2.);
    c+=mix(vec3(.028,.049,.085),vec3(.23,.059,.016),dust)*exp(-abs(d.y)*4.);
    float r=length(d-sun)/.089;
    if(r<8.){
      vec3 side=normalize(cross(sun,vec3(0.,1.,0.)));
      vec2 uv=vec2(dot(d,side),dot(d,cross(side,sun)));
      vec2 disc=mat2(.983,-.184,.184,.983)*uv/.089;
      float warp=1./(1.+disc.x*disc.x);
      float band=abs(disc.y-.11*warp);
      float rings=stone(vec2(disc.x*1.8+time*.09,band*48.));
      float dustRing=exp(-band*7.)*(.42+.58*rings)*(1.-smoothstep(0.,8.,r));
      c+=vec3(1.,.44,.13)*dustRing*1.8;
      c+=vec3(1.,.86,.51)*exp(-band*55.)*max(0.,1.-r*.13);
      vec2 ray=uv/max(length(uv),.0001);
      float streamer=terrainNoise(ray*7.+r*.34);
      float filament=stone(ray*80.+r*.72);
      float h=max(0.,r-1.);
      float corona=exp(-h*(6.5-5.*streamer))*(.1+.42*streamer*streamer+.08*filament);
      c+=vec3(.72,.87,1.)*corona+vec3(1.,.77,.48)*exp(-h*39.);
      c+=vec3(.95,.65,.29)*exp(-length(uv-vec2(.073,.051))*250.);
      c=mix(vec3(.002,.004,.009),c,smoothstep(.986,1.,r));
    }
  }`;

// Reuse one instanced draw per stack component across the whole valley.
export function buildSites(sector,sites){
  const group=new THREE.Group(),dummy=new THREE.Object3D();
  function layer(geometry,color,y,width,height,bright=false){
    const material=bright?new THREE.MeshBasicMaterial({color,toneMapped:false}):
      new THREE.MeshStandardMaterial({color,metalness:sector===2?.77:.33,roughness:.29,flatShading:true});
    const mesh=new THREE.InstancedMesh(geometry,material,sites.length);
    sites.forEach((p,i)=>{
      dummy.position.set(p.x,p.base+p.height*y,p.z);
      dummy.scale.set(p.radius*width,p.height*height,p.radius*width);
      dummy.rotation.y=i*.71;dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);
    });
    group.add(mesh);
  }
  const cylinder=(top=1,bottom=1,n=12)=>new THREE.CylinderGeometry(top,bottom,1,n);
  if(sector===1){
    // Fracture the ice along vertical seams while staying inside the site radius.
    const crystal=new THREE.CylinderGeometry(.1,1,1,19,12);
    const pos=crystal.attributes.position;
    const tint=[];
    for(let k=0;k<pos.count;k++){
      const h=pos.getY(k)+.5,j=k%20;
      const seam=hash(j%19,1,85);
      const r=(.72+.27*seam)*(.98+.03*Math.sin(h*45))*(1+.55*h);
      const x=pos.getX(k)*r,z=pos.getZ(k)*r;
      pos.setXYZ(k,x+h*h*.12,h-.5+.073*x+.05*z,z);
      const granule=hash(j%19,Math.floor(k/20),17);
      const shade=new THREE.Color(0x153647).lerp(new THREE.Color(0x83d9e8),.24*h+.55*seam+.17*granule);
      if(h>.79+.1*x)shade.lerp(new THREE.Color(0xe1faff),.78);
      tint.push(shade.r,shade.g,shade.b);
    }
    crystal.computeVertexNormals();
    crystal.setAttribute('color',new THREE.Float32BufferAttribute(tint,3));
    layer(crystal,0xffffff,.5,1,1);
    group.children[0].material.vertexColors=true;
    for(let i=0;i<3;i++){
      const shard=crystal.clone(),angle=i*2.09;
      shard.scale(.32,.5,.32).translate(.60*Math.sin(angle),-.25,.60*Math.cos(angle));
      layer(shard,0xc0e9ff,.5,1,1);
      group.children.at(-1).material.vertexColors=true;
    }
  }else{
    layer(cylinder(.82,1,8),0x413a4e,.4,1,.8);
    layer(cylinder(),0x241f2b,.88,.67,.24);
    layer(cylinder(),0x656172,.96,.76,.052);
    layer(cylinder(),0xff8437,.993,.64,.014,true);
    for(const y of [.23,.45,.74]){
      layer(cylinder(1,1,8),0x7d5954,y,1.03,.073);
      layer(cylinder(1,1,8),0xffbc63,y+.024,1.04,.015,true);
    }
    layer(cylinder(1,1,8),0x413948,.79,1.09,.023);
    // Offset risers and banks of heat exchangers on each foundry.
    for(let i=0;i<6;i++){
      const pipe=cylinder(1,1,6),a=i*Math.PI/3;
      pipe.scale(.055,1,.055);pipe.translate(.92*Math.cos(a),0,.92*Math.sin(a));
      layer(pipe,0x9f6b50,.4,1,.72);
    }
    for(let i=0;i<5;i++)layer(cylinder(1,1,14),0x516179,.55+i*.035,1.015,.016);
  }
  return group;
}
