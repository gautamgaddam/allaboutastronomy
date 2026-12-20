// Sector surfaces are built from the simulation grid, with a shared diagonal.
import * as THREE from 'three';
import {GRID,EXTENT,ridgeHeight,hash} from './novaTerrain.js';

export const orderedLight = `
float grain4(){
  const float tiles[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
  ivec2 p=ivec2(gl_FragCoord.xy)&ivec2(3);
  return (tiles[p.x+4*p.y]+.5)/16.-.5;
}
vec3 ramp(vec3 c,float steps){
  return floor(max(c,vec3(0.))*steps+.5+grain4()*.88)/steps;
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
        float rock=sin(p.x*.044+p.z*.033)+sin(p.y*.069+p.x*.028)+.48*sin(p.x*.17+p.z*.13);
        float strata=sin(.074*p.y+.013*p.z+sin(.022*p.x)*2.+rock);
        float ripples=sin(.061*p.x+sin(.093*p.z)+.2*strata);
        vec3 col,air;
        if(ice){
          air=vec3(.105,.205,.415);
          float cap=smoothstep(-152.,185.,p.y+24.*strata+35.*n.y);
          vec3 glass=mix(vec3(.032,.045,.18),vec3(.045,.47,.73),.45+.32*strata+.22*ripples);
          col=mix(glass,vec3(.74,.93,1.),cap*smoothstep(.07,.84,n.y));
          col*=.36+.91*lit;
          col+=vec3(.07,.53,.91)*rim*.68;
          col+=vec3(.62,.99,1.)*pow(max(0.,dot(n,normalize(sun+eye))),42.);
          float fracture=abs(sin(p.x*.057+p.y*.02+sin(p.z*.02)*1.3+rock*.75));
          col+=vec3(.12,.72,1.)*exp(-fracture*27.)*(1.-cap)*.43;
        }else{
          air=vec3(.275,.056,.069);
          float flow=sin(p.x*.033+sin(p.z*.019-clock*.45)*1.9+.012*p.z+rock*1.5);
          float heat=1.-smoothstep(-314.,-252.,p.y+31.*flow+20.*ripples);
          col=mix(vec3(.026,.018,.042),vec3(.23,.086,.057),lit)+.018*strata;
          col+=vec3(.98,.126,.012)*heat*(1.+.27*strata+.15*ripples);
          col+=vec3(.92,.75,.14)*smoothstep(.72,.98,flow)*heat;
          // Foundry service galleries and hot seams embedded in the cliff face.
          if(n.y<.73){
            float u=abs(n.x)>.6?p.z:p.x;
            float course=mod(p.y,42.);
            col*=.67+.28*step(3.,course)+.15*step(3.,mod(u,30.));
            if(course<3.&&mod(u,15.)<11.)col+=vec3(.99,.38,.066);
            if(mod(u,88.)<2.5)col+=vec3(.63,.064,.01);
          }
          col+=vec3(.7,.075,.016)*exp(-abs(flow+.5*strata)*19.)*max(.08,1.-lit)*.72;
        }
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
        gl_FragColor=vec4(ramp(shade,19.),opacity*.89);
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
    c+=vec3(.25,.039,.014)*exp(-abs(d.y)*5.);
    vec3 axis=normalize(vec3(.415,.217,-1.));
    if(dot(d,axis)>.68){
      vec3 across=normalize(cross(axis,vec3(0.,1.,0.)));
      vec2 p=vec2(dot(d,across),dot(d,cross(across,axis)))/.125;
      p=mat2(.976,-.218,.218,.976)*p;
      float r=length(p),a=atan(p.y,p.x);
      float swirl=.72+.26*sin(97.*r+sin(6.*a+time*.25)+time*.44);
      vec3 fire=vec3(1.,.246,.049);
      c+=fire*exp(-abs(r-1.)*3.6)*swirl;
      if(r<.96)c=vec3(.001,.0002,.003);
      c+=vec3(1.,.79,.44)*exp(-abs(r-.97)*50.);
      float disk=abs(p.y+.24*exp(-abs(p.x)*2.));
      c+=mix(fire,vec3(1.,.88,.61),exp(-disk*44.))*exp(-disk*12.)*(.7+.3*swirl)*exp(-abs(p.x)*.39);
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
    layer(cylinder(.74,1,5),0x4fb2ea,.375,1,.75);
    layer(cylinder(0,.74,5),0xc2fcff,.875,1,.25);
    layer(cylinder(.755,.79,5),0x88ffff,.729,1,.029,true);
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
  }
  return group;
}
