import * as T from "three";

// Object-space noise keeps the grains and folds fixed to a rotating cut face.
const noise = `
float hash(vec2 p) {
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float field(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float flow(vec2 p){
  float v=0.;
  for (int i=0;i<5;i++){
    v+=field(p)*exp2(-float(i)-1.);
    p=mat2(1.7,-1.24,1.24,1.7)*p+13.2;
  }
  return v;
}`;
const vertexShader = `
varying vec3 local;
varying vec3 normalEye;
varying vec3 toEye;
void main(){
  local=position;
  normalEye=normalMatrix*normal;
  vec4 eye=modelViewMatrix*vec4(position,1.);
  toEye=-eye.xyz;
  gl_Position=projectionMatrix*eye;
}`;

export function sectionMaterial(p, inner, selected, sun) {
  return new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      base: { value: new T.Color(p.color) },
      radii: { value: new T.Vector2(inner, p.radius) },
      focus: { value: selected ? 1 : 0 },
      solar: { value: sun ? 1 : 0 },
    },
    vertexShader,
    fragmentShader: `
   ${noise}
   varying vec3 local,normalEye,toEye;
   uniform vec3 base;
   uniform vec2 radii;
   uniform float focus,solar;
   void main(){
     float r=length(local);
     float t=clamp((r-radii.x)/(radii.y-radii.x),0.,1.);
     float angle=atan(local.y,abs(local.x)+.0001);
     vec2 pos=vec2(angle*5.,r*13.);
     float f=flow(pos);
     float vein=flow(pos*2.8+vec2(f*4.,f*7.));
     float grain=field(local.xy*440.);
     float rim=pow(abs(t*2.-1.),16.);
     float side=gl_FrontFacing?1.:.58;
     vec3 hue=mix(base,vec3(1.,.24,.018),.26*(1.-solar));
     vec3 col=hue*(.3+.98*vein+.32*grain)*mix(1.16,.47,t)*side;
     col+=vec3(1.,.52,.14)*pow(vein,4.)*(1.7+solar);
     col+=vec3(1.,.48,.12)*(.44*rim+.36*pow(1.-t,6.));
     col+=vec3(1.,.7,.3)*.43*focus*rim;
     if(solar<.5 && radii.x>.54){
       col*=vec3(.68,.26,.22);
       col+=vec3(.13,.048,.035)*grain;
       if(radii.x>.96)col=mix(col,vec3(.22,.16,.10),.68);
     }
     if(radii.y>1.)col=mix(col,base,.82);
     gl_FragColor=vec4(col,1.);
     #include <colorspace_fragment>
   }`,
  });
}

export function luminousSphere(core) {
  return new T.ShaderMaterial({
    vertexShader,
    uniforms: { core: { value: core ? 1 : 0 } },
    fragmentShader: `
   ${noise}
   varying vec3 local,normalEye,toEye;
   uniform float core;
   void main(){
     vec3 n=normalize(local);
     vec2 p=n.xy*9.+n.z*4.;
     float grain=flow(p*23.);
     float flares=flow(p+flow(p)*3.);
     float light=clamp(dot(normalize(normalEye),normalize(toEye)),0.,1.);
     float g=.4*grain+flares*.6;
     vec3 col=mix(vec3(.95,.043,.001),vec3(1.,.78,.12),smoothstep(.32,.72,g));
     col*=.68+.65*light;
     col+=vec3(1.,.62,.11)*pow(1.-light,3.);
     col+=core*vec3(.9,.76,.35)*(.25+light);
     gl_FragColor=vec4(col,1.);
     #include <colorspace_fragment>
   }`,
  });
}

export function limbMaterial(sun, opacity) {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader,
    uniforms: {
      tint: { value: new T.Color(sun ? "#ff8f30" : "#60cbff") },
      strength: { value: opacity },
    },
    fragmentShader: `
   varying vec3 normalEye,toEye;
   uniform vec3 tint;uniform float strength;
   void main(){
     float mu=max(dot(normalize(normalEye),normalize(toEye)),0.);
     gl_FragColor=vec4(tint,strength*pow(1.-mu,3.));
   }`,
  });
}

// A translucent dust plane fills gaps between the 3D star populations.
// Match the winding law in galaxy() so dust follows the same spiral arms.
export const winding = 3.05;
export function dustDisk(arms) {
  return new T.ShaderMaterial({
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: { arms: { value: arms }, winding: { value: winding } },
    vertexShader,
    fragmentShader: `
    ${noise}
    uniform float arms,winding;
    varying vec3 local,normalEye,toEye;
    void main(){
      vec2 p=local.xy;
      float r=length(p);
      float a=atan(p.y,p.x+.00001)-winding*log(1.+3.8*r);
      float clumps=flow(p*13.);
      float lanes=.5+.5*cos(arms*(a+.24*clumps));
      float dust=flow(vec2(sin(a),cos(a))*6.+r*21.+clumps*4.);
      float haze=mix(.21,.95,pow(lanes,2.))*(.12+.8*dust+.5*clumps);
      vec3 color=mix(vec3(.98,.68,.34),vec3(.33,.54,.93),smoothstep(.08,.65,r));
      color+=vec3(.9,.57,.21)*exp(-7.*r);
      float edge=1.-smoothstep(.61,1.32,r);
      float view=abs(dot(normalize(normalEye),normalize(toEye)));
      gl_FragColor=vec4(color,haze*edge*smoothstep(0.,.18,view));
    }`,
  });
}

export function worldSurface(id, color) {
  const bands = ["saturn", "jupiter", "neptune", "uranus", "venus"].includes(
    id,
  );
  return new T.ShaderMaterial({
    uniforms: { base: { value: new T.Color(color) }, banded: { value: bands } },
    vertexShader,
    fragmentShader: `
${noise}
varying vec3 local,normalEye,toEye;
uniform vec3 base;
uniform bool banded;
void main(){
 vec3 p=normalize(local);
 float n=flow(p.xy*6.+p.z*2.)+flow(p.yz*16.);
 float grain=flow(p.xy*90.+p.z*27.);
 float bands=sin(p.y*48.+n*2.)*.20+sin(p.y*102.+n*3.)*.1;
 vec3 col=base*(banded?.66+bands+.34*n:.24+n*.54+grain*.42);
 float light=max(dot(normalize(normalEye),normalize(vec3(-.55,.74,.52))),0.);
 float rim=pow(1.-abs(dot(normalize(normalEye),normalize(toEye))),3.);
 gl_FragColor=vec4(col*(.2+1.05*light)+vec3(.12,.22,.32)*rim,1.);
 #include <colorspace_fragment>
}`,
  });
}
