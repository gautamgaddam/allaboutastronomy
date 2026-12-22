import {Euler,Quaternion,Vector3} from 'three';
import {shipMesh} from '../novaCompatibility.js';

const smooth=n=>n<=0?0:n>=1?1:n*n*(3-2*n);

// Clear the whole backing store in pixels, then center the CSS-space camera.
// On wide displays the capped backing store is smaller than the CSS viewport.
export function beginJumpFrame(ctx,w,h,pixelRatio){
  const scale=Math.min(pixelRatio||1,1600/Math.max(w,h));
  const width=Math.max(1,Math.round(w*scale));
  const height=Math.max(1,Math.round(h*scale));
  const {canvas}=ctx;
  if(canvas.width!==width)canvas.width=width;
  if(canvas.height!==height)canvas.height=height;
  ctx.resetTransform();
  ctx.clearRect(0,0,width,height);
  ctx.setTransform(width/w,0,0,height/h,width/2,height/2);
}

// Camera-space distances are in hull lengths. This shot never moves the simulation ship.
export function jumpShot({elapsed:t,duration,gateway}){
  const ignition=gateway?4:1.8;
  const dt=t-ignition;
  const charge=smooth(t/ignition);
  const launch=smooth(dt/.54);
  const catchUp=smooth((dt-.55)/1.1);
  const exit=smooth((t-duration+.93)/.93);
  const chase=smooth((charge-.1)/.54);
  const speed=(.1+charge*.24+launch*.66)*(1-exit);
  return {
    chase,speed,
    distance:1.52+charge*.61+launch*3.35-catchUp*2.45+exit*4.6,
    bank:(.27*(1-charge)+.11*Math.sin(dt*2.2))*chase,
    drift:(.13*(charge-1)+.037*Math.sin(dt*1.8))*chase,
    lift:(.034+.032*charge-.036*launch+.032*catchUp)*(1-exit),
    // Integrate a continuous ramp in star-field depth, with no frame-time accumulation.
    travel:t*.11+.38*t*t/(2*ignition) - .38*Math.max(0,dt)**2/(2*ignition)
      +Math.max(0,dt)**2/(.4+Math.max(0,dt))
  };
}

export function createChase(id,paint){
  const mesh=shipMesh(id,paint);
  const points=mesh.vertices.map(()=>new Vector3());
  const faces=mesh.faces.map(f=>({...f,depth:0}));
  const rotation=new Quaternion(),angles=new Euler(),normal=new Vector3();
  const light=new Vector3(-.38,.78,-.5).normalize();
  const unit=1/(12*mesh.scale);
  return (ctx,w,h,shot,time)=>{
    const {distance,bank,drift,lift,speed,chase}=shot;
    if(!chase)return;
    const span=Math.min(w,h*1.65);
    const focal=span*.68;
    rotation.setFromEuler(angles.set(.32+.12*Math.sin(time*1.2),drift*1.8,bank));
    function project(v,out){
      out.copy(v).multiplyScalar(unit).applyQuaternion(rotation);
      out.z=distance-out.z;
      out.x=(out.x*focal+drift*span*distance)/out.z;
      out.y=(-out.y*focal+lift*h*distance)/out.z;
    }
    mesh.vertices.forEach((v,i)=>project(v,points[i]));
    for(const face of faces){
      let z=0;
      for(const i of face.ids)z+=points[i].z;
      face.depth=z/face.ids.length;
    }
    faces.sort((a,b)=>b.depth-a.depth);
    ctx.save();
    ctx.globalAlpha=chase;
    ctx.globalCompositeOperation='source-over';
    ctx.lineWidth=.6;
    ctx.lineJoin='round';
    for(const {ids,color,normal:n} of faces){
      normal.copy(n).applyQuaternion(rotation);
      const lum=.47+.65*Math.abs(normal.dot(light));
      const rim=1-Math.abs(normal.z);
      ctx.fillStyle=ctx.strokeStyle='rgb('+[color[0]*lum,color[1]*lum+rim*28,color[2]*lum+rim*64].join(',')+')';
      ctx.beginPath();
      for(const i of ids)ctx.lineTo(points[i].x,points[i].y);
      ctx.closePath();ctx.fill();ctx.stroke();
    }
    ctx.globalCompositeOperation='lighter';
    const p=new Vector3();
    for(const engine of mesh.engines){
      project(engine.pos,p);
      const r=engine.r*unit*focal/p.z;
      const len=h*(.04+.39*speed);
      const x=p.x+len*(p.x/span*.7+bank*.6);
      const beam=ctx.createLinearGradient(p.x,p.y,x,p.y+len);
      beam.addColorStop(0,'#daffff');beam.addColorStop(.24,'#57dfffaf');beam.addColorStop(1,'#266aff00');
      ctx.fillStyle=beam;
      ctx.beginPath();ctx.moveTo(p.x-r*.8,p.y);ctx.lineTo(p.x+r*.8,p.y);
      ctx.lineTo(x,p.y+len);ctx.fill();
      const glow=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,4*r);
      glow.addColorStop(0,'white');glow.addColorStop(.17,'#66eeff');glow.addColorStop(.45,'#168eff77');glow.addColorStop(1,'#005fff00');
      ctx.fillStyle=glow;ctx.fillRect(p.x-4*r,p.y-4*r,8*r,8*r);
    }
    ctx.restore();
  };
}
