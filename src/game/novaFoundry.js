import {createShip} from './novaShips.js';
import * as T from 'three';
import {yardBodies,paint,dockPlates} from './novaYard.js';

// Build all bays as three batches, independent of how many panels they carry.
export function buildFoundry(chapter){
  const [enamel,lamp]=paint[chapter], group=new T.Group(),unit=new T.Object3D();
  const panels=[],lights=[],rotors=[];
  const steel=chapter===0?0x484b52:0x394258,ink=0x171923,trim=0xada69d;
  for(const [n,{pos,radius:r,side}] of yardBodies(chapter).entries()){
    const face=side||1;
    function box(color,x,y,z,w,h,d,angle=0){
      unit.position.set(pos.x+x*r*face,pos.y+y*r,pos.z+z*r);
      unit.scale.set(w*r,h*r,d*r);
      unit.rotation.z=angle*face;unit.updateMatrix();
      (color===lamp?lights:panels).push([unit.matrix.clone(),color]);
    }
    // Recessed ribs, exposed pistons and enamel cheek plates.
    box(ink,0,0,0,1.38,side?2:1.36,1.33);
    box(steel,0,0,0,side?1.69:2,1.6,1.08);
    for(const sign of [-1,1]){
      box(enamel,.03,sign*.61,0,1.53,.34,1.48);
      box(trim,0,sign*.805,0,1.68,.055,1.21);
      box(ink,0,sign*.66,.755,1.06,.15,.04);
      box(lamp,0,sign*.66,.79,.76,.044,.04);
      box(steel,-.78,0,sign*.48,.18,1.16,.19);
      box(lamp,-.89,0,sign*.48,.04,.69,.055);
      box(enamel,sign*.58,0,.7,.22,.8,.12);
      box(steel,0,0,-.72,.9,.09,.12,.71*sign);
    }
    for(let j=-3;j<=3;j++)box(j%2?ink:0xffbe41,j*.14,.35,.78,.106,.14,.05,-.38);
    for(let j=-2;j<=2;j++)box(steel,j*.15,-.12,.7,.102,.5,.09);
    if(n%3===1)rotors.push({pos,r});
  }
  // High-contrast edge markings and discrete hot tiles give a speed reference.
  const hotTile=chapter===0?0x5a2820:0xff5718;
  function panel(color,x,y,z,w,h,d,angle=0){
    unit.position.set(x,y,z);unit.scale.set(w,h,d);unit.rotation.set(0,angle,0);unit.updateMatrix();
    (color===lamp||color===0xff5718?lights:panels).push([unit.matrix.clone(),color]);
  }
  for(const {pos:{x,y,z},half,finish} of dockPlates(chapter)){
    if(finish==='wreck')continue;
    const w=2*half.x,h=2*half.y,d=2*half.z;
    panel(finish==='load'?enamel:finish==='crane'?0xdd9a43:steel,x,y,z,w,h,d);
    if(finish==='deck'){
      panel(ink,0,y+9.1,z,86,.3,d);
      for(let i=0;i<56;i++){
        const at=z-220+i*8;
        panel(hotTile,0,y+9.36,at,22,.2,8);
        for(let j=0;j<6;j++)panel(chapter===0&&j>1?0x9d4831:lamp,9*Math.sin(i*77+j*17),y+9.5,at+Math.sin(j*3.5)*3,1+j,.2,1+j%2);
        for(const s of [-1,1]){
          // Recessed maintenance rails, grates and worn steel plates.
          panel([0x373b50,0x474454,0x3c4051,0x413f4a][i%4],s*68,y+9.32,at,110,.36,7.78);
          panel(ink,s*31,y+9.56,at,5,.13,7.8);
          panel(steel,s*31,y+9.65,at,3.5,.12,6);
          panel(ink,s*64,y+9.55,at,26,.16,7.5);
          for(let n=-1;n<=1;n++)panel(steel,s*64,y+9.7,at+n*2,25,.16,1.35);
          if(i%6===0)panel(lamp,s*25,y+9.63,at,8,.22,1.2,.52*s);
          panel(i%2?ink:0xffb22e,s*40,y+9.6,at,6,.2,7.8,.3*s);
          panel(lamp,s*15,y+9.7,at,1,.2,6);
        }
      }
    }else if(finish==='dock'){
      const side=x>0?-1:1;
      for(let dy=6;dy<h;dy+=14){
        panel(ink,x,y-half.y+dy,z,w+1,4,d+1);
        for(let k=-35;k<36;k+=7)panel(lamp,x+side*(half.x+1),y-half.y+dy,z+k,.8,1.4,5.8);
      }
      for(let i=-2;i<=2;i++)panel(i===0?enamel:0x5c6779,x+side*(half.x+2),y,z+i*16,4,h+1,2);
      panel(trim,x,y+half.y,z,w+2,2,d+1);
      const face=x+side*(half.x+2.5);
      for(let j=-1;j<=1;j++){
        const at=z+j*22;
        panel(ink,face,y,at,2,h*.47,16);
        panel(j===0?enamel:steel,face+side,y,at,2,h*.42,14);
        for(let k=0;k<4;k++)panel(ink,face+side*2,y+h*.1-k*3,at,1,1.4,10);
        panel(lamp,face+side*2,y-h*.16,at,1,1,9);
      }
    }else{
      for(let k=-half.y+3;k<half.y;k+=9)panel(ink,x,y+k,z,w+1,1.3,d+1);
      for(let k=-half.x+2;k<half.x;k+=6)panel(trim,x+k,y,z+half.z+.1,1,h,1);
      panel(lamp,x,y-half.y,z,w,1.2,d+2);
    }
  }
  function batch(data,material){
    const m=new T.InstancedMesh(new T.BoxGeometry(),material,data.length);
    data.forEach(([matrix,color],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,new T.Color(color))});
    group.add(m);return m;
  }
  // Bake worn edges, soot and fasteners into a single repeating plate map.
  const plate=new Uint8Array(128*128*4);
  for(let y=0;y<128;y++)for(let x=0;x<128;x++){
    const edge=Math.min(x,y,127-x,127-y);
    const bolt=Math.hypot(Math.min(x,127-x)-7,Math.min(y,127-y)-7);
    const grain=((x*71+y*251+x*y*389)%137)/137;
    const scratch=(y*13+x)%79===0&&grain>.67;
    const finish=edge<1?90:edge<2||scratch?255:bolt<2?63:bolt<3?245:
      184+grain*36+Math.sin(x*.42)*5+Math.sin(x*.067+y*.011)*13+Math.sin(y*1.9)*4;
    plate.set([finish,finish,finish,255],(128*y+x)*4);
  }
  const map=new T.DataTexture(plate,128,128);
  map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;
  map.magFilter=T.LinearFilter;map.needsUpdate=true;
  batch(panels,new T.MeshStandardMaterial({map,metalness:.44,roughness:.46,flatShading:true}));
  const lamps=batch(lights,new T.MeshBasicMaterial({toneMapped:false}));
  const vanes=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({color:trim}),rotors.length*3);
  group.add(vanes);
  let wreck;
  if(chapter===0){
    wreck=createShip('leviathan');
    const span=new T.Box3().setFromObject(wreck).getSize(new T.Vector3());
    wreck.scale.set(52/span.x,36/span.y,280/span.z);
    wreck.rotation.y=Math.PI/2;
    group.add(wreck);
  }
  group.userData.animate=(state,reduced)=>{
    const time=state.time,alarm=state.leg>=4||state.bossPhase>1;
    if(wreck)wreck.position.copy(state.plates.find(p=>p.finish==='wreck').pos);
    lamps.material.color.setScalar(reduced?1:.86+.14*Math.cos(time*(alarm?11:2)));
    rotors.forEach(({pos,r},i)=>{
      unit.position.copy(pos);unit.position.z+=r*.81;unit.position.y-=r*.09;
      unit.scale.set(.69*r,.07*r,.045*r);
      for(let k=0;k<3;k++){
        unit.rotation.z=k*Math.PI/3+(reduced?0:time*(alarm?3:.7));
        unit.updateMatrix();vanes.setMatrixAt(3*i+k,unit.matrix);
      }
    });
    vanes.instanceMatrix.needsUpdate=true;
  };
  return group;
}
