import * as T from 'three';
import {hash,fbm} from './novaTerrain.js';
import {orderedLight} from './novaLandscapes.js';

// Scenic layers outside the navigable terrain. Built once per sector.
export function horizon(sector,chapter){
  const group=new T.Group();
  if(sector===2)return group;
  const alpine=sector===1, seed=chapter*197+41;
  const steps=640, rows=32;
  const geometry=new T.PlaneGeometry(1,1,steps,rows);
  const vertices=geometry.attributes.position;
  for(let j=0;j<=rows;j++){
    const v=j/rows;
    for(let i=0;i<=steps;i++){
      const u=i/steps, a=u*Math.PI*2;
      const crest=fbm(u,v*.4,seed,17,5);
      const rock=1-Math.abs(2*fbm(u,v*.16,seed+14,53,4)-1);
      const ridge=Math.max(0,1-Math.abs(v-.55)*2);
      const radius=5900+v*6100;
      const h=(alpine?5400:3100)*ridge*(.71*crest+.29*rock)**1.55;
      vertices.setXYZ(j*(steps+1)+i,Math.sin(a)*radius,h-850,-Math.cos(a)*radius);
    }
  }
  geometry.computeVertexNormals();
  const peaks=new T.Mesh(geometry,new T.ShaderMaterial({
    side:T.DoubleSide,uniforms:{ice:{value:alpine}},
    vertexShader:`varying vec3 p,n;
      void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader:`varying vec3 p,n;uniform bool ice;
      ${orderedLight}
      void main(){
        vec3 slope=normalize(n)*sign(n.y);
        vec2 grid=(p.xz+p.y*vec2(.62,.4))*.004;
        float rock=terrainNoise(grid);
        float snow=smoothstep(.43,.68,slope.y*.64+rock*.32+p.y*.0002+(ice?.11:-.14));
        float sun=max(0.,dot(slope,normalize(vec3(-.75,.46,.4))));
        vec3 stoneColor=mix(vec3(.016,.028,.055),vec3(.16,.17,.2),rock);
        vec3 col=mix(stoneColor,vec3(.8,.92,1.),snow);
        col*=vec3(.24,.36,.54)+vec3(1.,.77,.53)*sun;
        float mist=exp(-max(0.,p.y+180.)*.00125);
        col=mix(col,ice?vec3(.15,.31,.46):vec3(.52,.28,.21),.15+.66*mist);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`
  }));
  group.add(peaks);
  if(alpine)return group;
  const blocks=[],pose=new T.Object3D();
  for(let i=0;i<560;i++){
    const a=i*2.399963, r=4000+hash(i,2,seed)*2200;
    const w=78+hash(i,3,seed)*136;
    const top=75+hash(i,7,seed)**3*(550+950*Math.sin(a*6+.45)**4);
    function block(y,h,width,depth){
      pose.rotation.y=-a;
      pose.position.set(Math.sin(a)*r,y+h/2,-Math.cos(a)*r);
      pose.scale.set(width,h,depth);pose.updateMatrix();blocks.push(pose.matrix.clone());
    }
    block(-3200,top+3200,w,w*.8);
    block(top,.14*top,w*.7,w*.55);
    if(top>530)block(top*1.14,top*.26,10,10);
  }
  const city=new T.InstancedMesh(new T.BoxGeometry(),new T.ShaderMaterial({
    vertexShader:`varying vec3 p,n; varying vec2 facade;
      void main(){
        p=(instanceMatrix*vec4(position,1.)).xyz;
        n=normalize(mat3(instanceMatrix)*normal);
        facade=uv*vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`varying vec3 p,n; varying vec2 facade;
      ${orderedLight}
      void main(){
        vec2 cell=facade/vec2(22.,18.);
        float lit=step(.63,rockHash(floor(cell)));
        vec2 f=fract(cell);
        float windows=smoothstep(-650.,-180.,p.y)*lit*step(.3,f.x)*step(.54,f.y);
        float shade=max(0.,dot(n,vec3(-.8,.55,.2)));
        vec3 c=vec3(.014,.02,.043)+vec3(.14,.075,.034)*shade;
        c+=vec3(1.,.42,.09)*windows*.8;
        c+=vec3(.9,.054,.009)*step(.956,fract(cell.y*.11))*(1.-step(35.,facade.x));
        float mist=smoothstep(3900.,6600.,length(p.xz))*.43+.46*exp(-max(0.,p.y)*.003);
        gl_FragColor=vec4(mix(c,vec3(.34,.19,.19),mist),1.);
        #include <colorspace_fragment>
      }`
  }),blocks.length);
  blocks.forEach((m,i)=>city.setMatrixAt(i,m));
  group.add(city);
  return group;
}
